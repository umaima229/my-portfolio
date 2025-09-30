// ==== CIRCULAR PROGRESS BAR FUNCTION ====
function circularProgress(selector, endValue, color, speed) {
  speed = speed || 30; // default speed
  var progress = document.querySelector(selector);
  if (!progress) return; // safety check

  var valueDisplay = progress.querySelector(".progress-value");
  var currentValue = 0;

  var interval = setInterval(function() {
    currentValue++;
    valueDisplay.textContent = currentValue + "%";
    progress.style.background = "conic-gradient(" + color + " " + (currentValue * 3.6) + "deg, #ededed 0deg)";

    if (currentValue >= endValue) clearInterval(interval);
  }, speed);
}

// Initialize progress bars (call only after DOM is loaded)
document.addEventListener("DOMContentLoaded", function() {
  circularProgress(".html-css", 90, "#fca61f");
  circularProgress(".javascript", 75, "#7d2ae8");
  circularProgress(".php", 80, "#20c997");
  circularProgress(".reactjs", 30, "#3f396d");

  // ==== FILTER FUNCTION ====
  var filterItems = document.querySelectorAll(".filter-item");
  var posts = document.querySelectorAll(".post");

  for (var i = 0; i < filterItems.length; i++) {
    filterItems[i].addEventListener("click", (function(item) {
      return function() {
        var value = item.getAttribute("data-filter");
        for (var j = 0; j < posts.length; j++) {
          if (value === "all" || posts[j].classList.contains(value)) {
            posts[j].style.display = "block";
          } else {
            posts[j].style.display = "none";
          }
        }
      };
    })(filterItems[i]));
  }

  var menuBtn = document.getElementById("menu-btn");
  var navLinks = document.getElementById("nav-links");
  var themeToggle = document.getElementById("theme-toggle");

  // Toggle Navbar in Mobile
  if (menuBtn) {
    menuBtn.addEventListener("click", function() {
      navLinks.classList.toggle("show");
    });
  }

  // Toggle Day/Night Mode
  if (themeToggle) {
    themeToggle.addEventListener("click", function() {
      if (document.body.classList.contains("dark")) {
        document.body.classList.remove("dark");
        themeToggle.textContent = "🌙"; // Dark mode icon
      } else {
        document.body.classList.add("dark");
        themeToggle.textContent = "🌞"; // Light mode icon
      }
    });
  }

  // ==== BACK TO TOP BUTTON ====
  var backToTopBtn = document.getElementById("btn-back-to-top");
  if (backToTopBtn) {
    window.addEventListener("scroll", function() {
      backToTopBtn.style.display = window.scrollY > 20 ? "block" : "none";
    });

    backToTopBtn.addEventListener("click", function() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
