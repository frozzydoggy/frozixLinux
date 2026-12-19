(() => {
  // Tabs (Terminal tty1 vs Live Environment frozixDE)
  const tabs = Array.from(document.querySelectorAll(".tab-btn"));
  const panels = Array.from(document.querySelectorAll(".tab-panel"));
  if (tabs.length && panels.length) {
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabs.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        panels.forEach((p) => p.classList.toggle("active", p.id === `panel-${target}`));
      });
    });
  }

  // Copy buttons on code blocks
  document.querySelectorAll(".code-box pre").forEach((pre) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.trim());
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = "Copy"), 1200);
      } catch {
        btn.textContent = "Select";
      }
    });
    pre.parentElement.appendChild(btn);
  });

  // Populate latest GitHub Release assets into downloads table/status
  const repo = "frozzydoggy/frozixLinux";
  const apiUrl = `https://api.github.com/repos/${repo}/releases/latest`;
  const statusNodes = document.querySelectorAll("[data-release-status]");
  const tbody = document.getElementById("release-assets-body");

  fetch(apiUrl, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((rel) => {
      const tag = rel.tag_name || "latest";
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const iso = assets.find((a) => a.name.endsWith(".iso"));
      const msg = iso
        ? `Current release: ${tag} (${iso.name})`
        : `Current release: ${tag} — upload .iso asset on GitHub Releases`;
      statusNodes.forEach((el) => (el.textContent = msg));

      if (tbody && assets.length) {
        tbody.innerHTML = assets
          .map((a) => {
            const mb = (a.size / (1024 * 1024)).toFixed(1);
            return `<tr>
              <td><code>${a.name}</code></td>
              <td>${mb} MiB</td>
              <td><a href="${a.browser_download_url}">Direct download</a></td>
            </tr>`;
          })
          .join("");
      }
    })
    .catch(() => {
      statusNodes.forEach((el) => {
        el.textContent = "Releases are hosted on GitHub Releases (attach .iso and SHA256SUMS to v0.1-beta).";
      });
    });
})();
