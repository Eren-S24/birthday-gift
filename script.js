const music = 
document.getElementById("birthdayMusic");
const musicBtn = 
document.getElementById("musicBtn"); 
musicBtn.addEventListener("click", function() {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "\u23F8 Pause Music"; 
    }
    else {
        music.pause();
        musicBtn.textContent = "\u266B Play Music";
    }
});
function showPage(number) {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "none";
    document.getElementById("page3").style.display = "none";
    document.getElementById("page4").style.display = "none";
    document.getElementById("page" + number).style.display = "block";
}
function playMusic(){
    document.getElementById("music").play();
}