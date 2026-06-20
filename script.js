const trackList = [
    {
        name: "Lost in the City",
        artist: "Alan Walker Style",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        name: "Summer Breeze",
        artist: "Chill Beats",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        name: "Cybernetic Dream",
        artist: "Synthwave Lord",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    }
];

let currentIdx = 0;
let isPlaying = false;
const audioObj = new Audio();

const titleText = document.getElementById("track-name");
const artistText = document.getElementById("track-artist");
const playBtn = document.getElementById("play-btn");
const pBar = document.getElementById("progress-bar");
const cTimeDisplay = document.getElementById("current-time");
const durDisplay = document.getElementById("total-duration");
const volSlider = document.getElementById("volume-slider");

function loadTrack(index) {
    currentIdx = index;
    audioObj.src = trackList[currentIdx].url;
    titleText.innerText = trackList[currentIdx].name;
    artistText.innerText = trackList[currentIdx].artist;
    
    pBar.value = 0;
    cTimeDisplay.innerText = "0:00";
    durDisplay.innerText = "0:00";

    setupPlaylistUI();
}

function togglePlay() {
    if (isPlaying) {
        audioObj.pause();
        playBtn.innerHTML = "&#9654;";
        isPlaying = false;
    } else {
        audioObj.play();
        playBtn.innerHTML = "&#9208;";
        isPlaying = true;
    }
}

function playNext() {
    currentIdx++;
    if (currentIdx >= trackList.length) {
        currentIdx = 0;
    }
    loadTrack(currentIdx);
    if (isPlaying) audioObj.play();
}

function playPrev() {
    currentIdx--;
    if (currentIdx < 0) {
        currentIdx = trackList.length - 1;
    }
    loadTrack(currentIdx);
    if (isPlaying) audioObj.play();
}

audioObj.addEventListener("timeupdate", () => {
    if (audioObj.duration) {
        const pct = (audioObj.currentTime / audioObj.duration) * 100;
        pBar.value = pct;
        
        let curMins = Math.floor(audioObj.currentTime / 60);
        let curSecs = Math.floor(audioObj.currentTime % 60);
        if (curSecs < 10) curSecs = "0" + curSecs;
        cTimeDisplay.innerText = `${curMins}:${curSecs}`;

        let durMins = Math.floor(audioObj.duration / 60);
        let durSecs = Math.floor(audioObj.duration % 60);
        if (durSecs < 10) durSecs = "0" + durSecs;
        durDisplay.innerText = `${durMins}:${durSecs}`;
    }
});

pBar.addEventListener("input", () => {
    if (audioObj.duration) {
        audioObj.currentTime = (pBar.value / 100) * audioObj.duration;
    }
});

function changeVolume() {
    audioObj.volume = volSlider.value;
}

audioObj.addEventListener("ended", () => {
    playNext();
});

function setupPlaylistUI() {
    const listContainer = document.getElementById("playlist-items");
    listContainer.innerHTML = "";
    
    trackList.forEach((track, i) => {
        const li = document.createElement("li");
        li.innerText = `${track.name} - ${track.artist}`;
        if (i === currentIdx) {
            li.classList.add("active-track");
        }
        li.addEventListener("click", () => {
            loadTrack(i);
            audioObj.play();
            playBtn.innerHTML = "&#9208;";
            isPlaying = true;
        });
        listContainer.appendChild(li);
    });
}

loadTrack(currentIdx);