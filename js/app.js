(function () {
  var STORAGE_KEY = "citelocal.app.v2";
  var ENGINES = ["ChatGPT", "Perplexity", "Google AI Overviews", "Gemini"];
  var VIEWS = [
    { id: "onboarding", label: "Onboarding" },
    { id: "overview", label: "Overview" },
    { id: "prompts", label: "Prompt tracker" },
    { id: "sources", label: "Sources" },
    { id: "fixes", label: "Fix list" },
    { id: "report", label: "Weekly report" }
  ];

  function sampleState() {
    return {
      view: "overview",
      onboarded: true,
      lastScanAt: "2026-12-28T15:00:00.000Z",
      scanCount: 1,
      business: {
        name: "Bluebonnet Family Dental",
        category: "Dentist",
        city: "Austin, TX",
        address: "1842 S Congress Ave",
        zip: "78704",
        phone: "(512) 555-0148",
        website: "https://bluebonnetdental.example",
        competitors: ["South Lamar Dental", "Austin Smile Collective", "Capitol City Dentistry"],
        services: ["Emergency dentistry", "Family cleanings", "Invisalign", "Dental implants"]
      },
      prompts: defaultPrompts(),
      sources: defaultSources(),
      fixes: defaultFixes(),
      trend: [48, 51, 50, 54, 57, 59, 61, 62]
    };
  }

  function defaultPrompts() {
    return [
      prompt("best emergency dentist in Austin", {
        ChatGPT: mention(["South Lamar Dental", "Bluebonnet Family Dental", "Capitol City Dentistry"], 2, "neutral"),
        Perplexity: mention(["South Lamar Dental", "Austin Smile Collective"], null, "n/a"),
        "Google AI Overviews": mention(["South Lamar Dental", "Capitol City Dentistry"], null, "n/a"),
        Gemini: mention(["Bluebonnet Family Dental", "South Lamar Dental"], 1, "positive")
      }),
      prompt("family dentist near South Congress Austin", {
        ChatGPT: mention(["Bluebonnet Family Dental", "Austin Smile Collective"], 1, "positive"),
        Perplexity: mention(["Bluebonnet Family Dental", "South Lamar Dental"], 1, "positive"),
        "Google AI Overviews": mention(["Bluebonnet Family Dental"], 1, "positive"),
        Gemini: mention(["Bluebonnet Family Dental", "Capitol City Dentistry"], 1, "positive")
      }),
      prompt("Invisalign dentist Austin TX", {
        ChatGPT: mention(["Austin Smile Collective", "Bluebonnet Family Dental"], 2, "neutral"),
        Perplexity: mention(["Austin Smile Collective", "South Lamar Dental"], null, "n/a"),
        "Google AI Overviews": mention(["Bluebonnet Family Dental", "Austin Smile Collective"], 1, "positive"),
        Gemini: mention(["Austin Smile Collective"], null, "n/a")
      }),
      prompt("dental implants Austin reviews", {
        ChatGPT: mention(["South Lamar Dental", "Capitol City Dentistry"], null, "n/a"),
        Perplexity: mention(["South Lamar Dental", "Austin Smile Collective"], null, "n/a"),
        "Google AI Overviews": mention(["Capitol City Dentistry", "South Lamar Dental"], null, "n/a"),
        Gemini: mention(["South Lamar Dental"], null, "n/a")
      }),
      prompt("same day tooth extraction Austin", {
        ChatGPT: mention(["South Lamar Dental", "Bluebonnet Family Dental"], 2, "neutral"),
        Perplexity: mention(["South Lamar Dental"], null, "n/a"),
        "Google AI Overviews": mention(["Capitol City Dentistry"], null, "n/a"),
        Gemini: mention(["South Lamar Dental", "Bluebonnet Family Dental"], 2, "mixed")
      }),
      prompt("kids dentist Austin accepting new patients", {
        ChatGPT: mention(["Bluebonnet Family Dental", "Austin Smile Collective"], 1, "positive"),
        Perplexity: mention(["Austin Smile Collective", "Bluebonnet Family Dental"], 2, "positive"),
        "Google AI Overviews": mention(["Bluebonnet Family Dental"], 1, "positive"),
        Gemini: mention(["Austin Smile Collective"], null, "n/a")
      }),
      prompt("dentist open Saturday Austin", {
        ChatGPT: mention(["Capitol City Dentistry", "South Lamar Dental"], null, "n/a"),
        Perplexity: mention(["Capitol City Dentistry"], null, "n/a"),
        "Google AI Overviews": mention(["South Lamar Dental", "Capitol City Dentistry"], null, "n/a"),
        Gemini: mention(["Capitol City Dentistry", "Austin Smile Collective"], null, "n/a")
      }),
      prompt("affordable dentist Austin TX", {
        ChatGPT: mention(["Austin Smile Collective", "South Lamar Dental"], null, "n/a"),
        Perplexity: mention(["Austin Smile Collective"], null, "n/a"),
        "Google AI Overviews": mention(["Austin Smile Collective", "South Lamar Dental"], null, "n/a"),
        Gemini: mention(["Austin Smile Collective", "Capitol City Dentistry"], null, "n/a")
      })
    ];
  }

  function prompt(text, engines) {
    return { id: slug(text), text: text, engines: engines };
  }

  function mention(names, rank, sentiment) {
    return { mentioned: names, rank: rank, sentiment: sentiment };
  }

  function defaultSources() {
    return [
      { name: "Google Business Profile", type: "Maps / GBP", cited: true, present: true, nap: "consistent", note: "Hours and categories match the website." },
      { name: "Yelp", type: "Review platform", cited: true, present: true, nap: "drift", note: "Phone listed as (512) 555-0199 on one Yelp snapshot." },
      { name: "Reddit r/Austin", type: "Community", cited: true, present: false, nap: "n/a", note: "A thread recommends South Lamar Dental for implants; Bluebonnet is not named." },
      { name: "Healthgrades", type: "Directory", cited: true, present: true, nap: "drift", note: "Suite number missing versus the website footer." },
      { name: "Clinic website", type: "Owned", cited: true, present: true, nap: "consistent", note: "Homepage names the clinic, but there is no implant FAQ." },
      { name: "Austin Monthly", type: "Local news", cited: false, present: false, nap: "n/a", note: "No recent local coverage found in the sample set." },
      { name: "Apple Maps", type: "Maps", cited: false, present: true, nap: "drift", note: "Old phone number still published." },
      { name: "BBB", type: "Directory", cited: false, present: true, nap: "consistent", note: "Listing is present and consistent, rarely cited in this sample." }
    ];
  }

  function defaultFixes() {
    return [
      { id: "faq-schema", title: "Add FAQ + LocalBusiness schema", impact: "High", effort: "Low", status: "todo", why: "AI Overviews skipped the clinic on emergency and implant prompts. The site has no FAQPage markup." },
      { id: "nap", title: "Fix NAP inconsistencies across listings", impact: "High", effort: "Medium", status: "inprogress", why: "Yelp and Apple Maps still show an old phone number, so engines see conflicting facts." },
      { id: "reviews", title: "Ask for reviews that mention specific services", impact: "High", effort: "Low", status: "todo", why: "Implant and Saturday prompts cite competitors whose reviews name the service." },
      { id: "service-page", title: "Publish a service page answering a common question", impact: "Medium", effort: "Medium", status: "todo", why: "There is no page that answers “Do you offer same-day emergency visits in Austin?”" },
      { id: "reddit", title: "Prepare a helpful, non-promotional implant explainer", impact: "Medium", effort: "Medium", status: "todo", why: "Reddit is cited on implant prompts and currently names a competitor." }
    ];
  }

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return sampleState();
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.business) return sampleState();
      return parsed;
    } catch (err) {
      return sampleState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  var state = loadState();

  function $(id) { return document.getElementById(id); }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function youName() {
    return state.business.name;
  }

  function promptStats() {
    var you = youName();
    var mentionedPrompts = 0;
    var engineHits = { ChatGPT: 0, Perplexity: 0, "Google AI Overviews": 0, Gemini: 0 };
    var engineTotals = { ChatGPT: 0, Perplexity: 0, "Google AI Overviews": 0, Gemini: 0 };
    var voice = {};
    voice[you] = 0;
    state.business.competitors.forEach(function (c) { voice[c] = 0; });

    state.prompts.forEach(function (p) {
      var hit = false;
      ENGINES.forEach(function (engine) {
        var cell = p.engines[engine] || { mentioned: [], rank: null, sentiment: "n/a" };
        engineTotals[engine] += 1;
        if (cell.mentioned.indexOf(you) !== -1) {
          engineHits[engine] += 1;
          hit = true;
        }
        cell.mentioned.forEach(function (name) {
          if (voice[name] == null) voice[name] = 0;
          voice[name] += 1;
        });
      });
      if (hit) mentionedPrompts += 1;
    });

    var totalMentions = Object.keys(voice).reduce(function (sum, key) { return sum + voice[key]; }, 0) || 1;
    var sov = Object.keys(voice).map(function (name) {
      return { name: name, count: voice[name], pct: Math.round((voice[name] / totalMentions) * 100) };
    }).sort(function (a, b) { return b.count - a.count; });

    var mentionRate = state.prompts.length ? mentionedPrompts / state.prompts.length : 0;
    var engineAvg = ENGINES.reduce(function (sum, engine) {
      return sum + (engineTotals[engine] ? engineHits[engine] / engineTotals[engine] : 0);
    }, 0) / ENGINES.length;
    var napIssues = state.sources.filter(function (s) { return s.nap === "drift"; }).length;
    var score = Math.max(12, Math.min(96, Math.round(mentionRate * 55 + engineAvg * 30 + (napIssues ? 8 : 15))));

    return {
      mentionedPrompts: mentionedPrompts,
      engineHits: engineHits,
      engineTotals: engineTotals,
      sov: sov,
      score: score,
      napIssues: napIssues
    };
  }

  function renderNav() {
    var html = VIEWS.map(function (view) {
      var current = state.view === view.id ? ' aria-current="page"' : "";
      return '<button type="button" data-view="' + view.id + '"' + current + ">" + view.label + "</button>";
    }).join("");
    $("side-nav").innerHTML = html;
    $("mobile-nav").innerHTML = html;
  }

  function setView(view) {
    state.view = view;
    saveState();
    VIEWS.forEach(function (item) {
      $("view-" + item.id).classList.toggle("hidden", item.id !== view);
    });
    var titles = {
      onboarding: ["Onboarding", "Confirm the sample business, or edit it for this browser."],
      overview: ["Overview", state.business.name + " · " + state.business.city],
      prompts: ["Prompt tracker", "Local buyer questions and which businesses each engine named."],
      sources: ["Sources", "Where AI answers look, and whether your listing is present and consistent."],
      fixes: ["Fix list", "Prioritized weekly actions. Copy assets; a person publishes them."],
      report: ["Weekly report", "Printable summary of this sample workspace."]
    };
    $("view-title").textContent = titles[view][0];
    $("view-sub").textContent = titles[view][1];
    renderNav();
    renderCurrent();
  }

  function renderCurrent() {
    if (state.view === "onboarding") renderOnboarding();
    if (state.view === "overview") renderOverview();
    if (state.view === "prompts") renderPrompts();
    if (state.view === "sources") renderSources();
    if (state.view === "fixes") renderFixes();
    if (state.view === "report") renderReport();
  }

  function renderOnboarding() {
    var b = state.business;
    $("view-onboarding").innerHTML =
      '<div class="notice">Prefilled with a fictional dental clinic in Austin, TX. Saving updates this demo workspace only.</div>' +
      '<form class="card stack" id="onboard-form">' +
        field("Business name", "name", b.name) +
        '<label>Category<select name="category">' +
          ["Dentist", "Med spa", "Plumber", "HVAC", "Law firm", "Salon", "Restaurant"].map(function (c) {
            return '<option' + (c === b.category ? " selected" : "") + ">" + c + "</option>";
          }).join("") +
        "</select></label>" +
        field("City", "city", b.city) +
        field("Street address", "address", b.address) +
        field("ZIP", "zip", b.zip) +
        field("Phone", "phone", b.phone) +
        field("Website", "website", b.website) +
        '<label>Competitors (comma separated)<input name="competitors" value="' + escapeHtml(b.competitors.join(", ")) + '"></label>' +
        '<label>Services (comma separated)<input name="services" value="' + escapeHtml(b.services.join(", ")) + '"></label>' +
        '<button class="btn btn-primary" type="submit">Save and open overview</button>' +
      "</form>";

    $("onboard-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var form = event.target;
      state.business = {
        name: form.name.value.trim() || b.name,
        category: form.category.value,
        city: form.city.value.trim() || b.city,
        address: form.address.value.trim(),
        zip: form.zip.value.trim(),
        phone: form.phone.value.trim(),
        website: form.website.value.trim(),
        competitors: splitList(form.competitors.value),
        services: splitList(form.services.value)
      };
      state.onboarded = true;
      saveState();
      setView("overview");
    });
  }

  function field(label, name, value) {
    return '<label>' + label + '<input name="' + name + '" value="' + escapeHtml(value) + '"></label>';
  }

  function splitList(value) {
    return value.split(",").map(function (item) { return item.trim(); }).filter(Boolean);
  }

  function renderOverview() {
    var stats = promptStats();
    var you = youName();
    $("view-overview").innerHTML =
      '<div class="notice">Scores below are computed from the labeled sample prompt set in this demo.</div>' +
      '<div class="grid-4">' +
        kpi("AI Visibility Score", stats.score, "From mentions, engines, and listing consistency") +
        kpi("Share of voice", (stats.sov.filter(function (r) { return r.name === you; })[0] || { pct: 0 }).pct + "%", "Your mentions vs tracked competitors") +
        kpi("Prompts mentioning you", stats.mentionedPrompts + " / " + state.prompts.length, "Across any tracked engine") +
        kpi("Listing issues", String(stats.napIssues), "Sources with NAP drift") +
      "</div>" +
      '<div class="grid-2" style="margin-top:14px;">' +
        '<article class="card"><h2>Share of voice</h2>' + stats.sov.map(function (row) {
          return '<div class="sov-row"><span>' + escapeHtml(row.name) + (row.name === you ? " (you)" : "") +
            '</span><div class="bar"><span style="width:' + row.pct + '%"></span></div><strong>' + row.pct + "%</strong></div>";
        }).join("") + "</article>" +
        '<article class="card"><h2>Mention trend</h2><p class="muted">Sample weekly visibility score</p>' + trendChart(state.trend) + "</article>" +
      "</div>" +
      '<article class="card" style="margin-top:14px;"><h2>Per-engine breakdown</h2><div class="grid-4">' +
        ENGINES.map(function (engine) {
          var hits = stats.engineHits[engine];
          var total = stats.engineTotals[engine] || 1;
          var pct = Math.round((hits / total) * 100);
          return '<div><strong>' + engine + "</strong><p class=\"muted\">" + hits + " of " + total + " prompts mention you</p>" +
            '<div class="bar"><span style="width:' + pct + '%"></span></div></div>';
        }).join("") +
      "</div></article>" +
      '<article class="card" style="margin-top:14px;"><h2>Why you are missing</h2><ul>' +
        "<li>Implant, Saturday, and affordable prompts never name the clinic; competitors with service-specific reviews take those answers.</li>" +
        "<li>Google AI Overviews often cites directories; two of yours still have NAP drift.</li>" +
        "<li>The website is cited for branded and neighborhood prompts, but it lacks FAQ schema for emergency and implant questions.</li>" +
      "</ul></article>";
  }

  function kpi(label, value, hint) {
    return '<article class="card kpi"><span class="muted">' + label + "</span><strong>" + value + "</strong><span class=\"muted\">" + hint + "</span></article>";
  }

  function trendChart(points) {
    var w = 520, h = 180, pad = 24;
    var max = 100, min = 0;
    var coords = points.map(function (p, i) {
      var x = pad + (i * (w - pad * 2)) / Math.max(points.length - 1, 1);
      var y = h - pad - ((p - min) / (max - min)) * (h - pad * 2);
      return [x, y];
    });
    var line = coords.map(function (c, i) { return (i ? "L" : "M") + c[0] + " " + c[1]; }).join(" ");
    var dots = coords.map(function (c) {
      return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="3.5" fill="#0f3d3a"/>';
    }).join("");
    return '<svg class="chart" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Mention trend chart">' +
      '<rect width="' + w + '" height="' + h + '" fill="#fffdf8"/>' +
      '<path d="' + line + '" fill="none" stroke="#1f7a70" stroke-width="3"/>' + dots + "</svg>";
  }

  function renderPrompts() {
    var you = youName();
    $("view-prompts").innerHTML =
      '<form class="card row-actions no-print" id="add-prompt" style="margin-bottom:14px;">' +
        '<input name="text" placeholder="Add a local buyer prompt" required style="flex:1;min-width:220px;">' +
        '<button class="btn btn-primary" type="submit">Add prompt</button>' +
      "</form>" +
      '<div class="card" style="overflow:auto;"><table><thead><tr><th>Prompt</th>' +
        ENGINES.map(function (e) { return "<th>" + e + "</th>"; }).join("") +
        "<th>Your rank</th><th>Sentiment</th><th></th></tr></thead><tbody>" +
        state.prompts.map(function (p) {
          var ranks = [];
          var sentiments = [];
          var cells = ENGINES.map(function (engine) {
            var cell = p.engines[engine] || { mentioned: [], rank: null, sentiment: "n/a" };
            if (cell.rank) ranks.push(cell.rank);
            if (cell.sentiment && cell.sentiment !== "n/a") sentiments.push(cell.sentiment);
            var mentionedYou = cell.mentioned.indexOf(you) !== -1;
            return "<td>" + (mentionedYou ? '<span class="tag good">You</span> ' : '<span class="tag bad">Missing</span> ') +
              escapeHtml(cell.mentioned.join(", ") || "No names") + "</td>";
          }).join("");
          var best = ranks.length ? Math.min.apply(null, ranks) : "—";
          var sentiment = sentiments[0] || "n/a";
          return "<tr><td>" + escapeHtml(p.text) + "</td>" + cells + "<td>" + best + "</td><td>" +
            escapeHtml(sentiment) + '</td><td class="no-print"><button class="btn btn-danger" data-remove="' +
            escapeHtml(p.id) + '" type="button">Remove</button></td></tr>';
        }).join("") +
      "</tbody></table></div>";

    $("add-prompt").addEventListener("submit", function (event) {
      event.preventDefault();
      var text = event.target.text.value.trim();
      if (!text) return;
      state.prompts.push(simulatePrompt(text));
      saveState();
      renderPrompts();
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-remove]"), function (btn) {
      btn.addEventListener("click", function () {
        state.prompts = state.prompts.filter(function (p) { return p.id !== btn.getAttribute("data-remove"); });
        saveState();
        renderPrompts();
      });
    });
  }

  function simulatePrompt(text) {
    var seed = hashString(text + "|" + state.business.name + "|" + state.scanCount);
    var engines = {};
    ENGINES.forEach(function (engine, idx) {
      var pool = [state.business.name].concat(state.business.competitors);
      var mentioned = [];
      pool.forEach(function (name, n) {
        if (((seed >> (n + idx)) & 1) === 1) mentioned.push(name);
      });
      if (!mentioned.length) mentioned.push(pool[seed % pool.length]);
      var rankIndex = mentioned.indexOf(state.business.name);
      engines[engine] = {
        mentioned: mentioned,
        rank: rankIndex === -1 ? null : rankIndex + 1,
        sentiment: rankIndex === -1 ? "n/a" : ["positive", "neutral", "mixed"][seed % 3]
      };
    });
    return { id: slug(text) + "-" + seed, text: text, engines: engines };
  }

  function renderSources() {
    $("view-sources").innerHTML =
      '<div class="card" style="overflow:auto;"><table><thead><tr><th>Source</th><th>Type</th><th>Cited by AI</th><th>You present</th><th>NAP check</th><th>Notes</th></tr></thead><tbody>' +
      state.sources.map(function (s) {
        var napClass = s.nap === "consistent" ? "good" : s.nap === "drift" ? "bad" : "warn";
        return "<tr><td>" + escapeHtml(s.name) + "</td><td>" + escapeHtml(s.type) + "</td><td>" +
          (s.cited ? '<span class="tag good">Cited</span>' : '<span class="tag">Not cited</span>') + "</td><td>" +
          (s.present ? '<span class="tag good">Present</span>' : '<span class="tag bad">Absent</span>') + "</td><td>" +
          '<span class="tag ' + napClass + '">' + escapeHtml(s.nap) + "</span></td><td>" + escapeHtml(s.note) + "</td></tr>";
      }).join("") +
      "</tbody></table></div>" +
      '<article class="card" style="margin-top:14px;"><h2>Canonical NAP</h2><p>' +
      escapeHtml(state.business.name) + "<br>" +
      escapeHtml(state.business.address) + ", " + escapeHtml(state.business.city) + " " + escapeHtml(state.business.zip) + "<br>" +
      escapeHtml(state.business.phone) + "</p><p class=\"muted\">Use this exact name, address, and phone on every listing. The sample flags Yelp, Healthgrades, and Apple Maps as drifted.</p></article>";
  }

  function schemaJson() {
    var b = state.business;
    var data = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": b.category === "Dentist" ? "Dentist" : "LocalBusiness",
          name: b.name,
          address: {
            "@type": "PostalAddress",
            streetAddress: b.address,
            addressLocality: b.city.split(",")[0],
            addressRegion: (b.city.split(",")[1] || "").trim(),
            postalCode: b.zip,
            addressCountry: "US"
          },
          telephone: b.phone,
          url: b.website,
          areaServed: b.city
        },
        {
          "@type": "FAQPage",
          mainEntity: faqItems().map(function (item) {
            return {
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a }
            };
          })
        }
      ]
    };
    return JSON.stringify(data, null, 2);
  }

  function faqItems() {
    var b = state.business;
    var service = b.services[0] || "appointments";
    return [
      { q: "Do you offer " + service.toLowerCase() + " in " + b.city.split(",")[0] + "?", a: b.name + " provides " + service.toLowerCase() + " for patients in " + b.city + ". Call " + b.phone + " to ask about same-week availability." },
      { q: "Where is " + b.name + " located?", a: b.name + " is at " + b.address + ", " + b.city + " " + b.zip + "." },
      { q: "How do I book a visit?", a: "Call " + b.phone + " or visit " + b.website + ". New patients are welcome." }
    ];
  }

  function faqText() {
    return faqItems().map(function (item) { return "Q: " + item.q + "\nA: " + item.a; }).join("\n\n");
  }

  function reviewTemplate() {
    var b = state.business;
    var service = b.services[0] || "your visit";
    return "Hi {{first_name}}, thank you for visiting " + b.name + ". If we helped with " + service.toLowerCase() +
      ", would you share a short review and mention that service? It helps neighbors find a local " +
      b.category.toLowerCase() + " in " + b.city.split(",")[0] + ". Review link: {{review_url}}";
  }

  function renderFixes() {
    $("view-fixes").innerHTML =
      '<div class="notice">Human approval required. CiteLocal never auto-posts listings, reviews, or website changes.</div>' +
      state.fixes.map(function (fix) {
        return '<article class="card" style="margin-bottom:12px;"><div class="row-actions" style="justify-content:space-between;">' +
          "<div><h2>" + escapeHtml(fix.title) + "</h2><p class=\"muted\">" + escapeHtml(fix.why) + "</p></div>" +
          '<div><span class="tag">' + escapeHtml(fix.impact) + " impact</span> <span class=\"tag\">" + escapeHtml(fix.effort) + " effort</span></div></div>" +
          '<label>Status<select data-status="' + fix.id + '">' +
            option("todo", "To do", fix.status) + option("inprogress", "In progress", fix.status) + option("done", "Done", fix.status) +
          "</select></label></article>";
      }).join("") +
      assetBlock("FAQ text", "faq-text", faqText()) +
      assetBlock("LocalBusiness + FAQPage JSON-LD", "schema-text", schemaJson()) +
      assetBlock("Review-request message", "review-text", reviewTemplate());

    Array.prototype.forEach.call(document.querySelectorAll("[data-status]"), function (select) {
      select.addEventListener("change", function () {
        var id = select.getAttribute("data-status");
        state.fixes.forEach(function (fix) {
          if (fix.id === id) fix.status = select.value;
        });
        saveState();
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
      btn.addEventListener("click", function () {
        var el = $(btn.getAttribute("data-copy"));
        copyText(el.textContent, btn);
      });
    });
  }

  function option(value, label, current) {
    return '<option value="' + value + '"' + (current === value ? " selected" : "") + ">" + label + "</option>";
  }

  function assetBlock(title, id, text) {
    return '<article class="card" style="margin-top:12px;"><div class="row-actions" style="justify-content:space-between;"><h2>' +
      title + '</h2><button class="btn btn-ghost no-print" type="button" data-copy="' + id + '">Copy</button></div>' +
      '<pre class="asset" id="' + id + '">' + escapeHtml(text) + "</pre></article>";
  }

  function copyText(text, btn) {
    function done() {
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = "Copy"; }, 1200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (err) {}
    document.body.removeChild(area);
  }

  function renderReport() {
    var stats = promptStats();
    var you = youName();
    var openFixes = state.fixes.filter(function (f) { return f.status !== "done"; });
    $("view-report").innerHTML =
      '<article class="card">' +
        "<h2>Weekly AI visibility report</h2>" +
        '<p class="muted">Sample data — demo business, not real results. Simulated scan' +
        (state.lastScanAt ? " · last run " + new Date(state.lastScanAt).toLocaleString() : "") + "</p>" +
        "<p><strong>" + escapeHtml(state.business.name) + "</strong> · " + escapeHtml(state.business.category) +
        " · " + escapeHtml(state.business.city) + "</p>" +
        "<p>AI Visibility Score: <strong>" + stats.score + "</strong></p>" +
        "<p>Share of voice: <strong>" + ((stats.sov.filter(function (r) { return r.name === you; })[0] || { pct: 0 }).pct) + "%</strong></p>" +
        "<p>Prompts mentioning you: <strong>" + stats.mentionedPrompts + " of " + state.prompts.length + "</strong></p>" +
        "<h3>Engine coverage</h3><ul>" +
          ENGINES.map(function (engine) {
            return "<li>" + engine + ": " + stats.engineHits[engine] + " of " + stats.engineTotals[engine] + " prompts</li>";
          }).join("") +
        "</ul>" +
        "<h3>Open fixes</h3><ol>" +
          openFixes.map(function (fix) { return "<li>" + escapeHtml(fix.title) + " — " + escapeHtml(fix.status) + "</li>"; }).join("") +
        "</ol>" +
        "<h3>Source issues</h3><ul>" +
          state.sources.filter(function (s) { return s.nap === "drift" || !s.present; }).map(function (s) {
            return "<li>" + escapeHtml(s.name) + ": " + escapeHtml(s.note) + "</li>";
          }).join("") +
        "</ul>" +
        '<p class="no-print"><button class="btn btn-primary" type="button" id="print-report">Print report</button></p>' +
      "</article>";
    $("print-report").addEventListener("click", function () { window.print(); });
  }

  function runScan() {
    var panel = $("scan-panel");
    var log = $("scan-log");
    panel.classList.remove("hidden");
    log.textContent = "";
    var steps = [
      "Simulated scan started. No live AI engines are contacted.",
      "Checking ChatGPT sample answers…",
      "Checking Perplexity sample answers…",
      "Checking Google AI Overviews sample answers…",
      "Checking Gemini sample answers…",
      "Comparing cited sources and NAP fields…",
      "Writing deterministic demo results to this browser…"
    ];
    var i = 0;
    $("scan-btn").disabled = true;
    function tick() {
      if (i < steps.length) {
        log.textContent += steps[i] + "\n";
        i += 1;
        setTimeout(tick, 280);
        return;
      }
      state.scanCount += 1;
      state.lastScanAt = new Date().toISOString();
      var last = state.trend[state.trend.length - 1] || 60;
      var next = Math.max(40, Math.min(88, last + ((hashString(state.business.name + state.scanCount) % 5) - 2)));
      state.trend = state.trend.concat([next]).slice(-8);
      if (state.business.name === "Bluebonnet Family Dental") {
        state.prompts = defaultPrompts();
        state.sources = defaultSources();
      } else {
        state.prompts = state.prompts.map(function (p) { return simulatePrompt(p.text); });
      }
      saveState();
      $("scan-btn").disabled = false;
      log.textContent += "Simulated scan complete. These are sample results, not real AI output.\n";
      renderCurrent();
    }
    tick();
  }

  function resetSample() {
    state = sampleState();
    saveState();
    $("scan-panel").classList.add("hidden");
    setView("overview");
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-view]");
    if (btn) setView(btn.getAttribute("data-view"));
  });
  $("scan-btn").addEventListener("click", runScan);
  $("reset-btn").addEventListener("click", resetSample);
  $("reset-btn-mobile").addEventListener("click", resetSample);

  if (!state.onboarded) state.view = "onboarding";
  setView(state.view || "overview");
})();
