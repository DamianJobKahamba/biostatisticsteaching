(function () {
  const soon = ["Quantifying disease", "Probability", "Confidence intervals", "Hypothesis testing", "Logistic regression"];
  const here = location.pathname.split("/").pop() || "index.html";
  const link = (href, text) => `<a href="${href}"${here === href ? ' class="on"' : ""}>${text}</a>`;
  document.getElementById("site-header").innerHTML = `
    <a class="brand" href="index.html">Biostatistics Bridge</a>
    <nav>
      ${link("index.html", "Home")}
      ${link("about.html", "About")}
      <div class="drop">
        <button type="button" aria-expanded="false">Modules ▾</button>
        <div class="menu">
          ${link("study-design.html", "Study design")}
          ${soon.map(s => `<span>${s} <small>soon</small></span>`).join("")}
        </div>
      </div>
    </nav>`;
  const drop = document.querySelector(".drop");
  const button = drop.querySelector("button");
  const set = open => { drop.classList.toggle("open", open); button.setAttribute("aria-expanded", open); };
  button.addEventListener("click", () => set(!drop.classList.contains("open")));
  drop.addEventListener("mouseenter", e => { if (matchMedia("(hover: hover)").matches) set(true); });
  drop.addEventListener("mouseleave", () => { if (matchMedia("(hover: hover)").matches) set(false); });
  document.addEventListener("click", e => { if (!drop.contains(e.target)) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
})();
