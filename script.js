const buttons = document.querySelectorAll(".controls button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.body.className = btn.dataset.theme;
  });
});
