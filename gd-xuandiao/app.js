'use strict';
(() => {
const $ = s => document.querySelector(s);
const root = $('#app'), modal = $('#modal');
const ABCD = ['A','B','C','D'];
const years = [2026,2025,2024,2023,2022,2021];
const duration = 90 * 60 * 1000;
const roman = '一二三四五六七八九十';
// Theory IDs are distinct from calendar years. The two modes share the same exam record.
const theory = {
  1:{title:'新时代思想与全面从严治党',summary:'二十届五中全会 · 中国式现代化 · 高质量发展 · 治国理政',
    sections:[[1,'全面从严治党'],[17,'理论与现代化'],[32,'人民立场与改革'],[38,'高质量发展'],[59,'教育科技人才'],[65,'民主与法治'],[76,'文化与民生'],[85,'生态与安全'],[90,'国防与统一'],[95,'外交与党建']]},
  2:{title:'马克思主义与党史',summary:'唯物论 · 辩证法 · 认识论 · 唯物史观 · 政治经济学 · 党史',
    sections:[[1,'理论渊源与唯物论'],[13,'唯物辩证法'],[25,'实践与认识'],[31,'原理应用'],[34,'唯物史观'],[39,'政治经济学'],[50,'建党与大革命'],[65,'革命道路与长征'],[77,'抗战与解放战争'],[87,'新中国与改革开放']]},
  3:{title:'广东政策与重要时政',summary:'省政府工作报告 · 高质量发展大会 · 考察广东 · 国内外重要会议',
    sections:[[1,'广东发展成效'],[18,'规划与工作部署'],[37,'高质量发展大会'],[50,'考察广东'],[66,'建党与科技创新'],[72,'人工智能与科研'],[78,'党建与集体学习'],[88,'纪念讲话'],[92,'上合与金砖合作'],[98,'广东时政']]}
};
const theoryIds=Object.keys(theory).map(Number);
const series=y=>'政治理论卷'+roman[y-1];
const label=y=>theory[y]?series(y)+' · '+title(y):y+' 年 · '+title(y);
const isTheoryList=()=>location.hash==='#politics';
function catalogButton(politics){
  const [name,count]=politics?['政治理论',theoryIds.length]:['历年真题',years.length];
  return btn(politics?'politics':'past',name+'<span>'+count+'</span>','catalog-btn','aria-pressed="'+(politics===isTheoryList())+'"');
}
function catalog(politics){
  history.replaceState(null,'',location.pathname+location.search+(politics?'#politics':''));
  home();
}
const title = y => theory[y]?.title || examTitle(y);
const examTitle = y => y === 2021 ? '综合行政能力测验' : y < 2024 ? '综合能力测试' : '行政职业能力测验';
const heading = y => theory[y] ? '广东选调 · '+series(y) : y === 2026 ? '2026 年广东省选调优秀大学毕业生考试'
  : y === 2021 ? '2021 年广东省选调生和急需紧缺专业公务员招录笔试' : y + ' 年度广东省选调应届优秀大学毕业生笔试';
const types = {
  常识判断:'请运用基本常识分析，从四个选项中选出最符合题意的一项。',
  逻辑填空:'根据题目要求，在四个选项中选出一个最恰当的答案。',
  阅读理解:'请阅读题干，根据文段内容选择最恰当的一项。',
  数字推理:'请观察数字之间的规律，选出最合适的一项。',
  数学运算:'请运用数学知识进行计算，选出最符合题意的一项。',
  图形推理:'请观察所给图形，从四个选项中选出符合要求的一项。',
  类比推理:'请比较词语之间的关系，选出最符合题意的一项。',
  逻辑判断:'根据题目给出的条件，选出最符合要求的一项。',
  科学推理:'请运用科学知识进行分析，选出最合理的一项。',
  资料分析:'请根据给定资料进行分析、比较和计算，选出最符合题意的一项。'
};
function groups(y) {
  if(theory[y]){
    const rows=theory[y].sections;
    return rows.map(([start,name],i)=>({start,end:(rows[i+1]?.[0]||101)-1,name,no:roman[i]}));
  }
  const defs = y === 2026 ? [[1,0],[16,1],[21,2],[31,6],[36,5],[46,7],[66,8],[71,3],[76,4],[86,9]]
    : y === 2025 ? [[1,0],[16,1],[21,2],[31,3],[36,4],[46,5],[51,6],[56,7],[76,8],[86,9]]
    : y === 2024 ? [[1,0],[16,1],[21,2],[31,4],[41,6],[46,3],[51,5],[61,7],[81,8],[86,9]]
    : y === 2022 ? [[1,0],[41,8],[51,1],[67,2],[86,9]]
    : [[1,0],[41,1],[y === 2021 ? 56 : 58,2],[76,8],[86,9]];
  return defs.map(([start,k],i)=>({start,end:(defs[i+1]?.[0]||101)-1,name:Object.keys(types)[k],no:roman[i]}));
}
const paths = {
  book:'M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 6v15',
  time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3.5 2',
  history:'M3 11a9 9 0 1 1 2.25 7.2M3 4.5V11h6M12 7v5l3.5 2',
  check:'M4 12.5 9.5 18 20 6',
  circle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8 12l3 3 5-6',
  list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  exam:'M7 3h10l3 3v15H4V3zM8 8h5M8 12h8M8 16h6',
  arrow:'M4 12h15m-6-6 6 6-6 6',
  prev:'m14.5 6-6 6 6 6',next:'m9.5 6 6 6-6 6',
  back:'M20 12H4m7-7-7 7 7 7',
  sort:'M7 20V4L3 8m14-4v16l4-4M7 4l4 4M17 20l-4-4',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5m0-9v.5',
  x:'M6 6l12 12M18 6 6 18',
  full:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  shrink:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
  write:'m16 4 4 4M4 20l4.5-1L21 6.5 17.5 3 5 15.5Z',
  star:'m12 2.8 2.9 6.1 6.8.9-5 4.8 1.3 6.6-6-3.2-6 3.2 1.3-6.6-5-4.8 6.8-.9Z',
  settings:'M10 2.8h4l.6 2.3 2 .9 2.2-1.1 2.4 3.6-1.7 1.7.2 2.6 1.6 1.7-2.2 3.9-2.5-.7-2 1.2-.5 2.4H10L9.4 19l-2-1.2-2.5.6-2.2-3.9 1.7-1.7v-2.5L2.8 8.5l2.3-3.6L7.4 6l2-.9zM15.2 12a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  home:'M3 11l9-8 9 8m-16-2v12h5v-7h4v7h5V9',
  safety:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8.5 11l2.5 2.5 4.5-5',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6M7 10h6M10 7v6',
  down:'m5 9 7 7 7-7',
  flag:'M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0',
  refresh:'M20 7v5h-5M4 17v-5h5M5 8a8 8 0 0 1 15 4M4 12a8 8 0 0 0 15 4',
  chart:'M5 20v-6h3v6ZM11 20V4h3v16ZM17 20V9h3v11Z',
  minus:'M5 12h14',plus:'M5 12h14M12 5v14',
  keyboard:'M2 5h20v14H2zM6 9h.5m3.5 0h.5m3.5 0h.5M18 9h.5M6 12h.5m3.5 0h.5m3.5 0h.5M18 12h.5M9 15h6',
  send:'M3 3l18 9-18 9 3-9zm3 9h15',
};
const icon=(n,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
const esc = t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(action,label,cls='',attrs='')=>'<button class="'+cls+'" data-do="'+action+'" '+attrs+'>'+label+'</button>';
const ib=(action,ic,label,cls='subtle')=>btn(action,icon(ic,20),cls,'title="'+label+'" aria-label="'+label+'"');
const pad=n=>String(n).padStart(2,'0');
function clock(ms){const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/3600)+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)}
function stamp(ms){const d=new Date(ms);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())}
let toastTime;
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTime);toastTime=setTimeout(()=>t.hidden=true,3000)}
const prefix='gd-xuandiao.v1.';
const memory={};let local=true;
function read(key,fallback){try{if(!local)return memory[key]??fallback;return JSON.parse(localStorage.getItem(prefix+key))??fallback}catch{return memory[key]??fallback}}
function write(key,val){memory[key]=val;try{localStorage.setItem(prefix+key,JSON.stringify(val))}catch{if(local)toast('浏览器无法保存记录，请保持本页开启');local=false}}
write('ready',true);
let prefs={name:'模拟考生',zoom:100,tone:'green',...read('prefs',{})};
let runs=read('runs',[]),run=null,paper=null,sol=null,mode='',filter='all',index=0,asc=false,version=0;
let zoomLevel=1;
const cache=new Map();
function fetchData(y,part){
  if(!years.includes(y)&&!theoryIds.includes(y))return Promise.reject(Error('试卷不存在'));
  const key=(theory[y]?'theory-':'')+y+'-'+part;
  if(!cache.has(key))cache.set(key,fetch('./data/'+key+'.json').then(r=>{
    if(!r.ok)throw Error('无法载入试卷');return r.json();
  }).then(data=>{
    if((part==='paper'?data.questions:data)?.length!==100)throw Error('文件不完整');return data;
  }).catch(err=>{cache.delete(key);throw err}));
  return cache.get(key);
}
function persist(){
  const prev=read('runs',runs);
  const pending=prev.find(r=>r.id===run.id);
  if(pending?.submitted&&!run.submitted){run=pending;report(run);return false}
  runs=[run,...prev.filter(r=>r.id!==run.id)].sort((a,b)=>b.start-a.start).slice(0,60);
  write('runs',runs);return true;
}
// Older saved theory attempts can still carry a deadline. Only past papers expire.
const due = (r,now=Date.now()) => !r.submitted && !theory[r.year] && now>=r.end;
const elapsedLabel = (r,separator='　') => r.end==null ? '' : separator+'用时 '+clock(r.submitted-r.start);
function expire(){
  runs=read('runs',runs);let updated=false;
  for(const r of runs){
    if(!r.submitted && theory[r.year] && r.end!=null){delete r.end;updated=true}
    if(due(r)){r.submitted=r.end;r.auto=true;updated=true}
  }
  if(updated)write('runs',runs);
}
const answered=r=>r.answers.filter(Boolean).length;
function popup(title,body,actions='',cls=''){
  modal.className=cls;
  modal.innerHTML='<div class="dialog-title"><h2>'+title+'</h2>'+ib('close','x','关闭')+'</div><div class="dialog-body">'+body+'</div>'+(actions?'<div class="dialog-actions">'+actions+'</div>':'');
  if(!modal.open)modal.showModal();
}
function close(){if(modal.open)modal.close()}
function help(){
  popup('考试须知',`<ol class="rules">
    <li><b>选择整卷</b>每卷含 100 道单选题。政治理论卷不限时，可分次作答，需手动交卷。历年真题限时 90 分钟，中途离开仍继续计时，到时自动交卷。</li>
    <li><b>选择答案</b>点击题目选项或下方 A–D 作答，再次选择可取消。点题号可跳转，星标用于稍后检查。配图可点击放大。</li>
    <li><b>整卷交卷</b>手动交卷前可检查未答题。交卷后可按题型查看得分，逐题核对答案和解析。</li>
    <li><b>计分说明</b>每题 1 分，未答 0 分。历年真题按回忆卷整理，部分解析为补写。政治理论模拟卷依据课件编写，时政和数据以课件所述时期为准。</li>
    <li><b>记录保存在本机</b>同一浏览器保留最近 60 次考试，清除网站数据后记录将丢失。请勿同时在多个标签页作答。</li>
   </ol><div class="shortcuts">${icon('keyboard')} A–D 作答　← → 切题　M 标记</div>`,btn('close','我知道了','primary'));
}
function shell(tab){
  return `<header class="top"><div class="wrap header-inner">
    <button data-do="home" class="brand"><img src="logo.svg" alt="">广东选调模拟机考系统</button>
    <nav>${btn('home','试卷中心',tab==='home'?'active':'')}${btn('practice','专项训练',tab==='practice'?'active':'')}${btn('history','考试记录',tab==='history'?'active':'')}</nav>
    <div class="tools">${btn('help',icon('book',17)+(tab==='practice'?'训练说明':'考试须知'),'help')}<i></i>${btn('profile','<img src="avatar.svg" alt=""><span>'+esc(prefs.name)+'</span>'+icon('down',14),'profile','aria-label="考生信息"')}</div>
    </div></header>`;
}
function person(){
  popup('考生信息','<label class="field">考生称呼<input id="name" autocomplete="off" maxlength="12" placeholder="模拟考生" value="'+esc(prefs.name)+'"></label><p class="muted">仅用于本机显示，无需填写真实姓名或证件号。</p>',btn('close','取消','plain')+btn('save-name','保存','primary'));
}
function docIcon(){
  return '<span class="doc-icon"><svg width="36" height="40" viewBox="0 0 36 40" fill="none" aria-hidden="true"><path fill="#b2d5ff" d="M4 8q0-3 3-3h18v29H7q-3 0-3-3z" transform="rotate(-9 15 20)"/><path d="M7 6a3 3 0 0 1 3-3h14l8 8v23q0 3-3 3H10q-3 0-3-3Z" fill="url(#docBlue)"/><path fill="#b6dfff" d="M24 3v5q0 3 3 3h5z"/><path d="M13 16h13m-13 5h13m-13 5h8" stroke="white" stroke-width="2.2" stroke-linecap="round"/></svg></span>';
}
const gradient='<svg class="defs" aria-hidden="true" width="0" height="0"><defs><linearGradient id="docBlue" x1=".1" y1="0" x2=".8" y2="1"><stop stop-color="#66b3ff"/><stop offset="1" stop-color="#2074ee"/></linearGradient></defs></svg>';
function paperRow(y){
  const r=runs.find(r=>r.year===y),ongoing=r&&!r.submitted;
  const name=theory[y]?'卷'+roman[y-1]+'　'+title(y):y+' 年广东选调生'+(y>2023?'行测':'综合能力')+'真题';
  const areas=theory[y]?theory[y].summary:y===2026?'常识判断 · 言语理解 · 判断推理 · 数量关系 · 资料分析'
    : y>2023?'常识判断 · 言语理解 · 数量关系 · 判断推理 · 科学推理 · 资料分析':y===2022?'常识判断 · 科学推理 · 言语理解 · 资料分析':'常识判断 · 言语理解 · 科学推理 · 资料分析';
  const state=ongoing?'已答 '+answered(r)+' / 100':r?'已完成':'未开始';
  return `<div class="paper-row">${docIcon()}<div class="paper-desc">
    <h3>${name}</h3><p>${areas}</p></div>
    <div class="status ${ongoing?'live':r?'finished':''}"><i></i>${state}</div>
    <div class="row-action">${r?.submitted?btn('report:'+r.id,'查看报告','link'):''}${btn(ongoing?'resume:'+r.id:'choose:'+y,(ongoing?'继续考试':r?'重新考试':'开始考试')+icon('arrow',17),'primary start')}</div>
  </div>`;
}
function home(tab='home'){
  if(location.hash.startsWith('#practice'))history.replaceState(null,'',location.pathname+location.search);
  ++version;close();expire();mode=tab;run=paper=sol=null;
  const politics=isTheoryList();
  const list=politics?theoryIds:asc?[...years].reverse():years;
  document.title=(politics?'政治理论 · ':'')+'广东选调模拟机考系统';
  document.body.className='lobby';
  root.innerHTML=shell(tab)+`<main class="wrap lobby-body">${gradient}
    ${tab==='home'?`<section class="hero"><div class="hero-text">
      <h1>${politics?'政治理论模拟卷':'广东选调历年真题'}</h1>
      <div class="features"><span>${icon('exam')}每卷 100 题</span><i></i><span>${icon('time')}${politics?'不限时':'限时 90 分钟'}</span><i></i><span>${icon('circle')}交卷看解析</span></div>
    </div></section>
    <section class="paper-list"><div class="section-title catalog-bar">
      <div class="catalog-switch" role="group" aria-label="选择试卷类别">${catalogButton(false)}${catalogButton(true)}</div>
      ${politics?'<small>共 300 题 · 解析附课件页码</small>':btn('sort',icon('sort',16)+(asc?'年份从早到晚':'年份从新到旧'),'subtle sort')}</div>
      <div class="paper-box">${list.map(paperRow).join('')}</div>
    </section>`:historyPanel()}
    <p class="footnote">${icon('safety',16)}${local?'作答进度与考试记录仅保存在当前浏览器':'当前浏览器未开启本地存储，请保持本页开启'}</p>
  </main>`;
  window.scrollTo(0,0);
}
function historyPanel(){
  return `<div class="section-title"><h2>考试记录 <small>共 ${runs.length} 次</small></h2>${btn('home',icon('back',16)+'返回试卷中心','link')}</div>
    <section class="paper-box history">${runs.length?runs.map(r=>`<div class="paper-row">${docIcon()}<div class="paper-desc"><h3>${label(r.year)}</h3>
    <p>${stamp(r.start)}　${r.submitted?(r.auto?'到时交卷':'主动交卷')+elapsedLabel(r):'已答 '+answered(r)+' / 100'}</p></div>
    <div class="history-score">${r.submitted?(r.score!=null?r.score+' 分':'已交卷'):'进行中'}</div>
    ${r.submitted?btn('report:'+r.id,'查看报告','plain'):btn('resume:'+r.id,'继续考试','primary')}</div>`).join(''):`<div class="empty">${icon('history',44)}<h3>还没有考试记录</h3><p>完成整卷考试后，可以在这里回看成绩和解析。</p>${btn('home','选择试卷','primary')}</div>`}</section>`;
}
function choose(y){
  expire();
  const old=runs.find(r=>r.year===y&&!r.submitted);
  if(old)return start(y,old);
  popup('确认开始考试',`<div class="chosen">${icon('exam',25)}<div><strong>${theory[y]?label(y):y+' 年广东选调生 · '+title(y)}</strong><p>100 道单选题　 /　${theory[y]?'不限时':'90 分钟'}</p></div></div>
    <p class="warning">${theory[y]?(local?'进度保存在当前浏览器，可随时离开并继续作答。':'当前浏览器无法保存进度，请保持本页开启。')+'手动交卷后查看成绩和逐题解析。':'开始后将持续计时，离开页面不会暂停。到时自动交卷，交卷后查看成绩和逐题解析。'}</p>
    <p class="muted">${theory[y]?'依据《2027 广东省考政治理论全梳理》编写。请看清“正确”或“不正确”的要求，每题仅选一项。时政与数据按课件所述时期作答。':y===2026?'本卷按网络整理版的参考答案计分，逐题解析为补写。交卷后可单独复核争议题。':'本卷按回忆版整理，补编内容会在题目中标明。'}</p>`,btn('close','取消','plain')+btn('begin:'+y,'开始答题 '+icon('arrow',17),'primary'));
}
async function start(y,old){
  const v=++version;
  close();loading('正在载入 '+(theory[y]?series(y):y+' 年试卷')+'…');
  try{
    const bank=await fetchData(y,'paper');
    if(v!==version)return;
    expire();
    let last=old?runs.find(r=>r.id===old.id):runs.find(r=>r.year===y&&!r.submitted);
    if(last?.submitted)return report(last);
    const now=Date.now();
    run=last||{year:y,id:String(now),start:now,end:theory[y]?undefined:now+duration,answers:Array(100).fill(''),flags:[],current:0};
    paper=bank;sol=null;index=run.current;filter='all';mode='exam';
    if(persist())workspace();
  }catch(err){fail(err,old?'resume:'+old.id:'choose:'+y)}
}
function loading(message){
  mode='loading';document.body.className='lobby';
  root.innerHTML='<div class="loading"><b class="spinner"></b>'+message+'</div>';
}
function fail(err,retry){
  console.error(err);
  root.innerHTML='<div class="loading error"><h2>暂时无法载入内容</h2><p>请检查网络后重试，已保存的作答不会丢失。</p><div>'+btn('home','试卷中心','plain')+btn(retry,'重新加载','primary')+'</div></div>';
}
function isReview(){return mode==='review'}
function timedOut(){
  if(mode!=='exam')return true;
  if(due(run)){finish();return true}
  return false;
}
function tick(){
  if(mode==='exam'){
    if(theory[run.year]||timedOut())return;
    const el=$('#clock');if(!el)return;
    el.textContent=clock(run.end-Date.now());el.classList.toggle('urgent',run.end-Date.now()<=300000);
  }else if((mode==='home'||mode==='history')&&runs.some(r=>due(r))&&!modal.open)home(mode);
}
function workspace(){
  const rev=isReview();
  const timer=rev||theory[run.year]?'':`<div class="clock-wrap"><span>剩余时间</span><b id="clock">${clock(run.end-Date.now())}</b></div>`;
  document.body.className='in-test';
  document.title=(theory[run.year]?series(run.year):run.year+' 广东选调')+' · '+(rev?'答案解析':'模拟考试');
  root.innerHTML=`<main class="desk ${rev?'review':''}" data-tone="${prefs.tone}">
   <div class="desk-top">
     <div class="candidate"><img src="avatar.svg" alt=""><div><strong>${esc(prefs.name)}</strong><span>机位号　001</span></div></div>
     <div class="exam-name"><b>${heading(run.year)}</b><b class="short-title">${theory[run.year]?series(run.year):run.year+' 年广东选调生笔试'}</b><span>${title(run.year)}${rev?' · 答案解析':''}</span></div>
     <div class="desk-actions">${rev?btn('back-report',icon('back',16)+'成绩报告','submit white'):timer+btn('hand','交卷','submit')}</div>
   </div>
   <div class="desk-body">
    <aside id="side" aria-label="答题卡"></aside>
    <div class="shade" data-do="hide-side"></div>
    <section class="test-area">
      <header class="instruction">${btn('show-side',icon('grid',16)+'答题卡','mobile-nav')}<strong id="area-name"></strong><span id="instruction"></span><div class="mobile-progress"></div></header>
      <div class="paper-frame"><div class="paper"><div id="material" hidden></div><div id="question" tabindex="0"></div></div></div>
      <div id="answer-strip"></div>
      <div class="exam-footer"><div id="move"></div><div class="footer-right"><div id="flag"></div>${ib('settings','settings','考试设置','square')}</div></div>
    </section>
   </div></main>`;
  applyPrefs();navigate(index);tick();
}
function applyPrefs(){
  const el=$('.desk');if(!el)return;
  el.dataset.tone=prefs.tone;el.style.setProperty('--size',prefs.zoom/100);
}
const filters={all:'全部',wrong:'错题',blank:'未答',marked:'标记',dispute:'争议'};
function resultState(i){
  return !run.answers[i]?'blank':run.answers[i]===sol[i].key?'right':'wrong';
}
function matches(i,f=filter){
  return f==='all'||f==='marked'&&run.flags.includes(i)||f==='dispute'&&sol[i].dispute||resultState(i)===f;
}
const allIdx=Array.from({length:100},(_,i)=>i);
const range=(s,e)=>allIdx.slice(s-1,e);
function nav(){
  const rev=isReview(),side=$('#side');
  const oldScroll=side.querySelector('.side-scroll')?.scrollTop||0;
  const pick=rev?allIdx.filter(i=>matches(i)):allIdx;
  side.innerHTML=`<div class="side-head"><strong>答题卡</strong><span>${rev?'共 '+pick.length+' 题':answered(run)+' / 100'}</span>${ib('hide-side','x','收起答题卡','mobile-nav')}</div>
    ${rev?'<select id="filter" aria-label="筛选题目">'+Object.entries(filters).filter(([f])=>f!=='dispute'||!theory[run.year]).map(([f,label])=>{
      const n=allIdx.filter(i=>matches(i,f)).length;
      return '<option value="'+f+'" '+(f===filter?'selected':'')+(n?'':' disabled')+'>'+label+'（'+n+'）</option>'
    }).join('')+'</select>':'<div class="mini-progress"><i style="width:'+answered(run)+'%"></i></div>'}
    <div class="side-scroll">${groups(run.year).map(g=>{
      const nums=pick.filter(i=>i+1>=g.start&&i+1<=g.end);
      if(!nums.length)return '';
      return '<div class="sect"><h4>'+g.no+'、'+g.name+'</h4><div class="numbers">'+nums.map(i=>{
        const flag=run.flags.includes(i);
        const state=rev?resultState(i):run.answers[i]?'answered':'blank';
        return btn('go:'+i,i+1,'num '+state+(index===i?' current':'')+(flag?' marked':''),'aria-label="第 '+(i+1)+' 题，'+({right:'正确',wrong:'错误',blank:'未答',answered:'已答'})[state]+(flag?'，已标记':'')+'" '+(index===i?'aria-current="true"':''));
      }).join('')+'</div></div>';
    }).join('')}</div>
    <div class="legend">${rev?'<span><i class="right"></i>正确</span><span><i class="wrong"></i>错误</span>':'<span><i class="answered"></i>已答</span>'}<span><i></i>未答</span><span><i class="mark-icon"></i>标记</span></div>`;
  const scroll=$('.side-scroll');scroll.scrollTop=oldScroll;
  const current=$('.num.current');
  if(current){
    const r=current.getBoundingClientRect(),a=scroll.getBoundingClientRect();
    if(r.top<a.top||r.bottom>a.bottom)scroll.scrollTop+=r.top-a.top-a.height*.42;
  }
  const prev=pick[pick.indexOf(index)-1],next=pick[pick.indexOf(index)+1];
  $('#move').innerHTML=(prev!==undefined?btn('go:'+prev,'上一题','previous'):'')+
    (next===undefined?(rev?btn('back-report','返回报告','move-next'):btn('hand','交卷','move-next')):btn('go:'+next,'下一题','move-next'));
  $('#flag').innerHTML=btn(rev?'back-report':'flag',rev?icon('chart')+'报告':icon('star')+(run.flags.includes(index)?'已标记':'标记'),'flag-btn '+(!rev&&run.flags.includes(index)?'on':''),rev?'':'aria-pressed="'+run.flags.includes(index)+'"');
  $('.mobile-progress').textContent=(index+1)+' / 100';
}
function picture(img,where,alt){
  if(!img)return '';
  return `<button class="pic" data-do="zoom:${where}" style="width:calc(${img.width}px * var(--size))" title="点击查看大图"><img alt="${alt}" src="${img.src}"><i>${icon('zoom',16)}</i></button>`;
}
const para=t=>esc(t).replace(/_{5,}/g,'<span class="blank-line">______</span>').replace(/\n/g,'<br>');
function material(start){
  const el=$('#material');
  el.hidden=!start;
  if(!start){el.innerHTML='';el.dataset.start='';return}
  if(+el.dataset.start===start)return;
  const data=paper.materials[start];
  el.dataset.start=start;el.tabIndex=0;
  el.innerHTML=`<div class="material-title">请根据以下资料，回答第 ${start}—${start+4} 题</div>
    ${data.text?'<p>'+para(data.text)+'</p>':''}
    ${data.table?'<div class="table-scroll"><table>'+data.table.map((row,j)=>'<tr>'+row.map(c=>j?'<td>'+esc(c)+'</td>':'<th>'+esc(c)+'</th>').join('')+'</tr>').join('')+'</table></div>':''}
    ${data.caption?'<p class="caption">'+esc(data.caption)+'</p>':''}
    ${picture(data.image,'mat','第 '+start+' 至 '+(start+4)+' 题共用资料图表')}
    ${data.note?'<p>'+esc(data.note)+'</p>':''}`;
  el.scrollTop=0;
}
function detail(){
  const a=sol[index];
  return `<article class="analysis">
   <div class="analysis-heading"><b>${icon('book',18)}答案解析</b><span>${a.pages?'课件第 '+esc(a.pages)+' 页':a.added?'补充解析':'资料解析'}</span></div>
   <div class="keyline">参考答案 <strong>${a.key}</strong>　你的答案 <strong class="${resultState(index)}">${run.answers[index]||'未答'}</strong></div>
   ${a.dispute?'<div class="note">争议题 · 按资料答案计分，建议结合下方说明复核。</div>':''}
   ${a.mapped?'<div class="mapped">已按题干匹配原解析第 '+a.mapped+' 题。</div>':''}
   <div class="reason">${para(a.explanation)}</div>${picture(a.image,'sol','第 '+(index+1)+' 题解析配图')}
   ${a.source?'<a class="source" rel="noopener noreferrer" target="_blank" href="'+esc(a.source[1])+'">'+esc(a.source[0])+' ↗</a>':''}
  </article>`;
}
function navigate(i){
  if(mode==='exam'&&timedOut())return;
  if((!isReview()&&mode!=='exam')||i<0||i>=100)return;
  index=i;const rev=isReview();
  if(!rev){run.current=i;if(!persist())return}
  const q=paper.questions[i],g=groups(run.year).find(s=>s.start<=i+1&&i+1<=s.end);
  $('#area-name').textContent=g.no+'、'+g.name;
  $('#instruction').textContent=types[g.name]||'请看清题干要求，从四个选项中选出唯一符合题意的一项。';
  const mat=g.name==='资料分析'&&i>=85?86+Math.floor((i-85)/5)*5:0;
  material(mat);
  const el=$('#question');
  el.innerHTML=`<div class="question-text"><span class="q-no">${i+1}</span><div class="stem">${q.edit?'<span class="edit-note">'+esc(q.edit)+'</span>':''}${para(q.text)}</div></div>
    ${picture(q.image,'q','第 '+(i+1)+' 题配图，点击放大')}
    <div class="choices">${q.options.map((o,k)=>{
      const a=ABCD[k];
      const cls=rev&&a===sol[i].key?' correct':rev&&run.answers[i]===a?' incorrect':'';
      const text='<span>'+a+'.</span><span>'+para(o)+'</span>';
      return rev?'<div class="choice'+cls+'">'+text+'</div>':btn('answer:'+a,text,'choice','aria-pressed="false"');
    }).join('')}</div>${rev?detail():''}`;
  el.scrollTop=0;$('.paper').scrollTop=0;
  $('.desk-body').classList.remove('open');
  nav();strip();
}
function strip(){
  const rev=isReview(),value=run.answers[index];
  $('#answer-strip').innerHTML=rev?`<span class="review-state ${resultState(index)}">${({blank:'本题未答',wrong:'回答错误',right:'回答正确'})[resultState(index)]}</span>
    <span>你的答案　<b>${value||'—'}</b></span><span>参考答案　<b>${sol[index].key}</b></span>${btn('read-answer','查看解析 '+icon('down',16),'strip-link')}`:
    `<span class="prompt">${icon('write',18)} 请作答</span><div class="abcd">${ABCD.map(a=>btn('answer:'+a,a,a===value?'selected':'','aria-pressed="'+(a===value)+'" aria-label="选择 '+a+'"')).join('')}</div><span class="strip-progress">已答 ${answered(run)} / 100　 ·　 标记 ${run.flags.length} 题</span>`;
  document.querySelectorAll('button.choice').forEach((el,i)=>el.setAttribute('aria-pressed',String(value===ABCD[i])));
}
function selectAnswer(a){
  if(timedOut()||!ABCD.includes(a))return;
  run.answers[index]=run.answers[index]===a?'':a;
  if(persist()){nav();strip()}
}
function flag(){
  if(timedOut())return;
  run.flags=run.flags.includes(index)?run.flags.filter(i=>i!==index):[...run.flags,index];
  if(persist()){nav();strip()}
}
function askHand(){
  if(timedOut())return;
  const blank=allIdx.filter(i=>!run.answers[i]);
  popup('确认交卷',`<div class="check-stats"><div>已作答<b>${answered(run)}</b></div><div>未作答<b class="orange">${blank.length}</b></div><div>已标记<b>${run.flags.length}</b></div></div>
    ${blank.length?'<div class="jump-row">还有 '+blank.length+' 道题未作答。'+btn('check:'+blank[0],'前往首道未答题 '+icon('next',15),'link')+'</div>':''}
    ${run.flags.length?'<div class="jump-row">标记题号<div>'+[...run.flags].sort((a,b)=>a-b).map(i=>btn('check:'+i,i+1,'jump')).join('')+'</div></div>':''}
    <p class="muted">提交后无法修改答案，未作答的题目按 0 分计算。</p>`,btn('close','继续检查','plain')+btn('confirm','确认交卷','primary orange-btn'));
}
function finish(){
  if(mode!=='exam')return;
  close();const now=Date.now();run.auto=due(run,now);run.submitted=run.auto?run.end:Math.max(run.start,now);
  persist();report(run);
}
function stat(indices){
  const count=(s)=>indices.filter(i=>resultState(i)===s).length;
  const right=count('right'),wrong=count('wrong'),blank=count('blank'),total=indices.length;
  return {right,wrong,blank,total,rate:total?+(right/total*100).toFixed(1):0};
}
async function report(r){
  if(!r||!r.submitted)return;
  const v=++version;
  close();loading('正在核对答案…');run=r;
  try{
    const [bank,keys]=await Promise.all([fetchData(r.year,'paper'),fetchData(r.year,'solutions')]);
    if(v!==version)return;
    paper=bank;sol=keys;mode='report';
    const all=stat(allIdx),valid=stat(allIdx.filter(i=>!sol[i].dispute));
    run.score=all.right;persist();
    document.title=(theory[r.year]?series(r.year):r.year+' 广东选调')+' · 成绩报告';
    const action=(f,label,cls='plain')=>btn('review:'+f,label,cls,allIdx.some(i=>matches(i,f))?'':'disabled');
    root.innerHTML=shell('report')+`<main class="wrap report-body">
     <div class="section-title report-title"><h2>${label(r.year)} <small>成绩报告</small></h2>${btn('home',icon('back',16)+'试卷中心','link')}</div>
     <section class="result-box">
      <div class="ring" style="--score:${all.right}%"><strong>${all.right}</strong><span>模拟得分</span></div>
      <div class="result-main"><h3>${run.auto?'考试时间已到，已自动交卷':'已完成整卷考试'}</h3><p>${stamp(r.submitted)}${elapsedLabel(r,'　 ·　')}</p>
       <div class="stats"><div><b>${all.right}</b>答对</div><div><b>${all.wrong}</b>答错</div><div><b>${all.blank}</b>未答</div><div><b>${run.flags.length}</b>标记</div></div></div>
      <div class="report-actions">${action('all','全部解析 '+icon('arrow',16),'primary')}${action('wrong','查看错题')}${action('blank','查看未答')}${action('marked','查看标记')}</div>
     </section>
     ${theory[r.year]?'<div class="theory-note">'+icon('book',17)+'<span>每题 1 分。解析标注《2027 广东省考政治理论全梳理》的 PDF 页码，时政和数据以课件为准。</span></div>':`<div class="disputed">${icon('info',17)}<span>按资料答案每题 1 分。剔除 ${100-valid.total} 道争议题后的正确率为 <b>${valid.rate}%</b>（${valid.right}/${valid.total}）。</span>${action('dispute','复核争议题 '+icon('next',15),'link')}</div>`}
     <div class="section-title"><h2>${theory[r.year]?'各板块表现':'各题型表现'}</h2><small>正确率含未答题</small></div>
     <div class="paper-box report-table"><table><thead><tr><th>${theory[r.year]?'板块':'题型'}</th><th>答对 / 题量</th><th>答错</th><th>未答</th><th>正确率</th><th>解析</th></tr></thead><tbody>${groups(r.year).map(g=>{
       let z=stat(range(g.start,g.end));
       return `<tr><td>${g.name}</td><td>${z.right} / ${z.total}</td><td>${z.wrong}</td><td>${z.blank}</td><td><span class="bar"><i style="width:${z.rate}%"></i></span>${z.rate}%</td><td>${btn('review:all:'+(g.start-1),'查看','link','aria-label="查看'+g.name+'解析"')}</td></tr>`;
      }).join('')}</tbody></table></div>
     <div class="replay">${btn('choose:'+r.year,icon('refresh',16)+'重新考试','plain')}${btn('history','考试记录','primary')}</div>
     </main>`;
    window.scrollTo(0,0);
  }catch(err){fail(err,'report:'+r.id)}
}
function review(f,i){
  if(!run?.submitted||!sol)return;
  mode='review';filter=f;
  index=i==null?allIdx.find(j=>matches(j)):Number(i);
  if(index==null){filter='all';index=0}
  workspace();
}
function settings(){
  popup(mode==='practice'?'训练设置':isReview()?'阅读设置':'考试设置',`
    <div class="pref"><b>题目缩放</b><div>${ib('smaller','minus','缩小','plain adjust')}<span id="scale">${prefs.zoom}%</span>${ib('bigger','plus','放大','plain adjust')}</div></div>
    <div class="pref"><b>题面颜色</b><div>${[['green','护眼绿'],['white','白色'],['beige','暖黄']].map(([k,label])=>btn('tone:'+k,label,'swatch '+k,'aria-pressed="'+(prefs.tone===k)+'"')).join('')}</div></div>
    ${document.fullscreenEnabled?'<div class="pref"><b>全屏模式</b>'+btn('full',icon(document.fullscreenElement?'shrink':'full')+(document.fullscreenElement?'退出全屏':'进入全屏'),'link')+'</div>':''}
    <div class="shortcuts">${icon('keyboard')}${isReview()?'← → 切换题目':'A–D 作答　← → 切题　M 标记'}</div>
    ${isReview()||mode==='practice'?'':theory[run.year]?'<p class="muted">'+(local?'本卷不限时。返回试卷中心后，可在当前浏览器继续作答。':'本卷不限时。当前浏览器无法保存进度，请保持本页开启。')+'</p>':'<p class="muted">返回试卷中心后，计时仍将继续，到时自动交卷。</p>'}`,
    (mode==='practice'?btn('practice',icon('grid',16)+'专项训练','plain'):btn('home',icon('home',16)+'试卷中心','plain'))+btn('close',isReview()?'继续查看':'继续答题','primary'));
}
function viewImage(el){
  const pic=el.querySelector('img');
  zoomLevel=1;
  popup('查看大图','<div class="image-scroller"><img class="large-image" src="'+pic.src+'" alt="'+esc(pic.alt)+'"></div>',ib('zoom-out','minus','缩小图片','plain adjust')+btn('zoom-reset','适应窗口','plain')+ib('zoom-in','plus','放大图片','plain adjust'),'picture-box');
}
function scaleImage(n){
  zoomLevel=Math.min(4,Math.max(1,n));const img=$('.large-image');
  img.style.width=zoomLevel===1?'auto':zoomLevel*100+'%';
  img.style.maxHeight=zoomLevel===1?'':'none';img.style.maxWidth=zoomLevel===1?'':'none';
}
const guard=()=>mode==='exam'||isReview();
function dispatch(action,el){
  if(action.startsWith('p:'))return practice.action(action);
  const [act,value,num]=action.split(':');
  switch(act){
    case 'home':case 'history':home(act);break;
    case 'politics':case 'past':catalog(act==='politics');break;
    case 'sort':asc=!asc;home();break;
    case 'practice':practice.open();break;
    case 'help':mode==='practice'?practice.help():help();break;
    case 'profile':person();break;
    case 'save-name':prefs.name=$('#name').value.trim()||'模拟考生';write('prefs',prefs);close();$('.profile span').textContent=prefs.name;break;
    case 'choose':choose(+value);break;
    case 'begin':start(+value);break;
    case 'resume':case 'report':{
      expire();let r=runs.find(i=>i.id===value);
      if(!r){home();break}
      if(r.submitted)report(r);else start(r.year,r);break;
    }
    case 'close':close();break;
    case 'answer':selectAnswer(value);break;
    case 'flag':flag();break;
    case 'check':close();navigate(+value);break;
    case 'go':navigate(+value);break;
    case 'hand':askHand();break;
    case 'confirm':finish();break;
    case 'settings':settings();break;
    case 'show-side':$('.desk-body').classList.add('open');$('#side .current')?.focus();break;
    case 'hide-side':$('.desk-body').classList.remove('open');break;
    case 'review':review(value,num);break;
    case 'back-report':report(run);break;
    case 'read-answer':$('.analysis').scrollIntoView({behavior:'smooth',block:'start'});break;
    case 'zoom':viewImage(el);break;
    case 'zoom-in':scaleImage(zoomLevel+.5);break;
    case 'zoom-out':scaleImage(zoomLevel-.5);break;
    case 'zoom-reset':scaleImage(1);break;
    case 'tone':prefs.tone=value;write('prefs',prefs);applyPrefs();settings();break;
    case 'smaller':case 'bigger':prefs.zoom=Math.min(160,Math.max(80,prefs.zoom+(act==='bigger'?10:-10)));
      write('prefs',prefs);applyPrefs();$('#scale').textContent=prefs.zoom+'%';break;
    case 'full': (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(()=>{if(modal.open)settings()}).catch(()=>toast('当前浏览器暂不支持全屏'));break;
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');
  if(b&&!b.disabled)dispatch(b.dataset.do,b);
  else if(e.target===modal){
    const r=modal.getBoundingClientRect();
    if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)close()
  }
});
document.addEventListener('change',e=>{if(e.target.id==='filter')review(e.target.value)});
document.addEventListener('keydown',e=>{
  if(modal.open){
    if(e.key==='Enter'&&e.target.id==='name')dispatch('save-name');
    return;
  }
  if(mode==='practice')return practice.keydown(e);
  if(!guard()||e.altKey||e.metaKey||e.ctrlKey||e.target.tagName==='SELECT')return;
  const k=e.key.toUpperCase();
  if(k==='ESCAPE')return $('.desk-body').classList.remove('open');
  if(k==='ARROWLEFT'||k==='ARROWRIGHT'){
    if(e.target.closest('.table-scroll'))return;
    const nodes=allIdx.filter(i=>!isReview()||matches(i));
    const target=nodes[nodes.indexOf(index)+(k==='ARROWLEFT'?-1:1)];
    if(target!=null)navigate(target);
    e.preventDefault();return;
  }
  if(e.repeat||mode!=='exam')return;
  if(ABCD.includes(k))selectAnswer(k);
  if(k==='M')flag();
});
window.addEventListener('storage',e=>{
  if(e.key!==prefix+'runs'||!e.newValue)return;
  const fresh=read('runs',[]);
  if(mode==='exam'&&run){
    const other=fresh.find(i=>i.id===run.id);
    if(!other)return;
    if(other.submitted){close();report(other);return}
    run=other;run.current=index;nav();strip();
  }else if(['home','history'].includes(mode)&&!modal.open)home(mode);
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
window.addEventListener('pageshow',tick);
setInterval(tick,400);
expire();
const active=runs.find(r=>r.id===sessionStorageRead()&&!r.submitted);
function sessionStorageRead(){try{return sessionStorage.getItem(prefix+'open')}catch{return null}}
function pageFocus(){try{if(mode==='exam'&&run)sessionStorage.setItem(prefix+'open',run.id);else sessionStorage.removeItem(prefix+'open')}catch{}}
window.addEventListener('pagehide',pageFocus);
const practice=createPractice({
  root, $, read, write, btn, ib, icon, shell, esc, picture, para, popup, close, toast, applyPrefs, ABCD,
  enter(){
    ++version;close();expire();mode='practice';run=paper=sol=null;
    $('#toast').hidden=true;
    return version;
  },
  current:v=>mode==='practice'&&v===version,
  available:()=>local
});
function practiceRoute(){
  if(/^#practice(?:\/|$)/.test(location.hash)) {
    practice.open(...location.hash.slice(1).split('/').slice(1));
    return true;
  }
  return false;
}
window.addEventListener('hashchange',()=>{if(!practiceRoute()&&(mode==='practice'||mode==='home'||isTheoryList()))home()});
if(!practiceRoute()){
  if(active&&!!theory[active.year]===isTheoryList())start(active.year,active);else home();
}
})();
