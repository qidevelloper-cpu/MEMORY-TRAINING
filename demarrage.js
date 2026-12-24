/* Démarrage : chargé en dernier, quand toutes les rubriques existent. */
const hot = self.claude?.hot,
  boot = (d) => {
    if (d?.g) {
      g = d.g;
      M = d.M;
      if (g.ph === "cd") preload(g);
    } else if (d?.M) M = d.M;
    if (d?.setup) setup = d.setup;
    if (d?.C) {
      C = d.C;
      if (C.bad) C.bad = new Set(C.bad);
      preload(C.load);
    }
    if (d?.LS) LS = d.LS;
    if (d?.LE) LE = d.LE;
    if (!g && !C) route();
    render();
    cloud();
  };
hot?.snapshot?.(() => ({ g, M, setup, LS, LE, C: C && { ...C, bad: C.bad && [...C.bad] } }));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
