/*!
 * panel.js 1.0.0
 * Draws a compact scene panel for a text game from a small data object.
 * Built for inline HTML widgets in Claude chats: it relies on the host page
 * for its color variables and for the Tabler icon font.
 * Usage and data format: see README.md in this folder.
 */
(function (root) {
  "use strict";

  var CSS = [
    ".hb{background:var(--surface-2);border:0.5px solid var(--border);border-radius:12px;padding:12px 14px;font-size:13px;line-height:1.35;color:var(--text-primary);overflow-wrap:anywhere;text-align:left}",
    ".hb .sec{border-top:0.5px solid var(--border);margin-top:10px;padding-top:10px}",
    ".hb .dim{color:var(--text-secondary)}",
    ".hb .mu{color:var(--text-muted)}",
    ".hb .hd{font-size:12px}",
    ".hb .gi{font-size:16px;vertical-align:-3px}",
    ".hb .pl{font-size:16px;font-weight:500;margin:4px 0 0;color:var(--text-primary)}",
    ".hb .row{display:flex;flex-wrap:wrap;gap:6px}",
    ".hb .cr{margin-top:8px}",
    ".hb .chip{font-size:12px;padding:2px 8px;border-radius:var(--radius);background:var(--bg-neutral)}",
    ".hb .wn{background:var(--bg-warning);color:var(--text-warning)}",
    ".hb .ok{background:var(--bg-success);color:var(--text-success)}",
    ".hb .bad{background:var(--bg-danger);color:var(--text-danger)}",
    ".hb .who{padding:3px 10px 3px 6px;border-radius:var(--radius);background:var(--bg-neutral)}",
    ".hb .who i{font-size:15px;vertical-align:-2px}",
    ".hb .w{background:var(--bg-tint-violet,var(--bg-accent));color:var(--text-tint-violet,var(--text-accent))}",
    ".hb .vit{display:grid;grid-template-columns:auto minmax(40px,1fr) auto;column-gap:10px;row-gap:6px;align-items:center}",
    ".hb .vit>span{white-space:nowrap}",
    ".hb .num{text-align:right;font-variant-numeric:tabular-nums}",
    ".hb .tr{height:6px;border-radius:3px;background:var(--bg-neutral);overflow:hidden}",
    ".hb .tr div{height:100%;border-radius:3px}",
    ".hb .rh{display:flex;align-items:center;justify-content:space-between;gap:8px}",
    ".hb .di{font-size:16px;vertical-align:-3px}",
    ".hb .rd{margin-top:2px}",
    ".hb .rd+.rh,.hb .rh+.rh{margin-top:8px}",
    ".hb .act{display:flex;flex-wrap:wrap;gap:8px}",
    ".hb .act button{flex:1 1 0;min-width:max-content;min-height:44px;height:auto;white-space:nowrap}"
  ].join("");

  var HUES = { red: 1, orange: 1, yellow: 1, green: 1, aqua: 1, blue: 1, violet: 1, magenta: 1 };
  var FILLS = ["var(--fill-danger)", "var(--fill-accent)", "var(--solid-muted,var(--text-muted))"];
  var KINDS = { danger: FILLS[0], accent: FILLS[1], muted: FILLS[2] };
  var PEOPLE = {
    f: ["gender-female", "Woman", "Women", " w"],
    m: ["gender-male", "Man", "Men", ""],
    "?": ["user-question", "Unknown", "Unknown", ""],
    a: ["paw", "Animal", "Animals", ""]
  };
  var BUTTONS = [
    ["Sheet", "Show my character sheet"],
    ["Journal", "Show my journal: quests, people met and open threads"]
  ];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = String(text);
    return node;
  }

  function icon(name, cls, label) {
    var node = el("i", "ti ti-" + String(name).replace(/^ti-/, "").replace(/[^a-z0-9-]/g, "") + (cls ? " " + cls : ""));
    if (label) {
      node.setAttribute("role", "img");
      node.setAttribute("aria-label", label);
    } else {
      node.setAttribute("aria-hidden", "true");
    }
    return node;
  }

  function list(value) {
    return Array.isArray(value) ? value : [];
  }

  function send(text) {
    /* The host may expose sendPrompt as a global binding or as a window property. */
    if (typeof sendPrompt === "function") sendPrompt(text);
    else if (typeof root.sendPrompt === "function") root.sendPrompt(text);
  }

  function ensureCss() {
    if (document.getElementById("tgp-css")) return;
    var style = el("style");
    style.id = "tgp-css";
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  function header(d) {
    var head = el("div", "dim hd");
    if (d.icon) {
      var mark = icon(d.icon, "gi");
      if (HUES[d.hue]) mark.style.color = "var(--text-tint-" + d.hue + ",var(--text-accent))";
      head.appendChild(mark);
      head.appendChild(document.createTextNode(" "));
    }
    var parts = [];
    if (d.game) parts.push(String(d.game));
    if (d.when) parts.push(String(d.when));
    head.appendChild(document.createTextNode(parts.join(" · ")));
    return head;
  }

  function chips(items) {
    var row = el("div", "row dim cr");
    items.forEach(function (item) {
      var text = String(item);
      var warn = text.charAt(0) === "!";
      row.appendChild(el("span", "chip" + (warn ? " wn" : ""), warn ? text.slice(1) : text));
    });
    return row;
  }

  function gauges(items) {
    var grid = el("div", "sec vit");
    items.forEach(function (g, index) {
      g = Array.isArray(g) ? g : [g];
      grid.appendChild(el("span", "dim", g[0]));
      if (g[1] == null) {
        grid.appendChild(el("div", "tr"));
        grid.appendChild(el("span", "num mu", "Locked"));
      } else if (g[2] == null) {
        grid.appendChild(el("span"));
        grid.appendChild(el("span", "num", g[1]));
      } else {
        var value = Number(g[1]);
        var max = Number(g[2]);
        var share = max > 0 && value > 0 ? Math.min(100, (value / max) * 100) : 0;
        var track = el("div", "tr");
        var fill = el("div");
        fill.style.width = share.toFixed(1) + "%";
        fill.style.background = KINDS[g[4]] || FILLS[Math.min(index, 2)];
        track.appendChild(fill);
        grid.appendChild(track);
        grid.appendChild(el("span", "num", g[1] + " / " + g[2] + (g[3] ? " " + g[3] : "")));
      }
    });
    return grid;
  }

  function people(items) {
    if (!items.length) return el("div", "sec dim", "Alone");
    var row = el("div", "sec row");
    items.forEach(function (item) {
      var text = String(item);
      var known = text.charAt(1) === " " && PEOPLE[text.charAt(0)];
      var kind = known || PEOPLE["?"];
      var name = known ? text.slice(2) : text;
      var tag = el("span", "who" + kind[3]);
      tag.appendChild(icon(kind[0], "", name.indexOf("×") >= 0 ? kind[2] : kind[1]));
      tag.appendChild(document.createTextNode(" " + name));
      row.appendChild(tag);
    });
    return row;
  }

  function rolls(items) {
    var box = el("div", "sec");
    items.forEach(function (r) {
      r = Array.isArray(r) ? r : [r];
      var head = el("div", "rh");
      var what = el("span");
      what.appendChild(icon("dice-5", "dim di"));
      what.appendChild(document.createTextNode(" " + (r[0] == null ? "Roll" : r[0])));
      head.appendChild(what);
      if (r[1] != null) {
        var result = String(r[1]);
        var sign = result.charAt(0);
        var cls = sign === "+" ? " ok" : sign === "-" ? " bad" : "";
        head.appendChild(el("span", "chip" + cls, cls ? result.slice(1) : result));
      }
      box.appendChild(head);
      if (r[2] != null) box.appendChild(el("div", "dim rd", r[2]));
    });
    return box;
  }

  function buttons(items) {
    var row = el("div", "sec act");
    items.forEach(function (b) {
      var button = el("button", "", b[0] + " ↗");
      button.type = "button";
      button.addEventListener("click", function () {
        send(String(b[1]));
      });
      row.appendChild(button);
    });
    return row;
  }

  function render(data, target) {
    var d = data || {};
    var host = typeof target === "string" ? document.getElementById(target) : target || document.getElementById("tgp");
    if (!host) return null;
    ensureCss();
    var box = el("div", "hb");
    if (d.icon || d.game || d.when) box.appendChild(header(d));
    if (d.place) box.appendChild(el("p", "pl", d.place));
    if (list(d.chips).length) box.appendChild(chips(d.chips));
    if (list(d.gauges).length) box.appendChild(gauges(d.gauges));
    box.appendChild(people(list(d.people)));
    if (list(d.rolls).length) box.appendChild(rolls(d.rolls));
    var actions = Array.isArray(d.buttons) ? d.buttons : d.buttons === false || d.buttons === 0 ? [] : BUTTONS;
    if (actions.length) box.appendChild(buttons(actions));
    host.textContent = "";
    host.appendChild(box);
    return box;
  }

  root.TGP = { render: render, version: "1.0.0" };

  /* Pages hand over data with (window.TGPQ = window.TGPQ || []).push(data).
     Anything queued before this file loaded is drawn now; later pushes draw at once. */
  var queued = Array.isArray(root.TGPQ) ? root.TGPQ : [];
  root.TGPQ = {
    push: function (data) {
      render(data);
    }
  };
  queued.forEach(function (data) {
    render(data);
  });
})(window);
