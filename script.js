function ahInit(){
const $=id=>document.getElementById(id);
const reciters=[
{name:"إسلام صبحي",server:"https://server14.mp3quran.net/islam/"},
{name:"خالد الجليل",server:"https://server10.mp3quran.net/jleel/"},
{name:"ناصر القطامي",server:"https://server6.mp3quran.net/qtm/"},
{name:"محمود علي البنا",server:"https://server8.mp3quran.net/bna/"},
{name:"محمد رفعت",server:"https://server14.mp3quran.net/refat/"},
{name:"عبد الباسط عبد الصمد",server:"https://server7.mp3quran.net/basit/"},
{name:"محمود خليل الحصري",server:"https://server13.mp3quran.net/husr/"},
{name:"الحصري - المصحف المعلم",server:"https://server13.mp3quran.net/husr/Almusshaf-Al-Mo-lim/"},
{name:"محمد صديق المنشاوي",server:"https://server10.mp3quran.net/minsh/"},
{name:"المنشاوي - المصحف المعلم",server:"https://server10.mp3quran.net/minsh/Almusshaf-Al-Mo-lim/"},
{name:"محمد محمود الطبلاوي",server:"https://server12.mp3quran.net/tblawi/"},
{name:"الطبلاوي - مجود",server:"https://server12.mp3quran.net/tblawi/Almusshaf-Al-Mojawwad/"},
{name:"مشاري راشد العفاسي",server:"https://server8.mp3quran.net/afs/"},
{name:"عبد الرحمن السديس",server:"https://server7.mp3quran.net/sds/"},
{name:"سعود الشريم",server:"https://server7.mp3quran.net/shur/"},
{name:"ماهر المعيقلي",server:"https://server12.mp3quran.net/maher/"},
{name:"ياسر الدوسري",server:"https://server11.mp3quran.net/yasser/"},
{name:"خالد القحطاني",server:"https://server10.mp3quran.net/qht/"},
{name:"سعد الغامدي",server:"https://server7.mp3quran.net/s_gmd/"},
{name:"هاني الرفاعي",server:"https://server8.mp3quran.net/hani/"},
{name:"إدريس أبكر",server:"https://server6.mp3quran.net/abkr/"},
{name:"فارس عباد",server:"https://server8.mp3quran.net/frs_a/"},
{name:"بندر بليلة",server:"https://server6.mp3quran.net/balilah/"},
{name:"عبد الله عواد الجهني",server:"https://server13.mp3quran.net/jhn/"},
{name:"صلاح بوخاطر",server:"https://server8.mp3quran.net/bu_khtr/"},
{name:"علي جابر",server:"https://server11.mp3quran.net/a_jbr/"}
];
const surahNames=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
let currentReciter=reciters[0];
$("surahs").innerHTML=surahNames.map((s,i)=>`<option value="${i+1}">${i+1}. ${s}</option>`).join("");
function renderReciters(list){
$("sections").innerHTML='<div class="box"><h2>🎧 القرآن الكريم</h2>'+list.map(r=>`<div class="item"><b>${r.name}</b><br><button onclick="playReciter('${r.name}')">▶️ شغل</button></div>`).join("")+'</div>';
}
renderReciters(reciters);
window.playReciter=function(name){currentReciter=reciters.find(r=>r.name==name)||reciters[0];playSurah();};
function playSurah(){
let n=String($("surahs").value||1).padStart(3,"0");
$("now").textContent=currentReciter.name+" - "+surahNames[Number(n)-1];
$("audio").src=currentReciter.server+n+".mp3";$("audio").play();
}
$("surahs").onchange=playSurah;
$("search").oninput=function(){renderReciters(reciters.filter(r=>r.name.includes(this.value.trim())));};
$("menuBtn").onclick=()=>$("side").classList.toggle("open");
window.ahCloseSide=()=>$("side").classList.remove("open");
function tick(){
let d=new Date();
$("clock").textContent="🕐 "+d.toLocaleTimeString("ar-EG");
$("greg").textContent="📅 "+d.toLocaleDateString("ar-EG");
try{$("hijri").textContent="🌙 "+new Intl.DateTimeFormat("ar-SA-u-ca-islamic").format(d);}catch(e){}
}
tick();setInterval(tick,1000);

/* المحفظة والعجلة والقفل */
let points=Number(localStorage.getItem("points")||0);
function savePoints(){$("points").textContent=points;$("points2").textContent=points;localStorage.setItem("points",points);}
savePoints();
window.showWallet=function(){document.getElementById("walletBox").scrollIntoView({behavior:"smooth"});};
window.chargeWallet=function(){
let code=prompt("اكتب كود الشحن");
if(code&&code.trim().toUpperCase()=="AHMADY100"){points+=100;savePoints();alert("اتشحنت 100 ج، رصيدك "+points+" ج");}
else if(code)alert("الكود غلط");
};
window.spinWheel=function(){
$("wheel").style.transform="rotate("+(720+Math.random()*720)+"deg)";
let prizes=[0,5,10,20,50,100];
let prize=prizes[Math.floor(Math.random()*prizes.length)];
setTimeout(function(){points+=prize;savePoints();$("spinResult").textContent=prize?"🎉 كسبت "+prize+" ج":"حظ أوفر المرة الجاية";},2000);
};
function openHadef(){$("hadefLock").style.display="none";$("hadefContent").style.display="block";localStorage.setItem("hadefOpen","1");}
if(localStorage.getItem("hadefOpen"))openHadef();
window.unlockHadefCode=function(){
let code=prompt("اكتب كود فتح المحتوى الهادف");
if(code&&code.trim().toUpperCase()=="AHMADY"){openHadef();alert("اتفتح 🌿");}
else if(code)alert("الكود غلط");
};
window.unlockHadefWallet=function(){
if(points>=50){points-=50;savePoints();openHadef();alert("اتفتح 🌿");}
else alert("رصيدك مش كفاية، اشحن المحفظة الأول");
};

window.openLogin=()=>{let n=prompt("اكتب اسمك");if(n){$("userName").textContent=n;localStorage.setItem("userName",n);}};
window.logout=()=>{$("userName").textContent="زائر";localStorage.removeItem("userName");};
if(localStorage.getItem("userName"))$("userName").textContent=localStorage.getItem("userName");
window.setLang=l=>{document.documentElement.lang=l;document.documentElement.dir=l=="ar"?"rtl":"ltr";};
$("avatar").onclick=()=>$("avatarFile").click();
$("avatarFile").onchange=function(){if(this.files[0])$("avatar").src=URL.createObjectURL(this.files[0]);};
const azkarList=["سبحان الله","الحمد لله","الله أكبر","لا إله إلا الله","أستغفر الله"];
let zekrIndex=0,count=0;
$("countBtn").onclick=function(){count++;this.textContent=count;};
window.nextZekr=function(){zekrIndex=(zekrIndex+1)%azkarList.length;count=0;$("zekr").textContent=azkarList[zekrIndex];$("countBtn").textContent=0;};
window.resetCount=function(){count=0;$("countBtn").textContent=0;};
$("azkar").innerHTML=azkarList.map(z=>`<div class="item"><b>${z}</b></div>`).join("");
$("tafsir").innerHTML=surahNames.slice(0,10).map(s=>`<div class="item"><b>تفسير سورة ${s}</b><br><button onclick="ahPlay('تفسير سورة ${s}','تفسير سورة ${s} الشعراوي')">▶️ شغل هنا</button></div>`).join("");
window.addComment=function(){
let n=$("cName").value||"زائر",t=$("cText").value.trim();if(!t)return;
$("comments").innerHTML+=`<div class="item"><b>${n}</b><br>${t}</div>`;$("cText").value="";
};

/* تشغيل الفيديو جوه الموقع */
window.ahClosePopup=function(){$("ahPopup").style.display="none";$("ahFrame").src="";};
window.ahPlay=async function(title,query){
$("ahPopup").style.display="block";$("ahTitle").textContent=title;$("ahHint").textContent="جاري التحميل...";$("ahFrame").src="";
const piped=["pipedapi.kavin.rocks","pipedapi.adminforge.de","api.piped.yt","pipedapi.leptons.xyz"];
for(const h of piped){
try{
let r=await fetch("https://"+h+"/search?q="+encodeURIComponent(query)+"&filter=videos");
let d=await r.json();
let item=(d.items||[]).find(x=>x.url&&x.url.includes("v="));
if(item){$("ahFrame").src="https://www.youtube.com/embed/"+item.url.split("v=")[1]+"?autoplay=1";$("ahHint").textContent="";return;}
}catch(e){}
}
const inv=["inv.nadeko.net","invidious.nerdvpn.de","inv.us.projectsegfau.lt","invidious.privacyredirect.com","invidious.0011.lt"];
for(const h of inv){
try{
let r=await fetch("https://"+h+"/api/v1/search?q="+encodeURIComponent(query)+"&type=video");
let d=await r.json();
if(d&&d[0]&&d[0].videoId){$("ahFrame").src="https://www.youtube.com/embed/"+d[0].videoId+"?autoplay=1";$("ahHint").textContent="";return;}
}catch(e){}
}
$("ahFrame").src="https://www.youtube.com/embed?listType=search&list="+encodeURIComponent(query);
$("ahHint").textContent="";
};
function ahItem(title,query){return `<div class="item"><b>${title}</b><br><button onclick="ahPlay('${title.replace(/'/g,"")}','${query.replace(/'/g,"")}')">▶️ شغل هنا</button></div>`;}

const ahSheikhs=["الشعراوي","أمجد سمير","سمير مصطفى","محمد حسان","محمد حسين يعقوب"];
const ahLessons=["الإخلاص","الصبر","التوبة","بر الوالدين","حسن الخلق","ذكر الله","الصلاة","قيام الليل","القرآن","الاستغفار","التوكل على الله","الرضا","الصدقة","صلة الرحم","غض البصر","حفظ اللسان","الجنة","النار","السيرة النبوية","أسماء الله الحسنى"];
const ahKhutab=["التقوى","الموت والآخرة","رمضان","الحج","الزكاة","الأسرة المسلمة","الشباب","الفتن","النصر والتمكين","حب النبي ﷺ"];
$("ahSheikhList").innerHTML=ahSheikhs.map((s,i)=>`<div class="item"><b>الشيخ ${s}</b><br><button onclick="ahShow(${i},'lessons')">📚 دروس</button><button onclick="ahShow(${i},'khutab')">🕌 خطب</button></div>`).join("");
window.ahShow=function(i,type){
let s=ahSheikhs[i],topics=type=="lessons"?ahLessons:ahKhutab,word=type=="lessons"?"درس":"خطبة";
$("ahSheikhContent").innerHTML="<h3>"+(type=="lessons"?"📚 دروس":"🕌 خطب")+" الشيخ "+s+"</h3>"+topics.map((t,n)=>ahItem((n+1)+". "+t+" - الشيخ "+s,word+" الشيخ "+s+" "+t)).join("");
$("ahSheikhContent").scrollIntoView({behavior:"smooth"});
};
const ahClipSheikhs=["أمجد سمير","سمير مصطفى","محمد حسين يعقوب"];
$("ahClips").innerHTML=ahClipSheikhs.map((s,i)=>`<div class="item"><b>الشيخ ${s}</b><br><button onclick="ahShowClips(${i})">🎬 كل المقاطع</button></div>`).join("");
window.ahShowClips=function(i){
let s=ahClipSheikhs[i];
const topics=["مقطع عن الصلاة","مقطع عن التوبة","مقطع عن الصبر","مقطع عن القرآن","مقطع مؤثر","مقطع عن الجنة","مقطع عن بر الوالدين","مقطع عن ذكر الله","مقطع عن حسن الخلق","مقطع قصير جديد"];
$("ahClipContent").innerHTML="<h3>🎬 مقاطع الشيخ "+s+"</h3>"+topics.map((t,n)=>ahItem((n+1)+". "+t+" - الشيخ "+s,"مقاطع قصيرة الشيخ "+s+" "+t)).join("");
$("ahClipContent").scrollIntoView({behavior:"smooth"});
};

/* القصص متقسمة حلقات */
const ahStorySeries=["الحيوان في القرآن","الإنسان في القرآن","قصص الأنبياء","قصص القرآن الكريم"];
$("ahStories").innerHTML=ahStorySeries.map(function(series){
let eps="";
for(let i=1;i<=20;i++)eps+=ahItem(series+" - الحلقة "+i,series+" الحلقة "+i+" الشعراوي");
return "<h3>📖 "+series+"</h3>"+eps;
}).join("");

/* المحتوى الهادف: يعقوب + تعليم الخطابة */
$("ahHadef").innerHTML=ahLessons.map((t,i)=>ahItem((i+1)+". "+t+" - الشيخ محمد حسين يعقوب","درس الشيخ محمد حسين يعقوب "+t)).join("");
const ahKhataba=["إزاي تحضر خطبة الجمعة","اختيار موضوع الخطبة","مقدمة الخطبة","الاستدلال بالقرآن والسنة","لغة الجسد على المنبر","التحكم في الصوت","شد انتباه المصلين","أخطاء الخطباء","خاتمة الخطبة والدعاء","التدريب العملي على الخطابة"];
$("ahKhataba").innerHTML=ahKhataba.map((t,i)=>ahItem((i+1)+". تعليم الخطابة: "+t,"تعليم الخطابة "+t)).join("");
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ahInit);else ahInit();