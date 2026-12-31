"use strict";
const $=id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s));
const E=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const {groups,bonus}=JSON.parse($('payload').textContent), zipKey='rongsheng-pack-v1', key='rongsheng-v1';
const num=(x,d=2)=>String(x).padStart(d,'0'), speaker='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="M16 8q4 4 0 8M19 5q7 7 0 14"/></svg>';
const btn=(id,label,cls='')=>'<button data-act="'+id+'" class="btn '+cls+'">'+label+'</button>';
let state={v:1,record:{},group:0,cursor:'',rate:1}, packs=[],toastTimer;
function warn(){$('warning').textContent='浏览器未保存本次更改。请在「词包与进度」导出备份，关闭前另存扩展包。'}
try{const s=JSON.parse(localStorage.getItem(key)||'null');if(s&&s.v===1&&s.record)state=s;packs=JSON.parse(localStorage.getItem(zipKey)||'[]');if(!Array.isArray(packs))packs=[]}catch{warn()}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}}
function savePacks(){try{localStorage.setItem(zipKey,JSON.stringify(packs))}catch{warn()}}
function msg(t){clearTimeout(toastTimer);$('toast').textContent=t;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,2900)}
let decks,cards,index,gi=0,scope=[],pos=0,scopeName='',mask=false,shown=true,view='study',lesson=0,quizGroup=state.group,round=null,pg=0,query=[],importMode='',sequence=0,playing;
function load(){decks=groups.concat(packs);cards=[];decks.forEach((d,g)=>d.cards.forEach(c=>{cards.push({...c,g,n:cards.length+1})}));index=new Map(cards.map(c=>[c.id,c]));$('scope').innerHTML=options(-1,true)}
function options(g,allowAll=false){return (allowAll?'<option value="-1" '+(g===-1?'selected':'')+'>全部词组</option>':'')+decks.map((d,i)=>'<option value="'+i+'" '+(i===g?'selected':'')+'>'+num(i+1)+'　'+E(d.name)+'</option>').join('')}
function rec(c){return state.record[c.id]||{}}
const test=(c,t)=>{let r=rec(c);return t==='any'||(t==='high'&&c.high)||(t==='new'&&!r.due)||(t==='fav'&&r.fav)||(t==='bad'&&r.errors>0)||(t==='due'&&r.due<=Date.now())||(t==='done'&&r.level>0)};
const count=(t,cs=cards)=>cs.reduce((k,c)=>k+(test(c,t)?1:0),0);
function rate(c,ok,miss=false){let r=rec(c);r.level=ok?Math.min(5,(r.level||0)+1):0;r.due=Date.now()+[0,1,3,7,14,30][r.level]*86400000;if(miss)r.errors=(r.errors||0)+1;state.record[c.id]=r;save()}
function star(c){let on=!!rec(c).fav;return '<button aria-label="'+(on?'取消收藏':'收藏')+E(c.word)+'" class="star '+(on?'active':'')+'" data-star="'+c.id+'">'+(on?'★':'☆')+'</button>'}
function stop(){sequence++;if(playing){playing.pause();playing.onended=null;playing=null}}
function play(c,repeat=1,rate=state.rate){
 if(!c?.audio){msg('这条扩展词没有录音');return}stop();let id=sequence;
 const sound=new Audio('data:audio/mpeg;base64,'+c.audio);playing=sound;sound.playbackRate=rate||1;
 const start=()=>{if(id!==sequence)return;sound.currentTime=0;sound.play().catch(()=>{if(id===sequence)msg('播放受阻，请点击重试或换用 Chrome、Edge。')})};
 sound.onended=()=>{if(--repeat>0)setTimeout(start,620)};start()
}
function group(i,id=''){gi=decks[i]?i:0;scope=cards.filter(c=>c.g===gi);scopeName='';pos=Math.max(0,scope.findIndex(c=>c.id===id));state.group=gi;quizGroup=gi;shown=!mask;save()}
function focusSet(cs,name){if(!cs.length)return msg('当前没有符合条件的词');scope=cs.slice();scopeName=name;pos=0;shown=!mask;tab('study')}
function tab(t){stop();view=t;all('main .view').forEach(e=>e.hidden=e.id!==t);all('nav button').forEach(e=>e.classList.toggle('on',e.dataset.tab===t));window.scrollTo(0,0);
 if(t==='study')study();if(t==='list')search();if(t==='guide')reading();if(t==='settings')settings();if(t==='quiz'){round=null;quizSetup()}}
function reading(){all('article[data-guide]').forEach(e=>e.hidden=+e.dataset.guide!==lesson);all('.tab[data-guidebtn]').forEach(e=>e.classList.toggle('on',+e.dataset.guidebtn===lesson))}
function progress(a,b){return '<div class="progress"><i style="width:'+Math.round(a*100/b)+'%"></i></div>'}
function contour(s){
 const d=s.match(/([0-5]+)$/)?.[1];
 if(!d||d==='0'||d.length>3)return '';
 const v=(d.length===1?d+d:d).split('');
 return '<svg viewBox="0 0 37 28" height="26" width="34" aria-hidden="true"><path d="M2 4H35M2 14H35M2 24H35" stroke="#cad8ce"/><polyline points="'+v.map((n,i)=>(i===0?3:i===v.length-1?34:18)+','+(29-Number(n)*5)).join(' ')+'" fill="none" stroke="#bc4a2d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
function study(){
 const c=scope[pos],r=rec(c),size=scope.length,g=decks[c.g],done=count('done'),left=count('due');
 if(!scopeName){state.cursor=c.id;save()}
 const parts=c.roman.split(' '),hint=c.base&&c.base!==c.roman?'单字本调　<b>'+E(c.base)+'</b>　→　对照上方连读':c.n>1000?'扩展词包　'+E(g.name):parts.length===1?'单音节 · 听清起音，哼出高低，再模仿收尾。':c.base?'本调和词条标音相同。先连起来说，再听原声。':'整词读音 · 请连起来跟读。词库没有收录对应的本调。';
 const show=shown||!mask,cardId=num(c.n,4);
 const tip=({'fz9624':'先听「福」的 ou 收成 u，再听「州」是不是一直很高。','fz3':'把英语 sing 末尾的 [ŋ] 移到开头，试着不加元音。','fz5':'用普通话「女」的 ü 找口形，把音高放平。','fz16':'他和她都可以用「伊」。试着指向身旁的人再读一遍。','fz27':'用同一条中平调连读两遍，留意声调别往上挑。','fz142':'第二个字的起音变了。听一遍，再接「無細膩」。','fz8635':'对方道谢时，试着用这三个音节回应。','fz375':'前一个音节先降，后一个转弯。用手指随声音画线。','fz747':'这个词指昨天。与下一张指前天的「昨日」成对记。','fz4047':'在这条福州话词义里，「昨日」比「昨暝」更早一天。','fz3372':'四单念 sei213。可搜「第四」对比四在词尾时的读法。','fz742':'下一步练四。单字标作 sei213，可搜「第四」听末字。','fz1322':'试着把「五」「十」分开听，再听「五十」。'})[c.id];
 $('study').innerHTML='<div class="line"><div><div class="kicker">'+(scopeName?'专 项 练 习':'UNIT　'+num(gi+1)+' / '+decks.length)+'</div><h1>'+E(scopeName||g.name)+'</h1></div><div class="tagbar">'+btn('review','待复习 '+left,'small')+btn('favs','收藏 '+count('fav'),'small')+btn('mask',mask?'退出听背':'遮住答案','small')+'</div></div>'+
 '<div class="layout"><div><div class="frame"><div class="scene">'+$('art').innerHTML+'<div class="line"><div class="kicker">NO. '+cardId+(show&&c.high?'　★ 高频参考':'')+'</div>'+star(c)+'</div>'+
 (show?'<div class="word" '+(c.word.length>3?'style="font-size:clamp(37px,6vw,65px)"':'')+'>'+E(c.word)+'</div><div class="meaning">'+E(c.meaning)+'</div>':'<div class="mask">听到了什么？</div>')+'</div>'+
 '<div class="definition"><div class="trans"><div>'+(show?'<div class="yp">'+parts.map(s=>'<span>'+E(s)+contour(s)+'</span>').join(' ')+'</div><div class="ipa">['+E(c.ipa)+']</div><div class="minor">榕拼数字调　/　宽式 IPA '+(c.speaker?'　·　发音人 '+E(c.speaker):'')+'</div>':btn('reveal','查看答案','primary'))+
 '</div><div class="player"><button class="play" data-play="'+c.id+'">'+speaker+' 播放</button><div class="controls"><select id="speed" aria-label="播放速度">'+[.65,.8,1,1.15].map(x=>'<option '+(x===state.rate?'selected':'')+' value="'+x+'">'+x+'×</option>').join('')+'</select><button data-act="repeat">听三遍</button></div></div></div><div class="hint">'+(show?hint+(tip?'<div style="margin-top:5px;color:#15594f">'+tip+'</div>':''):'听两遍，先说出普通话意思，再显示答案。')+'</div></div>'+
 '<div class="buttons"><button class="arrow" aria-label="上一词" data-act="back">←</button>'+btn('hard','再练一次','warm')+btn('know','✓  记住了','primary')+'<button aria-label="下一词" class="arrow" data-act="next">→</button></div></div>'+
 '<div class="sub"><small>'+num(pos+1)+' / '+size+'　'+(r.level?'已记住 · '+(r.due<=Date.now()?'该复习了':'下一次 '+new Date(r.due).toLocaleDateString()):r.due?'待复习':'未标记')+'</small><button data-guidebtn="2">调值怎么看 ↗</button><button data-act="shuffle">打乱顺序</button></div></div>'+
 '<aside class="frame side"><div class="bar"><div class="meter"><strong>已记住</strong><span><b>'+done+'</b> / '+cards.length+'</span></div>'+progress(done,cards.length)+'</div><div class="line"><b>选一组练习</b><button data-guidebtn="0" style="font-size:13px">学习路径 ↗</button></div><select id="group" aria-label="切换学习组">'+(scopeName?'<option value="" selected disabled>'+E(scopeName)+'</option>':'')+options(scopeName?-2:gi)+'</select><div class="roster">'+scope.map((x,i)=>'<button data-pos="'+i+'" class="'+(i===pos?'current':'')+'"><small>'+num(i+1)+'</small><b>'+(mask?'•••':E(x.word))+'</b><small>'+(mask?'':E(x.meaning))+'</small><span>'+(rec(x).level?'✓':rec(x).fav?'★':rec(x).due?'↻':'')+'</span></button>').join('')+'</div>'+btn('test','听音选义 · 测这一组','primary')+'</aside></div>';
 const roster=document.querySelector('.roster'),selected=roster.querySelector('.current');roster.scrollTop=selected.getBoundingClientRect().top-roster.getBoundingClientRect().top-120;
}
function move(i,autoplay=false){stop();pos=(i+scope.length)%scope.length;shown=!mask;study();if(autoplay||mask)play(scope[pos])}
function shuffle(xs){let a=xs.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function search(){
 let val=$('q').value.trim().toLowerCase(),f=+$('scope').value,k=$('status').value,flat=s=>s.toLowerCase().replace(/[0-9\s⁰¹²³⁴⁵\[\]]/g,'');
 query=cards.filter(c=>(f<0||c.g===f)&&test(c,k)&&(!val||[c.word,c.meaning,c.roman,c.search,c.ipa,num(c.n,4)].some(s=>s.toLowerCase().includes(val))||flat(val)&&flat(c.roman+' '+c.ipa).includes(flat(val))));
 let pages=Math.max(1,Math.ceil(query.length/25));pg=Math.min(pg,pages-1);
 $('matches').innerHTML='<div class="line"><span>找到 '+query.length+' 条</span>'+(query.length?btn('learnResults','练习这些词','primary small'):'')+'</div><div class="frame listing">'+(query.slice(pg*25,pg*25+25).map(c=>'<div class="item"><small>'+num(c.n,4)+'</small><button class="heading" data-open="'+c.id+'">'+E(c.word)+(c.high?'<small class="highlight"> ★</small>':'')+'</button><span>'+E(c.meaning)+'</span><span class="roma">'+E(c.roman)+'</span><span class="ipa">['+E(c.ipa)+']</span><button class="hear" aria-label="播放'+E(c.word)+'" data-play="'+c.id+'">▶</button>'+star(c)+'</div>').join('')||'<p class="empty">没有匹配的词。换个释义，或清除筛选条件。</p>')+'</div><div class="line page">'+btn('prevPg','上一页','small')+'<span>'+ (pg+1)+' / '+pages+'</span>'+btn('nextPg','下一页','small')+'</div><p class="minor">点词头回到词卡。★ 表示普通话释义匹配简体中文字幕词频前 3,000 项，适合优先练习。</p>';
 document.querySelector('[data-act="prevPg"]').disabled=pg===0;document.querySelector('[data-act="nextPg"]').disabled=pg+1>=pages
}
function quizSetup(){round=null;$('quiz').innerHTML='<div class="kicker">LISTENING</div><h1>听音选义</h1><div class="panel"><h3>一轮最多 10 题</h3><p>只听录音，选出对应的普通话意思。答错的词自动加入待复习。</p><div class="toolbar" style="justify-content:center"><select id="qgroup" aria-label="出题范围">'+options(quizGroup,true)+'</select><select id="qkind" aria-label="题目类型"><option value="any">全部词</option><option value="high">高频参考</option><option value="bad">曾答错</option><option value="fav">已收藏</option><option value="due">待复习</option></select></div>'+btn('quizStart','开始听辨','primary')+'</div>'}
function startRound(cs){
 if(!cs.length)return msg('当前筛选没有可测试的有声词');
 round={items:shuffle(cs).slice(0,10),i:0,score:0,missed:[],pool:cs,answered:false};question()
}
function question(){
 const r=round,c=r.items[r.i],opts=[c];r.answered=false;
 for(const x of shuffle(cards.filter(o=>o.g===c.g)).concat(shuffle(cards))){if(opts.length===4)break;if(!opts.some(a=>a.ipa===x.ipa||a.meaning===x.meaning||a.meaning.includes(x.meaning)||x.meaning.includes(a.meaning)||a.roman===x.roman))opts.push(x)}
 r.choices=shuffle(opts);$('quiz').innerHTML='<div class="line"><h1>听音选义</h1>'+btn('setup','更换范围','small')+'</div><div class="panel"><div class="line"><b>第 '+(r.i+1)+' / '+r.items.length+' 题</b><span>已答对 '+r.score+' 题</span></div>'+progress(r.i,r.items.length)+'<button class="listen" aria-label="重复播放" data-play="'+c.id+'">'+speaker+'</button><div class="controls" style="justify-content:center"><button data-act="slow">慢速 0.7×</button><button data-play="'+c.id+'">再听一次</button></div><div class="choices">'+r.choices.map((x,i)=>'<button class="btn" data-opt="'+i+'">'+E(x.meaning)+'</button>').join('')+'</div><div id="feedback" role="status" class="result">请选择听到的词义</div></div>';play(c,1,1)
}
function answer(i){let r=round;if(!r||r.answered)return;r.answered=true;let c=r.items[r.i],ok=c===r.choices[i];if(ok)r.score++;else r.missed.push(c);
 if(!ok)rate(c,false,true);
 all('[data-opt]').forEach((e,j)=>{e.disabled=true;if(r.choices[j]===c)e.classList.add('right');else if(j===i)e.classList.add('wrong')});
 $('feedback').innerHTML='<b>'+(ok?'答对了':'再记一遍')+'　'+E(c.word)+' · '+E(c.meaning)+'</b><div class="ipa">'+E(c.roman)+'　['+E(c.ipa)+']</div>'+btn('qnext',r.i+1===r.items.length?'查看结果':'下一题 →','primary')
}
function summary(){let r=round;$('quiz').innerHTML='<div class="panel"><h2>答对 '+r.score+' / '+r.items.length+' 题</h2><p>'+(r.missed.length?'点词复听，再专练这几题。':'这轮全部答对了。换一天，再试一次。')+'</p><div class="clips" style="justify-content:center;margin:20px">'+r.missed.map(c=>'<button data-play="'+c.id+'">▶ '+E(c.word)+' · '+E(c.meaning)+'</button>').join('')+'</div><div class="tagbar" style="justify-content:center">'+(r.missed.length?btn('redo','重练错题','warm'):'')+btn('restart','再来一轮','primary')+btn('setup','更换范围')+'</div></div>'}
function download(name,data){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)}
function settings(){
 $('settings').innerHTML='<h1>词包与进度</h1><div class="settings"><div class="frame"><h3>进度备份</h3><p>共 '+cards.length+' 词，已记住 '+count('done')+' 个，收藏 '+count('fav')+' 个。进度保存在当前浏览器。移动文件或换设备前，先备份进度和自行导入的词包。</p>'+btn('export','导出进度','primary')+btn('import','合并进度')+'<p class="footnote">选择「记住了」后，依次间隔 1、3、7、14、30 天提醒。标为「再练一次」或答错，立即列为待复习。答对不会自动算作记住。</p></div>'+
 '<div class="frame"><h3>增加一组新词</h3><p>先下载示范词包，再把文件导入，便能多练 8 个家庭称呼。内置千词始终保留。新增词包只在当前浏览器读取。</p>'+btn('example','下载示范词包')+btn('pack','导入词包','primary')+'<p class="footnote">每包 1–200 词，建议控制在 3 MB 以内。未能写入浏览器时请保留原 JSON。</p></div>'+
 '<div class="frame"><h3>自制词包</h3><p>按模板填写分组名 name、来源与许可 source。每条填写唯一编号 id、方言字 word、普通话 meaning、榕拼 roman、音标 ipa。base 是可选的本调。audio 可填 MP3 的 Base64，留空则只做阅读练习。</p>'+btn('template','下载空白模板')+btn('full','导出内置词表')+'<p class="footnote">内置词表导出不含录音。词包会校验格式及重复编号和词形，内容与使用授权由制作者核实。</p></div><div class="frame"><h3>当前词包</h3><p>福州话日常千词　·　40 组</p>'+
 packs.map((d,i)=>'<p>'+E(d.name)+'　·　'+d.cards.length+' 词<br><small>'+E(d.source)+'</small><br><button class="btn small" data-packout="'+i+'">另存词包</button> <button class="btn small" data-drop="'+i+'">移除</button></p>').join('')+'<p class="footnote">合并进度时保留双方收藏，并取较高的熟练度。跨设备迁移时，请先导入对应扩展词包。</p></div></div>'
}
function addPack(p){
 const fail=t=>{throw Error(t)},valid=(x,k,n)=>typeof x[k]==='string'&&x[k].trim()&&x[k].length<=n;
 if(p.format!=='Rongsheng-1'||!valid(p,'name',35)||!valid(p,'source',700)||!Array.isArray(p.cards)||!p.cards.length||p.cards.length>200)fail('请按示范词包的格式填写分组、来源和词条。');
 const names=new Set(cards.map(c=>c.word)),ids=new Set(index.keys());let d={format:p.format,name:p.name,source:p.source,cards:[]};
 for(const x of p.cards){
  if(!valid(x,'id',50)||!/^[a-zA-Z0-9_-]+$/.test(x.id)||x.id in Object.prototype||!['word','meaning','ipa','roman'].every(k=>valid(x,k,k==='word'?12:80)))fail('请检查词条编号、词头、释义和两种标音。');
  if(names.has(x.word)||ids.has(x.id))fail('已有相同词形或编号　'+x.word);
  const audio=x.audio||'';if(typeof audio!=='string'||(audio&&(!/^[A-Za-z0-9+/]+=*$/.test(audio)||audio.length>1300000||!(/^(ID3|\xff[\xe0-\xff])/.test(atob(audio).slice(0,3))))))fail('音频格式需为 MP3 的 Base64。');
  names.add(x.word);ids.add(x.id);d.cards.push({id:x.id,word:x.word,meaning:x.meaning,roman:x.roman,ipa:x.ipa,search:String(x.search||''),base:String(x.base||''),audio,high:false})
 }
 packs.push(d);savePacks();load();group(decks.length-1);tab('study');msg('已加入 '+d.cards.length+' 个新词')
}
$('importer').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value='';
 try{if(f.size>12e6)throw Error('文件过大，请拆成多个小包。');let data=JSON.parse((await f.text()).replace(/^\uFEFF/,''));
 if(importMode==='pack')return addPack(data);
 if(data.v!==1||!data.record||typeof data.record!=='object')throw Error('请选择导出的进度文件。');
 let n=0;for(const c of cards){let a=data.record[c.id];if(!a||typeof a!=='object')continue;let b=rec(c),u={fav:!!(a.fav||b.fav),errors:Math.max(+a.errors||0,+b.errors||0)};let w=(a.level||0)>=(b.level||0)&&a.due?a:b;if(w.due&&isFinite(w.due)){u.level=Math.max(0,Math.min(5,Math.floor(+w.level||0)));u.due=+w.due}state.record[c.id]=u;n++}
 save();settings();msg('已合并 '+n+' 条学习记录') }catch(er){msg('未导入　'+er.message)}
};
$('q').oninput=()=>{pg=0;search()};
document.addEventListener('change',e=>{let t=e.target;if(t.id==='group'){group(+t.value);move(0);if(innerWidth<=720)window.scrollTo(0,0)}if(['status','scope'].includes(t.id)){pg=0;search()}if(t.id==='speed'){state.rate=+t.value;save();play(scope[pos])}});
document.addEventListener('click',e=>{
 let b=e.target.closest('button,a.cite');if(!b)return;let d=b.dataset,c=scope[pos];
 if(b.matches('a.cite')){e.preventDefault();lesson=4;tab('guide');document.querySelector(b.hash)?.scrollIntoView();return}
 if(d.tab)return tab(d.tab);if(d.guidebtn!==undefined){lesson=+d.guidebtn;return tab('guide')}
 if(d.play)return play(index.get(d.play),1,view==='quiz'?1:state.rate);
 if(d.open){let x=index.get(d.open);mask=false;group(x.g,x.id);return tab('study')}
 if(d.star){let x=index.get(d.star),r=rec(x);r.fav=!r.fav;state.record[x.id]=r;save();view==='list'?search():study();return}
 if(d.pos!==undefined){move(+d.pos,true);if(innerWidth<=720)window.scrollTo(0,0);return}if(d.opt!==undefined)return answer(+d.opt);
 if(d.packout!==undefined)return download(packs[+d.packout].name,packs[+d.packout]);
 if(d.drop!==undefined){if(confirm('仅从当前浏览器移除这个词包？已学记录会保留。')){packs.splice(+d.drop,1);savePacks();load();group(0);settings()}return}
 switch(d.act){
 case 'next':return move(pos+1);case 'back':return move(pos-1);
 case 'repeat':return play(c,3);
 case 'mask':mask=!mask;return move(pos);
 case 'reveal':shown=true;return study();
 case 'know':case 'hard':rate(c,d.act==='know');if(pos+1===scope.length){msg('本轮已走完。可开始听辨，或选择下一组。')}return move(pos+1);
 case 'review':return focusSet(cards.filter(x=>test(x,'due')),'到期复习');
 case 'favs':return focusSet(cards.filter(x=>test(x,'fav')),'我的收藏');
 case 'shuffle':scope=shuffle(scope);return move(0);
 case 'learnResults':return focusSet(query,'筛选词单');
 case 'test':tab('quiz');return startRound(scope.filter(x=>x.audio));
 case 'prevPg':case 'nextPg':pg+=d.act==='prevPg'?-1:1;search();window.scrollTo(0,0);return;
 case 'slow':return play(round.items[round.i],1,.7);
 case 'setup':stop();return quizSetup();
 case 'quizStart':quizGroup=+$('qgroup').value;return startRound(cards.filter(x=>x.audio&&(quizGroup<0||x.g===quizGroup)&&test(x,$('qkind').value)));
 case 'qnext':return ++round.i<round.items.length?question():summary();
 case 'restart':return startRound(round.pool);
 case 'redo':return startRound(round.missed);
 case 'example':return download('榕声_大家庭的称呼_示范词包',bonus);
 case 'export':return download('榕声_学习进度',state);
 case 'full':return download('榕声_千词表_不含音频',{source:bonus.source,groups:groups.map(g=>({name:g.name,cards:g.cards.map(({audio,...rest})=>rest)}))});
 case 'template':return download('榕声_词包模板',{format:'Rongsheng-1',name:'',source:'',cards:[{id:'my001',word:'',meaning:'',roman:'',ipa:'',base:'',audio:''}]});
 case 'import':case 'pack':importMode=d.act;$('importer').click();return;
 }
});
document.addEventListener('keydown',e=>{
 if(view!=='study'||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,button'))return;
 if(e.key==='ArrowRight')move(pos+1);if(e.key==='ArrowLeft')move(pos-1);if(e.key===' '){e.preventDefault();play(scope[pos])}
});
load();group(state.group,state.cursor);tab('study');
