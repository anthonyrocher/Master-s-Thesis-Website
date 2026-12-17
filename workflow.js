/* =========================================================================
   workflow.js -- collapsible code previews for workflow.qmd
   Every code chunk carrying `class-source: fold-chunk` is wrapped in a
   .code-preview container and followed by an expand/collapse button.
   Chunks shorter than the preview height are left untouched.
   ========================================================================= */
document.addEventListener("DOMContentLoaded", function () {
  var NS = "http://www.w3.org/2000/svg";
  var PREVIEW_HEIGHT = 220; // keep in sync with .code-preview in workflow.css

  function chevron() {
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 72 24");
    svg.setAttribute("aria-hidden", "true");
    var line = document.createElementNS(NS, "polyline");
    line.setAttribute("points", "4,8 36,20 68,8");
    line.setAttribute("stroke", "currentColor");
    line.setAttribute("stroke-width", "3");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("stroke-linejoin", "round");
    line.setAttribute("fill", "none");
    svg.appendChild(line);
    return svg;
  }

  document.querySelectorAll("div.sourceCode.fold-chunk, pre.fold-chunk").forEach(function (el) {
    // Quarto may put the class on both the <div> and the inner <pre>: handle the outer one only
    if (el.tagName === "PRE" && el.closest("div.sourceCode.fold-chunk")) return;
    // With the `filename` option, fold the whole block (header included)
    var target = el.closest(".code-with-filename") || el;
    if (target.scrollHeight <= PREVIEW_HEIGHT + 40) return;

    var wrapper = document.createElement("div");
    wrapper.className = "code-preview";
    target.parentNode.insertBefore(wrapper, target);
    wrapper.appendChild(target);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "expand-btn";
    btn.setAttribute("aria-expanded", "false");
    var label = document.createElement("span");
    label.textContent = "Show full code";
    btn.appendChild(chevron());
    btn.appendChild(label);
    wrapper.parentNode.insertBefore(btn, wrapper.nextSibling);

    btn.addEventListener("click", function () {
      var open = wrapper.classList.toggle("expanded");
      btn.classList.toggle("expanded", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      label.textContent = open ? "Collapse" : "Show full code";
      if (!open) wrapper.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  });
});
