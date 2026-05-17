document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('button');
    const hyperlink = document.getElementById('hyperlink');

    button.addEventListener('click', startRickroll);
    hyperlink.addEventListener('click', changeVideo);
});

function startRickroll() {
    document.getElementById("button").classList.add("hidden");
    document.getElementById("counter").classList.remove("hidden");
    document.getElementById("rickVideo").classList.remove("hidden");
    document.getElementById("rickrollText").classList.remove("hidden");
    document.getElementById("hyperlink").classList.remove("hidden");
    document.getElementById("rickVideo").play();
    incrementCounter();
    updateCounter();
}

function incrementCounter() {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "increment_counter.php", true);
    xhr.send();
}

function updateCounter() {
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function() {
        if (xhr.readyState == 4 && xhr.status == 200) {
            document.getElementById("count").innerText = xhr.responseText;
        }
    };
    xhr.open("GET", "get_counter.php", true);
    xhr.send();
}

function changeVideo() {
    var video = document.getElementById("rickVideo");
    video.pause();
    video.src = "rick1.mp4";
    video.load();
    video.play();

    document.getElementById("rickrollText").innerText = "You never learn, do you? Get wreckrolled";
    document.getElementById("hyperlink").innerText = "(actual link)";
    document.getElementById("hyperlink").onclick = function() {
        window.open("https://github.com/yousif51811/NARR", "_blank");
    };
}