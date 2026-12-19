(async () => {
  const el = document.getElementById("release-status");
  if (!el) return;
  const url = "https://api.github.com/repos/frozzydoggy/frozixLinux/releases/latest";
  try {
    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const iso = (data.assets || []).find((a) => a.name.endsWith(".iso"));
    el.textContent = iso
      ? `Latest release: ${data.tag_name} — ${iso.name}`
      : `Latest release: ${data.tag_name} (attach .iso on GitHub Releases)`;
  } catch {
    el.textContent = "Use the button above to open GitHub Releases and download the ISO.";
  }
})();
