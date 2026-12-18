'use strict';
function createPractice(ui){
  const {root,$,btn,ib,icon,shell,esc,picture,para,popup,close,toast,read,write,applyPrefs,ABCD}=ui;
  // Each title represents a ten-question set in the source order.
  const subjects=[
    ['knowledge','常识判断','理论时政、经济、人文与法律','#206cdd','M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 6v15M6 9l3 1M6 13l3 1',
      ['哲学与社会实践','理论与政策','时政热点','国家治理','党的建设与发展','政治与经济','经济与文化','人文与历史','历史文化','地理与法律','法律常识']],
    ['verbal','言语理解','逻辑填空、片段阅读与语句表达','#098679','M4 3h16v14H10l-5 4v-4H3V4q0-1 1-1ZM7 8h9M7 12h6',
      ['逻辑填空','逻辑填空','片段阅读','片段阅读','语句填空与排序']],
    ['reasoning','判断推理','逻辑判断、图形推理与类比推理','#7350cb','M12 2 3 7l9 5 9-5-9-5ZM3 7v10l9 5 9-5V7M12 12v10M7.5 4.5l9 5v4',
      [...Array(13).fill('逻辑判断'),...Array(4).fill('图形推理'),...Array(4).fill('类比推理')]],
    ['math','数量关系','数字推理与数学运算','#cf7318','M5 3h14v18H5zM8 6h8v3H8zM8 13h1m3 0h1m3 0h.1M8 17h1m3 0h1m3 0h.1',
      [...Array(4).fill('数字推理'),...Array(3).fill('数学运算')]],
    ['science','科学推理','力学、电学与实验分析','#117bb4','M9 3h6M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15q2-2 5 0t5 0M10 18h.2',
      ['光学、运动与实验','力学与物质变化','电路与生活科学','能量、力学与热学']],
    ['data','资料分析','文字资料、统计图与表格','#c45459','M3 3v18h18M7 17v-4m5 4V9m5 8v-5M6 8l5-4 5 3 5-4',
      ['进出口与区域经济','外贸与农业生产','交通与网购','消费与研发投入']]
  ].map(([id,name,desc,color,path,titles])=>({id,name,desc,color,path,titles,total:titles.length*10}));
  const find=id=>subjects.find(s=>s.id===id);
  const storeKey=s=>'practice.'+s.id;
  const records=s=>read(storeKey(s),{last:{},stars:[],sets:{}});
  const feedback=()=>read('practice.mode','step')==='batch'?'batch':'step';
  const feedbackName=m=>m==='batch'?'组末批改':'逐题解析';
  const rate=(n,t)=>t?Math.round(100*n/t)+'%':'—';
  const serial=n=>String(n).padStart(2,'0');
  const idsOf=g=>Array.from({length:10},(_,i)=>(g-1)*10+i);
  const labels={wrong:'错题重练',star:'标记练习'};
  const setName=g=>labels[g]||'第 '+g+' 组';
  const validSet=(s,g)=>g==='wrong'||g==='star'||(/^[1-9]\d*$/.test(g)&&Number(g)<=s.titles.length);
  const symbol=s=>`<span class="sp-icon" style="--accent:${s.color}"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${s.path}"/></svg></span>`;
  function stats(rec){
    const ids=Object.keys(rec.last).map(Number),wrong=ids.filter(id=>!rec.last[id].right);
    return {done:ids.length,wrong,correct:ids.length-wrong.length};
  }
  function pending(rec){
    return Object.entries(rec.sets).filter(([,a])=>!a.done).sort(([,a],[,b])=>b.time-a.time)[0];
  }
  function help(){
    popup('专项训练说明',`<ol class="rules">
      <li><b>分组练习</b>每组 10 道单选题，不限时。训练进度和模考记录分开保存。</li>
      <li><b>逐题解析</b>选择后点「确认答案」立即看解析。确认前可以改选，确认后本次答案锁定。</li>
      <li><b>组末批改</b>全组答完再提交，提交前可以检查和修改答案。</li>
      <li><b>复习</b>答错的题自动收进对应板块，重做答对后移出。标记题由你手动增删。统计按每题最近一次批改结果计算。</li>
      <li><b>资料说明</b>部分计算式已转写，原题涉及时政、政策及统计数据时，请按材料所述时期作答。</li>
    </ol><div class="shortcuts">${icon('keyboard')} A–D 选择　← → 切题　M 标记</div>`,btn('close','我知道了','primary'));
  }
  const cache=new Map();
  function getBank(s,answers=false){
    const f=s.id+(answers?'-answers':'');
    if(!cache.has(f))cache.set(f,fetch('./practice/'+f+'.json').then(r=>{
      if(!r.ok)throw Error('资料加载失败');return r.json();
    }).then(data=>{
      if((answers?data:data.questions)?.length!==s.total)throw Error('资料不完整');
      return data;
    }).catch(e=>{cache.delete(f);throw e}));
    return cache.get(f);
  }
  let view='',token=0,subject,rec,group,set,bank,keys,busy=false,filter='',reviewOnly=false;
  function point(path=''){
    history.replaceState(null,'','#practice'+(path?'/'+path:''));
  }
  function page(title,content){
    document.body.className='lobby';document.title=title+' · 广东选调';
    root.innerHTML=shell('practice')+`<main class="wrap sp-body">${content}
      <p class="footnote">${icon('safety',16)}${ui.available()?'按每题最近一次批改结果统计，进度仅保存在当前浏览器':'当前浏览器无法保存进度，请保持本页开启'}</p></main>`;
    window.scrollTo(0,0);
  }
  function dashboard(){
    const rows=subjects.map(s=>{const r=records(s);return {s,r,...stats(r),active:pending(r)}});
    const total=rows.reduce((n,x)=>n+x.s.total,0),done=rows.reduce((n,x)=>n+x.done,0);
    const latest=rows.filter(x=>x.active).sort((a,b)=>b.active[1].time-a.active[1].time)[0];
    const cards=rows.map(({s,r,done,wrong,active})=>`
      <article class="sp-card" style="--accent:${s.color}">
        <div class="sp-card-heading">${symbol(s)}<div><h3>${s.name}</h3><p>${s.desc}</p></div></div>
        <div class="sp-track-text"><span>已练 <b>${done}</b> / ${s.total} 题</span><span>${s.titles.length} 组</span></div>
        <div class="sp-track"><i style="width:${100*done/s.total}%"></i></div>
        <div class="sp-card-actions">
        ${btn('p:pool:'+s.id+':wrong',icon('refresh',15)+'错题 '+wrong.length,'sp-mini',wrong.length||r.sets.wrong&&!r.sets.wrong.done?'':'disabled')}
        ${btn('p:pool:'+s.id+':star',icon('star',16)+'标记 '+r.stars.length,'sp-mini',r.stars.length||r.sets.star&&!r.sets.star.done?'':'disabled')}
        ${btn('p:topic:'+s.id,(active||done===s.total?'查看分组':'选组练习')+icon('next',15),'primary sp-start','aria-label="'+s.name+'，选择练习组"')}
        </div>
      </article>`).join('');
    page('专项训练',`<section class="hero sp-hero"><div class="hero-text">
      <h1>专项训练</h1><div class="features"><span>${icon('grid')}6 个板块</span><i></i><span>${icon('book')}共 ${total} 题</span><i></i><span>${icon('circle')}已练 ${done} 题</span></div>
    </div></section>
    <div class="section-title"><h2>选择板块 <small>每组 10 题</small></h2>
     ${latest?btn('p:resume:'+latest.s.id+':'+latest.active[0],icon('history',16)+'继续'+latest.s.name+' · '+setName(latest.active[0]),'link sp-resume'):''}
    </div><section class="sp-grid">${cards}</section>`);
  }
  function modes(){
    return `<div class="sp-modes" aria-label="批改方式">${['step','batch'].map(m=>btn('p:mode:'+m,feedbackName(m),'','aria-pressed="'+(feedback()===m)+'"')).join('')}</div>`;
  }
  function topic(){
    const {name,id,total,titles}=subject;
    const {done,correct,wrong}=stats(rec);
    const tab=filter;
    const repeated=[...new Set(titles)].filter(t=>titles.filter(x=>x===t).length>1);
    const filters=repeated.length?`<div class="sp-tabs">${['',...new Set(titles)].map((t,i)=>btn('p:filter:'+i,t||'全部',tab===t?'chosen':'')).join('')}</div>`:'';
    const groups=titles.map((title,i)=>{
      if(tab&&tab!==title)return '';
      const r=rec.sets[i+1];
      const state=r?.done?'完成 · 答对 '+r.ok.filter(Boolean).length+' 题':
        !r?'10 题':r.mode==='step'?'已确认 '+r.ok.filter(x=>x!==null).length+' / 10':'已答 '+r.a.filter(Boolean).length+' / 10';
      return `<div class="sp-row"><span class="sp-index">${serial(i+1)}</span>
        <div class="sp-title"><h3>${title}</h3><p>${setName(i+1)}　${r?feedbackName(r.mode):'第 '+(i*10+1)+'–'+(i*10+10)+' 题'}</p></div>
        <span class="sp-state ${r?.done?'pass':r?'live':''}">${state}</span>
        <div class="sp-row-actions">${r?.done?btn('p:again:'+(i+1),'重练','link'):''}
        ${btn('p:start:'+(i+1),(r?.done?'查看结果':r?'继续练习':'开始练习')+icon('arrow',16),r?.done?'plain':'primary')}</div></div>`;
    }).join('');
    page(name,`<div class="sp-breadcrumb">${btn('practice',icon('back',17)+'全部板块','link')}</div>
      <section class="sp-topic-head paper-box"><div class="sp-card-heading">${symbol(subject)}<div><h1>${name}</h1>
      <p>已练 ${done} / ${total} 题　正确率 ${rate(correct,done)}</p></div></div>
      <div class="sp-tools">${['wrong','star'].map((k,i)=>{
        const n=i?rec.stars.length:wrong.length,run=rec.sets[k];
        return btn('p:pool:'+id+':'+k,icon(i?'star':'refresh',16)+(run&&!run.done?'继续'+(i?'标记练习':'错题重练'):labels[k]+' '+n),'plain',n||run&&!run.done?'':'disabled');
      }).join('')}</div></section>
      <div class="section-title"><h2>选择分组 <small>共 ${titles.length} 组</small></h2>${modes()}</div>
      <p class="sp-hint">${feedback()==='step'?'每题确认后查看解析':'答完本组后统一提交批改'}，已开始的练习保留原方式。</p>
      ${filters}<section class="paper-box sp-sets">${groups}</section>`);
  }
  function remember(edit){
    const r=records(subject);
    if(edit)edit(r);
    set.time=Date.now();
    r.sets[group]=set;
    write(storeKey(subject),r);rec=r;
  }
  function fresh(g,ids){
    const n=ids.length;
    return {ids,mode:feedback(),i:0,a:Array(n).fill(''),ok:Array(n).fill(null),done:false,time:Date.now()};
  }
  function open(id,g,screen){
    token=ui.enter();busy=false;filter='';reviewOnly=false;
    subject=find(id);set=bank=keys=null;
    if(!subject){point();view='list';dashboard();return}
    rec=records(subject);
    if(!validSet(subject,g)||!rec.sets[g]){
      point(subject.id);view='topic';topic();return;
    }
    group=g;set=rec.sets[group];
    if(set.done&&screen!=='review')summary();else loadSet();
  }
  function start(g,ids){
    if(!validSet(subject,g))return;
    rec=records(subject);
    if(ids||!rec.sets[g]){
      if(!ids&&!/^\d+$/.test(g))return;
      rec.sets[g]=fresh(g,ids||idsOf(+g));write(storeKey(subject),rec);
    }
    open(subject.id,g);
  }
  function pool(id,g){
    const s=find(id),r=records(s);
    if(r.sets[g]&&!r.sets[g].done)return open(id,g);
    const ids=g==='wrong'?stats(r).wrong:[...r.stars].sort((a,b)=>a-b);
    if(!ids.length)return toast(g==='wrong'?'当前没有待复习的错题':'当前没有标记题');
    popup(s.name+' · '+labels[g],`<p>共 ${ids.length} 题，采用「${feedbackName(feedback())}」。${g==='wrong'?'答对后会自动移出错题。':'再次点击星标可取消标记。'}</p>`,
      btn('close','取消','plain')+btn('p:pool-start:'+id+':'+g,'开始练习','primary'));
  }
  async function loadSet(){
    const v=token;
    point(subject.id+'/'+group+(set.done?'/review':''));
    view='loading';document.body.className='lobby';
    root.innerHTML='<div class="loading"><b class="spinner"></b>正在加载练习…</div>';
    try{
      const [q,k]=await Promise.all([getBank(subject),set.ok.some(x=>x!==null)?getBank(subject,true):null]);
      if(!ui.current(v))return;
      bank=q;keys=k;workspace();
    }catch(e){
      if(!ui.current(v))return;
      console.error(e);
      root.innerHTML='<div class="loading error"><h2>暂时无法载入练习</h2><div>'+btn('p:back','返回分组','plain')+btn('p:reload','重新加载','primary')+'</div></div>';
    }
  }
  const origin=id=>'第 '+(Math.floor(id/10)+1)+' 组 · 第 '+(id%10+1)+' 题';
  const count=()=>set.a.filter(Boolean).length;
  const correct=()=>set.ok.filter(Boolean).length;
  const status=i=>set.ok[i]===null?(set.a[i]?'answered':'blank'):set.ok[i]?'right':'wrong';
  const positions=()=>set.ids.map((_,i)=>i).filter(i=>!reviewOnly||!set.ok[i]);
  function workspace(){
    view='desk';document.body.className='in-test';
    document.title=subject.name+' · '+setName(group)+' · 专项训练';
    root.innerHTML=`<main class="desk sp-desk">
      <div class="desk-top">
        ${btn('p:back',icon('back')+'返回分组','sp-exit')}
        <div class="exam-name"><b>${subject.name} · ${setName(group)}</b><b class="short-title">${subject.name}</b><span>${set.done?'答案解析':feedbackName(set.mode)+' · 不限时'}</span></div>
        <div class="desk-actions">${btn(set.done?'p:summary':'p:finish',set.done?'本组结果':set.mode==='step'?'完成练习':'提交本组','submit'+(set.done?' white':''))}</div>
      </div>
      <div class="desk-body">
       <aside id="side" aria-label="答题卡"></aside><div class="shade" data-do="hide-side"></div>
       <section class="test-area">
        <header class="instruction">${btn('show-side',icon('grid',16)+'答题卡','mobile-nav')}<strong id="area-name"></strong><span id="instruction"></span><div class="mobile-progress"></div></header>
        <div class="paper-frame"><div class="paper"><div id="material" hidden></div><div id="question" tabindex="0"></div></div></div>
        <div id="answer-strip"></div><div class="exam-footer"><div id="move"></div><div class="footer-right"><div id="flag"></div>${ib('settings','settings','训练设置','square')}</div></div>
       </section>
      </div></main>`;
    applyPrefs();show(set.i);
  }
  function nav(){
    const {ids,i,done}=set,n=ids.length,indices=positions(),at=indices.indexOf(i),grade=set.mode==='step'||done;
    const side=$('#side'),top=side.querySelector('.side-scroll')?.scrollTop||0;
    const progress=grade?set.ok.filter(x=>x!==null).length:count();
    side.innerHTML=`<div class="side-head"><strong>答题卡</strong><span>${progress} / ${n}</span>${ib('hide-side','x','收起答题卡','mobile-nav')}</div>
      <div class="mini-progress"><i style="width:${100*progress/n}%"></i></div>
      <div class="side-scroll"><div class="sect"><h4>${setName(group)}</h4>
      <div class="numbers">${indices.map(j=>btn('p:go:'+j,j+1,'num '+status(j)+(i===j?' current':'')+(rec.stars.includes(ids[j])?' marked':''),
      'aria-label="第 '+(j+1)+' 题，'+({right:'正确',wrong:'错误',answered:'已选',blank:'未答'})[status(j)]+'"'+(i===j?' aria-current="true"':''))).join('')}</div></div>
      <div class="sp-aside">${grade?'答对 <b>'+correct()+'</b> 题　答错 <b>'+(progress-correct())+'</b> 题':'已选 '+count()+' 题　未答 '+(n-count())+' 题'}</div>
      ${done&&correct()<n?btn('p:toggle',reviewOnly?'显示全部':'只看错题','link sp-toggle'):''}</div>
      <div class="legend">${grade?'<span><i class="right"></i>正确</span><span><i class="wrong"></i>错误</span>':'<span><i class="answered"></i>已选</span><span><i></i>未答</span>'}<span><i class="mark-icon"></i>标记</span></div>`;
    const scroll=$('.side-scroll');scroll.scrollTop=top;
    const curr=$('.num.current');
    if(curr){const r=curr.getBoundingClientRect(),a=scroll.getBoundingClientRect();if(r.top<a.top||r.bottom>a.bottom)scroll.scrollTop+=r.top-a.top-a.height*.4}
    const last=at===indices.length-1;
    $('#move').innerHTML=(at>0?btn('p:go:'+indices[at-1],'上一题','previous'):'')+
      (last?btn(done?'p:summary':'p:finish',done?'返回结果':set.mode==='batch'?'提交本组':'完成练习','move-next'):btn('p:go:'+indices[at+1],'下一题','move-next'));
    const star=rec.stars.includes(ids[i]);
    $('#flag').innerHTML=btn('p:star',icon('star')+(star?'已标记':'标记'),'flag-btn '+(star?'on':''),'aria-pressed="'+star+'"');
    $('.mobile-progress').textContent=(i+1)+' / '+n;
  }
  function strip(){
    const i=set.i,locked=set.ok[i]!==null;
    $('#answer-strip').innerHTML=locked?
      `<span class="review-state ${status(i)}">${set.ok[i]?'回答正确':'回答错误'}</span><span>你的答案　<b>${set.a[i]}</b></span><span>参考答案　<b>${keys[set.ids[i]].key}</b></span>${btn('read-answer','查看解析 '+icon('down',15),'strip-link')}`:
      `<span class="prompt">${icon('write',17)}请作答</span><div class="abcd">${ABCD.map(k=>btn('p:pick:'+k,k,set.a[i]===k?'selected':'','aria-pressed="'+(set.a[i]===k)+'" aria-label="选择 '+k+'"')).join('')}</div>
      ${set.mode==='step'?btn('p:confirm',busy?'批改中…':'确认答案','primary sp-confirm',(!set.a[i]||busy)?'disabled':''):'<span class="strip-progress">已答 '+count()+' / '+set.ids.length+'</span>'}`;
    document.querySelectorAll('button.choice').forEach((b,j)=>b.setAttribute('aria-pressed',String(ABCD[j]===set.a[i])));
  }
  function show(i,feedbackJump=false){
    if(!Number.isInteger(i)||i<0||i>=set.ids.length||busy)return;
    set.i=i;
    if(!set.done)remember();
    const id=set.ids[i],q=bank.questions[id],locked=set.ok[i]!==null,a=locked?keys[id]:null;
    $('#area-name').textContent=labels[group]?origin(id):subject.titles[Math.floor(id/10)];
    $('#instruction').textContent=set.done?'查看题目与解析':set.mode==='step'?'选好后确认答案，即可查看解析。':'完成本组后统一批改，提交前可以修改。';
    const el=$('#material');
    el.hidden=!q.material;
    if(q.material&&el.dataset.key!==q.material){
      const m=bank.materials[q.material],start=(Number(q.material)-1)%10+1;
      el.dataset.key=q.material;el.tabIndex=0;
      el.innerHTML=`<div class="material-title">第 ${Math.floor(id/10)+1} 组 · 第 ${start}–${start+4} 题共用资料</div>
       ${m.text?'<p>'+para(m.text)+'</p>':''}${picture(m.image,'mat','资料分析图表，点击放大')}`;
      el.scrollTop=0;
    }
    const box=$('#question');
    box.innerHTML=`<div class="question-text"><span class="q-no">${i+1}</span><div class="stem">${para(q.text)}</div></div>
      ${picture(q.image,'q','题目配图，点击放大')}
      <div class="choices">${q.options.map((o,j)=>{
        const k=ABCD[j],text='<span>'+k+'.</span><span>'+para(o)+'</span>';
        return locked?'<div class="choice '+(k===a.key?'correct':k===set.a[i]?'incorrect':'')+'">'+text+'</div>':btn('p:pick:'+k,text,'choice');
      }).join('')}</div>
      ${locked?`<article class="analysis"><div class="analysis-heading"><b>${icon('book',18)}答案解析</b><span>${a.adapted?'据资料整理':'资料解析'}</span></div>
        <div class="keyline">参考答案 <strong>${a.key}</strong>　你的答案 <strong class="${status(i)}">${set.a[i]}</strong></div>
        ${a.dispute?'<div class="note">原资料存在争议，按配套答案批改，建议复核。</div>':''}
        <div class="reason">${para(a.explanation)}</div>${picture(a.image,'sol','解析配图，点击放大')}</article>`:''}`;
    box.scrollTop=0;$('.desk-body').classList.remove('open');
    nav();strip();
    if(feedbackJump&&locked)box.scrollTop=Math.max(0,$('.analysis').getBoundingClientRect().top-box.getBoundingClientRect().top-box.clientHeight*.32);
  }
  function pick(letter){
    if(busy||set.ok[set.i]!==null||!ABCD.includes(letter))return;
    set.a[set.i]=set.a[set.i]===letter?'':letter;remember();nav();strip();
  }
  function mark(){
    if(busy)return;
    const id=set.ids[set.i];
    remember(r=>{r.stars=r.stars.includes(id)?r.stars.filter(x=>x!==id):[...r.stars,id]});
    nav();
  }
  function finish(){
    if(busy||set.done)return;
    const unconfirmed=set.mode==='step'?set.ok.findIndex(x=>x===null):set.a.indexOf('');
    if(unconfirmed>=0){
      show(unconfirmed);toast(set.mode==='step'?'请先确认第 '+(unconfirmed+1)+' 题的答案':'请先作答第 '+(unconfirmed+1)+' 题');return;
    }
    if(set.mode==='step'){set.done=true;remember();summary();return}
    popup('确认提交本组',`<p>已答完 ${set.ids.length} 题。提交后不能修改答案，可以逐题查看解析。</p>`,btn('close','继续检查','plain')+btn('p:submit','确认提交','primary'));
  }
  async function grade(all){
    if(busy||set.done||all!==(set.mode==='batch')||(all?set.a.includes(''):!set.a[set.i]||set.ok[set.i]!==null))return;
    const v=token;busy=true;close();strip();
    try{
      const result=await getBank(subject,true);
      if(!ui.current(v))return;
      keys=result;
      const updated={};
      for(const i of all?set.ids.keys():[set.i]){
        const id=set.ids[i];
        set.ok[i]=set.a[i]===keys[id].key;
        updated[id]={right:set.ok[i]};
      }
      busy=false;
      set.done=set.ok.every(x=>x!==null);
      remember(r=>Object.assign(r.last,updated));
      if(all)summary();
      else{
        if(set.done){point(subject.id+'/'+group+'/review');$('.desk-actions').innerHTML=btn('p:summary','本组结果','submit white')}
        show(set.i,true);
      }
    }catch(e){
      if(!ui.current(v))return;
      busy=false;strip();toast('批改失败，答案已保留，请检查网络后重试');console.error(e);
    }
  }
  function summary(){
    if(!set.done)return;
    view='summary';point(subject.id+'/'+group);
    const n=set.ids.length,hit=correct(),bad=n-hit,hasNext=Number(group)<subject.titles.length;
    const items=set.ids.map((id,i)=>btn('p:see:'+i,i+1,'num '+status(i)+(rec.stars.includes(id)?' marked':''),'aria-label="第 '+(i+1)+' 题解析"')).join('');
    page('练习结果',`<div class="section-title"><h2>${subject.name} · ${setName(group)}</h2>${btn('p:back',icon('back',16)+'返回分组','link')}</div>
      <section class="result-box">
        <div class="ring" style="--score:${rate(hit,n)}"><strong>${rate(hit,n)}</strong><span>正确率</span></div>
        <div class="result-main"><h3>本组已完成</h3><p>${feedbackName(set.mode)}　共 ${n} 题</p>
        <div class="stats"><div><b>${hit}</b>答对</div><div><b>${bad}</b>答错</div><div><b>${set.ids.filter(id=>rec.stars.includes(id)).length}</b>标记</div></div></div>
        <div class="report-actions">${btn('p:see:0','全部解析 '+icon('arrow',16),'primary')}${btn('p:errors','查看错题','plain',bad?'':'disabled')}</div>
      </section>
      <div class="section-title"><h2>答题情况 <small>点题号看解析</small></h2></div>
      <div class="paper-box sp-results">${items}</div>
      <div class="sp-complete">${btn('p:again:'+group,icon('refresh',16)+'再练一遍','plain')}${hasNext?btn('p:start:'+(Number(group)+1),'下一组 '+icon('next',16),'primary'):btn('practice','其他板块','primary')}</div>`);
  }
  function action(code){
    const [,act,value,arg]=code.split(':');
    if(act==='topic')return open(value);
    if(act==='back')return open(subject.id);
    if(act==='resume')return open(value,arg);
    if(act==='pool')return pool(value,arg);
    if(act==='pool-start'){
      subject=find(value);rec=records(subject);
      const ids=arg==='wrong'?stats(rec).wrong:[...rec.stars].sort((a,b)=>a-b);
      if(ids.length)start(arg,ids);else open(value);
      return;
    }
    if(busy)return;
    switch(act){
      case 'reload':open(subject.id,group,set.done?'review':'');break;
      case 'filter':filter=['',...new Set(subject.titles)][Number(value)];topic();break;
      case 'mode':write('practice.mode',value);topic();break;
      case 'start':start(value);break;
      case 'again':
        popup('重新练习',`<p>本次将重新练习「${setName(value)}」，采用${feedbackName(feedback())}。新结果会替换本组记录，已标记的题目保留。</p>`,btn('close','取消','plain')+btn('p:reset:'+value,'重新练习','primary'));break;
      case 'reset':start(value,rec.sets[value].ids);break;
      case 'go':show(Number(value));break;
      case 'pick':pick(value);break;
      case 'star':mark();break;
      case 'confirm':grade(false);break;
      case 'submit':grade(true);break;
      case 'finish':finish();break;
      case 'summary':summary();break;
      case 'see':case 'errors':
        set.i=act==='errors'?set.ok.indexOf(false):Number(value);reviewOnly=act==='errors';loadSet();break;
      case 'toggle':reviewOnly=!reviewOnly;show(positions()[0]);break;
    }
  }
  function keydown(e){
    if(view!=='desk'||e.altKey||e.ctrlKey||e.metaKey||busy)return;
    const k=e.key.toUpperCase();
    if(k==='ESCAPE')return $('.desk-body').classList.remove('open');
    if(k==='ARROWLEFT'||k==='ARROWRIGHT'){
      const ids=positions(),i=ids[ids.indexOf(set.i)+(k==='ARROWLEFT'?-1:1)];
      if(i!=null)show(i);
      e.preventDefault();return;
    }
    if(e.repeat)return;
    if(ABCD.includes(k))pick(k);
    if(k==='M')mark();
  }
  return {open,action,help,keydown};
}
