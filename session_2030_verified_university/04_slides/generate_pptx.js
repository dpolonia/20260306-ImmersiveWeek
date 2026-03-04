const PptxGenJS = require("pptxgenjs");

// ─── GLOBAL DEFAULTS (from academic-pptx-skill) ─────────────────────
const COLORS = {
  bg:        "FFFFFF",
  primary:   "1F4E79",
  accent:    "2E75B6",
  body:      "2D2D2D",
  muted:     "777777",
  rule:      "CCCCCC",
  highlight: "FFF2CC",
  white:     "FFFFFF",
  red:       "C0392B",
  green:     "27AE60",
};

const FONTS = {
  face: "Arial",
  title: 26,
  sectionHeader: 22,
  body: 20,
  label: 16,
  cite: 13,
  small: 12,
};

const MARGIN = 0.5;

const pres = new PptxGenJS();
pres.defineLayout({ name: "LAYOUT_16x9", width: 10, height: 5.625 });
pres.layout = "LAYOUT_16x9";
pres.author = "EDUA Session 2026";
pres.subject = "Abundant Intelligence, Scarce Legitimacy";

// ─── HELPER FUNCTIONS ────────────────────────────────────────────────

function addTitleSlide(title, subtitle, author, context) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.primary };
  // Title
  slide.addText(title, {
    x: MARGIN, y: 1.0, w: 9.0, h: 1.6,
    fontSize: 30, fontFace: FONTS.face, color: COLORS.white,
    bold: true, align: "left", valign: "top", lineSpacingMultiple: 1.1,
  });
  // Accent rule
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 2.7, w: 2.0, h: 0.04, fill: { color: COLORS.accent },
  });
  // Subtitle
  slide.addText(subtitle, {
    x: MARGIN, y: 2.9, w: 9.0, h: 0.7,
    fontSize: 18, fontFace: FONTS.face, color: COLORS.white,
    italic: true, align: "left",
  });
  // Author + context
  slide.addText(author, {
    x: MARGIN, y: 4.2, w: 9.0, h: 0.4,
    fontSize: 14, fontFace: FONTS.face, color: COLORS.accent,
    align: "left",
  });
  slide.addText(context, {
    x: MARGIN, y: 4.6, w: 9.0, h: 0.4,
    fontSize: 12, fontFace: FONTS.face, color: COLORS.muted,
    align: "left",
  });
  return slide;
}

function addSectionDivider(number, title) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.primary };
  slide.addText(`PART ${number}`, {
    x: MARGIN, y: 1.5, w: 9.0, h: 0.5,
    fontSize: 14, fontFace: FONTS.face, color: COLORS.accent,
    bold: true, align: "left", letterSpacing: 4,
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 2.1, w: 1.5, h: 0.04, fill: { color: COLORS.accent },
  });
  slide.addText(title, {
    x: MARGIN, y: 2.3, w: 9.0, h: 1.5,
    fontSize: 32, fontFace: FONTS.face, color: COLORS.white,
    bold: true, align: "left", lineSpacingMultiple: 1.15,
  });
  return slide;
}

function addContentSlide(actionTitle, bullets, citation, speakerNotes) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  // Action title
  slide.addText(actionTitle, {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.9,
    fontSize: FONTS.title, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top", lineSpacingMultiple: 1.05,
  });
  // Thin rule
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.25, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });
  // Body bullets
  const bulletTexts = bullets.map(b => {
    if (typeof b === "object") {
      return { text: b.text, options: { fontSize: b.fontSize || FONTS.body, fontFace: FONTS.face, color: b.color || COLORS.body, bold: b.bold || false, bullet: b.bullet !== false, indentLevel: b.indent || 0, lineSpacingMultiple: 1.4 } };
    }
    return { text: b, options: { fontSize: FONTS.body, fontFace: FONTS.face, color: COLORS.body, bullet: true, lineSpacingMultiple: 1.4 } };
  });
  slide.addText(bulletTexts, {
    x: MARGIN, y: 1.4, w: 9.0, h: 3.4,
    valign: "top",
  });
  // Citation
  if (citation) {
    slide.addText(citation, {
      x: MARGIN, y: 5.1, w: 9.0, h: 0.35,
      fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted,
      align: "left", italic: true,
    });
  }
  if (speakerNotes) slide.addNotes(speakerNotes);
  return slide;
}

function addDiscussionSlide(question, subtext, instructions) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  // Discussion label
  slide.addText("DISCUSSION", {
    x: MARGIN, y: 0.3, w: 3.0, h: 0.4,
    fontSize: 14, fontFace: FONTS.face, color: COLORS.accent,
    bold: true, letterSpacing: 3,
  });
  // Question
  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.8, y: 1.0, w: 8.4, h: 2.0,
    fill: { color: "F0F4F8" }, rectRadius: 0.1,
    line: { color: COLORS.accent, width: 1.5 },
  });
  slide.addText(question, {
    x: 1.0, y: 1.1, w: 8.0, h: 1.8,
    fontSize: 24, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "center", valign: "middle", lineSpacingMultiple: 1.15,
  });
  // Subtext
  if (subtext) {
    slide.addText(subtext, {
      x: MARGIN, y: 3.3, w: 9.0, h: 0.5,
      fontSize: 18, fontFace: FONTS.face, color: COLORS.body,
      align: "center", italic: true,
    });
  }
  // Instructions
  if (instructions) {
    slide.addText(instructions, {
      x: MARGIN, y: 4.0, w: 9.0, h: 1.0,
      fontSize: FONTS.label, fontFace: FONTS.face, color: COLORS.muted,
      align: "center",
    });
  }
  return slide;
}

function addTwoColumnSlide(actionTitle, leftTitle, leftBullets, rightTitle, rightBullets, citation) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  // Action title
  slide.addText(actionTitle, {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.9,
    fontSize: FONTS.title, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top", lineSpacingMultiple: 1.05,
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.25, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });
  // Left column header
  slide.addText(leftTitle, {
    x: MARGIN, y: 1.4, w: 4.2, h: 0.4,
    fontSize: FONTS.sectionHeader, fontFace: FONTS.face, color: COLORS.accent,
    bold: true, align: "left",
  });
  // Left bullets
  const lBullets = leftBullets.map(b => ({
    text: b, options: { fontSize: 17, fontFace: FONTS.face, color: COLORS.body, bullet: true, lineSpacingMultiple: 1.35 }
  }));
  slide.addText(lBullets, {
    x: MARGIN, y: 1.85, w: 4.2, h: 3.0, valign: "top",
  });
  // Right column header
  slide.addText(rightTitle, {
    x: 5.2, y: 1.4, w: 4.3, h: 0.4,
    fontSize: FONTS.sectionHeader, fontFace: FONTS.face, color: COLORS.accent,
    bold: true, align: "left",
  });
  // Right bullets
  const rBullets = rightBullets.map(b => ({
    text: b, options: { fontSize: 17, fontFace: FONTS.face, color: COLORS.body, bullet: true, lineSpacingMultiple: 1.35 }
  }));
  slide.addText(rBullets, {
    x: 5.2, y: 1.85, w: 4.3, h: 3.0, valign: "top",
  });
  if (citation) {
    slide.addText(citation, {
      x: MARGIN, y: 5.1, w: 9.0, h: 0.35,
      fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted,
      align: "left", italic: true,
    });
  }
  return slide;
}

function addTableSlide(actionTitle, tableData, citation, speakerNotes) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  // Action title
  slide.addText(actionTitle, {
    x: MARGIN, y: 0.2, w: 9.0, h: 0.7,
    fontSize: 24, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top",
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 0.92, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });
  // Table
  const rows = tableData.map((row, idx) => {
    return row.map(cell => ({
      text: cell,
      options: {
        fontSize: idx === 0 ? 13 : 12,
        fontFace: FONTS.face,
        color: idx === 0 ? COLORS.white : COLORS.body,
        bold: idx === 0,
        fill: idx === 0 ? { color: COLORS.primary } : (idx % 2 === 0 ? { color: "F5F5F5" } : { color: COLORS.bg }),
        align: "left",
        valign: "middle",
        margin: [3, 5, 3, 5],
      },
    }));
  });
  slide.addTable(rows, {
    x: MARGIN, y: 1.05, w: 9.0,
    colW: tableData[0].map((_, i) => i === 0 ? 1.4 : (9.0 - 1.4) / (tableData[0].length - 1)),
    border: { type: "solid", pt: 0.5, color: COLORS.rule },
    autoPage: false,
    rowH: tableData.length > 6 ? 0.5 : 0.6,
  });
  if (citation) {
    slide.addText(citation, {
      x: MARGIN, y: 5.1, w: 9.0, h: 0.35,
      fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted,
      align: "left", italic: true,
    });
  }
  if (speakerNotes) slide.addNotes(speakerNotes);
  return slide;
}

function addConclusionSlide(takeaways, contactInfo, qrNote) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.primary };
  slide.addText("CONCLUSIONS", {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.5,
    fontSize: 14, fontFace: FONTS.face, color: COLORS.accent,
    bold: true, letterSpacing: 4,
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 0.85, w: 1.5, h: 0.04, fill: { color: COLORS.accent },
  });
  const items = takeaways.map((t, i) => ({
    text: `${i + 1}. ${t}`,
    options: {
      fontSize: 19, fontFace: FONTS.face, color: COLORS.white,
      lineSpacingMultiple: 1.6, bullet: false,
    },
  }));
  slide.addText(items, {
    x: MARGIN, y: 1.0, w: 7.5, h: 3.5, valign: "top",
  });
  // Contact + QR area
  slide.addText(contactInfo, {
    x: MARGIN, y: 4.6, w: 5.0, h: 0.5,
    fontSize: 13, fontFace: FONTS.face, color: COLORS.accent, align: "left",
  });
  slide.addText(qrNote, {
    x: 7.5, y: 4.2, w: 2.0, h: 1.0,
    fontSize: 11, fontFace: FONTS.face, color: COLORS.muted, align: "center",
  });
  // QR placeholder box
  slide.addShape(pres.ShapeType.rect, {
    x: 7.8, y: 1.0, w: 1.5, h: 1.5,
    line: { color: COLORS.accent, width: 1 }, fill: { color: "1A3A5C" },
  });
  slide.addText("[QR Code\nto Paper]", {
    x: 7.8, y: 1.0, w: 1.5, h: 1.5,
    fontSize: 11, fontFace: FONTS.face, color: COLORS.accent, align: "center", valign: "middle",
  });
  return slide;
}

function addReferencesSlide(refs) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("References", {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.5,
    fontSize: FONTS.sectionHeader, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left",
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 0.82, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });
  const refItems = refs.map(r => ({
    text: r,
    options: { fontSize: 11, fontFace: FONTS.face, color: COLORS.body, bullet: false, lineSpacingMultiple: 1.5, paraSpaceAfter: 4 },
  }));
  slide.addText(refItems, {
    x: MARGIN, y: 0.95, w: 9.0, h: 4.4, valign: "top",
  });
  return slide;
}

function addAppendixSlide(appendixNum, actionTitle, bullets, citation) {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText(`APPENDIX ${appendixNum}`, {
    x: MARGIN, y: 0.15, w: 3.0, h: 0.3,
    fontSize: 11, fontFace: FONTS.face, color: COLORS.muted,
    bold: true, letterSpacing: 2,
  });
  slide.addText(actionTitle, {
    x: MARGIN, y: 0.45, w: 9.0, h: 0.8,
    fontSize: 22, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top",
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.25, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });
  const bulletTexts = bullets.map(b => ({
    text: b,
    options: { fontSize: 17, fontFace: FONTS.face, color: COLORS.body, bullet: true, lineSpacingMultiple: 1.35 },
  }));
  slide.addText(bulletTexts, {
    x: MARGIN, y: 1.4, w: 9.0, h: 3.5, valign: "top",
  });
  if (citation) {
    slide.addText(citation, {
      x: MARGIN, y: 5.1, w: 9.0, h: 0.35,
      fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted,
      align: "left", italic: true,
    });
  }
  return slide;
}

// ─── BUILD THE DECK ──────────────────────────────────────────────────

// === SLIDE 1: TITLE ===
addTitleSlide(
  "Abundant Intelligence, Scarce Legitimacy:\nThe Research University in 2030",
  "...and why your thesis committee may become a compliance function",
  "[Presenter Name] | University of Aveiro",
  "2nd Doctoral Immersive Week | EDUA | March 6, 2026"
);

// === SLIDE 2: RULES ===
addContentSlide(
  "This is a stress-test, not a prediction \u2014 and the rules are simple",
  [
    { text: "Rule 1: Scenario, not prophecy.", bold: true, fontSize: FONTS.body },
    { text: "We model what happens IF \u2014 not what WILL happen. Stress-tests reveal vulnerabilities, not certainties.", bullet: true, indent: 1, fontSize: 18 },
    { text: "Rule 2: Critique institutions, not people.", bold: true, fontSize: FONTS.body },
    { text: "The university is a 900-year-old system. We can examine its structure without attacking anyone in this room.", bullet: true, indent: 1, fontSize: 18 },
    { text: "Rule 3: Disagree with evidence, not volume.", bold: true, fontSize: FONTS.body },
    { text: "If you think this analysis is wrong, tell me WHY with an argument.", bullet: true, indent: 1, fontSize: 18 },
  ],
  null,
  "Frame the session. Establish psychological safety. These rules are your safety net for the whole session."
);

// === SLIDE 3: INTELLIGENCE PREMIUM ===
addContentSlide(
  "The intelligence premium that funded universities for 900 years is being repriced in real time",
  [
    "Universities exist because human intelligence was scarce, costly to develop, and hard to certify",
    "The entire model \u2014 lectures, exams, degrees, journals, peer review \u2014 is built on scarcity",
    "AI is collapsing the cost of producing knowledge outputs toward zero",
    "The question is no longer IF AI affects the university \u2014 but which functions retain value",
  ],
  "Framing: historical arc from medieval university to 2030 repricing",
  "This is the hook. Connect 900 years of university history to the participants' career timeline."
);

// === SLIDE 4: POLL ===
addDiscussionSlide(
  "Quick poll: which of these keeps you up at night?",
  "(a) My research becomes automatable | (b) My degree loses market value\n(c) My institution can't adapt | (d) None \u2014 AI is just a tool",
  "Show of hands. No wrong answers. We'll revisit at the end."
);

// === SLIDE 5: SECTION DIVIDER - THE SHOCK ===
addSectionDivider("I", "The Shock:\nWhen Intelligence Becomes Infrastructure");

// === SLIDE 6: REFLEXIVE LOOP ===
(function() {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("AI-driven displacement follows a reflexive loop with no natural brake", {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.9,
    fontSize: FONTS.title, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top", lineSpacingMultiple: 1.05,
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.25, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });

  // Draw the loop as connected boxes with arrows
  const loopNodes = [
    { label: "AI capability\nimproves", x: 2.0, y: 1.8 },
    { label: "Firms cut payroll,\ninvest in AI", x: 5.5, y: 1.8 },
    { label: "Spending softens\n(less income)", x: 7.5, y: 3.2 },
    { label: "Margin pressure\nincreases", x: 5.5, y: 4.0 },
    { label: "More AI\ninvestment", x: 2.0, y: 4.0 },
  ];
  loopNodes.forEach(n => {
    slide.addShape(pres.ShapeType.roundRect, {
      x: n.x, y: n.y, w: 2.2, h: 0.85,
      fill: { color: "F0F4F8" }, line: { color: COLORS.accent, width: 1 }, rectRadius: 0.08,
    });
    slide.addText(n.label, {
      x: n.x, y: n.y, w: 2.2, h: 0.85,
      fontSize: 13, fontFace: FONTS.face, color: COLORS.body,
      align: "center", valign: "middle", lineSpacingMultiple: 1.1,
    });
  });

  // "No natural brake" callout
  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.3, y: 2.8, w: 1.8, h: 0.7,
    fill: { color: COLORS.highlight }, line: { color: COLORS.red, width: 1.5 }, rectRadius: 0.08,
  });
  slide.addText('"No natural\nbrake"', {
    x: 0.3, y: 2.8, w: 1.8, h: 0.7,
    fontSize: 14, fontFace: FONTS.face, color: COLORS.red,
    bold: true, align: "center", valign: "middle",
  });

  // Arrow indicators (simple text arrows between nodes)
  slide.addText("\u2192", { x: 4.1, y: 1.95, w: 0.5, h: 0.5, fontSize: 28, color: COLORS.accent, align: "center" });
  slide.addText("\u2193", { x: 8.3, y: 2.6, w: 0.5, h: 0.5, fontSize: 28, color: COLORS.accent, align: "center" });
  slide.addText("\u2190", { x: 4.3, y: 4.1, w: 0.5, h: 0.5, fontSize: 28, color: COLORS.accent, align: "center" });
  slide.addText("\u2191", { x: 1.3, y: 2.6, w: 0.5, h: 0.5, fontSize: 28, color: COLORS.accent, align: "center" });

  slide.addText("Source: Citrini Research (2026). \"The 2028 Global Intelligence Crisis.\"", {
    x: MARGIN, y: 5.15, w: 9.0, h: 0.3,
    fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted, italic: true,
  });
})();

// === SLIDE 7: GHOST GDP ===
(function() {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("Ghost GDP measures production that no longer circulates as income", {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.9,
    fontSize: FONTS.title, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top", lineSpacingMultiple: 1.05,
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.25, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });

  // Bar chart - Labor share of GDP
  const chartData = [{
    name: "Labor Share of GDP",
    labels: ["1974", "2000", "2010", "2024", "2028*"],
    values: [64, 60, 57, 56, 46],
  }];
  slide.addChart(pres.charts.BAR, chartData, {
    x: 0.5, y: 1.5, w: 5.0, h: 3.5,
    showTitle: false,
    showValue: true,
    valueFontSize: 12,
    valueFontFace: FONTS.face,
    catAxisLabelFontSize: 12,
    catAxisLabelFontFace: FONTS.face,
    valAxisHidden: true,
    catGridLine: { style: "none" },
    valGridLine: { style: "none" },
    chartColors: [COLORS.accent, COLORS.accent, COLORS.accent, COLORS.accent, COLORS.red],
  });

  // Interpretation bullets (right side)
  slide.addText([
    { text: "So what:", options: { fontSize: 18, bold: true, color: COLORS.primary } },
    { text: "\n\nLabor share drops from 56% to 46% in scenario \u2014 sharpest decline on record", options: { fontSize: 16, color: COLORS.body } },
    { text: "\n\nOutput grows; income doesn't follow", options: { fontSize: 16, color: COLORS.body } },
    { text: "\n\n\u2192 University analogue: Ghost Learning", options: { fontSize: 16, bold: true, color: COLORS.red } },
    { text: "\nOutputs (degrees, papers) that don't circulate as competence or trust", options: { fontSize: 14, color: COLORS.muted } },
  ], {
    x: 5.7, y: 1.5, w: 3.8, h: 3.5, valign: "top",
  });

  slide.addText("*Scenario projection. Source: Citrini Research (2026).", {
    x: MARGIN, y: 5.15, w: 9.0, h: 0.3,
    fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted, italic: true,
  });
})();

// === SLIDE 8: FRICTION TABLE ===
addTableSlide(
  "When friction goes to zero, every intermediation business model breaks",
  [
    ["Sector", "Friction Exploited", "AI Disruption", "University Analogue"],
    ["Travel", "Comparing options is tedious", "Agents assemble itineraries instantly", "Literature search & synthesis"],
    ["Insurance", "Re-shopping annually is annoying", "Agents re-shop automatically", "Methodology selection"],
    ["Real estate", "Information asymmetry", "Agents access all listings/data", "Data analysis & statistics"],
    ["SaaS", "Building software is expensive", "Agentic tools replicate modules", "Paper writing & formatting"],
    ["Payments", "Transaction processing is complex", "Stablecoin bypass at near-zero cost", "Credential signaling"],
  ],
  "Adapted from Citrini Research (2026). University analogues: author analysis.",
  "Key question: what remains valuable when the friction that justified the university's intermediation approaches zero?"
);

// === SLIDE 9: DISCUSSION - FRICTION ===
addDiscussionSlide(
  "What is the university's core 'friction' \u2014 and does AI eliminate it?",
  "In YOUR discipline, what is hard to do without the university? Does AI change that?",
  "Turn to the person next to you. 3 minutes in pairs, then we share."
);

// === SLIDE 10: SECTION DIVIDER - CONSTRAINT ===
addSectionDivider("II", "The Constraint:\nA Country That Cannot Afford to Wait");

// === SLIDE 11: NEARSHORING ===
(function() {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("Portugal's nearshoring advantage disappears when agent cost collapses to electricity", {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.9,
    fontSize: 24, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top", lineSpacingMultiple: 1.05,
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.2, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });

  // The CFO question callout
  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.5, y: 1.5, w: 5.0, h: 1.2,
    fill: { color: COLORS.highlight }, rectRadius: 0.1, line: { color: COLORS.accent, width: 1 },
  });
  slide.addText('"Why pay \u20AC35,000/year per person in Portugal\nwhen an agent does it for \u20AC200/month?"', {
    x: 0.6, y: 1.55, w: 4.8, h: 1.1,
    fontSize: 17, fontFace: FONTS.face, color: COLORS.body,
    bold: true, align: "center", valign: "middle", italic: true,
  });

  // Spiral diagram (simplified)
  const spiralSteps = [
    "AI improves \u2192 agent costs fall",
    "\u2192 PT wage arbitrage disappears",
    "\u2192 Multinationals consolidate",
    "\u2192 Qualified unemployment rises",
    "\u2192 Qualified foreigners emigrate",
    "\u2192 Fiscal base shrinks",
    "\u2192 Investment attraction reduces",
  ];
  spiralSteps.forEach((step, i) => {
    slide.addText(step, {
      x: 0.5 + (i * 0.12), y: 3.0 + (i * 0.28), w: 5.0, h: 0.28,
      fontSize: 13, fontFace: FONTS.face, color: i < 3 ? COLORS.red : COLORS.body,
      bold: i < 3, align: "left",
    });
  });

  // Key stat
  slide.addText([
    { text: "80,000+", options: { fontSize: 36, bold: true, color: COLORS.primary } },
    { text: "\njobs in PT nearshoring", options: { fontSize: 14, color: COLORS.muted } },
  ], {
    x: 6.5, y: 1.5, w: 3.0, h: 1.2, align: "center", valign: "middle",
  });

  slide.addText([
    { text: "15,000\u201320,000", options: { fontSize: 28, bold: true, color: COLORS.red } },
    { text: "\nforeign workers estimated\nto leave PT (2027\u20132029)", options: { fontSize: 13, color: COLORS.muted } },
  ], {
    x: 6.5, y: 3.0, w: 3.0, h: 1.2, align: "center", valign: "middle",
  });

  slide.addText("Source: Memorando Macro (2026). \"Portugal 2029 \u2014 A Crise da Intelig\u00EAncia Abundante.\"", {
    x: MARGIN, y: 5.15, w: 9.0, h: 0.3,
    fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted, italic: true,
  });
})();

// === SLIDE 12: ADAPTIVE CAPACITY CAP ===
(function() {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("Portuguese universities cannot transform what they cannot hire or fund", {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.8,
    fontSize: FONTS.title, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top",
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.1, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });

  // Constraint stack (layered bars)
  const constraints = [
    { label: "State funding insufficient for personnel", color: "D4E6F1", w: 9.0 },
    { label: "Wage progressions authorized without budget", color: "AED6F1", w: 8.0 },
    { label: "Court-ordered researcher integration (permanent cost)", color: "85C1E9", w: 7.0 },
    { label: "90-day hiring deadline \u2192 risk of mass annulment", color: "5DADE2", w: 6.0 },
    { label: "VAT reimbursement delays (PRR housing)", color: "3498DB", w: 5.0 },
    { label: "FCT admin transfer without management fee", color: COLORS.accent, w: 4.0 },
  ];
  constraints.forEach((c, i) => {
    const yPos = 1.3 + (i * 0.6);
    slide.addShape(pres.ShapeType.roundRect, {
      x: MARGIN, y: yPos, w: c.w, h: 0.48,
      fill: { color: c.color }, rectRadius: 0.05,
    });
    slide.addText(c.label, {
      x: MARGIN + 0.15, y: yPos, w: c.w - 0.3, h: 0.48,
      fontSize: 13, fontFace: FONTS.face, color: COLORS.primary,
      align: "left", valign: "middle", bold: true,
    });
  });

  // "Adaptive capacity cap" annotation
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 4.85, w: 9.0, h: 0.04, fill: { color: COLORS.red },
  });
  slide.addText("\u25B2 ADAPTIVE CAPACITY CAP: cannot transform above this line", {
    x: 4.0, y: 4.55, w: 5.5, h: 0.35,
    fontSize: 13, fontFace: FONTS.face, color: COLORS.red, bold: true, align: "right",
  });

  slide.addText("Source: CRUP (2026); Jornal de Not\u00EDcias (2026, Feb 24).", {
    x: MARGIN, y: 5.15, w: 9.0, h: 0.3,
    fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.muted, italic: true,
  });
})();

// === SLIDE 13: RJIES GAP ===
addTwoColumnSlide(
  "The RJIES revision debates naming conventions while the economic logic underneath collapses",
  "What the reform discusses\n(243 pages combined)",
  [
    'Should polytechnics be called "polytechnic universities"?',
    "How should rectors be elected?",
    'Should Art. 15 remove the word "livremente"?',
    "Governance architecture adjustments",
    "Institutional consolidation criteria",
  ],
  "What is actually changing\n(not mentioned once)",
  [
    "AI-driven assessment integrity collapse",
    "Credential value repricing (skills-first hiring)",
    "Research output inflation & verification crisis",
    "Employability pipeline disruption",
    "EU AI Act compliance burden (2026\u20132027)",
    "Fiscal model under automation",
    "Ghost Learning risk",
  ],
  "Sources: Proposta de Lei 218/XXV/2025; CRUP (2025). Analysis: author."
);

// === SLIDE 14: SECTION DIVIDER - SYSTEM ===
addSectionDivider("III", "The System:\nFour Functions Under Simultaneous Stress");

// === SLIDE 15: SYSTEM MAP ===
(function() {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("The research university is a coupled system where teaching, research, administration, and finance form reinforcing loops", {
    x: MARGIN, y: 0.15, w: 9.0, h: 0.75,
    fontSize: 22, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top", lineSpacingMultiple: 1.0,
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 0.92, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });

  // Network map - simplified with key nodes
  const nodes = [
    { label: "TEACHING", x: 1.0, y: 1.5, color: COLORS.accent },
    { label: "RESEARCH", x: 6.5, y: 1.5, color: COLORS.accent },
    { label: "ADMIN", x: 1.0, y: 3.8, color: COLORS.accent },
    { label: "FINANCE", x: 6.5, y: 3.8, color: COLORS.accent },
    { label: "CREDENTIAL\nTRUST", x: 3.6, y: 2.5, color: COLORS.red },
    { label: "Assessment\nIntegrity", x: 2.0, y: 2.5, color: "5DADE2" },
    { label: "Research\nIntegrity", x: 5.5, y: 2.5, color: "5DADE2" },
    { label: "Employer\nTrust", x: 4.8, y: 3.8, color: "5DADE2" },
    { label: "Public\nLegitimacy", x: 3.6, y: 4.5, color: "5DADE2" },
    { label: "AI Capability\nFrontier", x: 8.2, y: 1.2, color: COLORS.muted },
    { label: "Skills-First\nHiring", x: 8.2, y: 2.8, color: COLORS.muted },
    { label: "Fiscal\nSlack", x: 8.2, y: 4.2, color: COLORS.muted },
  ];
  nodes.forEach(n => {
    const isCenter = n.label.includes("CREDENTIAL");
    const w = isCenter ? 1.8 : 1.5;
    const h = isCenter ? 0.9 : 0.7;
    slide.addShape(pres.ShapeType.roundRect, {
      x: n.x, y: n.y, w: w, h: h,
      fill: { color: isCenter ? "FDEBD0" : "F0F4F8" },
      line: { color: n.color, width: isCenter ? 2.5 : 1 },
      rectRadius: 0.08,
    });
    slide.addText(n.label, {
      x: n.x, y: n.y, w: w, h: h,
      fontSize: isCenter ? 12 : 10, fontFace: FONTS.face,
      color: isCenter ? COLORS.red : COLORS.body,
      bold: isCenter, align: "center", valign: "middle", lineSpacingMultiple: 1.0,
    });
  });

  // Annotation
  slide.addText("Betweenness centrality: CREDENTIAL TRUST = 0.38 (highest)", {
    x: MARGIN, y: 5.15, w: 9.0, h: 0.3,
    fontSize: FONTS.cite, fontFace: FONTS.face, color: COLORS.red, bold: true,
  });
})();

// === SLIDE 16: CREDENTIAL TRUST AS BRIDGE ===
addContentSlide(
  "Credential trust is the hidden bridge node: when it fails, every other function loses legitimacy",
  [
    { text: "Ghost Learning = outputs that look like learning but don't circulate as competence or trust", bold: true, fontSize: FONTS.body },
    "Assessment integrity feeds credential trust \u2014 if assessments are gameable, credentials become fictions",
    "Degradation is invisible internally (completion rates stable, publications up, QA reports filed)",
    "Degradation is visible externally (employers, taxpayers, students question the degree)",
    { text: "\u2192 The university audits itself with metrics that no longer measure what they claim to measure", bold: true, color: COLORS.red, fontSize: 18 },
  ],
  "Concept: adapted from Citrini Research (2026) \"Ghost GDP\"; applied to higher education by author.",
  "This is the intellectual centerpiece. Let 'Ghost Learning' land."
);

// === SLIDE 17: INTERACTIVE MAP ===
addDiscussionSlide(
  "Re-weight the map: which edges break first in YOUR discipline?",
  "In groups of 3\u20134: identify the two most vulnerable connections\nin your field under AI pressure. Be specific.",
  "5 minutes in groups \u2192 3 minutes plenary sharing. What breaks first?"
);

// === SLIDE 18: SECTION DIVIDER - SCENARIOS ===
addSectionDivider("IV", "Three Futures:\nDenial, Adaptation, Redesign");

// === SLIDE 19: SCENARIO 1 ===
addTableSlide(
  "Scenario 1 (Do Nothing): Ghost Learning spreads; degrees become expensive certificates of attendance",
  [
    ["Dimension", "1st Order", "2nd Order", "3rd Order"],
    ["Teaching", "AI-generated assessments go undetected", "Credential value erodes silently", "Enrollment declines; degree ROI questioned"],
    ["Research", "Publication volume inflates 3\u20135\u00D7", "Peer review overloads; ghost journals proliferate", "Research credibility crisis"],
    ["Admin", "QA reports generated by AI (ironic)", "Metrics decouple from quality", "Administrative legitimacy questioned"],
    ["Finance", "Budget erosion continues (CRUP baseline)", "Employability pipeline weakens", "Fiscal crisis; institutional closures"],
  ],
  "Scenario analysis: author. Portuguese constraints from CRUP (2026).",
  "Walk through each row. Emphasize the irony of AI-generated compliance reports."
);

// === SLIDE 20: SCENARIO 2 ===
addTableSlide(
  "Scenario 2 (Conservative): Bolt-on AI policies preserve structure but create a two-speed university",
  [
    ["Dimension", "1st Order", "2nd Order", "3rd Order"],
    ["Teaching", "AI detection tools deployed", "Two-speed system (policed vs. not)", "Institutional stratification deepens"],
    ["Research", "Ethics committees review AI use", "Review bottleneck; delays", "Credible institutions diverge from paper mills"],
    ["Admin", "New AI policies added to burden", "Administrative overload; burnout", "Complexity exceeds capacity"],
    ["Finance", "Incremental costs, no structural change", "Cost inflation without revenue growth", "Slow decline; forced consolidation"],
  ],
  "Scenario analysis: author. Most likely scenario for resource-constrained institutions.",
  "This is the most likely scenario. Emphasize: it produces the most inequality."
);

// === SLIDE 21: SCENARIO 3 ===
addTableSlide(
  "Scenario 3 (Proactive): The Verified University replaces the Credential University",
  [
    ["Dimension", "1st Order", "2nd Order", "3rd Order"],
    ["Teaching", "Assessment redesigned: verify process, not product", "New credential types (verified micro-credentials)", "Teaching = verification + socialization"],
    ["Research", "Open-process mandated; provenance tracked", "AI-augmented review with human verification", "Integrity as competitive advantage"],
    ["Admin", "Compliance as core academic governance", "Governance capacity = strategic investment", "Admin becomes core competence"],
    ["Finance", "Fiscal model redesigned: trust-based revenue", "Revenue from verification services", "Sustainable model; trust production"],
  ],
  "Design framework: author. \u201CThe Verified University\u201D proposition.",
  "This is aspirational but concrete. Five design principles follow."
);

// === SLIDE 22: DEBATE ===
addDiscussionSlide(
  "Which scenario is your institution actually on track for?",
  "Be honest. Not the strategic plan \u2014 the reality.",
  "Show of hands: Scenario 1? Scenario 2? Scenario 3?\nThen: open debate \u2014 10 minutes."
);

// === SLIDE 23: VERIFIED UNIVERSITY DESIGN ===
addContentSlide(
  "The Verified University treats integrity, verification, and governance as core academic functions \u2014 not overhead",
  [
    { text: "1. Verification-first assessment", bold: true, fontSize: FONTS.body },
    { text: "Evaluate ability to verify, govern, and add judgment to AI outputs", indent: 1, fontSize: 17 },
    { text: "2. Open-process research", bold: true, fontSize: FONTS.body },
    { text: "Quality assessed on transparency and provenance, not count", indent: 1, fontSize: 17 },
    { text: "3. Compliance-as-scholarship", bold: true, fontSize: FONTS.body },
    { text: "AI governance is an academic discipline, not a committee", indent: 1, fontSize: 17 },
    { text: "4. Micro-credential portability", bold: true, fontSize: FONTS.body },
    { text: "Granular, verifiable, EU-compatible credentials", indent: 1, fontSize: 17 },
    { text: "5. Fiscal redesign", bold: true, fontSize: FONTS.body },
    { text: "Revenue from verification services, not just enrollment", indent: 1, fontSize: 17 },
  ],
  null,
  "Five principles. Each is a concrete design choice, not a platitude."
);

// === SLIDE 24: IMMERSIVE WEEK LENS ===
addTableSlide(
  "The Immersive Week skill-stack trains producers \u2014 but 2030 needs verifiers, governors, and integrators",
  [
    ["2026 Skill (this week)", "2030 Transformation"],
    ["NVivo for systematic lit review", "AI-augmented SLR + human verification of AI outputs"],
    ["Paper writing & ethics", "Process transparency; AI provenance documentation"],
    ["RDM + Data Management Plan", "Integrity infrastructure design and governance"],
    ["Python / R programming", "AI-tool orchestration + output verification"],
    ["Questionnaire / scale design", "Human-AI interaction design for data collection"],
    ["Valorization planning", "Trust-based value proposition design"],
    ["Impostor syndrome mgmt", "AI-competence boundary management; human judgment"],
  ],
  "Source: EDUA (2026), 2nd Doctoral Immersive Week Handbook. Transformation mapping: author.",
  "Connect directly to their experience this week. This makes it personal."
);

// === SLIDE 25: FIVE BETS ===
(function() {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("Five bets for 2026\u20132030: what to stop, start, and redesign", {
    x: MARGIN, y: 0.3, w: 9.0, h: 0.8,
    fontSize: FONTS.title, fontFace: FONTS.face, color: COLORS.primary,
    bold: true, align: "left", valign: "top",
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.1, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });

  // Three columns: Stop, Start, Redesign
  const cols = [
    { title: "STOP", color: COLORS.red, x: 0.3, items: [
      "Treating AI as a cheating problem",
      "Assessing products instead of processes",
      "Funding inputs (enrollment, pub count) not outcomes",
    ]},
    { title: "START", color: COLORS.green, x: 3.4, items: [
      "Verification-first assessment design",
      "AI governance as academic discipline",
      "Fiscal stress-testing every budget cycle",
    ]},
    { title: "REDESIGN", color: COLORS.accent, x: 6.5, items: [
      "The credential: degree \u2192 competency-level, verifiable",
      "The hiring competition: 90-day rule for digital age",
      "The budget: enrollment-based \u2192 trust-based",
    ]},
  ];

  cols.forEach(col => {
    slide.addText(col.title, {
      x: col.x, y: 1.3, w: 2.8, h: 0.5,
      fontSize: 18, fontFace: FONTS.face, color: col.color,
      bold: true, align: "center",
    });
    slide.addShape(pres.ShapeType.rect, {
      x: col.x, y: 1.8, w: 2.8, h: 0.03, fill: { color: col.color },
    });
    const bulletItems = col.items.map(item => ({
      text: item,
      options: { fontSize: 14, fontFace: FONTS.face, color: COLORS.body, bullet: true, lineSpacingMultiple: 1.4 },
    }));
    slide.addText(bulletItems, {
      x: col.x, y: 1.95, w: 2.8, h: 3.0, valign: "top",
    });
  });
})();

// === SLIDE 26: CONCLUSIONS ===
addConclusionSlide(
  [
    "Intelligence is now abundant; legitimacy is not. That asymmetry is the university\u2019s last defensible advantage.",
    "Credential trust is the bridge node. When it fails, teaching, research, administration, and finance fail together.",
    "The Portuguese constraint layer is not an excuse for inaction \u2014 it is the reason inaction is fatal.",
    "The Verified University starts with one question: can you prove the knowledge your institution produces is real?",
  ],
  "[Presenter] | University of Aveiro | [email]",
  "[QR to paper\n& sources]"
);

// === SLIDE 27: REFERENCES ===
addReferencesSlide([
  "Agrawal, A., Gans, J., & Goldfarb, A. (2024). Power and prediction: The disruptive economics of AI. Harvard Business Review Press.",
  "Citrini Research. (2026, Feb 22). The 2028 Global Intelligence Crisis. https://www.citriniresearch.com/p/2028gic",
  "CRUP. (2025, Jul 31). Parecer referente \u00E0 Proposta de Revis\u00E3o do RJIES.",
  "CRUP. (2026, Feb). Memorando ao Minist\u00E9rio da Educa\u00E7\u00E3o [Emergency package]. Via JN.",
  "EDUA. (2026). 2nd Doctoral Immersive Week Handbook (v.1). University of Aveiro.",
  "Gibbons, M. et al. (1994). The new production of knowledge. SAGE.",
  "Jornal de Not\u00EDcias. (2026, Feb 24). Universidades pedem \u201Cpacote de emerg\u00EAncia.\u201D",
  "Meadows, D. H. (2008). Thinking in systems: A primer. Chelsea Green.",
  "Memorando Macro. (2026, Mar). Portugal 2029 \u2014 A Crise da Intelig\u00EAncia Abundante.",
  "Nonaka, I. & Takeuchi, H. (1995). The knowledge-creating company. Oxford University Press.",
  "Power, M. (1997). The audit society: Rituals of verification. Oxford University Press.",
  "Proposta de Lei 218/XXV/2025. Revis\u00E3o do RJIES. Presid\u00EAncia do Conselho de Ministros.",
  "Scott, W. R. (2014). Institutions and organizations (4th ed.). SAGE.",
  "Shore, C. & Wright, S. (2015). Governing by numbers. Social Anthropology, 23(1), 22\u201328.",
  "Slaughter, S. & Rhoades, G. (2004). Academic capitalism and the new economy. Johns Hopkins UP.",
  "Suchman, M. C. (1995). Managing legitimacy. Academy of Management Review, 20(3), 571\u2013610.",
]);

// === APPENDIX / BACKUP SLIDES ===

// B1: SECI Framework
addAppendixSlide("B1",
  "The SECI framework explains why tacit knowledge resists AI while explicit knowledge does not",
  [
    "Socialization (tacit \u2192 tacit): Shared experience, apprenticeship, lab culture \u2014 AI cannot replicate",
    "Externalization (tacit \u2192 explicit): Articulating insights into models \u2014 AI increasingly capable",
    "Combination (explicit \u2192 explicit): Synthesizing databases, literature \u2014 AI excels here",
    "Internalization (explicit \u2192 tacit): Learning by doing \u2014 requires embodied human engagement",
    "University\u2019s defensible position: Socialization + deep Internalization quadrants",
  ],
  "Source: Nonaka & Takeuchi (1995). Application to AI context: author."
);

// B2: Academic Capitalism
addAppendixSlide("B2",
  "Academic capitalism predicted the marketization \u2014 but not the automation \u2014 of knowledge",
  [
    "Slaughter & Rhoades (2004): faculty as entrepreneurs, students as consumers, knowledge as IP",
    "AI extends the logic: if production is automated, the market needs verifiers, not producers",
    "The shift: from knowledge production to knowledge governance as the university\u2019s market role",
    "Implication: the \u201Centrepreneurial university\u201D must become the \u201Cverification university\u201D",
  ],
  "Source: Slaughter & Rhoades (2004). Extension: author."
);

// B3: Mode 2/3
addAppendixSlide("B3",
  "Mode 2 knowledge is being outpaced by Mode 3: AI-augmented, verification-dependent, trust-contingent",
  [
    "Mode 1: Disciplinary, university-based, peer-reviewed (Gibbons et al., 1994)",
    "Mode 2: Transdisciplinary, application-driven, socially distributed",
    "Mode 3 (proposed): AI-augmented production, verification-dependent credibility, trust-contingent value",
    "Mode 3 can be produced anywhere \u2014 value depends on verifiable provenance and human oversight",
    "University role: from producing Mode 1 to governing Mode 3",
  ],
  "Source: Gibbons et al. (1994). Mode 3 concept: author."
);

// B4: EU AI Act Timeline
addAppendixSlide("B4",
  "The EU AI Act creates a compliance timeline that universities have not budgeted for",
  [
    "Feb 2025: Prohibitions on unacceptable AI practices enter into force",
    "Aug 2025: Governance and general-purpose AI obligations apply",
    "Aug 2026: Full regulation applies including high-risk AI systems",
    "Universities using AI in assessment/admissions may qualify as \u201Chigh-risk\u201D under Annex III",
    "Compliance requires: risk assessment, data governance, transparency, human oversight documentation",
    "Question: which PT university has budgeted for AI Act compliance?",
  ],
  "Source: EU AI Act (Regulation 2024/1689). Application analysis: author."
);

// B5: Skills-First Hiring
addAppendixSlide("B5",
  "Skills-first hiring is not a trend \u2014 it is a structural repricing of the degree signal",
  [
    "Google, Apple, IBM removed degree requirements for many roles (2018\u20132024)",
    "LinkedIn: 30% of US job posts dropped degree requirements (2020\u20132024 trend)",
    "Employers increasingly use portfolio, assessment, and certification over degree credential",
    "The credential discount is discipline-specific: engineering holds; business/humanities erodes faster",
    "If the degree is not the hiring filter, the ROI calculation shifts \u2014 and so does enrollment",
  ],
  "Sources: Fuller et al. (2022); Opportunity@Work (2024); LinkedIn Workforce Report."
);

// B6: Peer Review at Volume
addAppendixSlide("B6",
  "Peer review at 10\u00D7 output volume becomes a bottleneck, not a filter",
  [
    "Global publications: ~3M/year (2023); AI could enable 10\u201330M/year by 2028",
    "Reviewer pool: fixed (same academics, already overloaded)",
    "Bottleneck: review times extend; quality of review degrades; predatory journals absorb overflow",
    "AI-assisted review helps \u2014 but who verifies the AI reviewer?",
    "Reproducibility crisis deepens: more papers, less verification, less trust",
  ],
  "Analysis: author. Publication volume trends from Scopus/Web of Science."
);

// B7: Micro-Credentials
addAppendixSlide("B7",
  "Micro-credentials and EU portability frameworks are building a parallel trust architecture",
  [
    "EU Council Recommendation on micro-credentials (2022): quality-assured, stackable, portable",
    "European Digital Credentials Infrastructure (EDCI): machine-readable, verifiable credentials",
    "Universities can issue granular competency-level credentials, not just degree-level",
    "Employers can verify specific competencies without proxy of full degree",
    "Risk: if universities don\u2019t issue micro-credentials, others will (platforms, employers, MOOCs)",
  ],
  "Sources: EU Council (2022); European Commission EDCI documentation."
);

// B8: SubGQ_PD Under Stress
addAppendixSlide("B8",
  "The subGQ_PD quality model works for stable systems \u2014 but stress-testing requires adaptive quality",
  [
    "SubGQ_PD model: Diagnosis \u2192 Improvement \u2192 Assurance \u2192 Supervision",
    "\u201CGuardian angel\u201D metaphor assumes stable quality dimensions",
    "Under AI: the dimensions themselves shift (assessment validity, research provenance, credential meaning)",
    "Adaptive quality needed: continuous re-calibration of what \u201Cquality\u201D means under changing conditions",
    "\u201CEasy as climbing stairs\u201D \u2014 unless the staircase is being rebuilt while you climb",
  ],
  "Source: EDUA (2026), Immersive Week Handbook. Critical analysis: author."
);

// B9: Portugal Fiscal Base
addAppendixSlide("B9",
  "Portugal\u2019s fiscal base depends on employment that AI is structurally displacing",
  [
    "IRS + Social Security contributions = ~55% of tax revenue; both employment-linked",
    "Scenario: 14.1% unemployment (2029) + \u20139.2% IRS vs. projection",
    "Paradox: productivity rises but tax revenue falls (Ghost GDP)",
    "State needs to transfer more to households precisely when tax collection declines",
    "University funding depends on state budget that depends on employment that AI is eroding",
  ],
  "Source: Memorando Macro (2026). Fiscal data: Portuguese OE projections."
);

// B10: 90-Day Rule
addAppendixSlide("B10",
  "The 90-day competition deadline + international jury requirement = administrative impossibility",
  [
    "Portuguese law requires international juries for academic hiring competitions",
    "Courts interpret 90-day deadline as peremptory (hard deadline, no extensions)",
    "International jury scheduling: typically requires 4\u20136 months minimum",
    "Result: competitions risk mass annulment \u2014 process starts over",
    "Systemic effect: universities cannot hire the people needed for ANY transformation",
    "CRUP urgent measure #1: legislative change to allow reasoned deadline extension",
  ],
  "Source: CRUP (2026); JN (2026, Feb 24)."
);

// B11: Impostor Syndrome
addAppendixSlide("B11",
  "Impostor syndrome in a world of AI: when the tool is more competent, the feeling may be rational",
  [
    "Traditional framing: impostor syndrome = irrational self-doubt despite evidence of competence",
    "AI reframe: if the tool genuinely produces better first drafts, faster analyses, more comprehensive reviews\u2026",
    "\u2026then the question \u201Cam I competent enough?\u201D is no longer irrational \u2014 it\u2019s diagnostic",
    "The answer is not \u201Cyou\u2019re good enough\u201D \u2014 it\u2019s \u201Cyour value lies elsewhere: judgment, verification, integration\u201D",
    "Session connection: Immersive Week includes impostor syndrome workshop (Ana Salgado)",
  ],
  "Connection to: EDUA (2026) Immersive Week, \u201CEmotional management and impostor syndrome.\u201D"
);

// B12: Ghost Research
addAppendixSlide("B12",
  "Ghost Research: when AI generates plausible papers that no human actually understood",
  [
    "AI can generate: hypotheses, methodology descriptions, statistical results, discussion sections",
    "Key question: did the researcher understand the methodology, or did they prompt-engineer it?",
    "If the answer is prompt-engineering, the paper is Ghost Research \u2014 output without understanding",
    "Detection is harder than Ghost Learning: the methodology may actually be sound (AI chose well)",
    "Solution: open-process research with documented human decision points",
  ],
  "Concept: author, extending Ghost GDP (Citrini, 2026) and Ghost Learning."
);

// B13: Verified PhD Defense
addAppendixSlide("B13",
  "What if your thesis committee\u2019s job in 2030 is verifying your AI governance, not your literature review?",
  [
    "Current defense: evaluate quality of research output (literature review, methodology, results, contribution)",
    "Verified defense: evaluate quality of research PROCESS (provenance, tool governance, judgment documentation)",
    "Key questions shift: \u201CWhy did you make this methodological choice?\u201D \u2192 \u201CHow did you verify this AI output?\u201D",
    "Committee competence shift: subject expertise + AI governance literacy + verification methodology",
    "Implication: committee composition and training must change",
  ],
  "Design proposition: author."
);

// B14: Thesis Committee
addAppendixSlide("B14",
  "Are we training students \u2014 or training them to simulate competence under evaluation?",
  [
    "Current assessment: can you produce this output? (essay, analysis, review, code)",
    "AI reality: machines produce these outputs faster and often better",
    "What we\u2019re actually testing: ability to simulate the process of competence",
    "Goodhart\u2019s Law: \u201CWhen a measure becomes a target, it ceases to be a good measure\u201D",
    "The degree has become the target \u2014 competence was supposed to be the measure",
    "Verification-first: test the judgment, not the output",
  ],
  "Goodhart, C. A. E. (1975). Problems of monetary management: The UK experience."
);

// B15: Budget Model
addAppendixSlide("B15",
  "The university budget model assumes stable enrollment \u00D7 tuition \u00D7 state funding \u2014 all three are under pressure",
  [
    "Enrollment: depends on credential ROI \u2192 under pressure if skills-first hiring grows",
    "Tuition: depends on willingness-to-pay \u2192 under pressure if degree value questioned",
    "State funding: depends on tax revenue \u2192 under pressure if Ghost GDP erodes fiscal base",
    "Third-party income: depends on research demand \u2192 mixed (AI increases some, automates others)",
    "No revenue line is structurally safe under the scenarios analyzed",
  ],
  "Analysis: author. CRUP fiscal constraints from CRUP (2026)."
);

// B16: Question Bank
addAppendixSlide("B16",
  "Twelve irreverent questions \u2014 pick one and defend the status quo",
  [
    "1. If AI can pass your exam, what is your exam measuring?",
    "2. Is the dissertation a knowledge artifact or a bureaucratic initiation ritual?",
    "3. When writing becomes free, what becomes expensive in scholarship?",
    "4. Are we training students or training them to simulate competence?",
    "5. If the university is a trust factory, why is QA treated as paperwork?",
    "6. Does peer review work when output inflates 10\u00D7?",
    "7. If PT universities can\u2019t hire or pay, how do they transform?",
    "8. Who owns AI-assisted research \u2014 students, labs, vendors, or the state?",
    "9. Is administration overhead \u2014 or the new core academic function under AI?",
    "10. Which is more dangerous: hallucinations or institutional denial?",
    "11. What if your thesis committee becomes a compliance function?",
    "12. When intelligence is abundant, what is the university actually for?",
  ],
  "Use as cold-audience warmup: \u201CPick one. Defend the current system.\u201D"
);

// B17: Timeline 2026-2030
(function() {
  const slide = pres.addSlide();
  slide.background = { color: COLORS.bg };
  slide.addText("APPENDIX B17", {
    x: MARGIN, y: 0.15, w: 3.0, h: 0.3,
    fontSize: 11, fontFace: FONTS.face, color: COLORS.muted, bold: true, letterSpacing: 2,
  });
  slide.addText("Timeline 2026\u20132030: AI massification, EU governance, and institutional response windows", {
    x: MARGIN, y: 0.45, w: 9.0, h: 0.6,
    fontSize: 20, fontFace: FONTS.face, color: COLORS.primary, bold: true, align: "left",
  });
  slide.addShape(pres.ShapeType.rect, {
    x: MARGIN, y: 1.05, w: 9.0, h: 0.015, fill: { color: COLORS.rule },
  });

  // Timeline base line
  slide.addShape(pres.ShapeType.rect, {
    x: 0.5, y: 3.0, w: 9.0, h: 0.04, fill: { color: COLORS.primary },
  });

  // Year markers
  const years = ["2026", "2027", "2028", "2029", "2030"];
  years.forEach((yr, i) => {
    const xPos = 0.5 + (i * 2.15);
    slide.addShape(pres.ShapeType.rect, { x: xPos, y: 2.85, w: 0.03, h: 0.3, fill: { color: COLORS.primary } });
    slide.addText(yr, { x: xPos - 0.3, y: 3.1, w: 0.7, h: 0.3, fontSize: 14, fontFace: FONTS.face, color: COLORS.primary, bold: true, align: "center" });
  });

  // AI milestones (above line)
  const aiEvents = [
    { text: "Agentic coding\ntools mainstream", x: 0.3, y: 1.3 },
    { text: "AI agents\nreplace friction", x: 2.4, y: 1.3 },
    { text: "White-collar\ndisplacement wave", x: 4.5, y: 1.3 },
    { text: "Ghost GDP\nvisible in data", x: 6.7, y: 1.3 },
    { text: "Credential\nrepricing", x: 8.5, y: 1.3 },
  ];
  aiEvents.forEach(e => {
    slide.addText(e.text, {
      x: e.x, y: e.y, w: 1.8, h: 0.7,
      fontSize: 10, fontFace: FONTS.face, color: COLORS.red, align: "center", lineSpacingMultiple: 1.1,
    });
  });

  // EU/PT events (below line)
  const euEvents = [
    { text: "EU AI Act\nfull effect (Aug)", x: 0.3, y: 3.5 },
    { text: "RJIES revision\nimplementation", x: 2.4, y: 3.5 },
    { text: "PT nearshoring\nerosion visible", x: 4.5, y: 3.5 },
    { text: "Fiscal stress\nuniversity budgets", x: 6.7, y: 3.5 },
    { text: "Credential\ntrust inflection", x: 8.5, y: 3.5 },
  ];
  euEvents.forEach(e => {
    slide.addText(e.text, {
      x: e.x, y: e.y, w: 1.8, h: 0.7,
      fontSize: 10, fontFace: FONTS.face, color: COLORS.accent, align: "center", lineSpacingMultiple: 1.1,
    });
  });

  // Labels
  slide.addText("AI Disruption", { x: 0.1, y: 2.1, w: 1.5, h: 0.3, fontSize: 11, color: COLORS.red, bold: true });
  slide.addText("EU/PT Response", { x: 0.1, y: 4.2, w: 1.5, h: 0.3, fontSize: 11, color: COLORS.accent, bold: true });

  // Window annotation
  slide.addShape(pres.ShapeType.roundRect, {
    x: 2.5, y: 4.6, w: 5.0, h: 0.6,
    fill: { color: COLORS.highlight }, rectRadius: 0.08,
  });
  slide.addText("\u26A0 Response window: 2026\u20132028. After 2028, scenarios suggest adaptation becomes reactive, not proactive.", {
    x: 2.6, y: 4.65, w: 4.8, h: 0.5,
    fontSize: 11, fontFace: FONTS.face, color: COLORS.body, align: "center", valign: "middle",
  });
})();

// B18: Nearshoring Spiral Detail
addAppendixSlide("B18",
  "The Nearshoring Spiral \u2014 detailed causal chain for Portugal",
  [
    "1. AI improves exponentially \u2192 agent costs collapse to electricity + compute",
    "2. CFO arbitrage: PT worker \u20AC35K/yr vs. agent \u20AC200/mo \u2192 consolidate to HQ + agents",
    "3. Non-renewal of fixed-term contracts (17\u201318% of employment); no formal layoffs needed",
    "4. Foreign workers (Brazilian, Indian, Eastern European) leave \u2192 housing demand drops, tax base shrinks",
    "5. Qualified Portuguese workers downshift: \u20AC40K developer \u2192 \u20AC15K freelancer",
    "6. Consumption collapses (no savings buffer at median \u20AC1,100/mo income)",
    "7. Real estate pressure: rental yields drop, credit delinquency rises (90+ days: +4.2pp)",
    "8. State revenue falls (\u20139.2% IRS vs. projection) \u2192 less funding for universities",
  ],
  "Source: Memorando Macro (2026). Quantitative estimates from scenario model."
);

// B19: RDM Maturity
addAppendixSlide("B19",
  "RDM maturity as institutional infrastructure: from compliance checkbox to competitive advantage",
  [
    "Level 1 \u2014 Ad hoc: individual researchers manage data; no institutional policy",
    "Level 2 \u2014 Compliant: DMP required for grants; minimal enforcement; checkbox culture",
    "Level 3 \u2014 Managed: institutional repository; metadata standards; training programs",
    "Level 4 \u2014 Strategic: RDM as research integrity infrastructure; FAIR principles embedded",
    "Level 5 \u2014 Competitive: RDM as trust signal; institutions compete on data provenance and reproducibility",
    "Most PT universities: Level 2. Verified University requires: Level 4\u20135.",
  ],
  "Framework: author, based on FAIR principles (Wilkinson et al., 2016) and institutional maturity models."
);

// B20: Reading List
addAppendixSlide("B20",
  "Reading list and next steps",
  [
    "Citrini Research (2026): citriniresearch.com/p/2028gic",
    "Memorando Macro (2026): Portugal 2029 \u2014 A Crise da Intelig\u00EAncia Abundante",
    "CRUP Emergency Package: via JN, Feb 24, 2026",
    "EU AI Act: Official Journal L 2024/1689",
    "Nonaka & Takeuchi (1995): The Knowledge-Creating Company",
    "Power (1997): The Audit Society",
    "Slaughter & Rhoades (2004): Academic Capitalism",
    "Full paper: [QR code / URL to working paper]",
  ],
  "Contact: [presenter email] | All session materials available on request."
);


// ─── SAVE ────────────────────────────────────────────────────────────
const outputPath = "./Verified_University_2030_120min.pptx";
pres.writeFile({ fileName: outputPath })
  .then(() => console.log(`PPTX saved to ${outputPath}`))
  .catch(err => console.error("Error:", err));
