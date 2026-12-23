const PASSWORD = "1234";
let pin = "";

function addPin(number){
    if(pin.length < 8){
        pin += number;
        updateDots();
    }
}

function clearPin(){
    pin = pin.slice(0,-1);
    updateDots();
}

function updateDots(){
    document.querySelectorAll(".dot").forEach((dot,i)=>{
        dot.classList.toggle("filled",i < pin.length);
    });
}

function checkPin(){
    if(pin.toLowerCase() === PASSWORD){
        document.getElementById("pinError").innerText = "";
        go("welcomePage");
        startMusic();
        hearts(25);
    }else{
        document.getElementById("pinError").innerText =
        "Wrong PIN! Try again ❤️";
        pin = "";
        updateDots();
    }
}

// SCREENS
function go(id){
    document.querySelectorAll(".page").forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
    window.scrollTo(0,0);
    hearts(10);
}

// MUSIC
const music = document.getElementById("music");

function startMusic(){
    music.play().then(()=>{
        document.getElementById("musicBtn").innerText="♫ Pause Music";
    }).catch(()=>{
        document.getElementById("musicBtn").innerText="♫ Play Music";
    });
}

function toggleMusic(){
    if(music.paused){
        startMusic();
    }else{
        music.pause();
        document.getElementById("musicBtn").innerText="♫ Play Music";
    }
}

// ALBUM - replace these with your own photos
const photos = [
    {
        src:"WhatsApp Image 2026-12-23 at 10.33.59 AM.jpeg",
        caption:"Together feels perfect ❤️"
    },
    {
        src:"WhatsApp Image 2026-12-23 at 10.34.00 AM (2).jpeg",
        caption:"You are my favourite memory 💕"
    },
    {
        src:"WhatsApp Image 2026-12-23 at 10.34.01 AM.jpeg",
        caption:"Forever together 🌹"
    },
    {
        src:"WhatsApp Image 2026-12-23 at 10.34.00 AM (1).jpeg",
        caption:"My world is beautiful with you 💗"
    }
];

let photoIndex = 0;

function changePhoto(direction){
    photoIndex = (photoIndex + direction + photos.length) % photos.length;
    document.getElementById("albumImage").src = photos[photoIndex].src;
    document.getElementById("albumCaption").innerText = photos[photoIndex].caption;
}

// MOBILE SWIPE ALBUM
let touchStart = 0;
const album = document.getElementById("albumImage");

album.addEventListener("touchstart",e=>{
    touchStart=e.changedTouches[0].screenX;
},{passive:true});

album.addEventListener("touchend",e=>{
    let difference=e.changedTouches[0].screenX-touchStart;
    if(Math.abs(difference)>45){
        changePhoto(difference<0?1:-1);
    }
},{passive:true});

// BALLOONS
let popped = 0;

function pop(balloon){
    if(balloon.classList.contains("popped")) return;

    balloon.classList.add("popped");
    popped++;

    document.getElementById("balloonCount").innerText =
    popped + " / 3 Popped ❤️";

    hearts(12);

    if(popped === 3){
        document.getElementById("balloonNext").disabled=false;
        document.getElementById("balloonNext").innerText =
        "All Done! Next Surprise ❤️";
    }
}

// CAKE
function blowCandles(){
    document.getElementById("candles").innerText="✨ ✨ ✨";
    document.getElementById("wishText").innerText =
    "Your wish is on its way! Happy Anniversary! ❤️";

    document.getElementById("cakeBtn").style.display="none";
    document.getElementById("poetryBtn").style.display="inline-block";

    hearts(35);
}

// RESTART
function restart(){
    pin="";
    updateDots();

    popped=0;
    document.querySelectorAll(".balloon").forEach(b=>{
        b.classList.remove("popped");
    });

    document.getElementById("balloonCount").innerText="0 / 3 Popped ❤️";
    document.getElementById("balloonNext").disabled=true;
    document.getElementById("balloonNext").innerText="Next Surprise";

    document.getElementById("candles").innerText="🕯️ 🕯️ 🕯️";
    document.getElementById("wishText").innerText="Tap the cake to blow out the candles!";
    document.getElementById("cakeBtn").style.display="inline-block";
    document.getElementById("poetryBtn").style.display="none";

    photoIndex=0;
    document.getElementById("albumImage").src=photos[0].src;
    document.getElementById("albumCaption").innerText=photos[0].caption;

    go("pinPage");
}

// FLOATING HEARTS
function hearts(amount){
    for(let i=0;i<amount;i++){
        let heart=document.createElement("div");
        heart.className="bg-heart";
        heart.innerText=["❤️","💕","💗","💖","🌹"][Math.floor(Math.random()*5)];
        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=(14+Math.random()*18)+"px";
        heart.style.animationDuration=(4+Math.random()*4)+"s";
        document.body.appendChild(heart);

        setTimeout(()=>heart.remove(),8000);
    }
}

setInterval(()=>hearts(1),1200);