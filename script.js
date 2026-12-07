// Donation numbers (they reset when the page reloads)
var raised = 1240000;
var goal = 2000000;

// Only run the counter animation one time
var countersStarted = false;

// Find the parts of the page we need to change
var menuButton = document.querySelector(".menu-button");
var menu = document.querySelector(".site-nav");
var lightbox = document.querySelector("#lightbox");
var form = document.querySelector("#donate-form");

// ---------- 1. Animated counters ----------

// Count one number up from 0 to its data-target
function countUp(element) {
  var target = Number(element.getAttribute("data-target"));
  var step = target / 100;
  var current = 0;

  var timer = setInterval(function () {
    current = current + step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.round(current).toLocaleString("en-US");
  }, 20);
}

// When the stats strip is on screen, start all the counters
function checkStatsInView() {
  if (countersStarted === true) {
    return;
  }

  var strip = document.querySelector(".stats-strip");
  var box = strip.getBoundingClientRect();

  if (box.top < window.innerHeight && box.bottom > 0) {
    countersStarted = true;
    var numbers = document.querySelectorAll(".stat-number");
    for (var i = 0; i < numbers.length; i++) {
      countUp(numbers[i]);
    }
  }
}

window.addEventListener("scroll", checkStatsInView);
checkStatsInView();

// ---------- 2. Donation progress bar ----------

// Update the bar and the text under it
function updateProgressBar() {
  var percent = Math.round((raised / goal) * 100);
  if (percent > 100) {
    percent = 100;
  }

  document.querySelector(".progress-fill").style.width = percent + "%";
  document
    .querySelector(".progress-track")
    .setAttribute("aria-valuenow", percent);
  document.querySelector(".progress-raised").textContent =
    "KSh " + raised.toLocaleString("en-US");
  document.querySelector(".progress-goal").textContent =
    "KSh " + goal.toLocaleString("en-US");
  document.querySelector(".progress-percent").textContent = percent + "%";
}

updateProgressBar();

// ---------- 3. Donation form ----------

// When the form is sent, check every field
form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.querySelector("#donor-name").value.trim();
  var email = document.querySelector("#donor-email").value.trim();
  var amount = Number(document.querySelector("#donor-amount").value.trim());
  var allGood = true;

  // Check the name (at least 2 letters)
  if (name.length < 2) {
    document.querySelector("#name-error").textContent =
      "Please enter your full name (at least 2 characters).";
    allGood = false;
  } else {
    document.querySelector("#name-error").textContent = "";
  }

  // Check the email (needs an @ and a . after it)
  var atPosition = email.indexOf("@");
  var dotPosition = email.lastIndexOf(".");
  if (
    atPosition < 1 ||
    dotPosition < atPosition + 2 ||
    dotPosition === email.length - 1
  ) {
    document.querySelector("#email-error").textContent =
      "Please enter a valid email, like name@example.com.";
    allGood = false;
  } else {
    document.querySelector("#email-error").textContent = "";
  }

  // Check the amount (a number, at least 100)
  if (isNaN(amount) || amount < 100) {
    document.querySelector("#amount-error").textContent =
      "Please enter an amount of at least KSh 100.";
    allGood = false;
  } else {
    document.querySelector("#amount-error").textContent = "";
  }

  // If everything is fine, add the donation and say thank you
  if (allGood === true) {
    raised = raised + amount;
    updateProgressBar();
    document.querySelector("#thank-you").textContent =
      "Thank you, " +
      name +
      ". Your KSh " +
      amount.toLocaleString("en-US") +
      " has been added.";
    form.reset();
  } else {
    document.querySelector("#thank-you").textContent = "";
  }
});

// Quick-select buttons put their amount into the amount box
var amountButtons = document.querySelectorAll(".amount-button");
for (var i = 0; i < amountButtons.length; i++) {
  amountButtons[i].addEventListener("click", function (event) {
    document.querySelector("#donor-amount").value =
      event.target.getAttribute("data-amount");
    document.querySelector("#amount-error").textContent = "";
  });
}

// ---------- 4. Mobile menu ----------

// Open or close the menu when the button is clicked
menuButton.addEventListener("click", function () {
  menu.classList.toggle("open");
  if (menu.classList.contains("open")) {
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    menuButton.setAttribute("aria-expanded", "false");
  }
});

// Close the menu again when a link is clicked
var menuLinks = document.querySelectorAll(".site-nav a");
for (var j = 0; j < menuLinks.length; j++) {
  menuLinks[j].addEventListener("click", function () {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
}

// ---------- 5. Gallery lightbox ----------

// Show the clicked gallery picture bigger
var galleryItems = document.querySelectorAll(".gallery-item");
for (var k = 0; k < galleryItems.length; k++) {
  galleryItems[k].addEventListener("click", function (event) {
    var picture = event.currentTarget.querySelector("img");
    var caption = event.currentTarget.querySelector("figcaption");
    var bigImage = document.querySelector(".lightbox-image");

    bigImage.setAttribute("src", picture.getAttribute("src"));
    bigImage.setAttribute("alt", picture.getAttribute("alt"));
    document.querySelector(".lightbox-caption").textContent =
      caption.textContent;
    lightbox.classList.add("open");
  });
}

// Close with the X button
document
  .querySelector(".lightbox-close")
  .addEventListener("click", function () {
    lightbox.classList.remove("open");
  });

// Close by clicking the dark area around the picture
lightbox.addEventListener("click", function (event) {
  if (event.target.id === "lightbox") {
    lightbox.classList.remove("open");
  }
});

// Close with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    lightbox.classList.remove("open");
  }
});
