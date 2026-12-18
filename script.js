
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-button");

  if (menuButton) {
    menuButton.addEventListener("click", () => {
      menuButton.classList.toggle("active");
    });
  }

  // Khởi tạo giao diện VTIZEN AUDIO
  document.documentElement.dataset.app = "vtizen-audio";

  console.log("VTIZEN AUDIO initialized.");
});
