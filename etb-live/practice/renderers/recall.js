/* Closed-answer retrieval. Only match flags leave the input fields. */
(function (PP) {
  "use strict";
  const { esc } = PP.util;
  // Case, dashes, spacing, outer punctuation, and a leading "the", "a", or "an" don't count against a match.
  const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[-–—]/g, " ").replace(/\s+/g, " ").trim()
    .replace(/^["'“‘(]+|[.,;:!?"'”’)]+$/g, "").replace(/^(the|a|an) /, "").trim();

  PP.register("recall", {
    render(host, activity, ctx) {
      const st = ctx.state;
      const items = activity.items;
      function next() {
        const item = items[PP.deal(st, "items", items.length, 1)[0]];
        st.unit = item.id; st.version = item._v; st.result = null;
        ctx.save();
        return item;
      }
      let unit = items.find(item => item.id === st.unit) || next();
      if (st.version !== unit._v) {
        st.version = unit._v; st.result = null;
        ctx.save();
      }

      function draw(focus) {
        const list = unit.answers.length > 1, done = st.result !== null;
        const model = unit.answers.map(group => group[0]).join(", ");
        let h = '<div class="pp-card"><div class="pp-prompt" tabindex="-1">' + esc(unit.prompt) + '</div></div>';
        if (done) {
          const correct = st.result.every(Boolean);
          h += '<div class="pp-feedback' + (correct ? '' : ' pp-bad') + '" role="status"><b>' +
            (correct ? 'Correct.' : 'Review the answer.') + '</b><p>' + esc(model) + '</p><p>' + esc(unit.why) + '</p></div>';
        } else {
          ctx.shown(unit.id);
          h += '<div class="pp-recall">' + (list ? '<p>Enter the answers in any order, one per box.</p>' : '') +
            unit.answers.map((_, i) => '<label class="pp-sortrow">' + (list ? 'Answer ' + (i + 1) : 'Your answer') +
              '<input type="text" maxlength="80" autocomplete="off" spellcheck="false" required></label>').join("") + '</div>';
        }
        h += '<div class="pp-actions"><button id="pp-go" type="button" class="pp-primary">' +
          (done ? 'Next question' : 'Check answer') + '</button></div>';
        host.innerHTML = h;
        if (done) {
          host.querySelector("#pp-go").onclick = () => {
            unit = next();
            if (!ctx.roundDone()) draw(true);
          };
        } else {
          const inputs = [...host.querySelectorAll("input")];
          function check() {
            if (inputs.some(input => !input.reportValidity())) return;
            const values = new Set(inputs.map(input => normalize(input.value)));
            st.result = unit.answers.map(group => group.some(answer => values.has(normalize(answer))));
            ctx.record(unit, {
              correct: st.result.every(Boolean), resp: { matched: st.result.slice() },
              review: { q: unit.prompt, r: model, w: unit.why }
            });
            ctx.count(); ctx.save(); draw(false);
            host.querySelector("#pp-go").focus();
          }
          host.querySelector("#pp-go").onclick = check;
          for (const input of inputs) input.onkeydown = e => {
            if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); check(); }
          };
        }
        if (focus) host.querySelector(".pp-prompt").focus();
        ctx.resized();
      }
      draw(false);
    }
  });
})(window.PP);
