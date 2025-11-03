const diveButton = document.getElementById("diveButton");
const surfaceVideo = document.getElementById("surfaceVideo");
const surfaceOverlay = document.getElementById("surfaceOverlay");
const deepVideo = document.getElementById("deepVideo");
const deepOverlay = document.getElementById("deepOverlay");
const dolphin = document.getElementById("dolphin");
const fish = document.getElementById("fish");
const anatomyOverlay = document.getElementById("anatomyOverlay");
const anatomyImage = document.getElementById("anatomyImage");
const animalText = document.getElementById("animalText");
const backButton = document.getElementById("backButton");

// ===== Dive transition =====
diveButton.addEventListener("click", () => {
  diveButton.disabled = true;
  surfaceVideo.classList.add("fadeOut");
  surfaceOverlay.classList.add("fadeOut");

  setTimeout(() => {
    surfaceVideo.style.display = "none";
    surfaceOverlay.style.display = "none";
    deepVideo.classList.add("fadeIn");
    deepVideo.style.display = "block";
    deepVideo.play();
    deepOverlay.classList.remove("hidden");
  }, 1200);
});

// ===== Anatomy popup =====
dolphin.addEventListener("click", () => {
  anatomyOverlay.classList.remove("hidden");
  anatomyImage.src = "animal1inside.png";
  animalText.textContent = "This dolphin thrives in the twilight zone, navigating through sonar echoes.";
  deepVideo.pause();
});
fish.addEventListener("click", () => {
  anatomyOverlay.classList.remove("hidden");
  anatomyImage.src = "animal2inside.png";
  animalText.textContent = "This abyssal fish glows with bioluminescence, luring prey in the deep.";
  deepVideo.pause();
});
backButton.addEventListener("click", () => {
  anatomyOverlay.classList.add("hidden");
  deepVideo.play();
});

// ===== Randomize creatures =====
window.addEventListener("load", () => {
  document.querySelectorAll(".swim").forEach(c => {
    const randY = Math.random() * 60 + 10;
    const randDelay = Math.random() * 5;
    c.style.top = `${randY}%`;
    c.style.animationDelay = `${randDelay}s`;
  });
});

// ===== Light follows mouse =====
document.addEventListener("mousemove", (e) => {
  const light = document.querySelector(".light");
  const x = e.clientX / window.innerWidth * 100;
  const y = e.clientY / window.innerHeight * 100;
  light.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.15), transparent 70%)`;
});

// ===== Narrative Text System =====
const narrativeLines = [
  "Depth: 120m — sunlight fades.",
  "Echoes ripple through the blue.",
  "You drift where silence begins.",
  "Bioluminescence flickers in the dark.",
  "A pulse — the ocean breathes with you."
];
const narrativeLine = document.getElementById("narrativeLine");
let currentLine = 0;
function showNextLine() {
  narrativeLine.classList.remove("active");
  setTimeout(() => {
    narrativeLine.textContent = narrativeLines[currentLine];
    narrativeLine.classList.add("active");
    currentLine = (currentLine + 1) % narrativeLines.length;
  }, 500);
}
setInterval(showNextLine, 6000);
showNextLine();

// ===== CLICK RIPPLE EFFECT =====
document.addEventListener("click", (e) => {
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 2000);
});

// ===== CLICK BUBBLE EFFECT =====
deepOverlay.addEventListener("click", (e) => {
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.style.left = e.clientX + "px";
  bubble.style.top = e.clientY + "px";
  deepOverlay.appendChild(bubble);
  setTimeout(() => bubble.remove(), 6000);
});

// ===== TITLE FLOAT EFFECT =====
document.addEventListener("mousemove", (e) => {
  const title = document.querySelector(".title");
  const subtitle = document.querySelector(".subtitle");
  const dx = (e.clientX / window.innerWidth - 0.5) * 30;
  const dy = (e.clientY / window.innerHeight - 0.5) * 20;
  title.style.transform = `translate(${dx}px, ${dy}px)`;
  subtitle.style.transform = `translate(${dx/2}px, ${dy/2}px)`;
});

// ===== Creature reaction =====
document.querySelectorAll(".creature").forEach(c => {
  c.addEventListener("click", () => {
    c.style.animationPlayState = "paused";
    c.style.filter = "drop-shadow(0 0 30px #00e5ff)";
    setTimeout(() => {
      c.style.animationPlayState = "running";
      c.style.filter = "";
    }, 2000);
  });
});
