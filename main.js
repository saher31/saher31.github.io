// Renders the content from data.js, and handles the dark mode button.
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.getElementById("plist").innerHTML = projects.map(p => `
    <article class="p">
      <div>
        <h3>${esc(p.name)}</h3>
        <div class="tag">${esc(p.tag)}</div>
        <ul>${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="meta"><span>${esc(p.stack)}</span>${p.links.map(([t, u]) => `<a class="u" href="${esc(u)}">${esc(t)}</a>`).join("")}</div>
      </div>
      <div class="nums">${p.nums.map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join("")}</div>
    </article>`).join("");

  document.getElementById("jlist").innerHTML = jobs.map(j => `
    <div class="job">
      <div class="when">${esc(j.when)}</div>
      <div>
        <h3>${esc(j.title)}</h3>
        <div class="org">${esc(j.org)}</div>
        <ul>${j.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
    </div>`).join("");

  document.getElementById("slist").innerHTML = rows.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${p}</p></div>`).join("");

  const root = document.documentElement;
  const btn = document.getElementById("mode");
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const paint = () => {
    const d = isDark();
    btn.innerHTML = d ? sun + "<span>Light</span>" : moon + "<span>Dark</span>";
    btn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode");
  };
  btn.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paint();
  });
  paint();}
