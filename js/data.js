// Forscher-Akademie Sonnenberg — Inhalts-Daten
// Architektur: Jedes Fach/Bereich ist ein Objekt, das pro Tag einen Schlüssel "day1", "day2", ... bekommt.
// So können weitere Tage später einfach ergänzt werden, ohne die App-Struktur zu ändern.

const TOTAL_DAYS = 5;

const ISLANDS = [
  { week: 1, name: "Dschungel-Insel", theme: "Tiere & Pflanzen" },
  { week: 2, name: "Wetterstation-Insel", theme: "Wetter & Jahreszeiten" },
  { week: 3, name: "Körper-Insel", theme: "Körper, Gesundheit, Ernährung" },
  { week: 4, name: "Stadt-Insel", theme: "Berufe, Fahrzeuge, Zusammenleben" },
  { week: 5, name: "Forscher-Insel", theme: "Experimente & Umwelt" },
  { week: 6, name: "Weltkarten-Insel", theme: "Karten, Wiederholung, Abschlussfest" },
];

const MASCOT_TILLY_SVG = `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="55" cy="152" rx="18" ry="12" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="145" cy="152" rx="18" ry="12" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="42" cy="112" rx="16" ry="11" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="158" cy="112" rx="16" ry="11" fill="#fcd9a8" stroke="#c88a4c" stroke-width="3"/>
  <ellipse cx="100" cy="118" rx="72" ry="56" fill="#4ade80" stroke="#15803d" stroke-width="4"/>
  <path d="M100 66 L100 174" stroke="#15803d" stroke-width="3" fill="none"/>
  <path d="M31 118 L169 118" stroke="#15803d" stroke-width="3" fill="none"/>
  <path d="M52 78 L148 158" stroke="#15803d" stroke-width="3" fill="none"/>
  <path d="M148 78 L52 158" stroke="#15803d" stroke-width="3" fill="none"/>
  <circle cx="100" cy="55" r="32" fill="#fde3b6" stroke="#c88a4c" stroke-width="3"/>
  <circle cx="87" cy="48" r="8" fill="#fff"/>
  <circle cx="113" cy="48" r="8" fill="#fff"/>
  <circle cx="88" cy="49" r="4" fill="#1f2937"/>
  <circle cx="114" cy="49" r="4" fill="#1f2937"/>
  <ellipse cx="76" cy="63" rx="6.5" ry="4.5" fill="#fca5a5" opacity="0.7"/>
  <ellipse cx="124" cy="63" rx="6.5" ry="4.5" fill="#fca5a5" opacity="0.7"/>
  <path d="M87 66 Q100 76 113 66" stroke="#7c4a20" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;

const MASCOT_MOMO_SVG = `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <circle cx="45" cy="72" r="25" fill="#8a5a3a"/>
  <circle cx="155" cy="72" r="25" fill="#8a5a3a"/>
  <circle cx="45" cy="72" r="14" fill="#f3d9b1"/>
  <circle cx="155" cy="72" r="14" fill="#f3d9b1"/>
  <circle cx="100" cy="88" r="56" fill="#8a5a3a"/>
  <ellipse cx="100" cy="101" rx="39" ry="35" fill="#f3d9b1"/>
  <circle cx="85" cy="92" r="8.5" fill="#fff"/>
  <circle cx="115" cy="92" r="8.5" fill="#fff"/>
  <circle cx="86" cy="93" r="4.2" fill="#1f2937"/>
  <circle cx="116" cy="93" r="4.2" fill="#1f2937"/>
  <path d="M85 111 Q100 121 115 111" stroke="#5c3a20" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M62 132 Q100 154 138 132 L127 149 Q100 165 73 149 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
</svg>`;

const EXCURSIONS = [
  {
    week: 2, island: "Wetterstation-Insel",
    options: [
      { name: "Planetarium oder Sternwarte in eurer Nähe", desc: "Wetter, Wolken und Himmel hautnah erleben — passt perfekt zum Thema der Woche." },
      { name: "Wettermuseum oder Besucherzentrum einer Wetterstation", desc: "Manche Regionen haben öffentlich zugängliche Wetterstationen oder Ausstellungen dazu — ein toller Bezug zum Wochenthema." }
    ]
  }
];

const WELCOME_LETTER_HTML = `
  <div class="letter-wrap">
    <div class="letter-card">
      <div class="letter-seal">🧭</div>
      <div class="letter-mascot letter-mascot-left">${MASCOT_TILLY_SVG}</div>
      <div class="letter-mascot letter-mascot-right">${MASCOT_MOMO_SVG}</div>
      <p class="letter-greeting">Lieber Kadett,</p>
      <div class="letter-body">
        <p><strong>willkommen auf der Wetterstation-Insel!</strong></p>
        <p>Diese Woche wirst du ein echter Forscher der <em>Forscher-Akademie Sonnenberg</em> und
        erkundest die stürmische Wetterstation-Insel — mit spannenden Aufgaben rund ums Einmaleins.</p>
        <p>Auf der Insel warten neue Abenteuer, Rätsel und Aufgaben auf dich.
        Tilly die Schildkröte und Momo der Affe begleiten dich dabei und helfen dir,
        wenn es mal knifflig wird.</p>
        <p><strong>Du bist unser Kadett</strong>: Du sammelst XP-Punkte, steigst Level für Level auf
        und verdienst dir ein Tierabzeichen. Am Freitag wartet eine große Endboss-Challenge auf dich.</p>
        <p>Pack deinen Forscher-Rucksack, denn morgen geht die Reise los.</p>
      </div>
      <p class="letter-signature">Wir freuen uns auf dich! 🧭<br>Deine Forscher-Akademie Sonnenberg</p>
    </div>
  </div>
`;

const SCHEDULE_HTML = `
  <div class="card">
    <h3>🕒 Der Tagesrhythmus</h3>
    <table class="milestone-table">
      <tr><th>Zeit (Richtwert)</th><th>Block</th></tr>
      <tr><td>09:00 – 09:20</td><td>💌 Kurzer Tagesstart (Vorschau, Motivation)</td></tr>
      <tr><td>09:20 – 10:00</td><td>1. Fach</td></tr>
      <tr><td>10:00 – 10:15</td><td>🏃 Bewegungspause</td></tr>
      <tr><td>10:15 – 10:55</td><td>2. Fach</td></tr>
      <tr><td>10:55 – 11:10</td><td>🏃 Bewegungspause</td></tr>
      <tr><td>11:10 – 11:45</td><td>3. Fach</td></tr>
      <tr><td>Nachmittag</td><td>Frei, spielen, ausruhen</td></tr>
      <tr><td>Abends</td><td>🎉 Abschlussritual</td></tr>
    </table>
    <p style="font-size:13.5px;color:#6b7280;margin-top:10px;">
      Die Lerneinheiten selbst sind bewusst kurz gehalten, damit dein Kind nicht überfordert wird — am Ende jedes
      Fachs wird das Gelernte noch einmal kurz aufgegriffen. Bewegungspausen und die Ausflugsbelohnung am
      Wochenende sind bewusst länger, damit sich der Tag trotzdem wie Ferien anfühlt. Die Reihenfolge der
      Fächer darf je nach Tagesform getauscht werden.
    </p>
  </div>
  <div class="card">
    <h3>🏝️ Die sechs Inseln</h3>
    <table class="milestone-table">
      <tr><th>Woche</th><th>Insel</th><th>Thema</th></tr>
      ${ISLANDS.map(i => `<tr><td>${i.week}</td><td>${i.name}</td><td>${i.theme}</td></tr>`).join("")}
    </table>
  </div>
`;

function trackerGridHtml(activeColor, child) {
  let cells = "";
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const isToday = d === 1;
    const style = isToday ? `style="border-color:${activeColor};color:${activeColor};background:${activeColor}1a;"` : "";
    cells += `<div class="tracker-day" data-child="${child}" data-day="${d}" ${style}>Tag ${d}</div>`;
  }
  return `<div class="tracker-grid">${cells}</div>`;
}

const TRACKER_HTML = `
  <p class="page-subtitle">Tipp: Tippe auf einen Tag, um ihn abzuhaken — der Rang aktualisiert sich live!</p>
  <div class="card allow-break">
    <h3>🦁 Kadett-XP-Tracker</h3>
    <p>Für jede erledigte Aufgabe gibt es 10–30 XP, je nach Schwierigkeit. Ein Klebefeld pro Tag
    wartet auf einen Sticker, sobald das Tagesprogramm geschafft ist.</p>
    <table class="milestone-table">
      <tr><th>XP</th><th>Rang</th></tr>
      <tr><td>0 – 99</td><td>🥉 Kadett</td></tr>
      <tr><td>100 – 249</td><td>🥈 Juniorforscher</td></tr>
      <tr><td>250 – 499</td><td>🥇 Forscher</td></tr>
      <tr><td>500 – 799</td><td>🏅 Expeditionsleiter</td></tr>
      <tr><td>800+</td><td>👑 Meisterforscher der Akademie</td></tr>
    </table>
    <p style="font-size:13.5px;color:#6b7280;">Pro abgeschlossener Insel (Woche) gibt es zusätzlich ein
    Tierabzeichen. Freitags wartet eine große Endboss-Challenge mit Bonus-XP.</p>
    <p style="font-family:var(--font-fun);color:#4f46e5;">Aktueller Rang: <span class="tracker-live-rank">🥉 Kadett (0 XP)</span></p>
    <p class="tracker-live-count" style="font-size:13px;color:#6b7280;">0 von ${TOTAL_DAYS} Tagen abgehakt</p>
    ${trackerGridHtml("#4f46e5", "leo")}
  </div>
`;

function einmaleinsPlakatHtml(maxReihe) {
  const shades = ["#eef2ff", "#e0e7ff", "#c7d2fe", "#a5b4fc", "#818cf8", "#6366f1", "#4f46e5", "#4338ca", "#3730a3", "#312e81"];
  let rows = "";
  for (let r = 1; r <= maxReihe; r++) {
    const shade = shades[Math.min(r - 1, shades.length - 1)];
    const textColor = r >= 6 ? "#fff" : "#1e1b4b";
    let cells = `<td class="einmaleins-row-label" style="background:${shade};color:${textColor};">${r}er</td>`;
    for (let c = 1; c <= 10; c++) {
      cells += `<td>${r} · ${c} = ${r * c}</td>`;
    }
    rows += `<tr>${cells}</tr>`;
  }
  let header = `<th></th>`;
  for (let c = 1; c <= 10; c++) header += `<th>× ${c}</th>`;
  return `
    <table class="einmaleins-table">
      <tr>${header}</tr>
      ${rows}
    </table>
  `;
}

const EINMALEINS_HTML = `
  <p class="page-subtitle">Alle Reihen, die du bisher gelernt hast, auf einen Blick — wird mit jeder neuen
  Insel größer!</p>
  <div class="card allow-break">
    <h3>🔢 Deine Einmaleins-Reihen</h3>
    ${einmaleinsPlakatHtml(5)}
    <p style="font-size:13px;color:#6b7280;margin-top:14px;">Die 6er- bis 10er-Reihe kommen mit den
    nächsten Inseln dazu.</p>
  </div>
`;

const MATERIALS = {
  day1: {
    toPrint: [
      { item: "Mathe-Übungsblatt (25 Aufgaben)", note: "Mathe — praktisch, wenn dein Kind lieber auf Papier statt am Bildschirm rechnet." },
      { item: "Steckbrief-Vorlage Elefant", note: "Sachunterricht — die Lückentabelle zum Ausfüllen." },
      { item: "Tagesdiplom", note: "Für das Abschlussritual am Abend." },
      { item: "Tracker-Poster", note: "Nur nötig, falls du lieber ein Poster an die Wand hängen statt digital abzuhaken." }
    ],
    toGet: [
      { item: "Kissen, Decken, ein Stuhl oder Tisch", note: "Für den Dschungel-Parcours (Bewegung)." },
      { item: "Klebeband oder eine Teppichkante", note: "Als „Ast“ zum Balancieren beim Dschungel-Parcours (Bewegung)." },
      { item: "Sticker oder kleine Stern-Aufkleber", note: "Für den Kadett-XP-Tracker." },
      { item: "Drucker + Papier", note: "Nur, falls du etwas von der Liste oben tatsächlich ausdrucken möchtest — alles funktioniert auch rein digital." }
    ]
  },
  day2: {
    toPrint: [
      { item: "Mathe-Übungsblatt (25 Aufgaben Addition)", note: "Mathe." },
      { item: "Steckbrief-Vorlage Schlange", note: "Sachunterricht." }
    ],
    toGet: [
      { item: "Klebeband oder zwei Kissen als Start-/Ziellinie", note: "Für das Dschungel-Tier-Wettrennen (Bewegung)." }
    ]
  },
  day3: {
    toPrint: [
      { item: "Mathe-Übungsblatt (25 Aufgaben Ausgleichstrick)", note: "Mathe." },
      { item: "Steckbrief-Vorlage Papagei", note: "Sachunterricht." }
    ],
    toGet: [
      { item: "Yogamatte, Handtuch oder weicher Teppich", note: "Für das Dschungel-Yoga (Bewegung)." }
    ]
  },
  day4: {
    toPrint: [
      { item: "Mathe-Übungsblatt (25 gemischte Aufgaben)", note: "Mathe." },
      { item: "Steckbrief-Vorlage Leopard", note: "Sachunterricht." }
    ],
    toGet: []
  },
  day5: {
    toPrint: [
      { item: "Mathe-Übungsblatt (25 gemischte Aufgaben + Endboss-Challenge)", note: "Mathe." },
      { item: "Wochendiplom", note: "Für die Feier am Freitagabend." }
    ],
    toGet: [
      { item: "Zettel mit den 6 Ausflugszielen der Woche 1", note: "Um gemeinsam den Belohnungsausflug auszusuchen." }
    ]
  }
};

const CLOSING_HTML = `
  <div class="card">
    <h3>🌙 Das Abschlussritual (jeden Abend)</h3>
    <ol>
      <li>Eine kurze Geschichte mit Momo und Tilly (siehe den Bereich "Lesen" für die Tagesgeschichte).</li>
      <li>Erzähl-Runde: Dein Kind beantwortet die Frage "Was war dein Lieblingsmoment heute?"</li>
      <li>Das Tagesdiplom wird ausgehändigt.</li>
    </ol>
  </div>
  <div class="card">
    <h3>🦁 Kadett-Tagesdiplom (Vorlage)</h3>
    <p style="font-size:14px;">
    <strong>Urkunde der Forscher-Akademie Sonnenberg</strong><br>
    Hiermit wird bestätigt, dass Kadett <strong>_________________________</strong> heute tapfer
    geforscht, gerechnet und gelesen hat.<br>
    Verdiente XP heute: ____________________<br>
    Unterschrift der Akademie: ____________________</p>
  </div>
  <div class="card">
    <h3>🏆 Das große Abschlussfest (Ende Woche 6)</h3>
    <p>Am letzten Kurstag, auf der Weltkarten-Insel, blickt dein Kind auf seine ganze
    Reise zurück. Es gibt eine kleine Feier mit dem großen Wochendiplom, der Verleihung aller
    gesammelten Tierabzeichen und einer eigenen "Weltkarte der Forscher-Akademie", auf der es
    einträgt, welche Insel ihm am besten gefallen hat.</p>
    <p style="font-size:13.5px;color:#6b7280;">Die vollständigen Inhalte für Woche 6 werden ergänzt,
    sobald die vorherigen Wochen fertig ausgearbeitet sind.</p>
  </div>
`;

const RECAP_1KLASSE_HTML = `
  <div class="card">
    <h3 style="color:var(--color-mathe);">🔟 Zehner und Einer</h3>
    <p>Jede zweistellige Zahl besteht aus Zehnern und Einern. Bei <strong>64</strong> sind das
    <strong>6 Zehner</strong> und <strong>4 Einer</strong>. Das brauchst du für fast jede Rechnung.</p>
  </div>
  <div class="card">
    <h3 style="color:var(--color-mathe);">➕➖ Plus und Minus ohne Übergang</h3>
    <p>Solange man beim Rechnen im selben Zehner bleibt, ist es einfach:</p>
    <p style="font-size:16px;"><strong>23 + 5 = 28</strong> &nbsp;&nbsp; <strong>38 − 6 = 32</strong></p>
    <p style="font-size:13.5px;color:#6b7280;">Man rechnet einfach mit den Einern weiter, die Zehner bleiben gleich.</p>
  </div>
  <div class="card">
    <h3 style="color:var(--color-mathe);">⚖️ Zahlen vergleichen</h3>
    <p>Mit diesen Zeichen vergleicht man zwei Zahlen:</p>
    <p style="font-size:16px;"><strong>7 &gt; 4</strong> (größer als) &nbsp;&nbsp; <strong>4 &lt; 7</strong> (kleiner als) &nbsp;&nbsp; <strong>5 = 5</strong> (gleich)</p>
  </div>
  <div class="card">
    <h3 style="color:var(--color-mathe);">💞 Die "verliebten Zahlen"</h3>
    <p>Zahlenpaare, die zusammen genau <strong>10</strong> ergeben — die kennst du am besten auswendig,
    denn viele Rechentricks bauen darauf auf:</p>
    <p style="font-size:16px;">1 + 9 &nbsp;·&nbsp; 2 + 8 &nbsp;·&nbsp; 3 + 7 &nbsp;·&nbsp; 4 + 6 &nbsp;·&nbsp; 5 + 5</p>
  </div>
  <div class="card">
    <h3 style="color:var(--color-mathe);">✖️ Verdoppeln und Halbieren</h3>
    <p><strong>Verdoppeln</strong> heißt: eine Zahl zu sich selbst addieren. <strong>4 + 4 = 8</strong>.<br>
    <strong>Halbieren</strong> heißt: eine Zahl in zwei gleich große Teile teilen. Die Hälfte von <strong>8</strong> ist <strong>4</strong>.</p>
  </div>
  <div class="card" style="border-color:var(--color-mathe);background:#fff7ed;">
    <p style="margin:0;font-size:14px;"><strong>Und jetzt geht's weiter:</strong> Auf den nächsten Seiten lernst du
    neue Rechentricks für Plus und Minus mit Zehnerübergang — wir starten mit dem Einfachsten und steigern
    uns langsam. Alles baut genau auf dem auf, was du hier gerade wiederholt hast.</p>
  </div>
`;

// ============================================================
// LEO — Fächer
// ============================================================

const LEO = {
  mathe: {
    color: "var(--color-mathe)",
    label: "Mathe",
    days: {
      day1: {
        parentNote: "Willkommen auf der zweiten Insel – der Wetterstation! Heute lernt dein Kadett zuerst ganz kurz die 1er-Reihe kennen (dafür brauchen wir uns nicht lange aufhalten), und startet dann in die 2er-Reihe – mit dem echten Rechenweg dahinter, nicht nur mit Auswendiglernen. So versteht dein Kind wirklich, was hinter dem Malnehmen steckt.",
        theoryTitle: "Die 1er-Reihe & der Rechenweg der 2er-Reihe",
        theoryHtml: `
          <p><strong>Die 1er-Reihe ist blitzschnell erklärt:</strong> Eine Zahl mal 1 genommen bleibt genau
          diese Zahl. Fertig! Das funktioniert sogar bei richtig großen Zahlen: 4938 · 1 = 4938. Oder
          67 · 1 = 67. Egal wie groß die Zahl ist — mal 1 verändert sie nie.</p>
          <p><strong>Jetzt geht's spannender weiter: die 2er-Reihe.</strong></p>
          <p>Malnehmen bedeutet: Eine Zahl wird mehrmals hintereinander dazugezählt — und genau das
          schreibst du als Plus-Kette auf:</p>
          <p style="font-family:monospace;background:#f3f4f6;padding:10px 14px;border-radius:8px;">
          2 · 3 = 2 + 2 + 2</p>
          <p>Noch ein Beispiel:</p>
          <p style="font-family:monospace;background:#f3f4f6;padding:10px 14px;border-radius:8px;">
          2 · 5 = 2 + 2 + 2 + 2 + 2</p>
          <p>Die 2 steht also genauso oft in der Plus-Kette, wie die zweite Zahl sagt. Jetzt bist du dran:
          Was ist 2 · 6? Schreib die Plus-Kette genauso auf wie oben, und rechne sie dann aus.</p>
          <div class="parent-note" style="margin-top:16px;">
          <strong>🗣️ Tagesabschluss — Reihe aufsagen:</strong> Sagt gemeinsam laut die 2er-Reihe auf:
          2, 4, 6, 8, 10, 12, 14, 16, 18, 20. Ruhig mehrmals wiederholen, bis es flüssig klingt — das
          feste Aufsagen ist am Ende genauso wichtig wie das Rechnen-Können.</div>
        `,
        exerciseHtml: `
          <p><strong>Teil 1 — Die 1er-Reihe: einfach die Zahl selbst!</strong></p>
          <ol class="exercise-list">
            <li>4938 · 1 = ? <span class="star">⭐</span></li>
            <li>67 · 1 = ? <span class="star">⭐</span></li>
            <li>256 · 1 = ? <span class="star">⭐</span></li>
            <li>9 · 1 = ? <span class="star">⭐</span></li>
            <li>4 · 1 = ? <span class="star">⭐</span></li>
          </ol>
          <p><strong>Teil 2 — Die 2er-Reihe: schreib die Plus-Kette auf und rechne</strong></p>
          <p style="font-size:13.5px;color:#6b7280;">Beispiel: 2 · 4 = 2 + 2 + 2 + 2 = 8</p>
          <ol class="exercise-list">
            <li>2 · 2 = ? <span class="star">⭐</span></li>
            <li>2 · 3 = ? <span class="star">⭐</span></li>
            <li>2 · 6 = ? <span class="star">⭐</span></li>
            <li>2 · 7 = ? <span class="star">⭐</span></li>
            <li>2 · 8 = ? <span class="star">⭐</span></li>
            <li>2 · 9 = ? <span class="star">⭐</span></li>
            <li>2 · 10 = ? <span class="star">⭐</span></li>
          </ol>
          <p><strong>Teil 3 — Schau mal, ob du das schon ohne die Plus-Kette schaffst:</strong></p>
          <ol class="exercise-list">
            <li>2 · 4 = ? <span class="star">⭐</span></li>
            <li>2 · 6 = ? <span class="star">⭐</span></li>
            <li>2 · 3 = ? <span class="star">⭐</span></li>
            <li>2 · 9 = ? <span class="star">⭐</span></li>
            <li>2 · 7 = ? <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p><strong>Teil 1:</strong> 4938 · 1 = 4938 · 67 · 1 = 67 · 256 · 1 = 256 · 9 · 1 = 9 · 4 · 1 = 4</p>
          <p><strong>Teil 2:</strong><br>
          2 · 2 = 2+2 = 4<br>
          2 · 3 = 2+2+2 = 6<br>
          2 · 6 = 2+2+2+2+2+2 = 12<br>
          2 · 7 = 2+2+2+2+2+2+2 = 14<br>
          2 · 8 = 16 · 2 · 9 = 18 · 2 · 10 = 20</p>
          <p><strong>Teil 3:</strong> 2 · 4=8 · 2 · 6=12 · 2 · 3=6 · 2 · 9=18 · 2 · 7=14</p>
        `,
        preview: "Morgen geht's auf demselben Weg weiter mit der 3er-Reihe!",
        bonus: {
          title: "✨ Einblick 3. Klasse (Bonus, freiwillig)",
          html: `<p>In der 3. Klasse lernst du eine neue Rechenart kennen: das <strong>Teilen</strong>
          (die Division). Teilen ist wie Malnehmen — nur rückwärts gedacht!</p>
          <p>Wenn 2 · 3 = 6 ist, dann gilt auch: 6 geteilt durch 2 = 3, und 6 geteilt durch 3 = 2.</p>
          <p>Stell dir vor, du hast 6 Blumen und verteilst sie gleichmäßig auf 2 Vasen. Wie viele
          Blumen kommen in jede Vase?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: 3 Blumen pro Vase (weil 2 · 3 = 6).</p>`
        }
      },
      day2: {
        parentNote: "Heute lernt dein Kadett die 3er-Reihe — genau auf demselben Weg wie gestern die 2er-Reihe. Diese Wiederholung des Vorgehens ist bewusst so gewählt: Je öfter dein Kind den Rechenweg selbst durchläuft, desto sicherer wird das Verständnis, dass eine Reihe nichts anderes ist als eine Kette von Additionen.",
        theoryTitle: "Die 3er-Reihe: derselbe Rechenweg",
        theoryHtml: `
          <p>Genau wie gestern: "3 · 4" bedeutet, die 3 kommt viermal in der Plus-Kette vor.</p>
          <p style="font-family:monospace;background:#f3f4f6;padding:10px 14px;border-radius:8px;">
          3 · 4 = 3 + 3 + 3 + 3</p>
          <p>Der Weg funktioniert bei jeder Reihe genau gleich, nur die Zahl, die man dazuzählt, ändert sich.</p>
          <div class="parent-note" style="margin-top:16px;">
          <strong>🗣️ Tagesabschluss — Reihen aufsagen:</strong> Sagt zuerst gemeinsam laut die heutige
          3er-Reihe auf: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30. Danach noch einmal die 2er-Reihe von
          gestern: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20. So bleiben beide Reihen fest im Ohr.</div>
        `,
        exerciseHtml: `
          <p><strong>Schreib die Plus-Kette auf und rechne:</strong></p>
          <p style="font-size:13.5px;color:#6b7280;">Beispiel: 3 · 4 = 3 + 3 + 3 + 3 = 12</p>
          <ol class="exercise-list">
            <li>3 · 2 = ? <span class="star">⭐</span></li>
            <li>3 · 3 = ? <span class="star">⭐</span></li>
            <li>3 · 5 = ? <span class="star">⭐</span></li>
            <li>3 · 6 = ? <span class="star">⭐</span></li>
            <li>3 · 7 = ? <span class="star">⭐</span></li>
            <li>3 · 8 = ? <span class="star">⭐</span></li>
            <li>3 · 9 = ? <span class="star">⭐</span></li>
            <li>3 · 10 = ? <span class="star">⭐</span></li>
          </ol>
          <p><strong>Schau mal, ob du das schon schaffst:</strong></p>
          <ol class="exercise-list">
            <li>3 · 3 = ? <span class="star">⭐</span></li>
            <li>3 · 5 = ? <span class="star">⭐</span></li>
            <li>3 · 8 = ? <span class="star">⭐</span></li>
            <li>3 · 2 = ? <span class="star">⭐</span></li>
            <li>3 · 6 = ? <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>3 · 2 = 3+3 = 6 · 3 · 3 = 3+3+3 = 9 · 3 · 5 = 15 · 3 · 6 = 18 · 3 · 7 = 21 · 3 · 8 = 24 ·
          3 · 9 = 27 · 3 · 10 = 30</p>
          <p><strong>Kopfrechnen:</strong> 3 · 3=9 · 3 · 5=15 · 3 · 8=24 · 3 · 2=6 · 3 · 6=18</p>
        `,
        preview: "Morgen kommt die 4er-Reihe dran – derselbe Weg, eine neue Zahl!",
        bonus: {
          title: "✨ Einblick 3. Klasse (Bonus, freiwillig)",
          html: `<p>Gestern hast du geteilt durch 2. Heute probieren wir das Teilen mit der 3er-Reihe.</p>
          <p>Wenn 3 · 4 = 12 ist, dann gilt auch: 12 geteilt durch 3 = 4.</p>
          <p>Übung (freiwillig): 9 Kekse werden gleichmäßig auf 3 Teller verteilt. Wie viele Kekse
          liegen auf jedem Teller?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: 3 Kekse pro Teller (weil 3 · 3 = 9).</p>`
        }
      },
      day3: {
        parentNote: "Heute geht's mit der 4er-Reihe weiter — wieder auf demselben, jetzt schon vertrauten Rechenweg. Dein Kadett merkt vermutlich schon: Der Weg ist immer gleich, nur die Zahl ändert sich, die man jedes Mal dazuzählt.",
        theoryTitle: "Die 4er-Reihe: derselbe Rechenweg",
        theoryHtml: `
          <p>"4 · 3" bedeutet, die 4 kommt dreimal in der Plus-Kette vor.</p>
          <p style="font-family:monospace;background:#f3f4f6;padding:10px 14px;border-radius:8px;">
          4 · 3 = 4 + 4 + 4</p>
          <div class="parent-note" style="margin-top:16px;">
          <strong>🗣️ Tagesabschluss — Reihen aufsagen:</strong> Sagt zuerst gemeinsam laut die heutige
          4er-Reihe auf: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40. Danach noch einmal die 3er-Reihe von
          gestern: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30.</div>
        `,
        exerciseHtml: `
          <p><strong>Schreib die Plus-Kette auf und rechne:</strong></p>
          <p style="font-size:13.5px;color:#6b7280;">Beispiel: 4 · 3 = 4 + 4 + 4 = 12</p>
          <ol class="exercise-list">
            <li>4 · 2 = ? <span class="star">⭐</span></li>
            <li>4 · 4 = ? <span class="star">⭐</span></li>
            <li>4 · 5 = ? <span class="star">⭐</span></li>
            <li>4 · 6 = ? <span class="star">⭐</span></li>
            <li>4 · 7 = ? <span class="star">⭐</span></li>
            <li>4 · 8 = ? <span class="star">⭐</span></li>
            <li>4 · 9 = ? <span class="star">⭐</span></li>
            <li>4 · 10 = ? <span class="star">⭐</span></li>
          </ol>
          <p><strong>Schau mal, ob du das schon schaffst:</strong></p>
          <ol class="exercise-list">
            <li>4 · 3 = ? <span class="star">⭐</span></li>
            <li>4 · 5 = ? <span class="star">⭐</span></li>
            <li>4 · 7 = ? <span class="star">⭐</span></li>
            <li>4 · 2 = ? <span class="star">⭐</span></li>
            <li>4 · 9 = ? <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>4 · 2=8 · 4 · 3=12 · 4 · 4=16 · 4 · 5=20 · 4 · 6=24 · 4 · 7=28 · 4 · 8=32 · 4 · 9=36 · 4 · 10=40</p>
          <p><strong>Kopfrechnen:</strong> 4 · 3=12 · 4 · 5=20 · 4 · 7=28 · 4 · 2=8 · 4 · 9=36</p>
        `,
        preview: "Morgen ist Freitag – zum Abschluss kommt noch die 5er-Reihe dazu, dann die große Endboss-Challenge!",
        bonus: {
          title: "✨ Einblick 3. Klasse (Bonus, freiwillig)",
          html: `<p>Weiter geht's mit dem Teilen — heute mit der 4er-Reihe.</p>
          <p>Wenn 4 · 5 = 20 ist, dann gilt auch: 20 geteilt durch 4 = 5.</p>
          <p>Übung (freiwillig): 16 Muscheln werden gleichmäßig auf 4 Kinder verteilt. Wie viele
          Muscheln bekommt jedes Kind?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: 4 Muscheln pro Kind (weil 4 · 4 = 16).</p>`
        }
      },
      day4: {
        parentNote: "Heute lernt dein Kadett die letzte Reihe dieser Woche — die 5er-Reihe, wieder auf demselben Rechenweg. Ein schöner Zusatztrick: Die 5er-Reihe kennt dein Kind vielleicht schon vom Uhr-Lesen (jeder große Strich = 5 Minuten) oder von den zehn Fingern an beiden Händen.",
        theoryTitle: "Die 5er-Reihe: derselbe Rechenweg",
        theoryHtml: `
          <p>"5 · 3" bedeutet, die 5 kommt dreimal in der Plus-Kette vor.</p>
          <p style="font-family:monospace;background:#f3f4f6;padding:10px 14px;border-radius:8px;">
          5 · 3 = 5 + 5 + 5</p>
          <p style="font-size:13.5px;color:#6b7280;">Zusatztrick: Die Ergebnisse der 5er-Reihe enden immer
          auf 5 oder 0 — das kennst du vielleicht schon von der Uhr!</p>
          <div class="parent-note" style="margin-top:16px;">
          <strong>🗣️ Tagesabschluss — Reihen aufsagen:</strong> Sagt zuerst gemeinsam laut die heutige
          5er-Reihe auf: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50. Danach noch einmal die 4er-Reihe von
          gestern: 4, 8, 12, 16, 20, 24, 28, 32, 36, 40.</div>
        `,
        exerciseHtml: `
          <p><strong>Schreib die Plus-Kette auf und rechne:</strong></p>
          <p style="font-size:13.5px;color:#6b7280;">Beispiel: 5 · 3 = 5 + 5 + 5 = 15</p>
          <ol class="exercise-list">
            <li>5 · 2 = ? <span class="star">⭐</span></li>
            <li>5 · 4 = ? <span class="star">⭐</span></li>
            <li>5 · 6 = ? <span class="star">⭐</span></li>
            <li>5 · 7 = ? <span class="star">⭐</span></li>
            <li>5 · 8 = ? <span class="star">⭐</span></li>
            <li>5 · 9 = ? <span class="star">⭐</span></li>
            <li>5 · 10 = ? <span class="star">⭐</span></li>
          </ol>
          <p><strong>Schau mal, ob du das schon schaffst:</strong></p>
          <ol class="exercise-list">
            <li>5 · 3 = ? <span class="star">⭐</span></li>
            <li>5 · 6 = ? <span class="star">⭐</span></li>
            <li>5 · 8 = ? <span class="star">⭐</span></li>
            <li>5 · 2 = ? <span class="star">⭐</span></li>
            <li>5 · 9 = ? <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>5 · 2=10 · 5 · 3=15 · 5 · 4=20 · 5 · 5=25 · 5 · 6=30 · 5 · 7=35 · 5 · 8=40 · 5 · 9=45 · 5 · 10=50</p>
          <p><strong>Kopfrechnen:</strong> 5 · 3=15 · 5 · 6=30 · 5 · 8=40 · 5 · 2=10 · 5 · 9=45</p>
        `,
        preview: "Morgen ist Freitag – Zeit für die große Endboss-Challenge mit allen Reihen gemischt!",
        bonus: {
          title: "✨ Einblick 3. Klasse (Bonus, freiwillig)",
          html: `<p>Heute lernst du eine kleine Besonderheit beim Teilen kennen: Manchmal geht es
          nicht ganz auf, und es bleibt ein <strong>Rest</strong> übrig.</p>
          <p>Beispiel: 7 Äpfel werden auf 2 Kinder verteilt. Jedes Kind bekommt 3 Äpfel — aber 1 Apfel
          bleibt übrig, weil 7 sich nicht ohne Rest durch 2 teilen lässt.</p>
          <p>Übung (freiwillig): 11 Kastanien werden auf 5 Kinder verteilt. Wie viele bekommt jedes
          Kind, und wie viele bleiben übrig?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: Jedes Kind bekommt 2 Kastanien, 1 Kastanie bleibt übrig (weil 5 · 2 = 10, und 11 − 10 = 1).</p>`
        }
      },
      day5: {
        parentNote: "Freitag heißt: alles noch einmal zeigen, was diese Woche gelernt wurde – und dann die große Endboss-Challenge! Dein Kadett kennt jetzt die 1er-, 2er-, 3er-, 4er- und 5er-Reihe, und vor allem: den Rechenweg dahinter. Genau dieses Verständnis ist die wichtigste Grundlage für alles, was beim Einmaleins noch kommt.",
        theoryTitle: "Rückblick: Fünf Reihen, ein Rechenweg",
        theoryHtml: `
          <p>Diese Woche hat dein Kadett gelernt: Egal welche Reihe — der Rechenweg ist immer derselbe.
          Man zählt die Zahl einfach immer wieder dazu:</p>
          <ul>
            <li>Die <strong>1er-Reihe</strong> — bleibt immer die Zahl selbst</li>
            <li>Die <strong>2er-Reihe</strong> — 2, 4, 6, 8, 10, 12 ...</li>
            <li>Die <strong>3er-Reihe</strong> — 3, 6, 9, 12, 15 ...</li>
            <li>Die <strong>4er-Reihe</strong> — 4, 8, 12, 16, 20 ...</li>
            <li>Die <strong>5er-Reihe</strong> — 5, 10, 15, 20, 25 ...</li>
          </ul>
          <p style="font-size:13.5px;color:#6b7280;">Auf der nächsten Insel geht es weiter mit den
          restlichen Reihen — dann kannst du diesen Rechenweg schon ganz selbstständig anwenden!</p>
          <div class="parent-note" style="margin-top:16px;">
          <strong>🗣️ Großer Tagesabschluss — alle Reihen der Woche:</strong> Sagt heute zum Abschluss
          alle fünf Reihen hintereinander laut auf: die 1er-Reihe, dann 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
          (2er), dann 3, 6, 9, 12, 15, 18, 21, 24, 27, 30 (3er), dann 4, 8, 12, 16, 20, 24, 28, 32, 36, 40
          (4er), und zum Schluss 5, 10, 15, 20, 25, 30, 35, 40, 45, 50 (5er). Ein schöner, lauter
          Wochenabschluss!</div>
        `,
        exerciseHtml: `
          <ol class="exercise-list">
            <li>2 · 6 = ? <span class="star">⭐</span></li>
            <li>5 · 7 = ? <span class="star">⭐</span></li>
            <li>3 · 9 = ? <span class="star">⭐</span></li>
            <li>1 · 9 = ? <span class="star">⭐</span></li>
            <li>4 · 8 = ? <span class="star">⭐</span></li>
            <li>5 · 4 = ? <span class="star">⭐</span></li>
            <li>2 · 9 = ? <span class="star">⭐</span></li>
            <li>3 · 7 = ? <span class="star">⭐</span></li>
            <li>4 · 6 = ? <span class="star">⭐</span></li>
            <li>2 · 4 = ? <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>2 · 6=12 · 5 · 7=35 · 3 · 9=27 · 1 · 9=9 · 4 · 8=32 · 5 · 4=20 · 2 · 9=18 · 3 · 7=21 ·
          4 · 6=24 · 2 · 4=8</p>
        `,
        preview: "Nächste Woche geht die Reise weiter auf der Wetterstation-Insel – mit den restlichen Reihen des Einmaleins!",
        bonus: {
          title: "✨ Einblick 3. Klasse (Bonus, freiwillig)",
          html: `<p>Diese Woche hast du gesehen: <strong>Teilen und Malnehmen sind wie zwei
          Geschwister</strong> — was das eine tut, macht das andere rückgängig.</p>
          <table class="match-table">
            <tr><td>2 · 3 = 6</td><td>6 : 2 = 3 &nbsp;·&nbsp; 6 : 3 = 2</td></tr>
            <tr><td>3 · 4 = 12</td><td>12 : 3 = 4 &nbsp;·&nbsp; 12 : 4 = 3</td></tr>
            <tr><td>4 · 5 = 20</td><td>20 : 4 = 5 &nbsp;·&nbsp; 20 : 5 = 4</td></tr>
          </table>
          <p>Übung (freiwillig): 15 Sticker werden auf 5 Kinder verteilt. Wie viele bekommt jedes Kind?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: 3 Sticker pro Kind (weil 5 · 3 = 15).</p>`
        },
        bossChallenge: {
          title: "Sturmwarnung an der Wetterstation — Endboss-Challenge",
          html: `
            <p>An der Wetterstation zieht ein Sturm auf! Die Wetterfrösche brauchen deine Hilfe: Nur wer
            alle vier Messgeräte richtig abliest, kann die Sturmwarnung rechtzeitig rausschicken.</p>
            <table class="milestone-table">
              <tr><th>Messgerät 1</th><td>2 · 9 = ?</td></tr>
              <tr><th>Messgerät 2</th><td>5 · 6 = ?</td></tr>
              <tr><th>Messgerät 3</th><td>3 · 7 = ?</td></tr>
              <tr><th>Messgerät 4</th><td>4 · 4 = ?</td></tr>
            </table>
            <p>Schreibe die vier Ergebnisse der Reihe nach auf — das ist der Code für die Sturmwarnung!</p>
            <button class="toggle-btn" style="background:#f59e0b;" onclick="this.nextElementSibling.classList.toggle('visible')">🔓 Code aufdecken</button>
            <div class="solutions">
              <p>Messgerät 1: 18 · Messgerät 2: 30 · Messgerät 3: 21 · Messgerät 4: 16</p>
              <p><strong>Code: 18 – 30 – 21 – 16</strong></p>
              <p>🎉 Die Sturmwarnung ist raus! Dein Kadett hat fünf Reihen des Einmaleins gemeistert und
              verdient sich ein Wetter-Abzeichen für die Wetterstation-Insel.</p>
            </div>
          `
        }
      }
    }
  },

  deutsch: {
    color: "var(--color-deutsch)",
    label: "Deutsch",
    days: {
      day1: {
        parentNote: "Heute baut dein Kadett auf dem Nomen-Wissen der letzten Insel auf und lernt zusammengesetzte Nomen kennen — zwei Wörter, die zu einem neuen verschmelzen. Das ist nicht nur spannend, sondern hilft später auch beim Lesen und Schreiben langer Wörter, weil man sie in bekannte Bausteine zerlegen kann.",
        theoryTitle: "Zusammengesetzte Nomen: Aus zwei Wörtern wird eins",
        theoryHtml: `
          <p>Manchmal setzt man zwei Nomen einfach hintereinander — und schon entsteht ein neues Wort:</p>
          <p style="font-family:monospace;background:#f3f4f6;padding:10px 14px;border-radius:8px;">
          der Regen + der Schirm = <strong>der Regenschirm</strong></p>
          <p><strong>Wichtige Regel:</strong> Das <em>letzte</em> Wort bestimmt den Artikel. Deshalb heißt
          es "der Regenschirm" (von "der Schirm"), obwohl "der Regen" vorne steht.</p>
          <p>Noch mehr Beispiele vom Wetter: das Wetter + die Station = <strong>die Wetterstation</strong> ·
          die Sonne + der Schein = <strong>der Sonnenschein</strong> · der Wind + das Rad = <strong>das Windrad</strong> ·
          der Schnee + der Mann = <strong>der Schneemann</strong></p>
        `,
        exercises: {
          teil1: {
            title: "Teil 1 — Setze zusammen und schreibe den richtigen Artikel dazu",
            items: ["der Regen + der Mantel", "der Schnee + der Ball", "die Sonne + die Blume", "der Wind + die Mühle", "das Wetter + der Bericht"],
            solution: "der Regenmantel · der Schneeball · die Sonnenblume · die Windmühle · der Wetterbericht"
          },
          teil2: {
            title: "Teil 2 — Zerlege in die zwei Einzelwörter",
            items: ["der Regenschirm", "der Sonnenschein", "die Schneeflocke", "das Windrad", "der Wetterhahn"],
            solution: "Regen + Schirm · Sonne + Schein · Schnee + Flocke · Wind + Rad · Wetter + Hahn"
          },
          teil3: {
            title: "Teil 3 — Finde das zusammengesetzte Nomen und schreibe den Satz richtig groß",
            items: [
              "heute Morgen war ein wunderschöner sonnenschein zu sehen.",
              "der wetterhahn dreht sich im starken wind.",
              "mia hat ihren neuen regenschirm dabei.",
              "im garten steht schon ein kleiner schneemann.",
              "das windrad dreht sich ganz langsam."
            ],
            solution: `
              Heute Morgen war ein wunderschöner Sonnenschein zu sehen. (Sonnenschein)<br>
              Der Wetterhahn dreht sich im starken Wind. (Wetterhahn)<br>
              Mia hat ihren neuen Regenschirm dabei. (Regenschirm)<br>
              Im Garten steht schon ein kleiner Schneemann. (Schneemann)<br>
              Das Windrad dreht sich ganz langsam. (Windrad)
            `
          }
        },
        preview: "Morgen lernen wir, wie man Adjektive steigert — zum Beispiel warm, wärmer, am wärmsten."
      },
      day2: {
        parentNote: "Heute lernt dein Kadett das Steigern von Adjektiven — Grundform, Komparativ und Superlativ. Diese drei Steigerungsstufen begegnen Kindern im Alltag ständig ('schneller', 'am schnellsten'), aber sie bewusst zu benennen und richtig zu bilden, ist eine echte Grammatik-Fertigkeit der 2. Klasse.",
        theoryTitle: "Adjektive steigern: warm – wärmer – am wärmsten",
        theoryHtml: `
          <p>Adjektive kann man in drei Stufen steigern:</p>
          <table class="match-table">
            <tr><td><strong>Grundform</strong></td><td>warm</td></tr>
            <tr><td><strong>Komparativ</strong> (+er)</td><td>wärmer</td></tr>
            <tr><td><strong>Superlativ</strong> (am +sten)</td><td>am wärmsten</td></tr>
          </table>
          <p><strong>Achtung, kleiner Trick:</strong> Bei manchen Adjektiven wird aus a, o oder u ein
          Umlaut (ä, ö, ü) — wie bei "warm → wärmer" oder "kalt → kälter". Das musst du dir einfach merken.</p>
          <p>Noch ein Beispiel ohne Umlaut: hell – heller – am hellsten.</p>
        `,
        exercises: {
          teil1: {
            title: "Teil 1 — Steigere die Wetter-Adjektive",
            items: ["kalt – ? – ?", "hell – ? – ?", "dunkel – ? – ?", "schnell – ? – ?", "stark – ? – ?"],
            solution: "kalt – kälter – am kältesten · hell – heller – am hellsten · dunkel – dunkler – am dunkelsten · schnell – schneller – am schnellsten · stark – stärker – am stärksten"
          },
          teil2: {
            title: "Teil 2 — Setze die richtige Steigerungsform ein",
            items: [
              "Heute ist es kalt, aber gestern war es noch ___ (kalt, Komparativ).",
              "Der Montag war windig, der Dienstag war ___ (windig, Komparativ), aber der Mittwoch war ___ (windig, Superlativ).",
              "Die Sonne scheint hell, im Sommer scheint sie ___ (hell, Superlativ)."
            ],
            solution: "kälter · windiger / am windigsten · am hellsten"
          },
          teil3: {
            title: "Teil 3 — Vergleiche die Temperaturen und schreibe einen ganzen Satz",
            items: [
              "Montag: 12°C · Dienstag: 8°C — Welcher Tag war kälter?",
              "Mittwoch: 15°C · Donnerstag: 20°C · Freitag: 25°C — Welcher Tag war am wärmsten?"
            ],
            solution: "Der Dienstag war kälter als der Montag. · Der Freitag war am wärmsten."
          },
          teil4: {
            title: "🔁 Teil 4 — Kurze Wiederholung von gestern (zusammengesetzte Nomen)",
            items: ["der Schnee + der Mann = ?", "die Sonne + der Schein = ?"],
            solution: "der Schneemann · der Sonnenschein"
          }
        },
        preview: "Morgen dreht sich alles um Wetter-Verben und das kleine, aber wichtige Wort 'es'."
      },
      day3: {
        parentNote: "Heute lernt dein Kadett eine kleine Besonderheit der deutschen Sprache kennen: Bei Wetter-Verben wie 'regnen' oder 'schneien' gibt es kein richtiges Subjekt, das etwas 'tut' — deshalb steht dort immer 'es'. Ein schöner Aha-Moment, der zeigt, dass Grammatik manchmal einfach eigene Regeln hat.",
        theoryTitle: "Wetter-Verben und das kleine Wort 'es'",
        theoryHtml: `
          <p>Verben erkennst du weiterhin mit der Ich-Probe: <em>ich laufe</em> ✓ — also ein Verb.</p>
          <p>Bei Wetter-Verben ist das aber besonders: Niemand "regnet" wirklich — der Regen passiert
          einfach. Deshalb steht bei diesen Verben immer das kleine Wort <strong>"es"</strong> davor:</p>
          <p style="font-family:monospace;background:#f3f4f6;padding:10px 14px;border-radius:8px;">
          es regnet · es schneit · es stürmt · es blitzt · es donnert</p>
          <p>Man nennt "es" hier ein Platzhalter-Wort, weil es keine bestimmte Person oder Sache meint —
          anders als bei "er läuft" (er = zum Beispiel der Junge).</p>
        `,
        exercises: {
          teil1: {
            title: "Teil 1 — Ich-Probe: Kreise alle Verben ein",
            items: ["regnen", "Wolke", "schneien", "windig", "donnern", "Regenschirm", "blitzen", "stürmen", "kalt", "frieren"],
            solution: "Verben: regnen, schneien, donnern, blitzen, stürmen, frieren"
          },
          teil2: {
            title: "Teil 2 — Setze die richtige Verbform mit 'es' ein",
            items: ["Draußen ___ (regnen).", "Im Winter ___ es oft (schneien).", "Gerade eben hat es laut ___ (donnern).", "Am Himmel hat es ganz hell ___ (blitzen)."],
            solution: "es regnet · schneit · gedonnert · geblitzt"
          },
          teil3: {
            title: "Teil 3 — Finde das Verb im Satz und schreibe den Satz richtig groß",
            items: [
              "draußen regnet es schon seit dem morgen.",
              "am himmel blitzt und donnert es laut.",
              "im januar schneit es meistens am meisten.",
              "gestern hat es den ganzen tag gestürmt."
            ],
            solution: `
              Draußen regnet es schon seit dem Morgen. (Verb: regnet)<br>
              Am Himmel blitzt und donnert es laut. (Verben: blitzt, donnert)<br>
              Im Januar schneit es meistens am meisten. (Verb: schneit)<br>
              Gestern hat es den ganzen Tag gestürmt. (Verb: gestürmt)
            `
          },
          teil4: {
            title: "🔁 Teil 4 — Kurze Wiederholung von gestern (Adjektive steigern)",
            items: ["kalt – ? – ?"],
            solution: "kalt – kälter – am kältesten"
          }
        },
        preview: "Morgen lernst du drei Satzarten kennen und schreibst deine eigene Wettermeldung."
      },
      day4: {
        parentNote: "Heute lernt dein Kadett, Aussagesätze, Fragesätze und Ausrufesätze an ihrem Satzzeichen zu erkennen — und wendet das gleich praktisch an, indem eine eigene kleine Wettermeldung geschrieben wird. Genau diese Mischung aus Regel und eigenem Schreiben festigt Grammatik am besten.",
        theoryTitle: "Satzarten erkennen & eine Wettermeldung schreiben",
        theoryHtml: `
          <p>Es gibt drei Satzarten, die man am Satzzeichen erkennt:</p>
          <table class="match-table">
            <tr><td><strong>Aussagesatz</strong> ( . )</td><td>Heute regnet es.</td></tr>
            <tr><td><strong>Fragesatz</strong> ( ? )</td><td>Regnet es heute?</td></tr>
            <tr><td><strong>Ausrufesatz</strong> ( ! )</td><td>Was für ein Sturm!</td></tr>
          </table>
          <p><strong>Eine Wettermeldung</strong> ist ein kurzer Bericht über das Wetter — genau wie im
          Fernsehen. Man schreibt sie meistens als Aussagesätze, zum Beispiel:</p>
          <p style="font-style:italic;">"Heute ist es sonnig und warm. Die Temperatur steigt auf 22 Grad.
          Am Nachmittag ziehen ein paar Wolken auf."</p>
        `,
        exerciseHtml: `
          <p><strong>🔁 Teil 0 — Kurze Wiederholung von gestern (Wetter-Verben mit "es")</strong></p>
          <ol class="exercise-list">
            <li>Am Himmel hat es ganz hell ___ (blitzen). <span class="star">⭐</span></li>
          </ol>
          <p><strong>Teil 1 — Welche Satzart ist es? (A = Aussagesatz, F = Fragesatz, Au = Ausrufesatz)</strong></p>
          <ol class="exercise-list">
            <li>Wie wird das Wetter morgen ___ <span class="star">⭐</span></li>
            <li>Es ist heute sehr windig ___ <span class="star">⭐</span></li>
            <li>Was für ein heftiges Gewitter ___ <span class="star">⭐</span></li>
            <li>Scheint morgen die Sonne ___ <span class="star">⭐</span></li>
          </ol>
          <p><strong>Teil 2 — Ergänze das passende Satzzeichen (. ? !)</strong></p>
          <ol class="exercise-list">
            <li>Draußen schneit es ___ <span class="star">⭐</span></li>
            <li>Kommt der Sturm heute Nacht ___ <span class="star">⭐</span></li>
            <li>Pass auf, der Blitz war ganz nah ___ <span class="star">⭐</span></li>
          </ol>
          <p><strong>Teil 3 — Deine eigene Wettermeldung</strong></p>
          <p>Schreibe 3–4 eigene Aussagesätze über das heutige Wetter bei euch. Nutze dabei mindestens
          ein gesteigertes Adjektiv (z. B. "wärmer als gestern") und ein Wetter-Verb mit "es".</p>
        `,
        solutionHtml: `
          <p><strong>Teil 0:</strong> es blitzt</p>
          <p><strong>Teil 1:</strong> 1. Fragesatz · 2. Aussagesatz · 3. Ausrufesatz · 4. Fragesatz</p>
          <p><strong>Teil 2:</strong> 1. . · 2. ? · 3. !</p>
          <p><strong>Teil 3:</strong> Keine feste Lösung — jede eigene, passende Wettermeldung zählt. Beispiel:
          "Heute ist es sonnig. Es ist wärmer als gestern. Ein leichter Wind weht. Am Abend regnet es vielleicht."</p>
        `,
        preview: "Morgen wartet die Endboss-Challenge — mit allem, was du diese Woche über Wetter-Wörter gelernt hast!"
      },
      day5: {
        parentNote: "Freitag heißt: alles noch einmal zeigen, was diese Woche gelernt wurde. Dein Kadett kennt jetzt zusammengesetzte Nomen, gesteigerte Adjektive, Wetter-Verben mit 'es' und die drei Satzarten — ein richtig umfangreiches Grammatik-Paket für eine einzige Woche!",
        theoryTitle: "Rückblick: Ein ganzes Wetter-Grammatik-Paket",
        theoryHtml: `
          <p>Diese Woche hat dein Kadett gelernt:</p>
          <ul>
            <li><strong>Zusammengesetzte Nomen:</strong> der Regenschirm, die Wetterstation ...</li>
            <li><strong>Adjektive steigern:</strong> kalt – kälter – am kältesten</li>
            <li><strong>Wetter-Verben mit "es":</strong> es regnet, es schneit, es donnert ...</li>
            <li><strong>Drei Satzarten:</strong> Aussagesatz (.), Fragesatz (?), Ausrufesatz (!)</li>
          </ul>
        `,
        exerciseHtml: `
          <ol class="exercise-list">
            <li>Setze zusammen: der Schnee + der Mann = ? <span class="star">⭐</span></li>
            <li>Steigere: kalt – ? – ? <span class="star">⭐</span></li>
            <li>Ergänze: Draußen ___ es (regnen). <span class="star">⭐</span></li>
            <li>Welche Satzart? "Was für ein Sturm!" <span class="star">⭐</span></li>
            <li>Setze zusammen: die Sonne + der Schein = ? <span class="star">⭐</span></li>
            <li>Steigere: hell – ? – ? <span class="star">⭐</span></li>
            <li>Ergänze das Satzzeichen: Regnet es heute___ <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>1. der Schneemann · 2. kalt – kälter – am kältesten · 3. es regnet · 4. Ausrufesatz ·
          5. der Sonnenschein · 6. hell – heller – am hellsten · 7. ?</p>
        `,
        preview: "Nächste Woche entdeckst du neue Wortarten auf der nächsten Insel!",
        bossChallenge: {
          title: "Die Wetterstation braucht deine Grammatik-Hilfe — Endboss-Challenge",
          html: `
            <p>Ein Sturm hat die Beschilderung der Wetterstation durcheinandergewirbelt! Löse alle vier
            Aufgaben, um die Station wieder in Ordnung zu bringen.</p>
            <table class="milestone-table">
              <tr><th>Schild 1</th><td>der Regen + der Bogen = ?</td></tr>
              <tr><th>Schild 2</th><td>Steigere: warm – ? – ?</td></tr>
              <tr><th>Schild 3</th><td>Ergänze: Am Himmel ___ es (blitzen).</td></tr>
              <tr><th>Schild 4</th><td>Welche Satzart? "Kommt der Regen bald?"</td></tr>
            </table>
            <button class="toggle-btn" style="background:#f59e0b;" onclick="this.nextElementSibling.classList.toggle('visible')">🔓 Lösung aufdecken</button>
            <div class="solutions">
              <p>Schild 1: der Regenbogen · Schild 2: wärmer – am wärmsten · Schild 3: es blitzt ·
              Schild 4: Fragesatz</p>
              <p>🎉 Die Wetterstation ist gerettet! Dein Kadett hat sich diese Woche ein ganzes
              Grammatik-Wetterabzeichen verdient.</p>
            </div>
          `
        }
      }
    }
  },

  lesen: {
    color: "var(--color-lesen)",
    label: "Lesen",
    days: {
      day1: {
        parentNote: "Heute liest dein Kadett die erste Geschichte von der Wetterstation-Insel: Tilly die Schildkröte entdeckt eine echte Wetterstation. Laut Vorlesen übt Aussprache und Textverständnis gleichzeitig — lass dein Kind ruhig sein eigenes Tempo finden.",
        theoryTitle: "Tilly entdeckt die Wetterstation",
        theoryHtml: `
          <p>Tilly die Schildkröte war schon ihr ganzes Leben lang neugierig. Eines Morgens, als dicke
          graue Wolken über die Insel zogen, entdeckte sie auf einem kleinen Hügel ein seltsames
          Gebäude, das sie noch nie zuvor gesehen hatte. Überall standen komische Geräte herum: eine
          Windfahne, die sich im Wind drehte, ein Regenmesser mit einem durchsichtigen Becher, und ein
          großes rundes Gerät mit einer Nadel, das leise vor sich hin tickte.</p>
          <p>"Was ist das denn hier?", murmelte Tilly und streckte neugierig ihren Kopf aus dem Panzer.
          Da hörte sie eine fröhliche Stimme hinter sich: "Das ist die Wetterstation der Insel!" Es war
          Momo der Affe, der gerade von einer Palme heruntergeklettert kam. "Hier messen wir jeden Tag,
          wie das Wetter ist — damit alle auf der Insel wissen, ob sie einen Regenschirm mitnehmen
          sollten."</p>
          <p>Momo zeigte Tilly jedes Gerät ganz genau. "Das hier ist die Windfahne — sie zeigt uns, aus
          welcher Richtung der Wind weht. Der Regenmesser sammelt Regentropfen, damit wir sehen, wie
          viel es geregnet hat. Und dieses runde Gerät heißt Thermometer — es zeigt uns die Temperatur
          an, also ob es warm oder kalt ist."</p>
          <p>Tilly war begeistert. "Können wir die Wetterstation zusammen betreuen?", fragte sie
          aufgeregt. Momo grinste breit. "Klar! Aber dafür müssen wir jeden Tag ganz genau
          hinschauen und alles aufschreiben. Bist du bereit für dein erstes Wetter-Abenteuer?" Tilly
          nickte so heftig, dass ihr Panzer leicht wackelte. Von diesem Tag an trafen sich die beiden
          jeden Morgen an der Wetterstation, um gemeinsam das Wetter zu beobachten.</p>
        `,
        exerciseHtml: `
          <h4 style="font-family:var(--font-fun);">📋 Verständnisfragen</h4>
          <ol class="exercise-list">
            <li>Wer entdeckt die Wetterstation zuerst? <span class="star">⭐</span></li>
            <li>Wer erklärt Tilly, was eine Wetterstation ist? <span class="star">⭐</span></li>
            <li>Wofür ist die Windfahne da? <span class="star">⭐</span></li>
            <li>Was misst der Regenmesser? <span class="star">⭐</span></li>
            <li>Was zeigt das Thermometer an? <span class="star">⭐</span></li>
            <li>Was wollen Tilly und Momo ab jetzt jeden Morgen tun? <span class="star">⭐</span></li>
          </ol>
          <h4 style="font-family:var(--font-fun);">✍️ Schreibübung</h4>
          <p>Schreibe 2–3 eigene Sätze: Welches Wetter-Gerät würdest du am liebsten selbst ausprobieren und warum?</p>
        `,
        solutionHtml: `
          <p><strong>Verständnisfragen:</strong></p>
          <p>1. Tilly die Schildkröte · 2. Momo der Affe · 3. Sie zeigt, aus welcher Richtung der Wind
          weht · 4. Wie viel es geregnet hat · 5. Die Temperatur, also ob es warm oder kalt ist ·
          6. Gemeinsam das Wetter beobachten und aufschreiben</p>
          <p><strong>Schreibübung:</strong> Keine feste Lösung — jede eigene Idee zählt.</p>
        `,
        preview: "Morgen erlebt Tilly ihren ersten richtigen Regentag an der Wetterstation.",
        bonus: {
          title: "✨ Vorschau: So liest man in der 3. Klasse (Bonus, freiwillig)",
          html: `<p style="font-style:italic;">Wetterstationen dienen dazu, verschiedene Werte wie
          Windrichtung, Niederschlagsmenge und Temperatur systematisch zu erfassen, um Vorhersagen über
          die kommenden Tage treffen zu können. Tilly und Momo übernahmen ab diesem Tag die
          verantwortungsvolle Aufgabe, diese Werte jeden Morgen sorgfältig zu dokumentieren.</p>
          <p>Frage (freiwillig): Welche drei Werte werden im Text genannt?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: Windrichtung, Niederschlagsmenge und Temperatur.</p>`
        }
      },
      day2: {
        parentNote: "Heute regnet es zum ersten Mal richtig an der Wetterstation, und Tilly lernt, dass Regen nicht nur nass, sondern auch nützlich ist. Ein schöner Anlass für ein Gespräch, warum wir Regen eigentlich brauchen.",
        theoryTitle: "Der erste Regentag",
        theoryHtml: `
          <p>Am nächsten Morgen wachte Tilly auf und hörte ein leises Trommeln auf ihrem Panzer.
          Tap, tap, tap. Sie streckte den Kopf heraus und sah: Es regnete! Dicke Tropfen fielen vom
          grauen Himmel und sammelten sich in kleinen Pfützen auf dem Weg zur Wetterstation. Tilly
          seufzte enttäuscht. "So ein Mist, heute können wir bestimmt nicht zur Wetterstation gehen",
          dachte sie traurig.</p>
          <p>Doch als sie an der Station ankam, wartete Momo schon mit einem großen Blatt als
          Regenschirm über dem Kopf. "Perfekt, dass es regnet!", rief er fröhlich. Tilly schaute ihn
          verwirrt an. "Wieso perfekt? Ich dachte, Regen ist schlecht fürs Wetter?" Momo lachte. "Regen
          ist überhaupt nicht schlecht! Ohne Regen könnten die Pflanzen nicht wachsen, die Blumen nicht
          blühen und die Bäume keine Früchte tragen. Und heute können wir zum ersten Mal den
          Regenmesser richtig benutzen!"</p>
          <p>Gemeinsam gingen sie zum Regenmesser, einem durchsichtigen Becher mit Zahlen an der Seite.
          "Schau", sagte Momo, "der Regen sammelt sich hier drin, und an den Zahlen können wir ablesen,
          wie viele Millimeter es geregnet hat." Tilly beobachtete gespannt, wie der Wasserstand
          langsam anstieg. Nach einer Stunde zeigte der Becher genau 8 Millimeter. "Das schreiben wir
          jetzt in unser Wetterbuch", erklärte Momo und holte ein kleines Notizbuch hervor.</p>
          <p>Als der Regen am Nachmittag aufhörte, kam die Sonne wieder heraus und die Insel glitzerte
          vor lauter Regentropfen auf den Blättern. Tilly lächelte. "Jetzt verstehe ich es. Regen ist
          gar nicht schlimm — er ist einfach ein Teil vom Wetter, genau wie die Sonne." Momo nickte
          zufrieden. "Genau. Und morgen schauen wir uns an, was passiert, wenn der Wind richtig stark
          wird!"</p>
        `,
        exerciseHtml: `
          <h4 style="font-family:var(--font-fun);">📋 Verständnisfragen</h4>
          <ol class="exercise-list">
            <li>Woran merkt Tilly zuerst, dass es regnet? <span class="star">⭐</span></li>
            <li>Was benutzt Momo als Regenschirm? <span class="star">⭐</span></li>
            <li>Warum findet Momo Regen gut? <span class="star">⭐</span></li>
            <li>Wie viele Millimeter zeigt der Regenmesser am Ende? <span class="star">⭐</span></li>
            <li>Wo schreiben die beiden ihre Ergebnisse auf? <span class="star">⭐</span></li>
            <li>Was versteht Tilly am Ende der Geschichte? <span class="star">⭐</span></li>
          </ol>
          <h4 style="font-family:var(--font-fun);">✍️ Schreibübung</h4>
          <p>Schreibe 2–3 eigene Sätze: Was magst du an einem Regentag?</p>
        `,
        solutionHtml: `
          <p><strong>Verständnisfragen:</strong></p>
          <p>1. Sie hört ein leises Trommeln auf ihrem Panzer · 2. Ein großes Blatt · 3. Weil Pflanzen,
          Blumen und Bäume den Regen zum Wachsen brauchen · 4. 8 Millimeter · 5. In ihr Wetterbuch ·
          6. Dass Regen ein ganz normaler, wichtiger Teil vom Wetter ist</p>
          <p><strong>Schreibübung:</strong> Keine feste Lösung — jede eigene Idee zählt.</p>
        `,
        preview: "Morgen wird es an der Wetterstation richtig windig!",
        bonus: {
          title: "✨ Vorschau: So liest man in der 3. Klasse (Bonus, freiwillig)",
          html: `<p style="font-style:italic;">Niederschlag, insbesondere in Form von Regen, stellt einen
          zentralen Bestandteil des natürlichen Wasserkreislaufs dar und ist Voraussetzung für das
          Wachstum von Pflanzen. Ohne regelmäßigen Niederschlag könnten viele Ökosysteme nicht
          bestehen.</p>
          <p>Frage (freiwillig): Wofür ist Niederschlag laut dem Text Voraussetzung?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: Für das Wachstum von Pflanzen.</p>`
        }
      },
      day3: {
        parentNote: "Heute erlebt Tilly einen stürmischen Tag — und lernt, dass man bei starkem Wind besonders vorsichtig sein muss. Eine gute Gelegenheit, mit deinem Kind über echtes Sturmverhalten zu sprechen (drinnen bleiben, Fenster schließen).",
        theoryTitle: "Der starke Wind",
        theoryHtml: `
          <p>An diesem Morgen bemerkte Tilly sofort, dass etwas anders war. Die Palmenblätter über
          ihrem Kopf bogen sich wild hin und her, und ein loses Blatt wirbelte an ihr vorbei, bevor sie
          überhaupt richtig aufgewacht war. Als sie zur Wetterstation lief, musste sie sich mit aller
          Kraft gegen den Wind stemmen, damit sie nicht umfiel.</p>
          <p>An der Station wartete Momo schon und hielt sich an der Windfahne fest, die sich rasend
          schnell drehte. "Heute ist ein richtiger Windtag!", rief er gegen den Wind an. "Schau dir die
          Windfahne an — sie zeigt uns, dass der Wind heute aus Norden kommt, und sie dreht sich so
          schnell, dass es ein ziemlich starker Wind sein muss."</p>
          <p>Tilly zog vorsichtshalber ihren Kopf ein Stück in ihren Panzer zurück. "Ist das
          gefährlich?", fragte sie mit gedämpfter Stimme. Momo überlegte kurz. "Ein bisschen Wind ist
          nicht gefährlich — aber wenn er richtig stark wird, kann er Äste abbrechen oder Dinge
          umwerfen. Deshalb schauen wir jetzt lieber von einem sicheren Platz aus zu, statt direkt
          neben den Geräten zu stehen."</p>
          <p>Gemeinsam zogen sie sich hinter einen großen Felsen zurück und beobachteten von dort aus,
          wie der Wind über die Insel fegte. Nach einer Weile wurde der Wind schwächer, bis er
          schließlich fast ganz aufhörte. "Siehst du", sagte Momo, "Wetter verändert sich ständig. Erst
          war es windig, jetzt ist es fast windstill." Tilly nickte nachdenklich. "Ich glaube, ich mag
          es lieber ein bisschen ruhiger", meinte sie und beide mussten lachen.</p>
        `,
        exerciseHtml: `
          <h4 style="font-family:var(--font-fun);">📋 Verständnisfragen</h4>
          <ol class="exercise-list">
            <li>Woran merkt Tilly zuerst, dass es windig ist? <span class="star">⭐</span></li>
            <li>Woran hält sich Momo fest? <span class="star">⭐</span></li>
            <li>Aus welcher Richtung kommt der Wind laut der Windfahne? <span class="star">⭐</span></li>
            <li>Warum kann starker Wind gefährlich sein? <span class="star">⭐</span></li>
            <li>Wohin ziehen sich die beiden zurück? <span class="star">⭐</span></li>
            <li>Was passiert am Ende mit dem Wind? <span class="star">⭐</span></li>
          </ol>
          <h4 style="font-family:var(--font-fun);">✍️ Schreibübung</h4>
          <p>Schreibe 2–3 eigene Sätze: Was sollte man an einem sehr windigen Tag draußen beachten?</p>
        `,
        solutionHtml: `
          <p><strong>Verständnisfragen:</strong></p>
          <p>1. Die Palmenblätter biegen sich wild, ein Blatt wirbelt vorbei · 2. An der Windfahne ·
          3. Aus Norden · 4. Er kann Äste abbrechen oder Dinge umwerfen · 5. Hinter einen großen Felsen ·
          6. Er wird schwächer, bis er fast ganz aufhört</p>
          <p><strong>Schreibübung:</strong> Keine feste Lösung — jede sinnvolle eigene Idee zählt.</p>
        `,
        preview: "Morgen erlebt Tilly einen Tag, an dem es ordentlich blitzt und donnert!",
        bonus: {
          title: "✨ Vorschau: So liest man in der 3. Klasse (Bonus, freiwillig)",
          html: `<p style="font-style:italic;">Die Windrichtung und -stärke gehören zu den wichtigsten
          Messwerten einer Wetterstation, da sie Rückschlüsse auf herannahende Wetterveränderungen
          zulassen. Aus Sicherheitsgründen ist es ratsam, sich bei starkem Wind von freistehenden
          Objekten fernzuhalten.</p>
          <p>Frage (freiwillig): Warum sollte man sich bei starkem Wind von freistehenden Objekten fernhalten?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: Aus Sicherheitsgründen, weil Äste abbrechen oder Dinge umfallen können.</p>`
        }
      },
      day4: {
        parentNote: "Heute erlebt Tilly ein Gewitter — spannend, aber auch ein guter Anlass, mit deinem Kind über Sicherheit bei Gewitter zu sprechen (drinnen bleiben, nicht unter Bäume stellen). Die Geschichte nimmt der Angst vor Blitz und Donner spielerisch etwas von ihrer Schwere.",
        theoryTitle: "Blitz und Donner",
        theoryHtml: `
          <p>An diesem Nachmittag wurde der Himmel plötzlich ganz dunkel. Schwere schwarze Wolken
          schoben sich über die Insel, und in der Ferne hörte man ein tiefes Grollen. Tilly zuckte
          zusammen. "Was war das?", fragte sie ängstlich und zog ihren Kopf sofort in ihren Panzer
          zurück.</p>
          <p>Momo, der neben ihr saß, blieb ruhig. "Das war Donner. Gleich kommt bestimmt auch ein
          Blitz. Aber keine Sorge — wir sind hier drinnen in der kleinen Hütte neben der Wetterstation
          sicher." Kaum hatte er das gesagt, erhellte ein greller Blitz für einen kurzen Moment den
          ganzen Himmel, gefolgt von einem lauten Donnerschlag. Tilly zuckte erneut zusammen, aber
          diesmal etwas weniger erschrocken.</p>
          <p>"Weißt du, warum wir erst den Blitz sehen und dann den Donner hören?", fragte Momo. Tilly
          schüttelte den Kopf. "Licht ist viel schneller als Schall. Deshalb sehen wir den Blitz sofort,
          aber der Donner braucht noch einen kleinen Moment, bis er bei uns ankommt." Er zeigte ihr
          sogar einen kleinen Trick: "Man kann sogar zählen, wie viele Sekunden zwischen Blitz und
          Donner vergehen — das verrät, wie weit das Gewitter noch entfernt ist."</p>
          <p>Gemeinsam zählten sie beim nächsten Blitz: "Eins, zwei, drei..." — bis der Donner kam.
          "Drei Sekunden", stellte Tilly fest. "Bedeutet das, das Gewitter ist nah?" Momo nickte. "Ja,
          aber es zieht auch schon wieder weiter." Und tatsächlich: Nach einer Weile wurden die Blitze
          seltener, der Donner leiser, und schließlich hörte das Gewitter ganz auf. Als die Sonne
          wieder herauskam, spannte sich ein wunderschöner Regenbogen über die ganze Insel.</p>
        `,
        exerciseHtml: `
          <h4 style="font-family:var(--font-fun);">📋 Verständnisfragen</h4>
          <ol class="exercise-list">
            <li>Wo verstecken sich Tilly und Momo während des Gewitters? <span class="star">⭐</span></li>
            <li>Was sehen und hören sie zuerst? <span class="star">⭐</span></li>
            <li>Warum sieht man den Blitz vor dem Donner? <span class="star">⭐</span></li>
            <li>Was verrät die Anzahl der Sekunden zwischen Blitz und Donner? <span class="star">⭐</span></li>
            <li>Was erscheint am Himmel, als die Sonne wieder herauskommt? <span class="star">⭐</span></li>
          </ol>
          <h4 style="font-family:var(--font-fun);">✍️ Schreibübung</h4>
          <p>Schreibe 2–3 eigene Sätze: Wie fühlst du dich bei einem Gewitter, und was hilft dir dabei?</p>
        `,
        solutionHtml: `
          <p><strong>Verständnisfragen:</strong></p>
          <p>1. In einer kleinen Hütte neben der Wetterstation · 2. Donner (ein tiefes Grollen) · 3. Weil
          Licht schneller ist als Schall · 4. Wie weit das Gewitter noch entfernt ist · 5. Ein Regenbogen</p>
          <p><strong>Schreibübung:</strong> Keine feste Lösung — jede persönliche, ehrliche Antwort zählt.</p>
        `,
        preview: "Morgen, am Freitag, gibt es die große Endboss-Challenge mit allem, was diese Woche über das Wetter passiert ist!",
        bonus: {
          title: "✨ Vorschau: So liest man in der 3. Klasse (Bonus, freiwillig)",
          html: `<p style="font-style:italic;">Da sich Licht erheblich schneller ausbreitet als Schall,
          wird ein Blitz stets vor dem dazugehörigen Donner wahrgenommen. Anhand der zeitlichen
          Verzögerung zwischen beiden Ereignissen lässt sich näherungsweise die Entfernung des Gewitters
          bestimmen.</p>
          <p>Frage (freiwillig): Wodurch lässt sich die Entfernung eines Gewitters näherungsweise bestimmen?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: Durch die zeitliche Verzögerung zwischen Blitz und Donner.</p>`
        }
      },
      day5: {
        parentNote: "Die letzte Geschichte der Woche fasst noch einmal alles zusammen, was Tilly und Momo an der Wetterstation erlebt haben. Ein schöner Anlass, um mit deinem Kind zurückzublicken: Welcher Wettertag hat am besten gefallen?",
        theoryTitle: "Eine ganze Woche voller Wetter",
        theoryHtml: `
          <p>Am Freitagmorgen trafen sich Tilly und Momo wie jeden Tag an der Wetterstation — aber
          diesmal mit einem besonderen Grund. "Weißt du was?", sagte Momo stolz, "wir haben diese Woche
          jeden einzigen Tag das Wetter beobachtet und aufgeschrieben. Lass uns unser Wetterbuch noch
          einmal durchblättern!"</p>
          <p>Gemeinsam setzten sie sich auf den großen Felsen und lasen sich ihre Notizen vor. "Montag:
          sonnig, wir haben die Wetterstation entdeckt", begann Tilly. "Dienstag: Regen, 8 Millimeter.
          Mittwoch: sehr windig, Wind aus Norden. Donnerstag: Gewitter mit Blitz und Donner, danach ein
          Regenbogen." Sie klappte das Buch zu und lächelte. "Das war eine ziemlich aufregende Woche!"</p>
          <p>Momo nickte zufrieden. "Und weißt du, was das Beste daran ist? Jetzt kannst du selbst
          erklären, was an der Wetterstation passiert — die Windfahne, den Regenmesser, das
          Thermometer, sogar warum man Blitz vor Donner sieht." Tilly überlegte kurz und stellte
          erstaunt fest, dass sie tatsächlich alles erklären konnte, wenn sie es versuchte.</p>
          <p>"Ich bin jetzt richtig stolz auf mich", sagte Tilly und streckte sich ein bisschen aus
          ihrem Panzer heraus. "Das solltest du auch sein", antwortete Momo. "Du bist diese Woche eine
          echte kleine Wetterforscherin geworden!" Gemeinsam schauten sie noch einmal in den Himmel, wo
          heute weder Wolken noch Wind zu sehen waren — nur strahlender Sonnenschein, perfekt für den
          Abschluss einer erfolgreichen Wetterwoche.</p>
        `,
        exerciseHtml: `
          <h4 style="font-family:var(--font-fun);">📋 Verständnisfragen</h4>
          <ol class="exercise-list">
            <li>Was haben Tilly und Momo die ganze Woche über gemacht? <span class="star">⭐</span></li>
            <li>Was stand am Dienstag im Wetterbuch? <span class="star">⭐</span></li>
            <li>Was ist am Mittwoch passiert? <span class="star">⭐</span></li>
            <li>Was konnte Tilly am Ende plötzlich alles erklären? <span class="star">⭐</span></li>
            <li>Wie ist das Wetter am Freitag, als sie zurückblicken? <span class="star">⭐</span></li>
          </ol>
          <h4 style="font-family:var(--font-fun);">✍️ Schreibübung</h4>
          <p>Schreibe 3–4 eigene Sätze: Was war dein Lieblingsmoment aus den Geschichten dieser Woche und warum?</p>
        `,
        solutionHtml: `
          <p><strong>Verständnisfragen:</strong></p>
          <p>1. Jeden Tag das Wetter beobachtet und aufgeschrieben · 2. Regen, 8 Millimeter · 3. Es war
          sehr windig, der Wind kam aus Norden · 4. Wie die Wetterstation und ihre Geräte funktionieren,
          und warum man Blitz vor Donner sieht · 5. Sonnig, ohne Wolken oder Wind</p>
          <p><strong>Schreibübung:</strong> Keine feste Lösung — jede persönliche Erinnerung an die Woche zählt.</p>
        `,
        preview: "Auf der nächsten Insel wartet schon das nächste Abenteuer!",
        bonus: {
          title: "✨ Vorschau: So liest man in der 3. Klasse (Bonus, freiwillig)",
          html: `<p style="font-style:italic;">Durch das regelmäßige Dokumentieren von Wetterdaten über
          einen längeren Zeitraum lassen sich Muster erkennen, die für Wettervorhersagen genutzt werden
          können. Tilly und Momo legten mit ihrem Wetterbuch den Grundstein für genau diese Art der
          systematischen Beobachtung.</p>
          <p>Frage (freiwillig): Wofür können Muster aus regelmäßig dokumentierten Wetterdaten genutzt werden?</p>
          <p style="font-size:13px;color:#6b7280;">Lösung: Für Wettervorhersagen.</p>`
        }
      }
    }
  },

  englisch: {
    color: "var(--color-englisch)",
    label: "Englisch",
    days: {
      day1: {
        parentNote: "Heute startet dein Kadett mit dem englischen Wetter-Wortschatz — die wohl alltagstauglichste Vokabelgruppe überhaupt, denn übers Wetter reden Menschen in jeder Sprache ständig. Rollenspiel, Lied und Suchbild machen das Lernen wieder spielerisch.",
        theoryTitle: "What's the weather like?",
        theoryHtml: `
          <p><strong>Neue Wörter:</strong></p>
          <table class="match-table">
            <tr><td>What's the weather like?</td><td>Wie ist das Wetter?</td></tr>
            <tr><td>sunny / rainy</td><td>sonnig / regnerisch</td></tr>
            <tr><td>cloudy / windy</td><td>bewölkt / windig</td></tr>
            <tr><td>snowy / stormy</td><td>verschneit / stürmisch</td></tr>
            <tr><td>It is …</td><td>Es ist …</td></tr>
          </table>
          <p><strong>Satzmuster zum Üben:</strong><br>
          "What's the weather like?" · "It is sunny." · "It is rainy today."</p>
        `,
        roleplay: {
          title: "🎭 Rollenspiel-Dialog",
          html: `
            <p><strong>A:</strong> Hello! What's the weather like today?<br>
            <strong>B:</strong> It is sunny! What's the weather like at your house?<br>
            <strong>A:</strong> It is rainy here. I like rainy days!<br>
            <strong>B:</strong> I like sunny days. Do you like windy days too?<br>
            <strong>A:</strong> Yes, I like windy days! Is it cloudy at your house?<br>
            <strong>B:</strong> No, it is not cloudy. It is sunny and warm!</p>
            <p style="font-size:13px;color:#6b7280;">Spielt den Dialog zusammen — ein Elternteil kann die
            Rolle von "B" übernehmen. <strong>Wiederholt den Dialog danach noch 2-3 Mal</strong> und tauscht
            dabei das Wetter aus — das festigt den Wortschatz spielerisch.</p>
          `
        },
        song: {
          title: "🎵 Lied",
          html: `<p>Rain, rain, sunny day,<br>
          What's the weather, tell me, say!<br>
          Windy, cloudy, stormy too,<br>
          What's the weather like for you?</p>
          <p style="font-size:13px;color:#6b7280;">Keine feste Melodie nötig — einfach rhythmisch
          sprechen oder frei singen.</p>`
        },
        puzzle: {
          title: "🔍 Suchbild: Verbinde das englische Wort mit dem passenden Wettersymbol",
          pairs: [["sunny","☀️"],["rainy","🌧️"],["cloudy","☁️"],["windy","🌬️"],["snowy","❄️"],["stormy","⛈️"]],
          solution: "sunny☀️ · rainy🌧️ · cloudy☁️ · windy🌬️ · snowy❄️ · stormy⛈️"
        },
        exerciseHtml: `
          <h4 style="font-family:var(--font-fun);">✏️ Ergänze die Sätze</h4>
          <p>Fülle die Lücken mit dem passenden englischen Wort:</p>
          <ol class="exercise-list">
            <li>What's the weather ___? (wie) <span class="star">⭐</span></li>
            <li>It ___ sunny today. (ist) <span class="star">⭐</span></li>
            <li>Today it is ___. (regnerisch) <span class="star">⭐</span></li>
            <li>Today it is ___. (bewölkt) <span class="star">⭐</span></li>
            <li>Today it is ___. (windig) <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>1. like · 2. is · 3. rainy · 4. cloudy · 5. windy</p>
        `,
        preview: "Morgen lernen wir die vier Jahreszeiten auf Englisch kennen."
      },
      day2: {
        parentNote: "Weiter geht's mit den vier Jahreszeiten, aufbauend auf dem Wetter-Wortschatz von gestern. Die Jahreszeiten verbinden Wetter mit Zeitgefühl — ein schönes Brücken-Thema.",
        theoryTitle: "The four seasons",
        theoryHtml: `
          <p><strong>Neue Wörter:</strong></p>
          <table class="match-table">
            <tr><td>spring / summer</td><td>Frühling / Sommer</td></tr>
            <tr><td>autumn / winter</td><td>Herbst / Winter</td></tr>
            <tr><td>In summer, it is …</td><td>Im Sommer ist es …</td></tr>
          </table>
          <p><strong>Satzmuster zum Üben:</strong><br>
          "In summer, it is sunny." · "In winter, it is snowy." · "I like spring."</p>
        `,
        roleplay: {
          title: "🎭 Rollenspiel-Dialog",
          html: `
            <p><strong>A:</strong> What is the weather like in summer?<br>
            <strong>B:</strong> In summer, it is sunny! What about winter?<br>
            <strong>A:</strong> In winter, it is snowy and cold. I like winter!<br>
            <strong>B:</strong> I like summer! Do you like autumn?<br>
            <strong>A:</strong> Yes! In autumn, it is windy.</p>
          `
        },
        song: {
          title: "🎵 Lied",
          html: `<p>Spring is green, summer is bright,<br>
          Autumn winds blow left and right,<br>
          Winter snow falls soft and white,<br>
          Four seasons, what a lovely sight!</p>`
        },
        puzzle: {
          title: "🔍 Suchbild: Verbinde die Jahreszeit mit dem passenden Bild",
          pairs: [["spring","🌷"],["summer","☀️"],["autumn","🍂"],["winter","⛄"]],
          solution: "spring🌷 · summer☀️ · autumn🍂 · winter⛄"
        },
        preview: "Morgen lernen wir, wie man sagt, ob einem warm oder kalt ist."
      },
      day3: {
        parentNote: "Heute kommen Wörter für Temperatur und Gefühl dazu — hot, cold, warm, cool. Damit kann dein Kadett schon eigene kleine Meinungen zum Wetter äußern, nicht nur Fakten aufsagen.",
        theoryTitle: "Hot or cold?",
        theoryHtml: `
          <p><strong>Neue Wörter:</strong></p>
          <table class="match-table">
            <tr><td>hot / cold</td><td>heiß / kalt</td></tr>
            <tr><td>warm / cool</td><td>warm / kühl</td></tr>
            <tr><td>I feel …</td><td>Mir ist …</td></tr>
            <tr><td>because</td><td>weil</td></tr>
          </table>
          <p><strong>Satzmuster zum Üben:</strong><br>
          "I feel cold." · "It is hot in summer." · "I like winter because it is cool."</p>
        `,
        roleplay: {
          title: "🎭 Rollenspiel-Dialog",
          html: `
            <p><strong>A:</strong> How do you feel today?<br>
            <strong>B:</strong> I feel cold! It is winter. And you?<br>
            <strong>A:</strong> I feel warm. I like summer because it is hot!<br>
            <strong>B:</strong> I like autumn because it is cool.</p>
          `
        },
        puzzle: {
          title: "🔍 Suchbild: Verbinde das Gefühl mit dem passenden Bild",
          pairs: [["hot","🥵"],["cold","🥶"],["warm","😊"],["cool","😎"]],
          solution: "hot🥵 · cold🥶 · warm😊 · cool😎"
        },
        exerciseHtml: `
          <h4 style="font-family:var(--font-fun);">✏️ Ergänze die Sätze</h4>
          <ol class="exercise-list">
            <li>In summer, it is ___. (heiß) <span class="star">⭐</span></li>
            <li>In winter, I ___ cold. (fühle mich) <span class="star">⭐</span></li>
            <li>I like autumn ___ it is cool. (weil) <span class="star">⭐</span></li>
            <li>Today it is ___, not hot. (warm) <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>1. hot · 2. feel · 3. because · 4. warm</p>
        `,
        preview: "Morgen verbinden wir Jahreszeiten und Wetter zu ganzen Sätzen."
      },
      day4: {
        parentNote: "Heute verbindet dein Kadett Jahreszeiten und Wetter zu vollständigen Sätzen. Aus einzelnen Wörtern werden nun richtige kleine Aussagen über die Welt — ein schöner Fortschritt in Richtung echtem Sprechen.",
        theoryTitle: "Seasons and weather together",
        theoryHtml: `
          <p>Wir verbinden, was wir schon können:</p>
          <p><strong>Satzmuster:</strong><br>
          "In winter, it is cold and snowy." · "In summer, it is hot and sunny." ·
          "I like spring because it is warm."</p>
          <table class="match-table">
            <tr><td>and</td><td>und</td></tr>
          </table>
        `,
        roleplay: {
          title: "🎭 Rollenspiel-Dialog",
          html: `
            <p><strong>A:</strong> What is the weather like in winter?<br>
            <strong>B:</strong> In winter, it is cold and snowy! What about summer?<br>
            <strong>A:</strong> In summer, it is hot and sunny. I like summer because it is warm!</p>
          `
        },
        puzzle: {
          title: "🔍 Suchbild: Verbinde den Satz mit dem passenden Bild",
          pairs: [["cold and snowy","⛄❄️"],["hot and sunny","☀️🥵"],["cool and windy","🌬️😎"],["rainy and cloudy","🌧️☁️"]],
          solution: "cold and snowy⛄❄️ · hot and sunny☀️🥵 · cool and windy🌬️😎 · rainy and cloudy🌧️☁️"
        },
        preview: "Morgen gibt es die große Endboss-Challenge — auch auf Englisch wird es spannend!"
      },
      day5: {
        parentNote: "Freitag heißt: alles aus der Woche in einem fröhlichen Abschluss-Song. Ein Lied bleibt oft noch tagelang im Ohr – der perfekte Weg, die Wetter-Vokabeln der Woche zu festigen.",
        theoryTitle: "Weather Week Review",
        theoryHtml: `
          <p>Diese Woche hat dein Kadett gelernt: Wetter-Wörter (sunny, rainy, cloudy, windy, snowy,
          stormy), die vier Jahreszeiten und wie man mit "hot", "cold", "warm" und "cool" über Gefühle
          spricht. Heute kommt alles in einem großen Lied zusammen.</p>
        `,
        song: {
          title: "🎵 Abschluss-Lied: My Weather Week",
          html: `<p>Sunny, rainy, cloudy too,<br>
          Windy, snowy, stormy blue,<br>
          Spring and summer, autumn, winter,<br>
          Every season, I remember!</p>`
        },
        puzzle: {
          title: "🔍 Suchbild: Verbinde das englische Wort mit dem passenden Bild",
          pairs: [["sunny","☀️"],["snowy","❄️"],["summer","☀️🌷"],["winter","⛄"],["cold","🥶"]],
          solution: "sunny☀️ · snowy❄️ · summer☀️🌷 · winter⛄ · cold🥶"
        },
        preview: "Auf der nächsten Insel lernst du neue englische Wörter kennen!"
      }
    }
  },

  sachunterricht: {
    color: "var(--color-sachunterricht)",
    label: "Sachunterricht",
    days: {
      day1: {
        parentNote: "Heute lernt dein Kadett den Wetterphänomen-Steckbrief kennen — dasselbe Ordnungsmuster wie bei den Tier-Steckbriefen der letzten Insel, nur diesmal für Wetterphänomene statt Tiere. Diese Wiedererkennung gibt Sicherheit und zeigt, dass ein gutes Ordnungsmuster für ganz verschiedene Themen taugt.",
        theoryTitle: "Der Wetterphänomen-Steckbrief: Der Regen",
        theoryHtml: `
          <p>Ein Steckbrief beschreibt ein Wetterphänomen immer nach demselben Muster — das macht es
          leicht, verschiedene Wetterphänomene zu vergleichen:</p>
          <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">
          <div style="font-size:64px;flex-shrink:0;">🌧️</div>
          <table class="milestone-table" style="flex:1;min-width:260px;">
            <tr><th>Was passiert</th><td>Wassertropfen fallen aus den Wolken zu Boden</td></tr>
            <tr><th>Wie entsteht es</th><td>Wasser verdunstet, steigt als Dampf auf, kühlt in der Wolke ab und wird wieder zu Tropfen</td></tr>
            <tr><th>Womit misst man es</th><td>Mit dem Regenmesser, in Millimetern</td></tr>
            <tr><th>Besonderheit</th><td>Pflanzen und Tiere brauchen Regen zum Leben</td></tr>
          </table>
          </div>
        `,
        exerciseHtml: `
          <p><strong>✏️ Praxis: Erstelle den Steckbrief für den Wind</strong></p>
          <p>Setze die passenden Satzteile aus dem Wortspeicher an die richtige Stelle:</p>
          <p><em>Wortspeicher: Luft bewegt sich von einem Ort zum anderen · Warme Luft steigt auf, kalte
          Luft strömt nach — so entsteht Bewegung · Mit der Windfahne (Richtung) und dem Anemometer
          (Stärke) · Kann sowohl sanft als Brise als auch als starker Sturm auftreten</em></p>
          <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">
          <div style="font-size:64px;flex-shrink:0;">💨</div>
          <table class="milestone-table" style="flex:1;min-width:260px;">
            <tr><th>Was passiert</th><td>________________________________________</td></tr>
            <tr><th>Wie entsteht es</th><td>________________________________________</td></tr>
            <tr><th>Womit misst man es</th><td>________________________________________</td></tr>
            <tr><th>Besonderheit</th><td>________________________________________</td></tr>
          </table>
          </div>
        `,
        solutionHtml: `
          <table class="milestone-table">
            <tr><th>Was passiert</th><td>Luft bewegt sich von einem Ort zum anderen</td></tr>
            <tr><th>Wie entsteht es</th><td>Warme Luft steigt auf, kalte Luft strömt nach — so entsteht Bewegung</td></tr>
            <tr><th>Womit misst man es</th><td>Mit der Windfahne (Richtung) und dem Anemometer (Stärke)</td></tr>
            <tr><th>Besonderheit</th><td>Kann sowohl sanft als Brise als auch als starker Sturm auftreten</td></tr>
          </table>
        `,
        preview: "Morgen lernen wir ein weiteres Wetterphänomen kennen und füllen den Steckbrief diesmal ganz allein aus."
      },
      day2: {
        parentNote: "Ein zweites Wetterphänomen – und heute darf dein Kadett den Steckbrief schon ganz allein ausfüllen. Ein schöner Moment, um zu sehen, wie sicher die Struktur von gestern schon sitzt.",
        theoryTitle: "Der Wetterphänomen-Steckbrief: Der Schnee",
        theoryHtml: `
          <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">
          <div style="font-size:64px;flex-shrink:0;">❄️</div>
          <table class="milestone-table" style="flex:1;min-width:260px;">
            <tr><th>Was passiert</th><td>Wasser gefriert schon in der Wolke zu kleinen Eiskristallen und fällt als Flocken</td></tr>
            <tr><th>Wie entsteht es</th><td>Es entsteht nur, wenn die Luft kalt genug ist (unter 0 Grad)</td></tr>
            <tr><th>Womit misst man es</th><td>Mit dem Thermometer (Temperatur) und einem Maßstab (Schneehöhe)</td></tr>
            <tr><th>Besonderheit</th><td>Jede Schneeflocke hat ein einzigartiges Muster — keine zwei sind exakt gleich</td></tr>
          </table>
          </div>
        `,
        exerciseHtml: `
          <p><strong>✏️ Praxis: Erstelle den Steckbrief für den Nebel</strong></p>
          <p>Setze die passenden Satzteile aus dem Wortspeicher an die richtige Stelle:</p>
          <p><em>Wortspeicher: Eine Wolke, die direkt am Boden liegt, statt am Himmel · Feuchte, warme
          Luft trifft auf kalten Boden und kühlt schnell ab · Mit der Sichtweite (wie weit man noch
          klar sehen kann) · Macht es schwer, weit zu sehen — deshalb fahren Autos dann langsamer</em></p>
          <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">
          <div style="font-size:64px;flex-shrink:0;">🌫️</div>
          <table class="milestone-table" style="flex:1;min-width:260px;">
            <tr><th>Was passiert</th><td>________________________________________</td></tr>
            <tr><th>Wie entsteht es</th><td>________________________________________</td></tr>
            <tr><th>Womit misst man es</th><td>________________________________________</td></tr>
            <tr><th>Besonderheit</th><td>________________________________________</td></tr>
          </table>
          </div>
        `,
        solutionHtml: `
          <table class="milestone-table">
            <tr><th>Was passiert</th><td>Eine Wolke, die direkt am Boden liegt, statt am Himmel</td></tr>
            <tr><th>Wie entsteht es</th><td>Feuchte, warme Luft trifft auf kalten Boden und kühlt schnell ab</td></tr>
            <tr><th>Womit misst man es</th><td>Mit der Sichtweite (wie weit man noch klar sehen kann)</td></tr>
            <tr><th>Besonderheit</th><td>Macht es schwer, weit zu sehen — deshalb fahren Autos dann langsamer</td></tr>
          </table>
        `,
        preview: "Morgen geht es mit einem lauten und hellen Wetterphänomen weiter."
      },
      day3: {
        parentNote: "Das dritte Phänomen dieser Woche – Gewitter – und dein Kadett füllt den Steckbrief schon richtig selbstständig aus. Mit jedem Phänomen wächst nicht nur das Wissen, sondern auch das Selbstvertrauen im Umgang mit der Steckbrief-Struktur.",
        theoryTitle: "Der Wetterphänomen-Steckbrief: Das Gewitter",
        theoryHtml: `
          <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">
          <div style="font-size:64px;flex-shrink:0;">⛈️</div>
          <table class="milestone-table" style="flex:1;min-width:260px;">
            <tr><th>Was passiert</th><td>Blitz und Donner treten zusammen mit starkem Regen auf</td></tr>
            <tr><th>Wie entsteht es</th><td>In großen Gewitterwolken bauen sich elektrische Ladungen auf, die sich als Blitz entladen</td></tr>
            <tr><th>Womit misst man es</th><td>Man zählt die Sekunden zwischen Blitz und Donner, um die Entfernung zu schätzen</td></tr>
            <tr><th>Besonderheit</th><td>Licht ist schneller als Schall — deshalb sieht man den Blitz immer vor dem Donner</td></tr>
          </table>
          </div>
        `,
        exerciseHtml: `
          <p><strong>✏️ Praxis: Erstelle den Steckbrief für den Sonnenschein</strong></p>
          <p>Setze die passenden Satzteile aus dem Wortspeicher an die richtige Stelle:</p>
          <p><em>Wortspeicher: Die Sonne scheint ungehindert vom Himmel, ohne Wolken davor · Wenn keine
          Wolken die Sonnenstrahlen blockieren · Mit dem Thermometer (Temperatur) und der Sonnenscheindauer
          · Sonnenlicht lässt Pflanzen wachsen und ist wichtig für Vitamin D</em></p>
          <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap;">
          <div style="font-size:64px;flex-shrink:0;">☀️</div>
          <table class="milestone-table" style="flex:1;min-width:260px;">
            <tr><th>Was passiert</th><td>________________________________________</td></tr>
            <tr><th>Wie entsteht es</th><td>________________________________________</td></tr>
            <tr><th>Womit misst man es</th><td>________________________________________</td></tr>
            <tr><th>Besonderheit</th><td>________________________________________</td></tr>
          </table>
          </div>
        `,
        solutionHtml: `
          <table class="milestone-table">
            <tr><th>Was passiert</th><td>Die Sonne scheint ungehindert vom Himmel, ohne Wolken davor</td></tr>
            <tr><th>Wie entsteht es</th><td>Wenn keine Wolken die Sonnenstrahlen blockieren</td></tr>
            <tr><th>Womit misst man es</th><td>Mit dem Thermometer (Temperatur) und der Sonnenscheindauer</td></tr>
            <tr><th>Besonderheit</th><td>Sonnenlicht lässt Pflanzen wachsen und ist wichtig für Vitamin D</td></tr>
          </table>
        `,
        preview: "Morgen lernen wir ein Wetterphänomen kennen, das erst nach dem Regen erscheint."
      },
      day4: {
        parentNote: "Heute lernt dein Kadett, wie alle Wetterphänomene der Woche eigentlich zusammenhängen: der Kreislauf des Wassers. Regen, Wolken, Verdunstung — das ist kein Zufall, sondern ein Kreis, der sich immer wiederholt. Ein echtes Aha-Erlebnis, das vieles von dieser Woche noch einmal verbindet.",
        theoryTitle: "Der Kreislauf des Wassers",
        theoryHtml: `
          <p>Wasser ist ständig unterwegs — es reist in einem großen Kreislauf, der nie aufhört:</p>
          <table class="milestone-table">
            <tr><th>1. Verdunstung</th><td>Die Sonne erwärmt Wasser in Flüssen, Seen und im Meer. Es wird
            unsichtbar zu Dampf und steigt in die Luft auf.</td></tr>
            <tr><th>2. Wolkenbildung</th><td>Weiter oben ist die Luft kälter. Der Dampf kühlt ab und wird
            wieder zu winzigen Wassertröpfchen — so entsteht eine Wolke.</td></tr>
            <tr><th>3. Niederschlag</th><td>Werden die Tröpfchen in der Wolke zu schwer, fallen sie
            herunter — als Regen, oder als Schnee, wenn es kalt genug ist.</td></tr>
            <tr><th>4. Sammlung</th><td>Das Wasser sammelt sich wieder in Flüssen, Seen und im Meer —
            und der Kreislauf beginnt von vorne!</td></tr>
          </table>
          <p style="font-size:13.5px;color:#6b7280;">Zwei wichtige Zahlen dazu: Wasser gefriert immer
          bei genau <strong>0 Grad</strong> zu Eis oder Schnee. Und wenn Wasser kocht, verdampft es ganz
          schnell und stark — das passiert bei genau <strong>100 Grad</strong>, wie im Kochtopf auf dem
          Herd. Ein kleines bisschen Wasser verdunstet aber auch schon bei ganz normaler Wärme, den
          ganzen Tag über, ohne dass wir es sehen.</p>
        `,
        exerciseHtml: `
          <p><strong>Teil 1 — Bringe die Schritte des Wasserkreislaufs in die richtige Reihenfolge (1–4)</strong></p>
          <ol class="exercise-list">
            <li>___ Die Wassertröpfchen werden zu schwer und fallen als Regen oder Schnee herunter. <span class="star">⭐</span></li>
            <li>___ Die Sonne erwärmt das Wasser, es verdunstet und steigt als Dampf auf. <span class="star">⭐</span></li>
            <li>___ Das Wasser sammelt sich wieder in Flüssen, Seen und im Meer. <span class="star">⭐</span></li>
            <li>___ Der Dampf kühlt in der Höhe ab und wird zu einer Wolke. <span class="star">⭐</span></li>
          </ol>
          <p><strong>Teil 2 — Temperaturen</strong></p>
          <ol class="exercise-list">
            <li>Bei wie viel Grad gefriert Wasser zu Eis? <span class="star">⭐</span></li>
            <li>Bei wie viel Grad kocht Wasser? <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p><strong>Teil 1:</strong> 3 – Niederschlag · 1 – Verdunstung · 4 – Sammlung · 2 – Wolkenbildung</p>
          <p><strong>Teil 2:</strong> Gefrieren: 0 Grad · Kochen: 100 Grad</p>
        `,
        preview: "Morgen ist die große Wiederholung aller Wetterphänomene beim Endboss-Freitag!"
      },
      day5: {
        parentNote: "Freitag heißt: ein spannendes „Was bin ich?“-Rätsel über alle Wetterphänomene der Woche. So merkt dein Kadett oft selbst gar nicht, wie viel er diese Woche schon gelernt hat – das Quiz macht's sichtbar.",
        theoryTitle: "Was bin ich? Das große Wetterphänomen-Quiz",
        theoryHtml: `
          <p>Diese Woche hat dein Kadett Wetterphänomene kennengelernt: Regen, Wind, Schnee,
          Gewitter, Sonnenschein und den Kreislauf des Wassers. Löse die Rätsel und finde heraus, welches Phänomen
          gemeint ist!</p>
        `,
        exerciseHtml: `
          <ol class="exercise-list">
            <li>Ich entstehe, wenn Wasser verdunstet, aufsteigt und als Tropfen wieder herunterfällt. Was bin ich? <span class="star">⭐</span></li>
            <li>Warme Luft steigt auf, kalte Luft strömt nach — so entstehe ich. Was bin ich? <span class="star">⭐</span></li>
            <li>Ich bin gefrorenes Wasser, das als Flocke vom Himmel fällt. Was bin ich? <span class="star">⭐</span></li>
            <li>Bei mir siehst du zuerst einen hellen Blitz und hörst dann ein lautes Grollen. Was bin ich? <span class="star">⭐</span></li>
            <li>Ich lasse Pflanzen wachsen und bin wichtig für Vitamin D. Was bin ich? <span class="star">⭐</span></li>
            <li>Bei wie viel Grad gefriert Wasser, und bei wie viel Grad kocht es? <span class="star">⭐</span></li>
          </ol>
        `,
        solutionHtml: `
          <p>1. Der Regen · 2. Der Wind · 3. Der Schnee · 4. Das Gewitter · 5. Der Sonnenschein ·
          6. Gefrieren bei 0 Grad, Kochen bei 100 Grad</p>
        `,
        preview: "Auf der nächsten Insel wartet ein neues spannendes Thema!"
      }
    }
  },

  bewegung: {
    color: "var(--color-bewegung)",
    label: "Bewegung",
    days: {
      day1: {
        parentNote: "Nach dem Lernen darf heute richtig getobt werden – Bewegung passend zum Wetter-Thema. Kleine Pausen wie diese tun gut und machen den Kopf frei für die nächste Aufgabe.",
        theoryTitle: "Der Wetter-Parcours",
        theoryHtml: `
          <p>Baut mit Kissen, Stühlen und einer Decke einen kleinen Parcours im Zimmer oder Garten auf:</p>
          <ol>
            <li><strong>Regentropfen-Hüpfen:</strong> Von Kissen zu Kissen hüpfen, ohne den Boden zu berühren.</li>
            <li><strong>Wind-Drehen:</strong> Wie ein Windrad mit ausgestreckten Armen um die eigene Achse drehen.</li>
            <li><strong>Wolken-Schleichen:</strong> Ganz leise und langsam auf Zehenspitzen durch den Raum schleichen.</li>
            <li><strong>Balance-Regenbogen:</strong> Auf einer Linie (Klebeband oder Teppichkante) wie auf einem Regenbogen balancieren.</li>
            <li><strong>Donner-Stampfen:</strong> Am Ziel angekommen, einmal laut wie ein Donnergrollen stampfen und "Bumm!" rufen.</li>
          </ol>
        `,
        preview: "Morgen gibt es eine neue Bewegungsaufgabe passend zum Tagesthema."
      },
      day2: {
        parentNote: "Heute wird gerannt und getobt – ein actionreicher Gegenpol zum ruhigen Tag von gestern. Genau dieser Wechsel macht Bewegung so richtig spannend.",
        theoryTitle: "Das Wetter-Wettrennen",
        theoryHtml: `
          <p>Markiert eine Start- und eine Ziellinie (z. B. mit Klebeband oder zwei Kissen). Jede Runde
          wird ein anderes Wetterphänomen nachgeahmt:</p>
          <ol>
            <li><strong>Runde 1 — Regentropfen-Lauf:</strong> Mit kleinen schnellen Schritten zur Ziellinie tippeln.</li>
            <li><strong>Runde 2 — Windböen-Sprints:</strong> So schnell wie möglich zur Ziellinie rennen, als würde der Wind einen schieben.</li>
            <li><strong>Runde 3 — Schneeflocken-Schweben:</strong> Ganz langsam und leicht schwebend zur Ziellinie gehen, mit wedelnden Armen.</li>
            <li><strong>Runde 4 — Freie Wahl:</strong> Dein Kind darf sich sein Lieblingswetter aus den
            ersten drei Runden aussuchen und noch einmal rennen.</li>
          </ol>
          <p style="font-size:13.5px;color:#6b7280;">Bei mehreren Mitspielern: wer zuerst ankommt,
          gewinnt die Runde. Allein spielbar: gegen die eigene Zeit rennen.</p>
        `,
        preview: "Morgen gibt es wieder eine neue Bewegungsidee."
      },
      day3: {
        parentNote: "Ein ruhigerer Tag nach zwei energiegeladenen Runden: Wetter-Yoga sorgt für Entspannung. Auch Ruhe darf mal geübt werden.",
        theoryTitle: "Wetter-Yoga",
        theoryHtml: `
          <p>Haltet jede Position ruhig für ein paar Atemzüge:</p>
          <ol>
            <li><strong>Wolken-Pose:</strong> Auf dem Rücken liegen, Arme und Beine locker ausgebreitet, ganz weich und ruhig wie eine Wolke am Himmel.</li>
            <li><strong>Baum-im-Wind-Pose:</strong> Auf einem Bein stehen, Arme wie Äste nach oben strecken und sich sanft von einer Seite zur anderen wiegen.</li>
            <li><strong>Sonnen-Pose:</strong> Im Stehen die Arme weit über den Kopf ausstrecken wie Sonnenstrahlen, dabei tief ein- und ausatmen.</li>
            <li><strong>Schneeflocken-Pose:</strong> In die Hocke gehen, sich klein und rund zusammenrollen wie eine Schneeflocke, die auf dem Boden landet.</li>
          </ol>
          <p style="font-size:13.5px;color:#6b7280;">Am besten mit ruhiger Musik oder ganz still —
          ein schöner Ausgleich nach den schnellen Bewegungsspielen der letzten Tage.</p>
        `,
        preview: "Morgen wird es wieder actionreicher."
      },
      day4: {
        parentNote: "Ein Reaktionsspiel mit Wetter-Dreh – heute darf viel gelacht werden. Gemeinsames Lachen gehört einfach zu einer schönen Ferienwoche dazu.",
        theoryTitle: "Blitz-Freeze",
        theoryHtml: `
          <p>Ein lustiges Reaktionsspiel für drinnen oder draußen:</p>
          <ol>
            <li>Eine Person ruft abwechselnd Wetter-Kommandos, während die anderen frei durch den Raum laufen.</li>
            <li>Bei "Regen!" laufen alle schnell auf der Stelle. Bei "Wind!" drehen sich alle mit ausgestreckten Armen. Bei "Sonne!" strecken sich alle groß nach oben.</li>
            <li>Ruft die Person plötzlich <strong>"Blitz!"</strong>, müssen alle sofort einfrieren wie eine Statue — wer sich noch bewegt, scheidet für diese Runde aus.</li>
            <li>Wer als Letztes noch im Spiel ist, darf beim nächsten Mal die Kommandos rufen.</li>
          </ol>
        `,
        preview: "Morgen ist Endboss-Freitag — mit einer besonders lustigen Bewegungsaufgabe zum Abschluss der Woche!"
      },
      day5: {
        parentNote: "Freitag heißt: die große Wetter-Olympiade mit allen Lieblingsspielen der Woche. Ein motivierender Abschluss für einen richtig fitten Kadetten.",
        theoryTitle: "Die Wetter-Olympiade",
        theoryHtml: `
          <p>Baut einen kleinen Rundkurs mit allen Stationen der Woche auf und lasst die Kinder ihn
          nacheinander durchlaufen:</p>
          <ol>
            <li><strong>Station 1 — Regentropfen-Hüpfen:</strong> Von Kissen zu Kissen hüpfen.</li>
            <li><strong>Station 2 — Windböen-Sprint:</strong> Ein kurzes Stück schnell rennen.</li>
            <li><strong>Station 3 — Balance-Regenbogen:</strong> Auf einer Linie balancieren.</li>
            <li><strong>Station 4 — Sonnen-Pose:</strong> Einmal die Sonnen-Pose halten.</li>
            <li><strong>Station 5 — Ziel-Donnern:</strong> Am Ende einmal laut wie Donner "Bumm!" rufen.</li>
          </ol>
          <p style="font-size:13.5px;color:#6b7280;">Am Ende gibt es für alle einen großen Applaus —
          das war die Wetterstation-Insel-Olympiade!</p>
        `,
        preview: "Auf der nächsten Insel wartet ein neues Bewegungsabenteuer!"
      }
    }
  }
};
