// Aktuelles Jahr im Footer setzen
document.getElementById("year").textContent = new Date().getFullYear();

// Elemente für Werkstatt-Kater Fiete
const catBubble = document.getElementById("cat-bubble");
const catMessage = document.getElementById("cat-message");
const catAvatar = document.getElementById("cat-avatar");
const catCloseBtn = document.getElementById("cat-close-bubble");
const catForm = document.getElementById("cat-chat-form");
const catInput = document.getElementById("cat-input");

let lastSection = "";

function say(text) {
  catBubble.classList.remove("hidden");
  catMessage.innerHTML = text;
}

// Sprechblase schließen / öffnen
catCloseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  catBubble.classList.add("hidden");
});

// Katze anklicken = Streicheln + Schnurren
catAvatar.addEventListener("click", () => {
  catAvatar.classList.remove("cat-purr");
  void catAvatar.offsetWidth; // Animation neu starten
  catAvatar.classList.add("cat-purr");

  if (catBubble.classList.contains("hidden")) {
    say("Schnurrr... 🐾 Da bin ich wieder! Wohin darf ich dich führen?");
  } else {
    const purrs = [
      "Schnurrrrr... Danke fürs Kraulen! 🧡",
      "Miau! Pass auf die Holzspäne auf, hier wird frisch geschliffen!",
      "Schnurr... Frag mich gerne nach Lampen, Lasergravur oder Sonderwünschen!"
    ];
    say(purrs[Math.floor(Math.random() * purrs.length)]);
  }
});

// Geführte Tour per Klick auf Buttons
function catGuide(topic) {
  if (topic === "handwerk") {
    document.getElementById("handwerk").scrollIntoView({ behavior: "smooth" });
    say("Hier siehst du unsere drei Schwerpunkte: <strong>Upcycling-Lampen</strong>, <strong>Lasergravur</strong> und <strong>Massivholz</strong>. 🔦");
  } else if (topic === "galerie") {
    document.getElementById("galerie").scrollIntoView({ behavior: "smooth" });
    say("Das sind einige unserer Lieblingsstücke! Auf <strong>Instagram</strong> findest du noch mehr frische Projekte aus der Werkstatt.");
  } else if (topic === "wunsch") {
    document.getElementById("kontakt").scrollIntoView({ behavior: "smooth" });
    say("Du hast eine eigene Idee? Schreib uns einfach eine Mail oder DM – wir bauen fast alles! ✉️");
  }
}

// Mini-KI-Antwortlogik für Fiete
catForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = catInput.value.trim().toLowerCase();
  if (!q) return;

  catInput.value = "";

  if (q.includes("preis") || q.includes("kostet") || q.includes("teuer")) {
    say("Da jedes Stück ein handgefertigtes Unikat ist, richten sich die Preise nach Material & Aufwand. Frag am besten unverbindlich über <strong>Anfrage</strong> an!");
  } else if (q.includes("laser") || q.includes("gravur") || q.includes("schild") || q.includes("brett")) {
    document.getElementById("handwerk").scrollIntoView({ behavior: "smooth" });
    say("Wir gravieren Holz, Schiefer, Leder und mehr mit feinstem Laser – ideal für Logos, Namen oder Geschenkideen! 🔥");
  } else if (q.includes("lampe") || q.includes("licht") || q.includes("leuchte") || q.includes("upcycling")) {
    document.getElementById("galerie").scrollIntoView({ behavior: "smooth" });
    say("Unsere Upcycling-Leuchten verbinden altes Metall & Werkzeug mit warmem Licht. Echte Hingucker! 💡");
  } else if (q.includes("insta") || q.includes("foto") || q.includes("bilder")) {
    document.getElementById("galerie").scrollIntoView({ behavior: "smooth" });
    say("Schau mal hier in die Galerie – oder direkt bei <strong>@neuwerk_manufaktur</strong> auf Instagram vorbei!");
  } else if (q.includes("kontakt") || q.includes("bestell") || q.includes("kaufen")) {
    document.getElementById("kontakt").scrollIntoView({ behavior: "smooth" });
    say("Ich habe dich direkt zum Kontaktbereich gebracht. Schreib uns gerne deine Wunschvorstellung! 🐾");
  } else {
    say("Miau! Interessante Frage – schreib dazu am besten kurz eine Nachricht an die Werkstatt, dann melden wir uns persönlich bei dir! ✉️");
  }
});

// Automatische Kommentare beim Scrollen durch die Seite
window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 300;
  const sections = ["hero", "handwerk", "galerie", "manufaktur", "kontakt"];

  for (const id of sections) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
      if (lastSection !== id && !catBubble.classList.contains("hidden")) {
        lastSection = id;
        if (id === "handwerk") {
          say("Hier wird gesägt, gelötet und gelasert – klick auf ein Thema, wenn du mehr wissen willst! 🐾");
        } else if (id === "galerie") {
          say("Jedes Stück hier ist ein Einzelstück. Welcher Stil gefällt dir am besten?");
        } else if (id === "manufaktur") {
          say("Altes bewahren, Neues erschaffen – das ist unser Motto in der Neuwerk Manufaktur. ⚙️");
        } else if (id === "kontakt") {
          say("Bereit für dein eigenes Unikat? Wir freuen uns auf deine Nachricht!");
        }
      }
      break;
    }
  }
});

// Impressum & Datenschutz Modal
function openModal(type) {
  const modal = document.getElementById("legal-modal");
  const body = document.getElementById("modal-body");

  if (type === "impressum") {
    body.innerHTML = `
      <h2>Impressum</h2>
      <p><strong>Angaben gemäß § 5 DDG:</strong></p>
      <p>Neuwerk Manufaktur<br>
      [Dein Vor- und Nachname]<br>
      [Straße und Hausnummer]<br>
      [PLZ und Ort]</p>
      <p><strong>Kontakt:</strong><br>
      E-Mail: info@neuwerk-manufaktur.de</p>
      <p><em>Hinweis: Bitte ergänze hier vor der Veröffentlichung deine vollständigen Kontaktdaten.</em></p>
    `;
  } else {
    body.innerHTML = `
      <h2>Datenschutzerklärung</h2>
      <p><strong>1. Datenschutz auf einen Blick</strong><br>
      Diese Website ist eine rein statische Informationsseite. Wir verwenden keine Tracking-Cookies, keine Analyse-Tools und laden keine externen Schriftarten von Drittservern.</p>
      <p><strong>2. Hosting über GitHub Pages</strong><br>
      Diese Website wird über GitHub Pages (GitHub Inc., USA) bereitgestellt. Beim Aufruf der Seiten werden durch den Server technisch notwendige Verbindungsdaten (z. B. IP-Adresse, Zeitpunkt des Zugriffs) in Server-Logfiles verarbeitet, um die Auslieferung und Sicherheit der Website zu gewährleisten.</p>
      <p><strong>3. Kontaktaufnahme</strong><br>
      Wenn du uns per E-Mail kontaktierst, werden deine Angaben zwecks Bearbeitung der Anfrage gespeichert.</p>
    `;
  }

  modal.classList.add("open");
}

function closeModal() {
  document.getElementById("legal-modal").classList.remove("open");
}
