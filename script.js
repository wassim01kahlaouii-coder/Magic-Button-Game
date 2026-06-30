let messages = [
    "You are awesome 😎",
    "Keep going 🚀",
    "Hello genius 🧠",
    "You just activated magic ✨",
    "JavaScript is fun 🎮"
];

function magic(){

    let randomIndex = Math.floor(Math.random() * messages.length);

    document.getElementById("text").innerHTML = messages[randomIndex];

    document.body.style.backgroundColor =
        "rgb(" + Math.random()*255 + "," + Math.random()*255 + "," + Math.random()*255 + ")";

}