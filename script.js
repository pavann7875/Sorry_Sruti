function showLove(){

document.getElementById("message").innerHTML="❤️ Thank You Sruti ❤️<br>I Promise I'll Never Hurt You Again 🌹";

}

function createHeart(){

let heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=Math.random()*40+20+"px";

heart.style.animationDuration=Math.random()*5+5+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,250);