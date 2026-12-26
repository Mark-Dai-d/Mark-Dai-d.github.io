'use strict';
function createPractice(ui){
  const {root,$,btn,ib,icon,shell,esc,picture,para,popup,close,toast,read,write,applyPrefs,ABCD}=ui;
  const range=(start,n)=>Array.from({length:n},(_,i)=>start+i);
  const series=[
    {id:'base',name:'基础练习'},
    {id:'sprint',name:'2027 判断冲刺'},
    {id:'papers',name:'2027 套卷刷题'}
  ];
  const mathSeries=[series[0],{id:'course',name:'数量关系通关课'},{id:'extra',name:'补充练习'}];
  // Stable question numbers across the three original banks. Append new groups
  // rather than renumbering them, as group numbers are used in saved attempts.
  const politics=[
    {id:'base',name:'党的建设',topics:[
      ['全面从严治党','中央全会、党的自我革命与基本原则',[16,10,9,15,14,97]],
      ['党性修养与组织建设','理论学习、民主集中制与干部队伍',[3,8,13,1,4,11]],
      ['纪律建设与反腐败','依规治党、监督体系与管党治党责任',[5,6,7,2,12]],
      ['新时代党的建设思想','“十四个坚持”与党建工作要求',[279,284,280,278]]
    ]},
    {id:'thought',name:'新时代思想',topics:[
      ['理论体系与方法论','两个结合、十个明确与六个必须坚持',[24,21,22,19,20,28,29,31]],
      ['中国式现代化','基本路线、中心任务与党的领导',[18,25,23,17,27,30,26]],
      ['人民立场与深化改革','群众路线、共同富裕与改革方法',[32,35,33,37,34,36,58]],
      ['新发展理念与新发展格局','高质量发展、双循环与供需关系',[47,57,56,54,40]],
      ['社会主义基本经济制度','所有制、收入分配与市场机制',[41,45,53,46,55,48]],
      ['现代化产业体系','实体经济与新质生产力',[52,49,42,44,51]],
      ['乡村振兴与区域发展','农业强国、新型城镇化与空间布局',[38,43,39,50]],
      ['教育、科技、人才','教育强国、科研创新与人才培养',[61,62,63,60,59,64]],
      ['全过程人民民主','人民代表大会制度、协商民主与基层自治',[65,68,75,71,72,69]],
      ['统一战线与法治建设','民族工作、统一战线与全面依法治国',[74,67,73,66,70]],
      ['文化建设','文化自信、精神谱系与中华文明',[77,78,83,84,81]],
      ['民生保障与社会治理','就业、收入、公共服务与人民健康',[80,82,76,79]],
      ['生态文明与国家安全','生态保护、发展与安全、风险防范',[85,88,86,87,89]],
      ['国防建设与祖国统一','强军目标、一国两制与港澳治理',[92,93,94,91,90]],
      ['中国特色大国外交','对外关系布局、全球倡议与全球治理',[96,99,95,100,98]]
    ]},
    {id:'marx',name:'马克思主义',topics:[
      ['马克思主义的创立','时代背景、理论来源与鲜明特征',[104,106,103,112]],
      ['唯物论','哲学基本问题、物质、运动与意识',[101,110,105,108,102,109,107,111]],
      ['辩证法与矛盾分析','联系与发展、矛盾规律及其应用',[124,113,120,121,123,132,116,131]],
      ['辩证法的规律与范畴','质量互变、辩证否定与基本范畴',[118,122,114,115,117,119,133]],
      ['认识论','实践、认识发展的过程与真理检验',[130,125,129,126,127,128]],
      ['唯物史观','生产关系、社会基本矛盾与人民群众',[134,135,137,138,136]],
      ['商品与价值','商品二因素、劳动二重性与价值量',[140,146,149,148,144]],
      ['货币、资本与剩余价值','货币职能、资本增殖与剩余价值计算',[147,145,141,142,143,139]]
    ]},
    {id:'history',name:'中共党史',topics:[
      ['建党历程','五四运动、早期组织、中共一大和二大',[164,160,158,155,161,152,153,162,156]],
      ['大革命时期','国共合作、工人运动与中共五大',[151,157,163,154,159,150]],
      ['革命道路的探索','武装起义、井冈山道路与古田会议',[165,166,169,174,176]],
      ['红军长征','长征路线、遵义会议与长征精神',[168,170,172,175,171,173,167]],
      ['抗日战争','抗日民族统一战线、延安整风与中共七大',[186,180,181,177,185,178,183]],
      ['解放战争与新中国成立','三大战役、抗美援朝与社会主义改造',[179,184,182,192,193,189,195]],
      ['改革开放与现代化建设','十一届三中全会、南方谈话与发展战略',[190,196,197,191,188]],
      ['党的理论创新与战略部署','党的指导思想、历史决议与党的二十大',[200,199,194,198,187]]
    ]},
    {id:'guangdong',name:'广东政策',topics:[
      ['省政府工作报告 · 2025 年回顾','经济运行、科技创新与县域经济',[212,210,211,204,214,201]],
      ['“十四五”发展成就','经济结构、大湾区建设、开放与民生',[205,217,208,213,206,202,207,209,216]],
      ['“十五五”规划与发展目标','发展定位、主要目标与工作原则',[215,203,227,235,226]],
      ['2026 年经济工作部署','实体经济、产业布局、内需与开放',[230,233,234,236,220,231,218,229,228]],
      ['2026 年城乡发展与民生','百千万工程、海洋强省与政府建设',[223,232,221,222,219,224,225]],
      ['高质量发展大会 · 产业融合','大会主题、现代化产业体系与两业融合',[247,237,244,245,238,248,246]],
      ['高质量发展大会 · 企业创新','产业集群、企业培育与人才集聚',[242,243,239,240,249,241]],
      ['2025 年考察广东','规划部署、改革开放与组织保障',[261,251,252,264,265,258]],
      ['横琴与粤港澳大湾区','横琴开发、深中通道与湾区互联互通',[256,250,259,257,260]],
      ['广东高质量发展实践','粮食安全、水资源配置与产业科技创新',[255,263,254,253,262]]
    ]},
    {id:'current',name:'重要时政',topics:[
      ['重要纪念讲话','建党纪念、理论创新与全面建设小康社会',[270,269,266,288,289,290,291]],
      ['科技创新与基础研究','科技强国、科研机制与人才培养',[268,271,267,277,272,273]],
      ['人工智能与未来产业','人工智能治理、技术攻关与产业政策',[276,274,275,286,281,287]],
      ['防灾减灾救灾','风险防范、协同联动与灾后安置',[285,282,283]],
      ['上合组织与金砖合作','区域合作、多边机制与全球发展',[296,294,295,292,297,293]],
      ['广东时政','区域联动、县域经济与绿色转型',[300,299,298]]
    ]}
  ];
  // Frozen indices in verbal-past.json keep numbering stable across sessions.
  const mixedVerbal=[
    ['逻辑填空','根据上下文选择最恰当的词语',[118,84,59,19,126,89,58,30,1,51,81,125,83,56,115,0,33,52,82,121,18,93,45,119,60,95,129,15,92,46,117,4,32,53,80,124,87,49,120,86,57,34,2,123,94,55,17,128,48,90,127,85,47,31,16,3,116,88,54,122,91,50]],
    ['片段阅读','把握文段主旨、作者意图和关键信息',[75,147,100,5,25,77,97,149,39,65,96,145,6,70,136,109,28,41,71,111,146,67,14,106,142,21,69,140,107,8,43,62,104,131,29,68,108,130,9,78,36,101,139,79,26,141,98,66,13,99,132,72,40,103,135,22,74,12,76,133,105,42,110,73,138,11,24,102,143,63]],
    ['语句表达','判断语句顺序、补全语句或推断下文',[7,38,137,61,20,112,35,134,27,114,144,37,64,10,23,113,148,44]],
  ];
  const seriesFor=id=>id==='politics'?politics:id==='math'?mathSeries:id==='reasoning'?series:[];
  const isPaper=id=>id==='papers'||id==='course';
  function makeSubject([id,name,desc,color,path,titles]){
    const groups=[],parts=[];
    const add=(source,order,title,kind,ids,label,subtitle)=>groups.push({
      source,order,title,kind,ids,label,subtitle,number:groups.length+1
    });
    if(id==='politics'){
      for(const section of politics){
        section.topics.forEach(([title,subtitle,ids],i)=>{
          add(section.id,i+1,title,section.name,ids.map(n=>n-1),title,subtitle);
        });
      }
      for(let n=1;n<=3;n++)parts.push({theory:n,offset:(n-1)*100,size:100});
      return {id,name,desc,color,path,groups,total:300,parts};
    }
    titles.forEach((title,i)=>add('base',i+1,title,title,range(i*10,10),'第 '+(i+1)+' 组'));
    const baseCount=titles.length*10;
    parts.push({file:id,offset:0,size:baseCount});
    let total=baseCount;
    if(id==='verbal'){
      for(const [i,[kind,hint,indices]] of mixedVerbal.entries()){
        add('mixed',i+1,kind,kind,indices.map(j=>j+baseCount),kind,hint);
        total+=indices.length;
      }
      parts.push({file:'verbal-past',offset:baseCount,size:total-baseCount});
    }
    if(id==='reasoning'){
      // Keep the original IDs, group numbers and local progress stable.
      const chapters=[
        ['图形推理',[['平面图形高频考点',15],['空间图形',8],['平面拼合',3]]],
        ['类比推理',[['语义关系',3],['逻辑关系',12],['语法关系',2],['拆分与纵向对比',5]]],
        ['逻辑判断',[['翻译推理',8],['真假推理',3],['组合排列',5],['论证分析',12],['原因解释',4],['日常结论',2]]]
      ];
      let order=0,sharedId;
      for(const [kind,lessons] of chapters){
        for(const [title,n] of lessons){
          const ids=range(total,n);
          if(title==='翻译推理')sharedId=ids[5];
          add('sprint',++order,title,kind,ids,'冲刺 · '+title);
          total+=n;
        }
      }
      for(let i=1;i<=2;i++){
        // Paper 1, question 22 repeats question 6 in the translation reasoning lesson.
        const ids=range(total,i===1?34:35);
        total+=ids.length;
        if(i===1)ids.splice(21,0,sharedId);
        add('papers',i,'判断推理套卷'+(i===1?'一':'二'),'综合',ids,'套卷'+(i===1?'一':'二'));
      }
      parts.push({file:'reasoning-2027',offset:baseCount,size:total-baseCount});
    }
    if(id==='math'){
      // Keep questions shared across papers in both sets but count them only once.
      const labels='一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十'.split(' ');
      for(const [i,label] of labels.entries()){
        const order=i+1, title='组卷'+label;
        const ids=Array.from({length:15},(_,j)=>{
          if(order===8&&j===12)return groups[titles.length+1].ids[12]; // Paper 2, Q13
          if(order===10&&j===13)return 55; // Base group 6, Q6
          return total++;
        });
        add('course',order,title,'综合',ids,title);
      }
      add('extra',1,'数学运算补充练习','数学运算',range(total,8),'补充练习');
      total+=8;
      parts.push({file:'math-course',offset:baseCount,size:total-baseCount});
    }
    return {id,name,desc,color,path,groups,total,parts};
  }
  const subjects=[
    ['politics','政治理论','党的建设、理论、党史、广东政策与时政','#c24343','M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0',[]],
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
  ].map(makeSubject);
  const find=id=>subjects.find(s=>s.id===id);
  const storeKey=s=>'practice.'+s.id+(s.id==='verbal'?'.mixed':'');
  // Import the previous year and lesson attempts once. Their group numbers
  // overlapped the new ones, so leave the original browser record intact.
  function importVerbal(s,old){
    const sets={},attempts=[];
    for(const [key,run] of Object.entries(old.sets)){
      if(Number(key)>5)attempts.push(run);
      else sets[key]=run;
    }
    attempts.sort((a,b)=>a.time-b.time);
    for(const g of s.groups.filter(g=>g.source==='mixed')){
      const ids=g.ids,a=ids.map(()=>''),ok=ids.map(()=>null);
      let time=0,mode='step',cursor=-1;
      for(const run of attempts){
        run.ids.forEach((id,j)=>{
          const pos=ids.indexOf(id);
          if(pos<0)return;
          if(run.a[j]){
            a[pos]=run.a[j];ok[pos]=run.ok[j];
            time=run.time;mode=run.mode;
          }
          if(!run.done&&j===run.i){cursor=pos;time=run.time;mode=run.mode}
        });
      }
      if(!a.some(Boolean)&&cursor<0)continue;
      const next=ok.indexOf(null),done=next===-1;
      // Already confirmed answers stay locked while unfinished questions remain editable.
      if(ok.some(v=>v!==null))mode='step';
      const i=done?0:cursor>=0&&ok[cursor]===null?cursor:next;
      sets[g.number]={ids,mode,i,a,ok,done,time};
    }
    return {...old,sets};
  }
  function records(s){
    const key=storeKey(s),current=read(key,null);
    if(current)return current;
    const old=s.id==='verbal'&&read('practice.verbal',null);
    if(old){
      const next=importVerbal(s,old);
      write(key,next);
      return next;
    }
    return {last:{},stars:[],sets:{}};
  }
  const feedback=()=>read('practice.mode','step')==='batch'?'batch':'step';
  const feedbackName=m=>m==='batch'?'组末批改':'逐题解析';
  const rate=(n,t)=>t?Math.round(100*n/t)+'%':'—';
  const serial=n=>String(n).padStart(2,'0');
  const labels={wrong:'错题重练',star:'标记练习'};
  const setName=(g,s=subject)=>labels[g]||s.groups[g-1].label;
  const validSet=(s,g)=>g==='wrong'||g==='star'||(/^[1-9]\d*$/.test(g)&&Number(g)<=s.groups.length);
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
      <li><b>分组练习</b>基础练习每组 10 题，判断冲刺分为 13 节，判断套卷每套 35 题。数量关系通关课每套 15 题，另有 8 道补充题。所有练习不限时。训练进度和模考记录分开保存。</li>
      <li><b>言语理解</b>历年真题混排，选择逻辑填空、片段阅读或语句表达即可连续练习。可随时返回并续练。另有 50 道基础练习。</li>
      <li><b>逐题解析</b>选择后点「确认答案」立即看解析。确认前可以改选，确认后本次答案锁定。</li>
      <li><b>组末批改</b>全组答完再提交，提交前可以检查和修改答案。</li>
      <li><b>复习</b>答错的题自动收进对应板块，重做答对后移出。标记题由你手动增删。统计按每题最近一次批改结果计算。同一板块里的重复题只计一次进度，各组分别计分。</li>
      <li><b>资料说明</b>部分计算式已转写，原题涉及时政、政策及统计数据时，请按材料所述时期作答。</li>
    </ol><div class="shortcuts">${icon('keyboard')} A–D 选择　← → 切题　M 标记</div>`,btn('close','我知道了','primary'));
  }
  const cache=new Map();
  function fetchPart(part,answers){
    if(part.theory)return ui.fetchData(part.theory,answers?'solutions':'paper');
    const f=part.file+(answers?'-answers':'');
    if(!cache.has(f))cache.set(f,fetch('./practice/'+f+'.json').then(r=>{
      if(!r.ok)throw Error('资料加载失败');return r.json();
    }).then(data=>{
      if((answers?data:data.questions)?.length!==part.size)throw Error('资料不完整');
      return data;
    }).catch(e=>{cache.delete(f);throw e}));
    return cache.get(f);
  }
  async function getBank(s,answers=false){
    const parts=s.parts.filter(p=>set.ids.some(id=>id>=p.offset&&id<p.offset+p.size));
    const data=await Promise.all(parts.map(p=>fetchPart(p,answers)));
    if(s.parts.length===1)return data[0];
    const items=[];
    data.forEach((bank,i)=>{
      const rows=answers?bank:bank.questions;
      rows.forEach((item,j)=>{items[parts[i].offset+j]=item});
    });
    return answers?items:{questions:items};
  }
  let source='base';
  const collection=()=>subject.groups.filter(g=>g.source===source);
  const kinds=()=>['',...new Set(collection().map(g=>g.kind))];
  let view='',token=0,subject,rec,group,set,bank,keys,busy=false,filter='',reviewOnly=false;
  function point(path=''){
    history.replaceState(null,'','#practice'+(path?'/'+path:''));
  }
  // Give the three mixed sets their own URLs, separate from old numeric links.
  function setPath(){
    const mixed=subject.groups[group-1]?.source==='mixed';
    return subject.id+'/'+(mixed?'type-':'')+group;
  }
  function route(id,g,screen){
    if(id==='verbal'){
      if(/^type-[678]$/.test(g))g=g.slice(5);
      else if(/^\d+$/.test(g)&&Number(g)>5){
        const old=read('practice.verbal',null)?.sets?.[g];
        const question=old?.ids[old.i];
        g=find(id).groups.find(x=>x.source==='mixed'&&x.ids.includes(question))?.number;
      }
    }
    open(id,g,screen);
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
      <article class="sp-card${s.id==='politics'?' sp-politics':''}" style="--accent:${s.color}">
        <div class="sp-card-heading">${symbol(s)}<div><h3>${s.name}${s.id==='politics'?'<span class="sp-badge">不限时</span>':s.id==='verbal'?'<span class="sp-badge sp-verbal-badge">新增 150 道真题</span>':s.id==='reasoning'?'<span class="sp-badge">2027 新题</span>':s.id==='math'?'<span class="sp-badge">新增 20 套</span>':''}</h3><p>${s.desc}</p></div></div>
        <div class="sp-track-text"><span>已练 <b>${done}</b> / ${s.total} 题</span><span>${s.id==='verbal'?'3 个题型':s.groups.length+' 组'}</span></div>
        <div class="sp-track"><i style="width:${100*done/s.total}%"></i></div>
        <div class="sp-card-actions">
        ${btn('p:pool:'+s.id+':wrong',icon('refresh',15)+'错题 '+wrong.length,'sp-mini',wrong.length||r.sets.wrong&&!r.sets.wrong.done?'':'disabled')}
        ${btn('p:pool:'+s.id+':star',icon('star',16)+'标记 '+r.stars.length,'sp-mini',r.stars.length||r.sets.star&&!r.sets.star.done?'':'disabled')}
        ${btn('p:topic:'+s.id,(active||done===s.total?'查看分组':'选组练习')+icon('next',15),'primary sp-start','aria-label="'+s.name+'，选择练习组"')}
        </div>
      </article>`).join('');
    page('专项训练',`<section class="hero sp-hero"><div class="hero-text">
      <h1>专项训练</h1><div class="features"><span>${icon('grid')}${subjects.length} 个板块</span><i></i><span>${icon('book')}共 ${total} 题</span><i></i><span>${icon('circle')}已练 ${done} 题</span></div>
    </div></section>
    <div class="section-title"><h2>选择板块 <small>共 ${subjects.reduce((n,s)=>n+s.groups.length,0)} 组</small></h2>
     ${latest?btn('p:resume:'+latest.s.id+':'+latest.active[0],icon('history',16)+'继续'+latest.s.name+' · '+setName(latest.active[0],latest.s),'link sp-resume'):''}
    </div><section class="sp-grid">${cards}</section>`);
  }
  function modes(){
    return `<div class="sp-modes" aria-label="批改方式">${['step','batch'].map(m=>btn('p:mode:'+m,feedbackName(m),'','aria-pressed="'+(feedback()===m)+'"')).join('')}</div>`;
  }
  function topic(){
    const {name,id,total}=subject;
    const {done,correct,wrong}=stats(rec);
    const list=collection(),tabs=kinds();
    const mixed=source==='mixed';
    const collections=seriesFor(id);
    const switcher=!collections.length?'':`<div class="sp-series" role="group" aria-label="选择${name}${id==='politics'?'专题':'资料'}">${collections.map(({id,name})=>{
      const sets=subject.groups.filter(g=>g.source===id),n=sets.reduce((sum,g)=>sum+g.ids.length,0);
      const practised=subject.id==='politics'?sets.reduce((sum,g)=>sum+g.ids.filter(i=>rec.last[i]).length,0):0;
      const detail=practised?'已练 '+practised+' / '+n+' 题':sets.length+(isPaper(id)?' 套':' 组')+' · '+n+' 题';
      return btn('p:series:'+id,'<b>'+name+'</b><span>'+detail+'</span>','','aria-pressed="'+(source===id)+'"');
    }).join('')}</div>`;
    const filters=!mixed&&tabs.length>2?`<div class="sp-tabs">${tabs.map((t,i)=>
      btn('p:filter:'+i,t||'全部',filter===t?'chosen':'','aria-pressed="'+(filter===t)+'"')).join('')}</div>`:'';
    const heading=mixed?'真题专项':id==='verbal'?'基础练习':id==='politics'?'选择考点':isPaper(source)?'选择套卷':'选择分组';
    const selected=list.filter(g=>!filter||filter===g.kind);
    const groups=selected.map(({number,order,kind,title,ids,label,subtitle})=>{
      const r=rec.sets[number],n=ids.length;
      const state=r?.done?'答对 '+r.ok.filter(Boolean).length+' / '+n+' 题':
        !r?n+' 题':r.mode==='step'?'已确认 '+r.ok.filter(x=>x!==null).length+' / '+n:'已答 '+r.a.filter(Boolean).length+' / '+n;
      const desc=subtitle?subtitle+(r?' · '+feedbackName(r.mode):''):source==='sprint'?kind+' · 冲刺第 '+order+' 组':source==='papers'?'图形 10 题 · 类比 5 题 · 逻辑 20 题':
        source==='course'?'数字推理 5 题 · 数学运算 10 题':source==='extra'?'原题本第 8–15 题 · 答案另行推算':
        label+'　'+(r?feedbackName(r.mode):'第 '+(ids[0]+1)+'–'+(ids[n-1]+1)+' 题');
      return `<div class="sp-row"><span class="sp-index">${serial(order)}</span>
        <div class="sp-title"><h3>${title}</h3><p>${desc}</p></div>
        <span class="sp-state ${r?.done?'pass':r?'live':''}">${state}</span>
        <div class="sp-row-actions">${r?.done?btn('p:again:'+number,'重练','link'):''}
        ${btn('p:start:'+number,(r?.done?'查看结果':r?'继续练习':'开始练习')+icon('arrow',16),r?.done?'plain':'primary')}</div></div>`;
    }).join('');
    const alternate=id!=='verbal'?'':mixed?btn('p:series:base','基础练习（50 题）'+icon('next',16),'link'):btn('p:series:mixed','返回真题专项'+icon('next',16),'link');
    page(name,`<div class="sp-breadcrumb">${btn('practice',icon('back',17)+'全部板块','link')}${alternate}</div>
      <section class="sp-topic-head paper-box"><div class="sp-card-heading">${symbol(subject)}<div><h1>${name}</h1>
      <p>已练 ${done} / ${total} 题　正确率 ${rate(correct,done)}</p></div></div>
      <div class="sp-tools">${['wrong','star'].map((k,i)=>{
        const n=i?rec.stars.length:wrong.length,run=rec.sets[k];
        return btn('p:pool:'+id+':'+k,icon(i?'star':'refresh',16)+(run&&!run.done?'继续'+(i?'标记练习':'错题重练'):labels[k]+' '+n),'plain',n||run&&!run.done?'':'disabled');
      }).join('')}</div></section>
      ${switcher}
      <div class="section-title"><h2>${heading} <small>共 ${mixed?list.reduce((n,g)=>n+g.ids.length,0)+' 题':selected.length+(isPaper(source)?' 套':' 组')}</small></h2>${modes()}</div>
      <p class="sp-hint">${mixed?'不限时，随时可续练。':id==='politics'?'不限时，解析附课件页码。':''}${feedback()==='step'?'每题确认后查看解析':'答完本组后统一提交批改'}${mixed?'。':'，已开始的练习保留原方式。'}</p>
      ${filters}<section class="paper-box sp-sets">${groups}</section>
      ${source==='course'?'<p class="sp-hint sp-shared">组卷八、组卷十各有 1 题与其他练习重复。进度只计一次，各套分别计分。</p>':''}
      ${id==='reasoning'&&source!=='base'?'<p class="sp-hint sp-shared">冲刺和套卷有 1 道相同的题目，进度只计一次，各组分别计分。</p>':''}`);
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
    const target=subject.groups[Number(g)-1];
    const defaultSource=id==='verbal'?'mixed':'base';
    const section=(id==='verbal'&&g==='base')||seriesFor(id).some(s=>s.id===g);
    source=target?.source||(section?g:defaultSource);
    if(!validSet(subject,g)||!rec.sets[g]){
      point(subject.id+(source===defaultSource?'':'/'+source));view='topic';topic();return;
    }
    group=g;set=rec.sets[group];
    if(set.done&&screen!=='review')summary();else loadSet();
  }
  function start(g,ids){
    if(!validSet(subject,g))return;
    rec=records(subject);
    if(ids||!rec.sets[g]){
      if(!ids&&!/^\d+$/.test(g))return;
      rec.sets[g]=fresh(g,ids||subject.groups[g-1].ids);write(storeKey(subject),rec);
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
    point(setPath()+(set.done?'/review':''));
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
  function areaName(id,i){
    const g=subject.groups[Number(group)-1];
    const q=bank.questions[id];
    if(subject.id==='verbal'&&q.kind)return q.kind;
    if(g?.source==='course')return i<5?'数字推理':'数学运算';
    if(g?.source==='papers')return i<10?'图形推理':i<15?'类比推理':'逻辑判断';
    if(g)return g.title;
    const ref=subject.groups.find(x=>x.ids.includes(id));
    return ref?(ref.source==='sprint'?'冲刺 '+ref.order:ref.label)+' · 第 '+(ref.ids.indexOf(id)+1)+' 题':'复习';
  }
  function explanation(a){
    return para(a.explanation).replace(/\[图(\d+)\]/g,(_,n)=>picture(a.figures[n-1],'sol','解析图 '+n+'，点击放大'));
  }
  const count=()=>set.a.filter(Boolean).length;
  const correct=()=>set.ok.filter(Boolean).length;
  const status=i=>set.ok[i]===null?(set.a[i]?'answered':'blank'):set.ok[i]?'right':'wrong';
  const positions=()=>set.ids.map((_,i)=>i).filter(i=>!reviewOnly||!set.ok[i]);
  function workspace(){
    view='desk';document.body.className='in-test';
    document.title=subject.name+' · '+setName(group)+' · 专项训练';
    root.innerHTML=`<main class="desk sp-desk">
      <div class="desk-top">
        ${btn('p:back',icon('back')+(source==='mixed'?'返回题型':'返回分组'),'sp-exit')}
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
    const paper=subject.groups[group-1]?.source;
    const areas=paper==='course'?['数字推理','数学运算']:paper==='papers'?['图形推理','类比推理','逻辑判断']:null;
    const sections=areas?areas.map(name=>[name,indices.filter(j=>areaName(ids[j],j)===name)]):
      [[setName(group),indices]];
    side.innerHTML=`<div class="side-head"><strong>答题卡</strong><span>${progress} / ${n}</span>${ib('hide-side','x','收起答题卡','mobile-nav')}</div>
      <div class="mini-progress"><i style="width:${100*progress/n}%"></i></div>
      <div class="side-scroll">${sections.filter(([,nums])=>nums.length).map(([name,nums])=>`<div class="sect"><h4>${name}</h4>
      <div class="numbers">${nums.map(j=>btn('p:go:'+j,j+1,'num '+status(j)+(i===j?' current':'')+(rec.stars.includes(ids[j])?' marked':''),
      'aria-label="第 '+(j+1)+' 题，'+({right:'正确',wrong:'错误',answered:'已选',blank:'未答'})[status(j)]+'"'+(i===j?' aria-current="true"':''))).join('')}</div></div>`).join('')}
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
    $('#area-name').textContent=areaName(id,i);
    const hint=set.done?'查看题目与解析':set.mode==='step'?'选好后确认答案，即可查看解析。':'完成本组后统一批改，提交前可以修改。';
    $('#instruction').textContent=hint;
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
      ${locked?`<article class="analysis"><div class="analysis-heading"><b>${icon('book',18)}答案解析</b><span>${a.pages?'课件第 '+esc(a.pages)+' 页':a.authored?'补写解析':a.adapted?'据资料整理':'资料解析'}</span></div>
        <div class="keyline">参考答案 <strong>${a.key}</strong>　你的答案 <strong class="${status(i)}">${set.a[i]}</strong></div>
        ${a.dispute?'<div class="note">原资料存在争议，按配套答案批改，建议复核。</div>':''}
        <div class="reason">${explanation(a)}</div>${picture(a.image,'sol','解析配图，点击放大')}</article>`:''}`;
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
        if(set.done){point(setPath()+'/review');$('.desk-actions').innerHTML=btn('p:summary','本组结果','submit white')}
        show(set.i,true);
      }
    }catch(e){
      if(!ui.current(v))return;
      busy=false;strip();toast('批改失败，答案已保留，请检查网络后重试');console.error(e);
    }
  }
  function summary(){
    if(!set.done)return;
    view='summary';point(setPath());
    const n=set.ids.length,hit=correct(),bad=n-hit,next=subject.groups[Number(group)];
    const hasNext=next?.source===source;
    const items=set.ids.map((id,i)=>btn('p:see:'+i,i+1,'num '+status(i)+(rec.stars.includes(id)?' marked':''),'aria-label="第 '+(i+1)+' 题解析"')).join('');
    page('练习结果',`<div class="section-title"><h2>${subject.name} · ${setName(group)}</h2>${btn('p:back',icon('back',16)+(source==='mixed'?'返回题型':'返回分组'),'link')}</div>
      <section class="result-box">
        <div class="ring" style="--score:${rate(hit,n)}"><strong>${rate(hit,n)}</strong><span>正确率</span></div>
        <div class="result-main"><h3>本组已完成</h3><p>${feedbackName(set.mode)}　共 ${n} 题</p>
        <div class="stats"><div><b>${hit}</b>答对</div><div><b>${bad}</b>答错</div><div><b>${set.ids.filter(id=>rec.stars.includes(id)).length}</b>标记</div></div></div>
        <div class="report-actions">${btn('p:see:0','全部解析 '+icon('arrow',16),'primary')}${btn('p:errors','查看错题','plain',bad?'':'disabled')}</div>
      </section>
      <div class="section-title"><h2>答题情况 <small>点题号看解析</small></h2></div>
      <div class="paper-box sp-results">${items}</div>
      <div class="sp-complete">${btn('p:again:'+group,icon('refresh',16)+'再练一遍','plain')}${hasNext?btn('p:start:'+(Number(group)+1),(source==='mixed'?'下一题型 ':isPaper(source)?'下一套 ':'下一组 ')+icon('next',16),'primary'):subject.id==='verbal'?btn('p:back',source==='mixed'?'返回题型':'返回分组','primary'):subject.id==='politics'?btn('p:back','选择其他考点','primary'):btn('practice','其他板块','primary')}</div>`);
  }
  function action(code){
    const [,act,value,arg]=code.split(':');
    if(act==='topic')return open(value);
    if(act==='back')return open(subject.id,source);
    if(act==='series')return open(subject.id,value);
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
      case 'filter':filter=kinds()[Number(value)];topic();break;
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
  return {open:route,action,help,keydown};
}
