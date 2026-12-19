// assets/release-check.js
(async () => {
  const targets = document.querySelectorAll("#release-status");
  if (!targets.length) return;
  const url = "https://api.github.com/repos/frozzydoggy/frozixLinux/releases/latest";
  try {
    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const iso = (data.assets || []).find((a) => a.name.endsWith(".iso"));
    const msg = iso
      ? `Latest release: ${data.tag_name} — ${iso.name}`
      : `Latest release: ${data.tag_name} (no .iso asset attached yet)`;
    targets.forEach((el) => (el.textContent = msg));
  } catch {
    targets.forEach((el) => (el.textContent = "Open GitHub Releases to view available ISO assets."));
  }
})();
