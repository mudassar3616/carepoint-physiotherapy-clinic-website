const treatments = [
  { id: "back", name: "Back & Neck Pain Therapy", type: "pain", price: 3500, sessions: "45 min session", desc: "Sample manual therapy and posture correction for desk-related pain." },
  { id: "knee", name: "Knee Rehabilitation", type: "rehab", price: 4000, sessions: "60 min session", desc: "Strength and mobility plan after knee injury or surgery." },
  { id: "sports", name: "Sports Injury Recovery", type: "sports", price: 4500, sessions: "60 min session", desc: "Return-to-sport testing and progressive loading program." },
  { id: "shoulder", name: "Frozen Shoulder Care", type: "pain", price: 3500, sessions: "45 min session", desc: "Gentle mobilisation to restore shoulder movement step by step." },
  { id: "stroke", name: "Neuro Rehab & Balance", type: "rehab", price: 5000, sessions: "60 min session", desc: "Balance, gait and daily-movement training with family guidance." },
  { id: "runner", name: "Runner's Knee Program", type: "sports", price: 3800, sessions: "45 min session", desc: "Sample running assessment, strength work and load management." }
];

const faqs = [
  { q: "Do I need a doctor's referral?", a: "In this sample clinic, no. You can book a first assessment directly, and the therapist will guide you if a doctor visit is needed first." },
  { q: "What should I wear to my session?", a: "Comfortable clothes that let you move easily. For knee or shoulder work, loose sleeves or shorts help the therapist assess movement." },
  { q: "How many sessions will I need?", a: "It depends on your condition. After the first assessment you get a sample plan with an estimated number of sessions and home exercises." },
  { q: "Can I reschedule my appointment?", a: "Yes — in this practice example, appointments can be moved up to 4 hours before the booked slot at no charge." }
];

const grid = document.getElementById("treatmentGrid");
const emptyMsg = document.getElementById("treatmentEmpty");
const searchInput = document.getElementById("treatmentSearch");
const filterSelect = document.getElementById("treatmentFilter");

function formatRs(value) {
  return "Rs " + value.toLocaleString("en-PK");
}

function renderTreatments() {
  const query = searchInput.value.trim().toLowerCase();
  const type = filterSelect.value;
  const visible = treatments.filter((t) => {
    const matchesType = type === "all" || t.type === type;
    const matchesQuery = (t.name + " " + t.desc).toLowerCase().includes(query);
    return matchesType && matchesQuery;
  });
  grid.innerHTML = visible.map((t) => `
    <article class="card">
      <span class="tag">${t.type}</span>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
      <p class="price">${formatRs(t.price)}</p>
      <p class="meta">${t.sessions} · sample price</p>
    </article>`).join("");
  emptyMsg.hidden = visible.length > 0;
}
searchInput.addEventListener("input", renderTreatments);
filterSelect.addEventListener("change", renderTreatments);
renderTreatments();

// FAQ accordion (one open at a time)
const faqList = document.getElementById("faqList");
faqList.innerHTML = faqs.map((item, index) => `
  <div class="faq-item">
    <button class="faq-q" data-index="${index}" aria-expanded="false">
      <span>${item.q}</span><span class="faq-icon">+</span>
    </button>
    <div class="faq-a" hidden>${item.a}</div>
  </div>`).join("");

faqList.addEventListener("click", (event) => {
  const button = event.target.closest(".faq-q");
  if (!button) return;
  const answer = button.nextElementSibling;
  const willOpen = answer.hidden;
  faqList.querySelectorAll(".faq-a").forEach((a) => { a.hidden = true; });
  faqList.querySelectorAll(".faq-q").forEach((b) => {
    b.setAttribute("aria-expanded", "false");
    b.querySelector(".faq-icon").textContent = "+";
  });
  if (willOpen) {
    answer.hidden = false;
    button.setAttribute("aria-expanded", "true");
    button.querySelector(".faq-icon").textContent = "−";
  }
});

// Fill treatment dropdown from the same data
const treatmentSelect = document.getElementById("treatmentSelect");
treatmentSelect.innerHTML = '<option value="">Select a treatment</option>' +
  treatments.map((t) => `<option value="${t.name}">${t.name} — ${formatRs(t.price)}</option>`).join("");

// Mobile menu
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

// Booking form validation
const form = document.getElementById("bookingForm");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").replace(/[\s-]/g, "");
  const treatment = String(data.get("treatment") || "");
  const date = String(data.get("date") || "");
  const time = String(data.get("time") || "");
  const today = new Date().toISOString().slice(0, 10);
  const day = date ? new Date(date + "T00:00:00").getDay() : -1;

  let error = "";
  if (name.length < 3) error = "Please enter your full name.";
  else if (!/^(\+92|0)3\d{9}$/.test(phone)) error = "Please enter a valid mobile number, e.g. 03xx-xxxxxxx.";
  else if (!treatment) error = "Please select a treatment.";
  else if (!date || date < today) error = "Please choose today or a future date.";
  else if (day === 0) error = "The sample clinic is closed on Sundays — please pick another day.";
  else if (!time) error = "Please select a time slot.";

  formError.hidden = !error;
  formSuccess.hidden = Boolean(error);
  if (error) {
    formError.textContent = error;
    return;
  }
  formSuccess.textContent = `Thanks ${name}! Your sample appointment for ${treatment} on ${date} at ${time} is noted. This is a practice form, so nothing was sent.`;
  form.reset();
});
