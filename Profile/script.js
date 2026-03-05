const themeBtn = document.getElementById("theme-btn");
const body = document.body;
const icon = themeBtn.querySelector("i");

// Dark mode funksiyasi
themeBtn.addEventListener("click", () => {
  if (body.getAttribute("data-theme") === "dark") {
    body.removeAttribute("data-theme");
    icon.classList.replace("fa-sun", "fa-moon");
  } else {
    body.setAttribute("data-theme", "dark");
    icon.classList.replace("fa-moon", "fa-sun");
  }
});

// Smooth scroll (yumshoq o'tish)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
