 // =================================
// EDIT YOUR BIRTHDAY DETAILS HERE
// =================================

const INVITE = {
  name: "RAVISHA",
  age: 10,

  // Date format: YYYY-MM-DD
  date: "2026-12-26",
  time: "19:00",

  displayTime: "7:00 PM Onwards",

  venue: "Panchsheel Greens 2",
  address: "A-4, 2506",

  // Google Maps search will use this address
  mapAddress: "Panchsheel Greens 2, A-4, 2506",

  // Enter WhatsApp number with country code.
  // Example format: 91XXXXXXXXXX
  whatsappNumber: "918969650121"
};

// =================================
// DATE AND VENUE
// =================================

const eventDate = new Date(`${INVITE.date}T${INVITE.time}:00`);

const readableDate = eventDate.toLocaleDateString("en-IN", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric"
});

document.getElementById("dateText").textContent = readableDate;
document.getElementById("timeText").textContent = INVITE.displayTime;
document.getElementById("venueText").textContent =
  `${INVITE.venue}, ${INVITE.address}`;

document.getElementById("locationName").textContent = INVITE.venue;
document.getElementById("locationAddress").textContent = INVITE.address;

// =================================
// GOOGLE MAPS
// =================================

const mapURL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(INVITE.mapAddress);

document.getElementById("mapLink").href = mapURL;

// =================================
// COUNTDOWN
// =================================

function updateCountdown() {
  const now = new Date();
  const difference = eventDate - now;

  if (difference <= 0) {
    document.getElementById("countMessage").textContent =
      "The birthday celebration day is here! 🎉";

    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// =================================
// BIRTHDAY CALENDAR
// =================================

function createCalendar() {
  const year = eventDate.getFullYear();
  const month = eventDate.getMonth();
  const selectedDay = eventDate.getDate();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const grid = document.getElementById("calendarGrid");
  const monthTitle = document.getElementById("calendarMonth");

  monthTitle.textContent = eventDate.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric"
  });

  grid.innerHTML = "";

  ["S", "M", "T", "W", "T", "F", "S"].forEach(day => {
    const span = document.createElement("span");
    span.textContent = day;
    span.className = "day-name";
    grid.appendChild(span);
  });

  for (let i = 0; i < firstDay; i++) {
    grid.appendChild(document.createElement("span"));
  }

  for (let day = 1; day <= totalDays; day++) {
    const span = document.createElement("span");
    span.textContent = day;

    if (day === selectedDay) {
      span.className = "event-day";
      span.title = "Birthday Celebration!";
    }

    grid.appendChild(span);
  }
}

createCalendar();

// =================================
// GOOGLE CALENDAR EVENT
// =================================

const endDate = new Date(eventDate.getTime() + 3 * 60 * 60 * 1000);

function formatGoogleDate(date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

const calendarURL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=" + encodeURIComponent(`${INVITE.name}'s ${INVITE.age}th Birthday`) +
  "&dates=" + formatGoogleDate(eventDate) + "/" + formatGoogleDate(endDate) +
  "&details=" + encodeURIComponent("Come celebrate and make beautiful memories!") +
  "&location=" + encodeURIComponent(INVITE.mapAddress);

document.getElementById("calendarLink").href = calendarURL;

// =================================
// WHATSAPP RSVP
// =================================

const message =
  `Hello! I would love to attend ${INVITE.name}'s birthday celebration on ${readableDate} at ${INVITE.displayTime}. 🎉`;

const whatsappURL =
  "https://wa.me/" +
  INVITE.whatsappNumber +
  "?text=" +
  encodeURIComponent(message);

document.getElementById("whatsappLink").href = whatsappURL;

// =================================
// CONFETTI SURPRISE
// =================================

function celebrate() {
  const symbols = ["🎉", "✨", "💖", "⭐", "🎈", "🎊"];

  for (let i = 0; i < 45; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.animationDuration = (2 + Math.random() * 3) + "s";

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 5000);
  }
}

document.getElementById("magicBtn").addEventListener("click", celebrate);

// =================================
// COPY INVITATION
// =================================

document.querySelector(".ticket").addEventListener("click", () => {
  const text =
    `You're invited to ${INVITE.name}'s birthday on ${readableDate}, ${INVITE.displayTime}, at ${INVITE.mapAddress}!`;

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => alert("Invitation copied! 🎉"))
      .catch(() => alert(text));
  } else {
    alert(text);
  }
});
// BACKGROUND BIRTHDAY MUSIC

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

bgMusic.volume = 0.5;

musicBtn.addEventListener("click", async () => {

    try {

        if (bgMusic.paused) {

            await bgMusic.play();

            musicBtn.textContent = "🔊 MUSIC ON";

        } else {

            bgMusic.pause();

            musicBtn.textContent = "🎵 PLAY MUSIC";
        }

    } catch (error) {

        console.error("Music Error:", error);

    }

});