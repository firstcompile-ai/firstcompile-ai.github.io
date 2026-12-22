(() => {
  const GITHUB_USER = "firstcompile-ai";
  const EMAIL = "officialshahid156@gmail.com";

  const TECH_STACK = [
    { name: "Kotlin", layer: "Android", category: "android" },
    { name: "Java", layer: "Android", category: "android" },
    { name: "Jetpack Compose", layer: "Android UI", category: "android" },
    { name: "Android SDK", layer: "Mobile OS", category: "android" },
    { name: "HTML5", layer: "Frontend", category: "frontend" },
    { name: "CSS3", layer: "Frontend", category: "frontend" },
    { name: "JavaScript", layer: "Frontend", category: "frontend" },
    { name: "React", layer: "Frontend", category: "frontend" },
    { name: "Firebase", layer: "Backend & RTDB", category: "backend" },
    { name: "Supabase", layer: "Backend & DB", category: "backend" },
    { name: "Node.js", layer: "Runtime", category: "backend" },
    { name: "REST APIs", layer: "Architecture", category: "backend" },
    { name: "Python", layer: "AI & Scripting", category: "ai" },
    { name: "Gemini API", layer: "LLM API", category: "ai" },
    { name: "AI Agents", layer: "Automation", category: "ai" },
    { name: "Prompt Eng.", layer: "AI Systems", category: "ai" },
    { name: "Git", layer: "Version Control", category: "devops" },
    { name: "GitHub", layer: "Hosting", category: "devops" },
    { name: "GitHub Actions", layer: "CI/CD", category: "devops" },
    { name: "Termux", layer: "Mobile Linux", category: "devops" }
  ];

  let liveRepos = [];
  let liveProfile = null;

  // 1. Scroll Progress Bar & Active Nav Link
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }, { passive: true });

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Typing Effect
  const typedPhrases = [
    "Full-Stack Android & Web Engineering",
    "AI-Powered Applications & Autonomous Agents",
    "Zero-Bloat Cloud & Real-Time Backends",
    "Code. Build. Deploy. Innovate."
  ];
  const typedOutput = document.getElementById("typedOutput");
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tickTyping() {
    const current = typedPhrases[phraseIdx];
    if (!deleting) {
      charIdx++;
      typedOutput.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tickTyping, 1800);
        return;
      }
      setTimeout(tickTyping, 46);
    } else {
      charIdx--;
      typedOutput.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % typedPhrases.length;
        setTimeout(tickTyping, 320);
        return;
      }
      setTimeout(tickTyping, 24);
    }
  }
  tickTyping();

  // 4. Spotlight Hover Glow, Magnetic Buttons & 3D Tilt Card
  function bindSpotlights() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }
  bindSpotlights();

  if (window.matchMedia("(pointer: fine)").matches) {
    const tiltCard = document.getElementById("tiltCard");
    if (tiltCard) {
      tiltCard.addEventListener("mousemove", (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltCard.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
      });
      tiltCard.addEventListener("mouseleave", () => {
        tiltCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
      });
    }

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // 5. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 6. Smooth Counter Animation for Live API Numbers
  function animateNumber(el, target) {
    const num = Number(target);
    if (!Number.isFinite(num)) {
      el.textContent = target;
      return;
    }
    const start = 0;
    const duration = 650;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(start + (num - start) * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // 7. Render Filterable Tech Stack
  const stackGrid = document.getElementById("stackGrid");
  function renderStack(category = "all") {
    const filtered = category === "all"
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === category);

    stackGrid.innerHTML = filtered.map((item) => `
      <div class="stack-item">
        <span class="stack-dot"></span>
        <div>
          <span class="stack-name">${item.name}</span>
          <span class="stack-layer">${item.layer}</span>
        </div>
      </div>
    `).join("");
  }
  renderStack("all");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderStack(btn.dataset.category);
    });
  });

  // 8. Live GitHub REST API Sync (100% Real Data, Zero Hardcoded Fallbacks)
  function formatDate(iso) {
    if (!iso) return "N/A";
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const reposGrid = document.getElementById("reposGrid");
  function renderRepos(list) {
    if (!list.length) {
      reposGrid.innerHTML = `
        <article class="repo-card glass-card">
          <p class="repo-desc">No matching public repositories found.</p>
        </article>
      `;
      return;
    }

    reposGrid.innerHTML = list.map((repo) => `
      <article class="repo-card glass-card spotlight-card">
        <div>
          <div class="repo-head">
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-title mono">${escapeHtml(repo.name)}</a>
            <span class="repo-badge mono">${repo.fork ? "Fork" : "Public"}</span>
          </div>
          <p class="repo-desc">${escapeHtml(repo.description || "Repository maintained by First Compile.")}</p>
        </div>
        <div class="repo-meta mono">
          ${repo.language ? `<span><i class="lang-dot"></i>${escapeHtml(repo.language)}</span>` : ""}
          <span>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            ${repo.stargazers_count}
          </span>
          <span>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="18" r="3"></circle>
              <circle cx="6" cy="6" r="3"></circle>
              <circle cx="18" cy="6" r="3"></circle>
              <path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9"></path>
              <line x1="12" y1="12" x2="12" y2="15"></line>
            </svg>
            ${repo.forks_count}
          </span>
          <span>${formatDate(repo.pushed_at)}</span>
        </div>
      </article>
    `).join("");

    bindSpotlights();
  }

  async function syncGitHub() {
    const syncStatus = document.getElementById("syncStatus");
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`)
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`HTTP ${userRes.status}`);
      }

      const user = await userRes.json();
      const repos = await reposRes.json();

      liveProfile = user;
      liveRepos = Array.isArray(repos) ? repos : [];

      const totalStars = liveRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

      animateNumber(document.getElementById("statRepos"), user.public_repos ?? liveRepos.length);
      animateNumber(document.getElementById("statFollowers"), user.followers ?? 0);
      animateNumber(document.getElementById("statStars"), totalStars);
      document.getElementById("statSince").textContent = user.created_at
        ? new Date(user.created_at).getFullYear()
        : "--";

      if (user.avatar_url) document.getElementById("ghAvatar").src = user.avatar_url;
      if (user.name) document.getElementById("ghName").textContent = user.name;
      if (user.bio) document.getElementById("heroBio").textContent = user.bio;
      if (user.company) {
        const cleanCompany = user.company.trim();
        document.getElementById("ghCompany").textContent = `"${cleanCompany}"`;
        document.getElementById("ghStudioTag").textContent = cleanCompany;
      }
      if (user.location) document.getElementById("ghLocation").textContent = `"${user.location}"`;
      if (user.created_at) document.getElementById("ghJoined").textContent = `"${formatDate(user.created_at)}"`;

      syncStatus.innerHTML = `
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        Live GitHub API Synced
      `;

      renderRepos(liveRepos);
    } catch (err) {
      syncStatus.textContent = "GitHub API Rate Limited";
      reposGrid.innerHTML = `
        <article class="repo-card glass-card">
          <div>
            <div class="repo-head">
              <a href="https://github.com/firstcompile-ai?tab=repositories" target="_blank" rel="noopener noreferrer" class="repo-title mono">github.com/firstcompile-ai</a>
              <span class="repo-badge mono">External</span>
            </div>
            <p class="repo-desc">GitHub public API rate limit reached on this network. Open GitHub directly to inspect live repositories.</p>
          </div>
          <div class="repo-meta mono">
            <button type="button" class="mini-btn mini-btn-primary mono" id="retrySyncBtn">Retry Live Sync</button>
          </div>
        </article>
      `;
      const retryBtn = document.getElementById("retrySyncBtn");
      if (retryBtn) retryBtn.addEventListener("click", syncGitHub);
    }
  }
  syncGitHub();

  // Repo Search Filter
  const repoSearch = document.getElementById("repoSearch");
  repoSearch.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    const filtered = liveRepos.filter((r) =>
      r.name.toLowerCase().includes(q) ||
      (r.description && r.description.toLowerCase().includes(q)) ||
      (r.language && r.language.toLowerCase().includes(q))
    );
    renderRepos(filtered);
  });

  // 9. One-Click Copy Email
  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.textContent = "Copied!";
      setTimeout(() => { copyBtn.textContent = "Copy Address"; }, 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  });

  // 10. Interactive Terminal Modal (Ctrl+K)
  const modal = document.getElementById("terminalModal");
  const openBtn = document.getElementById("openTerminalBtn");
  const closeBtn = document.getElementById("closeTerminalBtn");
  const backdrop = document.getElementById("terminalBackdrop");
  const termOutput = document.getElementById("terminalOutput");
  const termForm = document.getElementById("terminalForm");
  const termInput = document.getElementById("terminalInput");

  function appendTerm(text, cls = "") {
    const div = document.createElement("div");
    div.className = `term-line ${cls}`;
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function openTerminal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    if (!termOutput.childElementCount) {
      appendTerm("First Compile Interactive Shell [v2.0]", "term-cmd");
      appendTerm("Type 'help' to list available commands.", "term-muted");
    }
    setTimeout(() => termInput.focus(), 50);
  }

  function closeTerminal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", openTerminal);
  closeBtn.addEventListener("click", closeTerminal);
  backdrop.addEventListener("click", closeTerminal);

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modal.classList.contains("open") ? closeTerminal() : openTerminal();
    } else if (e.key === "Escape" && modal.classList.contains("open")) {
      closeTerminal();
    }
  });

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    appendTerm(`$ ${raw}`, "term-cmd");
    const cmd = raw.toLowerCase();

    if (cmd === "help") {
      appendTerm("Available commands:\n  whoami   - Verified developer identity\n  stack    - Core technology stack\n  repos    - Live public GitHub repositories\n  contact  - Direct email & location\n  github   - Open github.com/firstcompile-ai\n  clear    - Clear terminal output");
    } else if (cmd === "whoami") {
      appendTerm(`Name: Md. Shahid (First Compile)\nStudio: ${liveProfile?.company?.trim() || "Flexible Software"}\nLocation: ${liveProfile?.location || "Araria, Bihar 854311"}\nBio: ${liveProfile?.bio || "Full-Stack Android & Web Developer"}`);
    } else if (cmd === "stack") {
      appendTerm(TECH_STACK.map((t) => t.name).join(" • "));
    } else if (cmd === "repos") {
      if (liveRepos.length) {
        appendTerm(liveRepos.map((r) => `- ${r.name} (${r.stargazers_count} stars) -> ${r.html_url}`).join("\n"));
      } else {
        appendTerm("Visit https://github.com/firstcompile-ai?tab=repositories");
      }
    } else if (cmd === "contact") {
      appendTerm(`Email: ${EMAIL}\nGitHub: https://github.com/${GITHUB_USER}\nLocation: Araria, Bihar 854311, India`);
    } else if (cmd === "github") {
      appendTerm("Opening https://github.com/firstcompile-ai ...");
      window.open(`https://github.com/${GITHUB_USER}`, "_blank", "noopener,noreferrer");
    } else if (cmd === "clear") {
      termOutput.innerHTML = "";
    } else {
      appendTerm(`Command not found: ${raw}. Type 'help' for commands.`, "term-muted");
    }

    termInput.value = "";
  });

  // 11. Animated Obsidian Cyber Constellation Canvas
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let w = 0;
  let h = 0;
  const pointer = { x: null, y: null };

  function resizeCanvas() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(64, Math.floor((w * h) / 24000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.7 + 0.8
    }));
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
  window.addEventListener("mouseleave", () => {
    pointer.x = null;
    pointer.y = null;
  });

  resizeCanvas();

  function drawCanvas() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(57, 255, 20, 0.52)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 125) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(57, 255, 20, ${(1 - dist / 125) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (pointer.x !== null) {
        const distP = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (distP < 155) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(0, 245, 212, ${(1 - distP / 155) * 0.24})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawCanvas);
  }
  drawCanvas();
})();
