"use strict";
const domains = [
  "Algebra",
  "Advanced Math",
  "Problem-Solving and Data Analysis",
  "Geometry and Trigonometry",
  "Information and Ideas",
  "Craft and Structure",
  "Expression of Ideas",
  "Standard English Conventions",
];
const levels = ["Easy", "Medium", "Hard"];
const pool = [];
function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
// Keep the answer value with the question. Letters exist only in the displayed order.
function makeQuestion(meta, prompt, key, wrong, why, passage = "") {
  const answer = String(key);
  const choices = [...new Set([answer, ...wrong.map(String)])].slice(0, 4);
  if (choices.length !== 4 || !why || !prompt || choices.some((s) => !s.trim())) throw Error(meta.skill);
  return { ...meta, prompt, answer, choices: shuffle(choices), why, passage };
}
function math(domain, level, skill, build) {
  const meta = { domain, level, skill };
  pool.push({
    ...meta,
    build(n, b) {
      const [prompt, key, wrong, why] = build(n, b);
      if (!Number.isSafeInteger(key)) throw Error(skill);
      return makeQuestion(meta, prompt, key, [...wrong, key + 1, key - 1, key + 2], why);
    },
  });
}
// n ranges from 2 to 21 and b from 2 to 9.
math(0, 0, "Linear equations", (n, b) => [
  `If ${b}(x + 3) = ${b * (n + 3)}, what is x?`,
  n,
  [n + 3, n + 6, b * (n + 3) - 3],
  `Divide both sides by ${b} to get x + 3 = ${n + 3}. Subtract 3 to get ${n}.`,
]);
math(0, 0, "Linear functions", (n, b) => [
  `A studio charges a $${n} setup fee plus $${b} per print. How many dollars will 8 prints cost?`,
  n + 8 * b,
  [8 * b, n * b, 8 * n + b],
  `Pay the setup fee once. The total is ${n} + 8 × ${b} = ${n + 8 * b} dollars.`,
]);
math(0, 1, "Systems of equations", (n, b) => [
  `x + y = ${n + b}\n3x + 2y = ${3 * n + 2 * b}\n\nWhat is the value of 2x + y?`,
  2 * n + b,
  [n, b, n + b, 3 * n + b],
  `Subtract twice the first equation from the second to get x = ${n}. Then 2x + y = x + (x + y) = ${2 * n + b}.`,
]);
math(0, 1, "Linear inequalities", (n, b) => [
  `A club has $${n * b + b + 1}. After paying a fee of $${b}, it buys notebooks at $${b} each. What is the maximum number it can buy?`,
  n,
  [n - 1, n + 1, n + 2],
  `After the fee, $${n * b + 1} remains. Buying ${n} notebooks leaves $1, too little for another.`,
]);
math(0, 2, "Parallel lines", (n, b) => [
  `${n}x + 3y = 7\n${n * b}x + (k + 1)y = 8\n\nFor which k does this system have no solution?`,
  3 * b - 1,
  [3 * b, 3 * b + 1, n * b],
  `Multiply the first equation by ${b}. The y coefficient must match, so k + 1 = ${3 * b}. The constants ${7 * b} and 8 differ, so the lines are distinct and parallel.`,
]);
math(0, 2, "Linear models", (n, b) => [
  `For a linear function f, f(2) = ${n + 2 * b} and f(7) = ${n + 7 * b}. If g(x) = f(3x − 4) + ${b}, what is g(0)?`,
  n - 3 * b,
  [n - 4 * b, n + b, n + 3 * b],
  `The slope is (${n + 7 * b} − ${n + 2 * b})/5 = ${b}. Thus f(x) = ${b}x + ${n}. Evaluate f(−4) and add ${b} to obtain ${n - 3 * b}.`,
]);
math(1, 0, "Quadratic roots", (n, b) => [
  `What is the greater solution to (x − ${n})(x − ${n + b}) = 0?`,
  n + b,
  [n, -n, -n - b],
  `Each factor can equal zero. The two roots are ${n} and ${n + b}, so the greater is ${n + b}.`,
]);
math(1, 0, "Exponential growth", (n, b) => [
  `A culture starts with ${n * 10} cells and doubles every ${b} hours. How many cells does the model predict after ${3 * b} hours?`,
  80 * n,
  [20 * n, 30 * n, 40 * n],
  `There are three doubling periods. Multiply ${10 * n} by 2³ = 8 to get ${80 * n}.`,
]);
math(1, 1, "Equivalent expressions", (n, b) => [
  `If (x + ${n})(${b}x − 3) = ${b}x² + cx − ${3 * n} for every x, what is c?`,
  n * b - 3,
  [n * b + 3, -3 * n, n * b],
  `The linear terms are −3x and ${n * b}x. Combining them gives c = ${n * b - 3}.`,
]);
math(1, 1, "Function transformations", (n, b) => [
  `If f(x) = (x − ${n})² + ${b} and g(x) = f(x + 4) − 7, at what x does g reach its minimum?`,
  n - 4,
  [n + 4, b - 7, n],
  `The squared part is smallest when x + 4 = ${n}. The vertical shift does not affect that input, so x = ${n - 4}.`,
]);
math(1, 2, "Quadratic parameters", (n, b) => [
  `The graphs y = x² − ${2 * n}x + k and y = ${2 * b}x + 5 meet at exactly one point. What is k?`,
  (n + b) ** 2 + 5,
  [n * n + 5, (n + b) ** 2 - 5, (n + b) ** 2],
  `Equate the expressions and complete the square to get (x − ${n + b})² = ${(n + b) ** 2 + 5} − k. A single solution requires the right side to be zero.`,
]);
math(1, 2, "Nonlinear systems", (n, b) => [
  `The line y = ${b}x + ${n} intersects y = x² − ${n}x at two points. What is the sum of their y-coordinates?`,
  b * (n + b) + 2 * n,
  [n + b, b * (n + b), b * (n + b) + n],
  `Equating gives x² − ${n + b}x − ${n} = 0. The roots sum to ${n + b}. Add the two linear outputs to get ${b} × ${n + b} + 2 × ${n} = ${b * (n + b) + 2 * n}.`,
]);
math(2, 0, "Percentages", (n, b) => [
  `A chair priced at $${20 * n} is discounted by ${5 * b}%. What is its sale price in dollars?`,
  n * (20 - b),
  [n * b, n * (20 + b), 20 * n - b],
  `The discount is ${20 * n} × ${5 * b}/100 = ${n * b} dollars. Subtract it from ${20 * n} to get ${n * (20 - b)}.`,
]);
math(2, 0, "Rates and units", (n, b) => [
  `A robot travels ${n * 3} meters every 15 seconds at a constant speed. How many meters does it travel in ${b} minutes?`,
  12 * n * b,
  [3 * n * b, 4 * n * b, 12 * n],
  `Each minute contains four 15-second intervals. Multiply ${3 * n} by 4 and then by ${b} to get ${12 * n * b} meters.`,
]);
math(2, 1, "Mean", (n, b) => [
  `The mean of ${b + 2} numbers is ${n + 3}. After removing one number, the mean becomes ${n + 1}. Which number was removed?`,
  n + 2 * b + 5,
  [n + 3, n + 1, 2 * b + 4],
  `Subtract the new sum from the old sum. ${b + 2} × ${n + 3} − ${b + 1} × ${n + 1} = ${n + 2 * b + 5}.`,
]);
math(2, 1, "Conditional probability", (n, b) => [
  `A survey includes ${10 * n} cyclists and ${10 * b} walkers. Of these, ${b * n} cyclists and ${2 * b} walkers commute daily. Given that a randomly selected participant is a cyclist, what is the probability, as a percentage, that this person commutes daily?`,
  10 * b,
  [100 - 10 * b, 5 * b, 10 * b - 10, 50, 20],
  `Restrict the sample to cyclists. Divide ${b * n} by ${10 * n} and multiply by 100 to obtain ${10 * b}%.`,
]);
math(2, 2, "Successive changes", (n, b) => [
  `After a 25% increase followed by a 20% increase, a fund holds $${150 * n + b * 15}. How many dollars did it hold originally?`,
  100 * n + 10 * b,
  [150 * n + 15 * b, 105 * n + 10 * b, 120 * n + 12 * b],
  `The combined multiplier is 1.25 × 1.20 = 1.5. Divide ${150 * n + 15 * b} by 1.5 to get ${100 * n + 10 * b}.`,
]);
math(2, 2, "Two-variable models", (n, b) => [
  `A model predicts a plant’s height in centimeters after t weeks as h(t) = ${b}t + ${n}. At week 6, the actual height was ${n + 6 * b + b} cm. At week 10, the actual height was ${n + 10 * b - 2} cm. By how many centimeters did predicted growth between these weeks exceed actual growth?`,
  b + 2,
  [b - 2, b, 4 * b],
  `Predicted growth is 4 × ${b} = ${4 * b}. Actual growth is ${n + 10 * b - 2} − ${n + 6 * b + b} = ${3 * b - 2}. The difference is ${b + 2} cm.`,
]);
math(3, 0, "Triangle angles", (n, b) => [
  `Two interior angles of a triangle measure ${n + 30}° and ${b * 5}°. How many degrees does the third angle measure?`,
  150 - n - 5 * b,
  [n + 30 + 5 * b, 180 - 5 * b, 150 - n],
  `Subtract both known angles from 180°. The result is ${150 - n - 5 * b}°.`,
]);
math(3, 0, "Volume", (n, b) => [
  `A rectangular tank has inside dimensions ${n} cm by ${b} cm by 10 cm. What is its capacity in cubic centimeters?`,
  10 * n * b,
  [n * b, 10 * (n + b), 2 * (n + b + 10)],
  `Multiply length, width, and height. ${n} × ${b} × 10 = ${10 * n * b} cubic centimeters.`,
]);
math(3, 1, "Right triangle trigonometry", (n, b) => [
  `In right triangle ABC, angle C is 90°, AB = ${5 * n}, and AC = ${4 * n}. If sin A = k/${5 * b}, what is k?`,
  3 * b,
  [4 * b, 5 * b, 3 * n],
  `By the Pythagorean theorem BC = ${3 * n}. Then sin A = BC/AB = 3/5. Multiply by ${5 * b} to get k = ${3 * b}.`,
]);
math(3, 1, "Circles", (n, b) => [
  `A circle has radius ${6 * n}. An arc subtends a central angle of ${30 * b}°. If the arc length is kπ, what is k?`,
  n * b,
  [2 * n * b, 6 * n, 12 * n],
  `Multiply the circumference ${12 * n}π by ${30 * b}/360. This gives ${n * b}π.`,
]);
math(3, 2, "Similar solids", (n, b) => [
  `Two similar solids have surface areas in the ratio 4 to 9. The larger has volume ${27 * (n + b)} cubic units. What is the smaller volume in cubic units?`,
  8 * (n + b),
  [12 * (n + b), 18 * (n + b), 4 * (n + b)],
  `The length ratio is 2 to 3. Cube it for the volume ratio of 8 to 27. Multiply ${27 * (n + b)} by 8/27 to get ${8 * (n + b)}.`,
]);
math(3, 2, "Circle equations", (n, b) => [
  `The circle x² + y² − ${2 * n}x + ${2 * b}y = ${2 * n * b} has a rightmost point P. What is the x-coordinate of P?`,
  2 * n + b,
  [n + b, n, b],
  `Complete the squares to get (x − ${n})² + (y + ${b})² = ${(n + b) ** 2}. Add radius ${n + b} to the center’s x-coordinate ${n} to get ${2 * n + b}.`,
]);

// Each row contains the passage, task, key, three distractors and reasoning.
function reading(domain, level, skill, passage, prompt, key, a, b, c, why) {
  const meta = { domain, level, skill };
  pool.push({ ...meta, build: () => makeQuestion(meta, prompt, key, [a, b, c], why, passage) });
}
reading(
  4,
  0,
  "Central ideas",
  "At first, the library lent out only gardening tools. After borrowers began asking one another for planting advice at the checkout desk, librarians set aside a weekly hour for swapping tips. Now even residents who own tools attend.",
  "Which choice best states the main idea?",
  "A lending program grew into a place for people to share knowledge.",
  "Residents prefer buying tools to borrowing them.",
  "The library replaced tool lending with classes.",
  "Gardeners persuaded the library to extend its hours.",
  "The weekly exchange grew out of conversations among borrowers and now attracts people beyond that group.",
);
reading(
  4,
  0,
  "Details",
  "To document the old theater, Wen drew the building’s exterior from the street. Inside, where the aisles were too narrow for her easel, she recorded spoken descriptions and later used them to sketch the seats.",
  "Why did Wen record descriptions inside the theater?",
  "She had too little room to set up her easel.",
  "She wanted to interview audience members.",
  "She was unable to see the exterior.",
  "She planned to publish an audio tour.",
  "The passage directly connects the narrow aisles to her decision to record descriptions.",
);
reading(
  4,
  1,
  "Quantitative evidence",
  "Researchers counted visits to two equally sized flower beds during three identical observation periods. They claim that the difference in visits between the beds narrowed in each successive period.\n\nMorning · East 24, West 10\nNoon · East 30, West 22\nEvening · East 20, West 17",
  "Which finding best supports the claim?",
  "The gaps were 14, 8, and 3 visits, respectively.",
  "The east bed received 30 visits at noon.",
  "Both beds received the most visits at noon.",
  "The west bed had 7 more visits in the evening than in the morning.",
  "Subtract west from east in each period. Only the sequence 14, 8, 3 directly compares the gaps across all three periods.",
);
reading(
  4,
  1,
  "Inferences",
  "Every signed bowl from a workshop bears a blue spiral. An unsigned bowl excavated nearby also has a blue spiral. However, records show that several neighboring workshops bought the same spiral stamp.",
  "What can most reasonably be inferred?",
  "The spiral alone cannot establish the unsigned bowl’s origin.",
  "The unsigned bowl must predate the signed bowls.",
  "The workshop made no unsigned bowls.",
  "Only one workshop used blue pigment.",
  "Several workshops had access to the same design, so the shared mark is insufficient to identify the maker.",
);
reading(
  4,
  2,
  "Textual evidence",
  "A historian argues that residents used a public square as an informal market well before the city licensed vendors there in 1882. Maps from the period label the space simply as a plaza.",
  "Which discovery would most directly support the historian’s argument?",
  "An 1860 diary describing weekly purchases from farmers in the square",
  "An 1883 register listing vendors licensed to use the square",
  "An 1850 plan proposing a market in another district",
  "An 1870 sketch of benches along the edge of the square",
  "The diary documents actual purchases at the specified site before licensing. A proposal elsewhere cannot establish that sales took place here.",
);
reading(
  4,
  2,
  "Inferences",
  "A survey of surviving letters found that most correspondence between two poets concerned finances. The letters had been preserved by an accountant who, according to a catalog, routinely discarded personal messages unrelated to payments.",
  "Which conclusion is best supported?",
  "The surviving letters may overstate the role of finances in the poets’ correspondence.",
  "The poets rarely discussed money in their letters.",
  "The accountant wrote most of the surviving letters.",
  "The catalog proves that the poets exchanged equal numbers of personal and financial letters.",
  "The accountant’s selection favored financial records. The proportions in the original collection remain unknown.",
);

reading(
  5,
  0,
  "Words in context",
  "The trail appeared to end at a wall of reeds. Stepping closer, Lila could just discern a narrow boardwalk through the stalks, its gray planks almost indistinguishable from the water.",
  "What does “discern” most nearly mean here?",
  "Make out",
  "Construct",
  "Avoid",
  "Recall",
  "The walkway is difficult to see. Lila is barely able to make it out.",
);
reading(
  5,
  0,
  "Words in context",
  "Although the mural occupies an entire wall, the artist used a restrained palette. Just two shades of blue and a single gray appear in the finished work.",
  "What does “restrained” most nearly mean here?",
  "Limited",
  "Vivid",
  "Accidental",
  "Unstable",
  "The small number of colors explains how the palette is limited despite the mural’s size.",
);
reading(
  5,
  1,
  "Text structure and purpose",
  "Could an orchestra perform without a conductor? At a recent concert, the first violinist signaled changes in tempo by lifting her bow, and the other musicians exchanged glances before each entrance.",
  "What is the function of the opening question?",
  "It introduces a possibility that the performance illustrates.",
  "It casts doubt on the musicians’ training.",
  "It asks the audience to choose a conductor.",
  "It disputes the accuracy of a concert review.",
  "The gestures that follow show how musicians can coordinate without a conductor.",
);
reading(
  5,
  1,
  "Cross-text connections",
  "Text 1\nA city should count bikes parked at its stations to estimate demand for rentals. Empty racks signal busy stations.\n\nText 2\nAn empty rack may reflect heavy use, but it may also mean that staff delivered too few bikes that morning.",
  "How would the author of Text 2 most likely respond to Text 1?",
  "Initial bike supplies must be considered when interpreting empty racks.",
  "Empty racks always indicate low demand.",
  "Counting parked bikes directly measures travel distance.",
  "Delivery schedules have no bearing on rack counts.",
  "Text 2 offers a second explanation for the same observation, qualifying the first author’s interpretation.",
);
reading(
  5,
  2,
  "Words in context",
  "The survey results temper the committee’s optimism. Though most respondents endorsed the proposed rail line, fewer than a third expected to ride it even once a month.",
  "What does “temper” most nearly mean here?",
  "Moderate",
  "Confirm",
  "Provoke",
  "Eliminate",
  "Limited expected use gives the committee reason to reduce its optimism. Broad support still gives some cause for optimism.",
);
reading(
  5,
  2,
  "Cross-text connections",
  "Text 1\nTwo distant settlements used almost identical clay pots. Such close similarity suggests that finished vessels moved along a trade route between them.\n\nText 2\nAnalysis of the pots shows that at each settlement the clay came from nearby deposits. Traveling potters could have carried techniques from place to place.",
  "Which point of disagreement is most apparent?",
  "Whether the similarity is best explained by the movement of finished goods",
  "Whether the vessels share features",
  "Whether clay was used to make the vessels",
  "Whether the settlements were separated by distance",
  "Both accounts accept similar pots. The first proposes transported vessels, while the second suggests that the techniques traveled.",
);

const transition = "Which transition most logically completes the text?";
reading(
  6,
  0,
  "Transitions",
  "The first telescope design produced sharp images in the laboratory. _____, when engineers tested it outdoors, even light winds caused the mount to shake and blur the images.",
  transition,
  "However",
  "Similarly",
  "For instance",
  "Consequently",
  "Sharp indoor images contrast with blurry outdoor images. “However” signals that reversal.",
);
reading(
  6,
  0,
  "Transitions",
  "The archive now accepts digital copies of family photographs. _____, residents who live far from the archive can contribute to the collection without mailing their original prints.",
  transition,
  "As a result",
  "Nevertheless",
  "By contrast",
  "Previously",
  "The ability to contribute remotely follows from the new policy, so a result transition fits.",
);
reading(
  6,
  1,
  "Rhetorical synthesis",
  "Research notes\n• Artist Jo Lin makes prints from carved wood.\n• Artist Eli Ray makes prints from etched copper.\n• Both artists exhibited at the Harbor Gallery in May.",
  "Which choice emphasizes a difference in the artists’ techniques?",
  "Lin carves wood to create prints, whereas Ray etches copper.",
  "Both Lin and Ray exhibited prints in May.",
  "Harbor Gallery showed works by two printmakers.",
  "Ray’s copper prints appeared in the Harbor Gallery exhibition.",
  "The contrast identifies both materials and both methods. The other choices omit at least one technique.",
);
reading(
  6,
  1,
  "Transitions",
  "Many plants release scents that attract pollinators. _____, the evening primrose emits a fragrance around dusk that can draw moths to its flowers.",
  transition,
  "For example",
  "Even so",
  "In contrast",
  "Instead",
  "The primrose illustrates the general statement about attracting pollinators through scent.",
);
reading(
  6,
  2,
  "Rhetorical synthesis",
  "Research notes\n• A pilot project painted roofs white on 12 buildings.\n• On sunny afternoons, painted roofs averaged 6°C cooler than nearby unpainted roofs.\n• Researchers did not measure indoor temperatures.\n• All buildings were in one district.",
  "Which choice reports the measured effect and identifies a limitation relevant to indoor comfort?",
  "Painted roofs averaged 6°C cooler on sunny afternoons, but the study did not measure temperatures inside.",
  "People in the 12 buildings experienced a 6°C drop in indoor temperature.",
  "The pilot covered a single district and included 12 buildings with white roofs.",
  "White roofs reduced indoor temperatures throughout the district on sunny days.",
  "The measurements concern roof surfaces only. The correct choice gives the observed difference and explains why indoor comfort remains uncertain.",
);
reading(
  6,
  2,
  "Rhetorical synthesis",
  "Research notes\n• In 1902, a theater introduced discounted weekday seats.\n• Weekday attendance rose by 18% that year.\n• A new tram stop also opened outside the theater in 1902.\n• No study isolated the effects of these changes.",
  "Which choice best explains why attributing the rise solely to ticket prices is difficult?",
  "The 18% increase coincided with both cheaper weekday seats and a new tram stop.",
  "The tram stop alone caused weekday attendance to rise by 18%.",
  "In 1902, a theater began selling discounted weekday seats.",
  "The theater reduced ticket prices by 18% after the tram stop opened.",
  "Two changes occurred in the same year. The evidence does not separate their effects, and 18% describes attendance.",
);

const grammar = "Which choice completes the text using standard written English?";
reading(
  7,
  0,
  "Subject–verb agreement",
  "The museum recently opened a gallery devoted to navigation. A collection of antique maps from several coastal towns _____ on the wall near the entrance.",
  grammar,
  "hangs",
  "hang",
  "have hung",
  "are hanging",
  "The singular subject is “collection.” The plural nouns in the following phrases do not determine the verb.",
);
reading(
  7,
  0,
  "Possessives",
  "The expedition included exactly one photographer. At the end of the journey, the team donated that _____ original negatives to the regional archive for preservation.",
  grammar,
  "photographer’s",
  "photographers’",
  "photographers",
  "photographer",
  "One photographer owns the negatives. Add an apostrophe and s to the singular noun.",
);
reading(
  7,
  1,
  "Boundaries",
  "Researchers had expected the valley to be silent after sunset. The first recording captured a steady _____ the second revealed several distinct bird calls.",
  grammar,
  "hum;",
  "hum,",
  "hum",
  "hum and,",
  "Both parts are complete sentences. A semicolon separates them. A comma alone would create a comma splice.",
);
reading(
  7,
  1,
  "Verb tense",
  "In 1985, the town opened its first public observatory. By the time the building closed for repairs in 1998, more than ten thousand visitors _____ its telescope.",
  grammar,
  "had used",
  "will use",
  "have used",
  "are using",
  "The visits took place before a second event in the past. The past perfect “had used” marks that sequence.",
);
reading(
  7,
  2,
  "Modifiers",
  "Archivist Ada Cole examined a faded ledger under three different lamps. After comparing the faint handwriting with several signed letters, _____",
  grammar,
  "Cole identified the writer.",
  "the writer’s identity became clear to Cole.",
  "the ledger revealed the writer’s name.",
  "a match emerged in the archive.",
  "The subject after the introductory phrase must be the person who compared the handwriting. Only Cole performed that action.",
);
reading(
  7,
  2,
  "Boundaries",
  "The first edition of the field guide contains a feature missing from later _____ a foldout map showing the original course of the river through the valley.",
  grammar,
  "editions:",
  "editions;",
  "editions because",
  "editions.",
  "The words before the blank form a complete clause. A colon introduces the specific feature. The noun phrase after it cannot stand alone as a sentence.",
);

function buildSet(candidates, count, format) {
  const batch = [],
    seen = new Set();
  // Cycle through domains before returning to one already covered.
  while (batch.length < count) {
    const groups = shuffle([...new Set(candidates.map((c) => c.domain))]).map((d) =>
      shuffle(candidates.filter((c) => c.domain === d)),
    );
    while (groups.some((g) => g.length) && batch.length < count) {
      for (const group of groups) {
        if (!group.length || batch.length === count) continue;
        const item = group.pop();
        const first = Math.floor(Math.random() * 160);
        for (let k = 0; k < 160; k++) {
          const variant = (first + k * 37) % 160;
          const n = 2 + (variant % 20),
            b = 2 + Math.floor(variant / 20);
          const q = item.build(n, b),
            id = q.passage || q.prompt;
          if (seen.has(id)) continue;
          seen.add(id);
          q.typed = q.domain < 4 && (format === 1 || (format === 2 && batch.length % 3 === 0));
          batch.push(q);
          break;
        }
      }
    }
    if (candidates[0].domain >= 4 && batch.length < count) throw Error("Reading set too large");
  }
  return batch;
}
// All current free-response keys are integers. Compare decimal and fraction inputs exactly.
function numericAnswer(raw, key) {
  const s = raw.trim().replace(/−/g, "-");
  if (s.length > 25) return null;
  const fraction = s.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
  if (fraction) {
    const den = BigInt(fraction[2]);
    return den === 0n ? null : BigInt(fraction[1]) === BigInt(key) * den;
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return null;
  const parts = s.split(".");
  return BigInt(parts.join("")) === BigInt(key) * 10n ** BigInt((parts[1] || "").length);
}
if (typeof module !== "undefined" && module.exports) module.exports = { pool, buildSet, numericAnswer };
if (typeof document !== "undefined") init();

function init() {
  const $ = (id) => document.getElementById(id);
  function add(parent, tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  }
  const show = (id) => $(id).scrollIntoView({ block: "start" });
  let set = [],
    index = 0,
    selected = null,
    checked = false,
    history = [],
    subject = 0,
    controller;
  const storeKey = "brightRouteProgress";
  const empty = () => ({ sessions: 0, answered: 0, correct: 0, byDomain: {} });
  let stats = empty();
  try {
    const old = JSON.parse(localStorage.getItem(storeKey));
    if (
      old &&
      [old.sessions, old.correct, old.answered].every((v) => Number.isSafeInteger(v) && v >= 0) &&
      old.correct <= old.answered
    ) {
      Object.assign(stats, { sessions: old.sessions, answered: old.answered, correct: old.correct });
      domains.forEach((_, d) => {
        const row = old.byDomain?.[d];
        if (
          row &&
          Number.isSafeInteger(row.total) &&
          row.total > 0 &&
          Number.isSafeInteger(row.right) &&
          row.right >= 0 &&
          row.right <= row.total
        )
          stats.byDomain[d] = row;
      });
    }
  } catch {
    $("storage").textContent = "Previous progress could not be read in this browser.";
  }
  function update(save = false) {
    if (save)
      try {
        localStorage.setItem(storeKey, JSON.stringify(stats));
      } catch {
        $("storage").textContent = "Storage unavailable. Results will last only until you reload.";
      }
    $("sessionsCount").textContent = stats.sessions;
    $("questionsAnswered").textContent = stats.answered;
    $("averageScore").textContent = Math.round((100 * stats.correct) / (stats.answered || 1)) + "%";
    const box = $("breakdown");
    box.replaceChildren();
    for (const [d, row] of Object.entries(stats.byDomain)) {
      const line = add(box, "p", domains[d]);
      add(line, "b", row.right + " / " + row.total + " · " + Math.round((100 * row.right) / row.total) + "%");
    }
  }
  update();
  $("resetProgress").onclick = () => {
    if (confirm("Erase all saved practice results in this browser?")) {
      stats = empty();
      update(true);
    }
  };
  function candidates(i, ignoreSkill = false) {
    const topic = $("topic" + i).value,
      level = $("level" + i).value;
    return pool.filter(
      (x) =>
        Math.floor(x.domain / 4) === i &&
        (ignoreSkill || !$("skill" + i).value || x.skill === $("skill" + i).value) &&
        (!topic || x.domain === +topic) &&
        (!level || x.level === +level),
    );
  }
  for (const i of [0, 1]) {
    const topic = $("topic" + i),
      level = $("level" + i),
      size = $("size" + i);
    topic.add(new Option("All topics", ""));
    domains.forEach((name, d) => {
      if (Math.floor(d / 4) === i) topic.add(new Option(name, d));
    });
    function sizes() {
      const max = i ? candidates(i).length : 20;
      const wanted = +size.value || 5;
      size.replaceChildren();
      for (const n of [...new Set([1, 2, 5, 10, 15, 20, max])].filter((n) => n <= max).sort((a, b) => a - b))
        size.add(new Option(n, n));
      size.value = Math.min(wanted, max);
    }
    const skill = $("skill" + i);
    function skills() {
      const previous = skill.value;
      const available = new Set(candidates(i, true).map((c) => c.skill));
      skill.replaceChildren(new Option("All available skills", ""));
      for (const name of available) skill.add(new Option(name, name));
      if (available.has(previous)) skill.value = previous;
      sizes();
    }
    topic.onchange = () => {
      skill.value = "";
      skills();
    };
    level.onchange = skills;
    skill.onchange = sizes;
    skills();
    $(i ? "readingButton" : "mathButton").onclick = () => {
      subject = i;
      start();
    };
  }
  function cancel() {
    controller?.abort();
    controller = null;
  }
  function subjects() {
    cancel();
    $("quizSection").hidden = $("resultsSection").hidden = true;
    $("practice").hidden = false;
    show("practice");
  }
  for (const id of ["headerPractice", "startButton", "backButton", "resultsHome"]) $(id).onclick = subjects;
  document.querySelector('a[href="#practice"]').onclick = (e) => {
    e.preventDefault();
    subjects();
  };
  $("retryButton").onclick = () => start();
  $("missed").onclick = () =>
    start(history.filter((h) => !h.ok).map(({ q }) => ({ ...q, choices: shuffle(q.choices) })));
  function start(retry) {
    set = retry || buildSet(candidates(subject), +$("size" + subject).value, $("format").selectedIndex);
    history = [];
    index = 0;
    $("practice").hidden = $("resultsSection").hidden = true;
    $("quizSection").hidden = false;
    $("quizSubject").textContent = subject ? "Reading and Writing" : "SAT Math";
    display();
  }
  const letter = (i) => "ABCD"[i];
  const label = (q, value) => (q.typed ? value : letter(q.choices.indexOf(value)) + ". " + value);
  function display() {
    cancel();
    selected = null;
    checked = false;
    const q = set[index];
    $("questionNumber").textContent = "Question " + (index + 1);
    $("questionCount").textContent = index + 1 + " of " + set.length;
    $("questionProgress").style.width = (100 * (index + 1)) / set.length + "%";
    $("questionStatus").textContent = [domains[q.domain], q.skill, levels[q.level]].join(" · ");
    $("passage").textContent = q.passage;
    $("passage").hidden = !q.passage;
    $("questionText").textContent = q.prompt;
    $("entry").hidden = !q.typed;
    $("numeric").value = "";
    $("numeric").disabled = false;
    $("warning").textContent = $("tip").textContent = "";
    $("feedback").hidden = $("nextQuestion").hidden = true;
    $("submitAnswer").hidden = false;
    $("submitAnswer").disabled = true;
    const options = $("answerOptions");
    options.replaceChildren();
    if (!q.typed)
      q.choices.forEach((choice, i) => {
        const button = add(options, "button", "");
        button.className = "answer-option";
        button.setAttribute("aria-pressed", "false");
        add(button, "span", letter(i));
        button.append(choice);
        button.onclick = () => {
          if (checked) return;
          selected = choice;
          for (const other of options.children) {
            other.classList.toggle("selected", other === button);
            other.setAttribute("aria-pressed", String(other === button));
          }
          $("submitAnswer").disabled = false;
        };
      });
    $("questionText").focus({ preventScroll: true });
    show("quizSection");
  }
  $("numeric").oninput = () => {
    $("submitAnswer").disabled = !$("numeric").value.trim();
    $("warning").textContent = "";
  };
  $("numeric").onkeydown = (e) => {
    if (e.key === "Enter") $("submitAnswer").click();
  };
  $("submitAnswer").onclick = () => {
    if (checked) return;
    const q = set[index];
    if (q.typed) selected = $("numeric").value.trim();
    if (selected === null) return;
    const ok = q.typed ? numericAnswer(selected, q.answer) : selected === q.answer;
    if (ok === null) {
      $("warning").textContent = "Use a number such as 12, −3.5 or 6/2 with a nonzero denominator.";
      return;
    }
    checked = true;
    history.push({ q, selected, ok });
    $("numeric").disabled = true;
    Array.from($("answerOptions").children).forEach((btn, i) => {
      btn.disabled = true;
      if (q.choices[i] === q.answer) btn.classList.add("correct");
      else if (q.choices[i] === selected) btn.classList.add("incorrect");
    });
    $("feedback").hidden = false;
    $("feedback").className = "feedback " + (ok ? "correct" : "incorrect") + "-feedback";
    $("feedbackTitle").textContent = (ok ? "Correct! " : "Correct answer · ") + label(q, q.answer);
    $("feedbackText").textContent = q.why;
    $("coach").hidden =
      location.protocol !== "http:" ||
      !["localhost", "127.0.0.1"].includes(location.hostname) ||
      location.port !== "3000";
    $("coach").disabled = false;
    $("submitAnswer").hidden = true;
    $("nextQuestion").hidden = false;
    $("nextQuestion").textContent = index + 1 === set.length ? "See My Results" : "Next Question →";
    $("feedback").focus({ preventScroll: true });
    $("nextQuestion").scrollIntoView({ block: "nearest" });
  };
  $("coach").onclick = async () => {
    cancel();
    const current = (controller = new AbortController());
    const q = set[index];
    $("coach").disabled = true;
    $("tip").textContent = "Asking local Qwen…";
    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(q),
        signal: current.signal,
      });
      if (!response.ok) throw Error();
      const data = await response.json();
      if (controller === current) $("tip").textContent = "AI explanation · May contain mistakes. " + data.tip;
    } catch {
      if (controller === current)
        $("tip").textContent =
          "Local AI unavailable. Check Ollama and qwen2.5:3b. The explanation above still works.";
    } finally {
      if (controller === current) $("coach").disabled = false;
    }
  };
  $("nextQuestion").onclick = () => {
    if (!checked) return;
    checked = false;
    cancel();
    if (++index < set.length) {
      display();
      return;
    }
    const right = history.filter((h) => h.ok).length;
    stats.sessions++;
    stats.correct += right;
    stats.answered += history.length;
    const review = $("review");
    review.replaceChildren();
    add(review, "h3", "Review your answers");
    history.forEach(({ q, selected, ok }, i) => {
      const row = (stats.byDomain[q.domain] ??= { total: 0, right: 0 });
      row.total++;
      if (ok) row.right++;
      const details = add(review, "details", "");
      add(details, "summary", i + 1 + ". " + q.skill + " · " + (ok ? "Correct" : "Missed"));
      if (q.passage) add(details, "p", q.passage).className = "reviewText";
      add(details, "p", q.prompt).className = "reviewText";
      add(details, "p", "Your answer · " + label(q, selected));
      add(details, "p", "Correct answer · " + label(q, q.answer));
      add(details, "p", q.why);
    });
    update(true);
    $("finalScore").textContent = right + "/" + set.length;
    $("resultMessage").textContent =
      Math.round((100 * right) / set.length) + "% accuracy · Open any question below to review it.";
    $("missed").hidden = right === set.length;
    $("quizSection").hidden = true;
    $("resultsSection").hidden = false;
    show("resultsSection");
  };
}
