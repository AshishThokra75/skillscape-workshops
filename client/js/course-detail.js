// for couser-detail:
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll('.tabs-nav button[role="tab"]');
  const panels = document.querySelectorAll(".tab-panel");

  function activateTab(tab) {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
      t.setAttribute("tabindex", "-1");
    });
    panels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    tab.setAttribute("tabindex", "0");

    const panelId = tab.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);
    if (panel) {
      panel.classList.add("active");
      panel.focus();
    }
  }
  let initialTab = null;
  tabs.forEach((tab) => {
    if (tab.classList.contains("active")) {
      initialTab = tab;
    }
  });
  if (!initialTab && tabs.length > 0) {
    initialTab = tabs[0];
  }
  if (initialTab) {
    activateTab(initialTab);
  }
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activateTab(tab);
    });
    tab.addEventListener("keydown", (e) => {
      let index = Array.from(tabs).indexOf(tab);
      let newIndex = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        newIndex = (index + 1) % tabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        newIndex = (index - 1 + tabs.length) % tabs.length;
      }
      if (newIndex !== null) {
        e.preventDefault();
        activateTab(tabs[newIndex]);
        tabs[newIndex].focus();
      }
    });
  });
});
