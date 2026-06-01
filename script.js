const counter = document.querySelector("#visitorCounter");
const previousVisits = Number(localStorage.getItem("leoVisits") || "0") + 1;
localStorage.setItem("leoVisits", String(previousVisits));
counter.textContent = String(1024 + previousVisits).padStart(6, "0");

const boopButton = document.querySelector("#boopButton");
const boopCount = document.querySelector("#boopCount");
const boopBurst = document.querySelector("#boopBurst");
let savedBoops = Number(localStorage.getItem("leoBoops") || "0");
boopCount.textContent = String(savedBoops);

boopButton.addEventListener("click", () => {
  savedBoops += 1;
  localStorage.setItem("leoBoops", String(savedBoops));
  boopCount.textContent = String(savedBoops);
  boopBurst.classList.remove("is-active");
  void boopBurst.offsetWidth;
  boopBurst.classList.add("is-active");
});

const dialog = document.querySelector("#photoDialog");
const dialogImage = document.querySelector("#dialogImage");
const closeDialog = document.querySelector("#closeDialog");

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    dialogImage.src = card.dataset.full;
    dialogImage.alt = image.alt;
    dialog.showModal();
  });
});

closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

document.querySelectorAll(".quiz-buttons button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#quizResult").textContent = button.dataset.answer;
  });
});

const guestbookForm = document.querySelector("#guestbookForm");
const guestbookEntries = document.querySelector("#guestbookEntries");
const defaultEntries = [
  {
    fanName: "Webmaster",
    message: "Welcome to Leo's shrine. Please wipe your paws before entering."
  },
  {
    fanName: "Lilly",
    message: "Five stars. Excellent brother. Very warm nap companion."
  },
  {
    fanName: "Mama Fan Club",
    message: "Leo is brave, sweet, and extremely serious about his duties."
  },
  {
    fanName: "Night Watch Desk",
    message: "Hallway activity was detected. Leo handled it from bed."
  },
  {
    fanName: "Window Patrol",
    message: "Snoot has been deployed. People milling below have been notified."
  }
];

function getEntries() {
  const saved = localStorage.getItem("leoGuestbook");
  return saved ? JSON.parse(saved) : defaultEntries;
}

function saveEntries(entries) {
  localStorage.setItem("leoGuestbook", JSON.stringify(entries));
}

function renderEntries() {
  guestbookEntries.innerHTML = "";
  getEntries().slice().reverse().forEach((entry) => {
    const item = document.createElement("article");
    item.className = "guestbook-entry";
    const name = document.createElement("strong");
    const message = document.createElement("p");

    name.textContent = entry.fanName;
    message.textContent = entry.message;

    item.append(name, message);
    guestbookEntries.append(item);
  });
}

guestbookForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(guestbookForm);
  const fanName = String(formData.get("fanName") || "Internet Visitor").trim();
  const message = String(formData.get("message") || "Leo is a very good boy.").trim();
  const entries = getEntries();

  entries.push({
    fanName: fanName || "Internet Visitor",
    message: message || "Leo is a very good boy."
  });

  saveEntries(entries);
  guestbookForm.reset();
  renderEntries();
});

renderEntries();
