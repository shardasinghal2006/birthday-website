// ===============================
// Elements
// ===============================
// ======================
// Bomb Countdown
// ======================

const countdownScreen = document.getElementById("countdownScreen");
const countNumber = document.getElementById("countNumber");

let countdown = 3;

countNumber.innerHTML = countdown;

const bombTimer = setInterval(() => {

    countdown--;

    if (countdown > 0) {

        countNumber.innerHTML = countdown;

    } else if (countdown === 0) {

        countNumber.innerHTML = "1";

    } else {

        clearInterval(bombTimer);

        document.querySelector(".bomb").innerHTML = "💥";
        countNumber.innerHTML = "";

        setTimeout(() => {

            countdownScreen.classList.remove("active");
            screen1.classList.add("active");

        }, 1200);

    }

}, 1000);
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");

const openLetter = document.getElementById("openLetter");


const bgMusic = document.getElementById("bgMusic");
const message = document.querySelector(".message");

// ===============================
// Open Love Letter
// ===============================

openLetter.addEventListener("click", () => {

    screen1.classList.remove("active");
    screen2.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    message.scrollTop = 0;

    bgMusic.play().catch(() => {
        console.log("Music autoplay blocked until user interaction.");
    });

    createConfetti();

});

// ===============================
// Back Button
// ===============================



// ===============================
// Confetti Effect
// ===============================

function createConfetti() {

    for (let i = 0; i < 80; i++) {

        let confetti = document.createElement("span");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * window.innerWidth + "px";

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}

const colors = [

    "#ff2f7d",
    "#ffd166",
    "#06d6a0",
    "#4cc9f0",
    "#ffffff",
    "#ff8fab",
    "#c77dff"

];

// ===============================
// Falling Hearts
// ===============================

setInterval(() => {

    createHeart();

}, 500);

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.className = "floating-heart";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.fontSize =
        (18 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 7000);

}

// ===============================
// Auto Scroll Love Letter
// ===============================

let autoScroll = false;
let scrollInterval;

message.addEventListener("dblclick", () => {

    if (!autoScroll) {

        autoScroll = true;

        scrollInterval = setInterval(() => {

            message.scrollTop += 1;

            if (
                message.scrollTop + message.clientHeight >=
                message.scrollHeight
            ) {

                clearInterval(scrollInterval);

                autoScroll = false;

            }

        }, 20);

    } else {

        clearInterval(scrollInterval);

        autoScroll = false;

    }

});

// ===============================
// Typewriter Effect
// ===============================

const title = document.querySelector(".small-title");

const originalText = title.innerHTML;

title.innerHTML = "";

let index = 0;

function typeWriter() {

    if (index < originalText.length) {

        title.innerHTML += originalText.charAt(index);

        index++;

        setTimeout(typeWriter, 80);

    }

}

window.onload = typeWriter;

// ===============================
// Sparkles on Touch
// ===============================

document.addEventListener("click", function(e){

    for(let i=0;i<10;i++){

        const spark=document.createElement("div");

        spark.className="spark";

        spark.style.left=e.clientX+"px";

        spark.style.top=e.clientY+"px";

        spark.style.setProperty("--x",(Math.random()*200-100)+"px");

        spark.style.setProperty("--y",(Math.random()*200-100)+"px");

        document.body.appendChild(spark);

        setTimeout(()=>{

            spark.remove();

        },1000);

    }

});

// ===============================
// Inject Extra Animation CSS
// ===============================

const style = document.createElement("style");

style.innerHTML = `

.confetti{

position:fixed;
top:-20px;
width:12px;
height:18px;
border-radius:2px;
animation:confettiFall linear forwards;
z-index:999;

}

@keyframes confettiFall{

0%{

transform:translateY(-10px) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(110vh) rotate(720deg);

opacity:0;

}

}

.floating-heart{

position:fixed;
bottom:-50px;
pointer-events:none;
z-index:999;
animation:heartFloat linear forwards;

}

@keyframes heartFloat{

0%{

transform:translateY(0) scale(.7);

opacity:1;

}

100%{

transform:translateY(-120vh) scale(1.6);

opacity:0;

}

}

.spark{

position:fixed;
width:8px;
height:8px;
background:white;
border-radius:50%;
pointer-events:none;
animation:sparkMove 1s forwards;

}

@keyframes sparkMove{

to{

transform:translate(var(--x),var(--y));

opacity:0;

}

}

`;

document.head.appendChild(style);
/* ==========================================
   NEW PAGE NAVIGATION
========================================== */

const keepSmilingBtn = document.getElementById("keepSmilingBtn");
const giftPageBtn = document.getElementById("giftPageBtn");

const giftBox = document.getElementById("giftBox");

const lightBtn = document.getElementById("lightBtn");

const cutCakeBtn = document.getElementById("cutCakeBtn");

const smileScreen = document.getElementById("smileScreen");
const giftScreen = document.getElementById("giftScreen");
const cakeScreen = document.getElementById("cakeScreen");
const cutCakeScreen = document.getElementById("cutCakeScreen");
const finalScreen = document.getElementById("finalScreen");


/* ==========================================
   LOVE LETTER → KEEP SMILING
========================================== */

keepSmilingBtn.addEventListener("click",()=>{

    screen2.classList.remove("active");

    smileScreen.classList.add("active");

});


/* ==========================================
   KEEP SMILING → GIFT
========================================== */

giftPageBtn.addEventListener("click",()=>{

    smileScreen.classList.remove("active");

    giftScreen.classList.add("active");

});


/* ==========================================
   OPEN GIFT
========================================== */

giftBox.addEventListener("click",()=>{

    giftBox.innerHTML="🎊";

    giftBox.style.transform="scale(1.3) rotate(20deg)";

    setTimeout(()=>{

        giftScreen.classList.remove("active");

        cakeScreen.classList.add("active");

    },1800);

});


/* ==========================================
   LIGHT CANDLE
========================================== */

lightBtn.addEventListener("click",()=>{

    document.getElementById("cake").innerHTML="🕯️🔥<br>🎂";

    lightBtn.innerHTML="Candle Lit ❤️";

    setTimeout(()=>{

        cakeScreen.classList.remove("active");

        cutCakeScreen.classList.add("active");

    },2000);

});


/* ==========================================
   CUT CAKE
========================================== */

cutCakeBtn.addEventListener("click",()=>{

    document.getElementById("birthdayCake").innerHTML="🍰";

    cutCakeBtn.innerHTML="Happy Birthday ❤️";

    launchFireworks();

    setTimeout(()=>{

        cutCakeScreen.classList.remove("active");

        finalScreen.classList.add("active");

    },2500);

});


/* ==========================================
   FIREWORKS
========================================== */

function launchFireworks(){

    for(let i=0;i<80;i++){

        const fire=document.createElement("div");

        fire.className="firework";

        fire.style.left=Math.random()*window.innerWidth+"px";

        fire.style.top=Math.random()*window.innerHeight+"px";

        fire.style.background=randomColor();

        document.body.appendChild(fire);

        setTimeout(()=>{

            fire.remove();

        },1200);

    }

}


/* ==========================================
   RANDOM COLORS
========================================== */

function randomColor(){

    const colors=[

        "#ff1744",

        "#ffea00",

        "#00e676",

        "#2979ff",

        "#ff80ab",

        "#ffffff",

        "#ff9800",

        "#c51162"

    ];

    return colors[Math.floor(Math.random()*colors.length)];

}


/* ==========================================
   HEART RAIN ON FINAL PAGE
========================================== */

setInterval(()=>{

    if(finalScreen.classList.contains("active")){

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.className="floating-heart";

        heart.style.left=Math.random()*window.innerWidth+"px";

        heart.style.fontSize=(20+Math.random()*25)+"px";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    }

},400);


/* ==========================================
   OPTIONAL MUSIC
========================================== */

const music=document.getElementById("bgMusic");

if(music){

    music.volume=0.5;

}
