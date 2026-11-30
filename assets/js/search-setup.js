const ninjaKeys = document.querySelector("ninja-keys");
ninjaKeys.classList.toggle("dark", document.documentElement.dataset.theme === "dark");

document.getElementById("search-toggle").addEventListener("click", async () => {
  await customElements.whenDefined("ninja-keys");
  ninjaKeys.open();
});
