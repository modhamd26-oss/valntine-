const correctPassword = "love you batoot";
const heartbeat = document.getElementById("heartbeat");

heartbeat.volume = 0.4;
heartbeat.play().catch(()=>{});

const message = `
اول عيد الحب يكون معايا أفضل واحن حبيب بالدنيا كلهااا اول حاجه كد انا عندى كلام كتير عايز اقولهولك عايز اقولك انك انت احلى حاجه حصلت ليا في حياتى وانك اجمل صدفه ف حياتي اول مره اتكلمنا فيها فاكر كل حرف قولناه انت اللى علمتيني الحب وانت اللى خلتيني اتعلق بيكي بشكل ملوش وصف بقيت بفكر فيكي كتير اوي مبقتيش بتروحي عن بالي عايز اقولك كل سنه ونت غيرهم كل سنه ونت ترجمه لكل حاجه بتحصل فحياتي  كل سنه ونت حاجه بعجز عن وصفها  عايز اقولك اني اكتر واحد محظوظ في العالم انك موجوده في حياته لما كنت بقابل اوقات صعبه مكنتش بلاقي غيرك وقفتي معايا وكنتي جمبي كنت سند ليا وضهر عمرك متخليتي عنى ولا زهقتي منى بجد مش هلاقي حد زيك ولا عمرى هلاقى زيك اتخانقنا كتير وزعلنا من بعض بس منقدرش نستغنى عن بعض وبنتصالح وبنرجع احسن بجد شكرا انك في حياتي ديه وانك جمبي أنا اسف لو زعلتك في مره اسف على كل حاجه انت بجد أغلى حاجه عندي بطوطه انا والله العظيم بحببببببك اوووي اوووووي ومستحيل استغنى عنك بحبببببببك ياعمري وحياتي وكل دنيتي 
 ♥️♥️♥️♥️♥️🫂🫂🫶🫶
`;

const passInput = document.getElementById("password");
const enterBtn = document.getElementById("enterBtn");
const error = document.getElementById("error");

// فتح الصفحة الثانية بعد كتابة الباسورد
function unlock() {
  if(passInput.value === correctPassword){
    document.getElementById("login").classList.add("hidden");
    document.getElementById("messagePage").classList.remove("hidden");
    typeText();
  } else {
    error.innerText = "Wrong Password 💔";
    passInput.classList.add("shake");
    setTimeout(()=> passInput.classList.remove("shake"),400);
  }
}

// كتابة الرسالة تدريجيًا
function typeText(){
  let i=0;
  const el=document.getElementById("text");
  const interval=setInterval(()=>{
    el.innerHTML += message.charAt(i);
    i++;
    if(i===message.length){
      clearInterval(interval);
      document.getElementById("startBtn").classList.remove("hidden");
    }
  },40);
}

// الانتقال للصفحة الثالثة
function goToVideo(){
  document.getElementById("messagePage").classList.add("hidden");
  document.getElementById("videoPage").classList.remove("hidden");
  document.getElementById("vid").play();
}

// سلايدر الصور
const images = [
  "IMG_7486.jpg","IMG_7397.jpg","IMG_6333.jpg","IMG_6196.jpg"
];
let current = 0;
function next(){current=(current+1)%images.length; document.getElementById("sliderImg").src=images[current];}
function prev(){current=(current-1+images.length)%images.length; document.getElementById("sliderImg").src=images[current];}

// عداد الوقت الاحترافي
const startDate = new Date("2025-09-16T00:00:00");
function updateCounter(){
  const now = new Date();
  const diff = now - startDate;
  const totalSeconds = Math.floor(diff/1000);

  const days = Math.floor(totalSeconds / (3600*24));
  const hours = Math.floor((totalSeconds % (3600*24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("timeTogether").innerHTML = `
    <div>${days}<span>يوم</span></div>
    <div>${hours}<span>ساعة</span></div>
    <div>${minutes}<span>دقيقة</span></div>
    <div>${seconds}<span>ثانية</span></div>
  `;
}
setInterval(updateCounter,1000);
updateCounter();

// القلوب الساقطة
function createHeart(){
  const heart=document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML="❤️";
  heart.style.left=Math.random()*100+"vw";
  heart.style.fontSize=Math.random()*20+15+"px";
  heart.style.animationDuration=Math.random()*3+3+"s";
  document.querySelector(".hearts").appendChild(heart);
  setTimeout(()=>heart.remove(),6000);
}
setInterval(createHeart,300);
