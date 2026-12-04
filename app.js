/* Biomechanics Motion Lab - app engine. Data is stored locally on the device (localStorage). */
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function en(s){return '<span class="en">'+esc(s)+'</span>'}
/* ---------- local database ---------- */
var KEY='bml_db_v1';
var DB=(function(){var d;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 if(!d||!d.users){d={users:{u1:{name:'متعلم'}},cur:'u1',data:{u1:{lessons:{},results:[],analyses:[],cert:null,last:null}},explore:false}}return d})();
if(/explore=1/.test(location.search))DB.explore=true;
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function P(){var u=DB.cur;if(!DB.data[u])DB.data[u]={lessons:{},results:[],analyses:[],cert:null,last:null};return DB.data[u]}
/* ---------- utils ---------- */
function arNum(s){return parseFloat(String(s).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[٫,]/g,'.').replace(/[^0-9.\-eE]/g,''))}
function norm(s){return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function lesson(id){return LESSONS.filter(function(l){return l.id===id})[0]}
function unitLessons(u){return LESSONS.filter(function(l){return l.u===u})}
function isDone(id){return !!(P().lessons[id]&&P().lessons[id].done)}
function lessonIdx(id){return LESSONS.indexOf(lesson(id))}
function unlocked(id){return true} /* all lessons are open from the start (user request, Dec 4) */
function unitPct(u){var ls=unitLessons(u);return ls.length?Math.round(ls.filter(function(l){return isDone(l.id)}).length/ls.length*100):0}
function totalPct(){return Math.round(LESSONS.filter(function(l){return isDone(l.id)}).length/LESSONS.length*100)}
function bar(p){return '<div class="bar"><i style="width:'+p+'%"></i></div>'}
/* ---------- native bridge ---------- */
function shareText(t){if(window.Android&&Android.share){Android.share(t)}else if(navigator.share){navigator.share({text:t}).catch(function(){})}else{try{navigator.clipboard.writeText(t);alert('تم نسخ النص')}catch(e){prompt('انسخ النص',t)}}}
function printPage(){if(window.Android&&Android.print){Android.print()}else window.print()}
function fx(t){var tk=String(t).split(' '),out=[],g=[];function fl(){if(!g.length)return;var j=g.join(' '),m=j.match(/[.,،؛:!؟)]+$/),tail='';if(m&&!/\)$/.test(j)||(m&&/[.,،؛:!؟]$/.test(j))){tail=j.match(/[.,،؛:!؟]+$/)?j.match(/[.,،؛:!؟]+$/)[0]:'';j=j.slice(0,j.length-tail.length)}if(/=|[×÷]/.test(j)&&j.length>2)out.push('<bdi dir="ltr" class="en">'+j+'</bdi>'+tail);else out.push(g.join(' '));g=[]}
 tk.forEach(function(w){if(/[\u0600-\u06FF]/.test(w)){fl();out.push(w)}else g.push(w)});fl();return out.join(' ')}
/* ---------- routing ---------- */
var NAV=[['home','الرئيسية'],['path','المنهج'],['lab','معمل الحركة'],['formulas','القوانين'],['exercises','التمارين'],['quiz','الاختبارات'],['hub/foot','كرة القدم'],['hub/perf','تحليل الأداء'],['hub/inj','الإصابات والتأهيل'],['sources','المصادر'],['progress','تقدمي'],['tutor','المساعد'],['glossary','المصطلحات'],['settings','الإعدادات']];
function route(){var h=location.hash.replace(/^#\/?/,'')||'home';var p=h.split('/');var r=p[0];
 $('#nav').innerHTML=NAV.map(function(n){return '<a href="#/'+n[0]+'" class="'+(n[0].split('/')[0]===r&&(r!=='hub'||n[0]===h)?'on':'')+'">'+n[1]+'</a>'}).join('');
 var f=R[r]||R.home;$('#app').innerHTML=f(p.slice(1));window.scrollTo(0,0);if(R.after&&R.after[r])R.after[r](p.slice(1))}
window.addEventListener('hashchange',route);
var R={};R.after={};
R.after.exercises=function(a){if(a&&a[0])EXAnim.start('exanim',a[0])};
/* ---------- home ---------- */
R.home=function(){var last=P().last&&lesson(P().last);var next=LESSONS.filter(function(l){return !isDone(l.id)&&unlocked(l.id)})[0];var cont=next||last;
 var h='<div class="card"><h2>أهلًا '+esc(DB.users[DB.cur].name)+'</h2><p>منصة تعليمية وتطبيقية للميكانيكا الحيوية وتحليل الحركة الرياضية، من الصفر إلى المستوى المتقدم، مع تركيز على كرة القدم والوقاية من الإصابات.</p><p class="mut">إتمام المنهج: '+totalPct()+'%</p>'+bar(totalPct())+'</div>';
 if(cont)h+='<div class="card"><b>استكمال آخر درس</b><p>'+cont.id+' - '+cont.t+'</p><a class="b" href="#/lesson/'+cont.id+'">'+(isDone(cont.id)?'مراجعة الدرس':'ابدأ / تابع')+'</a></div>';
 else h+='<div class="card"><b>أحسنت! أكملت كل الدروس.</b> <a class="b" href="#/quiz/final">الاختبار الشامل</a></div>';
 h+='<div class="grid">'+[['path','📚 المسارات التعليمية','13 وحدة و'+LESSONS.length+' درسًا'],['lab','🎥 معمل تحليل الحركة','تحليل يدوي بالقياسات والفيديو'],['formulas','🧮 القوانين والحاسبات',FORMULAS.length+' قانونًا بحاسبة'],['exercises','🏋️ مكتبة التمارين',EXERCISES.length+' تمرينًا'],['quiz','📝 الاختبارات','لكل وحدة واختبار شامل'],['hub/foot','⚽ تطبيقات كرة القدم','دروس وتمارين مرتبطة'],['hub/perf','📈 تحليل الأداء','أدوات وقياسات'],['hub/inj','🩹 الإصابات والتأهيل','أنماط الحركة والوقاية'],['progress','🏅 سجل التقدم','نتائج ونقاط ضعف'],['sources','🔗 المصادر المجانية',SOURCES.length+' مصدرًا بروابط حقيقية'],['tutor','🤖 المساعد المحلي','يبحث في محتوى التطبيق'],['glossary','🔤 المصطلحات','إنجليزي / عربي / نطق']].map(function(t){return '<a class="tile" href="#/'+t[0]+'"><b>'+t[1]+'</b><span class="mut">'+t[2]+'</span></a>'}).join('')+'</div>';
 h+='<div class="warn">تنبيه: هذا التطبيق تعليمي ولا يقدم تشخيصًا طبيًا. لا يوجد في هذا الإصدار تحليل آلي للفيديو: القياس يدوي بالكامل.</div>';return h};
/* ---------- path & units ---------- */
R.path=function(){return '<h2>المسارات التعليمية</h2>'+UNITS.map(function(u){var ls=unitLessons(u.id);return '<a class="tile" style="margin:8px 0" href="#/unit/'+u.id+'"><b>الوحدة '+u.id+': '+u.t+'</b> '+en(u.en)+'<div class="mut">'+ls.length+' دروس - '+unitPct(u.id)+'%</div>'+bar(unitPct(u.id))+'</a>'}).join('')};
R.unit=function(a){var id=+a[0],u=UNITS[id-1];var h='<h2>الوحدة '+id+': '+u.t+'</h2><p>'+en(u.en)+'</p>';
 unitLessons(id).forEach(function(l){h+='<a class="tile" style="margin:8px 0" href="#/lesson/'+l.id+'"><b>'+(isDone(l.id)?'✅ ':'')+l.id+' - '+l.t+'</b><span class="mut">'+en(l.en)+'</span></a>'});
 h+='<a class="b" href="#/quiz/unit/'+id+'">اختبار الوحدة</a><p class="mut">كل الدروس مفتوحة من البداية: اقرأ أي درس في أي وقت، والاختبارات للتدريب وتثبيت الفهم.</p>';return h};
/* ---------- lesson ---------- */
var LS={};
R.lesson=function(a){var l=lesson(a[0]);if(!l)return 'الدرس غير موجود';
 P().last=l.id;save();
 var h='<div class="card"><span class="tag">الوحدة '+l.u+'</span> <span class="tag">درس '+l.id+'</span><h2>'+l.t+'</h2>'+en(l.en)+'<h3>🎯 أهداف التعلم</h3><ul>'+l.goals.map(function(g){return '<li>'+g+'</li>'}).join('')+'</ul></div>';
 h+='<div class="card"><h3>📖 الشرح التدريجي</h3>'+l.body.map(function(b){return '<h3>'+b[0]+'</h3><p>'+fx(b[1])+'</p>'}).join('')+figSVG(l.fig)+'<div id="simp"></div><button class="b alt" onclick="LS.simple(\''+l.id+'\')">لم أفهم؟ اشرح بطريقة أبسط</button></div>';
 h+='<div class="card"><h3>🔤 المصطلحات والنطق</h3><div class="sc"><table><tr><th>English</th><th>العربية</th><th>النطق</th></tr>'+l.terms.map(function(t){return '<tr><td>'+en(t[0])+'</td><td>'+t[1]+'</td><td>'+t[2]+'</td></tr>'}).join('')+'</table></div></div>';
 h+='<div class="card"><div class="box ok"><b>🏠 مثال من الحياة اليومية</b><br>'+fx(l.daily)+'</div><div class="box"><b>⚽ مثال من كرة القدم</b><br>'+fx(l.foot)+'</div><div class="box ok"><b>🛠 تطبيق عملي</b><br>'+fx(l.practice)+'</div></div>';
 h+='<div class="card"><h3>⚠️ أخطاء شائعة</h3><ul>'+l.mistakes.map(function(m){return '<li>'+m+'</li>'}).join('')+'</ul><h3>📌 ملخص الدرس</h3><ul>'+l.summary.map(function(m){return '<li>'+m+'</li>'}).join('')+'</ul><h3>❓ أسئلة للمراجعة (للتفكير)</h3><ol>'+l.review.map(function(m){return '<li>'+m+'</li>'}).join('')+'</ol></div>';
 var st=P().lessons[l.id];h+='<div class="card"><h3>✍️ الاختبار القصير</h3>'+(st&&st.done?'<p class="box ok">اجتزت هذا الاختبار بنسبة '+st.score+'%</p>':'')+'<div id="qbox"></div></div>';
 var i=lessonIdx(l.id),nx=LESSONS[i+1];h+='<p>'+(nx?'<a class="b" href="#/lesson/'+nx.id+'">الدرس التالي ›</a>':'')+(i>0?'<a class="b alt" href="#/lesson/'+LESSONS[i-1].id+'">‹ السابق</a>':'')+'</p>';return h};
LS.simple=function(id){var l=lesson(id);$('#simp').innerHTML='<div class="box ok"><b>شرح مبسط:</b> '+l.simple+'</div>'};
R.after.lesson=function(a){var l=lesson(a[0]);if(!l||!unlocked(l.id))return;Quiz.start('#qbox',l.quiz,function(sc,tot,wrong){var pct=Math.round(sc/tot*100);var s=P().lessons[l.id]||{};s.score=Math.max(s.score||0,pct);s.attempts=(s.attempts||0)+1;if(pct>=60)s.done=true;P().lessons[l.id]=s;P().results.push({k:'lesson',ref:l.id,u:l.u,pct:pct,ts:Date.now()});save();
 return pct>=60?'<div class="box ok">✅ اجتزت الاختبار. '+(LESSONS[lessonIdx(l.id)+1]?'<a href="#/lesson/'+LESSONS[lessonIdx(l.id)+1].id+'">الدرس التالي</a>':'')+'</div>':'<div class="warn">لم تصل إلى 60%. راجع الشرح المبسط ثم أعد المحاولة.</div>'})};
/* ---------- quiz engine ---------- */
var Quiz={st:null,
start:function(sel,items,done,opt){Quiz.st={sel:sel,items:shuffle(items),i:0,sc:0,wrong:[],done:done,ans:false};Quiz.draw()},
draw:function(){var s=Quiz.st,el=$(s.sel);if(!el)return;if(s.i>=s.items.length){var extra=s.done?s.done(s.sc,s.items.length,s.wrong):'';el.innerHTML='<h3>النتيجة: '+s.sc+' / '+s.items.length+' ('+Math.round(s.sc/s.items.length*100)+'%)</h3>'+(extra||'')+(s.wrong.length?'<h3>أخطأت في:</h3><ul>'+s.wrong.map(function(w){return '<li>'+w.q+'<br><span class="mut">'+(w.e||'')+'</span></li>'}).join('')+'</ul>':'')+'<button class="b" onclick="Quiz.restart()">إعادة</button>';return}
 var q=s.items[s.i];var h='<p class="mut">سؤال '+(s.i+1)+' من '+s.items.length+'</p><p><b>'+q.q+'</b></p>';
 if(q.t==='mc'){var order=q._o||(q._o=shuffle(q.o.map(function(_,i){return i})));h+=order.map(function(i){return '<button class="opt" data-i="'+i+'" onclick="Quiz.pick('+i+')">'+q.o[i]+'</button>'}).join('')}
 else if(q.t==='tf')h+='<button class="opt" data-i="1" onclick="Quiz.pick(true)">صح</button><button class="opt" data-i="0" onclick="Quiz.pick(false)">خطأ</button>';
 else h+='<input id="qin" '+(q.t==='calc'?'inputmode="decimal" style="direction:ltr"':'')+' placeholder="'+(q.t==='calc'?'الجواب'+(q.u?' ('+q.u+')':''):'اكتب الإجابة')+'"> <button class="b" onclick="Quiz.pick($(\'#qin\').value)">تحقق</button>';
 h+='<div id="fb"></div>';el.innerHTML=h},
pick:function(v){var s=Quiz.st;if(s.ans)return;var q=s.items[s.i],ok=false;
 if(q.t==='mc')ok=(v===q.a);else if(q.t==='tf')ok=(v===q.a);
 else if(q.t==='fill')ok=q.a.some(function(a){return norm(a)===norm(String(v).trim())});
 else{var n=arNum(v);if(isNaN(n)){$('#fb').innerHTML='<div class="warn">اكتب رقمًا صحيحًا.</div>';return}ok=Math.abs(n-q.a)<=Math.abs(q.a)*q.tol+1e-9}
 s.ans=true;if(ok)s.sc++;else s.wrong.push(q);
 if(q.t==='mc'){document.querySelectorAll('.opt').forEach(function(b){var i=+b.dataset.i;if(i===q.a)b.classList.add('right');else if(i===v)b.classList.add('wrong');b.disabled=true})}
 $('#fb').innerHTML='<div class="box '+(ok?'ok':'')+'">'+(ok?'✅ صحيح. ':'❌ غير صحيح. '+(q.t==='calc'?'الجواب: '+q.a+' '+(q.u||'')+'. ':q.t==='fill'?'الجواب: '+q.a[0]+'. ':q.t==='tf'?'الجواب: '+(q.a?'صح':'خطأ')+'. ':''))+(q.e||'')+'</div><button class="b" onclick="Quiz.next()">'+(s.i+1>=s.items.length?'عرض النتيجة':'التالي')+'</button>'},
next:function(){Quiz.st.i++;Quiz.st.ans=false;Quiz.draw()},
restart:function(){var s=Quiz.st;s.items.forEach(function(q){delete q._o});s.items=shuffle(s.items);s.i=0;s.sc=0;s.wrong=[];s.ans=false;Quiz.draw()}};
/* ---------- quizzes page ---------- */
R.quiz=function(a){
 if(a[0]==='unit'){var u=+a[1];return '<h2>اختبار الوحدة '+u+': '+UNITS[u-1].t+'</h2><div class="card"><div id="uq"></div></div>'}
 if(a[0]==='final'){return '<h2>الاختبار الشامل</h2><div class="card"><p class="mut">30 سؤالًا من كل الوحدات. النجاح من 70%.</p><div id="fq"></div></div>'}
 return '<h2>الاختبارات والتقييم</h2><p>أنواع الأسئلة: اختيار من متعدد، صح وخطأ، أكمل المصطلح، مسائل حسابية، ومواقف حركية.</p><div class="grid">'+UNITS.map(function(u){return '<a class="tile" href="#/quiz/unit/'+u.id+'"><b>اختبار الوحدة '+u.id+'</b><span class="mut">'+u.t+'</span></a>'}).join('')+'</div><a class="b" href="#/quiz/final">الاختبار الشامل</a>'};
function unitItems(u){var it=[];unitLessons(u).forEach(function(l){it=it.concat(l.quiz.map(function(q){return Object.assign({},q,{u:u})}))});(UNITQ[u]||[]).forEach(function(q){it.push(Object.assign({},q,{u:u}))});return it}
R.after.quiz=function(a){
 if(a[0]==='unit'){var u=+a[1];Quiz.start('#uq',unitItems(u),function(sc,t){var pct=Math.round(sc/t*100);P().results.push({k:'unit',ref:u,u:u,pct:pct,ts:Date.now()});save();return pct>=70?'<div class="box ok">اجتزت اختبار الوحدة.</div>':'<div class="warn">راجع دروس الوحدة وأعد المحاولة.</div>'})}
 if(a[0]==='final'){var all=[];UNITS.forEach(function(u){all=all.concat(shuffle(unitItems(u.id)).slice(0,3))});var rest=shuffle(UNITS.reduce(function(x,u){return x.concat(unitItems(u.id))},[]));
  var pick=all.slice(0,30);rest.forEach(function(q){if(pick.length<30&&!pick.some(function(p){return p.q===q.q}))pick.push(q)});
  Quiz.start('#fq',pick.slice(0,30),function(sc,t,wrong){var pct=Math.round(sc/t*100);var byU={};wrong.forEach(function(q){byU[q.u]=(byU[q.u]||0)+1});P().results.push({k:'final',ref:'final',pct:pct,weak:Object.keys(byU),ts:Date.now()});var comp=LESSONS.every(function(l){return isDone(l.id)});var m='';if(pct>=70&&comp){P().cert={name:DB.users[DB.cur].name,ts:Date.now(),pct:pct};m='<div class="box ok">🎓 استوفيت متطلبات المنهج. <a href="#/progress">اعرض الشهادة الداخلية</a></div>'}else if(pct>=70){m='<div class="box ok">نجحت في الاختبار. أكمل باقي الدروس للحصول على الشهادة الداخلية.</div>'}else m='<div class="warn">أقل من 70%. راجع الوحدات التي أخطأت فيها: '+Object.keys(byU).map(function(u){return '<a href="#/unit/'+u+'">وحدة '+u+'</a>'}).join('، ')+'</div>';save();return m})}};
/* ---------- formulas ---------- */
R.formulas=function(a){
 if(a[0]){var f=FORMULAS.filter(function(x){return x.id===a[0]})[0];if(!f)return 'غير موجود';
  var h='<a href="#/formulas">‹ كل القوانين</a><div class="card"><h2>'+f.n+'</h2>'+en(f.en)+'<h3>المعادلة</h3><p style="font-size:22px;direction:ltr;text-align:center;font-family:serif">'+esc(f.eq)+'</p><h3>معنى الرموز</h3><div class="sc"><table><tr><th>الرمز</th><th>المعنى</th><th>الوحدة</th></tr>'+f.sym.map(function(s){return '<tr><td class="en">'+esc(s[0])+'</td><td>'+s[1]+'</td><td>'+s[2]+'</td></tr>'}).join('')+'</table></div><h3>شرح مبسط</h3><p>'+f.exp+'</p><div class="box ok"><b>مثال محلول:</b> '+f.ex+'</div><div class="box"><b>تطبيق رياضي:</b> '+f.sp+'</div><div class="box ok"><b>تدريب:</b> '+f.pr+'</div></div>';
  h+='<div class="card"><h3>🧮 الحاسبة</h3>'+f.inp.map(function(x,i){return '<p><label>'+x[1]+' <input type="number" step="any" id="fi'+i+'"></label></p>'}).join('')+'<button class="b" onclick="FC.run(\''+f.id+'\')">احسب</button><div id="fo"></div><p class="mut">تتحقق الحاسبة من أن المدخلات أرقام صحيحة، وأن القيم التي يجب أن تكون موجبة (زمن، كتلة، مسافة، مساحة) أكبر من صفر. استخدم وحدات النظام الدولي كما هو مذكور.</p></div>';return h}
 return '<h2>مكتبة القوانين والمعادلات</h2><div class="grid">'+FORMULAS.map(function(f){return '<a class="tile" href="#/formulas/'+f.id+'"><b>'+f.n+'</b><span class="en mut">'+esc(f.eq)+'</span></a>'}).join('')+'</div>'};
var FC={run:function(id){var f=FORMULAS.filter(function(x){return x.id===id})[0],v={},err=[];
 f.inp.forEach(function(x,i){var raw=document.getElementById('fi'+i).value;var n=arNum(raw);if(raw===''||isNaN(n)||!isFinite(n)){err.push('أدخل رقمًا في: '+x[1]);return}if(x[2]===0&&n<=0)err.push(x[1]+' يجب أن يكون أكبر من صفر');v[x[0]]=n});
 if(!err.length&&f.chk){var c=f.chk(v);if(c)err.push(c)}
 if(err.length){$('#fo').innerHTML='<div class="warn">'+err.join('<br>')+'</div>';return}
 var r=f.f(v);if(!isFinite(r)){$('#fo').innerHTML='<div class="warn">النتيجة غير معرفة بهذه المدخلات.</div>';return}
 $('#fo').innerHTML='<div class="box ok"><b>'+f.out+' = '+(Math.abs(r)>=1e6||(Math.abs(r)<0.001&&r!==0)?r.toExponential(3):(Math.round(r*10000)/10000))+' '+f.u+'</b></div>'}};
/* ---------- exercises ---------- */
var CATS={balance:'الاتزان',motor:'التحكم الحركي',run:'الجري',accel:'التسارع',stop:'التوقف',cod:'تغيير الاتجاه',jump:'القفز والهبوط',joint:'حركة المفاصل',injury:'الوقاية من الإصابات'};
var exCat='all';
R.exercises=function(a){
 if(a[0]){var e=EXERCISES.filter(function(x){return x.id===a[0]})[0];
  var h='<a href="#/exercises">‹ المكتبة</a><div class="card"><h2>'+e.n+'</h2>'+en(e.en)+'<p><span class="tag">'+CATS[e.cat]+'</span><span class="tag">'+e.lvl+'</span></p><h3>الهدف الميكانيكي</h3><p>'+e.goal+'</p><h3>العضلات والمفاصل</h3><p>'+e.mus+'</p></div>';
  var vb=e.video?'<div class="vidbox"><b>فيديو توضيحي</b><p class="mut">'+esc(e.video.ch)+'<br>'+esc(e.video.t)+'</p><a class="b" target="_blank" rel="noopener" href="'+e.video.u+'">شاهد الفيديو ↗</a><p class="mut" style="font-size:12px">يفتح على يوتيوب ويحتاج إنترنت. تم التحقق منه أثناء البناء.</p></div>':'<div class="vidbox"><b>فيديو توضيحي</b><p class="mut">لا يوجد فيديو تحققت من أنه يعمل ويطابق التمرين، لذلك لا يوجد رابط.</p></div>';
  h+='<div class="card"><h3>حركة التمرين</h3><div class="animrow"><div class="animbox"><div id="exanim" class="exanim"></div><button class="b alt" onclick="EXAnim.toggle()">إيقاف / تشغيل الحركة</button></div>'+vb+'</div><p class="mut">الحركة مرسومة داخل التطبيق وتُحاكي تسلسل الخطوات، تعمل بدون إنترنت.</p></div>';
  h+='<div class="card"><h3>طريقة الأداء: خطوة بخطوة بالصور</h3>';
  h+=e.steps.map(function(s,i){return '<div class="step"><div class="snum">'+(i+1)+'</div>'+stepFig(e.id,i)+'<div class="stxt">'+s+'</div></div>'}).join('');
  h+='<p class="mut">كل رسم مرسوم داخل التطبيق لهذه الخطوة تحديدًا، ويعمل بدون إنترنت.</p></div>';
  h+='<div class="card"><h3>أخطاء شائعة</h3><ul>'+e.err.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ul><div class="box ok"><b>التصحيح:</b> '+e.fix+'</div><div class="warn"><b>احتياطات السلامة:</b> '+e.safe+' توقف عند أي ألم، واستشر مختصًا عند الإصابة.</div><div class="box"><b>التدرج:</b> '+e.prog+'</div></div>';
  return h}
 return '<h2>مكتبة التمارين التطبيقية</h2><p><select onchange="exCat=this.value;route()"><option value="all">كل الفئات</option>'+Object.keys(CATS).map(function(c){return '<option value="'+c+'"'+(exCat===c?' selected':'')+'>'+CATS[c]+'</option>'}).join('')+'</select></p><div class="grid">'+EXERCISES.filter(function(e){return exCat==='all'||e.cat===exCat}).map(function(e){return '<a class="tile" href="#/exercises/'+e.id+'"><b>'+e.n+'</b><span class="en mut">'+esc(e.en)+'</span><br><span class="tag">'+CATS[e.cat]+'</span><span class="tag">'+e.lvl+'</span><span class="tag">'+e.steps.length+' رسم خطوات</span>'+(e.video?'<span class="tag">فيديو</span>':'')+'</a>'}).join('')+'</div>'};
/* ---------- hubs ---------- */
var HUBS={foot:['⚽ التطبيقات العملية في كرة القدم','دروس وتمارين وقوانين مرتبطة مباشرة بالجري والتسديد والقفز والتوقف.',['foot']],perf:['📈 تحليل الأداء الرياضي','أدوات القياس والاختبارات وطرق تفسير النتائج.',['perf']],inj:['🩹 الحركة والإصابات والتأهيل','أنماط الحركة المرتبطة بالمخاطر ومبادئ الوقاية والتأهيل. تعليمي فقط ولا يغني عن المختص.',['inj','rehab']]};
R.hub=function(a){var H=HUBS[a[0]]||HUBS.foot,tags=H[2];var ls=LESSONS.filter(function(l){return (l.tags||[]).some(function(t){return tags.indexOf(t)>=0})});var ex=EXERCISES.filter(function(e){return e.tags.some(function(t){return tags.indexOf(t)>=0})});
 return '<h2>'+H[0]+'</h2><p>'+H[1]+'</p><h3>دروس</h3>'+ls.map(function(l){return '<a class="tile" style="margin:6px 0" href="#/lesson/'+l.id+'"><b>'+l.id+' - '+l.t+'</b></a>'}).join('')+'<h3>تمارين</h3><div class="grid">'+ex.map(function(e){return '<a class="tile" href="#/exercises/'+e.id+'"><b>'+e.n+'</b><span class="mut">'+CATS[e.cat]+'</span></a>'}).join('')+'</div><p><a class="b" href="#/lab">افتح معمل تحليل الحركة</a></p>'};
/* ---------- sources ---------- */
R.sources=function(){return '<h2>المصادر المجانية</h2><div class="warn">كل الروابط هنا ظهرت في نتائج بحث حقيقية، ومعظمها تم فتحه فعليًا وقت بناء التطبيق (كود الاستجابة 200). بعضها يمنع الفتح الآلي (403) وقد يعمل في المتصفح، وأشير لذلك. بعض الأوراق العلمية المجانية لها ملخص فقط. روابط الفيديو موجودة داخل صفحة كل تمرين، ولا يُعرض إلا فيديو تم التحقق أثناء البناء من أنه يعمل ويطابق التمرين. عند الفتح راجع اللغة والإتاحة.</div>'+SOURCES.map(function(s){return '<div class="card"><b>'+en(s.n)+'</b><br><span class="tag">'+s.type+'</span><span class="tag">اللغة: '+s.lang+'</span><span class="tag">المستوى: '+s.lvl+'</span><span class="tag">'+s.free+'</span><p class="mut">'+s.note+'</p><a class="b" target="_blank" rel="noopener" href="'+s.url+'">فتح المصدر ↗</a><div class="mut" style="direction:ltr;word-break:break-all">'+esc(s.url)+'</div></div>'}).join('')};
/* ---------- glossary ---------- */
R.glossary=function(){var all=[];LESSONS.forEach(function(l){l.terms.forEach(function(t){if(!all.some(function(x){return x[0]===t[0]}))all.push(t.concat(l.id))})});all.sort(function(a,b){return a[0].localeCompare(b[0])});
 return '<h2>المصطلحات ('+all.length+')</h2><p><input id="gq" placeholder="ابحث..." oninput="Gl.f()" style="width:100%"></p><div class="sc"><table id="gt"><tr><th>English</th><th>العربية</th><th>النطق</th><th>درس</th></tr>'+all.map(function(t){return '<tr><td>'+en(t[0])+'</td><td>'+t[1]+'</td><td>'+t[2]+'</td><td><a href="#/lesson/'+t[3]+'">'+t[3]+'</a></td></tr>'}).join('')+'</table></div>'};
var Gl={f:function(){var q=norm($('#gq').value);document.querySelectorAll('#gt tr').forEach(function(r,i){if(i)r.style.display=norm(r.textContent).indexOf(q)>=0?'':'none'})}};
/* ---------- tutor (local keyword search, not AI) ---------- */
R.tutor=function(){return '<h2>المساعد المحلي</h2><div class="warn">هذا بحث ذكي بالكلمات داخل محتوى التطبيق (دروس، قوانين، تمارين، مصطلحات). ليس نموذج ذكاء اصطناعي ولا يعمل بالإنترنت، وإذا لم يجد إجابة سيقول ذلك.</div><p><input id="tq" placeholder="اسأل: ما هو الدفع؟ كيف أحسب العزم؟" style="width:100%" onkeydown="if(event.key===\'Enter\')Tu.go()"></p><button class="b" onclick="Tu.go()">ابحث</button><div id="tr"></div>'};
var Tu={go:function(){var q=norm($('#tq').value);var ws=q.split(/[^\u0621-\u064Aa-z0-9]+/).filter(function(w){return w.length>1&&['ما','ماذا','هو','هي','كيف','في','من','على','الي','عن','لماذا','متي','اين'].indexOf(w)<0});if(!ws.length){$('#tr').innerHTML='اكتب سؤالك.';return}
 var res=[];function sc(text){var n=norm(text),s=0;ws.forEach(function(w){var w2=w.replace(/^(ال|وال|بال|لل)/,'');if(n.indexOf(w2)>=0)s+=2;if(n.indexOf(w)>=0)s+=1});return s}
 LESSONS.forEach(function(l){l.body.forEach(function(b){var s=sc(b[0])*2+sc(b[1]);if(s>0)res.push({s:s,t:'درس '+l.id+': '+b[0],x:b[1],h:'#/lesson/'+l.id})});l.terms.forEach(function(t){var s=sc(t[0]+' '+t[1])*3;if(s>0)res.push({s:s,t:'مصطلح: '+t[0]+' = '+t[1],x:'النطق: '+t[2],h:'#/lesson/'+l.id})})});
 FORMULAS.forEach(function(f){var s=sc(f.n+' '+f.en+' '+f.exp)*2;if(s>0)res.push({s:s,t:'قانون: '+f.n,x:f.eq+' - '+f.exp,h:'#/formulas/'+f.id})});
 EXERCISES.forEach(function(e){var s=sc(e.n+' '+e.en+' '+e.goal);if(s>0)res.push({s:s,t:'تمرين: '+e.n,x:e.goal,h:'#/exercises/'+e.id})});
 res.sort(function(a,b){return b.s-a.s});res=res.slice(0,5);
 $('#tr').innerHTML=res.length?res.map(function(r){return '<div class="card"><b>'+r.t+'</b><p>'+(r.x.length>260?r.x.slice(0,260)+'...':r.x)+'</p><a href="'+r.h+'">افتح ›</a></div>'}).join(''):'<div class="warn">لم أجد إجابة في محتوى التطبيق. جرب كلمات مختلفة أو راجع المصادر.</div>'}};
/* ---------- progress ---------- */
R.progress=function(){var p=P();var h='<h2>سجل التقدم</h2><div class="card"><b>إتمام المنهج: '+totalPct()+'%</b>'+bar(totalPct())+'<p class="mut">'+LESSONS.filter(function(l){return isDone(l.id)}).length+' من '+LESSONS.length+' درسًا</p></div>';
 h+='<div class="card"><h3>الوحدات</h3><div class="sc"><table><tr><th>الوحدة</th><th>الإكمال</th><th>آخر اختبار</th></tr>'+UNITS.map(function(u){var r=p.results.filter(function(x){return x.k==='unit'&&x.ref===u.id}).pop();return '<tr><td><a href="#/unit/'+u.id+'">'+u.id+'. '+u.t+'</a></td><td>'+unitPct(u.id)+'%</td><td>'+(r?r.pct+'%':'-')+'</td></tr>'}).join('')+'</table></div></div>';
 var weak=[];UNITS.forEach(function(u){var sc=unitLessons(u.id).map(function(l){return p.lessons[l.id]&&p.lessons[l.id].score}).filter(function(x){return x!=null});var r=p.results.filter(function(x){return x.k==='unit'&&x.ref===u.id}).pop();var m=sc.length?sc.reduce(function(a,b){return a+b},0)/sc.length:null;if((m!=null&&m<70)||(r&&r.pct<70))weak.push(u)});
 h+='<div class="card"><h3>نقاط الضعف</h3>'+(weak.length?'<ul>'+weak.map(function(u){return '<li><a href="#/unit/'+u.id+'">'+u.t+'</a></li>'}).join('')+'</ul>':'<p class="mut">لا توجد نقاط ضعف مسجلة حتى الآن.</p>')+'</div>';
 var fin=p.results.filter(function(x){return x.k==='final'}).pop();h+='<div class="card"><h3>الاختبار الشامل</h3><p>'+(fin?'آخر نتيجة: '+fin.pct+'%':'لم تجربه بعد')+' <a class="b" href="#/quiz/final">ابدأ</a></p></div>';
 h+='<div class="card"><h3>سجل التحليل العملي</h3>'+(p.analyses.length?p.analyses.map(function(a){return '<div>• '+esc(a.title)+' - '+new Date(a.ts).toLocaleDateString('ar-EG')+'</div>'}).join(''):'<p class="mut">لا يوجد. استخدم معمل الحركة وسجل تحليلًا.</p>')+'</div>';
 var goals=[];var nl=LESSONS.filter(function(l){return !isDone(l.id)}).slice(0,3);nl.forEach(function(l){goals.push('<a href="#/lesson/'+l.id+'">إتمام الدرس '+l.id+': '+l.t+'</a>')});if(!fin)goals.push('اجتياز الاختبار الشامل');h+='<div class="card"><h3>الأهداف القادمة</h3><ul>'+goals.map(function(g){return '<li>'+g+'</li>'}).join('')+'</ul></div>';
 if(p.cert){h+='<div class="card" style="text-align:center;border:3px double var(--pri)"><h2>🎓 شهادة إتمام داخلية</h2><p>تشهد منصة Biomechanics Motion Lab بأن</p><h2>'+esc(p.cert.name)+'</h2><p>أتم دروس المنهج كاملة واجتاز الاختبار الشامل بنسبة '+p.cert.pct+'% بتاريخ '+new Date(p.cert.ts).toLocaleDateString('ar-EG')+'</p><p class="mut">شهادة داخلية للتطبيق وليست شهادة أكاديمية معتمدة.</p></div>'}
 else h+='<div class="card"><h3>الشهادة الداخلية</h3><p class="mut">تُمنح بعد إكمال كل الدروس واجتياز الاختبار الشامل بنسبة 70%. وهي ليست شهادة أكاديمية معتمدة.</p></div>';
 h+='<p class="noprint"><button class="b" onclick="printPage()">طباعة / حفظ PDF</button><button class="b alt" onclick="shareText(Rep.text())">مشاركة التقرير نصًا</button></p>';return h};
var Rep={text:function(){var p=P();var t='تقرير تقدم - Biomechanics Motion Lab\nالمتعلم: '+DB.users[DB.cur].name+'\nإتمام المنهج: '+totalPct()+'%\n';UNITS.forEach(function(u){t+='وحدة '+u.id+' ('+u.t+'): '+unitPct(u.id)+'%\n'});return t}};
/* ---------- settings ---------- */
R.settings=function(){var us=Object.keys(DB.users);return '<h2>الإعدادات</h2><div class="card"><h3>المتعلمون (على هذا الجهاز)</h3><select id="us" onchange="St.sw(this.value)">'+us.map(function(u){return '<option value="'+u+'"'+(u===DB.cur?' selected':'')+'>'+esc(DB.users[u].name)+'</option>'}).join('')+'</select><p><input id="nn" placeholder="اسم متعلم جديد"><button class="b" onclick="St.add()">إضافة</button><button class="b alt" onclick="St.ren()">تغيير اسمي الحالي</button></p></div><div class="card"><b>فتح الدروس</b><p class="mut">كل الدروس والوحدات مفتوحة من البداية بدون قفل. الاختبارات اختيارية للتدريب.</p></div><div class="card"><h3>نسخ احتياطي</h3><p class="mut">البيانات محفوظة محليًا على هذا الجهاز فقط. لا توجد قاعدة بيانات سحابية. احتفظ بنسخة احتياطية.</p><button class="b" onclick="shareText(JSON.stringify(DB))">مشاركة / نسخ النسخة الاحتياطية</button><textarea id="imp" placeholder="الصق نسخة احتياطية هنا للاستعادة"></textarea><button class="b alt" onclick="St.imp()">استعادة</button></div><div class="card"><h3>ما يتطلب خدمة خارجية</h3><p>لا توجد ميزة تحتاج مفتاح API. فتح المصادر يحتاج اتصالًا بالإنترنت. باقي التطبيق يعمل بدون اتصال.</p></div>'};
var St={sw:function(u){DB.cur=u;save();route()},add:function(){var n=$('#nn').value.trim();if(!n)return;var id='u'+Date.now();DB.users[id]={name:n};DB.cur=id;save();route()},ren:function(){var n=prompt('الاسم الجديد',DB.users[DB.cur].name);if(n){DB.users[DB.cur].name=n;save();route()}},imp:function(){try{var d=JSON.parse($('#imp').value);if(!d.users||!d.data)throw 0;DB=d;save();location.reload()}catch(e){alert('النسخة غير صالحة')}}};
/* ---------- theme & init ---------- */
(function(){if(localStorage.getItem('bml_dark')==='1')document.body.classList.add('dark');$('#thm').onclick=function(){document.body.classList.toggle('dark');localStorage.setItem('bml_dark',document.body.classList.contains('dark')?'1':'0')};route()})();
