const tutors = [
  {
    name: "Amber Chan",
    school: "The University of Hong Kong",
    subjects: ["English", "Economics"],
    levels: ["Secondary", "DSE"],
    price: 150,
    grades: "DSE English 5** · Econ 5**",
    desc: "Patient DSE specialist. I break down essays and past papers so they finally make sense.",
    emoji: "A",
  },
  {
    name: "Jayden Wong",
    school: "HKUST",
    subjects: ["Maths", "Science"],
    levels: ["Secondary", "DSE", "IB"],
    price: 160,
    grades: "IB HL Maths 7 · Physics 7",
    desc: "MYP/IB & DSE Maths. I love turning confusing concepts into simple step-by-step logic.",
    emoji: "J",
  },
  {
    name: "Sofia Leung",
    school: "Diocesan Girls' School (F6)",
    subjects: ["Chinese", "English"],
    levels: ["Primary", "Secondary"],
    price: 120,
    grades: "Top 10 in year · Chinese A",
    desc: "Friendly and encouraging — great with younger students who need a confidence boost.",
    emoji: "S",
  },
  {
    name: "Marcus Ho",
    school: "The Chinese University of Hong Kong",
    subjects: ["Science", "Maths"],
    levels: ["Secondary", "DSE"],
    price: 155,
    grades: "DSE Bio 5** · Chem 5*",
    desc: "Sciences demystified. We go through topics then hammer practice questions together.",
    emoji: "M",
  },
  {
    name: "Ella Yip",
    school: "King's College (F5)",
    subjects: ["Music", "English"],
    levels: ["Primary", "Secondary"],
    price: 110,
    grades: "ABRSM Grade 8 Distinction",
    desc: "Piano, theory, and English for young learners. Lessons are fun and structured.",
    emoji: "E",
  },
  {
    name: "Noah Tang",
    school: "HKUST",
    subjects: ["Maths", "Economics"],
    levels: ["DSE", "IB"],
    price: 170,
    grades: "IB HL Econ 7 · Further Maths 7",
    desc: "Exam-focused coaching for DSE & IB students aiming for top grades.",
    emoji: "N",
  },
];

const grid = document.getElementById("tutor-grid");
const search = document.getElementById("search");
const level = document.getElementById("level");
const subject = document.getElementById("subject");
const noResults = document.getElementById("no-results");

const modal = document.getElementById("booking-modal");
const modalTitle = document.getElementById("modal-title");
const modalTutor = document.getElementById("modal-tutor");
const bookingForm = document.getElementById("booking-form");
const bookingStatus = document.getElementById("booking-status");

function createCard(t) {
  const card = document.createElement("div");
  card.className = "tutor-card";

  const tags = t.subjects.concat(t.levels)
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  card.innerHTML = `
    <div class="tutor-top">
      <div class="avatar">${t.emoji}</div>
      <div class="tutor-info">
        <strong>${t.name}</strong>
        <span class="tutor-school">${t.school}</span>
      </div>
    </div>
    <div class="tag-row">${tags}</div>
    <p class="tutor-desc">${t.desc}</p>
    <div class="tutor-bottom">
      <div class="tutor-price">HK$${t.price}<span>/hr</span></div>
      <button class="btn btn-primary book-btn" data-name="${t.name}">Book</button>
    </div>
  `;
  return card;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const lv = level.value;
  const sub = subject.value;

  const filtered = tutors.filter((t) => {
    const matchesSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.subjects.some((s) => s.toLowerCase().includes(q)) ||
      t.school.toLowerCase().includes(q);
    const matchesLevel = lv === "all" || t.levels.includes(lv);
    const matchesSubject = sub === "all" || t.subjects.includes(sub);
    return matchesSearch && matchesLevel && matchesSubject;
  });

  grid.innerHTML = "";
  noResults.classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((t) => grid.appendChild(createCard(t)));
}

function openBooking(name) {
  modalTitle.textContent = `Book a session with ${name}`;
  modalTutor.textContent = "We'll confirm your tutor and send a Zoom link by email.";
  bookingStatus.textContent = "";
  bookingStatus.className = "form-status";
  modal.classList.remove("hidden");
}

function closeBooking() {
  modal.classList.add("hidden");
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".book-btn");
  if (btn) openBooking(btn.dataset.name);
});

document.getElementById("modal-close").addEventListener("click", closeBooking);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeBooking();
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  bookingStatus.textContent = "Booking request sent! Check your email for the Zoom link.";
  bookingStatus.className = "form-status success";
  bookingForm.reset();
});

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("form-status");
  status.textContent = "Thanks! We'll get back to you within 24 hours. 🎉";
  status.className = "form-status success";
  e.target.reset();
});

search.addEventListener("input", render);
level.addEventListener("change", render);
subject.addEventListener("change", render);

render();
