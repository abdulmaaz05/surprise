// ===============================
// FLOATING HEARTS ❤️
// ===============================


const heartContainer =
document.querySelector(".heart-container");


function createHeart(){


if(!heartContainer) return;


let heart =
document.createElement("span");


heart.innerHTML="❤️";


heart.style.left =
Math.random()*100+"vw";


heart.style.fontSize =
Math.random()*25+15+"px";


heart.style.animationDuration =
Math.random()*5+5+"s";


heartContainer.appendChild(heart);



setTimeout(()=>{

heart.remove();

},10000);



}


setInterval(createHeart,500);








// ===============================
// CURSOR HEART EFFECT 💖
// ===============================


document.addEventListener(
"mousemove",
(e)=>{


let heart =
document.createElement("span");


heart.innerHTML="💗";


heart.style.position="fixed";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.pointerEvents="none";

heart.style.fontSize="15px";

heart.style.zIndex="999";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},800);



});









// ===============================
// LOVE YEARS COUNTER ⏳
// ===============================


let yearElement =
document.getElementById("years");



if(yearElement){


let start = 2015;

let now = new Date().getFullYear();

let years = now-start;



let count=0;


let timer=setInterval(()=>{


yearElement.innerHTML=count;


count++;


if(count>years){

clearInterval(timer);

}


},150);



}









// ===============================
// SCROLL ANIMATION 🎬
// ===============================


const animateItems =
document.querySelectorAll(
".card,.story-card,.chapter-card,.dream-card"
);



function reveal(){


animateItems.forEach(item=>{


let position =
item.getBoundingClientRect().top;


if(position <
window.innerHeight-100){


item.style.opacity="1";

item.style.transform=
"translateY(0)";


}


});


}



animateItems.forEach(item=>{


item.style.opacity="0";

item.style.transform=
"translateY(80px)";


item.style.transition=
"1s";


});



window.addEventListener(
"scroll",
reveal
);


reveal();









// ===============================
// GALLERY LIGHTBOX 📸
// ===============================


const galleryImages =
document.querySelectorAll(
".memory-box img"
);


const lightbox =
document.querySelector(".lightbox");


const lightboxImg =
document.querySelector(
".lightbox img"
);



galleryImages.forEach(img=>{


img.onclick=()=>{


if(lightbox){


lightbox.style.display="flex";


lightboxImg.src =
img.src;


}


}



});




if(lightbox){


lightbox.onclick=()=>{


lightbox.style.display="none";


};


}









// ===============================
// LETTER OPEN EFFECT 💌
// ===============================


const envelopes =
document.querySelectorAll(
".envelope"
);



envelopes.forEach(env=>{


env.onclick=()=>{


env.style.transform=
"rotateX(180deg)";


};


});









// ===============================
// SMOOTH NAVIGATION
// ===============================


document.querySelectorAll(
"a[href^='#']"
)
.forEach(link=>{


link.onclick=function(e){


e.preventDefault();


document.querySelector(
this.getAttribute("href")
)
.scrollIntoView({

behavior:"smooth"

});


};


});









// ===============================
// PROPOSAL HEART BLAST ❤️
// ===============================


const proposal =
document.querySelector(
".proposal-section"
);



let blastDone=false;



window.addEventListener(
"scroll",
()=>{


if(!proposal) return;



let pos =
proposal.getBoundingClientRect().top;



if(pos < window.innerHeight-200
&& !blastDone){


blastDone=true;



for(let i=0;i<40;i++){


let h =
document.createElement("div");


h.innerHTML="❤️";


h.style.position="absolute";

h.style.left="50%";

h.style.top="50%";

h.style.fontSize="25px";



let x =
(Math.random()-0.5)*500;


let y =
(Math.random()-0.5)*500;



h.animate([

{

transform:"translate(0,0)",

opacity:1

},

{

transform:
`translate(${x}px,${y}px)`,

opacity:0

}

],{

duration:2000

});



proposal.appendChild(h);



setTimeout(()=>{

h.remove();

},2000);



}


}



});








// ===============================
// PAGE LOAD EFFECT ✨
// ===============================


window.onload=()=>{


document.body.style.opacity="0";


setTimeout(()=>{


document.body.style.transition="1s";

document.body.style.opacity="1";


},200);



};