const correctUsername = "Nelson's Wife";
const correctPassword = "20/05/2025";

const romanticMessages = [

    "You are my favorite notification 💕",

    "Forever looks beautiful with you ❤️",

    "You make my world brighter ✨",

    "Every moment with you is magic 💖",

    "You are my happy place 🥺❤️",

    "Together is my favorite place to be 💘"

];

let currentSlide = 0;

let loveLevel = 0;

const slides =
document.querySelectorAll('.slide');

/* LOGIN */

function login(){

    const username =
    document.getElementById('username').value;

    const password =
    document.getElementById('password').value;

    const status =
    document.getElementById('status');

    if(
        username === correctUsername &&
        password === correctPassword
    ){

        document.getElementById('loginBox')
        .style.display = 'none';

        document.getElementById('dashboard')
        .style.display = 'block';

        document.getElementById('welcome')
        .innerHTML =
        `Welcome back, ${username} 💖`;

        launchConfetti();

        startTimer();

    }else{

        status.innerHTML =
        'Wrong username or password 😢';
    }
}

/* LOVE MESSAGE */

function showLove(){

    const randomMessage =
    romanticMessages[
        Math.floor(
            Math.random() *
            romanticMessages.length
        )
    ];

    document.getElementById('loveMessage')
    .innerHTML = randomMessage;
}

/* SAVE MESSAGE */

function saveMessage(){

    const message =
    document.getElementById('message').value;

    localStorage.setItem(
        'loveMessageSaved',
        message
    );

    alert('Message saved 💾💖');
}

/* LOAD MESSAGE */

function loadMessage(){

    const saved =
    localStorage.getItem(
        'loveMessageSaved'
    );

    if(saved){

        document.getElementById('message')
        .value = saved;

        alert('Message loaded 💌');

    }else{

        alert('No saved message 😢');
    }
}

/* SLIDESHOW */

function nextSlide(){

    slides[currentSlide]
    .classList.remove('active');

    currentSlide =
    (currentSlide + 1)
    % slides.length;

    slides[currentSlide]
    .classList.add('active');
}

function prevSlide(){

    slides[currentSlide]
    .classList.remove('active');

    currentSlide =
    (currentSlide - 1 + slides.length)
    % slides.length;

    slides[currentSlide]
    .classList.add('active');
}

setInterval(nextSlide,4000);

/* VIDEOS */

function openVideo(){

    const videoWindow = window.open(
        "",
        "_blank",
        "width=700,height=900"
    );

    videoWindow.document.write(`

        <html>

        <head>

            <title>Love Videos 💖</title>

            <style>

                body{

                    margin:0;

                    padding:20px;

                    background:black;

                    display:flex;

                    flex-direction:column;

                    gap:25px;

                    align-items:center;
                }

                video{

                    width:540px;

                    height:960px;

                    max-width:100%;

                    border-radius:20px;

                    object-fit:cover;

                    box-shadow:
                    0 10px 30px
                    rgba(255,255,255,0.2);
                }

                h1{

                    color:white;

                    font-family:Arial;

                    text-align:center;
                }

            </style>

        </head>

        <body>

            <h1>VIDEOS FROM THE LAST DAY I SAW YOU!!!💕</h1>

            <!-- BACKGROUND MUSIC -->

            <audio autoplay loop>

                <source src="love2.mp3"
                type="audio/mpeg">

            </audio>

            <!-- VIDEOS -->

            <video controls autoplay>

                <source src="video1.mp4"
                type="video/mp4">

            </video>

            <video controls>

                <source src="video2.mp4"
                type="video/mp4">

            </video>

            <video controls>

                <source src="video3.mp4"
                type="video/mp4">

            </video>

            <video controls>

                <source src="video4.mp4"
                type="video/mp4">

            </video>

        </body>

        </html>

    `);
}

/* GALLERY */

function openGallery(){

    alert(
        'Gallery feature ready 🖼️💖'
    );
}

/* MUSIC */

function toggleMusic(){

    const music =
    document.getElementById('bgMusic');

    if(music.paused){

        music.play();

        alert('Music started 🎵');

    }else{

        music.pause();

        alert('Music paused ⏸️');
    }
}

/* THEME */

function toggleTheme(){

    document.body.classList.toggle('dark');
}

/* LOVE METER */

function increaseLove(){

    if(loveLevel < 10000000){

        loveLevel += 10;

        document.getElementById('loveFill')
        .style.width = loveLevel + '%';

        document.getElementById('lovePercent')
        .innerHTML =
        loveLevel +
        '% Love Loaded 💖';
    }

    if(loveLevel >= 10000000){

        alert(
            'LOVE IS ENDLESS 💘✨'
        );
    }
}

/* TIMER */

function startTimer(){

    const startDate =
    new Date('2025-05-21');

    setInterval(() => {

        const now = new Date();

        const diff =
        now - startDate;

        const days =
        Math.floor(
            diff /
            (1000 * 60 * 60 * 24)
        );

        const hours =
        Math.floor(
            (diff /
            (1000 * 60 * 60)) % 24
        );

        const mins =
        Math.floor(
            (diff /
            (1000 * 60)) % 60
        );

        document.getElementById('timer')
        .innerHTML =

        `${days} days
        ${hours} hrs
        ${mins} mins together 💕`;

    },1000);
}

/* CONFETTI */

function launchConfetti(){

    for(let i = 0; i < 40; i++){

        const heart =
        document.createElement('div');

        heart.innerHTML = '💖';

        heart.style.position = 'fixed';

        heart.style.left =
        Math.random() * 100 + 'vw';

        heart.style.top = '-20px';

        heart.style.fontSize =
        Math.random() * 20 + 20 + 'px';

        heart.style.animation =
        `fall ${
            Math.random() * 3 + 2
        }s linear forwards`;

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        },5000);
    }
}