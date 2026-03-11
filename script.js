let pages=[
"page1","page2","page3","page4","page5","page6","page7","page8","page9","page10",
"page11","page12","page13","page14","page15","page16","page17","page18","page19","page20"
];

let index=0;

function showPage(i){

pages.forEach(p=>{
document.getElementById(p).classList.remove("active");
});

document.getElementById(pages[i]).classList.add("active");

}

function nextPage(){

if(index<pages.length-1){

index++;
showPage(index);

}

if(pages[index]=="page20"){
fireworks();
hearts();
}

}

/* countdown */

let c=5;

let timer=setInterval(()=>{

let el=document.getElementById("countdown");

if(el){

el.innerText=c;
c--;

if(c<0){

clearInterval(timer);
nextPage();

}

}

},1000);

/* gift explosion */

function explodeGift(){

for(let i=0;i<40;i++){

let conf=document.createElement("div");

conf.className="confetti";
conf.innerHTML="🎉";

conf.style.left=Math.random()*100+"vw";

document.body.appendChild(conf);

setTimeout(()=>conf.remove(),3000);

}

setTimeout(nextPage,800);

}

/* candle */

function blowCandle(){

document.getElementById("flame").style.display="none";

setTimeout(nextPage,500);

}

/* typing message */

let text="Wishing you happiness, success and wonderful memories.";

let i=0;

function type(){

let el=document.getElementById("letter");

if(el && i<text.length){

el.innerHTML+=text.charAt(i);
i++;

setTimeout(type,40);

}

}

setTimeout(type,2000);

/* gallery */

let imgs=document.querySelectorAll(".slider img");

let g=0;

setInterval(()=>{

imgs.forEach(i=>i.style.display="none");

if(imgs[g]) imgs[g].style.display="block";

g=(g+1)%imgs.length;

},2000);

/* 10 unique reasons */

let reasons=[

"You bring positivity everywhere.",
"You always help others.",
"You make people smile.",
"You are kind and caring.",
"You inspire others.",
"You stay strong in tough times.",
"You make life fun.",
"You are thoughtful.",
"You brighten the day.",
"You deserve happiness."

];

let usedReasons=[];

function generateReason(){

if(usedReasons.length===reasons.length){
usedReasons=[];
}

let remaining=reasons.filter(r=>!usedReasons.includes(r));

let r=remaining[Math.floor(Math.random()*remaining.length)];

usedReasons.push(r);

document.getElementById("reason").innerText=r;

}

/* fireworks */

function fireworks(){

let canvas=document.getElementById("fireworks");
let ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

setInterval(()=>{

let x=Math.random()*canvas.width;
let y=Math.random()*canvas.height;

for(let i=0;i<20;i++){

ctx.beginPath();

ctx.arc(
x+Math.random()*50-25,
y+Math.random()*50-25,
3,
0,
Math.PI*2
);

ctx.fillStyle="hsl("+Math.random()*360+",100%,60%)";
ctx.fill();

}

},200);

}

/* floating hearts */

function hearts(){

setInterval(()=>{

let heart=document.createElement("div");

heart.className="heart";
heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),5000);

},400);

}

function restart(){
location.reload();
}