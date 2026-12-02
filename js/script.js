// The current year - used to calculate the age of each singer
const currentYear = new Date().getFullYear();

// Calculate the age from the year of birth
const getAge = (singer) => currentYear - singer.year;

// Function 1 - create one card for a singer and add it to the section
const createCard = (singer, container) => {
  const article = document.createElement("article");

  const img = document.createElement("img");
  img.src = singer.pic;
  img.alt = singer.name.trim();
  img.width = 200;
  img.height = 200;

  const title = document.createElement("h2");
  title.textContent = singer.name.trim();

  const age = document.createElement("p");
  age.classList.add("age");
  age.textContent = `גיל ${getAge(singer)} · נולד/ה ב-${singer.year}`;

  const bio = document.createElement("p");
  bio.classList.add("bio");
  bio.textContent = singer.descripsion;

  article.appendChild(img);
  article.appendChild(title);
  article.appendChild(age);
  article.appendChild(bio);

  container.appendChild(article);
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
