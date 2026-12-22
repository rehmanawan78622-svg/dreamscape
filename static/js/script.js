
const romanNumerals = [
  "XII", "I", "II", "III", "IV", "V",
  "VI", "VII", "VIII", "IX", "X", "XI"
];

const roman = document.getElementById("roman");

if (roman) {
  roman.innerHTML = "";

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
}

function updateClock() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());

  const get = type =>
    Number(parts.find(p => p.type === type).value);

  const hours = get("hour");
  const minutes = get("minute");
  const seconds = get("second");

  const hourHand = document.getElementById("hour");
  const minuteHand = document.getElementById("minute");
  const secondHand = document.getElementById("second");

  if (hourHand) {
    hourHand.style.transform =
      `translateX(-50%) rotate(${(hours % 12) * 30 + minutes * 0.5}deg)`;
  }

  if (minuteHand) {
    minuteHand.style.transform =
      `translateX(-50%) rotate(${minutes * 6 + seconds * 0.1}deg)`;
  }

  if (secondHand) {
    secondHand.style.transform =
      `translateX(-50%) rotate(${seconds * 6}deg)`;
  }

  const dateElement = document.getElementById("date");

  if (dateElement) {
    dateElement.textContent =
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Karachi",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      }).format(new Date());
  }
}

const quotes = [
  "Your dreams are your universe.",
  "Create a life that feels like magic.",
  "The stars shine even in darkness.",
  "Every moment is a new beginning.",
  "Your imagination has no limits."
];

function newQuote() {
  const quote = document.getElementById("quote");

  if (quote) {
    const random = Math.floor(Math.random() * quotes.length);
    quote.textContent = '"' + quotes[random] + '"';
  }
}

updateClock();
setInterval(updateClock, 1000);
