// JavaScript Document

const videoPart1 = [
    { src: "videos/y1.mp4", caption: "Youth: from and inspired by the motion picture" },
    { src: "videos/y2.mp4", caption: "Youth: we went to the fair together" },
    { src: "videos/y3.mp4", caption: "Youth: staying up till sunrise" },
    { src: "videos/y4.mp4", caption: "Youth: life is more than fittin in your jeans" },
];

const videoPart2 = [
    { src: "videos/a1.mp4", caption: "Adolescence: spent time yearning" },
    { src: "videos/a2.mp4", caption: "Adolescence: I don't know you anymore" },
    { src: "videos/a3.mp4", caption: "Adolescence: here's to the fools who dream" },
    { src: "videos/a4.mp4", caption: "Adolescence: if the city never sleeps, then that makes two" },
];

const videoPart3 = [
    { src: "videos/o1.mp4", caption: "Adulthood: one night stand" },
    { src: "videos/o2.mp4", caption: "Adulthood: practice makes perfect" },
    { src: "videos/o3.mp4", caption: "Adulthood: pretending or performing" },
    { src: "videos/o4.mp4", caption: "Adulthood: I don't really play much anymore" },
];

const musicTracks = [
	"sounds/music01.mp3",
	"sounds/music02.mp3",
	"sounds/music03.mp3"
];

const generateBtn = document.getElementById("generateBtn");
const titleText = document.getElementById("titleText"); // NEW
const player = document.getElementById("player");
const replayBtn = document.getElementById("replayBtn");

function picker(array) {
	const randomIndex = Math.floor(Math.random() * array.length);
	console.log("Random word:", array[randomIndex]);
	return array[randomIndex];
}

titleOverlay.addEventListener("click", buildVideo);
replayBtn.addEventListener("click", buildVideo);

let playlist = []; // creates an empty array
let currentIndex = 0;

function buildVideo() {
	//titleOverlay.style.display = "none"; // REMOVED
	titleOverlay.classList.add("playing"); // NEW
	player.classList.add("fullscreen");
	replayBtn.style.display = "none";
	
	if (bgMusic) {
		bgMusic.src = picker(musicTracks); // random music pick
		bgMusic.currentTime = 0;
		bgMusic.volume = 1;
		bgMusic.play().catch(err => {
			console.warn("Music play interrupted:", err);
		});
	}
	
		playlist = [
		picker(videoPart1),
		picker(videoPart2),
		picker(videoPart3),
		];
	
	currentIndex = 0;
	playCurrent();
}

function playCurrent() {
	const current = playlist[currentIndex]; // { src: "...", caption: "..." }
	titleText.textContent = current.caption;	
	
	player.src = current.src
	player.load();
	player.play().catch(err => {
		console.warn("Play interrupted (autoplay policy?):", err);
});
}

// Advance when a video ends
player.addEventListener("ended", () => {
	currentIndex++;
	if (currentIndex < playlist.length) {
		playCurrent();
	} else {
		console.log("All three parts finished.");
		fadeOutMusic();
		replayBtn.style.display = "block";
}
});

function fadeOutMusic() {
	if (!bgMusic) return;
	
	const fadeDuration = 3000; // total fade time in ms
	const steps = 30; // number of volume steps
	const stepTime = fadeDuration / steps;
	const volumeStep = bgMusic.volume / steps;
	
	const fadeInterval = setInterval(() => {
		// Reduce volume but never go below 0
		bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);
		
	if (bgMusic.volume <= 0.01) {
		bgMusic.volume = 0;
		bgMusic.pause();
		clearInterval(fadeInterval);
		}
	}, stepTime);
}