(function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var form = document.getElementById("waitlist-form");
  var success = document.getElementById("waitlist-success");
  if (!form || !success) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      businessType: form.businessType.value,
      city: form.city.value.trim(),
      savedAt: new Date().toISOString()
    };

    if (!data.name || !data.email || !data.businessType || !data.city) {
      form.reportValidity();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      form.email.setCustomValidity("Enter a valid email address.");
      form.email.reportValidity();
      form.email.setCustomValidity("");
      return;
    }

    var key = "citelocal.waitlist";
    var existing = [];
    try {
      existing = JSON.parse(localStorage.getItem(key) || "[]");
      if (!Array.isArray(existing)) existing = [];
    } catch (err) {
      existing = [];
    }
    existing.push(data);
    localStorage.setItem(key, JSON.stringify(existing));
    form.hidden = true;
    success.classList.add("show");
  });
})();
