// Run with node test.js. The expected values are separate from the generators.
const assert = require("node:assert/strict");
const { pool, buildSet, numericAnswer } = require("./script.js");
function check(q) {
  assert.equal(q.choices.length, 4);
  assert.equal(new Set(q.choices).size, 4);
  assert.equal(q.choices.filter((v) => v === q.answer).length, 1);
  assert(!/undefined|NaN|\$\{/.test(q.prompt + q.why));
  assert(q.why.length > 20);
}
for (let n = 2; n <= 21; n++)
  for (let b = 2; b <= 9; b++) {
    const expected = [
      n,
      n + 8 * b,
      2 * n + b,
      Math.floor((n * b + 1) / b),
      3 * b - 1,
      n - 3 * b,
      n + b,
      10 * n * 2 ** 3,
      n * b - 3,
      n - 4,
      (2 * n + 2 * b) ** 2 / 4 + 5,
      b * n + b * b + 2 * n,
      Math.round(20 * n * (1 - (5 * b) / 100)),
      3 * n * ((60 * b) / 15),
      (b + 2) * (n + 3) - (b + 1) * (n + 1),
      Math.round((100 * (b * n)) / (10 * n)),
      (150 * n + 15 * b) / 1.5,
      4 * b - (n + 10 * b - 2 - (n + 7 * b)),
      180 - (n + 30) - 5 * b,
      n * b * 10,
      Math.round((Math.sqrt((5 * n) ** 2 - (4 * n) ** 2) / (5 * n)) * 5 * b),
      Math.round(12 * n * ((30 * b) / 360)),
      Math.round(27 * (n + b) * (2 / 3) ** 3),
      n + Math.sqrt(n * n + b * b + 2 * n * b),
    ];
    expected.forEach((key, i) => {
      const q = pool[i].build(n, b);
      check(q);
      assert.equal(+q.answer, key, q.skill);
      assert(numericAnswer(2 * key + "/2", q.answer));
      assert(!numericAnswer(String(key + 1), q.answer));
    });
  }
for (const item of pool) {
  const questions = buildSet([item], item.domain < 4 ? 20 : 1, 0);
  assert.equal(new Set(questions.map((q) => q.passage || q.prompt)).size, questions.length);
  questions.forEach(check);
}
for (let i = 0; i < 100; i++) {
  const reading = buildSet(pool.slice(24), 24, 0);
  assert.equal(new Set(reading.map((q) => q.passage)).size, 24);
  reading.forEach(check);
}
assert.equal(numericAnswer("3/0", "1"), null);
assert.equal(numericAnswer("0.0000000000000000001", "0"), false);
console.log("Passed 3,840 math cases, numeric response checks and 100 full Reading and Writing shuffles.");
