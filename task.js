const football=document.getElementById("football-icon")
const handBall=document.getElementById("handball-icon")

football.addEventListener("click",function(){
    football.classList.add("active");
    handBall.classList.remove("active");
    changeSport("football")
})

handBall.addEventListener("click",function(){
    handBall.classList.add("active");
    football.classList.remove("active");
    changeSport("handball")  
})

const sports = {
    football: {
        title: "Football",
        desc: "Football is the world's most popular sport, bringing together skill, teamwork, and unforgettable moments. Every match delivers excitement, passion, and the thrill of competition.",
        sign: "⭐Featured: Championship Matches",
        image: "89.png"
    },

    handball: {
        title: "Handball",
        desc: "Handball is an exciting and dynamic sport that showcases speed, precision, and teamwork. Every game is packed with powerful shots, fast breaks, and unforgettable moments that keep fans on the edge of their seats.",
        sign: "⭐ Featured: Elite Handball Tournaments",
        image: "55.png"
    }
};


function changeSport(sport) {
    title.textContent = sports[sport].title;
    describe.textContent = sports[sport].desc;
    sign.textContent = sports[sport].sign;
    image.src = sports[sport].image;

if (sport === "handball") {
    image.classList.add("handball-image");
} else {
    image.classList.remove("handball-image");
}
}

const videobutton =document.getElementById("play-btn")

videobutton.addEventListener("click",function(){
    window.open("https://www.fifa.com/ar/tournaments/mens/worldcup/canadamexicousa2026/articles/australia-egypt-match-report-highlights-ar?utm_source=chatgpt.com","_blank")
})

const footballbtn =document.getElementById("nue-btn")

footballbtn.addEventListener("click",function(){
    window.open("https://www.fifa.com/ar/watch/6h7vSnvtztK8PEvV5Ry9Gm?searchOverlay=1&utm_source=chatgpt.com","_blank")
})

const playbtn =document.getElementById("ir-btn")

playbtn.addEventListener("click",function(){
    window.open("https://www.fifa.com/ar/watch/4h74CcFsYuSUjg53SPcBvi?utm_source=chatgpt.com","_blank")
})



document.getElementById("login").addEventListener("click", function () {
 window.location.href = "login.html";
});
