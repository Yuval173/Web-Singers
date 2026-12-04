// The current year - used to calculate the age of each singer
const currentYear = new Date().getFullYear();

// Calculate the age from the year of birth
const getAge = (singer) => currentYear - singer.year;

// Clean the description - remove Wikipedia notes like [1] and extra signs at the start
const cleanText = (text) => text.replace(/\[\d+\]/g, "").replace(/^[\s.,]+/, "").trim();

// Function 1 - create one card for a singer and add it to the section
const createCard = (singer, container) => {
  const article = document.createElement("article");
  article.classList.add(singer.gentar);

  const img = document.createElement("img");
  img.src = singer.pic;
  img.alt = singer.name.trim();
  img.width = 200;
  img.height = 200;

  const title = document.createElement("h2");
  title.textContent = singer.name.trim();

  // Badges - gender and age
  const badges = document.createElement("div");
  badges.classList.add("badges");

  const gender = document.createElement("span");
  gender.classList.add("badge", singer.gentar);
  gender.textContent = singer.gentar === "female" ? "זמרת" : "זמר";

  const age = document.createElement("span");
  age.classList.add("badge", "age");
  age.textContent = `גיל ${getAge(singer)}`;

  const born = document.createElement("span");
  born.classList.add("badge");
  born.textContent = `נולד/ה ב-${singer.year}`;

  badges.appendChild(gender);
  badges.appendChild(age);
  badges.appendChild(born);

  const bio = document.createElement("p");
  bio.classList.add("bio");
  bio.textContent = cleanText(singer.descripsion);

  // Button to open and close the full description
  const moreBtn = document.createElement("button");
  moreBtn.classList.add("more-btn");
  moreBtn.textContent = "קרא עוד";
  moreBtn.addEventListener("click", () => {
    bio.classList.toggle("open");
    moreBtn.textContent = bio.classList.contains("open") ? "סגור" : "קרא עוד";
  });

  article.appendChild(img);
  article.appendChild(title);
  article.appendChild(badges);
  article.appendChild(bio);
  article.appendChild(moreBtn);

  container.appendChild(article);
};

// Show the "read more" button only on cards where the description is cut
const updateMoreButtons = () => {
  const articles = document.querySelectorAll("#singers article");
  articles.forEach((article) => {
    const bio = article.querySelector(".bio");
    const moreBtn = article.querySelector(".more-btn");
    if (bio.classList.contains("open")) {
      return;
    }
    if (bio.scrollHeight > bio.clientHeight) {
      moreBtn.style.display = "inline-block";
    } else {
      moreBtn.style.display = "none";
    }
  });
};

// Function 2 - show the cards of a list of singers
const showCards = (list) => {
  // Get the element that holds the cards
  const container = document.getElementById("singers");

  // Clear the old cards
  container.innerHTML = "";

  // Create a card for every singer in the list
  list.forEach((singer) => {
    createCard(singer, container);
  });

  // Show "read more" only where it is needed
  updateMoreButtons();

  // Show how many singers are displayed
  const count = document.getElementById("count");
  count.textContent = `מוצגים ${list.length} זמרים וזמרות`;
};

// Mark the button that was clicked
const setActive = (buttonId) => {
  const buttons = document.querySelectorAll(".filters button");
  buttons.forEach((button) => {
    button.classList.remove("active");
  });
  document.getElementById(buttonId).classList.add("active");
};

// Filter functions - one for every button
const showAll = () => {
  showCards(singers);
};

const showFemale = () => {
  const result = singers.filter((singer) => singer.gentar === "female");
  showCards(result);
};

const showMale = () => {
  const result = singers.filter((singer) => singer.gentar === "male");
  showCards(result);
};

const showYoung = () => {
  const result = singers.filter((singer) => getAge(singer) < 30);
  showCards(result);
};

const showYoungFemale = () => {
  const result = singers.filter((singer) => singer.gentar === "female" && getAge(singer) < 30);
  showCards(result);
};

const showYoungMale = () => {
  const result = singers.filter((singer) => singer.gentar === "male" && getAge(singer) < 30);
  showCards(result);
};

// Connect every button to its function
document.getElementById("allBtn").addEventListener("click", () => {
  setActive("allBtn");
  showAll();
});

document.getElementById("femaleBtn").addEventListener("click", () => {
  setActive("femaleBtn");
  showFemale();
});

document.getElementById("maleBtn").addEventListener("click", () => {
  setActive("maleBtn");
  showMale();
});

document.getElementById("youngBtn").addEventListener("click", () => {
  setActive("youngBtn");
  showYoung();
});

document.getElementById("youngFemaleBtn").addEventListener("click", () => {
  setActive("youngFemaleBtn");
  showYoungFemale();
});

document.getElementById("youngMaleBtn").addEventListener("click", () => {
  setActive("youngMaleBtn");
  showYoungMale();
});

// When the page loads - show all the singers
showAll();

// Check the buttons again after the font loads and when the window size changes
document.fonts.ready.then(updateMoreButtons);
window.addEventListener("resize", updateMoreButtons);
