const photo = document.getElementById("photo");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const resultText = document.getElementById("result");

const btn0 = document.getElementById("btn0");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");

const restartBtn = document.getElementById("restart");
const correctSound = new Audio("sounds/correct.mp3");
const wrongSound = new Audio("sounds/wrong.mp3");

let currentMember;
let score = 0;
let time = 60;
let timer;
let gameOver = false;

const members = [
    {name:"吕政熙", img:"images/1.jpg"},
    {name:"杨云皓", img:"images/2.jpg"},
    {name:"侯王子", img:"images/3.jpg"},
    {name:"刘禹辰", img:"images/4.jpg"},
    {name:"余政霖", img:"images/5.jpg"},
    {name:"高铭阳", img:"images/6.jpg"},
    {name:"任玄哲", img:"images/7.jpg"},
    {name:"智恩涵", img:"images/8.jpg"},
    {name:"沈子航", img:"images/9.jpg"},
    {name:"杨林好", img:"images/10.jpg"},
    {name:"朱映宸", img:"images/11.jpg"},
    {name:"张誉言", img:"images/12.jpg"},
    {name:"胡阿米", img:"images/13.jpg"},
    {name:"魏新航", img:"images/14.jpg"},
    {name:"佟弋", img:"images/15.jpg"},
    {name:"赵俊羽", img:"images/16.jpg"},
    {name:"刘瀚辰", img:"images/17.jpg"},
    {name:"陈燊", img:"images/18.jpg"},
    {name:"越艺晨", img:"images/19.jpg"},
    {name:"皮子渝", img:"images/20.jpg"},
    {name:"陈璟翊", img:"images/21.jpg"}
];

function newQuestion() {

    if (gameOver) return;

    const index = Math.floor(Math.random() * members.length);
    currentMember = members[index];

    photo.src = currentMember.img;

    let options = [currentMember.name];

    while (options.length < 4) {

        const random =
            members[Math.floor(Math.random() * members.length)].name;

        if (!options.includes(random)) {
            options.push(random);
        }

    }

    options.sort(() => Math.random() - 0.5);

    btn0.innerText = options[0];
    btn1.innerText = options[1];
    btn2.innerText = options[2];
    btn3.innerText = options[3];

    btn0.onclick = () => checkAnswer(options[0]);
    btn1.onclick = () => checkAnswer(options[1]);
    btn2.onclick = () => checkAnswer(options[2]);
    btn3.onclick = () => checkAnswer(options[3]);
}

function checkAnswer(name) {

    if (gameOver) return;

    if (name === currentMember.name) {

      correctSound.currentTime = 0;
correctSound.play();

        score++;
        scoreText.innerText = "分數：" + score;

        resultText.innerText = "✅ 答對！";
        resultText.style.color = "green";

} else {

    wrongSound.currentTime = 0;
    wrongSound.play();

    resultText.innerText = "❌ 答錯！";
    resultText.style.color = "red";

    }

    setTimeout(function () {

        resultText.innerText = "";

        if (!gameOver) {
            newQuestion();
        }

    }, 500);

}

function startTimer() {

    timeText.innerText = "剩餘時間：" + time;

    timer = setInterval(function () {

        time--;

        timeText.innerText = "剩餘時間：" + time;

        if (time <= 0) {

            clearInterval(timer);

            gameOver = true;

            btn0.disabled = true;
            btn1.disabled = true;
            btn2.disabled = true;
            btn3.disabled = true;

            restartBtn.style.display = "block";

            alert("⏰ 時間到！\n\n你的分數：" + score);

        }

    }, 1000);

}

restartBtn.onclick = function () {

    clearInterval(timer);

    score = 0;
    time = 60;
    gameOver = false;

    scoreText.innerText = "分數：0";
    timeText.innerText = "剩餘時間：60";
    resultText.innerText = "";

    btn0.disabled = false;
    btn1.disabled = false;
    btn2.disabled = false;
    btn3.disabled = false;

    restartBtn.style.display = "none";

    startTimer();
    newQuestion();

};

restartBtn.style.display = "none";

startTimer();
newQuestion();