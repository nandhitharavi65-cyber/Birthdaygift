// PLANE VARIABLES
let planeSpeed = 0;
let planeAltitude = 0;
let planeInterval;


let keys = {};
let gameLoop;

document.addEventListener("keydown", e => keys[e.code] = true);
document.addEventListener("keyup", e => keys[e.code] = false);

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function win() {
  clearInterval(gameLoop);
  show("win");

  const earphoneMsg = document.getElementById("earphoneMsg");
  const audio = document.getElementById("voiceNote");

  // Show earphone message AFTER birthday message
  setTimeout(() => {
    earphoneMsg.style.display = "block";
  }, 2000);

  // Play voice AFTER earphone message
  setTimeout(() => {
    audio.play();
  }, 4000);
}



// ---------------- CAR GAME ----------------

function startCar() {
  clearInterval(gameLoop);
  keys = {};
  show("carGame");

  const car = document.getElementById("car");
  const road = document.getElementById("road");
  const stats = document.getElementById("carStats");

  road.querySelectorAll(".obstacle").forEach(o => o.remove());

  let pos = 140;
  let speed = 0;
  let distance = 0;

  gameLoop = setInterval(() => {
    if (keys["ArrowUp"]) speed += 0.1;
    if (keys["ArrowDown"]) speed -= 0.15;

    speed = Math.max(0, Math.min(speed, 6));

    if (keys["ArrowLeft"]) pos -= 4;
    if (keys["ArrowRight"]) pos += 4;

    pos = Math.max(10, Math.min(260, pos));
    car.style.left = pos + "px";

    distance += speed;
    stats.innerText =
  `Speed: ${speed.toFixed(1)} | Distance: ${Math.floor(distance)}m / 1000m` +
  (distance > 850 ? " 🔥 Almost there!" : "");


    if (Math.random() < 0.03) {
      const obs = document.createElement("div");
      obs.className = "obstacle";
      obs.innerText = "🚧";
      obs.style.left = Math.random() * 260 + "px";
      road.appendChild(obs);
    }

    road.querySelectorAll(".obstacle").forEach(o => {
      o.style.top = o.offsetTop + speed + 2 + "px";

      if (o.offsetTop > 350 && Math.abs(o.offsetLeft - pos) < 30) {
        clearInterval(gameLoop);
        startCar();
      }

      if (o.offsetTop > 420) o.remove();
    });

    if (distance >= 1000) win();
  }, 30);
}

// ---------------- FLIGHT GAME ----------------

function startFlight() {
  clearInterval(gameLoop);
  keys = {};
  show("flightGame");

  const plane = document.getElementById("plane");
  const sky = document.getElementById("sky");
  const stats = document.getElementById("flightStats");

  sky.querySelectorAll(".obstacle").forEach(o => o.remove());

  let pos = 140;
  let speed = 0;
  let altitude = 0;

  gameLoop = setInterval(() => {
   if (keys["ArrowUp"]) speed += 5;   // Accelerate
   if (keys["ArrowDown"]) speed -= 5; // Slow down
   speed = Math.max(0, speed);        // Prevent negative speed

    if (keys["ArrowLeft"]) pos -= 3;
    if (keys["ArrowRight"]) pos += 3;

    pos = Math.max(10, Math.min(260, pos));
    plane.style.left = pos + "px";

    if (speed > 5) altitude += speed;

    stats.innerText =
  `Speed: ${speed.toFixed(1)} | Altitude: ${Math.floor(altitude)} ft / 3000 ft` +
  (altitude > 2400 ? " ✈️ Hold steady!" : "");


    if (Math.random() < 0.025) {
      const bird = document.createElement("div");
      bird.className = "obstacle";
      bird.innerText = "🐦";
      bird.style.left = Math.random() * 260 + "px";
      sky.appendChild(bird);
    }

    sky.querySelectorAll(".obstacle").forEach(o => {
      o.style.top = o.offsetTop + 3 + "px";

      if (o.offsetTop > 200 && Math.abs(o.offsetLeft - pos) < 30) {
        altitude -= 300;
      }

      if (o.offsetTop > 420) o.remove();
    });

    if (altitude >= 1800) win();
  }, 30);
}
