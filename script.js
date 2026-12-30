const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeColor = document.getElementById("themeColor");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const menuBackdrop = document.getElementById("menuBackdrop");
const year = document.getElementById("year");

if (year) year.textContent = new Date().getFullYear();

function syncThemeColor(theme) {
  if (themeColor) {
    themeColor.setAttribute("content", theme === "light" ? "#f3f2ec" : "#111311");
  }
}

const savedTheme = localStorage.getItem("hs-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}
syncThemeColor(root.dataset.theme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    localStorage.setItem("hs-theme", next);
    syncThemeColor(next);
  });
}

function setMenuOpen(isOpen) {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.hidden = !isOpen;
  if (menuBackdrop) menuBackdrop.hidden = !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  document.body.style.overflow = isOpen ? "hidden" : "";
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    setMenuOpen(mobileMenu.hidden);
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  if (menuBackdrop) {
    menuBackdrop.addEventListener("click", () => setMenuOpen(false));
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && !mobileMenu.hidden) {
      setMenuOpen(false);
    }
  });
}

const output = document.getElementById("terminalOutput");
const form = document.getElementById("terminalForm");
const input = document.getElementById("terminalInput");

const commands = {
  help: () => `available:
  about       short bio
  whoami      identify the human
  projects    serious projects
  jee         JEE Intelligence platform
  f1          interactive F1 Duel Suite
  sidequests  unnecessary projects
  now         what I'm doing
  skills      things I'm learning
  journey     the timeline
  contact     links
  ls          website sections
  cat about.txt
  neofetch    totally accurate system info
  clear       clear terminal
  exit        return to the top`,
  about: () => "H. Siddarth — 11th-grade PCMC student exploring programming, data science, AI and software by building things.",
  whoami: () => "h.siddarth\nstudent / builder / professional debugger of his own code",
  projects: () => "Project Helix — https://thehsiddarth.com/helix/\nPROOF — https://thehsiddarth.com/proof/\nCaReal — https://thehsiddarth.com/careal\nProject Forge — https://github.com/SlashingBeast49/Project-Forge\nF1 Duel Suite — https://thehsiddarth.com/f1\nJEE Intelligence — https://thehsiddarth.com/jee/",
  jee: () => "JEE Intelligence — Don't just track your marks. Understand your mind.\n64 chapters · 27 curated questions · Mistake DNA · Cloudflare D1 email sync · zero fabricated stats\nLive: https://thehsiddarth.com/jee/\nApp: https://thehsiddarth.com/jee/app.html",
  f1: () => "F1 Duel Suite — 6-module interactive motorsport web hub\nModules: F1 Duel · Poster Studio · Guess Lap Time · Reaction Test · Race Strategist · F1 Facts\nLive: https://thehsiddarth.com/f1",
  sidequests: () => "Rickroll Checker\nAbsurd README Generator\nProject Φ\n...more questionable ideas incoming",
  now: () => "JEE prep\nPython + data science\nbuilding JEE Intelligence / Helix / Forge / PROOF / F1 Duel Suite",
  skills: () => "Python · HTML · CSS · JavaScript\npandas · JSON/CSV · SQLite · Git/GitHub\nexploring: data science · ML · AI · APIs",
  journey: () => "started programming → small Python projects → Forge → Helix → F1 Duel Suite → JEE Intelligence → data science / AI / ML → current JEE + coding phase",
  contact: () => "email: me@thehsiddarth.com\ngithub: SlashingBeast49\nx: @thehsiddarth\nlinkedin: H. Siddarth",
  ls: () => "about/  projects/  jee/  f1/  sidequests/  now/  lab/  notes/  journey/  uses/  contact/  terminal/",
  "cat about.txt": () => "I learn best by building things.\nSome are serious. Some are experiments. Some are completely unnecessary.",
  neofetch: () => "        H S\n   ┌─────────────┐\n   │ HS / student │\n   │ PCMC + JEE   │\n   │ Python       │\n   │ data curious │\n   └─────────────┘\n uptime: still going",
  sudo: () => "nice try. this terminal has absolutely no privileges.",
  exit: () => "There is no real terminal to exit. Try `home` or scroll up.",
  home: () => "Use the page navigation, or type `ls` to see the map."
};

function appendFormattedText(parent, text) {
  const urlPattern = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlPattern);
  parts.forEach(part => {
    if (/^https?:\/\/[^\s]+$/.test(part)) {
      const link = document.createElement("a");
      link.href = part;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = part;
      parent.appendChild(link);
    } else if (part) {
      parent.appendChild(document.createTextNode(part));
    }
  });
}

function print(text, kind = "normal") {
  if (!output) return;
  const div = document.createElement("p");
  div.className = `terminal-line ${kind}`;
  if (kind === "command") {
    div.textContent = text;
  } else {
    appendFormattedText(div, text);
  }
  output.appendChild(div);
  output.scrollTop = output.scrollHeight;
}

if (output && form && input) {
  print("HS_TERMINAL v0.1");
  print("Type `help` for commands.");
  print("");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const command = input.value.trim().toLowerCase();
    if (!command) return;
    print(`guest@h-siddarth:~$ ${command}`, "command");

    if (command === "clear") {
      output.innerHTML = "";
    } else {
      const result = commands[command];
      print(result ? result() : `command not found: ${command}\ntry: help`);
    }
    input.value = "";
  });

  const terminalWindow = document.querySelector(".terminal-window");
  if (terminalWindow) {
    terminalWindow.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      if (window.getSelection && window.getSelection().toString()) return;
      input.focus();
    });
  }
}

const revealTargets = document.querySelectorAll(".project-card,.sidequest-card,.notes-grid article,.timeline>div");
if (revealTargets.length) {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });

    revealTargets.forEach(el => {
      el.style.opacity = "0";
      el.style.transform = "translateY(12px)";
      el.style.transition = "opacity .5s ease, transform .5s ease";
      observer.observe(el);
    });
  }
}
