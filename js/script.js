document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("menuToggle");
  const menu = document.getElementById("menu");

  if (button && menu) {
    button.addEventListener("click", function () {
      menu.classList.toggle("open");
    });
  }
});
