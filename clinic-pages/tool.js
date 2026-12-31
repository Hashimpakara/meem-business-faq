(function(){
  var T=%STRINGS%, MSG=%MESSAGES%, LANG='%LANG%', WA='97472121944';
  var $=function(i){return document.getElementById('mclc-'+i)}, form=$('f'), out=$('r');
  if(!form||form.getAttribute('data-on'))return; form.setAttribute('data-on','1');
  var a={}, at=0, ml=LANG;
  function track(o){(window.dataLayer=window.dataLayer||[]).push(o)}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  // Which questions apply. Stop early where the owner cannot get the licence:
  // pharmacies and hospitals with inpatient beds need a Qatari partner.
  function steps(){
    var ph=a.type==='pharm';
    if(ph&&a.owner==='foreign')return ['type','owner'];
    if(a.type==='hosp'&&a.owner==='foreign')return ['type','owner'];
    var s=['type','owner','stage'], look=a.stage==='look';
    if(ph){if(!look)s.push('door','exit');s.push('pharmacist')}
    else{if(!look)s.push('space','use','deed','exit','plan');s.push('director')}
    return s;
  }
  // All rules. Each finding is [level, key]: 3 stops the lease, 2 needs fixing, 1 is good to know.
  function rules(){
    var f=[], ph=a.type==='pharm', look=a.stage==='look', add=function(l,k){f.push([l,k])};
    if(ph&&a.owner==='foreign'){add(3,'pharmOwner');return f}
    if(a.type==='hosp'&&a.owner==='foreign'){add(3,'hospForeign');return f}
    if(ph){
      if(a.owner==='mixed')add(2,'pharmMixed');
      if(!look){
        if(a.door==='no')add(3,'doorNo'); if(a.door==='unsure')add(2,'doorAsk');
      }
      if(a.stage!=='signed')add(look?1:2,'pharmFirst');
    }else if(!look){
      if(a.use==='no')add(3,'useNo'); if(a.use==='said')add(2,'useSaid'); if(a.use==='ask')add(2,'useAsk');
      if(a.deed==='no')add(3,'deedNo'); if(a.deed==='soon'||a.deed==='ask')add(2,'deedAsk');
      if(a.plan!=='yes')add(2,'plan');
    }
    if(!look){
      if(a.exit==='no')add(a.stage==='signed'?2:3,a.stage==='signed'?'exitSigned':'exitNo');
      if(a.exit==='unsure')add(2,'exitAsk');
    }
    if(a.type==='hosp'){if(a.owner==='mixed')add(2,'hospMixed')}else if(!ph&&a.owner!=='qatari')add(1,'owner');
    if(ph){if(a.pharmacist!=='yes')add(2,'pharmacist')}
    else{if(a.director==='gp')add(2,'gp'); if(a.director==='other')add(2,'other'); if(a.director==='none')add(2,'none')}
    if(!ph&&!look){if(a.space==='clinic')add(1,'oldClinic'); if(a.space==='villa')add(1,'villa')}
    if(a.type==='dental'||a.type==='lab'||a.type==='hosp')add(1,'xray');
    if(!ph)add(1,'drawings');
    return f.sort(function(x,y){return y[0]-x[0]});
  }
  function verdict(f){
    if(f[0]&&f[0][1]==='pharmOwner')return 'owner';
    if(f[0]&&f[0][1]==='hospForeign')return 'hosp';
    if(a.stage==='look')return 'look';
    var top=f.length?f[0][0]:0;
    if(a.stage==='signed')return top>1?'signed':'clear';
    return top===3?'stop':top===2?'fix':'clear';
  }
  function message(l,f){
    var M=MSG[l], has={}; f.forEach(function(x){has[x[1]]=1});
    var ph=a.type==='pharm', look=a.stage==='look', q=[];
    if(ph){if(look||has.doorAsk)q.push(M.door)}
    else{
      if(look||has.useSaid||has.useAsk||has.useNo)q.push(M.use);
      if(look||has.deedAsk||has.deedNo)q.push(M.deed);
      if(look||a.space==='clinic')q.push(M.old);
    }
    q.push(M.change);
    if(look||a.exit!=='yes')q.push(M.exit.replace('{t}',M.types[a.type]));
    return (a.stage==='signed'?M.signed:M.open).replace('{t}',M.types[a.type])+'\n\n'+q.map(function(x,i){return (i+1)+'. '+x}).join('\n')+'\n\n'+M.close;
  }
  function draw(focus){
    var s=steps(); if(at>=s.length){finish();return}
    var k=s[at], Q=T.q[k], pct=Math.round(at/s.length*100);
    out.hidden=true; form.hidden=false;
    form.innerHTML='<div class="small" style="margin:0">'+T.step+' '+(at+1)+'</div><div class="prog"><i style="width:'+Math.max(4,pct)+'%"></i></div>'+
      '<div class="q hd" role="heading" aria-level="2" tabindex="-1">'+Q.t+'</div>'+(Q.h?'<p class="hint">'+Q.h+'</p>':'')+
      '<div class="opts'+(Q.o.length>4?' many':'')+'">'+Q.o.map(function(o){return '<button type="button" data-v="'+o[0]+'" aria-pressed="'+(a[k]===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'+
      (at?'<button type="button" class="txt" data-back="1">'+T.back+'</button>':'');
    if(focus){form.querySelector('.q').focus({preventScroll:true}); if(form.getBoundingClientRect().top<0)form.scrollIntoView({block:'start'})}
  }
  function label(k){var r='';T.q[k].o.forEach(function(o){if(o[0]===a[k])r=o[1]});return r}
  function finish(){
    var f=rules(), v=verdict(f), V=T.v[v], own=v==='owner'||v==='hosp';
    var bad=f.filter(function(x){return x[0]===3}).length, fix=f.filter(function(x){return x[0]===2}).length;
    var text=T.wa.hi+' '+T.wa[v]+'\n'+steps().map(function(k){return T.short[k]+': '+label(k)}).join('\n')+(own?'':'\n'+T.wa.area+' ');
    form.hidden=true;
    out.innerHTML='<div class="hd st-'+V[0]+'" role="heading" aria-level="2">'+V[1]+'</div><p>'+V[2]+'</p>'+
      (f.length?'<ul class="find">'+f.map(function(x){var F=T.f[x[1]];return '<li><b class="tag st-'+(x[0]===3?'bad':x[0]===2?'ask':'go')+'">'+T.tag[x[0]]+'</b><h3>'+F[0]+'</h3><p>'+F[1]+'</p></li>'}).join('')+'</ul>':'')+
      '<div class="end"><h3>'+T.end[v][0]+'</h3><p>'+T.end[v][1]+'</p><a class="cta" data-c="'+v+'" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(text)+'">'+T.end[v][2]+'</a></div>'+
      (own?'':'<div class="card"><h3>'+(a.stage==='signed'?T.msg.tSigned:T.msg.t)+'</h3><p>'+T.msg.p+'</p><textarea id="mclc-m" readonly aria-label="'+T.msg.t+'"></textarea><div class="bar"><button type="button" class="copy" data-copy="1">'+T.msg.copy+'</button><button type="button" class="txt" data-lang="1"></button><span role="status" id="mclc-s"></span></div><p class="small">'+T.msg.law+'</p></div>'+
      '<div class="card"><h3>'+T.rent.t+'</h3><p>'+(a.type==='pharm'?T.rent.pp:T.rent.p)+'</p><label class="lab" for="mclc-n">'+T.rent.l+'</label><input type="number" id="mclc-n" min="0" max="10000000" inputmode="numeric"><p class="cost" id="mclc-c" aria-live="polite"></p></div>')+
      '<button type="button" class="txt" data-edit="1">'+T.edit+'</button> &nbsp; <button type="button" class="txt" data-new="1">'+T.again+'</button>'+
      '<p class="small">'+T.note+'</p>';
    out.hidden=false; if(!own){ml=LANG;fill(f)}
    out.focus({preventScroll:true}); out.scrollIntoView({block:'start'});
    track({event:'lease_result',lease_status:v,lease_type:a.type,lease_owner:a.owner,lease_stage:a.stage||'',lease_stops:bad,lease_fixes:fix,lease_lang:LANG});
  }
  function fill(f){var m=$('m');m.value=message(ml,f||rules());m.dir=ml==='ar'?'rtl':'ltr';m.lang=ml;out.querySelector('[data-lang]').textContent=ml==='ar'?T.msg.en:T.msg.ar;$('s').textContent=''}
  form.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b)return;
    if(b.hasAttribute('data-back')){at--;draw(true);return}
    var k=steps()[at]; a[k]=b.getAttribute('data-v'); at++;
    var s=steps(); Object.keys(a).forEach(function(x){if(s.indexOf(x)<0)delete a[x]});
    draw(true);
  });
  out.addEventListener('click',function(e){
    var c=e.target.closest('[data-c]'); if(c){track({event:'lease_contact',lease_button:c.getAttribute('data-c'),lease_lang:LANG});return}
    var b=e.target.closest('button'); if(!b)return;
    if(b.hasAttribute('data-lang')){ml=ml==='ar'?'en':'ar';fill();return}
    if(b.hasAttribute('data-edit')){at=steps().length-1;draw(true);return}
    if(b.hasAttribute('data-new')){a={};at=0;draw(true);return}
    if(b.hasAttribute('data-copy')){
      var m=$('m'), ok=function(){$('s').textContent=T.msg.done}, no=function(){m.focus();m.select();var y=false;try{y=document.execCommand('copy')}catch(x){} $('s').textContent=y?T.msg.done:T.msg.fail};
      if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(m.value).then(ok,no);else no();
    }
  });
  out.addEventListener('input',function(e){
    if(e.target.id!=='mclc-n')return; var n=Number(e.target.value);
    $('c').textContent=n>0&&n<=10000000?(a.type==='pharm'?T.rent.rp:T.rent.r).replace('{a}',(n*3).toLocaleString('en-US')).replace('{b}',(n*6).toLocaleString('en-US')):'';
  });
  draw(false);
})();
