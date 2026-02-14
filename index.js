const card = document.getElementById("card");

function openCard(){
    card.classList.add("open");
}

function closeCard(){
    card.classList.remove("open");
}

// Floating hearts animation
setInterval(()=>{
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (Math.random()*20 + 10) + "px";
    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },5000);

},500);