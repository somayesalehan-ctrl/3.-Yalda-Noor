const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fa=n=>Number(n).toLocaleString('fa-IR');
const questions=[
{q:"شب یلدا در تقویم ایرانی در کدام شب برگزار می‌شود؟",a:["شب ۲۹ به ۳۰ آبان","شب ۳۰ آذر به ۱ دی","شب ۱۵ به ۱۶ دی","شب ۱ به ۲ بهمن"],c:1,why:"یلدا در واپسین شب پاییز، از ۳۰ آذر تا بامداد اول دی برگزار می‌شود."},
{q:"از نظر نجومی، شب یلدا با کدام پدیده پیوند دارد؟",a:["اعتدال بهاری","انقلاب تابستانی","انقلاب زمستانی","ماه‌گرفتگی"],c:2,why:"یلدا در حوالی انقلاب زمستانی نیم‌کره شمالی است؛ زمانِ کوتاه‌ترین روز و بلندترین شب سال."},
{q:"پس از شب یلدا در نیم‌کره شمالی، طول روزها چه تغییری می‌کند؟",a:["به‌تدریج بیشتر می‌شود","به‌تدریج کمتر می‌شود","همیشه ثابت می‌ماند","ناگهان دو برابر می‌شود"],c:0,why:"پس از انقلاب زمستانی، روزها به‌تدریج بلندتر می‌شوند."},
{q:"«شب چله» بیشتر به چه مفهومی اشاره دارد؟",a:["چهل روز نخست زمستان","چهل روز پایانی تابستان","یک ماه پاییز","چهارشنبه آخر سال"],c:0,why:"در تقسیم‌بندی سنتی زمستان، چله بزرگ به دوره چهل‌روزه آغاز زمستان گفته می‌شود."},
{q:"واژهٔ «یلدا» معمولاً از کدام زبان دانسته می‌شود؟",a:["لاتین","سریانی","چینی","یونانی"],c:1,why:"یلدا واژه‌ای برگرفته از سریانی و به معنای زایش یا تولد دانسته می‌شود."},
{q:"کدام شاعر ایرانی با فال‌گرفتن و خواندن دیوانش در شب یلدا پیوند پررنگی دارد؟",a:["فردوسی","حافظ","ناصرخسرو","خیام"],c:1,why:"خواندن دیوان حافظ و گرفتن فال از رسم‌های رایج در بسیاری از خانواده‌هاست."},
{q:"انار در سفرهٔ یلدا معمولاً نماد چیست؟",a:["سرما و سکوت","دانه‌های فراوان و برکت","پایان بهار","سفر دریایی"],c:1,why:"دانه‌های بسیار انار در برداشت نمادین با فراوانی، برکت و شادی پیوند داده می‌شوند."},
{q:"چرا هندوانه در برخی سفره‌های یلدا جای دارد؟",a:["فقط به دلیل رنگ آبی آن","به عنوان نمادی از گرما و تابستان در دل زمستان","چون میوه‌ای مخصوص بهار است","برای پیش‌بینی باران"],c:1,why:"در باورهای عامیانه، خوردن میوه‌های تابستانی در این شب با یاد گرما و تندرستی پیوند یافته است؛ رسم‌ها منطقه‌ای‌اند."},
{q:"کدام کار از رسم‌های شناخته‌شده شب یلداست؟",a:["خانه‌تکانی نوروزی","قصه‌گویی و دورهم‌نشینی","آب‌پاشان تابستانی","چهارشنبه‌سوری"],c:1,why:"دورهم‌نشینی، قصه‌گویی و شعرخوانی از رسم‌های شناخته‌شده یلدا هستند."},
{q:"شب یلدا در سال ۲۰۲۲ میلادی در چه چارچوبی به ثبت جهانی رسید؟",a:["میراث ناملموس بشری یونسکو","فهرست میراث طبیعی جهان","فهرست آثار معماری مدرن","ثبت اختراع جهانی"],c:0,why:"شب یلدا/چله در سال ۲۰۲۲ در فهرست میراث فرهنگی ناملموس بشری یونسکو ثبت شد؛ پرونده مشترک ایران و افغانستان."}
];
const library=[
["🌞","انقلاب زمستانی","iran","دانش نجومی","انقلاب زمستانی زمانی است که خورشید در مسیر ظاهری سالانه‌اش به جنوبی‌ترین جایگاه می‌رسد. در نیم‌کره شمالی، این زمان با کوتاه‌ترین روز و بلندترین شب سال همراه است؛ یلدا در حوالی همین رویداد قرار دارد."],
["🌙","معنای واژهٔ یلدا","iran","ریشه‌شناسی","واژهٔ یلدا از زبان سریانی آمده و معنای زایش یا تولد برای آن ذکر می‌شود. این نام در فرهنگ فارسی برای شب آغاز زمستان و جشن شب چله رواج یافته است."],
["🔥","چلهٔ بزرگ و کوچک","iran","گاه‌شماری سنتی","در تقسیم‌بندی عامیانه زمستان، چلهٔ بزرگ معمولاً چهل روز نخست و چلهٔ کوچک بیست روز پس از آن دانسته می‌شود. جزئیات این تقسیم‌بندی در مناطق مختلف تفاوت دارد."],
["🍉","هندوانه و خوراکی‌ها","iran","نمادهای یلدا","هندوانه، انار، آجیل، خشکبار و میوه‌های فصل در سفره‌های یلدا دیده می‌شوند. انتخاب خوراکی‌ها از منطقه‌ای به منطقه دیگر فرق می‌کند و معنای نمادین آن‌ها بیشتر در باورها و روایت‌های مردمی شکل گرفته است."],
["❤️","انار و رنگ سرخ","iran","نمادها","انار با دانه‌های فراوان و رنگ سرخش، در روایت‌های امروزی یلدا نمادی از برکت، شادی و زندگی است. در کنار آن، رنگ سرخ در تزیین سفره و پوشش‌ها نیز دیده می‌شود."],
["📖","حافظ‌خوانی و شعر","iran","ادبیات","خواندن غزل‌های حافظ و گرفتن فال از دیوان او از رسم‌های محبوب بسیاری از خانواده‌هاست. شاهنامه‌خوانی، شعرخوانی و بازگفتن داستان‌های خانوادگی نیز در برخی جمع‌ها رواج دارد."],
["🧣","کرسی و دورهمی","iran","زندگی ایرانی","در گذشته کرسی در بسیاری از خانه‌ها مرکز گردهمایی زمستانی بود. اعضای خانواده دور آن می‌نشستند، خوراکی می‌خوردند و قصه می‌شنیدند. امروزه شکل خانه‌ها تغییر کرده، اما ایدهٔ کنار هم بودن همچنان زنده است."],
["🗺️","رسم‌های محلی ایران","iran","تنوع فرهنگی","یلدا در شهرها و روستاهای ایران یکسان برگزار نمی‌شود. نوع خوراکی‌ها، ترانه‌ها، قصه‌ها و آیین‌های محلی با آب‌وهوا، محصولات منطقه و سنت‌های خانوادگی پیوند دارد."],
["🌍","یلدا در جهان امروز","world","میراث فرهنگی","جشن‌ها و دورهمی‌های مرتبط با شب چله در میان جوامع فارسی‌زبان و برخی کشورهای منطقه شناخته شده‌اند. این آیین در سال ۲۰۲۲ در فهرست میراث فرهنگی ناملموس بشری یونسکو ثبت شد."],
["🕯️","روشنایی در بلندترین شب","world","باور و روایت","در روایت‌های فرهنگی، گذر از بلندترین شب و رو به فزونی رفتن روشنایی روز، معنایی امیدبخش پیدا کرده است. باید میان واقعیت نجومی انقلاب زمستانی و تعبیرهای نمادین و اسطوره‌ای تفاوت گذاشت."]
];
let state=JSON.parse(localStorage.getItem("yaldaNoorState")||'{"name":"","avatar":"boy-navy","xp":0,"badges":0,"games":0,"completed":false,"passed":false,"finalScore":0,"finalPercent":0,"comments":[],"loggedIn":false}');
state.avatar=state.avatar||"boy-navy";
function save(){localStorage.setItem("yaldaNoorState",JSON.stringify(state));renderStats()}
function renderStats(){ const avatarPath="assets/avatars/"+(state.avatar||"boy-navy")+".webp"; const railAvatar=document.querySelector(".profile-rail .avatar"); if(railAvatar)railAvatar.innerHTML=`<img src="${avatarPath}" alt="تصویر پروفایل">`; const profileAvatar=document.querySelector("#profileAvatar"); if(profileAvatar)profileAvatar.innerHTML=`<img src="${avatarPath}" alt="تصویر پروفایل">`; $("#userName").textContent=state.name||"کاربر مهمان";$("#profileName").textContent=state.name||"پروفایل من";$("#points").textContent=fa(state.xp);$("#badges").textContent=fa(state.badges);$("#rank").textContent=state.xp?fa(3):"—";$("#level").textContent=fa(Math.floor(state.xp/250)+1);$("#xpFill").style.width=(state.xp%1000)/10+"%";$("#xpText").textContent=fa(state.xp%1000)+" / ۱۰۰۰ XP";$("#profileXp").textContent=fa(state.xp);$("#profileGames").textContent=fa(state.games);$("#profileCert").textContent=state.passed?"چالش یلدایی با موفقیت تکمیل شده است؛ گواهی افتخار آماده دریافت است.":"برای فعال شدن گواهینامه، چالش اصلی یلدا را کامل کن و حداقل ۷۰٪ بگیر.";if(state.passed){$("#certIcon").textContent="🏅";$("#certText").textContent="آفرین! مسابقه را با حدنصاب گذرانده‌ای. اکنون می‌توانی گواهینامه را چاپ کنی." ;$("#certificateBtn").disabled=false;$("#certificateBtn").classList.add("unlocked");$("#certificateBtn").textContent="دریافت گواهینامه"}}
function page(name){if(name!=="home"&&!state.loggedIn){$("#loginModal").classList.remove("hidden");return}$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));$$(".nav").forEach(n=>n.classList.toggle("active",n.dataset.page===name));window.scrollTo({top:0,behavior:"smooth"});if(name==="comments")renderComments();if(name==="leaderboard")renderRanks()}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>page(b.dataset.page)));
function clock(){let d=new Date();$("#clock").textContent=d.toLocaleTimeString("fa-IR");$("#today").textContent=d.toLocaleDateString("fa-IR",{weekday:"long",day:"numeric",month:"long"})}clock();setInterval(clock,1000);
// The whole homepage changes into a Yalda celebration on 21 December (local device time).
function updateYaldaHome(){const now=new Date();let target=new Date(now.getFullYear(),11,21,0,0,0);if(now>=target)target=new Date(now.getFullYear()+1,11,21,0,0,0);const active=now.getMonth()===11&&now.getDate()>=21;const before=$("#homeBeforeYalda"),after=$("#homeYaldaAfter");if(before&&after){before.classList.toggle("hidden",active);after.classList.toggle("hidden",!active);document.body.classList.toggle("yalda-night-mode",active)}const timer=$(".contest-panel .timer");if(timer&&!active){let ms=target-now,days=Math.floor(ms/86400000),hours=Math.floor(ms%86400000/3600000),mins=Math.floor(ms%3600000/60000),secs=Math.floor(ms%60000/1000);timer.textContent=`${fa(days)} روز · ${fa(hours)}:${fa(mins).padStart(2,"۰")}:${fa(secs).padStart(2,"۰")} تا یلدا`}else if(timer&&active){timer.textContent="جشن یلدا آغاز شد! ✨"}}
updateYaldaHome();setInterval(updateYaldaHome,1000);
document.addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b&&b.dataset.page){e.preventDefault();page(b.dataset.page)}});
function renderLibrary(filter="all",query=""){let arr=library.filter(x=>(filter==="all"||x[2]===filter)&&x.join(" ").includes(query));$("#libraryGrid").innerHTML=arr.map(x=>`<article class="history-card"><span class="period tag">${x[3]}</span><div class="symbol">${x[0]}</div><h3>${x[1]}</h3><p>${x[4]}</p><button class="read-more">مطالعه‌ی موضوع ←</button></article>`).join("")||"<p>موردی پیدا نشد.</p>";}
renderLibrary();$$(".filter").forEach(b=>b.onclick=()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderLibrary(b.dataset.filter,$("#librarySearch").value)});$("#librarySearch").oninput=()=>renderLibrary($(".filter.active").dataset.filter,$("#librarySearch").value);
let activeQuestions=[],answers=[],idx=0,mode="";
function startQuiz(kind){activeQuestions=kind==="competition"?questions:kind==="iran"?questions.slice(0,5):kind==="world"?questions.slice(5):questions.slice().reverse().slice(0,5);answers=Array(activeQuestions.length).fill(null);idx=0;mode=kind;let target=kind==="competition"?"#competitionArea":"#quickQuiz";$(target).classList.remove("hidden");drawQuestion(target);$(target).scrollIntoView({behavior:"smooth",block:"start"})}
function drawQuestion(target){let q=activeQuestions[idx];$(target).innerHTML=`<div class="quiz-top"><span>${mode==="competition"?"جام دانایی شب چله":"تمرین یلدایی"}</span><span>پرسش ${fa(idx+1)} از ${fa(activeQuestions.length)}</span></div><div class="quiz-question">${q.q}</div><div class="answers">${q.a.map((a,i)=>`<button class="answer ${answers[idx]===i?"selected":""}" data-answer="${i}">${fa(i+1)}. ${a}</button>`).join("")}</div><div class="quiz-controls"><button id="prevQ" ${idx===0?"disabled":""}>قبلی</button><button id="nextQ">${idx===activeQuestions.length-1?"ثبت پاسخ‌ها":"پرسش بعدی ←"}</button></div>`;$$(`${target} [data-answer]`).forEach(b=>b.onclick=()=>{answers[idx]=+b.dataset.answer;drawQuestion(target)});$("#prevQ").onclick=()=>{if(idx>0){idx--;drawQuestion(target)}};$("#nextQ").onclick=()=>{if(answers[idx]===null){alert("ابتدا یک گزینه را انتخاب کن.");return}if(idx<activeQuestions.length-1){idx++;drawQuestion(target)}else finishQuiz(target)}}
function finishQuiz(target){let score=answers.reduce((n,a,i)=>n+(a===activeQuestions[i].c?1:0),0),percent=Math.round(score/activeQuestions.length*100);let earned=score*10;state.xp+=earned;if(mode==="competition"){state.games++;state.completed=true;state.finalScore=score;state.finalPercent=percent;state.passed=percent>=70;if(state.passed)state.badges++;save();$("#competitionArea").classList.add("hidden");$("#competitionResult").classList.remove("hidden");$("#competitionResult").innerHTML=`<h3>${state.passed?"🏅 مسابقه را با موفقیت گذراندی!":"مسابقه تکمیل شد!"}</h3><p>پاسخ درست: ${fa(score)} از ${fa(activeQuestions.length)} | نتیجه: ${fa(percent)}٪</p><p>${state.passed?"گواهینامه اکنون فعال شده است.":"برای دریافت گواهینامه باید حداقل ۷۰٪ بگیری. می‌توانی دوباره تلاش کنی."}</p><button class="gold-btn" id="retry">تلاش دوباره</button>`;$("#retry").onclick=()=>startQuiz("competition");renderStats()}else{$(target).innerHTML=`<h3>نتیجه تمرین: ${fa(percent)}٪</h3><p>${fa(score)} پاسخ درست از ${fa(activeQuestions.length)} سؤال. ${fa(earned)} امتیاز XP گرفتی.</p><button class="gold-btn" id="again">تمرین دوباره</button>`;$("#again").onclick=()=>startQuiz(mode);save()}}
$("#startCompetition").onclick=()=>{ $("#competitionResult").classList.add("hidden");startQuiz("competition")};$$("[data-quiz]").forEach(b=>b.onclick=()=>startQuiz(b.dataset.quiz));
$("#certificateBtn").onclick=()=>{if(!state.passed)return;let w=window.open("","_blank");w.document.write(`<html lang="fa" dir="rtl"><meta charset="utf-8"><title>گواهینامه شب یلدا | HISTORIA</title><body style="font-family:tahoma;text-align:center;padding:60px;border:12px double #b58b35;margin:20px;color:#17243a"><h1>HISTORIA</h1><h2>گواهینامه افتخار</h2><p>این گواهی به پاس تکمیل موفقیت‌آمیز چالش فرهنگی شب یلدا اهدا می‌شود.</p><h2>${state.name}</h2><p>جام دانایی شب چله</p><h3>امتیاز: ${fa(state.finalScore)} از ۱۰</h3><p>تاریخ: ${new Date().toLocaleDateString("fa-IR")}</p><button onclick="print()">چاپ گواهینامه</button></body></html>`);w.document.close()};
function post(text){if(!text.trim())return;state.comments.unshift({name:state.name,text:text.trim(),date:new Date().toLocaleDateString("fa-IR")});save();renderComments()}
$("#postComment").onclick=()=>{post($("#commentInput").value);$("#commentInput").value=""};$("#homeSend").onclick=()=>{post($("#homeComment").value);$("#homeComment").value="";$("#commentPreview").textContent="دیدگاهت ثبت شد. برای دیدن همه نظرات وارد تالار گفت‌وگو شو."};
function renderComments(){$("#commentsList").innerHTML=state.comments.map(c=>`<article class="comment-card"><b>${esc(c.name)}</b><small>${c.date}</small><p>${esc(c.text)}</p></article>`).join("")||"<p>هنوز نظری ثبت نشده است. اولین دیدگاه را بنویس!</p>";}
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderRanks(){const rows=state.loggedIn&&state.name&&state.xp>0?[{name:state.name,xp:state.xp}]:[];$("#rankRows").innerHTML=rows.length?rows.map((r,i)=>`<div class="rank-row me"><span>${fa(i+1)}</span><b>${esc(r.name)}</b><span class="score">${fa(r.xp)}</span><span>✦</span></div>`).join(""):"<div class='rank-empty'>هنوز امتیازی ثبت نشده است.</div>"}
const avatarChoices=[['boy-navy','پسر سرمه‌ای'],['boy-scholar','پسر پژوهشگر'],['boy-teal','پسر فیروزه‌ای'],['girl-hijab','دختر با روسری'],['girl-burgundy','دختر زرشکی'],['girl-teal','دختر فیروزه‌ای']];
const avatarPicker=document.querySelector('#avatarPicker');
if(avatarPicker){avatarPicker.innerHTML=avatarChoices.map(([id,label])=>`<button type="button" class="avatar-option ${state.avatar===id?'selected':''}" data-avatar="${id}" title="${label}"><img src="assets/avatars/${id}.webp" alt="${label}"></button>`).join('');avatarPicker.querySelectorAll('[data-avatar]').forEach(b=>b.onclick=()=>{state.avatar=b.dataset.avatar;avatarPicker.querySelectorAll('.avatar-option').forEach(x=>x.classList.toggle('selected',x===b));renderStats()})}
$("#saveName").onclick=()=>{let n=$("#nameInput").value.trim();if(n)state.name=n;save();alert("پروفایل ذخیره شد.")};$("#themeBtn").onclick=()=>document.body.classList.toggle("light");
$("#timeline").innerHTML=[["روزگار باستان","نگاه به گردش فصل‌ها","جوامع کشاورزی و دامدار، تغییر طول روز و شب و آمدن زمستان را در زندگی روزمره دنبال می‌کردند؛ زمینه‌ای طبیعی برای شکل‌گیری آیین‌های فصلی."],["حوالی انقلاب زمستانی","بلندترین شب سال","در نیم‌کره شمالی، این شب با کوتاه‌ترین روز و بلندترین شب سال هم‌زمان است و پس از آن روزها آرام‌آرام بلندتر می‌شوند."],["سنت‌های کهن ایرانی","جشن و گردهمایی زمستانی","پیشینهٔ دقیق و شکل نخستین جشن در منابع به‌طور کامل روشن نیست؛ اما پیوند آن با فصل، روشنایی و گردهمایی در فرهنگ ایرانی دیرپا است."],["دوره‌های تاریخی","رواج نام یلدا","واژهٔ سریانیِ یلدا به معنای زایش یا تولد دانسته می‌شود و در فارسی برای این شب به کار رفته است؛ تعیین زمان دقیق رواج آن آسان نیست."],["در گاه‌شماری سنتی","آغاز چلهٔ بزرگ","شب یلدا در آستانهٔ اول دی قرار می‌گیرد و با آغاز چلهٔ بزرگ زمستان در تقسیم‌بندی عامیانه پیوند دارد."],["سده‌های میانه تا دوره‌های بعد","حافظ‌خوانی و روایت‌ها","شعرخوانی، قصه‌گویی و گردهمایی خانوادگی در شکل‌های گوناگون به بخشی از تجربهٔ فرهنگی شب چله تبدیل شده‌اند."],["دورهٔ معاصر","رسم‌های متنوع خانوادگی","سفره‌های انار، هندوانه، آجیل و خشکبار در کنار آیین‌های محلی و خاطره‌های خانوادگی رواج دارند؛ جزئیات از منطقه‌ای به منطقه دیگر متفاوت است."],["۲۰۰۸ میلادی","ثبت ملی در ایران","آیین شب یلدا در فهرست میراث فرهنگی ناملموس ایران ثبت شد."],["۲۰۲۲ میلادی","ثبت در فهرست یونسکو","شب یلدا/چله به‌صورت پرونده‌ای مشترک از سوی ایران و افغانستان در فهرست میراث فرهنگی ناملموس بشری یونسکو ثبت شد."],["امروز","میراثی زنده و در حال تغییر","خانواده‌ها و جوامع با شیوه‌های تازه، از دورهمی حضوری تا ارتباط آنلاین، این آیین را زنده نگه می‌دارند."]].map(x=>`<article class="time-item"><b>${x[0]}</b><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join("");
renderStats();renderRanks();if(document.querySelector("#nameInput"))document.querySelector("#nameInput").value=state.name;
// Yalda letters: client-side sharing. The encoded link is convenient, not encrypted.
const envelopeDesigns=[
 ['انار سرخ','garnet','🍎'],['شب پرستاره','stars','✦'],['ترمهٔ ایرانی','termeh','❋'],['زمستان برفی','snow','❄'],['ماه و ستاره','moon','☾'],['مخمل یاقوتی','ruby','♥'],['سبد یلدا','basket','🍉'],['کاغذ کهنه','parchment','✉'],['طلایی کلاسیک','classic','♛'],['آبی فیروزه‌ای','turquoise','✧']
];let chosenEnvelope='garnet';
const themesEl=document.querySelector('#envelopeThemes');
if(themesEl){themesEl.innerHTML=envelopeDesigns.map((t,i)=>`<button type="button" class="theme-choice ${i===0?'selected':''} theme-${t[1]}" data-theme="${t[1]}"><b>${t[2]}</b><span>${t[0]}</span></button>`).join('');themesEl.querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{chosenEnvelope=b.dataset.theme;themesEl.querySelectorAll('.theme-choice').forEach(x=>x.classList.toggle('selected',x===b));updateLetterPreview()})}
const letterFields=['letterSender','letterReceiver','letterTitle','letterBody'];
function getLetter(){return {sender:$('#letterSender').value.trim(),receiver:$('#letterReceiver').value.trim(),title:$('#letterTitle').value.trim(),body:$('#letterBody').value.trim(),theme:chosenEnvelope,created:Date.now()}}
function updateLetterPreview(){const d=getLetter(),card=$('#letterPreviewCard');if(!card)return;card.className='letter-preview theme-'+d.theme;card.innerHTML=`<div class="env-stamp">${(envelopeDesigns.find(t=>t[1]===d.theme)||[])[2]||'✦'}</div><small>یک نامهٔ یلدایی برای</small><h2>${esc(d.receiver||'دوست عزیزم')}</h2><div class="preview-rule"></div><h3>${esc(d.title||'یک آرزوی گرم برای تو')}</h3><p>${esc(d.body||'متن نامه‌ات اینجا نمایش داده می‌شود...').replace(/\n/g,'<br>')}</p><b>با مهر،</b><span>${esc(d.sender||'فرستنده')}</span>`;const count=$('#letterBody').value.length;$('#letterCount').textContent=fa(count)+' / ۱۸۰۰'}
letterFields.forEach(id=>{const el=$('#'+id);if(el)el.addEventListener('input',updateLetterPreview)});
$('#letterPreview')?.addEventListener('click',()=>{updateLetterPreview();$('#letterPreviewCard').scrollIntoView({behavior:'smooth',block:'center'})});
$('#downloadLetter')?.addEventListener('click',()=>{const d=getLetter();if(!d.body){alert('اول متن نامه‌ات را بنویس.');return}const content=`نامهٔ یلدایی\n\nبرای: ${d.receiver}\nعنوان: ${d.title}\n\n${d.body}\n\nبا مهر، ${d.sender}\n`;const blob=new Blob(['\ufeff',content],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='نامه-یلدایی.txt';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url)});
function yaldaUnlockDate(){const now=new Date(),y=now.getFullYear();let d=new Date(y,11,21,0,0,0);if(now>=d)d=new Date(y+1,11,21,0,0,0);return d}
function showIncomingLetter(data){const box=$('#incomingLetter');if(!box)return;$('#page-letters').classList.add('active');$$('.page').forEach(p=>{if(p.id!=='page-letters')p.classList.remove('active')});$$('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page==='letters'));const unlock=yaldaUnlockDate(),locked=new Date()<unlock;box.classList.remove('hidden');box.innerHTML=locked?`<div class="locked-envelope theme-${esc(data.theme||'garnet')}"><div class="env-stamp">🔒</div><span class="eyebrow">A SEALED YALDA LETTER</span><h2>یک نامه برای ${esc(data.receiver||'تو')} رسیده است</h2><p>فرستنده: ${esc(data.sender||'یک دوست')}</p><p>این نامه در شب یلدا باز می‌شود.</p><strong>زمان باز شدن: ${unlock.toLocaleDateString('fa-IR')}</strong></div>`:`<div class="opened-letter theme-${esc(data.theme||'garnet')}"><span class="eyebrow">A LETTER FOR YOU</span><h2>${esc(data.title||'نامهٔ یلدایی')}</h2><p class="letter-greeting">${esc(data.receiver||'دوست عزیزم')}،</p><div class="letter-message">${esc(data.body||'').replace(/\n/g,'<br>')}</div><p>با مهر، ${esc(data.sender||'دوستت')}</p></div>`}
$('#makeLetterLink')?.addEventListener('click',()=>{alert('برای ساخت لینک واقعی و خصوصی نامه‌ها، اتصال پایگاه دادهٔ آنلاین لازم است. متن نامه دیگر داخل لینک قرار نمی‌گیرد. پس از تنظیم Firebase این قابلیت فعال می‌شود.');});
function readSharedLetter(){if(location.hash.startsWith('#letter=')){history.replaceState(null,'',location.pathname+location.search);alert('پیوندهای قدیمی نامه دیگر پشتیبانی نمی‌شوند. لینک‌های جدید پس از اتصال پایگاه داده ساخته خواهند شد.')}}
readSharedLetter();

const loginModal = $('#loginModal');
const loginButton = $('#loginOpen');

function updateLoginButton() {
  if (!loginButton) return;

  if (state.loggedIn) {
    loginButton.textContent = '♙ حساب کاربری';
    loginButton.title = 'حساب کاربری و خروج';
  } else {
    loginButton.textContent = '♙ ورود';
    loginButton.title = 'ورود به سایت';
  }
}

function openLogin() {
  if (state.loggedIn) {
    const logout = confirm(
      'حساب کاربری تو فعال است.\nمی‌خواهی از حساب خارج شوی؟'
    );

    if (logout) {
      state.loggedIn = false;
      save();
      updateLoginButton();
      alert('از حساب کاربری خارج شدی.');
    }

    return;
  }

  loginModal.classList.remove('hidden');
}

loginButton?.addEventListener('click', openLogin);

$('#loginClose')?.addEventListener('click', () => {
  loginModal.classList.add('hidden');
});

loginModal?.addEventListener('click', e => {
  if (e.target === loginModal) {
    loginModal.classList.add('hidden');
  }
});

$('#loginSave')?.addEventListener('click', () => {
  const name = $('#loginName').value.trim();
  const phone = $('#loginPhone').value.trim();

  if (!name) {
    alert('لطفاً نام نمایشی خودت را وارد کن.');
    return;
  }

const phoneDigits = phone
  .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
  .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/\D/g, '');

if (phoneDigits.length < 10) {
  alert('لطفاً شماره تلفن معتبر وارد کن.');
  return;
}

  state.name = name;
  state.phone = phone;
  state.loggedIn = true;

  save();

  if ($('#nameInput')) {
    $('#nameInput').value = name;
  }

  loginModal.classList.add('hidden');
  updateLoginButton();

  alert('ورود با موفقیت انجام شد! خوش آمدی ✨');
});

// بررسی ورود قبلی هنگام باز شدن سایت
if (state.loggedIn) {
  loginModal?.classList.add('hidden');
}

updateLoginButton();
// دانلود نامه با حفظ طراحی به صورت PNG
$('#downloadLetter')?.addEventListener('click', async () => {

  const d = getLetter();
  const card = $('#letterPreviewCard');

  if (!d.body) {
    alert('اول متن نامه‌ات را بنویس.');
    return;
  }

  if (!window.html2canvas) {
    alert('کتابخانه دانلود تصویر بارگذاری نشده است. اینترنت را بررسی کن.');
    return;
  }

  const button = $('#downloadLetter');
  const oldText = button.textContent;

  try {
    button.disabled = true;
    button.textContent = 'در حال آماده‌سازی نامه...';

    updateLetterPreview();

    await document.fonts.ready;

    const canvas = await html2canvas(card, {
      scale: 3,
      useCORS: true,
      backgroundColor: null,
      logging: false,
      width: card.scrollWidth,
      height: card.scrollHeight
    });

    const link = document.createElement('a');

    link.download = 'YALDA-NOOR-Letter.png';
    link.href = canvas.toDataURL('image/png');

    document.body.appendChild(link);
    link.click();
    link.remove();

  } catch (error) {
    console.error(error);
    alert('دانلود نامه انجام نشد. دوباره امتحان کن.');
  } finally {
    button.disabled = false;
    button.textContent = oldText;
  }

});