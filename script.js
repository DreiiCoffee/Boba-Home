document.addEventListener("DOMContentLoaded", () => {
  const menuLink = document.querySelector("#menu-link");

  menuLink.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("#second-page").scrollIntoView({
      behavior: "smooth",
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const menuLink = document.querySelector("#menu-link");

  menuLink.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("#second-page").scrollIntoView({
      behavior: "smooth",
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const aboutLink = document.querySelector("#about-link");

  aboutLink.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("#third-page").scrollIntoView({
      behavior: "smooth",
    });
  });
});

function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

function openPopup() {
  document.getElementById("popupBox").style.display = "flex";
  closeModal("orderModal"); // ✅ hides order form when success popup shows
}
function closePopup() {
  document.getElementById("popupBox").style.display = "none";
}

function openEmpty() {
  document.getElementById("EmptyOrder").style.display = "flex"; // show error popup
}
function closeEmpty() {
  document.getElementById("EmptyOrder").style.display = "none"; // hide it again
}

function checkForm() {
  let name = document.querySelector(
    "input[placeholder='Enter your name']"
  ).value;
  let contact = document.querySelector(
    "input[placeholder='Enter your contact number']"
  ).value;
  let address = document.querySelector(
    "textarea[placeholder='Enter delivery address']"
  ).value;

  if (!name || !contact || !address) {
    openEmpty(); // show error popup
  } else {
    openPopup(); // show success popup
  }
}

//Firebase
