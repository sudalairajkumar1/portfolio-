(function () {
  const projects = [
    { id: 1, code: "01", title: "Student Attendance Management System", cat: ["web"], status: "Completed", desc: "Description and feature details are awaiting confirmation.", tech: ["HTML", "CSS", "JavaScript", "MySQL"], features: ["Awaiting confirmation."] },
    { id: 2, code: "02", title: "Smart Expense Tracker and AI Budget Planner", cat: ["web", "ai"], status: "Pending", desc: "Project details and technologies are awaiting confirmation.", tech: ["Awaiting Confirmation"], features: ["Awaiting confirmation."] },
    { id: 3, code: "03", title: "SMS Spam Detection System", cat: ["web", "security"], status: "Confirmed", desc: "Cybersecurity app detecting spam messages using keywords, URL analysis, and social engineering cues.", tech: ["React.js", "Spring Boot", "MySQL"], features: ["Spam prediction", "Detection history", "Statistics dashboard", "Message analysis"] },
    { id: 4, code: "04", title: "Cyber Guard AI – Phishing Detection Platform", cat: ["ai", "security"], status: "Confirmed", desc: "Phishing detection platform using ML and NLP for URL and email analysis.", tech: ["Python", "Machine Learning", "NLP"], features: ["URL classification (Random Forest)", "Email classification (Naive Bayes + NLP)"] }
  ];

  const grid = document.getElementById("projectsGrid");
  const btns = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("projectModal");
  const body = document.getElementById("modalBody");

  function render(filter = "all") {
    if (!grid) return;
    const list = filter === "all" ? projects : projects.filter(p => p.cat.includes(filter));
    grid.innerHTML = list.map(p => `
      <article class="panel project-card" data-tilt>
        <div>
          <div class="project-banner">PROJECT ${p.code}</div>
          <span class="tl-period">${p.status}</span>
          <h3>${p.title}</h3>
          <p class="muted" style="margin-top:0.5rem;">${p.desc}</p>
          <div class="project-tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        </div>
        <button class="btn btn-outline" data-id="${p.id}">View Details</button>
      </article>
    `).join("");

    grid.querySelectorAll("[data-id]").forEach(b => b.addEventListener("click", () => {
      const p = projects.find(x => x.id === Number(b.dataset.id));
      if (!p) return;
      body.innerHTML = `<span class="tl-period">${p.status}</span><h2>${p.title}</h2><p class="muted" style="margin:0.8rem 0;">${p.desc}</p><h4>Features</h4><ul style="margin:0.5rem 0 1rem 1.2rem;">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>`;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }));
    if (window.initTilt) window.initTilt();
  }

  btns.forEach(b => b.addEventListener("click", () => {
    btns.forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    render(b.dataset.filter);
  }));

  document.getElementById("modalClose")?.addEventListener("click", () => modal.classList.remove("open"));
  document.getElementById("modalBackdrop")?.addEventListener("click", () => modal.classList.remove("open"));
  render();
})();
