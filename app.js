(function () {
  const P = window.PROGRAMME;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  $("sponsor").textContent = "For the " + P.sponsor;
  $("title").textContent = P.title;
  $("subtitle").textContent = P.subtitle;
  $("dates").textContent = P.dates;
  $("location").textContent = P.location;
  $("overview").textContent = P.overview;
  $("deliveredBy").textContent = "Delivered by " + P.deliveredBy + ".";

  $("announcements").innerHTML = P.announcements
    .map((a) => `<li><span class="date">${esc(a.date)}</span><span>${esc(a.text)}</span></li>`).join("");

  $("outcomes").innerHTML = P.outcomes.map((o) => `<li>${esc(o)}</li>`).join("");

  $("days").innerHTML = P.days.map((d) => `
    <article class="day">
      <header><span class="dname">${esc(d.day)}</span><span class="ddate">${esc(d.date)}</span></header>
      <ol>${d.items.map((i) => `
        <li><span class="time">${esc(i.time)}</span>
          <div><strong>${esc(i.title)}</strong><span class="muted">${esc(i.detail)}</span></div></li>`).join("")}
      </ol>
    </article>`).join("");

  $("facultyList").innerHTML = P.faculty.map((f) => `
    <div class="card">
      <div class="avatar">${esc(f.name.replace(/^(Distinguished |Assoc\. )?(Professor |Prof\. )?(Dr )?/, "").trim().charAt(0))}</div>
      <div><strong>${esc(f.name)}</strong><span class="muted">${esc(f.role)}</span><span class="tag">${esc(f.session)}</span></div>
    </div>`).join("");

  $("venueName").textContent = P.venue.name;
  $("venueAddress").textContent = P.venue.address;
  $("mapLink").href = P.venue.mapUrl;
  $("venueNotes").innerHTML = P.venue.notes.map((n) => `<li>${esc(n)}</li>`).join("");

  $("resourceList").innerHTML = P.resources.map((r) => {
    const live = r.url && r.url.length > 0;
    return `<div class="row">
      <div><strong>${esc(r.title)}</strong><span class="muted">${esc(r.note)}</span></div>
      ${live ? `<a class="btn small" href="${esc(r.url)}" target="_blank" rel="noopener">Open</a>` : `<span class="pill">Soon</span>`}
    </div>`;
  }).join("");

  $("faqList").innerHTML = P.faqs.map((f) => `
    <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

  $("contactList").innerHTML = P.contact.map((c) => `
    <div class="card">
      <div><strong>${esc(c.name)}</strong><span class="muted">${esc(c.role)}</span>
      ${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ""}
      ${c.phone ? `<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>` : ""}</div>
    </div>`).join("");

  // Countdown (live: days, hours, minutes, seconds)
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    const ms = new Date(P.startDate) - new Date();
    const el = $("countdown");
    if (isNaN(ms)) return;
    if (ms <= 0) { el.textContent = "In progress"; return; }
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    el.innerHTML = `<em class="cd">${d}<small>d</small></em> <em class="cd">${pad(h)}<small>h</small></em> <em class="cd">${pad(m)}<small>m</small></em> <em class="cd">${pad(sec)}<small>s</small></em>`;
  }
  tick(); setInterval(tick, 1000);

  // Mobile menu
  const btn = $("menu"), nav = $("nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
})();
