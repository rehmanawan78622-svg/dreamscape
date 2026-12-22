const romanNumerals = [
  "XII", "I", "II", "III", "IV", "V",
  "VI", "VII", "VIII", "IX", "X", "XI"
];

const roman = document.getElementById("roman");

romanNumerals.forEach((number, i) => {
  const angle = i * 30 * Math.PI / 180;
  const x = 50 + 39 * Math.sin(angle);
  const y = 50 - 39 * Math.cos(angle);

  const element = document.createElement("span");
  element.className = "number";
  element.textContent = number;
  element.style.left = x + "%";
  element.style.top = y + "%";
  roman.appendChild(element);
});

function updateClock() {
  const now = new Date();

  const time = new Date(
    now.toLocaleString("en-US", {
      timeZone: "Asia/Karachi"
    })
  );

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  document.getElementById("second").style.transform =
    `translateX(-50%) rotate(${seconds * 6}deg)`;

  document.getElementById("minute").style.transform =
    `translateX(-50%) rotate(${minutes * 6 + seconds * 0.1}deg)`;

  document.getElementById("hour").style.transform =
    `translateX(-50%) rotate(${hours * 30 + minutes * 0.5}deg)`;

  document.getElementById("date").textContent =
    time.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
}

const quotes = [
  "Your dreams are your universe.",
  "Create a life that feels like magic.",
  "The stars shine even in darkness.",
  "Every moment is a new beginning.",
  "Your imagination has no limits."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent =
    '"' + quotes[random] + '"';
}

updateClock();
setInterval(updateClock, 1000);
