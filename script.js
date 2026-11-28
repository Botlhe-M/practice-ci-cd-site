const button = document.getElementById("test-btn");
const statusText = document.getElementById("status");

button.addEventListener("click", () => {
  const now = new Date().toLocaleTimeString();
  statusText.textContent = `Build verified at ${now}!`;
});
