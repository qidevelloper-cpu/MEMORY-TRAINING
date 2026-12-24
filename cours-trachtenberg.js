/* Cours : la méthode Trachtenberg, réexpliquée avec nos mots et nos exemples.
   Chaque leçon : { id, t, read, gen, run, free, n, quiz }.
   gen(k) tire les nombres de la question k ; run(nombres) rend l'énoncé, les étapes et la réponse.
   Les étapes sont calculées : elles servent à l'exemple, à « mon nombre » et à la correction. */
const digitsOf = (x) => [...String(x)].map(Number);
const half = (d) => Math.floor(d / 2);
/* Nombre au hasard de n chiffres. */
const numberOf = (n) => (n === 1 ? 2 + rnd(8) : 10 ** (n - 1) + rnd(9 * 10 ** (n - 1)));
const grow = (k, from, to) => Math.min(to, from + Math.floor(k / 3));
const signed = (parts) => parts.filter((p) => p !== null).join(" + ");
const digitRoot = (x) => digitsOf(String(x).replace(/\D/g, "")).reduce((a, b) => a + b, 0) % 9;
const eleven = (x) =>
  ((digitsOf(x)
    .reverse()
    .reduce((a, d, i) => a + (i % 2 ? -d : d), 0) %
    11) +
    11) %
  11;

/* Écrit un résultat de droite à gauche : garde la retenue et raconte chaque étape. */
function writer(cells) {
  const steps = [];
  let carry = 0,
    out = "";
  return {
    steps,
    put(on, sum, value, last, extra = {}) {
      const total = value + carry,
        kept = carry ? ` + ${carry} retenu` : "",
        keep = last ? "" : total % 10;
      out = (last ? (total ? String(total) : "") : keep) + out;
      const write = last ? (total ? `J'écris ${total}.` : "Rien à écrire devant.") : `J'écris ${total % 10}`;
      carry = last ? 0 : Math.floor(total / 10);
      const simple = !kept && sum === String(total);
      steps.push({
        on,
        ...extra,
        out,
        say: `${sum}${kept}${simple ? "" : ` = ${total}`}. ${write}${last ? "" : carry ? `, je retiens ${carry}.` : "."}`,
      });
    },
    cells,
  };
}

/* ---------- 1. multiplier sans tables ---------- */
/* Une règle rend [texte, valeur] pour un chiffre n, son voisin v, et sa place. */
const plusFive = (n) => (n % 2 ? "5" : null);
const odd5 = (n) => (n % 2 ? 5 : 0);
const halfText = (v, first) => (first ? null : `moitié de ${v} (${half(v)})`);
const SIMPLE = {
  11: (n, v, first) => [signed([n, first ? null : v]), n + v],
  12: (n, v, first) => [signed([`double de ${n} (${2 * n})`, first ? null : v]), 2 * n + v],
  6: (n, v, first) => [signed([n, plusFive(n), halfText(v, first)]), n + odd5(n) + half(v)],
  7: (n, v, first) => [
    signed([`double de ${n} (${2 * n})`, plusFive(n), halfText(v, first)]),
    2 * n + odd5(n) + half(v),
  ],
  5: (n, v, first) => [signed([plusFive(n), halfText(v, first)]) || "0", odd5(n) + half(v)],
  9: (n, v, first, last) =>
    last ? [`${v} − 1`, v - 1] : first ? [`10 − ${n}`, 10 - n] : [`9 − ${n} + ${v}`, 9 - n + v],
  8: (n, v, first, last) =>
    last
      ? [`${v} − 2`, v - 2]
      : first
        ? [`double de 10 − ${n}`, 2 * (10 - n)]
        : [`double de 9 − ${n} (${2 * (9 - n)}) + ${v}`, 2 * (9 - n) + v],
  4: (n, v, first, last) =>
    last
      ? [`moitié de ${v} (${half(v)}) − 1`, half(v) - 1]
      : [
          signed([`${first ? 10 : 9} − ${n}`, plusFive(n), halfText(v, first)]),
          (first ? 10 : 9) - n + odd5(n) + half(v),
        ],
  3: (n, v, first, last) =>
    last
      ? [`moitié de ${v} (${half(v)}) − 2`, half(v) - 2]
      : [
          signed([
            `double de ${first ? 10 : 9} − ${n} (${2 * ((first ? 10 : 9) - n)})`,
            plusFive(n),
            halfText(v, first),
          ]),
          2 * ((first ? 10 : 9) - n) + odd5(n) + half(v),
        ],
};
function runSimple(m) {
  return ([x]) => {
    const d = [0, ...digitsOf(x)],
      w = writer(),
      end = d.length - 1;
    for (let i = end; i >= 0; i--) {
      const [sum, value] = SIMPLE[m](d[i], i === end ? 0 : d[i + 1], i === end, i === 0);
      w.put([i], sum, value, i === 0, { by: i === end ? [] : [i + 1] });
    }
    return { head: `${fmt(x)} × ${m}`, d, m: digitsOf(m), steps: w.steps, ans: [x * m] };
  };
}
const simpleLesson = (id, m, t, read) => ({
  id,
  t,
  read,
  gen: (k) => [numberOf(grow(k, 2, 5))],
  run: runSimple(m),
  free: [["Ton nombre", 12]],
});

/* ---------- 2. méthode directe : les paires ---------- */
function runDirect([x, y]) {
  const a = digitsOf(x),
    b = digitsOf(y),
    d = [...b.map(() => 0), ...a],
    w = writer(),
    columns = a.length + b.length;
  for (let c = 0; c < columns; c++) {
    const pairs = [];
    for (let j = 0; j < b.length; j++) {
      const i = c - j;
      if (i >= 0 && i < a.length) pairs.push([a.length - 1 - i, b.length - 1 - j]);
    }
    const sum = pairs.map(([i, j]) => `${a[i]}×${b[j]}`).join(" + ") || "0",
      value = pairs.reduce((s, [i, j]) => s + a[i] * b[j], 0);
    w.put(
      pairs.map(([i]) => i + b.length),
      sum,
      value,
      c === columns - 1,
      { mon: pairs.map(([, j]) => j) },
    );
  }
  return { head: `${fmt(x)} × ${fmt(y)}`, d, m: b, steps: w.steps, ans: [x * y] };
}

/* ---------- 3. unités et dizaines : les deux doigts ---------- */
function runTwoFinger([x, y]) {
  const a = digitsOf(x),
    b = digitsOf(y),
    d = [...b.map(() => 0), ...a],
    w = writer(),
    at = (i) => (i >= 0 && i < a.length ? a[a.length - 1 - i] : null),
    columns = a.length + b.length;
  for (let c = 0; c < columns; c++) {
    const parts = [],
      on = new Set(),
      mon = [];
    let value = 0;
    for (let j = 0; j < b.length; j++) {
      const m = b[b.length - 1 - j],
        u = at(c - j),
        t = at(c - j - 1);
      if (u === null && t === null) continue;
      mon.push(b.length - 1 - j);
      if (u !== null) {
        parts.push(`U(${u}×${m}) ${(u * m) % 10}`);
        value += (u * m) % 10;
        on.add(d.length - 1 - (c - j));
      }
      if (t !== null) {
        parts.push(`D(${t}×${m}) ${Math.floor((t * m) / 10)}`);
        value += Math.floor((t * m) / 10);
        on.add(d.length - 1 - (c - j - 1));
      }
    }
    w.put([...on], parts.join(" + ") || "0", value, c === columns - 1, { mon });
  }
  return { head: `${fmt(x)} × ${fmt(y)}`, d, m: b, steps: w.steps, ans: [x * y] };
}

/* ---------- 4. contrôles par 9 et par 11 ---------- */
const chain9 = (x) =>
  `${digitsOf(x).join(" + ")} = ${digitsOf(x).reduce((a, b) => a + b, 0)}, reste ${digitRoot(x)}`;
function runCheck(rest, explain, name) {
  return ([x, y, shown]) => {
    if (y === undefined)
      return {
        head: `Reste de ${fmt(x)}`,
        steps: [{ say: explain(x) + "." }],
        ans: [rest(x)],
        lab: ["Reste"],
      };
    const left = rest(rest(x) * rest(y)),
      ok = left === rest(shown);
    return {
      head: `${fmt(x)} × ${fmt(y)} = ${fmt(shown)} ?`,
      steps: [
        { say: `${fmt(x)} : ${explain(x)}.` },
        { say: `${fmt(y)} : ${explain(y)}.` },
        {
          say: `${rest(x)} × ${rest(y)} = ${rest(x) * rest(y)}, donc le résultat doit avoir pour reste ${left}.`,
        },
        {
          say: `${fmt(shown)} : ${explain(shown)}. ${ok ? "Les restes sont égaux." : "Les restes diffèrent : il y a une erreur."}`,
        },
      ],
      ans: [ok ? "Accepté" : "Faux"],
      choices: ["Accepté", "Faux"],
      note: name,
    };
  };
}
/* Une question sur deux : vrai produit ou produit faussé d'une façon que le contrôle peut voir. */
function genCheck(rest) {
  return (k) => {
    if (k < 4) return [numberOf(3 + k)];
    const x = numberOf(3),
      y = numberOf(2);
    let shown = x * y;
    if (rnd(2))
      do shown = x * y + pick([1, 2, 10, 20, 100, -1, -10, 300]);
      while (rest(shown) === rest(x * y));
    return [x, y, shown];
  };
}
const explain11 = (x) => {
  const d = digitsOf(x).reverse(),
    a = d.filter((_, i) => !(i % 2)),
    b = d.filter((_, i) => i % 2),
    s = (l) => l.reduce((p, q) => p + q, 0);
  return `(${a.join(" + ")}) − (${b.join(" + ") || 0}) = ${s(a) - s(b)}, reste ${eleven(x)}`;
};

/* ---------- 5. addition ---------- */
const PLACES = ["unités", "dizaines", "centaines", "milliers", "dizaines de mille"];
function tickColumn(list) {
  let run = 0,
    ticks = 0;
  const path = list.map((d) => {
    run += d;
    if (run < 11) return String(run);
    run -= 11;
    ticks++;
    return `${run + 11} → ${run}✓`;
  });
  return { run, ticks, path };
}
const columnTable = (rows) =>
  `<span class="add">${rows.map((r) => `<span>${esc(r)}</span>`).join("")}</span>`;
function runAddition(list) {
  const width = Math.max(...list.map((x) => String(x).length)),
    rows = list.map((x) => digitsOf(String(x).padStart(width, "0"))),
    cols = range(width).map((c) => tickColumn(rows.map((r) => r[c]))),
    steps = cols.map((c, i) => ({
      say: `Colonne des ${PLACES[width - 1 - i]} : ${c.path.join(", ")}. Total ${c.run}, coches ${c.ticks}.`,
    }));
  let carry = 0,
    out = "";
  for (let i = width - 1; i >= 0; i--) {
    const t = cols[i].run + cols[i].ticks + (cols[i + 1]?.ticks || 0) + carry;
    const right = cols[i + 1] ? ` + coches de droite ${cols[i + 1].ticks}` : "";
    carry = Math.floor(t / 10);
    out = (t % 10) + out;
    steps.push({
      say: `Réponse, ${PLACES[width - 1 - i]} : total ${cols[i].run} + coches ${cols[i].ticks}${right} = ${t} avec la retenue. J'écris ${t % 10}${carry ? `, je retiens ${carry}` : ""}.`,
      out,
    });
  }
  const front = cols[0].ticks + carry;
  if (front)
    steps.push({ say: `Devant : coches ${cols[0].ticks} + retenue ${carry} = ${front}.`, out: front + out });
  return { head: columnTable(list.map(String)), steps, ans: [list.reduce((a, b) => a + b, 0)] };
}
function runColumnCheck([...column]) {
  const run = column.pop(),
    ticks = column.pop(),
    left = column.reduce((a, b) => a + b, 0) % 9,
    right = (run + 2 * ticks) % 9,
    ok = left === right;
  return {
    head: `${columnTable(column.map(String))}<small>Total ${run}, coches ${ticks} ?</small>`,
    steps: [
      {
        say: `La colonne : ${column.join(" + ")} = ${column.reduce((a, b) => a + b, 0)}, reste ${left} par 9.`,
      },
      { say: `La table : total ${run} + 2 × ${ticks} coches = ${run + 2 * ticks}, reste ${right} par 9.` },
      {
        say: ok
          ? "Les deux restes sont égaux : la colonne est acceptée."
          : "Les restes diffèrent : refais seulement cette colonne.",
      },
    ],
    ans: [ok ? "Accepté" : "Faux"],
    choices: ["Accepté", "Faux"],
  };
}
function genColumn() {
  const column = range(5 + rnd(3)).map(() => rnd(10)),
    { run, ticks } = tickColumn(column);
  // Un faux total doit avoir un autre reste par 9, sinon le contrôle ne peut pas le voir.
  const wrong = pick(range(11).filter((x) => x % 9 !== run % 9));
  return [...column, ticks, rnd(2) ? run : wrong];
}

/* ---------- 6. division ---------- */
function runSimpleDivision([n, d]) {
  const steps = [
    {
      say: `Table du diviseur, en ajoutant ${d} à chaque fois : ${range(9)
        .map((i) => `${i + 1} → ${d * (i + 1)}`)
        .join(", ")}. Contrôle : la ligne 10 doit donner ${d * 10}.`,
    },
  ];
  let rest = 0,
    out = "";
  for (const c of digitsOf(n)) {
    const part = rest * 10 + c,
      q = Math.floor(part / d);
    if (q || out) {
      out += q;
      steps.push({
        say: q
          ? `${part} : le plus grand multiple possible est ${q * d}, donc ${q}. Il reste ${part - q * d}.`
          : `${part} est plus petit que ${d} : j'écris 0.`,
        out,
      });
    }
    rest = part - q * d;
  }
  return {
    head: `${fmt(n)} ÷ ${fmt(d)}`,
    steps,
    ans: [Math.floor(n / d), n % d],
    lab: ["Quotient", "Reste"],
  };
}
/* Division rapide : le dividende partiel est toujours « le reste jusqu'ici ». */
function runFastDivision([n, d]) {
  const D3 = digitsOf(n),
    [a, b, c = null] = digitsOf(d),
    q = Math.floor(n / d),
    tail = c === null ? 1 : 2,
    steps = [];
  let i = D3[0] >= a ? 1 : 2,
    part = +D3.slice(0, i).join(""),
    out = "",
    done = 0,
    before = 0;
  steps.push({ say: `Je commence avec ${part}, que je diviserai par ${a}, premier chiffre du diviseur.` });
  for (; i <= D3.length - tail; i++) {
    const place = 10 ** (D3.length - tail - i),
      digit = Math.floor(q / place) - done * 10,
      guess = Math.min(9, Math.floor(part / a)),
      nt = a * digit + Math.floor((b * digit) / 10),
      work = (part - nt) * 10 + D3[i],
      u = ((b * digit) % 10) + (c === null ? 0 : Math.floor((c * digit) / 10) + ((c * before) % 10));
    const why =
      c === null
        ? `unités de ${b}×${digit}, soit ${u}`
        : `unités de ${b}×${digit} (${(b * digit) % 10}), dizaines de ${c}×${digit} (${Math.floor((c * digit) / 10)})${out ? `, unités de ${c}×${before} (${(c * before) % 10})` : ""}, soit ${u}`;
    out += digit;
    steps.push({
      say: `${part} ÷ ${a} donne ${guess}${guess === digit ? "" : `. C'est trop grand, la soustraction bloquerait : je descends à ${digit}`}. J'enlève ${a}×${digit} + dizaines de ${b}×${digit} = ${nt} : ${part} − ${nt} = ${part - nt}. J'abaisse ${D3[i]} : ${work}. J'enlève ${why} : il reste ${work - u}.`,
      out: String(+out),
    });
    part = work - u;
    done = done * 10 + digit;
    before = digit;
  }
  if (c !== null) {
    const last = D3[D3.length - 1],
      u = (c * before) % 10;
    steps.push({
      say: `Zone du reste : j'abaisse ${last}, ce qui fait ${part * 10 + last}. J'enlève les unités de ${c}×${before}, soit ${u} : ${part * 10 + last - u}.`,
      out: String(q),
    });
    part = part * 10 + last - u;
  }
  steps.push({ say: `Quotient ${q}, reste ${part}.`, out: String(q) });
  return { head: `${fmt(n)} ÷ ${fmt(d)}`, steps, ans: [q, part], lab: ["Quotient", "Reste"] };
}
const genDivision = (small, big, size) => () => {
  const d = small + rnd(big - small),
    q = numberOf(size);
  return [d * q + rnd(d), d];
};

/* ---------- 7. carrés et racines ---------- */
function runSquare([x]) {
  const d = digitsOf(x),
    w = writer();
  if (d.length === 1)
    return { head: `${x}²`, steps: [{ say: `${x} × ${x} = ${x * x}.`, out: x * x }], ans: [x * x] };
  if (d.length === 2 && d[1] === 5) {
    const f = d[0] * (d[0] + 1);
    return {
      head: `${x}²`,
      steps: [
        { say: "Le nombre finit par 5 : le carré finit par 25.", out: "25" },
        { say: `Devant : ${d[0]} × le chiffre suivant ${d[0] + 1} = ${f}.`, out: f + "25" },
      ],
      ans: [x * x],
    };
  }
  if (d.length === 2 && d[0] === 5)
    return {
      head: `${x}²`,
      steps: [
        {
          say: `Le nombre commence par 5. Fin : ${d[1]} × ${d[1]} = ${pad(d[1] ** 2)}, sur deux chiffres.`,
          out: pad(d[1] ** 2),
        },
        { say: `Devant : 25 + ${d[1]} = ${25 + d[1]}.`, out: 25 + d[1] + pad(d[1] ** 2) },
      ],
      ans: [x * x],
    };
  const [a, b, c] = d;
  const parts =
    d.length === 2
      ? [
          [`${b} × ${b}`, b * b],
          [`double de ${a}×${b}`, 2 * a * b],
          [`${a} × ${a}`, a * a],
        ]
      : [
          [`${c} × ${c}`, c * c],
          [`double de ${b}×${c}`, 2 * b * c],
          [`double de ${a}×${c} (${2 * a * c}) + ${b}×${b} (${b * b})`, 2 * a * c + b * b],
          [`double de ${a}×${b}`, 2 * a * b],
          [`${a} × ${a}`, a * a],
        ];
  parts.forEach(([say, v], i) =>
    w.put([], say + (say.includes("(") ? "" : ` (${v})`), v, i === parts.length - 1),
  );
  return { head: `${x}²`, steps: w.steps, ans: [x * x] };
}
function runRoot([n]) {
  const s = String(n),
    even = s.length % 2 ? "0" + s : s,
    blocks = even.match(/../g).map(Number),
    root = Math.floor(Math.sqrt(n) + 1e-9),
    r = digitsOf(root),
    steps = [
      {
        say: `Par tranches de deux chiffres en partant de la droite : ${blocks.map((b, i) => (i ? pad(b) : b)).join(" / ")}. La racine aura ${blocks.length} chiffres.`,
      },
      {
        say: `Plus grand carré dans ${blocks[0]} : ${r[0]} × ${r[0]} = ${r[0] ** 2}. Il reste ${blocks[0] - r[0] ** 2}.`,
        out: String(r[0]),
      },
    ];
  let found = r[0],
    rest = blocks[0] - r[0] ** 2;
  for (let i = 1; i < blocks.length; i++) {
    const next = r[i],
      guess = Math.min(9, Math.floor((rest * 5) / found)),
      now = rest * 100 + blocks[i],
      off = 2 * found * next * 10 + next * next;
    steps.push({
      say: `Moitié de ${rest}, avec un zéro : ${rest * 5}. Divisé par ${found} : environ ${guess}${guess === next ? "" : `. L'essai montre que ${next} est le bon chiffre`}. J'abaisse ${pad(blocks[i])} : ${now}. J'enlève le double de ${found}×${next}, décalé d'un rang (${2 * found * next * 10}), et ${next}×${next} (${next * next}) : il reste ${now - off}.`,
      out: String(found * 10 + next),
    });
    rest = now - off;
    found = found * 10 + next;
  }
  steps.push({
    say: `Racine ${root}, reste ${rest}. Le reste doit être au plus le double de la racine (${2 * root}) : c'est bon.`,
    out: String(root),
  });
  return { head: `√${fmt(n)}`, steps, ans: [root, rest], lab: ["Racine", "Reste"] };
}

/* ---------- 0. les gestes de base ---------- */
const GESTURES = [
  [
    "Moitié de",
    half,
    (d) =>
      d % 2 ? `${d} est impair : on oublie la virgule, ${half(d)}` : `la moitié de ${d} est ${half(d)}`,
  ],
  ["Double de", (d) => 2 * d, (d) => `${d} + ${d} = ${2 * d}`],
  ["10 moins", (d) => 10 - d, (d) => `10 − ${d} = ${10 - d}`],
  ["9 moins", (d) => 9 - d, (d) => `9 − ${d} = ${9 - d}`],
];
function runGesture([g1, d]) {
  const [name, f, why] = GESTURES[g1];
  return { head: `${name} ${d}`, steps: [{ say: why(d) + ".", out: String(f(d)) }], ans: [f(d)] };
}

const TRACHTENBERG = [
  {
    id: "gestes",
    t: "Les gestes de base",
    read: `<p>Jakow Trachtenberg, ingénieur, a mis au point sa méthode de tête pendant qu'il était prisonnier des nazis. Son idée : remplacer les tables par quelques gestes très simples, toujours les mêmes, faits de droite à gauche.</p>
<h3>Le voisin</h3><p>Le <b>voisin</b> d'un chiffre est celui juste à sa droite. Dans 4 7 2, le voisin de 4 est 7, celui de 7 est 2. Le dernier chiffre n'a pas de voisin : on compte 0.</p>
<h3>La petite moitié</h3><p>La moitié se prend toujours sans virgule : moitié de 6 = 3, de 7 = 3, de 1 = 0. Ne calcule pas, reconnais.</p>
<h3>Le zéro devant</h3><p>On écrit un 0 devant le nombre. Il rappelle qu'il reste une dernière étape à gauche.</p>
<h3>La retenue</h3><p>Avec ces gestes, elle dépasse rarement 2. On la marque d'un point au lieu d'un chiffre.</p>
<p>Pour chaque règle, regarde le chiffre et dis tout de suite le résultat, sans réciter la phrase. Cette première leçon entraîne ce réflexe.</p>`,
    gen: () => [rnd(4), rnd(10)],
    run: runGesture,
    n: 20,
  },
  simpleLesson(
    "x11",
    11,
    "Multiplier par 11",
    `<p>La règle la plus courte : <b>chaque chiffre plus son voisin</b>.</p><ol><li>Le dernier chiffre se recopie, car il n'a pas de voisin.</li><li>Chaque chiffre suivant s'ajoute à son voisin.</li><li>Sous le zéro de devant : 0 plus son voisin, donc le premier chiffre.</li></ol><p>Avec 52 : j'écris 2, puis 5 + 2 = 7, puis 5. Résultat 572.</p><p>Si une somme atteint 10, écris le chiffre des unités et garde 1 pour l'étape suivante.</p>`,
  ),
  simpleLesson(
    "x12",
    12,
    "Multiplier par 12",
    `<p><b>Double chaque chiffre et ajoute son voisin.</b></p><p>Avec 34 : double de 4 = 8. Double de 3 plus 4 = 10, j'écris 0, je retiens 1. Sous le zéro : 0 + 3 + 1 = 4. Résultat 408.</p><p>Dis le double sans le calculer : vois 7, pense 14. Puis ajoute le voisin d'un seul coup.</p>`,
  ),
  simpleLesson(
    "x6",
    6,
    "Multiplier par 6",
    `<p><b>Le chiffre, plus la moitié du voisin, plus 5 si le chiffre est impair.</b></p><p>C'est le chiffre qu'on traite qui doit être impair, pas le voisin. C'est l'erreur la plus fréquente.</p><p>Avec 73 : 3 est impair, 3 + 5 = 8. 7 est impair, 7 + 5 + moitié de 3 (1) = 13, j'écris 3, je retiens 1. Sous le zéro : 0 + moitié de 7 (3) + 1 = 4. Résultat 438.</p>`,
  ),
  simpleLesson(
    "x7",
    7,
    "Multiplier par 7",
    `<p><b>Le double du chiffre, plus la moitié du voisin, plus 5 si le chiffre est impair.</b></p><p>C'est la règle du 6, avec le double au départ.</p><p>Avec 45 : 5 est impair, double 10 + 5 = 15, j'écris 5, je retiens 1. Double de 4 = 8, plus moitié de 5 (2), plus 1 = 11, j'écris 1, je retiens 1. Sous le zéro : moitié de 4 (2) + 1 = 3. Résultat 315.</p>`,
  ),
  simpleLesson(
    "x5",
    5,
    "Multiplier par 5",
    `<p><b>La moitié du voisin, plus 5 si le chiffre est impair.</b> Le chiffre lui-même n'est pas compté : on regarde seulement s'il est pair ou impair.</p><p>Avec 86 : 6 est pair et n'a pas de voisin, j'écris 0. 8 est pair, moitié de 6 = 3. Sous le zéro, moitié de 8 = 4. Résultat 430.</p><p>Il n'y a jamais de retenue : tu peux même écrire de gauche à droite.</p>`,
  ),
  simpleLesson(
    "x9",
    9,
    "Multiplier par 9",
    `<p>Un nouveau geste : la soustraction éclair.</p><ol><li>Dernier chiffre : <b>ôte-le de 10</b>.</li><li>Chiffres du milieu : <b>ôte-les de 9 et ajoute le voisin</b>.</li><li>Sous le zéro : <b>le voisin moins 1</b>.</li></ol><p>Avec 64 : 10 − 4 = 6. 9 − 6 + 4 = 7. Devant, 6 − 1 = 5. Résultat 576.</p>`,
  ),
  simpleLesson(
    "x8",
    8,
    "Multiplier par 8",
    `<p>Comme pour 9, mais on double ce qu'on obtient par soustraction.</p><ol><li>Dernier chiffre : ôte-le de 10, puis double.</li><li>Milieu : ôte-le de 9, double, ajoute le voisin.</li><li>Sous le zéro : le voisin moins 2.</li></ol><p>Avec 57 : 10 − 7 = 3, double 6. 9 − 5 = 4, double 8, plus 7 = 15, j'écris 5, je retiens 1. Devant : 5 − 2 + 1 = 4. Résultat 456.</p><p>On double seulement la soustraction, jamais le voisin.</p>`,
  ),
  simpleLesson(
    "x4",
    4,
    "Multiplier par 4",
    `<p>La règle du 9 et celle de la moitié se rejoignent.</p><ol><li>Dernier chiffre : ôte-le de 10, plus 5 s'il est impair.</li><li>Milieu : ôte-le de 9, ajoute la moitié du voisin, plus 5 si le chiffre est impair.</li><li>Sous le zéro : la moitié du voisin, moins 1.</li></ol><p>Avec 62 : 10 − 2 = 8. 9 − 6 + moitié de 2 (1) = 4. Devant : moitié de 6 (3) − 1 = 2. Résultat 248.</p><p>Si tu connais déjà ta table de 4, garde-la. Cette leçon sert surtout à assouplir les gestes.</p>`,
  ),
  simpleLesson(
    "x3",
    3,
    "Multiplier par 3, et par 2",
    `<p>Pour 3, c'est la règle du 8 avec la moitié du voisin.</p><ol><li>Dernier chiffre : ôte-le de 10, double, plus 5 s'il est impair.</li><li>Milieu : ôte-le de 9, double, ajoute la moitié du voisin, plus 5 si le chiffre est impair.</li><li>Sous le zéro : la moitié du voisin, moins 2.</li></ol><p>Avec 84 : 10 − 4 = 6, double 12, j'écris 2, je retiens 1. 9 − 8 = 1, double 2, plus moitié de 4 (2), plus 1 = 5. Devant : moitié de 8 (4) − 2 = 2. Résultat 252.</p><p>Pour 2, double chaque chiffre, sans regarder le voisin. Pour 1, recopie. Pour 0, tout devient 0.</p>`,
  ),
  {
    id: "melange",
    t: "Toutes les règles mélangées",
    read: `<p>En vrai, le multiplicateur change à chaque calcul. Ici, tu dois choisir la bonne règle aussitôt.</p>
<div class="tbl"><table><tr><th>×</th><th>Dernier</th><th>Milieu</th><th>Devant</th></tr><tr><td>11</td><td>n</td><td>n + v</td><td>v</td></tr><tr><td>12</td><td>2n</td><td>2n + v</td><td>v</td></tr><tr><td>5</td><td>★</td><td>½v ★</td><td>½v</td></tr><tr><td>6</td><td>n ★</td><td>n + ½v ★</td><td>½v</td></tr><tr><td>7</td><td>2n ★</td><td>2n + ½v ★</td><td>½v</td></tr><tr><td>9</td><td>10 − n</td><td>9 − n + v</td><td>v − 1</td></tr><tr><td>8</td><td>2(10 − n)</td><td>2(9 − n) + v</td><td>v − 2</td></tr><tr><td>4</td><td>10 − n ★</td><td>9 − n + ½v ★</td><td>½v − 1</td></tr><tr><td>3</td><td>2(10 − n) ★</td><td>2(9 − n) + ½v ★</td><td>½v − 2</td></tr></table></div>
<p>n = le chiffre, v = son voisin, ½v = la petite moitié du voisin, ★ = plus 5 si n est impair.</p><p>Remarque les familles : 5, 6, 7 prennent la moitié du voisin ; 8 et 9 soustraient ; 3 et 4 font les deux.</p>`,
    gen: (k) => [numberOf(grow(k, 3, 6)), pick([3, 4, 5, 6, 7, 8, 9, 11, 12])],
    run: ([x, m]) => runSimple(m)([x]),
  },
  {
    id: "direct2",
    t: "Méthode directe : deux chiffres par deux chiffres",
    read: `<p>On passe à tous les nombres. La méthode directe donne le résultat sur une seule ligne, sans produits intermédiaires.</p>
<p>Prenons 23 × 14.</p><ol><li><b>Les derniers ensemble</b> : 3 × 4 = 12, j'écris 2, je retiens 1.</li><li><b>La croix</b> : 2 × 4 et 3 × 1, donc 8 + 3 + 1 = 12, j'écris 2, je retiens 1.</li><li><b>Les premiers ensemble</b> : 2 × 1 + 1 = 3.</li></ol><p>Résultat : 322.</p>
<p>Dans la croix, une paire est à l'extérieur (2 et 4) et l'autre à l'intérieur (3 et 1). Ajoute la seconde à la première sans la redire : « 8, 11, 12 ».</p>`,
    gen: (k) => (k < 3 ? [11 + rnd(23), 11 + rnd(12)] : [numberOf(2), numberOf(2)]),
    run: runDirect,
    free: [
      ["Premier nombre", 2],
      ["Second nombre", 2],
    ],
  },
  {
    id: "direct3",
    t: "Méthode directe : un long nombre par deux chiffres",
    read: `<p>La croix se déplace simplement vers la gauche, d'un chiffre à la fois.</p>
<p>Écris autant de zéros devant que le multiplicateur a de chiffres : deux ici. Puis, pour chaque chiffre de la réponse :</p><ul><li>le dernier chiffre du multiplicateur touche le chiffre au-dessus de la case à écrire ;</li><li>le premier chiffre du multiplicateur touche son voisin de droite.</li></ul><p>Avec 312 × 21 : 2×1 = 2. Puis 1×1 + 2×2 = 5. Puis 3×1 + 1×2 = 5. Puis 3×2 = 6. Résultat 6 552.</p>
<p>Zéros à la fin ? Mets-les de côté, calcule, puis remets-les tous. 230 × 1 400 : 23 × 14 = 322, et trois zéros : 322 000.</p>`,
    gen: (k) => [numberOf(grow(k, 3, 5)), numberOf(2)],
    run: runDirect,
    free: [
      ["Long nombre", 9],
      ["Multiplicateur", 2],
    ],
  },
  {
    id: "direct4",
    t: "Méthode directe : trois chiffres et plus",
    read: `<p>Avec un multiplicateur de trois chiffres, il y a jusqu'à trois paires par case. Elles se forment comme un éventail : quand un doigt recule vers la gauche dans le long nombre, l'autre avance vers la droite dans le multiplicateur.</p>
<p>Le nombre de paires monte puis redescend : 1, 2, 3, … 3, 2, 1. Compte-les : c'est le meilleur moyen de ne rien oublier.</p>
<p>La règle est la même pour quatre ou cinq chiffres. Seules les sommes à garder en tête grandissent. C'est pour cela que la leçon « deux doigts » existe : elle garde des sommes petites.</p>`,
    gen: (k) => [numberOf(k < 4 ? 3 : 4), numberOf(3)],
    run: runDirect,
    n: 5,
    free: [
      ["Long nombre", 8],
      ["Multiplicateur", 4],
    ],
  },
  {
    id: "neuf",
    t: "Vérifier par 9",
    read: `<p>Refaire le calcul est une mauvaise vérification : on refait souvent la même faute. Le contrôle par 9 suit un autre chemin.</p>
<h3>Le reste par 9</h3><p>Additionne les chiffres, puis recommence jusqu'à n'en avoir qu'un. 9 compte comme 0. Pour 5 847 : 5 + 8 + 4 + 7 = 24, puis 2 + 4 = 6.</p><p>Plus vite : barre les 9 et les groupes qui font 9. Dans 5 847, 5 et 4 s'en vont, reste 8 + 7 = 15, donc 6.</p>
<h3>Le contrôle</h3><p>Ce que tu fais aux nombres, fais-le à leurs restes. Pour 34 × 21 = 714 : 7 × 3 = 21, reste 3. Et 7 + 1 + 4 = 12, reste 3. Accepté.</p>
<p><b>Limite :</b> ce contrôle ne voit pas deux chiffres échangés (174 au lieu de 714), ni une erreur de 9. « Accepté » veut dire « très probablement juste ».</p>`,
    gen: genCheck(digitRoot),
    run: runCheck(digitRoot, chain9),
  },
  {
    id: "onze",
    t: "Vérifier par 11",
    read: `<p>Ce second contrôle voit les chiffres échangés, que le contrôle par 9 laisse passer.</p>
<p>Pars de la droite. Additionne un chiffre sur deux : 1er, 3e, 5e… Retire la somme des autres : 2e, 4e… Si le résultat est négatif, ajoute 11. S'il dépasse 10, retire 11.</p>
<p>Pour 2 738 : (8 + 7) − (3 + 2) = 10. Reste 10.</p><p>Pour 91 : 1 − 9 = −8, plus 11 = 3. Reste 3.</p>
<p>Puis, comme avec 9 : multiplie les restes et compare. Un calcul accepté par 9 et par 11 n'a presque aucune chance d'être faux.</p>`,
    gen: genCheck(eleven),
    run: runCheck(eleven, explain11),
  },
  {
    id: "doigts1",
    t: "Deux doigts : unités et dizaines",
    read: `<p>C'est le cœur de la méthode rapide. Un produit de deux chiffres a des <b>unités (U)</b> et des <b>dizaines (D)</b> : 7 × 8 = 56, U = 6, D = 5. Un petit produit prend un zéro : 2 × 3 = 06, U = 6, D = 0.</p>
<p>Pose deux doigts sur le nombre : l'un sur le chiffre, l'autre sur son voisin de droite. Chaque chiffre de la réponse vaut :</p><p><b>U du chiffre + D du voisin</b> (plus la retenue).</p>
<p>Avec 47 × 6 : 7×6 = 42, U = 2. Puis U de 4×6 (24) = 4, plus D de 7×6 = 4, donc 8. Devant : D de 4×6 = 2. Résultat 282.</p>
<p>La somme ne dépasse jamais 18 : la retenue vaut 0 ou 1. Regarde seulement la partie utile du produit, sans dire le nombre entier.</p>`,
    gen: (k) => [numberOf(grow(k, 2, 5)), 3 + rnd(7)],
    run: runTwoFinger,
    free: [
      ["Ton nombre", 12],
      ["Multiplicateur", 1],
    ],
  },
  {
    id: "doigts2",
    t: "Deux doigts : multiplicateur à deux chiffres",
    read: `<p>On réunit la croix de la méthode directe et la règle U + D.</p>
<p>Pour chaque case, le dernier chiffre du multiplicateur travaille sur la paire au-dessus (chiffre et voisin). Le premier chiffre du multiplicateur travaille sur la paire suivante, décalée d'un rang à droite. On ajoute les deux.</p>
<p>Avec 38 × 26 :</p><ol><li>U de 8×6 (48) = 8.</li><li>Avec 6 : U de 3×6 (18) = 8, D de 8×6 = 4. Avec 2 : U de 8×2 (16) = 6. Total 18, j'écris 8, je retiens 1.</li><li>Avec 6 : D de 3×6 = 1. Avec 2 : U de 3×2 = 6, D de 8×2 = 1. Total 8 + 1 = 9.</li><li>D de 3×2 = 0. Résultat 988.</li></ol>`,
    gen: (k) => [numberOf(grow(k, 2, 4)), numberOf(2)],
    run: runTwoFinger,
    free: [
      ["Long nombre", 9],
      ["Multiplicateur", 2],
    ],
  },
  {
    id: "doigts3",
    t: "Deux doigts : trois chiffres et plus",
    read: `<p>Un chiffre de plus au multiplicateur ajoute une paire de plus par case, encore décalée d'un rang à droite. Rien d'autre ne change.</p>
<p>Avance dans un ordre fixe : toujours le dernier chiffre du multiplicateur d'abord, puis celui d'avant, puis le premier. Garde un seul total en tête et ajoute-lui chaque morceau.</p>
<p>Objectif : écrire seulement la réponse. Commence en notant les totaux, puis cache-les.</p>`,
    gen: () => [numberOf(3), numberOf(3)],
    run: runTwoFinger,
    n: 5,
    free: [
      ["Long nombre", 8],
      ["Multiplicateur", 4],
    ],
  },
  {
    id: "addition",
    t: "Additionner sans dépasser 11",
    read: `<p>Une longue colonne fatigue parce que le total grossit. Ici, il reste toujours petit.</p>
<ol><li>Descends la colonne en additionnant. Dès que tu atteins 11 ou plus, <b>retire 11 et fais une coche</b>.</li><li>Sous la colonne, note le total final, puis le nombre de coches.</li><li>Tu peux commencer par n'importe quelle colonne.</li></ol>
<p>Pour retirer 11 vite : oublie le 1 de gauche et baisse l'autre chiffre de 1. 16 devient 5.</p>
<h3>La réponse en L</h3><p>De droite à gauche, pour chaque colonne : <b>total + coches + coches de la colonne de droite</b>. Pourquoi ? Une coche vaut 11, soit 1 ici et 1 dans la colonne de gauche.</p>`,
    gen: (k) => range(4 + Math.floor(k / 2)).map(() => numberOf(k < 2 ? 2 : 3 + rnd(2))),
    run: runAddition,
    n: 5,
  },
  {
    id: "colonne",
    t: "Vérifier une addition, colonne par colonne",
    read: `<p>Ce contrôle dit non seulement s'il y a une erreur, mais dans quelle colonne.</p>
<ol><li>Pour la colonne : additionne ses chiffres et garde le reste par 9.</li><li>Pour la table : prends le total, ajoute <b>deux fois</b> les coches, garde le reste par 9.</li><li>Les deux restes doivent être égaux.</li></ol><p>Deux fois, parce qu'une coche vaut 11 et que 11 laisse 2 quand on le divise par 9.</p>
<p>Exemple : 7, 8, 6. On passe par 7, 15 → 4 coche, 10. Total 10, une coche. Colonne : 21, reste 3. Table : 10 + 2 = 12, reste 3. Accepté.</p>`,
    gen: genColumn,
    run: runColumnCheck,
  },
  {
    id: "divsimple",
    t: "Diviser sans se tromper",
    read: `<p>La division simple n'utilise que des additions et des soustractions.</p>
<ol><li>Écris le diviseur, puis ajoute-le à lui-même jusqu'à 9 fois. Tu as sa table.</li><li>Vérifie : une dixième ligne doit donner le diviseur suivi d'un zéro.</li><li>À chaque étape, prends dans la table le plus grand nombre qui rentre. Son numéro est le chiffre de la réponse.</li><li>Soustrais, abaisse le chiffre suivant, recommence.</li></ol>
<p>Elle est parfaite pour un diviseur long, ou quand plusieurs divisions ont le même diviseur : la table sert à toutes.</p>`,
    gen: genDivision(13, 90, 3),
    run: runSimpleDivision,
    n: 5,
    free: [
      ["Dividende", 10],
      ["Diviseur", 4],
    ],
  },
  {
    id: "divrapide",
    t: "Division rapide : diviseur à deux chiffres",
    read: `<p>Ici, on écrit seulement la réponse et quelques petits nombres. On n'a jamais à diviser par plus qu'un chiffre.</p>
<p>Pour 1 736 ÷ 56, le premier chiffre du diviseur est 5.</p><ol><li>Je pars de 17. 17 ÷ 5 = <b>3</b>.</li><li>J'enlève « nombre et dizaines » : 5×3, plus les dizaines de 6×3 (18), donc 15 + 1 = 16. Reste 1.</li><li>J'abaisse 3 : 13. J'enlève les unités de 6×3, soit 8 : 5.</li><li>5 ÷ 5 = <b>1</b>. J'enlève 5×1 + 0 = 5, reste 0. J'abaisse 6, j'enlève 6 : reste 0.</li></ol><p>Réponse 31, reste 0.</p>
<h3>Si ça bloque</h3><p>Une soustraction impossible veut dire que ton chiffre est trop grand : baisse-le de 1.</p><p>Si le second chiffre du diviseur est 8 ou 9, divise plutôt par le premier plus 1 : pour 39, divise par 4. Tu corrigeras moins souvent. Mais si le nombre obtenu ensuite égale ou dépasse le diviseur, ton chiffre était trop petit : monte-le de 1.</p>`,
    gen: (k) => genDivision(21, 99, k < 2 ? 2 : 3)(),
    run: runFastDivision,
    n: 5,
    free: [
      ["Dividende", 10],
      ["Diviseur, 2 chiffres", 2],
    ],
  },
  {
    id: "divrapide3",
    t: "Division rapide : diviseur à trois chiffres",
    read: `<p>Avec un diviseur a b c, la première soustraction ne change pas : elle utilise a et b. La seconde s'enrichit. J'enlève :</p><ul><li>les unités de b × le nouveau chiffre ;</li><li>les dizaines de c × le nouveau chiffre ;</li><li>les unités de c × le chiffre d'avant.</li></ul>
<h3>La zone du reste</h3><p>Sépare d'un trait les deux derniers chiffres du dividende. La réponse est complète quand tu atteins ce trait. Après lui, tu abaisses le dernier chiffre et tu enlèves seulement les unités de c × le dernier chiffre de la réponse.</p>
<p>Pour vérifier : reste par 9 du quotient × reste du diviseur + reste du reste = reste du dividende.</p><p>Suis d'abord deux ou trois exemples pas à pas.</p>`,
    gen: genDivision(210, 990, 3),
    run: runFastDivision,
    n: 5,
    free: [
      ["Dividende", 10],
      ["Diviseur, 3 chiffres", 3],
    ],
  },
  {
    id: "carre2",
    t: "Carré d'un nombre à deux chiffres",
    read: `<h3>Deux cas instantanés</h3><p><b>Il finit par 5</b> : le carré finit par 25. Devant, le premier chiffre fois le suivant. 85² : 8 × 9 = 72, donc 7 225.</p><p><b>Il commence par 5</b> : la fin est le carré du dernier chiffre, sur deux chiffres. Devant, 25 plus ce chiffre. 57² : 32 et 49, donc 3 249.</p>
<h3>Le cas général</h3><p>Trois morceaux, de droite à gauche : le carré du dernier, <b>le double du produit des deux</b>, le carré du premier.</p><p>Avec 43 : 3×3 = 9. Double de 4×3 = 24, j'écris 4, je retiens 2. 4×4 + 2 = 18. Résultat 1 849.</p><p>L'oubli classique est le double du milieu.</p>`,
    gen: (k) => [k < 2 ? 15 + 10 * rnd(9) : k < 4 ? 51 + rnd(9) : 11 + rnd(88)],
    run: runSquare,
    free: [["Ton nombre", 2]],
  },
  {
    id: "carre3",
    t: "Carré d'un nombre à trois chiffres",
    read: `<p>Pour un nombre a b c, il y a cinq morceaux, de droite à gauche :</p><ol><li>c × c</li><li>double de b × c</li><li>double de a × c, plus b × b</li><li>double de a × b</li><li>a × a</li></ol>
<p>Le morceau du milieu est le plus grand : c'est là que les deux bouts du nombre se rencontrent.</p><p>Avec 213 : 9. Double de 3 = 6. Double de 6 plus 1 = 13, j'écris 3, je retiens 1. Double de 2 = 4, plus 1 = 5. 4. Résultat 45 369.</p>`,
    gen: () => [numberOf(3)],
    run: runSquare,
    free: [["Ton nombre", 3]],
  },
  {
    id: "racine2",
    t: "Racine carrée à deux chiffres",
    read: `<p>Chercher la racine de 1 156, c'est chercher le nombre qui, multiplié par lui-même, donne 1 156.</p>
<ol><li>Sépare les chiffres <b>par deux en partant de la droite</b> : 11 / 56. Deux tranches, donc deux chiffres.</li><li>Plus grand carré dans 11 : 3 × 3 = 9. Premier chiffre <b>3</b>, reste 2.</li><li>Prends la moitié du reste avec un zéro : 10. Divise par 3 : environ 3.</li><li>Essaie 3 : j'abaisse 56, ce qui fait 256. J'enlève le double de 3×3, décalé d'un rang, soit 180, puis 3×3 = 9 : reste 67.</li><li>67 dépasse le double de 33 : le chiffre est trop petit. Avec <b>4</b> : 240 + 16 = 256, reste 0.</li></ol><p>Racine : 34.</p>
<p>Deux garde-fous : une soustraction impossible, baisse le chiffre ; un reste plus grand que le double de la racine, monte-le.</p>`,
    gen: (k) => {
      const r = 12 + rnd(87);
      return [r * r + (k < 4 ? 0 : rnd(2 * r + 1))];
    },
    run: runRoot,
    n: 5,
    free: [["Ton nombre, 3 ou 4 chiffres", 4]],
  },
  {
    id: "racine3",
    t: "Racine carrée à trois chiffres et plus",
    read: `<p>Un nombre de cinq ou six chiffres a une racine de trois chiffres. La même boucle recommence avec la tranche suivante :</p><ol><li>moitié du reste, avec un zéro ;</li><li>divise par la racine déjà trouvée ;</li><li>abaisse deux chiffres ;</li><li>enlève le double de (racine trouvée × nouveau chiffre), décalé d'un rang, puis le carré du nouveau chiffre.</li></ol>
<p>Si la moitié tombe entre deux, garde le demi : la moitié de 5 avec un zéro fait 25.</p><p>Vérifie par 9 : carré du reste de la racine, plus le reste, égale le reste du nombre.</p>
<p>La disposition est plus simple que dans le livre de la méthode ; les résultats sont les mêmes.</p>`,
    gen: () => {
      const r = 110 + rnd(880);
      return [r * r + rnd(3) * rnd(r)];
    },
    run: runRoot,
    n: 5,
    free: [["Ton nombre", 8]],
  },
  {
    id: "pourquoi",
    t: "Pourquoi ça marche",
    read: `<p>Comprendre la raison t'évite d'oublier les règles : tu peux les retrouver seul.</p>
<h3>11 et 12</h3><p>Multiplier par 11, c'est faire 10 fois le nombre, plus 1 fois. Dix fois, c'est tout décaler d'un rang : chaque chiffre reçoit donc son voisin. Pour 12, c'est 10 fois plus 2 fois, donc le double plus le voisin.</p>
<h3>5, 6 et 7</h3><p>5, c'est la moitié de 10. On décale, puis on prend la moitié : la moitié du voisin. Un chiffre impair laisse une demi-dizaine, qui vaut 5 dans la case à droite : voilà le « plus 5 ». Ensuite 6 = 5 + 1 ajoute le chiffre, et 7 = 5 + 2 ajoute son double.</p>
<h3>9, 8, 4 et 3</h3><p>9 = 10 − 1, 8 = 10 − 2, 4 = 5 − 1, 3 = 5 − 2. Au lieu de soustraire, on ajoute ce qui manque à 9, et à 10 pour le dernier chiffre. On a compté 1 ou 2 de trop tout devant : on les retire à la fin.</p>
<h3>Les contrôles</h3><p>10, 100, 1 000 laissent tous 1 quand on les divise par 9. Un nombre et la somme de ses chiffres ont donc le même reste. Divisé par 11, 10 vaut −1 et 100 vaut 1 : d'où l'alternance plus, moins.</p>
<h3>Les carrés</h3><p>(a + b)² = a² + 2ab + b². Les trois morceaux du carré sont là, chacun à son rang.</p>`,
    quiz: [
      [
        "D'où vient le « plus 5 » d'un chiffre impair ?",
        "D'une demi-dizaine",
        "D'une retenue oubliée",
        "De la table de 5",
      ],
      ["Multiplier par 7, c'est faire…", "5 fois plus 2 fois", "10 fois moins 3 fois", "6 fois plus 2 fois"],
      [
        "Pourquoi retire-t-on 1 devant dans la règle du 9 ?",
        "On a ajouté des compléments à 9",
        "Pour compenser la retenue",
        "Parce que 9 est impair",
      ],
      ["Dans (a + b)², quel morceau oublie-t-on souvent ?", "2ab", "a²", "b²"],
      ["Quel reste 100 laisse-t-il, divisé par 9 ?", "1", "0", "10"],
    ],
  },
  {
    id: "examen",
    t: "Examen final",
    read: `<p>Dix questions prises dans tout le cours : multiplications, contrôles, additions, divisions, carrés et racines.</p><p>Règle : un seul essai par question, brouillon permis pour les petits nombres seulement. Huit sur dix, et tu possèdes la méthode.</p><p>L'étape suivante est la vitesse : repasse l'examen jusqu'à finir en moins de dix minutes, puis cinq. Vise la justesse avant tout, la vitesse vient avec les répétitions.</p>`,
    exam: [
      "melange",
      "melange",
      "direct3",
      "doigts2",
      "doigts3",
      "onze",
      "addition",
      "divrapide",
      "carre3",
      "racine2",
    ],
  },
];
