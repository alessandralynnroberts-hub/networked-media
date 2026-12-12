
const horrible = document.getElementById("horrible");
const annoying = document.getElementById("annoying");
const dead = document.getElementById("dead");

const video = document.getElementById("mothervid");

function updateMood() {
    let values = [
        horrible.value,
        annoying.value,
        dead.value
    ];

    let extremes = [
        Math.abs(values[0] - 50),
        Math.abs(values[1] - 50),
        Math.abs(values[2] - 50)
    ];

    let biggest = extremes.indexOf(Math.max(...extremes));

    video.style.display = "block";
if (biggest === 0 && values[0] < 50) {
    video.src = "/assets/annoyedwolf.mp4";
} else if (biggest === 1 && values[1] < 50) {
    video.src = "/assets/elephants.mov";
} else if (biggest === 2 && values[2] < 50) {
    video.style.display = "none";
    return;
} else {
    video.src = "/assets/otters.mov";
}

    video.load();
    video.play();
}

horrible.addEventListener("input", updateMood);
annoying.addEventListener("input", updateMood);
dead.addEventListener("input", updateMood);
