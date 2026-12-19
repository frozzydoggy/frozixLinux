const tabs = document.querySelectorAll(".tab");
const panels = {
  tty1: document.getElementById("panel-tty1"),
  live: document.getElementById("panel-live"),
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.target;
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    Object.entries(panels).forEach(([key, el]) => {
      el.classList.toggle("active", key === target);
    });
  });
});

document.querySelectorAll("pre").forEach((pre) => {
  const code = pre.querySelector("code");
  if (!code) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy-btn";
  btn.textContent = "Copy";
  btn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(code.innerText);
    btn.textContent = "Copied";
    setTimeout(() => (btn.textContent = "Copy"), 1200);
  });
  pre.appendChild(btn);
});
