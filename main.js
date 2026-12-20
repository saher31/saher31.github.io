// Renders the content from data.js, and handles the dark mode button.
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = xs => `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const links = p => p.links.map(([t, u]) => `<a class="u" href="${esc(u)}">${esc(t)}</a>`).join("");

  const diagrams = {
  "doc-rag": "<svg viewBox=\"0 0 420 150\" role=\"img\" aria-label=\"doc-rag flow: PDF, hybrid search, rerank, LLM, answer with page\">\n<path class=\"ln\" d=\"M70 75H95M165 75H190M260 75H285M335 75H350\"/>\n<rect class=\"bx\" x=\"10\" y=\"52\" width=\"60\" height=\"46\" rx=\"10\"/><text x=\"40\" y=\"80\">PDF</text>\n<rect class=\"bx\" x=\"95\" y=\"52\" width=\"70\" height=\"46\" rx=\"10\"/><text x=\"130\" y=\"73\">Hybrid</text><text x=\"130\" y=\"88\">search</text>\n<rect class=\"bx\" x=\"190\" y=\"52\" width=\"70\" height=\"46\" rx=\"10\"/><text x=\"225\" y=\"80\">Rerank</text>\n<rect class=\"hot\" x=\"285\" y=\"52\" width=\"50\" height=\"46\" rx=\"10\"/><text class=\"on\" x=\"310\" y=\"80\">LLM</text>\n<rect class=\"bx\" x=\"350\" y=\"52\" width=\"62\" height=\"46\" rx=\"10\"/><text x=\"381\" y=\"73\">Answer</text><text x=\"381\" y=\"88\">+ page</text>\n<path class=\"ln\" d=\"M310 52V28H130V52\" stroke-dasharray=\"5 5\"/><text x=\"220\" y=\"22\">agent: search again</text>\n</svg>",
  "AI-Powered ML Assistant": "<svg viewBox=\"0 0 420 150\" role=\"img\" aria-label=\"Fine-tuning flow: Mistral 7B plus LoRA adapters, merged, published to Hugging Face\">\n<path class=\"ln\" d=\"M120 55C160 55 160 75 190 75M120 100C160 100 160 75 190 75M290 75H315\"/>\n<rect class=\"bx\" x=\"20\" y=\"33\" width=\"100\" height=\"44\" rx=\"10\"/><text x=\"70\" y=\"60\">Mistral-7B</text>\n<rect class=\"bx\" x=\"20\" y=\"83\" width=\"100\" height=\"40\" rx=\"10\"/><text x=\"70\" y=\"108\">LoRA adapters</text>\n<rect class=\"hot\" x=\"190\" y=\"53\" width=\"100\" height=\"44\" rx=\"10\"/><text class=\"on\" x=\"240\" y=\"80\">Merged model</text>\n<rect class=\"bx\" x=\"315\" y=\"53\" width=\"90\" height=\"44\" rx=\"10\"/><text x=\"360\" y=\"80\">Hugging Face</text>\n</svg>",
  "EchoMind": "<svg viewBox=\"0 0 420 150\" role=\"img\" aria-label=\"Classification flow: MRI slices into MobileNetV2, output normal or disease\">\n<path class=\"ln\" d=\"M110 75H160M260 75C285 75 290 50 315 50M260 75C285 75 290 100 315 100\"/>\n<circle class=\"bx\" cx=\"65\" cy=\"75\" r=\"42\"/><circle class=\"bx\" cx=\"65\" cy=\"75\" r=\"22\"/><text x=\"65\" y=\"130\">MRI slices</text>\n<rect class=\"hot\" x=\"160\" y=\"52\" width=\"100\" height=\"46\" rx=\"10\"/><text class=\"on\" x=\"210\" y=\"80\">MobileNetV2</text>\n<rect class=\"bx\" x=\"315\" y=\"30\" width=\"85\" height=\"38\" rx=\"10\"/><text x=\"357\" y=\"54\">Normal</text>\n<rect class=\"bx\" x=\"315\" y=\"82\" width=\"85\" height=\"38\" rx=\"10\"/><text x=\"357\" y=\"106\">Disease</text>\n</svg>"
};

  document.getElementById("plist").innerHTML = projects.map(p => `
    <article class="card">
      <div class="fig">${diagrams[p.name] || ""}</div>
      <div class="body">
        <h3>${esc(p.name)}</h3>
        <div class="tag">${esc(p.tag)}</div>
        <div class="nums">${p.nums.map(([v, l]) => `<div><b>${esc(v)}</b><small>${esc(l)}</small></div>`).join("")}</div>
        ${list(p.points)}
        <div class="meta"><span>${esc(p.stack)}</span>${links(p)}</div>
      </div>
    </article>`).join("");

  document.getElementById("jlist").innerHTML = jobs.map(j => `
    <div class="job">
      <div class="when">${esc(j.when)}</div>
      <div><h3>${esc(j.title)}</h3><div class="org">${esc(j.org)}</div>${list(j.points)}</div>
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
  paint();
}
