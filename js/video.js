var video;

// Page load: get the video element, turn off autoplay and looping
window.addEventListener("load", function() {
	console.log("Good job opening the window");
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	console.log("Autoplay is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);
});

// Play: play the video and update the volume information
document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
	document.querySelector("#volume").innerHTML = Math.round(video.volume * 100) + "%";
});

// Pause
document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause();
});

// Slow down: 10% slower each click
document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate = video.playbackRate * 0.9;
	console.log("New speed is " + video.playbackRate);
});

// Speed up: the exact reverse of slow down (divide by 0.9)
document.querySelector("#faster").addEventListener("click", function() {
	video.playbackRate = video.playbackRate / 0.9;
	console.log("New speed is " + video.playbackRate);
});

// Skip ahead 10 seconds; if that goes past the end, go back to the start
document.querySelector("#skip").addEventListener("click", function() {
	if (video.currentTime + 10 >= video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime = video.currentTime + 10;
	}
	console.log("Current location is " + video.currentTime);
});

// Mute / unmute and update the button text
document.querySelector("#mute").addEventListener("click", function() {
	if (video.muted) {
		video.muted = false;
		this.innerHTML = "Mute";
	} else {
		video.muted = true;
		this.innerHTML = "Unmute";
	}
	console.log("Muted is " + video.muted);
});

// Volume slider: change the volume and update the volume information
document.querySelector("#slider").addEventListener("input", function() {
	video.volume = this.value / 100;
	document.querySelector("#volume").innerHTML = this.value + "%";
	console.log("Volume is " + this.value + "%");
});

// Old School: use the existing oldSchool class from the CSS
document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

// Original: remove the oldSchool class
document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});
