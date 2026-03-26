const dog = document.getElementById("dog");
const audio = document.getElementById("audio");
let isAwake = false;
let turnInterval = null;
let currentTurn = "right";

dog.addEventListener("click", () => {
	if (!isAwake) {
		dog.src = "Assets/dog.webp";
		audio.src = "Assets/dog.oga";
		audio.play();
		isAwake = true;
		dog.classList.add("awake", "turn-right");
		startTurning();
	} else {
		dog.src = "Assets/sleepingDog.gif";
		audio.src = "Assets/sleepingDog.oga";
		audio.play();
		isAwake = false;
		stopTurning();
		dog.classList.remove("awake", "turn-left", "turn-right");
	}
});

function startTurning() {
	turnInterval = setInterval(() => {
		if (currentTurn === "right") {
			dog.classList.remove("turn-right");
			dog.classList.add("turn-left");
			currentTurn = "left";
		} else {
			dog.classList.remove("turn-left");
			dog.classList.add("turn-right");
			currentTurn = "right";
		}
	}, 500);
}

function stopTurning() {
	clearInterval(turnInterval);
	turnInterval = null;
}
