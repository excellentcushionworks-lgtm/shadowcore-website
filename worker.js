export const HTML=String.raw`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ShadowCore • Private Control Center</title><style>
:root{color-scheme:dark;--bg:#10131c;--panel:#181e2b;--border:#2a3445;--text:#eef1f7;--muted:#a5afc3;--accent:#a4a5ff;--button:#5657cc}*{box-sizing:border-box}body{margin:0;font:15px/1.55 system-ui,sans-serif;background:var(--bg);color:var(--text)}body.light{color-scheme:light;--bg:#f3f5fa;--panel:#fff;--border:#d9deea;--text:#19233b;--muted:#596579;--accent:#494ac0;--button:#4c4dba}a{color:var(--accent)}button,input,select,textarea{font:inherit;color:inherit}button,a.btn{cursor:pointer;border:1px solid var(--border);background:var(--panel);border-radius:10px;padding:10px 15px;text-decoration:none;color:var(--text);font-weight:650}button.primary,a.primary{background:var(--button);color:white;border-color:transparent}button:hover,a.btn:hover{filter:brightness(1.15)}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:3px}header{height:70px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;padding:0 26px;position:sticky;top:0;background:var(--bg);z-index:2}header strong{font-size:20px;letter-spacing:-.6px}.mark{display:inline-grid;place-items:center;background:#6869df;color:white;width:35px;height:35px;border-radius:11px;margin-right:9px}.shell{display:grid;grid-template-columns:minmax(0,1fr);min-height:calc(100vh - 70px)}.shell.signed-in{grid-template-columns:244px minmax(0,1fr)}.shell:not(.signed-in)>main{max-width:1120px;margin-inline:auto;min-width:0}.shell>main{min-width:0}a.btn{display:inline-flex;align-items:center;justify-content:center;max-width:100%;white-space:normal;text-align:center}.hero{width:100%} .panel{min-width:0;overflow-wrap:anywhere}aside{border-right:1px solid var(--border);padding:24px 16px}aside label,.eyebrow{display:block;color:var(--muted);font-size:11px;letter-spacing:1.6px;font-weight:750;text-transform:uppercase;margin:20px 0 8px}aside select{width:100%}nav button{display:block;width:100%;text-align:left;margin:4px 0;border:0;background:transparent;color:var(--muted)}nav button.active{background:var(--panel);color:var(--accent)}main{padding:36px clamp(18px,4vw,52px);max-width:1200px;width:100%}h1{font-size:clamp(27px,4vw,39px);letter-spacing:-1.4px;line-height:1.2;margin:4px 0 12px}h2{font-size:19px;margin:0 0 15px}h3{margin:0 0 6px}p{color:var(--muted);margin:6px 0 16px}.panel{background:var(--panel);border:1px solid var(--border);border-radius:15px;padding:22px;margin:15px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}.stat{font-size:31px;letter-spacing:-1px;font-weight:750}.muted{color:var(--muted)}.line{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.actions{display:flex;gap:8px;flex-wrap:wrap}.badge{font-size:12px;color:var(--accent);border:1px solid var(--border);padding:4px 8px;border-radius:20px}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:12px 6px;border-bottom:1px solid var(--border)}th{color:var(--muted);font-size:12px}td:first-child{width:44px}input,select,textarea{background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:10px;max-width:100%}label{display:block;margin:12px 0 5px;font-weight:600}textarea{width:100%;min-height:100px}fieldset{border:1px solid var(--border);border-radius:10px;margin:15px 0;padding:12px}fieldset label{margin:6px 0;font-weight:400}input[type=checkbox]{margin-right:7px}.rankcard{border-radius:16px;padding:25px;background:#131827;color:white;max-width:640px;min-height:205px}.bar{height:9px;background:#ffffff30;border-radius:20px;overflow:hidden;margin:14px 0}.bar div{height:100%;background:#a4a5ff}.small{font-size:12px}.notice{padding:12px;border:1px solid var(--border);border-radius:10px;margin:10px 0;color:var(--accent)}.hero{max-width:760px;padding-top:8vh}.hero h1{font-size:clamp(35px,7vw,63px)}footer{color:var(--muted);font-size:12px;margin-top:35px}.hidden{display:none!important}@media(max-width:720px){header{padding:0 14px;height:60px}.shell{min-height:calc(100vh - 60px)}.hero{padding-top:5vh}.hero h1{font-size:clamp(34px,9vw,48px)}.panel{overflow-x:auto}header .actions{gap:4px}.shell{display:block}aside{border:0;border-bottom:1px solid var(--border);padding:12px 15px}aside label{margin-top:0}nav{display:flex;overflow:auto;gap:3px;margin-top:10px}nav button{white-space:nowrap;width:auto;font-size:13px;padding:8px 10px}aside .eyebrow{display:none}main{padding:24px 15px}.panel{padding:15px}th,td{font-size:13px}header strong{font-size:17px}.mark{width:30px;height:30px}header .actions button{padding:7px 10px;font-size:12px}}

/* Control Center layout */
:root{--bg:#0d111b;--panel:#171e2c;--border:#29364a;--accent:#a9b5ff;--button:#5557d4}body.light{--bg:#f5f7fb;--panel:#fff;--border:#dbe2ef;--accent:#4149b5;--button:#4b50c4}header{backdrop-filter:blur(12px)}aside{background:var(--panel)}.panel{box-shadow:0 5px 22px #0000000b}.metric-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:10px;margin:15px 0}.metric-grid>div{background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;min-width:0}.metric-grid .stat{font-size:clamp(19px,3vw,28px);overflow-wrap:anywhere}.statusline{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.statusdot{width:10px;height:10px;border-radius:50%;background:#8793a8;flex:none}.statusdot.fresh{background:#32b980}.statusdot.stale{background:#dba348}.freshness{font-size:13px;color:var(--muted)}.hero{padding-top:clamp(42px,10vh,110px)}.hero h1{max-width:660px}.hero .badge{display:inline-block}.hero .btn{margin-top:12px}.actions button:disabled{opacity:.65;cursor:wait}@media(max-width:720px){aside{background:var(--panel)}nav{padding-bottom:5px}.metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.metric-grid>div{padding:12px}.metric-grid .stat{font-size:21px}.panel{overflow-wrap:anywhere}header{position:sticky}main{padding:22px 14px}}

.command-guide{display:grid;gap:12px;max-width:850px}
.command-guide details{margin:0;min-width:0}
.command-guide summary{cursor:pointer;font-weight:700;min-height:44px;align-content:center}
.command-guide summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.command-guide dl{display:grid;grid-template-columns:minmax(110px,1fr) minmax(0,2fr);gap:12px;margin:8px 0 0}
.command-guide dd{margin:0;color:var(--muted)}
@media(max-width:600px){.command-guide dl{grid-template-columns:1fr;gap:4px}.command-guide dd+dt{margin-top:10px}nav button{min-height:44px}}
</style></head><body><header><strong><span class="mark">S</span><span id="brand">ShadowCore</span></strong><div class="actions"><button id="theme">Theme</button><button id="logout" class="hidden">Sign out</button></div></header><div class="shell"><aside id="sidebar" class="hidden"><label for="server">Workspace</label><select id="server"></select><nav id="nav"></nav></aside><main id="main"><div class="hero"><span class="badge">Discord workspace</span><h1>ShadowCore<br>Control Center.</h1><p>Your private Discord administration workspace. Sign in with Discord to view your workspace.</p><a class="btn primary" href="/login">Continue with Discord</a></div></main></div><script>
'use strict';const $=id=>document.getElementById(id),main=$('main');let me=null,guild=null,data=null,page='Overview',theme=localStorage.getItem('sc-theme')||'dark';const labels={builder:'Server Architect',management:'Channel & role management',leveling:'Leveling & rewards',automation:'Community automation'};function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e}function add(parent,tag,txt,cls){const e=el(tag,txt,cls);parent.append(e);return e}function button(parent,txt,fn,cls=''){const b=add(parent,'button',txt,cls);b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){notice(e.message)}finally{b.disabled=false}};return b}function notice(t){let n=$('notice');if(!n){n=el('div','','notice');n.id='notice';main.prepend(n)}n.textContent=t}async function api(path,body){const r=await fetch(path,{method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});const d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');return d}function panel(title){const p=add(main,'section',undefined,'panel');if(title)add(p,'h2',title);return p}function title(t,sub){main.replaceChildren();add(main,'div','PRIVATE CONTROL CENTER','eyebrow');add(main,'h1',t);add(main,'p',sub)}function footer(){add(main,'footer','Discord-connected workspace • XP is synchronized periodically. Never share bot credentials.')}function applyTheme(){document.body.classList.toggle('light',theme==='light');$('theme').textContent=theme==='light'?'Dark mode':'Light mode'}applyTheme();$('theme').onclick=()=>{theme=theme==='light'?'dark':'light';localStorage.setItem('sc-theme',theme);applyTheme()};$('logout').onclick=async()=>{await api('/api/logout',{});location.reload()};
function navigation(){const n=$('nav');n.replaceChildren();const names=['Overview',...(data?.features?['Command guide']:[]),...(data?.features?['Bot status']:[]),...(data?.features?.includes('leveling')?['Leaderboard','Rank Card Studio','Level Rewards']:[]),...(me.owner?['Servers','Applications']:[])];if(!names.includes(page))page='Overview';for(const x of names){const b=add(n,'button',x,x===page?'active':'');b.onclick=()=>{page=x;navigation();render().catch(e=>notice(e.message))}}}async function select(initial){guild=me.guilds.find(x=>x.id===$('server').value)||null;data=guild?(initial?.id===guild.id?initial.data:await api('/api/guild?id='+encodeURIComponent(guild.id))):null;if(data?.snapshot?.branding?.name){$('brand').textContent=data.snapshot.branding.name;document.title=data.snapshot.branding.name+' • Control Center'}navigation();await render()}
function choices(parent,selected=[]){const f=add(parent,'fieldset');add(f,'legend','Feature access');for(const [k,v] of Object.entries(labels)){const l=add(f,'label'),c=el('input');c.type='checkbox';c.value=k;c.checked=selected.includes(k);l.append(c,document.createTextNode(v))}return ()=>[...f.querySelectorAll('input:checked')].map(c=>c.value)}function area(parent,label){add(parent,'label',label);const e=add(parent,'textarea');e.maxLength=1500;return e}function stats(p,arr){const g=add(p,'div',undefined,'grid');for(const [k,v] of arr){const x=add(g,'div');add(x,'div',k,'muted small');add(x,'div',String(v),'stat')}}function health(p,snap){const t=snap?.telemetry||{},updated=data?.updated,age=updated?Math.max(0,Date.now()-updated):null;const state=age===null?'Awaiting first sync':age<=150000?'Recently synchronized':'Synchronization delayed';const line=add(p,'div',undefined,'statusline');add(line,'span',undefined,'statusdot '+(age===null?'':age<=150000?'fresh':'stale'));add(line,'strong',state);add(p,'p',updated?'Last successful snapshot: '+new Date(updated).toLocaleString():'No successful snapshot recorded.','freshness');const format=n=>Number.isSafeInteger(n)&&n>=0?n.toLocaleString():'—';const u=t.uptimeSeconds;const uptime=Number.isSafeInteger(u)&&u>=0?Math.floor(u/3600)+'h '+Math.floor(u%3600/60)+'m':'—';const grid=add(p,'div',undefined,'metric-grid');for(const [label,value] of [['Bot version',t.version||'—'],['Uptime at sync',uptime],['Gateway latency',Number.isSafeInteger(t.latencyMs)&&t.latencyMs>=0?t.latencyMs+' ms':'—'],['Server members',format(t.members)],['Roles',format(t.roles)],['Channels',format(t.channels)]]){const box=add(grid,'div');add(box,'div',label,'muted small');add(box,'div',String(value),'stat')}add(p,'p','Snapshot-based data, not a continuous online check. Missing metrics require the matching bot update.','small');button(p,'Refresh server data',async()=>{const selected=guild?.id,section=page;const next=await api('/api/guild?id='+encodeURIComponent(selected));if(guild?.id!==selected||page!==section)return;data=next;navigation();await render()},'primary')}
function levelSummary(snap){const c=snap?.telemetry?.leveling;if(!c)return;const p=panel('Leveling configuration · read only');stats(p,[['Text XP',c.text?'On':'Off'],['Voice XP',c.voice?'On':'Off'],['XP / message',c.textAmount],['XP / voice minute',c.voiceAmount],['Cooldown',c.cooldown+'s']]);add(p,'p','Use /levelconfig in Discord to change these settings.','small')}
function table(p,rows){const t=add(p,'table'),h=add(t,'thead'),tr=add(h,'tr');for(const v of ['Rank','Member','Level','XP'])add(tr,'th',v);const b=add(t,'tbody');rows.forEach((r,i)=>{const tr=add(b,'tr');for(const v of [r.rank||i+1,r.name,r.level,Number(r.xp).toLocaleString()])add(tr,'td',String(v))})}
function commandGuide(){
  const sections=[
    ['Getting started', [['/menu','Open your private command menu.'],['/help','Browse categories and pick a command.'],['Mention ShadowCore','Send a message with just the bot mention to open the quick guide.']]],
    ...(data?.features?.includes('management')?[['Roles & permissions',[['/permissions check','Review a role’s current access and recommendations.'],['/rolecheck role','Inspect a role and check category access.']]]]:[]),
    ...(data?.features?.includes('builder')?[['Server setup',[['/build','Preview a server section before approving it.']]]]:[]),
    ...(data?.features?.includes('automation')?[['Automation',[['/automation status','Browse welcome messages, schedules and role tools.']]]]:[]),
    ...(data?.features?.includes('leveling')?[['Leveling',[['/rank','View your XP and level.'],['/levelconfig','Open the leveling settings menu.']]]]:[]),
  ];
  title('Command guide','Open a section for quick instructions. Run commands in Discord.');
  const list=add(main,'div',undefined,'command-guide');
  for(const [index,[label,items]] of sections.entries()){
    const section=add(list,'details',undefined,'panel');section.open=index===0;
    add(section,'summary',label);
    const entries=add(section,'dl');
    for(const [command,description] of items){
      add(add(entries,'dt'),'code',command);
      add(entries,'dd',description);
    }
  }
}
async function showServers(){
  title('Servers','See where ShadowCore is installed.');
  const list=panel('Bot servers');
  const {servers,live}=await api('/api/servers');
  if(page!=='Servers'||!list.isConnected)return;
  if(!live)add(list,'p','Showing recently synchronized servers. Live Discord membership is unavailable.');
  if(!servers.length)add(list,'p',live?'ShadowCore is not installed in any servers.':'No servers have synchronized recently.');
  for(const server of servers){
    const row=add(list,'p');
    add(row,'strong',server.name);
    add(row,'span',' · '+server.id,'muted small');
  }
}
async function render(){if(page==='Command guide'){commandGuide();return;}const snap=data?.snapshot,rows=snap?.rows||[];if(page==='Applications'){title('Server applications','Approve selected features, suspend access or reject requests.');const list=await api('/api/applications');if(!list.length)panel('No applications yet');for(const r of list){const p=panel(r.name);add(p,'div',r.status+' • '+r.guild,'badge');if(r.reason)add(p,'p','Requested: '+JSON.parse(r.requested).map(x=>labels[x]).join(', '));if(r.reason){add(p,'h3','Reason');add(p,'p',r.reason)}if(r.intended){add(p,'h3','Intended use');add(p,'p',r.intended)}const picked=choices(p,JSON.parse(r.approved).length?JSON.parse(r.approved):r.reason?JSON.parse(r.requested):[]);const result=add(p,'p','','small');result.setAttribute('role','status');const a=add(p,'div',undefined,'actions');for(const [status,label] of [['approved','Approve / update'],['rejected','Reject'],['suspended','Suspend'],['revoked','Revoke']])button(a,label,async()=>{const features=picked();if(status==='approved'&&!features.length){result.textContent='Select at least one feature to approve.';return}if(!confirm(label+' this server?'))return;result.textContent='Saving…';try{await api('/api/review',{guild:r.guild,status,features});}catch(error){result.textContent='Could not save: '+error.message;return}try{await render();notice(status==='approved'?'Application approved for '+r.name+'.':'Application status saved.')}catch{notice('Review saved. Refresh to see the latest status.')}},status==='approved'?'primary':'')}footer();return}if(page==='Servers'){await showServers();return;}if(!guild){title('No workspace selected','Sign in with a Discord account that can manage a server.');return}if(page==='Bot status'){title('Bot status','Last reported bot health and server metrics • '+guild.name);health(panel('Connection & runtime'),snap);levelSummary(snap);footer();return}if(page==='Leaderboard'){title('Leaderboard','Community progression • '+guild.name);const p=panel();const search=add(p,'input');search.placeholder='Search member';const target=add(p,'div');const draw=()=>{target.replaceChildren();table(target,rows.map((r,i)=>({...r,rank:i+1})).filter(r=>r.name.toLowerCase().includes(search.value.toLowerCase())).slice(0,100));if(!rows.length)add(target,'p','No XP data has synchronized yet.')};search.oninput=draw;draw();footer();return}if(page==='Rank Card Studio'){title('Rank Card Studio','Make your own card. Changes sync to Discord on the next bot cycle.');const r=rows.find(x=>x.id===me.id)||{name:me.name,xp:0,level:0,current:0,needed:100},p=panel(),card=add(p,'div',undefined,'rankcard');let st={theme:'midnight',layout:'classic',accent:'#a4a5ff',...(r.card||{})};const themes={midnight:'#131827',ocean:'#102b40',forest:'#102d25',rose:'#352035',classic:'#303b4c'};function draw(){card.replaceChildren();card.style.background=themes[st.theme];add(card,'div',$('brand').textContent+' • Rank profile','small');add(card,'h2',r.name);add(card,'div','Level '+r.level+'  ·  '+r.xp.toLocaleString()+' XP','stat');const b=add(card,'div',undefined,'bar'),fill=add(b,'div');fill.style.width=Math.min(100,r.current/Math.max(1,r.needed)*100)+'%';fill.style.background=st.accent?.startsWith('#')?st.accent:'#a4a5ff';add(card,'div',r.current+' / '+r.needed+' XP · '+st.layout,'small')};for(const [key,opts] of [['theme',Object.keys(themes)],['layout',['classic','compact']]]){add(p,'label',key==='theme'?'Background theme':'Layout');const s=add(p,'select');for(const k of opts){const o=add(s,'option',k);o.value=k} s.value=st[key];s.onchange=()=>{st[key]=s.value;draw()}}add(p,'label','Accent color');const a=add(p,'input');a.type='color';a.value=st.accent?.startsWith('#')?st.accent:'#a4a5ff';a.oninput=()=>{st.accent=a.value;draw()};draw();button(p,'Save rank card',async()=>{await api('/api/profile',{guild:guild.id,style:st});notice('Saved. The bot will apply the style after synchronization.')},'primary');footer();return}if(page==='Level Rewards'){title('Level rewards','Milestones configured in Discord');const p=panel();for(const r of (snap?.rewards||[]).sort((a,b)=>a.level-b.level)){const l=add(p,'div',undefined,'line');add(l,'h3',r.name);add(l,'span','Level '+r.level,'badge')}if(!snap?.rewards?.length)add(p,'p','No rewards configured.');footer();return}
title(guild.name,'Private administration workspace. Review server health and progression.');const p=panel('Server access');add(p,'div',({approved:'Approved',pending:'Connection requested',suspended:'Suspended',revoked:'Disconnected',rejected:'Connection declined'})[data?.status]||'Disconnected','badge');if(data?.features){add(p,'p',data.features.map(x=>labels[x]).join(' · '));health(panel('Bot health'),snap);levelSummary(snap);const q=panel('Community overview');stats(q,[['Ranked members',snap?rows.length:'—'],['Leveling',snap?(snap.enabled?'On':'Off'):'—'],['Rewards',snap?(snap.rewards?.length||0):'—']]);add(q,'p',data.updated?'Last synchronized '+new Date(data.updated).toLocaleString():'Waiting for bot synchronization.');const mg=panel('Management');add(mg,'p','Server changes are made in Discord by the developer or individually authorized members. Approval does not automatically grant staff access.');add(mg,'p','Use /help to find commands, /build to preview a server section, /rolecheck to inspect permissions, and /levelconfig to manage leveling.');}else{if(data?.status==='pending')add(p,'p','Waiting for the ShadowCore owner to approve this connection.');else if(data?.status==='suspended')add(p,'p','The ShadowCore owner has suspended this connection.');}footer();add(main,'p','Privacy: the service stores Discord user and server IDs, encrypted session access tokens (sessions expire after one hour), and synchronized XP/profile data. Server access may be suspended or revoked by the developer. Contact the developer to request deletion.','small');}
function testerTitle(name){
  main.replaceChildren();
  add(main,'h1',name);
}
function testerApplication(){
  testerTitle('Apply for ShadowCore');
  const p=panel();
  for(const g of me.approved||[]){
    const link=add(p,'a','Add ShadowCore to '+g.name,'btn primary');
    link.href='/api/install?guild='+encodeURIComponent(g.id);
  }
  for(const g of me.rejected||[])add(p,'p',g.name+' — Rejected.');
  for(const g of me.pending||[])add(p,'p',g.name+' — Awaiting approval.');
  for(const g of me.connecting||[])add(p,'p',g.name+' — Approved. Waiting for ShadowCore to be installed and send its first sync.');
  const hasRequests=Boolean(me.pending?.length||me.connecting?.length);
  if(hasRequests)button(p,'Check status',()=>location.reload());
  if(!me.formGuilds.length){
    if(!hasRequests)add(p,'p','Sign in with a Discord account that can manage an eligible server.');
    return;
  }
  add(p,'label','Discord server').htmlFor='application-server';
  const server=add(p,'select');
  server.id='application-server';
  for(const g of me.formGuilds)add(server,'option',g.name).value=g.id;
  const pick=choices(p),reason=area(p,'Why do you need ShadowCore?'),intended=area(p,'How will you use the requested features?');
  const l=add(p,'label'),c=el('input');
  c.type='checkbox';
  l.append(c,document.createTextNode('I agree to use ShadowCore responsibly.'));
  button(p,'Submit application',async()=>{
    await api('/api/apply',{guild:server.value,features:pick(),reason:reason.value,intended:intended.value,agree:c.checked});
    const submitted=me.formGuilds.find(g=>g.id===server.value);
    me.formGuilds=me.formGuilds.filter(g=>g.id!==server.value);
    if(submitted)me.pending=[...(me.pending||[]),{name:submitted.name}];
    testerApplication();
    notice('Application sent for review.');
  },'primary');
}
async function testerWorkspaceView(){
  const selector=$('server');
  const id=selector.value;
  const selected=await api('/api/guild?id='+encodeURIComponent(id));
  if(selector.value!==id)return;
  testerTitle(selected.name);
  const applyLink=add(main,'a','Server applications','btn');
  applyLink.href='/apply';
  add(panel('Bot status'),'p',selected.updated?'Last synchronized '+new Date(selected.updated).toLocaleString():'No recent bot sync');
  if(selected.levelingEnabled){const progress=panel('Your progress');if(selected.own)stats(progress,[['Level',selected.own.level],['XP',selected.own.xp]]);else add(progress,'p','No synced XP record for your account.');}
  if(selected.snapshot.telemetry.leveling)levelSummary(selected.snapshot);
  else add(panel('Leveling configuration'),'p',selected.levelingEnabled?'Waiting for leveling settings to sync.':'Leveling is pending feature approval for this server.');
}
(async()=>{try{me=await api(location.pathname==='/apply'?'/api/me?apply=1':'/api/me');
$('logout').classList.remove('hidden');
if(location.pathname==='/apply'||!me.owner&&!me.guilds.length){testerApplication();return;}
$('sidebar').classList.remove('hidden');$('sidebar').parentElement.classList.add('signed-in');$('logout').classList.remove('hidden');for(const g of me.guilds){const o=add($('server'),'option',g.name);o.value=g.id}$('server').onchange=()=>{page='Overview';select().catch(e=>{data=null;$('nav').replaceChildren();title('Workspace unavailable','Could not load the selected server.');const p=panel('Connection issue');add(p,'p',e.message);button(p,'Retry',async()=>{await select()},'primary')})};if(me.owner)await select(me.initial);else{let request=0;$('server').onchange=()=>{const id=++request;testerTitle('Loading server');testerWorkspaceView().catch(e=>{if(id===request)notice(e.message)})};await testerWorkspaceView()}}catch(e){if(!/Sign in first|Session expired/.test(e.message)){if(me){title('Workspace unavailable','Your session is active, but the workspace could not be loaded.');const p=panel('Connection issue');add(p,'p',e.message);button(p,'Retry',async()=>{location.reload()},'primary');}else notice(e.message)}}})();</script></body></html>`;

export const HOME='1399469510464897077',OWNER='1539591882131374160',FEATURES=['builder','management','leveling','automation'];
const id=s=>typeof s==='string'&&/^\d{17,20}$/.test(s),now=()=>Date.now(),uuid=()=>crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
const cookies=r=>Object.fromEntries((r.headers.get('cookie')||'').split(';').map(x=>x.trim().split('=')).filter(a=>a.length===2));
const cookie=(n,v,age)=>`${n}=${v}; Path=/; Max-Age=${age}; Secure; HttpOnly; SameSite=Lax`;
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'};
const json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8'}});
const redirect=(loc,c=[])=>{const h=new Headers({...headers,Location:loc});for(const x of c)h.append('Set-Cookie',x);return new Response(null,{status:302,headers:h});};
const reject=(msg,status=400)=>{throw Object.assign(Error(msg),{status});};
export function normalizeFeatures(v){if(!Array.isArray(v)||v.some(x=>!FEATURES.includes(x)))reject('Invalid feature selection');return [...new Set(v)];}
export function style(v){if(!v||!['midnight','ocean','forest','rose','classic'].includes(v.theme)||!['classic','compact'].includes(v.layout)||!(v.accent===null||v.accent==='avatar'||typeof v.accent==='string'&&/^#[a-f0-9]{6}$/i.test(v.accent)))reject('Invalid card style');return {theme:v.theme,layout:v.layout,accent:v.accent};}
export function manager(g){return Boolean(g?.owner||((BigInt(g?.permissions||'0')&40n)!==0n));}
async function body(r,max=16000){const raw=await r.text();if(raw.length>max)reject('Request too large',413);try{return JSON.parse(raw);}catch{reject('Invalid JSON');}}
async function discord(path,token){let res;try{res=await fetch('https://discord.com/api/v10'+path,{headers:{Authorization:'Bearer '+token}});}catch{console.warn('Discord API network failure',path.split('?')[0]);reject('Discord is temporarily unreachable. Try again shortly.',503);}if(!res.ok){console.warn('Discord API request failed',path.split('?')[0],res.status);if(res.status===429){const wait=Number(res.headers.get('Retry-After'));reject('Discord is rate limiting requests. '+(Number.isFinite(wait)&&wait>0?'Try again in '+Math.ceil(wait)+' seconds.':'Wait a minute and retry.'),429);}if(res.status===401)reject('Discord authorization expired or was revoked. Sign out and sign in again.',401);if(res.status===403)reject('Discord denied this request (403). Check the Worker logs before changing your account settings.',403);reject('Discord API unavailable (HTTP '+res.status+'). Try again shortly.',502);}return res.json();}
async function cryptKey(e){if(!e.SESSION_SECRET||e.SESSION_SECRET.length<32)reject('Session encryption not configured',503);return crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new TextEncoder().encode(e.SESSION_SECRET)),{name:'AES-GCM'},false,['encrypt','decrypt']);}
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');const unhex=s=>Uint8Array.from(s.match(/.{2}/g)||[],x=>parseInt(x,16));
async function seal(e,t){const iv=crypto.getRandomValues(new Uint8Array(12));return hex(iv)+':'+hex(await crypto.subtle.encrypt({name:'AES-GCM',iv},await cryptKey(e),new TextEncoder().encode(t)));}
async function openToken(e,t){const [iv,ct]=t.split(':');return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unhex(iv)},await cryptKey(e),unhex(ct)));}
async function session(r,e){const sid=cookies(r).sc_session;if(!sid||!/^[a-f0-9]{64}$/.test(sid))reject('Sign in first.',401);const s=await e.DB.prepare('SELECT * FROM sessions WHERE id=? AND expires>?').bind(sid,now()).first();if(!s)reject('Session expired. Sign in again.',401);try{s.access_token=await openToken(e,s.access_token);}catch{reject('Session expired. Sign in again.',401);}return s;}
async function guilds(s){return discord('/users/@me/guilds?limit=200',s.access_token);}
async function access(e,g){if(g===HOME)return FEATURES;const row=await e.DB.prepare('SELECT status,approved FROM applications WHERE guild=?').bind(g).first();return row?.status==='approved'?normalizeFeatures(JSON.parse(row.approved)):null;}
// Allowlist is checked on callback AND every authenticated request, so revocation also blocks existing sessions.
export function trusted(user,e){return user===OWNER||(id(user)&&String(e.TRUSTED_DEVELOPER_IDS||'').split(/[\s,]+/).filter(id).includes(user));}
function owner(s){if(s.user_id!==OWNER)reject('Developer access required.',403);}
function canViewWorkspace(user,guild){return guild!==HOME||user===OWNER;}
async function member(s,g){if(!canViewWorkspace(s.user_id,g))reject('Workspace unavailable.',403);const a=(await guilds(s)).find(x=>x.id===g);if(!a)reject('You are not a member of this server.',403);return a;}
async function botAuth(r,e){if(!e.PLATFORM_SECRET||e.PLATFORM_SECRET.length<32)reject('Platform not configured',503);const a=r.headers.get('Authorization')||'';const x=new TextEncoder().encode(a),y=new TextEncoder().encode('Bearer '+e.PLATFORM_SECRET);const [h1,h2]=await Promise.all([crypto.subtle.digest('SHA-256',x),crypto.subtle.digest('SHA-256',y)]);let diff=0;const u=new Uint8Array(h1),v=new Uint8Array(h2);for(let i=0;i<u.length;i++)diff|=u[i]^v[i];if(diff)reject('Unauthorized',401);}
// The bot periodically sends authenticated snapshots for approved servers.
const BOT_SYNC_WINDOW_MS=5*60*1000;
async function testerWorkspace(e,mem,user){
  const features=await access(e,mem.id);
  if(!features)return null;
  const row=await e.DB.prepare('SELECT payload,updated FROM snapshots WHERE guild=? AND updated>?').bind(mem.id,now()-BOT_SYNC_WINDOW_MS).first();
  const snapshot=row?JSON.parse(row.payload):null;
  const levelingEnabled=features.includes('leveling');
  const leveling=levelingEnabled?snapshot?.telemetry?.leveling:null;
  const own=levelingEnabled?snapshot?.rows?.find(entry=>entry.id===user):null;
  return {name:mem.name,levelingEnabled,updated:row?.updated??null,own:own?{level:own.level,xp:own.xp}:null,snapshot:{telemetry:{leveling}}};
}
async function guildDetails(e,mem){const g=mem.id;const f=await access(e,g),a=await e.DB.prepare('SELECT status FROM applications WHERE guild=?').bind(g).first();if(!f)return {name:mem.name,features:null,status:a?.status||'not applied'};const row=await e.DB.prepare('SELECT payload,updated FROM snapshots WHERE guild=?').bind(g).first();let snapshot=row?JSON.parse(row.payload):null;if(snapshot&&!f.includes('leveling'))snapshot={name:snapshot.name,branding:snapshot.branding,telemetry:snapshot.telemetry?{...snapshot.telemetry,leveling:null}:null,rows:[],rewards:[],enabled:false};const invite=null; /* Private bot: no invitation links are published. */ return {name:mem.name,features:f,snapshot,updated:row?.updated||null,invite,status:'approved'};}
async function botServers(e){
  if(e.DISCORD_BOT_TOKEN){
    try{
      const servers=[];
      let after='0';
      while(true){
        const query=new URLSearchParams({limit:'200',after});
        const response=await fetch('https://discord.com/api/v10/users/@me/guilds?'+query,{
          headers:{Authorization:'Bot '+e.DISCORD_BOT_TOKEN}
        });
        if(!response.ok)throw Error('Discord API HTTP '+response.status);
        const batch=await response.json();
        for(const guild of batch)servers.push({id:guild.id,name:guild.name});
        if(batch.length<200)break;
        const next=batch.reduce((max,guild)=>BigInt(guild.id)>BigInt(max)?guild.id:max,after);
        if(next===after)throw Error('Discord server pagination did not advance');
        after=next;
      }
      return {live:true,servers:servers.sort((a,b)=>a.name.localeCompare(b.name))};
    }catch(error){
      console.warn('Discord server list unavailable',error.message);
    }
  }
  const {results}=await e.DB.prepare('SELECT guild,payload FROM snapshots WHERE updated>? ORDER BY updated DESC').bind(now()-BOT_SYNC_WINDOW_MS).all();
  return {live:false,servers:results.map(row=>({id:row.guild,name:JSON.parse(row.payload).name||row.guild}))};
}

export default {async fetch(r,e){const url=new URL(r.url),p=url.pathname,m=r.method;try{
if((p==='/'||p==='/apply')&&m==='GET')return new Response(p==='/apply'?HTML.replace('Discord workspace','Server applications').replace('Your private Discord administration workspace. Sign in with Discord to view your workspace.','Sign in to request ShadowCore for a Discord server you manage.').replace('href="/login"','href="/login?apply=1"'):HTML,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' https://cdn.discordapp.com data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}});
if(p==='/login'&&m==='GET'){const state=uuid()+(url.searchParams.get('apply')==='1'?'a':'');const q=new URLSearchParams({client_id:e.DISCORD_CLIENT_ID,response_type:'code',redirect_uri:url.origin+'/callback',scope:'identify guilds',state});return redirect('https://discord.com/oauth2/authorize?'+q,[cookie('sc_state',state,600)]);}
if(p==='/callback'&&m==='GET'){const state=cookies(r).sc_state;if(!state||state!==url.searchParams.get('state')||!url.searchParams.get('code'))reject('Invalid login state');const res=await fetch('https://discord.com/api/v10/oauth2/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:e.DISCORD_CLIENT_ID,client_secret:e.DISCORD_CLIENT_SECRET,grant_type:'authorization_code',code:url.searchParams.get('code'),redirect_uri:url.origin+'/callback'})});if(!res.ok)reject('Discord login failed',401);const t=await res.json(),u=await discord('/users/@me',t.access_token),sid=uuid();if(!id(u.id))reject('Invalid identity');await e.DB.batch([e.DB.prepare('DELETE FROM sessions WHERE expires<=?').bind(now()),e.DB.prepare('INSERT INTO sessions VALUES(?,?,?,?)').bind(sid,u.id,await seal(e,t.access_token),now()+Math.min(3600,Number(t.expires_in)||3600)*1000)]);return redirect(state.length===65?'/apply':'/',[cookie('sc_session',sid,3600),cookie('sc_state','',0)]);}
if(p.startsWith('/api/bot/')){await botAuth(r,e);if(p==='/api/bot/approvals'&&m==='GET'){const rows=await e.DB.prepare("SELECT guild,approved FROM applications WHERE status='approved'").all();return json({guilds:Object.fromEntries(rows.results.map(x=>[x.guild,normalizeFeatures(JSON.parse(x.approved))])),pending:[]});}
if(p==='/api/bot/snapshot'&&m==='POST'){const v=await body(r,2000000);if(!id(v.guild)||!Array.isArray(v.rows)||v.rows.length>2000)reject('Invalid snapshot');if(!await access(e,v.guild))reject('Server not approved',403);await e.DB.prepare('INSERT INTO snapshots VALUES(?,?,?) ON CONFLICT(guild) DO UPDATE SET payload=excluded.payload,updated=excluded.updated').bind(v.guild,JSON.stringify(v),now()).run();const jobs=await e.DB.prepare('SELECT user_id,style,revision FROM profiles WHERE guild=? LIMIT 100').bind(v.guild).all();return json({jobs:jobs.results.map(x=>({...x,style:JSON.parse(x.style)}))});}
if(p==='/api/bot/ack'&&m==='POST'){const v=await body(r);if(!id(v.guild)||!id(v.user_id)||typeof v.revision!=='string')reject('Invalid acknowledgement');await e.DB.prepare('DELETE FROM profiles WHERE guild=? AND user_id=? AND revision=?').bind(v.guild,v.user_id,v.revision).run();return json({ok:true});}reject('Not found',404);}
if(!p.startsWith('/api/'))reject('Not found',404);if(m==='POST'&&r.headers.get('Origin')!==url.origin)reject('Invalid origin',403);
if(p==='/api/logout'&&m==='POST'){const sid=cookies(r).sc_session;if(sid&&/^[a-f0-9]{64}$/.test(sid))await e.DB.prepare('DELETE FROM sessions WHERE id=?').bind(sid).run();return new Response('{}',{headers:{...headers,'Content-Type':'application/json','Set-Cookie':cookie('sc_session','',0)}});}const s=await session(r,e);
if(p==='/api/me'&&m==='GET'){
  const [u,gs]=await Promise.all([discord('/users/@me',s.access_token),guilds(s)]);
  if(url.searchParams.get('apply')==='1'||s.user_id!==OWNER){
    const eligible=gs.filter(g=>canViewWorkspace(s.user_id,g.id)&&manager(g));
    const states=await e.DB.prepare('SELECT guild,status FROM applications').all();
    const status=new Map(states.results.map(row=>[row.guild,row.status]));
    const list=gs.filter(g=>canViewWorkspace(s.user_id,g.id)&&status.get(g.id)==='approved').map(g=>({id:g.id,name:g.name}));
    return json({owner:false,guilds:list,formGuilds:eligible.filter(g=>!['approved','pending','suspended'].includes(status.get(g.id))).map(g=>({id:g.id,name:g.name})),pending:eligible.filter(g=>status.get(g.id)==='pending').map(g=>({name:g.name})),approved:eligible.filter(g=>status.get(g.id)==='approved').map(g=>({id:g.id,name:g.name})),rejected:eligible.filter(g=>status.get(g.id)==='rejected').map(g=>({name:g.name}))});
  }
const approvals=await e.DB.prepare("SELECT guild,approved FROM applications WHERE status='approved'").all();const map=Object.fromEntries(approvals.results.map(a=>[a.guild,normalizeFeatures(JSON.parse(a.approved))]));const list=[];for(const g of gs){if(!canViewWorkspace(s.user_id,g.id))continue;const a=g.id===HOME?FEATURES:map[g.id]||null;if(manager(g)||(s.user_id===OWNER&&a))list.push({id:g.id,name:g.name,manage:manager(g),features:a});}const first=list[0];const initial=first?{id:first.id,data:await guildDetails(e,gs.find(x=>x.id===first.id))}:null;return json({id:u.id,name:u.global_name||u.username,owner:s.user_id===OWNER,guilds:list,initial});}
if(p==='/api/apply'&&m==='POST'){const v=await body(r);if(!id(v.guild)||v.guild===HOME)reject('Invalid server');const g=await member(s,v.guild);if(!manager(g))reject('Manage Server permission required',403);const f=normalizeFeatures(v.features);if(!f.length||typeof v.reason!=='string'||v.reason.trim().length<10||v.reason.length>1500||typeof v.intended!=='string'||v.intended.trim().length<10||v.intended.length>1500||v.agree!==true)reject('Provide a reason, intended use, features and agreement.');const old=await e.DB.prepare('SELECT status FROM applications WHERE guild=?').bind(v.guild).first();if(old&&['approved','pending','suspended'].includes(old.status))reject('An existing application or approval needs developer review.',409);const result=await e.DB.prepare("INSERT INTO applications VALUES(?,?,?,?,?,?,'pending','[]',?) ON CONFLICT(guild) DO UPDATE SET applicant=excluded.applicant,name=excluded.name,reason=excluded.reason,intended=excluded.intended,requested=excluded.requested,status='pending',approved='[]',updated=excluded.updated WHERE applications.status IN ('rejected','revoked')").bind(v.guild,s.user_id,g.name,v.reason.trim(),v.intended.trim(),JSON.stringify(f),now()).run();if(!result.meta.changes)reject('Application already exists',409);return json({ok:true});}
if(p==='/api/applications'&&m==='GET'){owner(s);const rows=await e.DB.prepare('SELECT * FROM applications ORDER BY updated DESC LIMIT 200').all();return json(rows.results);}
if(p==='/api/review'&&m==='POST'){owner(s);const v=await body(r);if(!id(v.guild)||v.guild===HOME||!['approved','rejected','suspended','revoked'].includes(v.status))reject('Invalid review');const f=normalizeFeatures(v.features||[]);if(v.status==='approved'&&!f.length)reject('Choose approved features');const out=await e.DB.prepare('UPDATE applications SET status=?,approved=?,updated=? WHERE guild=?').bind(v.status,JSON.stringify(v.status==='approved'?f:[]),now(),v.guild).run();if(!out.meta.changes)reject('Application not found',404);return json({ok:true});}
if(p==='/api/install'&&m==='GET'){
  const guild=url.searchParams.get('guild');
  if(!id(guild)||guild===HOME)reject('Invalid server');
  const server=await member(s,guild);
  if(!manager(server)||!await access(e,guild))reject('This server needs approval before installation.',403);
  const params=new URLSearchParams({client_id:'1575331789390614558',scope:'bot applications.commands',guild_id:guild,disable_guild_select:'true',integration_type:'0'});
  return redirect('https://discord.com/oauth2/authorize?'+params);
}
if(p==='/api/servers'&&m==='GET'){owner(s);return json(await botServers(e));}
if(p==='/api/guild'&&m==='GET'){const g=url.searchParams.get('id');if(!id(g))reject('Invalid guild');const mem=await member(s,g);if(s.user_id===OWNER)return json(await guildDetails(e,mem));const details=await testerWorkspace(e,mem,s.user_id);if(!details)reject('Workspace unavailable.',403);return json(details);}
if(p==='/api/profile'&&m==='POST'){owner(s);const v=await body(r);if(!id(v.guild))reject('Invalid guild');await member(s,v.guild);if(!(await access(e,v.guild))?.includes('leveling'))reject('Leveling not approved',403);const st=style(v.style);await e.DB.prepare('INSERT INTO profiles VALUES(?,?,?,?) ON CONFLICT(guild,user_id) DO UPDATE SET style=excluded.style,revision=excluded.revision').bind(v.guild,s.user_id,JSON.stringify(st),uuid()).run();return json({ok:true});}
reject('Not found',404);
}catch(err){return json({error:err.status?err.message:'Service unavailable. Try again later.'},err.status||500);}}};
