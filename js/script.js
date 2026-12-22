
// Change this deadline to your actual registration closing date and time.
const REGISTRATION_DEADLINE = "2027-01-20T23:59:00+05:30";

// Event details and team-size restrictions
const events = [
  {
    id: "paper",
    name: "Paper Presentation",
    category: "Technical",
    description: "Present your ideas, research and innovations with confidence.",
    mode: "Team event",
    team: "2–4 members",
    min: 2,
    max: 4,
    icon: "✦"
  },
  {
    id: "debug",
    name: "Debugging",
    category: "Technical",
    description: "Track down the bugs, think logically and crack the challenge.",
    mode: "Individual",
    team: "Solo participation",
    min: 1,
    max: 1,
    icon: "⌘"
  },
  {
    id: "web",
    name: "Web Design Challenge",
    category: "Technical",
    description: "Turn a creative concept into an engaging digital experience.",
    mode: "Team event",
    team: "1–2 members",
    min: 1,
    max: 2,
    icon: "◇"
  },
  {
    id: "techquiz",
    name: "Tech Quiz",
    category: "Technical",
    description: "Put your technology knowledge and quick thinking to the test.",
    mode: "Team event",
    team: "2 members",
    min: 2,
    max: 2,
    icon: "⌁"
  },
  {
    id: "connection",
    name: "Connection",
    category: "Non-Technical",
    description: "Connect the clues, spot the pattern and find the answer.",
    mode: "Team event",
    team: "2 members",
    min: 2,
    max: 2,
    icon: "◎"
  },
  {
    id: "treasure",
    name: "Treasure Hunt",
    category: "Non-Technical",
    description: "Follow the clues, solve puzzles and find the treasure.",
    mode: "Team event",
    team: "2–4 members",
    min: 2,
    max: 4,
    icon: "✧"
  },
  {
    id: "generalquiz",
    name: "General Quiz",
    category: "Non-Technical",
    description: "Showcase your awareness, memory and all-round knowledge.",
    mode: "Team event",
    team: "2 members",
    min: 2,
    max: 2,
    icon: "✳"
  },
  {
    id: "adzap",
    name: "Ad-Zap",
    category: "Non-Technical",
    description: "Create an unforgettable advertisement on the spot.",
    mode: "Team event",
    team: "2–4 members",
    min: 2,
    max: 4,
    icon: "◈"
  }
];

// EVENT DISPLAY
const grid = document.getElementById("eventGrid");

function renderEvents(category = "All") {
  const shown = events.filter(event =>
    category === "All" || event.category === category
  );

  grid.innerHTML = shown.map(event => `
    <article class="event-card">
      <div class="card-top">
        <span class="event-icon">${event.icon}</span>
        <span class="event-category">${event.category}</span>
      </div>
      <h3>${event.name}</h3>
      <p>${event.description}</p>
      <div class="card-meta">
        <span>${event.mode}</span>
        <span>${event.team}</span>
      </div>
      <button class="card-register" type="button"
        data-event-id="${event.id}">
        Register for this event <span>↗</span>
      </button>
    </article>
  `).join("");
}

renderEvents();

// EVENT FILTERS
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");
    renderEvents(button.dataset.filter);
  });
});

// COUNTDOWN
const deadline = new Date(REGISTRATION_DEADLINE).getTime();
const countdown = document.querySelector(".countdown");

function updateCountdown() {
  const remaining = deadline - Date.now();

  if (!Number.isFinite(deadline) || remaining <= 0) {
    countdown.innerHTML = `
      <div class="time">
        <strong>00</strong>
        <small>REGISTRATION CLOSED</small>
      </div>`;
    return;
  }

  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };

  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent =
      String(value).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// REGISTRATION ELEMENTS
const modal = document.getElementById("registrationModal");
const form = document.getElementById("registrationForm");
const feedback = document.getElementById("formFeedback");

const teamSizeInput = document.getElementById("teamSize");
const teamSizeHint = document.getElementById("teamSizeHint");
const memberNamesContainer =
  document.getElementById("memberNameFields");

let selectedEvent = null;

// GENERATE INDIVIDUAL MEMBER NAME FIELDS
function generateMemberFields(size) {
  if (!memberNamesContainer) return;

  memberNamesContainer.innerHTML = "";

  for (let i = 1; i <= size; i++) {
    const label = document.createElement("label");
    label.textContent = `Team Member ${i} Name`;

    const input = document.createElement("input");
    input.type = "text";
    input.name = `member${i}`;
    input.placeholder = `Enter team member ${i} name`;
    input.required = true;
    input.autocomplete = "off";

    label.appendChild(input);
    memberNamesContainer.appendChild(label);
  }
}

// VALIDATE TEAM SIZE AND DISPLAY MEMBER FIELDS
function updateTeamSize() {
  if (!selectedEvent || !teamSizeInput) return;

  const size = Number(teamSizeInput.value);
  const min = selectedEvent.min;
  const max = selectedEvent.max;

  teamSizeInput.setCustomValidity("");

  if (!Number.isInteger(size) || size < min) {
    teamSizeHint.textContent =
      `Minimum team size for this event is ${min}.`;

    teamSizeInput.setCustomValidity(
      `Please enter at least ${min} team member(s).`
    );

    generateMemberFields(min);
    return;
  }

  if (size > max) {
    teamSizeHint.textContent =
      `Maximum team size available for ${selectedEvent.name} is ${max} member(s).`;

    teamSizeInput.setCustomValidity(
      `This event allows a maximum of ${max} member(s).`
    );

    generateMemberFields(max);
    return;
  }

  teamSizeHint.textContent =
    `Allowed team size: ${min} to ${max} member(s).`;

  generateMemberFields(size);
}

// OPEN REGISTRATION FORM
function openForm(eventId) {
  selectedEvent = events.find(event => event.id === eventId);

  if (!selectedEvent) return;

  form.reset();

  document.getElementById("selectedEvent").textContent =
    `${selectedEvent.name} · ${selectedEvent.category} · ${selectedEvent.team}`;

  feedback.textContent = "";
  feedback.className = "form-feedback";

  if (teamSizeInput) {
    teamSizeInput.min = selectedEvent.min;
    teamSizeInput.max = selectedEvent.max;
    teamSizeInput.value = selectedEvent.min;

    // Fixed-size events cannot change their team size.
    teamSizeInput.readOnly =
      selectedEvent.min === selectedEvent.max;
  }

  updateTeamSize();

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  modal.querySelector("input").focus();
}

// TEAM SIZE LISTENER
if (teamSizeInput) {
  teamSizeInput.addEventListener("input", updateTeamSize);
}

// OPEN AND CLOSE MODAL
function closeForm() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  selectedEvent = null;
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-event-id]");

  if (button) {
    openForm(button.dataset.eventId);
  }
});

document.getElementById("closeModal")
  .addEventListener("click", closeForm);

modal.addEventListener("click", event => {
  if (event.target === modal) closeForm();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeForm();
  }
});

// FORM SUBMISSION
form.addEventListener("submit", event => {
  event.preventDefault();

  if (!selectedEvent) return;

  updateTeamSize();

  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const details = Object.fromEntries(formData.entries());

  const teamSize = Number(details.teamSize);

  // Collect individual team-member names.
  const memberNames = [];

  for (let i = 1; i <= teamSize; i++) {
    const memberName = formData.get(`member${i}`);

    if (!memberName || !memberName.trim()) {
      feedback.textContent =
        `Please enter the name of Team Member ${i}.`;
      feedback.className = "form-feedback error";
      return;
    }

    memberNames.push(memberName.trim());
  }

  details.teamMembers = memberNames;
  details.eventName = selectedEvent.name;

  // Frontend demonstration only.
  // No information is transmitted or saved.
  console.info(
    "Demo registration details (not transmitted):",
    details
  );

  feedback.textContent =
    "Thank you! Your registration form has been completed successfully. This is a frontend demo: your details have NOT been sent or saved.";

  feedback.className = "form-feedback success";

  form.reset();
  memberNamesContainer.innerHTML = "";
});

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute(
    "aria-label",
    opened ? "Close navigation" : "Open navigation"
  );
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
