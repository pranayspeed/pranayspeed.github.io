(() => {
  const search = document.querySelector(".paper-search");
  const list = document.getElementById("paper-list");
  if (!search || !list) return;

  const input = search.querySelector("input");
  const status = search.querySelector("[role=status]");
  const groups = Array.from(list.querySelectorAll("ol.bibliography"), (group) => ({
    list: group,
    heading: group.previousElementSibling,
    entries: Array.from(group.children, (element) => {
      const record = element.querySelector(".paper-record");
      return {
        element,
        text: [record.dataset.year, record.dataset.venue, record.textContent]
          .join(" ").toLowerCase().replace(/\s+/g, " ")
      };
    })
  }));

  function filter() {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let total = 0;
    for (const group of groups) {
      let matches = 0;
      for (const entry of group.entries) {
        const found = words.every((word) => entry.text.includes(word));
        entry.element.hidden = !found;
        if (found) matches++;
      }
      group.list.hidden = matches === 0;
      group.heading.hidden = matches === 0;
      total += matches;
    }
    list.dispatchEvent(new Event("publications-filtered", { bubbles: true }));
    status.textContent = words.length ? (total ? total + (total === 1 ? " paper" : " papers") : "No papers match your search.") : "";
  }

  function applyHash() {
    let term = location.hash.slice(1);
    try { term = decodeURIComponent(term); } catch { /* Use the literal fragment. */ }
    input.value = document.getElementById(term) ? "" : term;
    filter();
  }

  search.hidden = false;
  input.addEventListener("input", filter);
  window.addEventListener("hashchange", applyHash);
  applyHash();
})();
