const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const group of document.querySelectorAll(".research-previews")) {
  const control = group.querySelector(".research-motion");
  const pictures = Array.from(group.querySelectorAll(".research-animation"), (picture) => {
    const image = picture.querySelector("img");
    return { image, source: picture.querySelector("source"), stillAlt: image.alt };
  });
  if (!control || !pictures.length) continue;

  let playing;
  function setPlaying(enabled) {
    playing = enabled;
    for (const { image, source, stillAlt } of pictures) {
      source.media = playing ? "all" : "not all";
      image.alt = playing ? source.dataset.alt : stillAlt;
    }
    control.textContent = playing ? "Pause animations" : "Play animations";
  }

  function showControlForVisiblePreviews() {
    control.hidden = pictures.every(({ image }) => image.closest("[hidden]"));
  }

  setPlaying(!motionPreference.matches);
  showControlForVisiblePreviews();
  group.addEventListener("publications-filtered", showControlForVisiblePreviews);
  control.addEventListener("click", () => setPlaying(!playing));
  motionPreference.addEventListener("change", () => setPlaying(!motionPreference.matches));
}
