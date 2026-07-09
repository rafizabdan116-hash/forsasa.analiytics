"use strict";

/* =====================================================
   FOR MY LOVE
   SCRIPT.JS
   PART 1
===================================================== */

/* ==========================
   ELEMENT
========================== */

const loading = document.getElementById("loading");
const progress = document.getElementById("progress");
const percent = document.getElementById("percent");

const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");

const app = document.getElementById("app");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

/* ==========================
   STATE
========================== */

let musicPlaying = false;

/* ==========================
   LOADING
========================== */

let value = 0;

const loadingInterval = setInterval(() => {

    value++;

    progress.style.width = value + "%";

    percent.textContent = value + "%";

    if (value >= 100) {

        clearInterval(loadingInterval);

        setTimeout(() => {

            loading.style.opacity = "0";

            loading.style.pointerEvents = "none";

        }, 700);

    }

}, 50); // sekitar 5 detik

/* ==========================
   TOAST
========================== */

function showToast(text){

    toastMessage.textContent = text;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(()=>{

        toast.classList.remove("show");

    },2200);

}

/* ==========================
   MUSIC
========================== */

function toggleMusic(){

    if(!musicPlaying){

        music.play();

        musicPlaying = true;

        musicBtn.classList.add("playing");

        showToast("music on 🤍");

    }else{

        music.pause();

        musicPlaying = false;

        musicBtn.classList.remove("playing");

        showToast("music paused");

    }

}

musicBtn.addEventListener("click",toggleMusic);

/* ==========================
   ENTER
========================== */

startBtn.addEventListener("click",()=>{

    intro.style.opacity="0";

    intro.style.pointerEvents="none";

    app.style.display="block";

    setTimeout(()=>{

        intro.style.display="none";

    },800);

    if(!musicPlaying){

        toggleMusic();

    }

});

/* =====================================================
   SCRIPT.JS
   PART 2
   TIMELINE + REASONS + PLAYLIST
===================================================== */

/* ==========================
   TIMELINE DATA
========================== */

const timelineData = [

    {
        title: "💌 pertama kali kenal",
        text: "semua berawal dari free fire, dari mabar jadi saling kenal."
    },

    {
        title: "🌙 begadang bareng",
        text: "malam terasa lebih cepat kalau ngobrol sama u."
    },

    {
        title: "🫂 saling perhatian",
        text: "hal-hal kecil dari u selalu ai inget."
    },

    {
        title: "✨ hari ini",
        text: "dan ai masih seneng punya u di hidup ai."
    },

    {
        title: "🤍 panggilan",
        text: "ndut dan sasamuy, ramuy dan samuy."
    }

];

/* ==========================
   REASONS DATA
========================== */

const reasonsData = [

    "karena kehadiran u bikin hati ai tenang.",

    "karena u selalu jadi alasan ai semangat.",

    "karena ngobrol sama u gak pernah ngebosenin.",

    "karena ai nyaman jadi diri sendiri di depan u.",

    "karena perhatian kecil u berarti banget.",

    "karena... u ya u. itu udah cukup."

];

/* ==========================
   PLAYLIST DATA
========================== */

const playlistData = [

{
title:"🎵 Titik Nadir",
artist:"Kahitna",
link:"https://open.spotify.com/track/52m690jqpxP1tHHkRNdl5p?si=BRQx89H4S-eZLqdI3u9Jgw"
},

{
title:"🎵 Tercipta Untukku",
artist:"Ungu",
link:"https://open.spotify.com/track/6Sjj7W7FJoGzQy8JJza4xK?si=QMf29Me6T1GE6caWzu48pg"
},

{
title:"🎵 Dunia Yang Nanti",
artist:"Raim Leode",
link:"https://open.spotify.com/track/1sVQuuvFDKu6vklPVeiUXT?si=ZVuYcdtpTR6frXC_NA8eig"
},

{
title:"🎵 Drop Dead",
artist:"Olivia Rodrigo",
link:"https://open.spotify.com/track/6gkbtMtioHgtyGjrMel6ei?si=n7TqBXx3QRWPj2oEeQnBcw"
},

{
title:"🎵 Merry Christmas, Please Don't Call",
artist:"Bleachers",
link:"https://open.spotify.com/track/0UOG0zUn7t8m8QcxfzR7AH?si=4a4QvkZPQ9SZXsACDsW5BQ"
}

];

/* ==========================
   TIMELINE GENERATOR
========================== */

const timeline = document.getElementById("timeline");

timelineData.forEach(item=>{

    const card=document.createElement("div");

    card.className="timelineItem";

    card.innerHTML=`

        <h3>${item.title}</h3>

        <p>${item.text}</p>

    `;

    timeline.appendChild(card);

});

/* ==========================
   REASONS GENERATOR
========================== */

const reasonGrid=document.getElementById("reasonGrid");

reasonsData.forEach(reason=>{

    const card=document.createElement("div");

    card.className="reasonCard";

    card.innerHTML=`<p>${reason}</p>`;

    reasonGrid.appendChild(card);

});

/* ==========================
   PLAYLIST GENERATOR
========================== */

const playlistBox = document.getElementById("playlistBox");

playlistData.forEach(song=>{

    const songCard = document.createElement("div");

    songCard.className = "songCard";

    songCard.innerHTML = `

        <div class="songTitle">
            ${song.title}
        </div>

        <div class="songArtist">
            ${song.artist}
        </div>

    `;

    songCard.addEventListener("click",()=>{

        window.open(song.link,"_blank");

    });

    playlistBox.appendChild(songCard);

});

/* ==========================
   SCROLL TOAST
========================== */

let firstScroll=true;

window.addEventListener("scroll",()=>{

    if(firstScroll){

        firstScroll=false;

        showToast("selamat datang di dunia kecil ai 🤍");

    }

});

/* =====================================================
   SCRIPT.JS
   PART 3
   POPUP + ENDING + TOAST
===================================================== */

/* ==========================
   ELEMENT
========================== */

const messageBtn = document.getElementById("messageBtn");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const closePopup = document.getElementById("closePopup");
const lastBtn = document.getElementById("lastBtn");

/* ==========================
   MESSAGE
========================== */

const loveMessage = `

haiii sasaa 🤍

kalau suatu hari nanti
u lagi capek...

lagi sedih...

atau lagi ngerasa sendirian...

tolong inget ya.

di suatu tempat,
ada orang yang selalu
doain u supaya bahagia.

makasih udah hadir.

u berharga banget.

🤍

`;

/* ==========================
   TYPING EFFECT
========================== */

function typeText(text, speed = 45){

    popupText.textContent = "";

    let i = 0;

    function typing(){

        if(i >= text.length) return;

        popupText.textContent += text.charAt(i);

        i++;

        let delay = speed + Math.random() * 35;

        const char = text.charAt(i - 1);

        if(char === "." || char === "," || char === "!" || char === "?"){

            delay += 180;

        }

        if(char === "\n"){

            delay += 120;

        }

        setTimeout(typing, delay);

    }

    typing();

}

/* ==========================
   OPEN POPUP
========================== */

messageBtn.addEventListener("click",()=>{

    popup.classList.add("show");

    typeText(loveMessage, 45);

});

/* ==========================
   CLOSE POPUP
========================== */

closePopup.addEventListener("click",()=>{

    popup.classList.remove("show");

});

/* ==========================
   END BUTTON
========================== */

lastBtn.addEventListener("click",()=>{

    popup.classList.add("show");

    typeText(`

i love u.

sesederhana itu.

ga perlu kata-kata panjang.

makasih yaa...

udah jadi bagian
dari hidup ai.

🤍

`, 60);

});

/* ==========================
   ESC CLOSE
========================== */

window.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        popup.classList.remove("show");

    }

});

/* ==========================
   CLICK OUTSIDE
========================== */

popup.addEventListener("click",(e)=>{

    if(e.target===popup){

        popup.classList.remove("show");

    }

});

/* =====================================================
   SCRIPT.JS
   PART 4
   CANVAS + LOVE PARTICLES
===================================================== */

const particleCanvas = document.getElementById("particles");
const ctx = particleCanvas.getContext("2d");

function resizeCanvas(){

    particleCanvas.width = window.innerWidth;

    particleCanvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize",resizeCanvas);

const hearts=[];

function createHeart(x,y){

    if(hearts.length >= 25) return;

    hearts.push({

        x:x,

        y:y,

        size:14 + Math.random()*6,

        speed:0.5 + Math.random()*0.4,

        alpha:1,

        dx:(Math.random()-0.5)*0.25,

        angle:Math.random()*Math.PI*2

    });

}

function drawHeart(h){

    ctx.save();

    ctx.globalAlpha=h.alpha;

    ctx.font=h.size+"px serif";

    ctx.fillText("🤍",h.x,h.y);

    ctx.restore();

}

function animateParticles(){

    ctx.clearRect(

        0,

        0,

        particleCanvas.width,

        particleCanvas.height

    );

    for(let i=hearts.length-1;i>=0;i--){

        const h=hearts[i];

        h.angle += 0.04;

        h.y -= h.speed;

        h.x += h.dx + Math.sin(h.angle)*0.35;

        h.alpha -= 0.005;

        drawHeart(h);

        if(h.alpha<=0){

            hearts.splice(i,1);

        }

    }

    requestAnimationFrame(animateParticles);

}

animateParticles();

/* ==========================
   CLICK
========================== */

window.addEventListener("click",(e)=>{

    for(let i=0;i<6;i++){

        createHeart(

            e.clientX+(Math.random()*50-25),

            e.clientY+(Math.random()*50-25)

        );

    }

});

/* ==========================
   AUTO HEART
========================== */

setInterval(()=>{

    if(hearts.length < 18){

        createHeart(

            Math.random()*particleCanvas.width,

            particleCanvas.height+20

        );

    }

},1200);

/* =====================================================
   SCRIPT.JS
   PART 5
   ENDING EFFECT
===================================================== */

function heartExplosion(){

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    for(let i=0;i<5;i++){

        hearts.push({

            x:cx,

            y:cy,

            size:16 + Math.random()*10,

            speed:2 + Math.random()*2,

            alpha:1,

            dx:(Math.random()-0.5)*6,

            angle:Math.random()*Math.PI*2

        });

    }

}

function confetti(){

    for(let i=0;i<40;i++){

        setTimeout(()=>{

            hearts.push({

                x:Math.random()*particleCanvas.width,

                y:-20,

                size:10 + Math.random()*8,

                speed:1 + Math.random(),

                alpha:1,

                dx:(Math.random()-0.5)*2,

                angle:Math.random()*Math.PI*2

            });

        },i*40);

    }

}

lastBtn.addEventListener("click",()=>{

    heartExplosion();

    confetti();

    showToast("i'll always choose u 🤍");

});

/* =====================================================
   NIGHT SKY EFFECT
   Aurora + Stars + Shooting Star
===================================================== */

const auroraCanvas = document.getElementById("aurora");
const actx = auroraCanvas.getContext("2d");

function resizeAurora(){

    auroraCanvas.width = innerWidth;
    auroraCanvas.height = innerHeight;

}

resizeAurora();

window.addEventListener("resize",resizeAurora);

/* ==========================
   STARS
========================== */

const stars=[];

for(let i=0;i<55;i++){

    stars.push({

        x:Math.random()*auroraCanvas.width,

        y:Math.random()*auroraCanvas.height,

        r:Math.random()*1.8+0.4,

        alpha:Math.random(),

        speed:0.01+Math.random()*0.02,

        dir:Math.random()>0.5?1:-1

    });

}

/* ==========================
   SHOOTING STAR
========================== */

let shooting=null;

function spawnShooting(){

    shooting={

        x:Math.random()*auroraCanvas.width*0.7,

        y:Math.random()*250,

        vx:8,

        vy:4,

        life:0

    };

}

setInterval(()=>{

    if(!shooting){

        spawnShooting();

    }

},18000+Math.random()*10000);

/* ==========================
   AURORA
========================== */

let wave=0;

function drawNightSky(){

    actx.clearRect(0,0,auroraCanvas.width,auroraCanvas.height);

    wave+=0.004;

    const g=actx.createLinearGradient(

        0,
        0,
        0,
        auroraCanvas.height

    );

    g.addColorStop(0,"#081122");
    g.addColorStop(1,"#0f1d38");

    actx.fillStyle=g;
    actx.fillRect(
        0,
        0,
        auroraCanvas.width,
        auroraCanvas.height
    );

    const aurora=actx.createLinearGradient(

        0,
        0,
        auroraCanvas.width,
        0

    );

    aurora.addColorStop(
        0,
        `rgba(110,180,255,${
            0.08+Math.sin(wave)*0.04
        })`
    );

    aurora.addColorStop(
        0.5,
        `rgba(255,160,220,${
            0.10+Math.cos(wave)*0.04
        })`
    );

    aurora.addColorStop(
        1,
        `rgba(170,255,230,${
            0.08+Math.sin(wave*1.3)*0.04
        })`
    );

    actx.fillStyle=aurora;

    actx.fillRect(
        0,
        0,
        auroraCanvas.width,
        auroraCanvas.height
    );

    stars.forEach(s=>{

        s.alpha+=s.speed*s.dir;

        if(s.alpha>1){

            s.dir=-1;

        }

        if(s.alpha<0.2){

            s.dir=1;

        }

        actx.beginPath();

        actx.arc(
            s.x,
            s.y,
            s.r,
            0,
            Math.PI*2
        );

        actx.fillStyle=`rgba(255,255,255,${s.alpha})`;

        actx.fill();

    });

    if(shooting){

        actx.beginPath();

        actx.moveTo(
            shooting.x,
            shooting.y
        );

        actx.lineTo(
            shooting.x-70,
            shooting.y-35
        );

        actx.strokeStyle="rgba(255,255,255,.8)";

        actx.lineWidth=2;

        actx.stroke();

        shooting.x+=shooting.vx;
        shooting.y+=shooting.vy;

        shooting.life++;

        if(shooting.life>35){

            shooting=null;

        }

    }

    requestAnimationFrame(drawNightSky);

}

drawNightSky();

/* ==========================
   THANKS AT THE END
========================== */

let endToastShown = false;

window.addEventListener("scroll",()=>{

    if(endToastShown) return;

    if(window.innerHeight + window.scrollY >= document.body.offsetHeight - 10){

        endToastShown = true;

        showToast("🤍 makasih yaa... udah mau baca semuanya sampai habis.");

    }

});

/* ==========================
   SCROLL PROGRESS
========================== */

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll",()=>{

    const scrollTop = window.scrollY;

    const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percent = (scrollTop / height) * 100;

    scrollProgress.style.width = percent + "%";

});

/* ==========================
   NIGHT SKY MODE
========================== */

const hour = new Date().getHours();

if(hour >= 18 || hour <= 5){

    document.body.classList.add("night");

    setTimeout(()=>{

        showToast(
            "🌙 good evening, welcome back to our little universe 🤍",
            4500
        );

    },1200);

}