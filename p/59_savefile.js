/* ---------- save file export / import ---------- */
function saveText(){ save(); var o=JSON.parse(JSON.stringify(S)); o.game='fabrikant1800'; o.exportedAt=new Date().toISOString(); return JSON.stringify(o); }
function exportSave(){
  var txt=saveText(), name='fabrikant1800-day'+(S.day+1)+'.json';
  if(window.claude&&window.claude.use){
    window.claude.use('downloads').then(function(dn){
      if(!dn){ plainDl(txt,name); return; }
      dn.save({filename:name,data:txt}).then(function(){ say('Файл сохранения скачивается: '+name); },function(e){ if(!e||e.code!=='declined')say('Не удалось скачать файл. Нажмите «Скопировать код».'); });
    },function(){ plainDl(txt,name); });
    return;
  }
  plainDl(txt,name);
}
function plainDl(txt,name){
  try{ var b=new Blob([txt],{type:'application/json'}), a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800); say('Файл сохранения скачивается: '+name); }
  catch(e){ say('Не удалось скачать файл. Нажмите «Скопировать код».'); }
}
function copyCode(){
  var txt=saveText(), ta=document.getElementById('savecode');
  function fallback(){ if(ta){ ta.value=txt; ta.focus(); ta.select(); } say('Код не скопировался сам: он в поле ниже, скопируйте его вручную.'); }
  try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){ say('Код скопирован. Сохраните его в текстовый файл.'); },fallback); } else fallback(); }catch(e){ fallback(); }
}
function importText(txt){
  var o; try{ o=JSON.parse(String(txt).trim()); }catch(e){ say('Файл повреждён: это не сохранение игры.'); return false; }
  if(!o||o.v!==3||typeof o.money!=='number'||!o.pl||typeof o.pl!=='object'){ say('Это не файл сохранения «Фабрикант 1800» или он другой версии.'); return false; }
  S=migrate(o); P=S.pl; ensureGrid(); FCACHE=null; M=null; MODE='walk'; PENDING=false; LASTSUM=null; FADE=null; accT=0;
  save(); closeDlg(); renderTools(); renderLog(); say('Сохранение загружено: день '+(S.day+1)+'.');
  return true;
}
function importFile(file){
  if(!file)return; var r=new FileReader(); r.onload=function(){ importText(r.result); }; r.onerror=function(){ say('Файл повреждён: это не сохранение игры.'); }; r.readAsText(file);
}
function saveCard(){
  return '<section class="card savebox"><h3>Сохранение</h3><p class="dim">Скачайте файл сохранения на случай обновления или неудачи. Потом его можно загрузить обратно и продолжить с того же места.</p>'+
  '<div class="row"><button class="btn pri" data-act="export">Сохранить в файл</button><button class="btn" data-act="import">Загрузить из файла</button></div>'+
  '<div class="row"><button class="btn" data-act="copycode">Скопировать код</button><button class="btn" data-act="importcode">Загрузить из кода</button></div>'+
  '<textarea id="savecode" rows="2" placeholder="Вставьте код сохранения сюда"></textarea></section>';
}
