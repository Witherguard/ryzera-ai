const SUPABASE_ENDPOINT = "https://bqaggvqegjcusrzrhauv.supabase.co/rest/v1/automation_requests";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_38bUxZRHcKuyeiX48kUEaw_PfrFsCxn";

const demos = {
  "home-services": {
    business: "Hill Country HomeWorks · fictional demonstration",
    title: "A quote request that never gets lost",
    story: "A customer submits a project request. The workflow validates the details, records one clean lead, confirms receipt, alerts the owner, and creates a follow-up task.",
    steps: ["Validate request", "Organize lead", "Alert owner", "Confirm receipt"],
    metric: "One organized record",
    guardrail: "No automatic price quote or guaranteed schedule.",
  },
  restaurant: {
    business: "Cedar & Stone Kitchen · fictional demonstration",
    title: "Approved answers, reservations routed right",
    story: "Guests get accurate hours, menu guidance, parking details, and approved links for reservations or catering. Unknown questions go to staff.",
    steps: ["Understand question", "Use approved info", "Route request", "Offer handoff"],
    metric: "Faster guest answers",
    guardrail: "No allergy guarantees or invented table availability.",
  },
  salon: {
    business: "Juniper Salon Studio · fictional demonstration",
    title: "From service question to booking path",
    story: "Customers can explore services, starting prices, timing, and policies, then move into the salon’s existing booking flow or ask staff for help.",
    steps: ["Answer FAQ", "Set expectations", "Share booking link", "Hand off safely"],
    metric: "Less back-and-forth",
    guardrail: "No medical advice or unverified availability.",
  },
};

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

function closeMenu() {
  siteNav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector("span").textContent = "Menu";
}

menuButton.addEventListener("click", () => {
  const opening = !siteNav.classList.contains("is-open");
  siteNav.classList.toggle("is-open", opening);
  menuButton.setAttribute("aria-expanded", String(opening));
  menuButton.querySelector("span").textContent = opening ? "Close" : "Menu";
});

siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

const demoButtons = [...document.querySelectorAll("[data-demo]")];
const demoBusiness = document.querySelector("[data-demo-business]");
const demoTitle = document.querySelector("[data-demo-title]");
const demoStory = document.querySelector("[data-demo-story]");
const demoMetric = document.querySelector("[data-demo-metric]");
const demoGuardrail = document.querySelector("[data-demo-guardrail]");
const demoSteps = document.querySelector("[data-demo-steps]");
const demoProgress = document.querySelector(".demo-progress");
const demoStatus = document.querySelector("#demo-status");
const runDemoButton = document.querySelector("#run-demo");
const resetDemoButton = document.querySelector("#reset-demo");
let activeDemoId = "home-services";
let demoRunToken = 0;

function renderDemoSteps(demo) {
  const stepNodes = demo.steps.map((step, index) => {
    const row = document.createElement("div");
    row.className = "workflow-step";

    const number = document.createElement("span");
    number.textContent = String(index + 1).padStart(2, "0");

    const label = document.createElement("b");
    label.textContent = step;

    const marker = document.createElement("i");
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = "○";

    row.append(number, label, marker);
    return row;
  });

  demoSteps.replaceChildren(...stepNodes);
}

function resetDemoRunner() {
  demoRunToken += 1;
  renderDemoSteps(demos[activeDemoId]);
  demoSteps.setAttribute("aria-busy", "false");
  demoProgress.classList.remove("is-running", "is-complete");
  demoStatus.textContent = "Ready · fictional data only";
  runDemoButton.disabled = false;
  runDemoButton.firstChild.textContent = "Run demonstration ";
  resetDemoButton.hidden = true;
}

function selectDemo(id) {
  const demo = demos[id];
  if (!demo) return;
  activeDemoId = id;

  demoButtons.forEach((button) => {
    const active = button.dataset.demo === id;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });

  demoBusiness.textContent = demo.business;
  demoTitle.textContent = demo.title;
  demoStory.textContent = demo.story;
  demoMetric.textContent = demo.metric;
  demoGuardrail.textContent = demo.guardrail;
  resetDemoRunner();
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

async function runDemonstration() {
  const demo = demos[activeDemoId];
  const token = ++demoRunToken;
  const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 650;

  renderDemoSteps(demo);
  demoSteps.setAttribute("aria-busy", "true");
  const rows = [...demoSteps.children];
  runDemoButton.disabled = true;
  runDemoButton.firstChild.textContent = "Running workflow... ";
  resetDemoButton.hidden = false;
  demoProgress.classList.add("is-running");
  demoProgress.classList.remove("is-complete");

  for (let index = 0; index < rows.length; index += 1) {
    if (token !== demoRunToken) return;
    const row = rows[index];
    const marker = row.querySelector("i");
    row.classList.add("is-running");
    marker.textContent = "…";
    demoStatus.textContent = `Step ${index + 1} of ${rows.length} · ${demo.steps[index]}`;

    await wait(delay);
    if (token !== demoRunToken) return;

    row.classList.remove("is-running");
    row.classList.add("is-done");
    marker.textContent = "✓";
  }

  demoProgress.classList.remove("is-running");
  demoProgress.classList.add("is-complete");
  demoSteps.setAttribute("aria-busy", "false");
  demoStatus.textContent = `Complete · ${demo.metric}`;
  runDemoButton.disabled = false;
  runDemoButton.firstChild.textContent = "Run again ";
}

demoButtons.forEach((button, index) => {
  button.addEventListener("click", () => selectDemo(button.dataset.demo));
  button.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + demoButtons.length) % demoButtons.length;
    demoButtons[nextIndex].focus();
    selectDemo(demoButtons[nextIndex].dataset.demo);
  });
});

runDemoButton.addEventListener("click", runDemonstration);
resetDemoButton.addEventListener("click", () => {
  resetDemoRunner();
  runDemoButton.focus();
});

selectDemo(activeDemoId);

const reviewForm = document.querySelector("#review-form");
const formError = document.querySelector("#form-error");
const formSuccess = document.querySelector("#form-success");
const briefResult = document.querySelector("#brief-result");
const briefCopy = document.querySelector("#brief-copy");
const copyBriefButton = document.querySelector("#copy-brief");
const submitButton = reviewForm.querySelector('button[type="submit"]');

function field(formData, key, maxLength) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function setFormState(state, message = "") {
  const submitting = state === "submitting";
  submitButton.disabled = submitting;
  submitButton.firstChild.textContent = submitting ? "Sending securely... " : "Request my free review ";
  formError.hidden = state !== "error";
  formSuccess.hidden = state !== "success";
  if (state === "error") formError.textContent = message;
}

reviewForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;
  formSuccess.hidden = true;

  if (!reviewForm.reportValidity()) return;

  const formData = new FormData(reviewForm);
  if (field(formData, "website", 200)) {
    setFormState("success");
    reviewForm.reset();
    return;
  }

  const submission = {
    contact_name: field(formData, "contact_name", 120),
    email: field(formData, "email", 254).toLowerCase(),
    business_name: field(formData, "business", 160),
    industry: field(formData, "industry", 100),
    bottleneck: field(formData, "bottleneck", 2000),
    weekly_inquiries: field(formData, "volume", 100),
    source: "website",
    status: "new",
  };

  const brief = [
    "RYZERA AI AUTOMATION REVIEW BRIEF",
    `Contact: ${submission.contact_name}`,
    `Email: ${submission.email}`,
    `Business: ${submission.business_name}`,
    `Industry: ${submission.industry}`,
    `Biggest bottleneck: ${submission.bottleneck}`,
    `Weekly inquiries: ${submission.weekly_inquiries}`,
    "",
    "Requested next step: A practical, human-controlled automation review.",
  ].join("\n");

  setFormState("submitting");

  try {
    const response = await fetch(SUPABASE_ENDPOINT, {
      method: "POST",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(submission),
    });

    if (!response.ok) throw new Error(`Submission failed with status ${response.status}.`);

    briefCopy.textContent = brief;
    briefResult.hidden = false;
    copyBriefButton.textContent = "Copy brief to clipboard";
    setFormState("success");
    reviewForm.reset();
    briefResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (error) {
    console.error("Ryzera AI form submission failed", error);
    setFormState("error", "We could not save your request. Please check your connection and try again.");
  }
});

copyBriefButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(briefCopy.textContent);
    copyBriefButton.textContent = "Copied to clipboard ✓";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(briefCopy);
    selection.removeAllRanges();
    selection.addRange(range);
    copyBriefButton.textContent = "Brief selected — press Ctrl+C";
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
