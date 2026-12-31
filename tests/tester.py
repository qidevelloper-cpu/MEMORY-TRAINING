#!/usr/bin/env python3
"""Teste l'application dans un vrai navigateur (Chromium, Playwright).

Usage : python3 tests/tester.py [--captures DOSSIER] [nom_du_test …]
Installe si besoin : pip install playwright icalendar recurring-ical-events pillow cryptography openpyxl && playwright install chromium
Affiche RÉSULTAT n / m et sort avec le code 1 si un test échoue.
"""
import argparse
import functools
import http.server
import re
import sys
import threading
import traceback
from pathlib import Path

from playwright.sync_api import sync_playwright

RACINE = Path(__file__).resolve().parent.parent
TESTS = []


def test(f):
    TESTS.append(f)
    return f


class Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def serveur():
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Muet, directory=str(RACINE)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{s.server_address[1]}/index.html"


class Outils:
    """Une page neuve par test ; toute erreur JavaScript fait échouer le test."""

    def __init__(self, nav, url, captures):
        self.nav, self.url, self.captures, self.erreurs = nav, url, captures, []

    def page(self, theme="light", largeur=390, hauteur=844, hash=""):
        p = self.nav.new_context(viewport={"width": largeur, "height": hauteur}, color_scheme=theme).new_page()
        p.set_default_timeout(9000)
        p.on("pageerror", lambda e: self.erreurs.append(str(e)))
        p.goto(self.url + hash)
        return p

    def photo(self, page, nom, entiere=False):
        if self.captures:
            page.screenshot(path=str(self.captures / f"{nom}.png"), full_page=entiere)

    @staticmethod
    def largeur_ok(page):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "la page déborde sur le côté"

    @staticmethod
    def valider(page, bouton):
        page.wait_for_timeout(750)  # délai anti double appui
        page.click(bouton)
        if page.locator(bouton).count():
            page.click(bouton)


@test
def six_epreuves_format_complet(o):
    p = o.page()
    for k in ("im", "nb", "ca", "mo", "pr", "ni"):
        p.goto(o.url)
        p.reload()
        p.click(f'[data-a="set:{k}"]')
        p.locator('[data-a^="q:"]').last.click()
        p.click('[data-a="v:all"]')
        p.click("[data-a=go]")
        p.wait_for_selector("[data-a=done]")
        o.largeur_ok(p)
        p.click("[data-a=done]")
        # Réponses exactes, saisies comme un joueur.
        if k in ("im", "ca"):
            for i in range(p.evaluate("g.n")):
                p.click(f'#pool [data-a="put:{i}"]')
        elif k == "nb":
            p.keyboard.type("".join(map(str, p.evaluate("g.it"))))
        else:
            for i, mot in enumerate(p.evaluate("g.it.map(x => x.p || x)")):
                p.fill(f"#r{i}", mot)
        o.largeur_ok(p)
        o.valider(p, "[data-a=sub]")
        n, m = p.locator(".big").inner_text().split("/")
        assert int(n) == int(m), f"{k} : {n} / {m}"


@test
def tirage_sans_repetition(o):
    p = o.page()
    r = p.evaluate(
        """() => { const R = {};
      for (const [k, n, total] of [["im",30,IMG.length],["mo",50,WORDS.length],["pr",30,FACE_SHEETS*96]]) {
        S.seen = {t:0,v:{}}; const vus = new Set(); let premiere = null, partie = 0, faux = 0;
        while (vus.size < total && partie < 500) { const it = gen(k, n); partie++;
          const ids = it.map(x => k === "mo" ? WORDS.indexOf(x) : k === "im" ? x : x.f);
          if (new Set(ids).size !== n) faux++;
          if (k === "im" && new Set(ids.map(i => IMG[i])).size !== n) faux++;
          if (premiere === null && ids.some(i => vus.has(i))) premiere = partie;
          ids.forEach(i => vus.add(i)); markSeen({k, it}); }
        R[k] = {premiere, minimum: Math.floor(total / n * 0.85), faux}; }
      return R; }"""
    )
    for k, v in r.items():
        assert v["faux"] == 0 and v["premiere"] >= v["minimum"], f"{k} : {v}"


@test
def photos_absentes_puis_reessai(o):
    p = o.page(largeur=360, hauteur=640)
    p.route("**/*.webp", lambda r: r.abort())
    p.click('[data-a="set:im"]')
    p.click("[data-a=go]")
    p.wait_for_selector("[data-a=retry]")
    p.unroute("**/*.webp")
    p.click("[data-a=retry]")
    p.wait_for_selector("[data-a=done]")


@test
def bible_complete_et_juste(o):
    p = o.page(hash="#bible")
    r = p.evaluate(
        """async () => { let manque = 0, total = 0;
      for (let b = 0; b < BIBLE.length; b++) for (let c = 0; c < BIBLE[b][2].length; c++)
        for (let v = 1; v <= BIBLE[b][2][c]; v++) { total++; if (!(await textOf("b" + b, (c+1) + "." + v))) manque++; }
      return {livres: BIBLE.length, total, manque, jean: await textOf("b42", "3.16"), genese: await textOf("b0", "1.1")}; }"""
    )
    assert r["livres"] == 66 and r["manque"] == 0 and r["total"] == p.evaluate("bibleTotal"), r
    assert r["jean"].startswith("Car Dieu a tant aimé le monde") and "unique, afin" in r["jean"], r["jean"]
    assert r["genese"] == "Au commencement, Dieu créa les cieux et la terre."


@test
def revisions_aux_bons_jours(o):
    p = o.page()
    jours = p.evaluate(
        """() => { let u = newUnit(); const out = [u[1] - today()], vrai = Date.now; let decal = 0;
      Date.now = () => vrai() + decal * 864e5;
      for (let i = 0; i < 6; i++) { decal += u[1] - today(); u = graded(u, 2); out.push(u[1] - today()); }
      const oubli = graded(u, 0); Date.now = vrai; return [out, oubli[0]]; }"""
    )
    assert jours == [[1, 7, 30, 90, 180, 365, 365], 0], jours


@test
def comparaison_au_mot_pres(o):
    p = o.page()
    f = "(a) => { const r = compareWords(a[0], a[1]); return [r.errors, r.extra, r.words.filter(x => !x.ok).map(x => x.w)]; }"
    texte = "Au commencement, Dieu créa les cieux et la terre."
    assert p.evaluate(f, [texte, "au commencement dieu crea les cieux et la terre"]) == [0, 0, []]
    assert p.evaluate(f, [texte, "au commencement dieu fit les cieux et terre"]) == [2, 1, ["créa", "la"]]
    assert p.evaluate(f, ["J’espère en l’Éternel", "j'espere en l'eternel"]) == [0, 0, []]


@test
def apprendre_puis_reviser_un_verset(o):
    p = o.page()
    p.evaluate("""() => { save("pal", [{i:"p1", n:"Maison", l:"Portail\\nPorte\\nCanapé"}]); save("pref", {...S.pref.v, bible:{book:42, ch:2, n:3}, lieux:{"b42.3":"p1"}}); }""")
    p.goto(o.url + "#bible")
    p.reload()
    o.largeur_ok(p)
    o.photo(p, "bible", True)
    p.click("[data-a=blearn]")
    for i, lieu in enumerate(("Portail", "Porte", "Canapé")):
        assert p.locator(".lieu b").inner_text() == lieu
        if i == 0:
            o.photo(p, "verset")
        for n in (1, 2, 3):
            p.click(f'[data-a="lstage:{n}"]')
        p.click("[data-a=lshow]")
        p.click('[data-a="lgrade:2"]')
    p.click("[data-a=lchain]")
    for _ in range(3):
        p.fill("#recite", p.evaluate("LS.text"))
        p.click("[data-a=lshow]")
        assert "Au mot près" in p.locator(".stage").inner_text()
        p.click('[data-a="lgrade:2"]')
    p.click("[data-a=lquit]")
    assert p.evaluate("dueList().length") == 0 and p.evaluate("dueList(today() + 1).length") == 3
    # Le lendemain : la révision est proposée, un oubli revient le jour suivant.
    p.evaluate("() => { const v = Date.now; Date.now = () => v() + 864e5; render(); }")
    p.click("[data-a=lreview]")
    for note in (2, 1, 0):
        p.fill("#recite", "presque rien")
        p.click("[data-a=lshow]")
        assert p.locator("mark").count() > 3
        if note == 2:
            o.photo(p, "revision")
        p.click(f'[data-a="lgrade:{note}"]')
    p.click("[data-a=lquit]")
    assert p.evaluate("Object.values(unitsOf('b42')).map(u => u[1] - today())") == [7, 1, 1]


@test
def textes_et_decimales_de_pi(o):
    p = o.page(hash="#bible")
    p.click("[data-a=tpi]")
    pi = p.evaluate("Object.values(S.docs)[0].v.l.join(' ').replace(/ /g, '')")
    assert len(pi) == 1000 and pi.startswith("14159265358979323846") and pi.endswith("64201989"), pi[-12:]
    p.click("[data-a=tnew]")
    ident = p.evaluate("texts().find(([, d]) => !d.v.num)[0]")
    p.fill(f"#tn{ident}", "Mon discours")
    p.fill(f"#tl{ident}", "Bonjour à tous\n\nMerci d'être là\nAu revoir")
    p.click(f'[data-a="tok:{ident}"]')
    p.click(f'[data-a="tlearn:{ident}"]')
    for _ in range(3):
        for n in (1, 2, 3):
            p.click(f'[data-a="lstage:{n}"]')
        p.click("[data-a=lshow]")
        p.click('[data-a="lgrade:2"]')
    p.click("[data-a=lquit]")
    p.click(f'[data-a="tedit:{ident}"]')
    p.fill(f"#tl{ident}", "Titre ajouté\nBonjour à tous\nMerci d'être là")
    p.click(f'[data-a="tok:{ident}"]')
    assert p.evaluate(f"Object.keys(unitsOf('{ident}'))") == ["2", "3"], "les révisions suivent leur ligne"


@test
def championnat_toutes_les_epreuves(o):
    p = o.page(hash="#championnat")
    o.photo(p, "championnat", True)
    attendu = {"nb": 80, "bi": 60, "mo": 40, "da": 20, "no": 20, "ca": 52, "im": 20, "pa": 20}
    for k, points in attendu.items():
        p.click(f'[data-a="chset:{k}"]')
        if k != "ca":
            p.locator('[data-a^="chrows:"]').nth(1).click()
        o.largeur_ok(p)
        p.click("[data-a=chgo]")
        p.wait_for_function("C && C.ph === 'mem'")
        o.largeur_ok(p)
        o.photo(p, f"c_{k}")
        if k == "pa":
            p.evaluate("chGo('rec')")
        else:
            p.click("[data-a=chdone]")
        if k in ("nb", "bi", "pa"):
            for r in range(2):
                p.fill(f"#cr{r}", p.evaluate(f"rowOf({r}).map(i => C.it[i]).join('')"))
        elif k == "ca":
            for i in range(52):
                p.click(f'[data-a="chcard:{i}"]')
        elif k == "im":
            for i in range(p.evaluate("C.n")):
                p.click(f'[data-a="chimg:{i}"]')
        else:
            for i in range(p.evaluate("C.n")):
                p.fill(f"#ca{i}", str(p.evaluate(f"C.k === 'da' ? C.it[{i}].y : C.it[{i}].p || C.it[{i}]")))
                if k == "no":
                    p.fill(f"#cl{i}", p.evaluate(f"C.it[{i}].l"))
        o.largeur_ok(p)
        o.valider(p, "[data-a=chsub]")
        assert int(p.locator(".big").inner_text().split("/")[0]) == points, f"{k} : {p.locator('.big').inner_text()}"
        p.click("[data-a=chback]")


@test
def bareme_de_competition(o):
    p = o.page()
    # Lignes de 40 : juste, une erreur, deux erreurs, puis dernière ligne inachevée (10 justes).
    r = p.evaluate(
        """() => { const it = range(160).map(() => 7), l = (n, faux) => range(n).map(i => i < faux ? 1 : 7).join("");
      C = {k:"nb", n:160, it, t:10, ans:Array(160).fill(null), rows:{0:l(40,0), 1:l(40,1), 2:l(40,2), 3:l(10,0)}};
      chFinish(); const a = C.s;
      C = {k:"da", n:10, it:range(10).map(i => ({y:1500+i, e:"x"})), t:10, ans:range(10).map(i => i < 6 ? String(1500+i) : i < 8 ? "1000" : null)};
      chFinish(); const b = C.s;
      C = {k:"im", n:15, it:range(15), t:10, ans:[1,2,3,4,5, 2,1,3,4,5, ...Array(5).fill(null)]}; chFinish(); const c = C.s;
      C = {k:"pa", n:20, it:Array(20).fill(3), t:0, ans:Array(20).fill(null), rows:{0:"3333333", 1:"3333333333"}}; chFinish(); const d = C.s;
      C = null; return [a, b, c, d]; }"""
    )
    assert r == [40 + 20 + 0 + 10, 5, 4, 7], r


@test
def atelier_table_et_cartes(o):
    p = o.page(hash="#atelier/table")
    p.click("[data-a=tt]")
    p.click('[data-a="tens:1"]')
    p.fill("#tp14", "Didier")
    p.fill("#ta14", "marque un but")
    p.fill("#tp15", "Maman")
    p.fill("#ta15", "danse")
    o.largeur_ok(p)
    o.photo(p, "table", True)
    assert p.evaluate("initials(14)") == "AD"
    codes = p.evaluate("range(52).map(cardCode)")
    assert len(set(codes)) == 52 and codes[0] == 11 and codes[13 + 6] == 27 and codes[51] == 62, codes
    p.click("[data-a=tt]")
    for mode in ("img", "inv", "pa", "cx", "card"):
        p.click(f'[data-a="drill:{mode}"]')
        p.click("[data-a=fs]")
        for _ in range(20):
            p.click("[data-a=fo]")
            p.click('[data-a="fk:1"]')
        assert p.evaluate("S.log[S.log.length - 1].d + S.log[S.log.length - 1].s") == "tab20"


@test
def cours_chaque_calcul_est_juste(o):
    """Les étapes affichées mènent au vrai résultat, sur des milliers de nombres."""
    p = o.page()
    r = p.evaluate(
        """() => { const faux = [], vu = {};
      const vrai = { x11:11, x12:12, x6:6, x7:7, x5:5, x9:9, x8:8, x4:4, x3:3 };
      for (const x of allLessons.filter(x => x.l.gen)) { const l = x.l; vu[x.key] = 0;
        for (let t = 0; t < 400; t++) { const v = l.gen(t % 20), q = l.run(v, l), f = String(q.steps[q.steps.length - 1].out ?? "");
          let bon = true;
          const produit = vrai[l.id] ? v[0] * vrai[l.id] : /^(melange|direct|doigts)/.test(l.id) ? v[0] * v[1] : null;
          if (produit !== null) bon = +f === produit && q.ans[0] === produit;
          if (l.id === "addition") bon = +f === v.reduce((a, b) => a + b, 0);
          if (/^div/.test(l.id)) bon = q.ans[0] === Math.floor(v[0] / v[1]) && q.ans[1] === v[0] % v[1] && +f === q.ans[0] && !/-\\d|−-/.test(JSON.stringify(q.steps));
          if (/^carre/.test(l.id)) bon = +f === v[0] ** 2;
          if (/^racine/.test(l.id)) bon = q.ans[0] ** 2 + q.ans[1] === v[0] && (q.ans[0] + 1) ** 2 > v[0];
          if (l.id === "cube") bon = +f === q.ans[0] && q.ans[0] ** 3 === v[0];
          if (l.id === "neuf") bon = v.length === 1 ? q.ans[0] === v[0] % 9 : (q.ans[0] === "Accepté") === (v[0] * v[1] === v[2]);
          if (l.id === "onze") bon = v.length === 1 ? q.ans[0] === v[0] % 11 : (q.ans[0] === "Accepté") === (v[0] * v[1] === v[2]);
          if (l.id === "colonne") { const c = v.slice(0, -2), s = c.reduce((a, b) => a + b, 0); bon = (q.ans[0] === "Accepté") === (s === 11 * v[v.length - 2] + v[v.length - 1]); }
          if (/^(plus|moins|coupe|cent|carres|pourcent)$/.test(l.id) && x.key.startsWith("cm.")) { const w = { plus: v[0] + v[1], moins: v[0] - v[1], coupe: v[0] * v[1], cent: v[0] * v[1], carres: v[0] ** 2, pourcent: v[0] * v[1] / 100 }[l.id]; bon = +f === w && q.ans[0] === w && Number.isInteger(w); }
          if (l.id === "divisible") bon = (q.ans[0] === "Oui") === (v[0] % v[1] === 0);
          if (l.id === "quotidien") bon = q.ans[0] === DAYS[new Date(Date.UTC(v[2], v[1] - 1, v[0])).getUTCDay()];
          if (q.choices && (!q.choices.includes(q.ans[0]) || new Set(q.choices).size !== q.choices.length)) bon = false;
          if (/NaN|undefined|null/.test(JSON.stringify([q.head, q.steps, q.ans]))) bon = false;
          vu[x.key]++; if (!bon && faux.length < 6) faux.push([x.key, v, q.ans, f]); } }
      return { faux, lecons: Object.keys(vu).length }; }"""
    )
    assert r["faux"] == [] and r["lecons"] >= 30, r


@test
def cours_grands_nombres_et_nombres_choisis(o):
    p = o.page()
    r = p.evaluate(
        """() => { const faux = [], L = (id) => TRACHTENBERG.find(l => l.id === id);
      for (let t = 0; t < 3000; t++) { const d2 = 10 + rnd(90), d3 = 100 + rnd(900), n = 1000 + rnd(1e9), r = 1 + rnd(9999), n2 = r * r + rnd(2 * r + 1);
        for (const [id, d] of [["divrapide", d2], ["divrapide3", d3], ["divsimple", d3]]) { const q = L(id).run([n, d]); if (q.ans[0] !== Math.floor(n / d) || q.ans[1] !== n % d || +q.steps[q.steps.length - 1].out !== q.ans[0]) faux.push([id, n, d]); }
        const q = L("racine3").run([n2]); if (q.ans[0] !== r || q.ans[1] !== n2 - r * r) faux.push(["racine", n2]); }
      return faux.slice(0, 5); }"""
    )
    assert r == [], r
    p.click('[href="#cours"]')
    p.evaluate("act.cropen('tr.divrapide')")
    p.click("[data-a=crdemo]")
    p.fill("#crf0", "50")
    p.fill("#crf1", "62")
    p.click("[data-a=crfree]")
    assert "plus grand" in p.locator("#crmsg").inner_text()
    p.fill("#crf0", "8384")
    p.fill("#crf1", "32")
    p.click("[data-a=crfree]")
    while p.locator("[data-a=crstep]").count():
        p.click("[data-a=crstep]")
    assert "quotient 262, reste 0" in p.locator(".lesson").inner_text()
    o.photo(p, "division", True)


@test
def cours_toutes_les_lecons_se_reussissent(o):
    p = o.page(largeur=360)
    p.goto(o.url + "#cours")
    o.photo(p, "cours", True)
    cles = p.evaluate("allLessons.map(x => x.key)")
    assert len(set(cles)) == len(cles) and len(cles) >= 55, len(cles)
    p.evaluate("() => { window.repondre = () => { const q = LE.q; if (q.choices) act.crpick(q.choices.indexOf(q.ans[0])); else { q.ans.forEach((a, i) => $('#cra' + i).value = a); act.crok(); } }; }")
    for cle in cles:
        p.evaluate("(k) => act.cropen(k)", cle)
        o.largeur_ok(p)
        if p.locator("[data-a=crdemo]").count():
            p.click("[data-a=crdemo]")
            while p.locator("[data-a=crstep]").count():
                p.evaluate("act.crstep()")
            o.largeur_ok(p)
            assert p.evaluate("(() => { const w = $('.way'); return w.scrollHeight <= w.clientHeight + 2; })()"), "étapes qui se chevauchent"
            if cle in ("tr.x7", "tr.addition", "tr.doigts2", "tr.racine2", "ch.cartes"):
                o.photo(p, "demo_" + cle, True)
        else:
            o.photo(p, "lecon_" + cle.replace(".", "_"), True) if cle in ("art.palais", "tr.pourquoi") else None
        p.locator("[data-a=crex]").first.click()
        for _ in range(p.evaluate("LE.len")):
            o.largeur_ok(p)
            assert p.evaluate("LE && LE.ph") == "ex", cle
            p.evaluate("repondre()")
            assert "Juste." in p.locator(".lesson").inner_text(), cle
            p.evaluate("act.crnext()")
        assert "Leçon acquise" in p.locator(".lesson").inner_text(), cle
    assert p.evaluate("allLessons.every(x => lessonUnit(x.key)[1] === today() + 1)")
    # Les leçons ne se mélangent pas aux versets, et reviennent le lendemain.
    assert p.evaluate("[dueList(today() + 9).length, newToday(), lessonsDue().length]") == [0, 0, 0]
    p.evaluate("() => { const v = Date.now; Date.now = () => v() + 864e5; act.crquit(); }")
    assert p.evaluate("lessonsDue().length") == len(cles)


@test
def cours_echec_et_correction(o):
    p = o.page(hash="#cours")
    p.evaluate("act.cropen('tr.x11')")
    o.photo(p, "lecon", True)
    p.click("[data-a=crex]")
    for i in range(10):
        p.fill("#cra0", "1")
        p.keyboard.press("Enter")
        assert p.locator(".way li").count() >= 3, "la correction montre les étapes"
        if i == 0:
            o.photo(p, "correction")
        p.click("[data-a=crnext]")
    assert "Il faut 8 bonnes" in p.locator(".lesson").inner_text()
    assert not p.evaluate("!!lessonUnit('tr.x11')")
    # Boutons « pratiquer » : chacun mène à une action qui existe.
    assert p.evaluate("allLessons.filter(x => x.l.go).map(x => x.l.go[1].split(':')).filter(([a, x]) => !act[a] || (a === 'play' && !D[x]) || (a === 'chset' && !CH[x]))") == []


@test
def test_de_lecture(o):
    p = o.page(hash="#cours")
    for _ in range(4):
        p.evaluate("act.cropen('lv.oeil')")
        p.click("[data-a=crspeed]")
        p.click("[data-a=crgo]")
        o.largeur_ok(p)
        p.evaluate("LE.t0 -= 60000")
        p.click("[data-a=crfin]")
        for _ in range(3):
            assert p.evaluate("(() => { const h = LE.s.holes[LE.n]; return h.t.includes('……') && new Set(h.choices).size === 4; })()")
            p.evaluate("act.crhole(LE.s.holes[LE.n].choices.indexOf(LE.s.holes[LE.n].good))")
        assert "3 réponses justes sur 3" in p.locator(".lesson").inner_text()
    assert 50 < p.evaluate("S.pref.v.wpm") < 600


@test
def installation_et_hors_connexion(o):
    """La version GitHub s'ouvre sans réseau, garde les photos vues et propose les mises à jour."""
    c = o.nav.new_context(viewport={"width": 390, "height": 844})
    p = c.new_page()
    p.on("pageerror", lambda e: o.erreurs.append(str(e)))
    p.goto(o.url + "?sw")
    assert p.title() == p.locator(".brand").inner_text() == p.evaluate("fetch('manifest.json').then(r => r.json()).then(m => m.short_name)") == "Memory Training"
    assert "Installe l'appli" in p.locator(".banner").inner_text()
    p.evaluate("navigator.serviceWorker.ready.then(() => 1)")
    p.reload()
    p.wait_for_function("navigator.serviceWorker.controller")
    assert p.evaluate("textOf('b0', '1.1')").startswith("Au commencement")
    c.set_offline(True)
    p.goto(o.url + "?sw#bible")
    p.reload()
    assert "Apprendre" in p.locator("main").inner_text()
    assert p.evaluate("textOf('b0', '1.1')").startswith("Au commencement")
    assert p.evaluate("document.fonts.load('700 16px Poppins').then(f => f.length)") == 1
    c.set_offline(False)
    p.goto(o.url + "?sw#progres")
    # Deux coupures passagères au milieu : le téléchargement continue tout seul.
    p.evaluate("() => { const f = window.fetch; let n = 0; window.fetch = (x) => (/pack-14/.test(x) && n++ < 2 ? Promise.reject(new Error('coupure')) : f(x)); }")
    p.click("[data-a=offline]")
    p.wait_for_function("document.querySelector('#offmsg').textContent.includes('Tout est')", timeout=60000)
    assert p.evaluate("caches.keys().then(async k => (await (await caches.open(k.find(x => x.includes('donnees')))).keys()).length)") == 34
    p.click(".brand")
    p.click("[data-a=noinstall]")
    assert p.locator(".banner").count() == 0
    # Dans l'artifact (sans « ?sw »), rien ne s'installe.
    q = o.page()
    assert q.evaluate("INSTALLABLE") is False and q.locator(".banner").count() == 0
    q.click("a.round")
    q.wait_for_selector('main a[href*="github.io"]')
    assert q.locator('main a[href*="github.io"]').count() == 1


@test
def programme_du_jour(o):
    p = o.page()
    o.photo(p, "choix", True)
    p.click("details.pick:has-text('Mémoire') > summary")
    p.click('[data-a="pplan:6"]')
    p.wait_for_selector(".line3 .now")
    o.largeur_ok(p)
    o.photo(p, "programme", True)
    p.click('nav [href="#seance"]')
    p.wait_for_selector(".tasks")
    o.largeur_ok(p)
    o.photo(p, "accueil", True)
    # Chaque tâche ouvre un écran et porte la couleur de sa rubrique : tous les plans, phases, jours.
    casse = p.evaluate(
        """() => { const mauvais = []; for (const pl of Object.values(PLANS)) for (const phase of pl.phases) for (const week of [1, 2]) for (const theme of THEMES) {
      const l = dayTasks({phase, theme, week});
      if (l.length < 2) mauvais.push("vide");
      l.forEach((t, i) => { const [a, x] = t.a.split(":");
        if (!SEC[t.s] || !GROUPS[t.s]) mauvais.push(["rubrique", theme[0], t.t]);
        if (!act[a] || (a === "play" && !D[x]) || (a === "chset" && !CH[x])) mauvais.push(t.a); }); } return mauvais; }"""
    )
    assert casse == [], casse[:5]
    p.evaluate("act.ccgo()")
    p.wait_for_selector("#ccn")
    p.evaluate("cc.t0 -= 1e6")
    p.wait_for_function("doneToday('cc') && location.hash === '#seance'")
    # Un programme commencé avant les trois durées continue sans rien faire.
    assert p.evaluate("(() => { save('pref', { start: today() - 30 }); const x = programme(); return [x.p.n, x.week, x.phase.n]; })()") == ["3 mois", 5, "Vitesse"]
    assert p.evaluate("(() => { save('pref', { start: today() - 400, plan: 3 }); render(); return programme().over; })()")
    assert "Programme terminé" in p.locator("main").inner_text()


@test
def se_reperer_et_revenir(o):
    """Chaque page a un grand titre à sa couleur ; la touche Retour remonte d'un cran, en haut de page."""
    p = o.page()
    p.evaluate("() => { logEntry({ d: 'im', s: 6, n: 6, t: 20, l: 60 }); render(); }")
    b = p.locator(".badge").bounding_box()
    assert b["width"] <= 50, f"le smiley « Fait » cache l'image : {b}"
    titres = {"cours": "Cours", "bible": "Bible", "championnat": "Défis", "atelier": "Atelier", "progres": "Progrès"}
    couleurs = set()
    for h, titre in titres.items():
        p.evaluate("scrollTo(0, 900)")
        p.click(f'header a[href="#{h}"]')
        p.wait_for_function("(t) => $('.head h1')?.innerText === t", arg=titre)  # la page change juste après l'adresse
        assert p.locator("h1").count() == 1 and p.locator(".head h1").inner_text() == titre
        assert p.evaluate("scrollY") == 0, "on arrive en haut de la page"
        taille = p.evaluate("['.head h1', 'main h2', 'main p'].map(s => $(s) ? parseFloat(getComputedStyle($(s)).fontSize) : 0)")
        assert taille[0] >= 36 and (not taille[1] or taille[0] > taille[1] >= 28 > taille[2]), f"{h} : {taille}"
        bande = p.evaluate("getComputedStyle($('.head')).backgroundColor")
        assert bande == p.evaluate(f"getComputedStyle($('header a[href=\"#{h}\"]')).backgroundColor") or h == "progres"
        couleurs.add(bande)
    assert len(couleurs) == 5
    p.click('nav [href="#cours"]')
    p.click('a.tile[href="#cours/art"]')
    p.click('[data-a="cropen:art.palais"]')
    p.wait_for_selector(".read")
    p.go_back()
    p.wait_for_selector(".less")
    assert p.locator("h1").inner_text() == "L'art de la mémoire"
    p.go_back()
    p.wait_for_selector(".menu")
    p.click('nav [href="#championnat"]')
    p.click('[data-a="chset:da"]')
    p.wait_for_selector("[data-a=chgo]")
    p.click('nav [href="#championnat"]')
    p.wait_for_selector(".menu")
    p.click('nav [href="#atelier"]')
    p.click('a[href="#atelier/palais"]')
    p.wait_for_selector("[data-a=padd]")
    p.click(".back")
    p.wait_for_selector(".menu")


@test
def calendrier_de_chaque_programme(o):
    """Le fichier est relu par un vrai lecteur de calendrier : une séance par jour, sans trou ni doublon."""
    import datetime as dt

    import icalendar
    import recurring_ical_events

    c = o.nav.new_context(viewport={"width": 390, "height": 844}, timezone_id="Africa/Abidjan", accept_downloads=True)
    p = c.new_page()
    p.on("pageerror", lambda e: o.erreurs.append(str(e)))
    p.goto(o.url + "?sw#programme/memoire")
    for mois, semaines in ((3, 13), (6, 26), (12, 52)):
        p.evaluate(f"act.pplan({mois})")
        p.fill("#ptime", "19:15")
        with p.expect_download() as d:
            p.click("[data-a=pics]")
        brut = Path(d.value.path()).read_bytes()
        assert max(map(len, brut.split(b"\r\n"))) <= 75
        cal = icalendar.Calendar.from_ical(brut)
        debut = dt.date.fromisoformat(p.evaluate("day()"))
        tout = recurring_ical_events.of(cal).between(debut, debut + dt.timedelta(days=semaines * 7 + 60))
        seances = sorted(e["DTSTART"].dt for e in tout if "bilan" not in e["SUMMARY"])
        attendu = [debut + dt.timedelta(days=i) for i in range(semaines * 7)]
        assert [s.date() for s in seances] == attendu, f"{mois} mois : {len(seances)} séances"
        assert all((s.hour, s.minute) == (19, 15) for s in seances)
        dimanche = [e for e in tout if e["DTSTART"].dt.weekday() == 6 and "bilan" not in e["SUMMARY"]]
        assert dimanche and all("Jour léger" in e["SUMMARY"] for e in dimanche)
        assert p.locator("#glinks a").count() == p.evaluate("plan().phases.length")
        assert "T191500" in p.locator("#glinks a").first.get_attribute("href")
    # Ajouté en cours de route : aucune séance passée.
    premier = p.evaluate("(() => { save('pref', { ...S.pref.v, start: today() - 100 }); return Math.min(...planEvents().map(e => e.day)) - today(); })()")
    assert premier == 0
    q = o.page(hash="#programme/memoire")
    q.click('[data-a="pplan:3"]')
    q.wait_for_selector("#ptime")
    assert q.locator("[data-a=pics]").count() == 0


@test
def ancienne_progression_et_transfert(o):
    # Une sauvegarde de la première version (sans documents) doit s'ouvrir.
    ancien = {"log": [{"i": "a1", "h": 1, "j": "2026-12-24", "d": "im", "s": 6, "n": 6, "t": 20, "l": 60}], "pref": {"t": 1, "v": {}}, "pal": {"t": 1, "v": []}, "tab": {"t": 1, "v": {"14": {"w": "taureau"}}}}
    a = o.page()
    a.evaluate("(x) => localStorage.setItem('palais1', JSON.stringify(x))", ancien)
    a.reload()
    assert a.evaluate("level('im')") == 1 and a.evaluate("tv(14)") == "taureau"
    a.evaluate("() => { setUnit('b42', '3.16', [2, today() + 30, today()]); }")
    code = a.evaluate("JSON.stringify(S)")
    b = o.page(hash="#progres")
    b.evaluate("() => { logPractice('tab', 5, 20); setUnit('b42', '3.16', [0, today(), today() - 5]); setUnit('b42', '1.1', newUnit()); }")
    b.fill("#bk", code)
    b.click("[data-a=bkload]")
    assert b.evaluate("[S.log.length, unitsOf('b42')['3.16'][0], !!unitsOf('b42')['1.1']]") == [2, 2, True]
    b.fill("#bk", "{oups")
    b.click("[data-a=bkload]")
    assert "pas complet" in b.locator("#bkmsg").inner_text()


@test
def memoire_pleine_et_sauvegarde_illisible(o):
    """Ne jamais perdre la progression en silence."""
    p = o.page()
    p.evaluate("() => { const f = Storage.prototype.setItem; window.libere = () => Storage.prototype.setItem = f; Storage.prototype.setItem = () => { throw new Error('plein'); }; logPractice('tab', 1, 2); }")
    assert "n'enregistre plus" in p.locator("#plein").inner_text()
    assert p.evaluate("(() => { const b = $('#plein .b'); return b.scrollWidth <= b.clientWidth; })()"), "bouton coupé"
    o.photo(p, "plein")
    p.evaluate("() => { libere(); logPractice('tab', 1, 2); }")
    assert p.locator("#plein").count() == 0 and p.evaluate("JSON.parse(localStorage.palais1).log.length") == 2
    p.evaluate("localStorage.setItem('palais1', '{coupé')")
    p.reload()
    p.evaluate("logPractice('tab', 1, 2)")
    assert p.evaluate("localStorage.getItem('palais1-illisible')") == "{coupé"


@test
def sauvegarde_en_ligne_simulee(o):
    """Deux appareils, un faux serveur : la progression se rejoint sans boucle."""
    p = o.nav.new_context().new_page()
    p.on("pageerror", lambda e: o.erreurs.append(str(e)))
    p.add_init_script(
        """const B = window.BASE = {}; let ecoute = null, ecrits = window.ECRITS = [];
      const envoi = () => ecoute && ecoute({metadata:{fromCache:false}, docs:Object.entries(B).map(([id, d]) => ({id, data:() => d}))});
      window.recevoir = (id, d) => { B[id] = d; envoi(); };
      window.claude = {use: async (n) => n === "user" ? {id: async () => "u1"} : {
        collection: () => ({onSnapshot: (f) => { ecoute = f; setTimeout(envoi, 20); }}),
        doc: (c) => ({set: async (d) => { const id = c.split("/").pop(); ecrits.push(id); B[id] = JSON.parse(JSON.stringify(d)); envoi(); }})}};"""
    )
    p.goto(o.url)
    p.wait_for_timeout(200)
    p.evaluate("() => { setUnit('b0', '1.1', newUnit()); logPractice('tab', 1, 2); }")
    p.wait_for_timeout(900)
    assert p.evaluate("Object.keys(BASE).sort().join()").startswith("b0,log-")
    p.evaluate("""() => recevoir("b0", {k:"doc", t:Date.now() + 5000, j:JSON.stringify({u:{"1.2":[1, 9, 9]}})})""")
    p.wait_for_timeout(1500)
    assert p.evaluate("Object.keys(unitsOf('b0')).sort()") == ["1.1", "1.2"]
    assert p.evaluate("Object.keys(JSON.parse(BASE.b0.j).u).length") == 2
    assert p.evaluate("ECRITS.length") <= 5, "trop d'écritures : boucle de synchronisation"
    assert "sur ton compte" in p.locator("#sync").inner_text()


REPONDRE_SOINS = """() => { window.repondre = (juste) => { const q = SI.qs[SI.n];
  if (q.kind === 'write') { $('#siw').value = juste ? q.good : 'zzz'; return act.siwrite(); }
  if (q.kind === 'choice') return act.sipick(q.choices.indexOf(juste ? q.good : q.choices.find(c => c !== q.good)));
  if (juste) { const pris = new Set(); q.good.forEach((g, i) => { const k = q.pool.findIndex((w, j) => w === g && !pris.has(j)); pris.add(k); SI.put[i] = k; }); }
  act.sicheck(); }; }"""


@test
def soins_contenu_des_fiches(o):
    """Chaque fiche est complète, chaque diapo utile est reliée à une fiche, chaque question a une seule bonne réponse."""
    p = o.page()
    defauts = p.evaluate("""() => { const out = [], cles = new Set();
      for (const x of allSheets) { const f = x.f, dire = (m) => out.push(x.key + ' : ' + m);
        if (cles.has(x.key) || !/^[a-z]{2}\\.[a-z0-9]+$/.test(x.key)) dire('clé'); cles.add(x.key);
        if (!REGIONS[f.r] || f.e.length < 3 || !f.c.length) dire('incomplète');
        for (const s of [...f.e, ...f.d]) if (!keywords(s).length || /[{}]/.test(plainText(s))) dire('mot-clé : ' + s);
        for (const [q, bon, faux, dit] of f.c) if (faux.length !== 3 || new Set([bon, ...faux].map(norm)).size !== 4 || !dit) dire('QCM : ' + q);
        for (const [t, h, l] of f.a || []) if (l.some(r => r.length !== h.length)) dire('tableau : ' + t);
        for (const [a, b] of [f.p, f.x].filter(Boolean)) if (a > b || b > x.c.slides) dire('diapos'); }
      for (const s of SCHEMAS) if (!findSheet(s.key)) out.push('schéma ' + s.id);
      return out; }""")
    assert defauts == [], defauts[:5]
    assert p.evaluate("[allSheets.length, Math.max(...SOINS.map(c => Array.from({length: c.slides}, (_, i) => i + 1).filter(n => !c.f.some(f => [f.p, f.x].some(r => r && n >= r[0] && n <= r[1]))).length)) <= 10]") == [91, True], "diapos sans fiche"
    # Les mauvaises réponses fabriquées : quatre choix différents, jamais un mot déjà lisible dans la phrase.
    casse = p.evaluate("""() => { const out = []; for (let k = 0; k < 15; k++) for (const x of allSheets) for (const q of [...fullSeries(x), ...shortSeries(x)]) {
        if (q.kind === 'choice' && (q.choices.length !== 4 || new Set(q.choices.map(norm)).size !== 4 || !q.choices.includes(q.good))) out.push([x.key, q.ask, q.choices]);
        if (q.kind === 'place' && (q.slots.length !== q.good.length || q.good.some(g => !q.pool.includes(g)))) out.push([x.key, q.ask]); } return out; }""")
    assert casse == [], casse[:3]


@test
def soins_chaque_fiche_se_reussit(o):
    p = o.page(largeur=360)
    p.goto(o.url + "#cours/si")
    p.evaluate(REPONDRE_SOINS)
    o.photo(p, "soins_accueil", True)
    p.click('a.tile[href="#cours/si-os"]')
    p.wait_for_selector(".less a")
    o.largeur_ok(p)
    o.photo(p, "soins_cours", True)
    vues = set()
    for cle in p.evaluate("allSheets.map(x => x.key)"):
        p.evaluate("(k) => { location.hash = 'cours/si-' + k; }", cle)
        p.wait_for_function("(t) => $('h1')?.textContent.replace(/\\u00a0/g, ' ') === t", arg=p.evaluate("(k) => findSheet(k).f.t", cle))
        o.largeur_ok(p)
        if cle in ("os.long", "mu.epaule", "di.vue", "ne.cerveau"):
            o.photo(p, "fiche_" + cle.replace(".", "_"), True)
        p.click(f'[data-a="sisheet:{cle}"]')
        for _ in range(p.evaluate("SI.qs.length")):
            o.largeur_ok(p)
            genre = p.evaluate("SI.qs[SI.n].type")
            if genre not in vues:
                o.photo(p, "question_" + genre, True)
            p.evaluate("repondre(true)")
            assert p.evaluate("SI.results.at(-1).right"), (cle, genre)
            if genre not in vues:
                o.photo(p, "corrige_" + genre, True)
            vues.add(genre)
            p.click("[data-a=sinext]")
        assert "Fiche apprise" in p.locator(".lesson").inner_text(), cle
    assert vues == {"trou", "qui", "liste", "tableau", "schema", "qcm"}, vues
    assert p.evaluate("allSheets.every(x => sheetUnit(x.key)[1] === today() + 1 && sheetUnit(x.key)[3] === 100)")
    # Les fiches ne se mélangent ni aux versets ni aux leçons, et reviennent le lendemain.
    assert p.evaluate("[dueList(today() + 9).length, newToday(), lessonsDue().length, sheetsDue().length]") == [0, 0, 0, 0]
    p.evaluate("() => { const v = Date.now; Date.now = () => v() + 864e5; act.sireview(); }")
    assert p.evaluate("sheetsDue().length") == 91 and p.evaluate("new Set(SI.qs.map(q => q.key)).size") == 6
    for _ in range(p.evaluate("SI.qs.length")):
        p.evaluate("() => { repondre(true); act.sinext(); }")
    assert p.evaluate("sheetsDue().length") == 85
    assert p.evaluate("sheetUnit(SI.qs[0].key).slice(0, 2)") == [1, p.evaluate("today() + 7")]


@test
def soins_echec_exercices_et_examen(o):
    p = o.page(hash="#cours/si-ne.craniens")
    p.evaluate(REPONDRE_SOINS)
    p.click('[data-a="sisheet:ne.craniens"]')
    for i in range(p.evaluate("SI.qs.length")):
        p.evaluate("repondre(false)")
        if i == 0:
            o.photo(p, "soins_erreur", True)
        p.click("[data-a=sinext]")
    assert "Il faut" in p.locator(".lesson").inner_text() and not p.evaluate("!!sheetUnit('ne.craniens')")
    o.photo(p, "soins_a_revoir", True)
    p.click("[data-a=siagain]")
    assert p.evaluate("SI.mode") == "exo"
    p.click("[data-a=siquit]")
    p.wait_for_selector(".head h1")
    assert p.evaluate("sub()") == "si-ne.craniens", "on revient à la fiche"
    # Chaque exercice s'ouvre ; un exercice seul ne valide pas la fiche.
    for a in p.evaluate("[...document.querySelectorAll('.menu [data-a]')].map(e => e.dataset.a).filter(a => !a.startsWith('sdsheet'))"):
        p.click(f'[data-a="{a}"]')
        for _ in range(p.evaluate("SI.qs.length")):
            o.largeur_ok(p)
            p.evaluate("() => { repondre(true); act.sinext(); }")
        p.click("[data-a=siquit]")
        p.wait_for_selector(".menu")
    assert not p.evaluate("!!sheetUnit('ne.craniens')")
    # Texte à trous au doigt : on remplit, on retire, on valide.
    p.evaluate("save('pref', { ...S.pref.v, sitrou: 3 })")
    p.click('[data-a="sihole:ne.craniens"]')
    o.photo(p, "soins_trous", True)
    p.locator(".labels .b").first.click()
    assert p.evaluate("SI.put[0] !== null && SI.cur === 1")
    p.locator(".slot").first.click()
    assert p.evaluate("SI.put[0] === null && SI.cur === 0")
    p.click("[data-a=siquit]")
    # Réciter, puis comparer.
    p.click('[data-a="sirecite:ne.craniens"]')
    for _ in range(p.evaluate("SI.x.f.e.length")):
        for _ in range(4):
            p.locator('[data-a^="sistage:"]').first.click()
        p.click("[data-a=siline]")
    p.click("[data-a=siall]")
    p.locator('[data-a^="sisaid"]').first.click()
    assert "1 sur 4" in p.locator(".lesson").inner_text() and p.evaluate("doneToday('sic')")
    o.photo(p, "soins_reciter", True)
    # Examen : pas de correction avant la fin ; le temps écoulé termine l'examen.
    p.evaluate("act.siexam('tout')")
    assert p.evaluate("new Set(SI.qs.map(q => q.key)).size") == 20
    for i in range(5):
        p.evaluate("(i) => repondre(i < 3)", i)
        assert p.locator(".opts .yes").count() == 0
    p.wait_for_function("/^1[45]:/.test($('#siclk').textContent)")
    p.evaluate("SI.t0 -= 9e5")
    p.wait_for_function("SI.n === SI.qs.length")
    t = p.locator(".lesson").inner_text()
    assert "Examen terminé" in t and "15 questions sans réponse" in t and "3 sur 20" in t, t[:200]
    o.photo(p, "soins_examen", True)


@test
def soins_dix_programmes(o):
    """Chaque programme passe par les 91 fiches une seule fois, garde le dimanche léger et tient sa durée."""
    import datetime as dt

    import icalendar

    c = o.nav.new_context(viewport={"width": 360, "height": 740}, timezone_id="Africa/Abidjan", accept_downloads=True)
    p = c.new_page()
    p.on("pageerror", lambda e: o.erreurs.append(str(e)))
    p.goto(o.url + "?sw#cours/si-prog")
    p.wait_for_selector(".plans")
    o.largeur_ok(p)
    o.photo(p, "programmes_infirmiers", True)
    assert p.locator(".plans button").count() == 10
    bornes = {1: (5, 6), 2: (6, 6), 3: (7, 8), 4: (15, 16), 5: (10, 11), 6: (13, 14), 7: (5, 7), 8: (8, 10), 9: (25, 27), 10: (18, 20)}
    for k, (bas, haut) in bornes.items():
        for decalage in range(7):  # commencer n'importe quel jour de la semaine
            n, seul, dimanche, semaines = p.evaluate(
                "([k, d]) => { const p = { ...NURSE_PLANS[k], start: today() + d }, l = nurseSchedule(p, p.start, allSheets), f = l.flatMap(x => x.sheets.map(y => y.key)); return [f.length, new Set(f).size, l.filter(x => weekday(x.d) === 6 && x.sheets.length).length, planWeeksLong(p)]; }",
                [k, decalage],
            )
            assert (n, seul, dimanche) == (91, 91, 0) and bas <= semaines <= haut, (k, decalage, n, seul, dimanche, semaines)
        p.evaluate("(k) => act.siplan(k)", k)
        p.wait_for_selector("#sitime")
        o.largeur_ok(p)
        p.fill("#sitime", "20:15")
        with p.expect_download() as d:
            p.click("[data-a=siics]")
        brut = Path(d.value.path()).read_bytes()
        assert max(map(len, brut.split(b"\r\n"))) <= 75
        seances = [e for e in icalendar.Calendar.from_ical(brut).walk("VEVENT")]
        jours = [e["DTSTART"].dt for e in seances]
        assert len(set(jours)) == len(jours) and all((j.hour, j.minute) == (20, 15) for j in jours) and jours[0].date() >= dt.date.fromisoformat(p.evaluate("day()"))
        assert sum(str(e["DESCRIPTION"]).count("- ") for e in seances) >= 91
        assert p.evaluate("nurseTasks(nursePlan()).every(t => act[t.a.split(':')[0]])")
    assert p.evaluate("SOINS.map((c, i) => { const p = { ...NURSE_PLANS[2], start: today() }; return nurseSchedule(p, p.start, allSheets).filter(x => Math.floor((x.d - p.start) / 7) === i).flatMap(x => x.sheets).every(x => x.c === c); })") == [True] * 6
    # La tâche se coche quand la fiche est apprise, et la suivante attend demain.
    p.evaluate("act.siplan(3)")
    p.evaluate("() => { const v = Date.now, d = (7 - weekday(today())) % 7; Date.now = () => v() + d * 864e5; const D = Date; }")
    avant = p.evaluate("[sheetQuota(nursePlan(), today()), nurseTasks(nursePlan()).filter(t => !t.ok).length]")
    assert avant[0] == avant[1] == 2, avant
    p.evaluate("() => { for (const x of sheetsLeft(nursePlan()).slice(0, 2)) gradeSheet(x.key, 1); }")
    assert p.evaluate("nurseTasks(nursePlan()).filter(t => /^Apprendre/.test(t.t)).map(t => t.ok)") == [True, True]


@test
def soins_avec_le_programme_memoire(o):
    p = o.page(largeur=360)
    p.evaluate("() => { act.pplan(6); act.siplan(5); }")
    p.click('nav [href="#seance"]')
    p.wait_for_selector(".tasks")
    o.largeur_ok(p)
    o.photo(p, "accueil_deux_programmes", True)
    assert "Soins infirmiers" in p.locator("main .grp h3").first.inner_text()
    deux = p.evaluate("todayTasks().length")
    p.evaluate("act.siplan(10)")
    assert p.evaluate("todayTasks().length") <= deux and "Ce programme allège" in p.locator("main").inner_text()
    p.click('[data-a="sipause:1"]')
    assert p.evaluate("todayTasks().every(t => t.s === 'soins')")
    o.photo(p, "mon_programme_infirmier", True)
    p.click("[data-a=sistop]")
    assert p.locator(".plans button").count() == 10
    # La progression infirmière voyage avec le reste.
    p.evaluate("gradeSheet('os.long', 1)")
    code = p.evaluate("JSON.stringify(S)")
    q = o.page(hash="#progres")
    q.fill("#bk", code)
    q.click("[data-a=bkload]")
    assert q.evaluate("sheetUnit('os.long')[3]") == 100


@test
def soins_diapos_dans_les_fiches(o):
    """Diapos chiffrées sur le site public, ouvertes par le lien ou le code, gardées sans réseau."""
    import base64
    import importlib.util

    spec = importlib.util.spec_from_file_location("diapos", RACINE / "tools/diapos.py")
    outil = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(outil)
    assert not (RACINE / "diapos").exists(), "les diapos lisibles ne doivent jamais être dans le dépôt"
    c = o.nav.new_context(viewport={"width": 360, "height": 740})
    p = c.new_page()
    p.on("pageerror", lambda e: o.erreurs.append(str(e)))
    # Chaque paquet attendu par l'appli existe dans le coffre, et aucun de plus.
    p.goto(o.url + "?sw#cours/si-os.long")
    attendus = p.evaluate("SOINS.flatMap(c => range(packCount(c)).map(i => `${c.id}-${i + 1}.bin`)).concat([...INFAS_DECKS, ...COURSE_DECKS].map(d => `${d.id}-${d.v}.bin`), PAGE_BOOKS.flatMap(c => range(packCount(c)).map(i => `${c.id}-${i + 1}.bin`))).sort()")
    assert attendus == sorted(f.name for f in (RACINE / "coffre").iterdir())
    # Sans code : la fiche reste lisible et demande le code ; un mauvais code est refusé.
    p.wait_for_selector("#slcode")
    assert "L'essentiel" in p.locator("main").inner_text()
    o.largeur_ok(p)
    o.photo(p, "diapos_code", True)
    p.fill("#slcode", "AAAA BBBB")
    p.keyboard.press("Enter")
    p.wait_for_function("document.querySelector('#slbox')?.textContent.includes('pas tes cours')", timeout=30000)
    # Paquets de test fermés par l'outil Python avec un code de test, rouverts par l'appli.
    image = base64.b64decode("UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA")
    fermer = outil.coffre("TESTCODE2345")
    paquets = {f"coffre/os-{n}.bin": base64.b64encode(fermer([image] * (20 if n < 12 else 10))).decode() for n in range(1, 13)}
    p.evaluate("""async (l) => { await caches.delete('palais-diapos'); const s = await caches.open('palais-diapos');
      for (const [u, b] of Object.entries(l)) await s.put(u, new Response(Uint8Array.from(atob(b), (x) => x.charCodeAt(0)))); }""", paquets)
    p.goto(o.url + "?sw#cours/si-code-TEST-CODE-2345")
    p.wait_for_selector("img.slide")
    assert "TEST" not in p.url and p.evaluate("savedCode()") == "TESTCODE2345", p.url
    p.evaluate("navigator.serviceWorker.ready.then(() => 1)")
    p.reload()
    p.wait_for_function("navigator.serviceWorker.controller")
    assert "palais-diapos" in (RACINE / "sw.js").read_text(encoding="utf-8"), "une mise à jour effacerait les diapos"
    c.set_offline(True)
    p.goto(o.url + "?sw#cours/si-os.long")
    p.reload()
    p.wait_for_selector("img.slide")
    assert "Diapo 17 du cours, 1 sur 7" in p.locator("#slbox").inner_text()
    p.click("[data-a=slzoom]")
    assert p.evaluate("$('img.slide').offsetWidth > innerWidth * 2")
    o.largeur_ok(p)
    p.evaluate("scrollTo(0, 500)")
    p.click('[data-a="slgo:1"]')
    p.wait_for_function("SL.i === 1 && SL.src")
    assert p.evaluate("scrollY") > 0, "la page ne doit pas remonter"
    p.evaluate("showSlide(99)")
    p.wait_for_function("SL.i === 6 && SL.src")
    assert p.locator('[data-a="slgo:1"]').is_disabled()
    p.goto(o.url + "?sw#cours/si-diapos-os")
    p.wait_for_function("SL?.id === 'diapos-os' && SL.src")
    p.evaluate("showSlide(999)")
    p.wait_for_function("SL.list[SL.i] === 230 && SL.src")


@test
def soins_competition(o):
    """Chaque épreuve : mémoriser contre la montre, restituer sans correction, compter les points, ouvrir le niveau."""
    p = o.page(largeur=360)
    p.goto(o.url + "#cours/si-defi")
    p.evaluate(REPONDRE_SOINS)
    p.wait_for_selector("#sdscope")
    o.largeur_ok(p)
    o.photo(p, "competition", True)
    p.evaluate("() => { window.vite = () => { SD.t0 -= 3000; defiTick(); }; window.tout = (juste) => { while (SI && SI.n < SI.qs.length) repondre(juste); }; }")
    # Toutes les quantités de toutes les épreuves se jouent, avec le bon nombre d'éléments.
    casse = p.evaluate("""() => { const out = []; for (const ep of DEFI_KEYS) for (const n of DEFI_LEVELS) for (const how of ['choix', 'ecrire']) { saveDefi({ how });
        const u = drawUnits(ep, n), size = u.reduce((a, x) => a + x.size, 0), qs = u.map(x => x.make());
        if (size < n || new Set(u.map(x => x.id)).size !== u.length) out.push([ep, n, size]);
        if (qs.reduce((a, q) => a + (q.kind === 'place' ? q.good.length : 1), 0) !== size) out.push([ep, n, 'taille']);
        for (const q of qs) if (q.kind === 'choice' && (q.choices.length !== 4 || new Set(q.choices.map(norm)).size !== 4)) out.push([q.ask, q.choices]); }
      saveDefi({ how: 'choix' }); return out; }""")
    assert casse == [], casse[:4]
    for ep in p.evaluate("DEFI_KEYS"):
        p.click(f'[data-a="sdgo:{ep}"]')
        p.wait_for_selector("#sdcd")
        p.evaluate("vite()")
        p.wait_for_selector("#sdclk")
        o.largeur_ok(p)
        o.photo(p, "memoriser_" + ep, True)
        assert p.locator("header nav").is_hidden()
        p.evaluate("SD.t0 -= 30000")  # trente secondes de mémorisation
        p.locator("[data-a=sddone]").first.click()
        p.wait_for_selector("#siclk")
        o.largeur_ok(p)
        p.evaluate("repondre(true)")
        assert p.locator(".yes, .bad").count() == 0, "aucune correction pendant le rappel"
        p.evaluate("tout(true)")
        t = p.locator(".lesson").inner_text()
        assert "Sans faute" in t and re.search(r"Niveau \d réussi", t), (ep, t[:200])
        e = p.evaluate("S.log.at(-1)")
        assert e["d"] == "sd" + ep and e["s"] == e["n"] >= 5 and 30 <= e["t"] < 40 and e["p"] > e["s"] * 10, e
        assert p.evaluate("(k) => defiLevel(k)", ep) >= 1
        p.click("[data-a=sdquit]")
        p.wait_for_selector("#sdscope")
    # Un double appui ne répond pas à la question suivante.
    p.click('[data-a="sdgo:no"]')
    p.evaluate("() => { vite(); recallDefi(); }")
    p.wait_for_selector('[data-a="sipick:0"]')
    p.wait_for_timeout(300)
    p.dblclick('[data-a="sipick:0"]')
    assert p.evaluate("SI.n") == 1, "double appui"
    p.click("[data-a=siquit]")
    p.wait_for_selector("#sdscope")
    # Des erreurs : pas de niveau, liste à revoir. Une question à cases compte case par case.
    p.click('[data-a="sdgo:li"]')
    p.evaluate("vite()")
    p.evaluate("recallDefi()")
    p.evaluate("() => { const q = SI.qs[0]; SI.put[0] = q.pool.indexOf(q.good[0]); act.sicheck(); tout(false); }")
    assert p.evaluate("S.log.at(-1).s") == 1 and p.evaluate("S.log.at(-1).p") == 10
    assert "À revoir" in p.locator(".lesson").inner_text()
    o.photo(p, "competition_resultat", True)
    p.click("[data-a=sdsame]")
    p.evaluate("vite()")
    # Temps écoulé : le rappel commence tout seul, puis se termine tout seul.
    p.evaluate("SD.t0 -= 1e6")
    p.wait_for_selector("#siclk")
    p.evaluate("SI.t0 -= 1e7")
    p.wait_for_function("SD.ph === 'res'")
    assert "Temps écoulé" in p.locator(".lesson").inner_text()
    p.click("[data-a=sdquit]")
    # Réponses écrites : accents, article et une lettre d'écart acceptés ; un autre mot refusé.
    assert p.evaluate("[sameAnswer('Fémur', 'le femur'), sameAnswer('Nerf médian', 'median'), sameAnswer('Olécrane', 'olecrâne'), sameAnswer('Cubitus', 'ulna'), sameAnswer('Fémur', 'tibia'), sameAnswer('Fémur', ''), sameAnswer('12', '13')]") == [True, True, True, True, False, False, False]
    p.click('[data-a="sdset:how.ecrire"]')
    p.click('[data-a="sdgo:no"]')
    p.evaluate("vite()")
    p.evaluate("recallDefi()")
    p.fill("#siw", p.evaluate("SI.qs[0].good"))
    p.keyboard.press("Enter")
    assert p.evaluate("SI.n === 1 && SI.ok === 1")
    p.wait_for_function("document.activeElement.id === 'siw'")
    # Touche Retour pendant le rappel : la partie s'arrête, la barre du bas revient.
    p.go_back()
    p.wait_for_function("!SI && !SD")
    assert p.locator("header nav").is_visible()
    # Tournoi : cinq épreuves, un total, un record.
    p.goto(o.url + "#cours/si-defi")
    p.click("[data-a=sdtour]")
    for i in range(5):
        p.wait_for_function("(i) => SD?.tour && SD.ph === 'cd' && SD.ep === DEFI_KEYS[i]", arg=i)
        p.evaluate("() => { vite(); recallDefi(); tout(true); }")
        if i < 4:
            p.click("[data-a=sdnext]")
    assert "Tournoi terminé" in p.locator(".lesson").inner_text()
    o.photo(p, "tournoi", True)
    assert p.evaluate("S.log.at(-1).p === SD.tour.done.reduce((a, r) => a + r.p, 0) && defiBest('tour') === S.log.at(-1).p")
    p.click("[data-a=sdquit]")
    o.photo(p, "competition_apres", True)
    # Une fiche contre la montre, et la tâche du jour.
    p.goto(o.url + "#cours/si-os.main")
    p.click('[data-a="sdsheet:os.main"]')
    p.wait_for_function("SD?.units.length === 1 && SD.units[0].id === 'os.main'")
    p.click("[data-a=sdquit]")
    taches = p.evaluate("""() => { act.siplan(5); sheetsLeft(nursePlan()).slice(0, 6).forEach(x => gradeSheet(x.key, 1)); const v = Date.now, out = [];
      for (let i = 0; i < 7; i++) { Date.now = () => v() + i * 864e5; out.push(nurseTasks(nursePlan()).filter(t => /^Compétition/.test(t.t)).length); } return out; }""")
    assert sorted(taches) == [0, 1, 1, 1, 1, 1, 1], taches


@test
def francais_contenu(o):
    """Chaque leçon est complète ; la conjugaison calculée donne les formes attendues."""
    p = o.page(hash="#cours/fr")
    casse = p.evaluate("""() => { const out = []; for (const { key, l } of frenchLessons) {
        if (!l.read.includes('<') || /[*]|undefined| \\| /.test(l.read)) out.push([key, 'texte']);
        if (l.items.length < 2 || seriesLength(l) < 8) out.push([key, l.items.length]);
        for (const q of l.items) {
          if (!q.ask || !q.good || (q.bad.length && new Set([q.good, ...q.bad]).size !== q.bad.length + 1)) out.push([key, q.ask]);
          if (/>>|\\|\\||##/.test(JSON.stringify(q))) out.push([key, 'signe oublié', q.ask]); }
        if (l.verbs) for (const v of l.verbs.v) if (!VERB_LIST.includes(v)) out.push([key, v]); } return out; }""")
    assert casse == [], casse[:5]
    assert p.evaluate("[frenchLessons.length, new Set(frenchLessons.map(x => x.key)).size]") == [151, 151]
    formes = {"appeler pr 0": "appelle", "acheter fu 2": "achètera", "céder fu 0": "céderai", "envoyer fu 0": "enverrai", "manger im 0": "mangeais", "manger im 3": "mangions",
        "commencer ps 5": "commencèrent", "commencer pr 3": "commençons", "étudier im 3": "étudiions", "être si 2": "fût", "venir ps 3": "vînmes", "avoir sp 2": "ait", "voir sp 4": "voyiez",
        "vaincre pr 2": "vainc", "résoudre pr 5": "résolvent", "haïr ps 3": "haïmes", "aller ip 1": "va", "manger ip 1": "mange", "ouvrir ip 1": "ouvre", "finir ip 1": "finis",
        "aller pc 5": "sont allés", "courir fu 0": "courrai", "mourir co 5": "mourraient", "vivre ps 2": "vécut", "croire sp 0": "croie", "créer pr 0": "crée", "essuyer pr 5": "essuient"}
    for k, v in formes.items():
        inf, t, n = k.split()
        assert p.evaluate("([a, b, c]) => conjugate(a, b, c)", [inf, t, int(n)]) == v, k
    # Les accents comptent, pas les majuscules ni l'apostrophe.
    assert p.evaluate("[frSame('ÉTÉ', 'été'), frSame('ete', 'été'), frSame(\"j’ai\", \"j'ai\"), frSame('chefs-d’oeuvre', \"chefs-d'œuvre\"), frSame('Baux.', 'baux'), frSame('', 'a')]") == [True, False, True, True, True, False]
    assert p.evaluate("rightWords('Il a mangé sans faim.', 'il mangé sans fin').map(w => +w.ok)") == [1, 0, 1, 1, 0]


@test
def francais_epreuves(o):
    """Accueil : soins et français ont les mêmes conditions que les six épreuves."""
    p = o.page(largeur=360)
    p.wait_for_selector(".rooms")
    assert p.locator(".room").count() == 36
    # Les quatre programmes de français se choisissent dès l'accueil.
    assert p.locator('[data-a^="frplan:"]').count() == 4
    o.photo(p, "accueil_programmes", True)
    o.largeur_ok(p)
    for carte in p.evaluate("[...document.querySelectorAll('[data-a^=qkset]')].map(b => b.dataset.a.split(':')[1])"):
        p.goto(o.url + "#seance")
        p.click(f'[data-a="qkset:{carte}"]')
        p.wait_for_selector("[data-a=qkgo]")
        o.largeur_ok(p)
        assert p.locator('[data-a="qkt:60"]').get_attribute("aria-pressed") == "true"
        p.click("[data-a=qkgo]")
        f, ep = carte.split("-")
        assert p.locator("header nav").is_hidden()
        if f == "sd":
            assert p.evaluate("SD.tl") == 60
            p.evaluate("() => { SD.t0 -= 3000; defiTick(); }")
            p.click("[data-a=sdquit]")
        elif f in ("fs", "pm", "cg", "my"):  # joués en entier dans figures_defis et pays_defis
            assert p.evaluate("FJ.tl") == 60
            p.click("[data-a=fsquit]")
        else:
            assert p.evaluate("FE.tl") == 60
            p.evaluate("() => { FE.t0 -= 3000; frTick(); }")
            p.wait_for_selector("#frclk")
            o.largeur_ok(p)
            o.photo(p, "francais_" + ep, True)
            p.evaluate("() => { FE.t0 -= 1e6; frTick(); }")  # temps écoulé : le rappel commence seul
            p.wait_for_selector("#fr0")
            o.largeur_ok(p)
            for i, bon in enumerate(p.evaluate("FE.items.map(x => x.good)")):
                p.fill(f"#fr{i}", bon)
            p.wait_for_timeout(750)
            p.locator("[data-a=frcheck]").first.click()
            texte = p.locator(".lesson").inner_text()
            assert "Sans faute" in texte and "réussi" in texte, (ep, texte[:200])
            assert p.evaluate("(e) => frLevel(e)", ep) >= 1
            p.click("[data-a=frquit]")
        p.wait_for_function("location.hash === '#seance'")
    # Toutes les quantités se tirent, sans doublon.
    assert p.evaluate("""() => { const out = []; for (const ep of FR_KEYS) for (const n of FR_GAMES[ep].L) { frSeen.clear(); const l = drawFrItems(ep, n), size = l.reduce((a, x) => a + x.size, 0);
        if (size < n || size > n + 14 || new Set(l.map(x => x.id)).size !== l.length) out.push([ep, n, size]); } return out; }""") == []
    # Des erreurs : pas de niveau, correction affichée.
    p.goto(o.url + "#seance/fr-di")
    p.click("[data-a=qkgo]")
    p.evaluate("() => { frPhase('mem'); frPhase('rec'); FE.t0 -= 1000; act.frcheck('', $('[data-a=frcheck]')); act.frcheck('', $('[data-a=frcheck]')); }")
    assert "À revoir" in p.locator(".lesson").inner_text() and p.evaluate("S.log.at(-1).s") == 0
    p.go_back()
    p.wait_for_function("!FE")
    assert p.locator("header nav").is_visible()


@test
def francais_series_et_programme(o):
    p = o.page(largeur=360, hash="#cours/fr")
    p.evaluate("() => { window.rep = (juste) => { const n0 = FQ.n, q = FQ.qs[FQ.n]; if (q.kind === 'hunt') { FQ.shownAt = 0; if (!juste) act.frspot(q.at < 0 ? 0 : -1); else act.frspot(q.at); if (FQ.n === n0 && FQ.given === null && $('#frw')) { $('#frw').value = juste ? q.good : 'zzz'; act.frok(); } if (FQ.given !== null) act.frnext(); return; } const v = juste ? q.good : (q.bad[0] || 'zzz'); if (q.choices) act.frpick(q.choices.indexOf(v)); else { $('#frw').value = v; act.frok(); } if (FQ.given !== null) { largeur = document.documentElement.scrollWidth; act.frnext(); } }; }")
    p.click("[data-a=frtest]")
    assert p.evaluate("FQ.qs.length") == 32
    for i in range(32):
        p.evaluate("(j) => rep(j)", i % 3 != 0)
    t = p.locator(".lesson").inner_text()
    assert "sur 20" in t and "À revoir" in t, t[:200]
    o.largeur_ok(p)
    o.photo(p, "francais_test", True)
    rates = p.evaluate("frMissed().length")
    assert 0 < rates <= 11
    p.click("[data-a=fragain]")
    p.evaluate("() => { while (FQ.n < FQ.qs.length) rep(true); }")
    assert p.evaluate("frMissed().length") == 0
    p.click("[data-a=frquit]")
    # Dictée : la voix n'est pas indispensable au test.
    p.evaluate("act.frdict()")
    p.fill("#frw", "xx")
    p.keyboard.press("Enter")
    assert p.locator(".fix").count() > 2
    p.click("[data-a=frquit]")
    # Séance intense : les blocs s'enchaînent, puis le bilan.
    p.click('[data-a="frintense:15"]')
    for i in range(6):
        p.evaluate("() => { if (FQ) { while (FQ.n < FQ.qs.length) rep(true); } else { frPhase('mem'); frPhase('rec'); frPhase('res'); } }")
        o.largeur_ok(p)
        if i == 5:
            p.evaluate("() => { FM.end = Date.now(); render(); }")
            p.click("[data-a=frstop]")
        else:
            p.click("[data-a=frmore]")
    assert "Séance terminée" in p.locator(".lesson").inner_text() and p.evaluate("FM.done.length") == 6
    o.photo(p, "francais_intense", True)
    p.click("[data-a=frquit]")
    assert p.evaluate("doneToday('fri')")
    # Programmes : chaque tâche mène quelque part ; toutes les leçons tiennent dans la durée annoncée.
    for k, fin in (("1", 52), ("2", 26), ("3", 16), ("4", 10)):
        p.goto(o.url + "#cours/fr-prog")
        p.evaluate("(k) => act.frplan(k)", k)
        p.wait_for_selector("[data-a=frrestart]")
        o.largeur_ok(p)
        jours = p.evaluate("(() => { const p = frPlan(), l = frSchedule(p, p.start, FR_ORDER); return [l.length, l.filter(x => x.lessons.length).pop().d - p.start + 1, l.flatMap(x => x.lessons).length]; })()")
        assert jours[0] == fin * 7 and jours[1] <= fin * 7 and jours[2] == 151, (k, jours)
    # Le programme entier est affiché : chaque leçon une fois, avec sa date ; une leçon s'ouvre au toucher.
    p.goto(o.url + "#cours/fr-prog")
    p.evaluate("act.frplan(1)")
    p.wait_for_selector(".stage")
    assert p.evaluate("[document.querySelectorAll('.stage .less a').length, new Set([...document.querySelectorAll('.stage .less a')].map(a => a.hash)).size, document.querySelectorAll('.stage').length]") == [151, 151, 13]
    assert "consolidation" in p.locator(".stage").last.inner_text()
    o.largeur_ok(p)
    o.photo(p, "francais_programme", True)
    p.locator(".stage .less a").first.click()
    p.wait_for_function("LE?.key === FR_ORDER[0].key")
    casse = p.evaluate("""() => { const out = [], v = Date.now; for (const k of [1, 2, 3, 4]) { act.frplan(k); for (let i = 0; i < 7; i++) { Date.now = () => v() + i * 864e5;
        const l = todayTasks(); if (!l.length) out.push([k, i]); for (const t of l) { const [a, x] = t.a.split(':'); if (!act[a] || !GROUPS[t.s] || (a === 'cropen' && !findLesson(x))) out.push(t); } } } Date.now = v; return out; }""")
    assert casse == [], casse[:3]
    p.goto(o.url + "#seance")
    p.wait_for_selector(".tasks")
    assert "Français" in p.locator("main").inner_text()
    o.photo(p, "accueil_francais", True)
    # Le conseil de lecture du programme mémoire ne propose jamais une leçon de français.
    assert p.evaluate("(() => { act.cropen('fo.accents'); LE = null; return !suggestedLesson().c.g; })()")
    # Une révision note les leçons dues.
    p.evaluate("() => { setUnit('cours', 'fo.accents', [1, today(), today() - 7, 20]); act.frreview(); while (FQ.n < FQ.qs.length) rep(true); }")
    assert p.evaluate("lessonUnit('fo.accents')[0] === 2 && lessonUnit('fo.accents')[1] > today()")
    # Calendrier.
    ics = p.evaluate("planIcs(frEvents(frPlan()), frTime())")
    assert ics.count("BEGIN:VEVENT") == ics.count("END:VEVENT") > 40 and max(len(x.encode()) for x in ics.split("\r\n")) <= 75


@test
def francais_niveau_expert(o):
    """Chasse aux fautes, examen de cent questions, grande dictée, page des six preuves, couverture des livres."""
    p = o.page(largeur=360, hash="#cours/fr-objectif")
    p.wait_for_selector("[data-a=frexpert]")
    o.largeur_ok(p)
    o.photo(p, "objectif", True)
    assert p.evaluate("frGoals().map(x => x.now)") == [0] * 6
    p.evaluate("""() => { window.rep = (juste) => { const n0 = FQ.n, q = FQ.qs[FQ.n]; FQ.shownAt = 0;
        if (q.kind === 'hunt') { act.frspot(juste ? q.at : q.at < 0 ? 0 : -1); if (FQ.n === n0 && FQ.given === null && $('#frw')) { $('#frw').value = juste ? q.good : 'zzz'; act.frok(); } }
        else if (q.choices) act.frpick(q.choices.indexOf(juste ? q.good : q.bad[0])); else { $('#frw').value = juste ? q.good : 'zzz'; act.frok(); }
        if (FQ.given !== null) act.frnext(); }; window.tout = (non = 0) => { const n = FQ.qs.length; for (let i = 0; i < n; i++) rep(i >= non); }; }""")
    # Chaque phrase de la chasse : une faute au plus, une leçon qui existe, la bonne correction acceptée.
    casse = p.evaluate("""() => CHASSE.map(huntQuestion).filter(q => q.at >= 0 ? (!findLesson(q.key) || q.words.join(' ') !== q.ask || frSame(q.words[q.at], q.good) || q.full === q.ask) : /[{}|@]/.test(q.full)).map(q => q.ask)""")
    # Une majuscule fautive ne se voit pas dans frSame : ces deux phrases se jouent quand même.
    assert all("ivoiriens" in x or "Français" in x for x in casse), casse
    p.click('[data-a="frhunt"]')
    o.largeur_ok(p)
    o.photo(p, "chasse", True)
    p.evaluate("tout()")
    assert "15" in p.locator(".big").inner_text() and p.evaluate("[S.log.at(-1).d, S.log.at(-1).s]") == ["frc", 15]
    p.click("[data-a=frquit]")
    # Toucher le bon mot mais mal l'écrire ne compte pas.
    p.evaluate("() => { openFrSeries('chasse', [huntQuestion(CHASSE[0])]); FQ.shownAt = 0; act.frspot(FQ.qs[0].at); $('#frw').value = 'cueillis'; act.frok(); }")
    assert "mauvaise correction" in p.locator(".lesson").inner_text()
    p.click("[data-a=frquit]")
    # Examen : cent questions, note, horloge, trois réussites de suite.
    p.goto(o.url + "#cours/fr-objectif")
    p.click(".big1[data-a=frexpert]")
    assert p.evaluate("[FQ.qs.length, new Set(FQ.qs.map(q => q.ask + q.good)).size]") == [100, 100]
    assert p.evaluate("FRENCH_COURSES.every(c => FQ.qs.filter(q => q.kind !== 'hunt' && q.key.startsWith(c.id + '.')).length === 21)")
    assert ":" in p.locator("#frexam").inner_text()
    p.evaluate("tout(10)")
    assert p.evaluate("[S.log.at(-1).d, S.log.at(-1).s, streakOf('frx', e => e.s >= 90)]") == ["frx", 90, 1]
    o.largeur_ok(p)
    o.photo(p, "examen_expert", True)
    p.click("[data-a=frquit]")
    p.evaluate("act.frexpert()")
    p.evaluate("() => { rep(true); FQ.t0 -= 4e6; frExamTick(); }")
    assert "Temps écoulé" in p.locator(".lesson").inner_text() and p.evaluate("streakOf('frx', e => e.s >= 90)") == 0
    p.click("[data-a=frquit]")
    # Grande dictée : le texte tapé reste, les fautes se comptent, les mots en trop aussi.
    p.evaluate("act.frbig()")
    p.wait_for_selector("#frbig")
    o.largeur_ok(p)
    o.photo(p, "grande_dictee", True)
    for i in range(5):
        p.locator("#frbig").press_sequentially(p.evaluate("FG.d.l[FG.i]") + " ", delay=0)
        if i < 4:
            p.click("[data-a=frbignext]")
    p.click("[data-a=frbigcheck]")
    assert "Zéro faute" in p.locator(".lesson").inner_text(), p.locator(".lesson").inner_text()[:200]
    assert p.evaluate("[dictationFaults('Il a plu hier.', 'il a plu hier'), dictationFaults('Il a plu hier.', 'il à plu'), dictationFaults('Il a plu.', 'il a bien plu')]") == [0, 2, 1]
    p.click("[data-a=frbig]")
    assert p.evaluate("FG.given === '' && FG.d.t !== S.pref.v.frd.at(-1)")
    p.go_back()
    p.wait_for_function("!FG || location.hash !== '#cours/fr-dictee'")
    # Les six preuves réunies s'affichent.
    p.goto(o.url + "#cours/fr-objectif")
    p.evaluate("""() => { const u = {}; frenchLessons.forEach(x => u[x.key] = [3, today() + 90, today(), 30]); saveDoc('cours', { u });
        for (let i = 0; i < 3; i++) { logPractice('frx', 95, 100); logPractice('frc', 15, 15); logPractice('frg', 90, 91); }
        for (const k of FR_KEYS) logEntry({ d: 'fr' + k, s: 40, n: 40, t: 50, l: 60 }); render(); }""")
    assert "Les six sont réunies" in p.locator("main").inner_text()
    o.photo(p, "objectif_atteint", True)
    # Couverture : chaque chapitre des livres renvoie à des leçons qui existent.
    lignes = [x.split("\t") for x in (RACINE / "docs/couverture-francais.tsv").read_text(encoding="utf-8").splitlines() if x and not x.startswith("#")]
    cles = set(p.evaluate("frenchLessons.map(x => x.key)"))
    citees = {k for x in lignes for k in x[2].split() if not x[2].startswith("-")}
    assert len(lignes) > 250 and citees <= cles, sorted(citees - cles)
    assert all(len(x) == 4 or not x[2].startswith("-") for x in lignes), "un chapitre écarté doit dire pourquoi"


@test
def figures_de_style(o):
    """Fiches justes, séries, suivi par figure, examen, preuves, et chaque entrée des deux livres couverte."""
    p = o.page(largeur=360, hash="#cours/fs")
    p.wait_for_selector(".less")
    # Les fiches : tout est rempli, les renvois existent, aucun exemple ne sert à deux figures.
    casse = p.evaluate("""() => { const out = [], vus = new Set();
        for (const f of FIGURES) { if (!f.d || !f.e || !f.m || !f.art || f.ex.length < 2) out.push(['vide', f.id]);
            for (const x of f.x) if (!FIG[x]) out.push(['renvoi', f.id, x]);
            if (norm(f.d).includes(norm(f.n))) out.push(['nom dans la définition', f.id]);
            if (figLures(f).length < 8) out.push(['peu de leurres', f.id]);
            for (const e of f.ex) { if (vus.has(e.t)) out.push(['double', e.t]); vus.add(e.t); } }
        for (const q of allTraps()) if (new Set(q.choices).size !== 3 || q.choices.some(c => !FIG[slug(c)])) out.push(['piège', q.ask]);
        for (const x of figureLessons) for (const q of x.l.items) if (q.bad.length && new Set([q.good, ...q.bad]).size !== q.bad.length + 1) out.push(['choix', x.key, q.ask]);
        return out; }""")
    assert casse == [], casse[:5]
    # Les jeux de lettres respectent leur propre règle.
    assert p.evaluate("""FIG.palindrome.ex.every(e => norm(e.t) === [...norm(e.t)].reverse().join('')) && FIG.pangramme.ex.slice(0, 2).every(e => new Set(norm(e.t).replace(/[0-9]/g, '')).size === 26)
        && !norm(FIG.lipogramme.ex[1].t.split('(')[0]).includes('e') && [['Chien', 'niche'], ['Marie', 'aimer'], ['imaginer', 'migraine'], ['AlcofribasNasier', 'FrançoisRabelais']].every(([a, b]) => [...norm(a)].sort().join('') === [...norm(b)].sort().join(''))""")
    # Le français garde ses 151 leçons et ses questions.
    assert p.evaluate("[frenchLessons.length, figureLessons.length, FRENCH_COURSES.length]") == [151, 28, 4]
    # Le nom écrit : accents et article libres, autre nom accepté, faute refusée.
    assert p.evaluate("[figSame('Metaphore', FIG.metaphore), figSame(\"l'oxymoron\", FIG.oxymore), figSame('une épistrophe', FIG.epiphore), figSame('litote', FIG.oxymore), figSame('', FIG.litote)]") == [True, True, True, False, False]
    p.evaluate("""() => { window.repf = (juste) => { const q = FQS.qs[FQS.n], n = FQS.n; answerFigure(juste ? q.good : q.choices ? q.choices.find(c => c !== q.good) : 'zzz'); if (FQS.n === n) act.fsnext(); };
        window.toutf = (faux = 0) => { while (FQS.n < FQS.qs.length) repf(FQS.n >= faux); }; }""")
    # Une série : la bonne réponse au toucher, l'astuce, puis le suivi.
    p.click("[data-a=fstrain]")
    assert p.evaluate("FQS.qs.length") == 12
    p.wait_for_timeout(300)
    p.locator(".opts button").nth(p.evaluate("FQS.qs[0].choices.indexOf(FQS.qs[0].good)")).click()
    assert "Juste." in p.locator(".lesson").inner_text() and "Astuce" in p.locator(".lesson").inner_text()
    o.largeur_ok(p)
    p.click("[data-a=fsnext]")
    p.evaluate("toutf()")
    assert p.evaluate("[S.log.at(-1).d, S.log.at(-1).s, FIGURES.filter(f => figStreak(f.id) === 1).length]") == ["fsq", 12, 12]
    p.click("[data-a=fsquit]")
    # Le choix seul ne suffit jamais : la figure devient sûre quand le nom est écrit ; une erreur la remet à zéro.
    assert p.evaluate("""(() => { const q = (typed) => ({ fig: 'litote', typed }), s = [];
        for (const t of [0, 0, 0, 0, 1]) { markFigure(q(!!t), true); s.push(figStreak('litote')); } markFigure(q(true), false); s.push(figStreak('litote')); return s.slice(-3); })()""") == [2, 3, 0]
    # Pièges, test, examen.
    p.evaluate("act.fstrap()")
    assert p.evaluate("FQS.qs.length") == 15
    o.photo(p, "figures_piege", True)
    p.evaluate("toutf(1)")
    assert p.evaluate("[S.log.at(-1).d, S.log.at(-1).s]") == ["fsp", 14] and "À revoir" in p.locator(".lesson").inner_text()
    p.click("[data-a=fsagain]")
    assert p.evaluate("FQS.qs.length") == 1
    p.evaluate("act.fstest()")
    p.evaluate("toutf(5)")
    assert "Rares" in p.locator(".lesson").inner_text() and p.evaluate("S.log.at(-1).n") == 24
    p.goto(o.url + "#cours/fs-objectif")
    p.click(".big1[data-a=fsexam]")
    assert p.evaluate("[FQS.qs.length, new Set(FQS.qs.map(q => q.fig)).size, FQS.qs.filter(q => q.typed).length]") == [50, 50, 20]
    o.largeur_ok(p)
    p.evaluate("toutf(5)")
    assert "Niveau expert atteint" in p.locator(".lesson").inner_text() and p.evaluate("streakOf('fsx', e => e.s >= 45)") == 1
    o.photo(p, "figures_examen", True)
    p.evaluate("act.fsexam()")
    p.evaluate("() => { repf(true); FQS.t0 -= 4e6; figTick(); }")
    assert "Temps écoulé" in p.locator(".lesson").inner_text() and p.evaluate("streakOf('fsx', e => e.s >= 45)") == 0
    # Dictionnaire : chercher par idée ou par autre nom.
    p.goto(o.url + "#cours/fs-dico")
    p.fill("#fsfind", "zeugma")
    assert p.locator(".fig:visible").count() == 1
    p.fill("#fsfind", "qqqq")
    assert "Aucune figure" in p.locator("#fsnone").inner_text()
    # Une erreur dans une leçon de figures ne passe pas dans les erreurs de français.
    assert p.evaluate("(() => { act.cropen('fs.repeter'); act.crex(); const n = frMissed().length; answer(['zzz']); return frMissed().length === n; })()")
    # Révision.
    p.evaluate("() => { setUnit('cours', 'fs.sons', [1, today(), today() - 7, 20]); act.fsreview(); toutf(); }")
    assert p.evaluate("lessonUnit('fs.sons')[0] === 2 && lessonUnit('fs.sons')[1] > today()")
    # Programmes : tout tient dans la durée annoncée, chaque tâche mène quelque part, le calendrier est complet.
    for k, fin in (("1", 13), ("2", 5)):
        p.goto(o.url + "#cours/fs-prog")
        p.evaluate("(k) => act.fsplan(k)", k)
        p.wait_for_selector("[data-a=fsrestart]")
        o.largeur_ok(p)
        jours = p.evaluate("(() => { const p = figPlan(), l = frSchedule(p, p.start, figureLessons); return [l.length, l.filter(x => x.lessons.length).pop().d - p.start + 1, l.flatMap(x => x.lessons).length]; })()")
        assert jours[0] == fin * 7 and jours[1] <= fin * 7 and jours[2] == 28, (k, jours)
        assert p.evaluate("planIcs(figEvents(figPlan()), '19:30').split('BEGIN:VEVENT').length - 1") == fin * 7
    casse = p.evaluate("""() => { const out = [], v = Date.now; for (let i = 0; i < 7; i++) { Date.now = () => v() + i * 864e5;
        const l = todayTasks(); if (!l.length) out.push(i); for (const t of l) { const [a, x] = t.a.split(':'); if (!act[a] || !GROUPS[t.s] || (a === 'cropen' && !findLesson(x))) out.push(t); } } Date.now = v; return out; }""")
    assert casse == [], casse[:3]
    p.goto(o.url + "#seance")
    p.wait_for_selector(".tasks")
    assert "Figures de style" in p.locator("main").inner_text()
    # Les six preuves réunies.
    p.goto(o.url + "#cours/fs-objectif")
    p.evaluate("""() => { const u = {}; figureLessons.forEach(x => u[x.key] = [3, today() + 90, today(), 30]); saveDoc('cours', { u });
        save('pref', { ...S.pref.v, fsm: Object.fromEntries(FIGURES.map(f => [f.id, 3])) });
        for (let i = 0; i < 3; i++) { logPractice('fsx', 46, 50); logPractice('fsp', 15, 15); }
        for (const k of FJ_KEYS) logEntry({ d: 'fs' + k, s: 18, n: 18, t: 50, l: 60 }); render(); }""")
    assert "Les six sont réunies" in p.locator("main").inner_text(), p.locator("main").inner_text()[:600]
    # Couverture des deux livres.
    lignes = [x.split("\t") for x in (RACINE / "docs/couverture-figures.tsv").read_text(encoding="utf-8").splitlines() if x and not x.startswith("#")]
    connus = set(p.evaluate("[...FIGURES.map(f => f.id), ...figureLessons.map(x => x.key)]"))
    assert len(lignes) > 250 and {x[0] for x in lignes} == {"Ricalens-Pourchot", "Porée"}
    for x in lignes:
        assert (x[2] == "-" and len(x) == 4) or set(x[2].split()) <= connus, x


@test
def figures_defis(o):
    """Cinq défis : trois secondes, une minute, étiquettes à replacer, niveau gagné, retour à l'accueil."""
    p = o.page(largeur=360)
    for ep in p.evaluate("FJ_KEYS"):
        p.goto(o.url + "#seance/fs-" + ep)
        p.click("[data-a=qkgo]")
        assert p.evaluate("FJ.tl === 60 && FJ.ph === 'cd' && FJ.items.length === 4")
        p.evaluate("() => { FJ.t0 -= 3000; figGameTick(); }")
        p.wait_for_selector("#fjclk")
        o.largeur_ok(p)
        o.photo(p, "figures_" + ep, True)
        p.evaluate("() => { FJ.t0 -= 1e6; figGameTick(); }")  # temps écoulé : le rappel commence seul
        p.wait_for_selector("#fjtags")
        o.largeur_ok(p)
        for i in range(4):
            assert p.evaluate("FJ.at") == i
            k = p.evaluate("(i) => FJ.bank.findIndex((t, k) => t === FJ.items[i].tag && !FJ.put.includes(k))", i)
            p.click(f'[data-a="fjtag:{k}"]')
        p.wait_for_timeout(750)
        p.click("[data-a=fjcheck]")
        texte = p.locator(".lesson").inner_text()
        assert "Sans faute" in texte and "réussi" in texte, (ep, texte[:200])
        p.click("[data-a=fsquit]")
        p.wait_for_function("location.hash === '#seance'")
    # Toutes les quantités se tirent, sans doublon.
    assert p.evaluate("""() => { const out = []; for (const ep of FJ_KEYS) for (const n of FIG_STEPS) { const l = drawFigItems(ep, n);
        if (l.length !== n || new Set(l.map(x => x.id)).size !== n || l.some(x => !x.tag || !x.show)) out.push([ep, n, l.length]); } return out; }""") == []
    # Trente étiquettes : la case active reste visible au-dessus des étiquettes ; vider une case rend l'étiquette.
    p.evaluate("startFigGame('ex', { n: 30, from: 'seance' })")
    p.evaluate("figPhase('mem'); figPhase('rec')")
    p.evaluate("() => { for (let i = 0; i < 14; i++) act.fjtag(FJ.put.indexOf(-1)); }")
    p.wait_for_timeout(200)
    boites = p.evaluate("[document.querySelector('.slots .on').getBoundingClientRect().bottom, document.querySelector('#fjtags').getBoundingClientRect().top, document.querySelector('.slots .on').getBoundingClientRect().top]")
    assert boites[0] <= boites[1] + 1 and boites[2] >= 0, boites
    o.photo(p, "figures_trente")
    n = p.locator("#fjtags button").count()
    p.evaluate("act.fjslot(3)")
    assert p.locator("#fjtags button").count() == n + 1 and p.evaluate("FJ.at") == 3
    p.go_back()
    p.wait_for_function("!FJ")
    assert p.locator("header nav").is_visible()


# Les 193 membres de l'ONU, codes ISO.
ONU = (
    "AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG "
    "CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH "
    "GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ "
    "LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG "
    "NI NL NO NP NR NZ OM PA PE PG PH PK PL PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN "
    "SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TZ UA UG US UY UZ VC VE VN VU WS YE ZA ZM "
    "ZW"
).split()


@test
def pays_du_monde(o):
    """Aucun pays oublié, réponses écrites, suivi, tour du monde repris, preuves, programmes."""
    p = o.page(largeur=360, hash="#cours/pm")
    p.wait_for_selector(".less")
    # Les 193 membres de l'ONU, plus Vatican, Palestine, Kosovo, Taïwan : rien ne manque, rien en double.
    codes = p.evaluate("STATES.map(x => x.c)")
    assert len(ONU) == 193 and sorted(codes) == sorted([*ONU, "VA", "PS", "XK", "TW"]), set(ONU) ^ set(codes)
    assert p.evaluate("CONTINENTS.map(z => inZone(z).length)") == [54, 35, 49, 45, 14]
    casse = p.evaluate("""() => { const out = [], noms = new Set();
        for (const x of COUNTRIES) { const f = FIGURES_BY_COUNTRY[x.c];
            if (!x.n || !x.cap || !x.tip || !f || !(f[0] > 0) || !(f[1] > 0) || !FLAG_ORDER.includes(x.c)) out.push(['vide', x.c]);
            if (noms.has(x.n)) out.push(['double', x.n]); noms.add(x.n);
            for (const v of neighbours(x.c)) if (!COUNTRY[v]) out.push(['voisin', x.c, v]);
            if (COUNTRY[x.c].cont !== 'Territoires' && !worldLessons.some(l => l.key === 'pm.' + x.reg && l.l.items.some(q => q.place === x.c) && l.l.items.some(q => q.flag === x.c))) out.push(['jamais demandé', x.c]); }
        for (const l of worldLessons) for (const q of l.l.items) if (!q.good || (q.bad.length && (q.bad.length < 2 || new Set([q.good, ...q.bad]).size !== q.bad.length + 1))) out.push(['choix', l.key, q.ask]);
        for (const f of FAMOUS) if (f.no.some(v => capitalSame(v, COUNTRY[f.c]))) out.push(['piège', f.c]);
        return out; }""")
    assert casse == [], casse[:5]
    # La population totale reste celle du monde ; les capitales changées récemment sont à jour.
    total = p.evaluate("STATES.reduce((a, x) => a + peopleOf(x.c), 0)")
    assert 8.0e9 < total < 8.5e9, total
    assert p.evaluate("[COUNTRY.GQ.cap, COUNTRY.ID.cap, COUNTRY.BI.cap, COUNTRY.KZ.cap, COUNTRY.NR.n]") == ["Ciudad de la Paz", "Jakarta", "Gitega", "Astana", "Naoero"]
    # Les planches de drapeaux ont la bonne taille.
    from PIL import Image

    for f in sorted(RACINE.glob("drapeaux-*.webp")):
        assert Image.open(f).size == (8 * 330, 5 * 220), f.name
    assert len(list(RACINE.glob("drapeaux-*.webp"))) * 40 >= p.evaluate("FLAG_ORDER.length")
    # Réponse écrite : accents libres, une faute de frappe passe, un autre lieu jamais.
    essais = [("yamousoukro", "CI", True), ("Kingston", "VC", False), ("Kingstown", "VC", True), ("le caire", "EG", True), ("Beijing", "CN", True), ("Malabo", "GQ", False), ("", "TG", False), ("Panama", "BH", False), ("Sydney", "AU", False), ("Le Cap", "ZA", True)]
    for texte, c, juste in essais:
        assert p.evaluate("([t, c]) => capitalSame(t, COUNTRY[c])", [texte, c]) == juste, (texte, c)
    for texte, c, juste in [("Islande", "IE", False), ("la cote d'ivoire", "CI", True), ("Niger", "NG", False), ("Congo", "CD", False), ("RDC", "CD", True), ("Nauru", "NR", True), ("guyane", "GY", False)]:
        assert p.evaluate("([t, c]) => countrySame(t, COUNTRY[c])", [texte, c]) == juste, (texte, c)
    p.evaluate("""() => { window.repw = (juste) => { const q = WQ.qs[WQ.n], n = WQ.n; answerWorld(juste ? q.good : q.choices ? q.choices.find(c => c !== q.good) : 'zzz'); if (WQ.n === n) act.pmnext(); };
        window.toutw = (faux = 0) => { while (WQ.n < WQ.qs.length) repw(WQ.n >= faux); }; }""")
    # Entraînement par zone, au toucher puis en écrivant.
    p.click('[data-a="pmzone:Océanie"]')
    p.click('[data-a="pmtrain:cap"]')
    assert p.evaluate("[WQ.qs.length, WQ.qs.every(q => COUNTRY[q.c].cont === 'Océanie' && q.choices)]") == [14, True]
    p.wait_for_timeout(300)
    p.locator(".opts button").nth(p.evaluate("WQ.qs[0].choices.indexOf(WQ.qs[0].good)")).click()
    assert "Juste." in p.locator(".lesson").inner_text()
    o.largeur_ok(p)
    p.click("[data-a=pmnext]")
    p.evaluate("toutw()")
    p.evaluate("act.pmtrain('cap'); toutw()")
    p.evaluate("act.pmtrain('cap')")
    assert p.evaluate("WQ.qs.every(q => q.typed && !q.choices)") and p.evaluate("sureCount('cap')") == 0
    p.fill("#pmw", p.evaluate("WQ.qs[0].good"))
    p.keyboard.press("Enter")
    assert p.evaluate("sureCount('cap')") == 1
    p.click("[data-a=pmnext]")
    p.click("[data-a=pmskip]")
    assert "Pas encore" in p.locator(".lesson").inner_text()
    p.click("[data-a=pmnext]")
    p.evaluate("toutw()")
    assert p.evaluate("[sureCount('cap'), S.log.at(-1).d]") == [13, "pmq"]
    for k in ("flag", "area", "pop"):
        p.evaluate("(k) => { act.pmquit(); act.pmtrain(k); toutw(1); }", k)
        o.largeur_ok(p)
    assert p.evaluate("worldStreak('AU', 'area') + worldStreak('NZ', 'area') > 0")
    p.click("[data-a=pmagain]")
    assert p.evaluate("WQ.qs.length") == 1
    p.evaluate("act.pmcompare()")
    assert p.evaluate("WQ.qs.length === 15 && WQ.qs.every(q => q.choices.length === 2)")
    p.evaluate("toutw(); act.pmtest(); toutw(4)")
    assert "Superficies" in p.locator(".lesson").inner_text() and p.evaluate("[S.log.at(-1).d, S.log.at(-1).s, S.log.at(-1).n]") == ["pme", 36, 40]
    # Tour du monde : chaque pays une fois, arrêt, retour, puis fin.
    p.evaluate("act.pmquit(); act.pmtourgo()")
    assert p.evaluate("[tourNow().l.length, new Set(tourNow().l).size, WQ.qs.every(q => q.typed)]") == [197, 197, True]
    p.evaluate("() => { for (let i = 0; i < 50; i++) repw(i > 5); }")
    p.click("[data-a=pmquit]")
    assert "50 sur 197" in p.locator("main").inner_text()
    p.reload()
    p.wait_for_selector("[data-a=pmtourgo]")
    p.click("[data-a=pmtourgo] >> nth=0")
    assert p.evaluate("[WQ.qs.length, tourNow().n, tourNow().ok]") == [147, 50, 44] and "51 / 197" in p.locator(".lesson").inner_text()
    p.evaluate("() => { while (WQ.n < WQ.qs.length) { answerWorld(WQ.qs[WQ.n].good); act.pmnext(); } }")
    assert "Objectif atteint" in p.locator(".lesson").inner_text()
    assert p.evaluate("[S.log.at(-1).s, S.log.at(-1).n, S.log.at(-1).z, tourStreak(), tourNow()]") == [191, 197, "Monde", 1, None]
    o.largeur_ok(p)
    p.click("[data-a=pmmiss]")
    assert p.evaluate("WQ.qs.length") == 6
    # Atlas : recherche, classement, fiche ouverte.
    p.goto(o.url + "#cours/pm-atlas")
    p.fill("#pmfind", "lome")
    assert p.locator(".atlas:visible").count() == 1
    p.locator(".atlas:visible summary").click()
    p.wait_for_selector(".atlas .land")
    assert "Voisins" in p.locator(".atlas:visible").inner_text()
    p.fill("#pmfind", "")
    p.click('[data-a="pmsort:area"]')
    assert "Russie" in p.locator(".atlas").first.inner_text()
    # Une leçon : une capitale écrite sans accent est juste.
    assert p.evaluate("""(() => { act.cropen('pm.afo1'); act.crex(); const l = findLesson('pm.afo1').l, i = l.items.findIndex(q => q.place === 'TG'); LE.order = [i, ...LE.order.filter(x => x !== i)]; LE.n = 0; askNext(); answer(['lome']); return LE.ok; })()""") == 1
    # Révision, programmes, calendrier, tâches.
    p.evaluate("() => { window.f = 1; setUnit('cours', 'pm.afn', [1, today(), today() - 7, 20]); act.pmreview(); while (WQ.n < WQ.qs.length) { answerWorld(WQ.qs[WQ.n].good); act.pmnext(); } }")
    assert p.evaluate("lessonUnit('pm.afn')[0] === 2 && lessonUnit('pm.afn')[1] > today()")
    for k, fin in (("1", 10), ("2", 6), ("3", 17)):
        p.goto(o.url + "#cours/pm-prog")
        p.evaluate("(k) => act.pmplan(k)", k)
        p.wait_for_selector("[data-a=pmrestart]")
        o.largeur_ok(p)
        jours = p.evaluate("(() => { const p = worldPlan(), l = frSchedule(p, p.start, worldLessons); return [l.length, l.filter(x => x.lessons.length).pop().d - p.start + 1, l.flatMap(x => x.lessons).length]; })()")
        assert jours[0] == fin * 7 and jours[1] <= fin * 7 and jours[2] == 39, (k, jours)
        assert p.evaluate("planIcs(worldEvents(worldPlan()), '18:30').split('BEGIN:VEVENT').length - 1") == fin * 7
    casse = p.evaluate("""() => { const out = [], v = Date.now; for (let i = 0; i < 7; i++) { Date.now = () => v() + i * 864e5;
        const l = todayTasks(); if (!l.length) out.push(i); for (const t of l) { const [a, x] = t.a.split(':'); if (!act[a] || !GROUPS[t.s] || (a === 'cropen' && !findLesson(x))) out.push(t); } } Date.now = v; return out; }""")
    assert casse == [], casse[:3]
    # Les sept preuves réunies.
    p.goto(o.url + "#cours/pm-objectif")
    p.evaluate("""() => { const u = {}; worldLessons.forEach(x => u[x.key] = [3, today() + 90, today(), 30]); saveDoc('cours', { u });
        save('pref', { ...S.pref.v, pmm: Object.fromEntries(STATES.map(x => [x.c, '3333'])) });
        for (let i = 0; i < 3; i++) logEntry({ d: 'pmt', s: 190, n: 197, t: 0, l: 0, z: 'Monde' });
        for (const k of WG_KEYS) logEntry({ d: 'pm' + k, s: 18, n: 18, t: 50, l: 60 }); render(); }""")
    assert "Les sept sont réunies" in p.locator("main").inner_text(), p.locator("main").inner_text()[:600]


@test
def pays_defis(o):
    """Cinq défis sur les pays, avec le déroulement des autres ; ceux des figures gardent leurs records à part."""
    p = o.page(largeur=360)
    for ep in p.evaluate("WG_KEYS"):
        p.goto(o.url + "#seance/pm-" + ep)
        p.click("[data-a=qkgo]")
        assert p.evaluate("FJ.f === 'pm' && FJ.tl === 60 && FJ.items.length === 4")
        p.evaluate("() => { figPhase('mem'); figPhase('rec'); }")
        o.largeur_ok(p)
        o.photo(p, "pays_" + ep, True)
        for i in range(4):
            k = p.evaluate("(i) => FJ.bank.findIndex((t, k) => t === FJ.items[i].tag && !FJ.put.includes(k))", i)
            p.click(f'[data-a="fjtag:{k}"]')
        p.wait_for_timeout(750)
        p.click("[data-a=fjcheck]")
        assert "Sans faute" in p.locator(".lesson").inner_text()
        p.click("[data-a=fjagain]")
        assert p.evaluate("FJ.f === 'pm' && FJ.items.length") == 6
        p.click("[data-a=fsquit]")
        p.wait_for_function("location.hash === '#seance'")
        assert p.evaluate("(e) => figGameLevel(e, 'pm')", ep) == 1
    assert p.evaluate("FJ_KEYS.every(k => figGameLevel(k) === 0)")
    # Une petite zone se complète avec le reste du monde ; toutes les quantités se tirent.
    assert p.evaluate("""() => { act.pmzone('Océanie'); const out = []; for (const ep of WG_KEYS) for (const n of FIG_STEPS) { const l = drawWorldItems(ep, n);
        if (l.length !== n || new Set(l.map(x => x.id)).size !== n) out.push([ep, n]); } return out; }""") == []


# Fiches bien formées, choix sans doublon, chaque fiche demandée dans sa leçon.
FICHES_JUSTES = """(id) => { const b = SHEET_BOOKS[id], out = [], noms = new Set(), indices = new Set(), lecons = new Set();
        for (const d of b.domains) for (const l of d.l) { if (lecons.has(l.id)) out.push(['leçon', l.id]); lecons.add(l.id); if (l.list.length < 4 || l.list.length > 40) out.push(['taille', l.id, l.list.length]); }
        for (const f of b.sheets) {
            if (!f.n || !f.clue || (f.k === 'C' && f.bad.length !== 3) || (f.k === 'R' && f.les.story.steps.length < 5) || /[|>]/.test(f.n + f.clue + f.date + f.more)) out.push(['forme', f.id]);
            if (noms.has(norm(f.n + (NO_NAME.includes(f.k) ? f.clue : '')))) out.push(['double', f.n]); noms.add(norm(f.n + (NO_NAME.includes(f.k) ? f.clue : '')));
            if (indices.has(norm(f.clue))) out.push(['indice double', f.clue]); indices.add(norm(f.clue));
            if (!NO_NAME.includes(f.k) && f.names.some(n => norm(n).length > 3 && (' ' + f.clue.toLowerCase() + ' ').includes(' ' + n.toLowerCase() + ' '))) out.push(['réponse visible', f.n]);
            if (!NO_NAME.includes(f.k) && !sheetSame(f.n, f)) out.push(['nom refusé', f.n]);
            const q = askSheet(f, 'n', false); if (q.choices.length !== 4 || new Set(q.choices.map(norm)).size !== 4) out.push(['choix', f.n, q.choices]);
            if (secondOf(b).has(f)) { const e = askSheet(f, 'd', false); if (e.choices.length !== 4 || new Set(e.choices).size !== 4) out.push(['seconde question', f.n, e.choices]); } }
        for (const x of b.entries) { if (!x.l.read || x.l.items.length < 5) out.push(['leçon vide', x.key]);
            if (x.l.list && x.l.list.some(f => !x.l.items.some(q => q.good === f.n))) out.push(['jamais demandée', x.key]); }
        return out; }"""


@test
def culture_generale(o):
    """Fiches bien formées et toutes demandées, réponses écrites, suivi, tour repris, examen, preuves, programmes."""
    p = o.page(largeur=360, hash="#cours/cg")
    p.wait_for_selector("details.stage")
    assert p.evaluate("[CULTURE.domains.length, CULTURE.sheets.length >= 2000, CULTURE.entries.length === CULTURE.domains.flatMap(d => d.l).length + 1]") == [13, True, True]
    casse = p.evaluate(FICHES_JUSTES, "cg")
    assert casse == [], (len(casse), casse[:12])
    # L'index du livre : chaque nom couvert renvoie à une vraie fiche, les noms écartés restent peu nombreux.
    index = [x.split("\t") for x in (RACINE / "docs/couverture-culture.tsv").read_text("utf-8").splitlines()[3:]]
    noms = set(p.evaluate("CULTURE.sheets.map(f => f.k === 'C' ? f.clue : f.n)"))
    assert len(index) > 1300 and sum(x[1].startswith("écarté") for x in index) < 240
    assert not [x for x in index if not x[1].startswith("écarté") and x[2] not in noms][:5]
    for texte, an in [("il y a 13,8 milliards d'années", -13.8e9), ("753 av. J.-C.", -753), ("v. 480-v. 425 av. J.-C.", -480), ("26 août 1789", 1789), ("Vᵉ siècle av. J.-C.", -450), ("XIVᵉ siècle", 1350), ("23-79", 23), ("vers 30", 30), ("25 décembre", None), ("15 mars 44 av. J.-C.", -44), ("63 av. J.-C.-14", -63)]:
        assert p.evaluate("(s) => sheetYear(s)", texte) == an, (texte, p.evaluate("(s) => sheetYear(s)", texte))
    # Réponse écrite : le nom de famille suffit, une faute passe, un autre nom jamais.
    essais = [("klimt", "Gustav Klimt", True), ("Kant", "Emmanuel Kant", True), ("nietzshe", "Friedrich Nietzsche", True), ("Manet", "Claude Monet", False), ("cruise", "Tom Cruise", True), ("", "Socrate", False), ("Platon", "Socrate", False), ("la tour eiffel", "Socrate", False)]
    for texte, nom, juste in essais:
        assert p.evaluate("([t, n]) => sheetSame(t, CULTURE.sheets.find(f => f.n === n))", [texte, nom]) == juste, (texte, nom)
    p.evaluate("""() => { window.repc = (juste) => { const q = KQ.qs[KQ.n], n = KQ.n; answerSheet(juste ? q.good : q.choices ? q.choices.find(c => c !== q.good) : 'zzz'); if (KQ.n === n) act.shnext(); };
        window.toutc = (faux = 0) => { while (KQ.n < KQ.qs.length) repc(KQ.n >= faux); }; }""")
    # Entraînement dans un domaine, au toucher puis en écrivant.
    p.select_option("#shzone", "musique")
    p.click('[data-a="shtrain:cg-n"]')
    assert p.evaluate("[KQ.qs.length, KQ.qs.every(q => CULTURE.byId[q.f].dom.id === 'musique' && q.choices)]") == [15, True]
    p.wait_for_timeout(300)
    p.locator(".opts button").nth(p.evaluate("KQ.qs[0].choices.indexOf(KQ.qs[0].good)")).click()
    assert "Juste." in p.locator(".lesson").inner_text()
    o.largeur_ok(p)
    p.click("[data-a=shnext]")
    p.evaluate("toutc(3)")
    assert p.evaluate("S.log.at(-1).d") == "cgq" and p.locator(".miss li").count() == 2
    o.photo(p, "culture_fin", True)
    # Un nom court n'est sûr qu'une fois écrit.
    assert p.evaluate("""() => { const f = CULTURE.sheets.find(x => x.n === 'Emmanuel Kant'), un = (t) => { openSheets(CULTURE, 'entr', [askSheet(f, 'n', t)]); toutc(); return sheetStreak(f, 'n'); }; return [un(false), un(false), un(false), un(true), sheetSure('n', CULTURE.sheets)]; }""") == [1, 2, 2, 3, 1]
    p.evaluate("openSheets(CULTURE, 'entr', [askSheet(CULTURE.sheets.find(x => x.n === 'Emmanuel Kant'), 'n', true)])")
    o.photo(p, "culture_ecrire", True)
    p.fill("#shw", "kant")
    p.keyboard.press("Enter")
    assert "Juste." in p.locator(".lesson").inner_text()
    p.evaluate("act.shquit(); act.shtrain('cg-d'); toutc()")
    assert p.evaluate("Object.values(S.pref.v.cgd).join('').match(/1/g).length") == 15
    # Test et examen : tous les domaines, aucune fiche deux fois.
    p.evaluate("act.shquit(); act.shtest('cg')")
    assert p.evaluate("[KQ.qs.length, new Set(KQ.qs.map(q => CULTURE.byId[q.f].dom.id)).size, KQ.qs.every(q => q.choices)]") == [40, 13, True]
    p.evaluate("toutc(4)")
    assert p.evaluate("[S.log.at(-1).d, S.log.at(-1).s, S.log.at(-1).n]") == ["cge", 36, 40]
    o.largeur_ok(p)
    p.evaluate("act.shexam('cg')")
    assert p.evaluate("[KQ.qs.length, new Set(KQ.qs.map(q => q.f)).size, new Set(KQ.qs.map(q => CULTURE.byId[q.f].dom.id)).size, KQ.qs.filter(q => q.typed).length > 40]") == [100, 100, 13, True]
    p.evaluate("toutc(10)")
    assert "Examen réussi" in p.locator(".lesson").inner_text() and p.evaluate("examStreak(CULTURE)") == 1
    # Tour d'un domaine : chaque fiche une fois, arrêt, retour, puis fin.
    p.evaluate("act.shquit(); act.shtour('cg-musique')")
    total = p.evaluate("domainSheets(CULTURE, 'musique').length")
    assert p.evaluate("[tourOf(CULTURE).l.length, new Set(tourOf(CULTURE).l).size]") == [total, total]
    p.evaluate("() => { for (let i = 0; i < 20; i++) repc(i > 3); }")
    p.click("[data-a=shquit]")
    assert f"20 sur {total}" in p.locator("main").inner_text()
    p.reload()
    p.wait_for_selector('[data-a="shtourgo:cg"]')
    p.click('[data-a="shtourgo:cg"]')
    assert p.evaluate("[KQ.qs.length, tourOf(CULTURE).ok]") == [total - 20, 16]
    p.evaluate("() => { while (KQ.n < KQ.qs.length) { answerSheet(KQ.qs[KQ.n].good); act.shnext(); } }")
    assert "Domaine réussi" in p.locator(".lesson").inner_text() and p.evaluate("[wonDomains(CULTURE).length, tourOf(CULTURE)]") == [1, None]
    p.click("[data-a=shmiss]")
    assert p.evaluate("KQ.qs.length") == 4
    # Recherche.
    p.goto(o.url + "#cours/cg-dico")
    p.fill("#shfind", "mozart")
    assert p.locator(".fiche").count() >= 1 and "Mozart" in p.locator(".fiche").first.inner_text()
    p.fill("#shfind", "zzzz")
    assert "Rien trouvé" in p.locator("#shfound").inner_text()
    p.fill("#shfind", "a")
    assert p.locator(".fiche").count() == 40
    # Révision d'une leçon.
    p.evaluate("() => { setUnit('cours', 'cg.univers', [1, today(), today() - 7, 20]); act.shreview('cg'); while (KQ.n < KQ.qs.length) { answerSheet(KQ.qs[KQ.n].good); act.shnext(); } }")
    assert p.evaluate("lessonUnit('cg.univers')[0] === 2 && lessonUnit('cg.univers')[1] > today()")
    # Programmes et calendrier : toutes les leçons sont placées, tous les jours sont couverts une fois.
    for k, fin in (("1", 156), ("2", 104), ("3", 52)):
        p.goto(o.url + "#cours/cg-prog")
        p.evaluate("(k) => act.shplan('cg-' + k)", k)
        p.wait_for_selector("[data-a='shrestart:cg']")
        o.largeur_ok(p)
        jours = p.evaluate("(() => { const p = sheetPlan(CULTURE), l = frSchedule(p, p.start, entryOrder(CULTURE)); return [l.length, l.filter(x => x.lessons.length).pop().d - p.start + 1, l.flatMap(x => x.lessons).length === CULTURE.entries.length]; })()")
        assert jours[0] == fin * 7 and jours[1] < fin * 7 * 0.7 and jours[2], (k, jours)
        assert p.evaluate("""(() => { const p = sheetPlan(CULTURE), e = sheetEvents(CULTURE, p), vus = new Set(); let double = 0;
            for (const x of e) for (let d = x.day; d <= (x.last ?? x.day); d += 7) { if (vus.has(d)) double++; vus.add(d); }
            return [double, e.filter(x => x.wd !== undefined).length, planIcs(e, '19:00').split('RRULE').length - 1]; })()""") == [0, 7, 7]
    casse = p.evaluate("""() => { const out = [], v = Date.now; for (let i = 0; i < 40; i++) { Date.now = () => v() + i * 864e5;
        const l = todayTasks(); if (!l.length) out.push(i); for (const t of l) { const [a, x] = t.a.split(':'); if (!act[a] || !GROUPS[t.s] || (a === 'cropen' && !findLesson(x))) out.push(t); } } Date.now = v; return out; }""")
    assert casse == [], casse[:3]
    # Les sept preuves réunies.
    p.goto(o.url + "#cours/cg-objectif")
    p.evaluate("""() => { const u = {}; CULTURE.entries.forEach(x => u[x.key] = [3, today() + 90, today(), 30]); saveDoc('cours', { u });
        const plein = Object.fromEntries(CULTURE.domains.flatMap(d => d.l).map(l => [l.id, '3'.repeat(l.list.length)])); save('pref', { ...S.pref.v, cgm: plein, cgd: plein });
        for (const d of CULTURE.domains) logEntry({ d: 'cgt', s: 95, n: 100, t: 0, l: 0, z: d.id });
        for (let i = 0; i < 3; i++) logEntry({ d: 'cgx', s: 92, n: 100, t: 0, l: 0 });
        for (const k of Object.keys(CULTURE.games)) logEntry({ d: 'cg' + k, s: 18, n: 18, t: 50, l: 60 }); render(); }""")
    assert "Les sept sont réunies" in p.locator("main").inner_text(), p.locator("main").inner_text()[:600]


@test
def culture_defis(o):
    """Cinq défis sur la culture générale ; la frise est toujours dans l'ordre du temps."""
    p = o.page(largeur=360)
    for ep in p.evaluate("Object.keys(CULTURE.games)"):
        p.goto(o.url + "#seance/cg-" + ep)
        p.click("[data-a=qkgo]")
        assert p.evaluate("FJ.f === 'cg' && FJ.tl === 60 && FJ.items.length === 4")
        p.evaluate("() => { figPhase('mem'); figPhase('rec'); }")
        o.largeur_ok(p)
        o.photo(p, "culture_" + ep, True)
        for i in range(4):
            k = p.evaluate("(i) => FJ.bank.findIndex((t, k) => t === FJ.items[i].tag && !FJ.put.includes(k))", i)
            p.click(f'[data-a="fjtag:{k}"]')
        p.wait_for_timeout(750)
        p.click("[data-a=fjcheck]")
        assert "Sans faute" in p.locator(".lesson").inner_text()
        p.click("[data-a=fsquit]")
        p.wait_for_function("location.hash === '#seance'")
        assert p.evaluate("(e) => figGameLevel(e, 'cg')", ep) == 1
    assert p.evaluate("""() => { const out = []; for (const z of ['tout', 'dix']) { save('pref', { ...S.pref.v, cgz: z }); for (const ep of Object.keys(CULTURE.games)) for (const n of FIG_STEPS) { const l = drawSheetItems(CULTURE, ep, n), an = l.map(x => CULTURE.byId[x.id].year);
        if (l.length !== n || new Set(l.map(x => x.id)).size !== n || (ep === 'fr' && an.some((y, i) => i && y <= an[i - 1]))) out.push([z, ep, n]); } } return out; }""") == []


@test
def mythologie(o):
    """Fiches et récits bien formés, étapes demandées dans l'ordre, définitions, suivi à part de la culture, couverture du livre."""
    p = o.page(largeur=360, hash="#cours/my")
    p.wait_for_selector("details.stage")
    casse = p.evaluate(FICHES_JUSTES, "my")
    assert casse == [], (len(casse), casse[:15])
    assert p.evaluate("[MYTHS.domains.length, MYTHS.sheets.length >= 1200, MYTHS.entries.filter(x => x.l.story).length >= 33]") == [17, True, True]
    # Chaque récit : l'épisode suivant est la bonne réponse, jamais l'épisode déjà montré.
    assert p.evaluate("""() => MYTHS.sheets.filter(f => f.k === 'R').filter(f => { const s = f.les.story.steps, i = s.indexOf(f.clue), q = askSheet(f, 'n', false);
        return s[i + 1] !== f.n || q.choices.includes(f.clue) || new Set(s).size !== s.length || canType(f); }).length""") == 0
    # Une leçon récit se lit en entier et se réussit.
    p.goto(o.url + "#cours/my.r-odyssee")
    assert p.locator(".story li").count() == 12
    o.photo(p, "mytho_recit", True)
    p.evaluate("() => { act.crex(); while (LE.ph === 'ex') { answer([LE.q.ans[0]]); act.crnext(); } }")
    assert p.evaluate("!!lessonUnit('my.r-odyssee')")
    # Index et noms propres du livre : tous dans une fiche, sauf les écartés, comptés.
    index = [x.split("\t") for x in (RACINE / "docs/couverture-mythologie.tsv").read_text("utf-8").splitlines()[3:]]
    noms = set(p.evaluate("[...MYTHS.sheets.map(f => f.k === 'R' ? 'Récit : ' + f.les.story.t : f.k === 'C' ? f.clue : f.n), ...Object.values(MYTHS.games).flatMap(g => g.pairs ? pairItems(g.pairs).flatMap(x => [x.slot, x.tag]) : [])]"))
    assert not [x for x in index if x[0] == "index" and x[2].startswith("écarté")]
    assert not [x for x in index if not x[2].startswith("écarté") and x[3] not in noms][:5]
    for texte, nom, juste in [("ephaistos", "Héphaïstos", True), ("Hera", "Héra", True), ("Héraclès", "Héra", False), ("mjollnir", "Mjöllnir", True), ("Fenrir", "Freyr", False), ("Phinée", "Phinée le devin", True), ("le minotaure", "Minotaure", True)]:
        assert p.evaluate("([t, n]) => sheetSame(t, MYTHS.sheets.find(f => f.n === n))", [texte, nom]) == juste, (texte, nom)
    p.evaluate("""() => { window.toutm = (faux = 0) => { while (KQ.n < KQ.qs.length) { const q = KQ.qs[KQ.n], n = KQ.n; answerSheet(n >= faux ? q.good : q.choices ? q.choices.find(c => c !== q.good) : 'zzz'); if (KQ.n === n) act.shnext(); } }; }""")
    # Deux livres, deux suivis.
    p.goto(o.url + "#cours/my")
    p.select_option("#shzone", "nord")
    for x in ("my-n", "my-d"):
        p.evaluate("(x) => act.shtrain(x)", x)
        assert p.evaluate("[KQ.qs.length, KQ.qs.every(q => MYTHS.byId[q.f].dom.id === 'nord')]") == [15, True]
        o.largeur_ok(p)
        p.evaluate("toutm(2)")
        o.largeur_ok(p)
        p.click("[data-a=shquit]")
        assert p.evaluate("location.hash") == "#cours/my"
    assert p.evaluate("[!!S.pref.v.mym, !!S.pref.v.myd, S.pref.v.cgm, S.pref.v.cgz, S.log.at(-1).d]") == [True, True, None, None, "myq"]
    p.evaluate("act.shexam('my')")
    assert p.evaluate("[KQ.qs.length, new Set(KQ.qs.map(q => q.f)).size, new Set(KQ.qs.map(q => MYTHS.byId[q.f].dom.id)).size]") == [100, 100, 17]
    p.evaluate("toutm(10)")
    assert "Examen réussi" in p.locator(".lesson").inner_text() and p.evaluate("[examStreak(MYTHS), examStreak(CULTURE)]") == [1, 0]
    # Programmes : les deux livres le même jour, sans mélange.
    for k, fin in (("1", 156), ("2", 104), ("3", 52)):
        p.evaluate("(k) => act.shplan('my-' + k)", k)
        p.wait_for_selector("[data-a='shrestart:my']")
        o.largeur_ok(p)
        assert p.evaluate("""(() => { const p = sheetPlan(MYTHS), l = frSchedule(p, p.start, entryOrder(MYTHS)), vus = new Set(); let double = 0;
            for (const x of sheetEvents(MYTHS, p)) for (let d = x.day; d <= (x.last ?? x.day); d += 7) { if (vus.has(d)) double++; vus.add(d); }
            return [l.length, l.flatMap(x => x.lessons).length === MYTHS.entries.length, l.filter(x => x.lessons.length).pop().d - p.start < p.weeks * 7 * 0.7, double]; })()""") == [fin * 7, True, True, 0]
    p.evaluate("act.shplan('cg-1')")
    p.goto(o.url + "#seance")
    assert "Culture générale" in p.locator("main").inner_text() and p.evaluate("new Set(todayTasks().map(x => x.s)).size") == 2
    o.photo(p, "mytho_accueil", True)


@test
def mythologie_defis(o):
    """Cinq défis de mythologie, dont les paires grecques et romaines et les attributs."""
    p = o.page(largeur=360)
    for ep in p.evaluate("Object.keys(MYTHS.games)"):
        p.goto(o.url + "#seance/my-" + ep)
        p.click("[data-a=qkgo]")
        assert p.evaluate("FJ.f === 'my' && FJ.tl === 60 && FJ.items.length === 4")
        p.evaluate("() => { figPhase('mem'); figPhase('rec'); }")
        o.largeur_ok(p)
        o.photo(p, "mytho_" + ep, True)
        for i in range(4):
            k = p.evaluate("(i) => FJ.bank.findIndex((t, k) => t === FJ.items[i].tag && !FJ.put.includes(k))", i)
            p.click(f'[data-a="fjtag:{k}"]')
        p.wait_for_timeout(750)
        p.click("[data-a=fjcheck]")
        assert "Sans faute" in p.locator(".lesson").inner_text()
        p.click("[data-a=fsquit]")
        p.wait_for_function("location.hash === '#seance'")
    assert p.evaluate("""() => { const out = []; for (const ep of Object.keys(MYTHS.games)) for (const n of FIG_STEPS) { const l = drawSheetItems(MYTHS, ep, n);
        if (l.length !== n || new Set(l.map(x => x.id)).size !== n) out.push([ep, n]); }
        for (const g of [GREEK_ROMAN, EMBLEMS]) { const l = pairItems(g); if (new Set(l.map(x => x.tag)).size !== l.length || l.some(x => !x.tag)) out.push('paires'); } return out; }""") == []


@test
def chiffres_de_0_a_999(o):
    """109 personnages donnent toutes les scènes, en deux façons, modifiables ; la table d'avant est gardée."""
    p = o.page(largeur=360, hash="#atelier/personnages")
    p.fill("#np1", "Un boulanger")
    p.fill("#na1", "pétrit du pain")
    p.fill("#numlist", "100 un roi ; lève son épée\n2 Didier | danser\n3 ma tante : un ballon\n-- \n<b>x</b>")
    p.click("[data-a=numpaste]")
    assert "3 lignes ajoutées" in p.locator("#nummsg").inner_text() and "<b>x</b>" in p.locator("#nummsg").inner_text()
    o.largeur_ok(p)
    texte = lambda n: p.evaluate("(n) => numScenes(n).map(x => x.way + ':' + x.text)", n)
    assert texte(101) == ["a:Un roi pétrit du pain avec un boulanger.", "b:Un roi lève son épée sur un boulanger."]
    assert texte(102) == ["a:Un roi est en train de danser avec Didier.", "b:Un roi lève son épée sur Didier."]
    assert texte(103)[0] == "a:Un roi fait un ballon avec ma tante."
    assert texte(100) == [":Un roi lève son épée."] and texte(104) == []
    # Modifier, supprimer une façon, la remettre ; changer un personnage ne touche pas au texte écrit à la main.
    p.goto(o.url + "#atelier/scenes")
    p.click('[data-a="numedit:101-a"]')
    p.fill("#numtext", "Le roi mange une <b>baguette</b>")
    p.click("[data-a=numsave]")
    p.click('[data-a="numoff:101-b"]')
    assert texte(101) == ["a:Le roi mange une <b>baguette</b>"] and p.locator(".scene b b").count() == 0
    p.evaluate("saveNum(1, { p: 'Un facteur' })")
    assert texte(101) == ["a:Le roi mange une <b>baguette</b>"]
    p.evaluate("render()")
    p.click('[data-a="numon:101"]')
    p.click('[data-a="numauto:101-a"]')
    assert texte(101) == ["a:Un roi pétrit du pain avec un facteur.", "b:Un roi lève son épée sur un facteur."]
    assert "ton personnage 4" in p.locator("main").inner_text()
    o.photo(p, "scenes", True)
    # Les 109 personnages couvrent les 1 000 nombres.
    p.evaluate("() => { const v = {}; [...range(100), ...HUNDREDS].forEach(n => v[numSlot(n)] = { p: 'Paul ' + n, a: 'danse ' + n }); save('tab', { ...S.tab.v, ...v }); }")
    assert p.evaluate("range(1000).every(n => numReady(n) && numScenes(n).length === (n > 100 && n % 100 ? 2 : 1))")
    # Chaque choix d'entraînement, dans les trois sens.
    p.goto(o.url + "#atelier/chiffres")
    for choix, borne in (("cent", "HUNDREDS.includes(NT.n)"), ("base", "NT.n < 100"), ("serie", "NT.n > 200 && NT.n < 300"), ("tout", "NT.n < 1000")):
        p.click(f'[data-a="numscope:{choix}"]')
        if choix == "serie":
            p.click('[data-a="numserie:200"]')
        p.click('[data-a="numway:mix"]')
        o.largeur_ok(p)
        p.click("[data-a=numgo]")
        for i in range(20):
            assert p.evaluate(borne)
            p.click("[data-a=numopen]")
            if i == 1:
                o.photo(p, "chiffres_" + choix)
            p.click(f'[data-a="numok:{int(i > 1)}"]')
        assert p.evaluate("[S.log.at(-1).d, S.log.at(-1).s, S.log.at(-1).n]") == ["num", 18, 20]
    assert p.evaluate("numPool('lent').length") > 0
    p.click("[data-a=numgo]")
    p.click("[data-a=numstop]")
    # Longue suite : justes et faux comptés à leur place.
    p.click('[data-a="numlen:15"]')
    p.click("[data-a=numlong]")
    o.largeur_ok(p)
    suite = p.evaluate("NT.it")
    p.click("[data-a=numhide]")
    p.fill("#numsaid", suite[:12] + "".join(str((int(c) + 1) % 10) for c in suite[12:]))
    p.click("[data-a=numcheck]")
    assert p.locator(".big").inner_text().replace("\n", "") == "12 / 15" and p.locator(".long3 .bad").count() == 1
    # La table 00-99 montre les mêmes personnages.
    p.goto(o.url + "#atelier/table")
    p.click("[data-a=tt]")
    assert p.input_value("#tp1") == "Paul 1"


@test
def siecles_et_dates(o):
    p = o.page(largeur=360, hash="#atelier/siecles")
    assert [p.input_value(f"#ce{c}") for c in (19, 20, 21)] == ["la tour Eiffel", "un gros train", "une grande tablette"]
    p.fill("#ce15", "une caravelle")
    p.evaluate("save('tab', { ...S.tab.v, 92: { p: 'Un boulanger', a: 'pétrit du pain' } })")
    assert p.evaluate("[1492, 1900, 1999, 2000, 800, 1, 99, -52, -1200].map(centuryOf)") == [15, 20, 20, 21, 9, 1, 1, -1, -13]
    scene = "dateScene({ y: 1492, t: 'Colomb' })"
    assert p.evaluate(scene) == "Un boulanger pétrit du pain devant une caravelle"
    p.fill("#datown", "{siècle} écrase {personnage} : {événement} {truc}")
    p.click('[data-a="datmodel:moi"]')
    assert p.evaluate(scene) == "Une caravelle écrase un boulanger : Colomb {truc}"
    p.click('[data-a="datmodel:d"]')
    assert "ta scène 492" in p.evaluate(scene)
    p.click("[data-a=cenold]")
    assert p.locator("[data-cen]").count() == 31
    p.evaluate("document.activeElement.blur()")
    # Ma liste : plusieurs écritures, lignes vides ignorées.
    p.fill("#datlist", "1960 indépendance de la Côte d'Ivoire\n-52 Alésia\n52 av. J.-C. : Gergovie\n\nsans date")
    assert p.evaluate("DATE_SOURCES.moi.all().map(x => [x.y, x.t])") == [[1960, "indépendance de la Côte d'Ivoire"], [-52, "Alésia"], [-52, "Gergovie"]]
    assert p.evaluate("bookDates('cg').length") > 200
    assert p.evaluate("bookDates('cg').every(x => x.y > -4000 && x.y < 2030 && CULTURE.byId[x.id].k !== 'P')")
    p.evaluate("render()")
    o.largeur_ok(p)
    o.photo(p, "siecles", True)
    p.click('[data-a="datcen:19"]')
    assert p.evaluate("datePool().every(x => centuryOf(x.y) === 19)")
    p.click('[data-a="datgo:code"]')
    for _ in range(10):
        p.click("[data-a=datnext]")
    p.click("[data-a=datsame]")
    for i in range(10):
        p.fill("#datsaid", str(p.evaluate("DT.qs[DT.n].y") + (1 if i == 0 else 0)))
        p.click("form button")
        p.click("[data-a=datnext]")
    assert p.locator(".big").inner_text().replace("\n", "") == "9 / 10" and p.evaluate("Object.keys(S.pref.v.datw).length") == 1
    p.click("[data-a=datstop]")
    p.click('[data-a="datcen:0"]')
    p.click('[data-a="datgo:siecle"]')
    for _ in range(10):
        p.click(f'[data-a="datpick:{p.evaluate("DT.qs[DT.n].c")}"]')
        p.click("[data-a=datnext]")
    assert p.evaluate("[S.log.at(-1).d, S.log.at(-1).s]") == ["dat", 10]
    p.click("[data-a=datstop]")
    p.click('[data-a="datgo:ordre"]')
    for k in range(p.evaluate("DT.qs.length")):
        for i in p.evaluate("(() => { const q = DT.qs[DT.n]; return range(q.list.length).map(k => q.rank.indexOf(k)); })()"):
            p.click(f'[data-a="datput:{i}"]')
        o.largeur_ok(p)
        p.click("[data-a=datnext]")
    assert p.evaluate("S.log.at(-1).s === S.log.at(-1).n")
    p.click("[data-a=datstop]")
    p.evaluate("setDatePref({ src: ['moi'], list: '' }); render()")
    p.click('[data-a="datgo:annee"]')
    assert "Il faut plus de dates" in p.locator("#datcount").inner_text()


@test
def turbo_partout(o):
    """Plusieurs questions à la fois dans chaque rubrique, sans retirer les entraînements séparés."""
    p = o.page(largeur=360)
    # Toutes les cartes : deux réponses différentes, dont la bonne.
    casse = p.evaluate(
        """() => Object.keys(TURBO).flatMap(f => TURBO[f].deck().slice(0, 400).flatMap(x => TURBO[f].make(x, turboParts(f)).rows.filter(Boolean)
        .filter(r => !r.same && (r.choices.length !== 2 || r.choices[0] === r.choices[1] || !r.choices.includes(r.good) || /undefined|null/.test(r.choices.join() + (r.ask || ''))))
        .map(r => [f, r.k, r.choices])))"""
    )
    assert casse == [], casse[:4]
    # Capitale, superficie… : tous les modes séparés sont encore là.
    p.goto(o.url + "#cours/pm")
    for mode in ("cap", "flag", "area", "pop"):
        assert "seulement" in p.locator(f'[data-a="pmtrain:{mode}"]').inner_text()
    for f, un_seul in (("cg", "shtrain:cg-d"), ("my", "shtrain:my-n"), ("fs", "fstrap"), ("fr", "frhunt"), ("si", "siexam:tout"), ("pm", "pmcompare")):
        p.goto(o.url + "#cours/" + f)
        p.wait_for_selector(f'[data-a="tbgo:{f}"]')
        assert p.locator(f'[data-a="{un_seul}"]').count() == 1, un_seul
        o.largeur_ok(p)
        p.click(f'[data-a="tbgo:{f}"]')
        for i in range(6):
            o.largeur_ok(p)
            if i == 0:
                o.photo(p, "turbo_" + f)
            juste = i != 2
            for r in range(p.evaluate("TB.q.rows.length")):
                k = p.evaluate("([r, juste]) => TB.q.rows[r].choices.findIndex(c => (c === TB.q.rows[r].good) === juste)", [r, juste])
                p.click(f'[data-a="tbpick:{r}-{k}"]')
            n = p.evaluate("TB.n")
            if not juste:
                p.click("[data-a=tbnext]")
            p.wait_for_function("(n) => TB.n > n", arg=n)
        assert p.evaluate("TB.miss.length") >= 2 and p.evaluate("TB.ok < TB.total")
        p.evaluate("TB.until = 0; TB.t0 = 0")
        p.wait_for_selector("text=Turbo terminé")
        o.largeur_ok(p)
        assert p.evaluate("S.log.at(-1).d") == "tb" + f
        p.click("[data-a=tbquit]")
        assert p.evaluate("location.hash") == "#cours/" + f
    # Trop tard : la carte se ferme seule, le pays raté revient trois cartes plus loin.
    p.evaluate("act.tbgo('pm')")
    pays = p.evaluate("TB.q.card.x.c")
    p.evaluate("TB.t0 = 0")
    p.wait_for_function("TB.shown")
    assert p.locator("text=Trop tard").count() == 4
    vus = p.evaluate("() => range(3).map(() => { turboNext(); return TB.q.card.x.c; })")
    assert vus[2] == pays, (pays, vus)
    p.evaluate("act.tbquit()")
    # Une capitale sûre s'écrit ; les questions décochées ne sont plus posées.
    p.evaluate("save('pref', { ...S.pref.v, pmm: Object.fromEntries(STATES.map(x => [x.c, '3000'])) })")
    p.goto(o.url + "#cours/pm")
    p.click('[data-a="tbpart:pm-area"]')
    p.click('[data-a="tbpart:pm-pop"]')
    p.click('[data-a="tbgo:pm"]')
    assert p.evaluate("TB.q.rows.map(r => r.k).join()") == "flag,cap"
    p.wait_for_timeout(200)  # l'adresse vient de changer : la page se redessine une fois
    p.fill("#tbsaid", p.evaluate("TB.q.rows[1].good.toLowerCase()"))
    p.click("form button")
    assert p.locator(".good:has-text('Juste')").count() == 1
    # Quitter la page arrête la partie ; grand mélange.
    p.goto(o.url + "#cours/turbo")
    p.evaluate("location.hash = 'cours'")
    p.wait_for_function("TB === null")
    p.goto(o.url + "#cours/turbo")
    p.click('[data-a="tbfam:cg"]')
    p.click('[data-a="tbgo:tout"]')
    familles = set(p.evaluate("range(60).map(() => { turboNext(); return TB.q.card.f; })"))
    assert len(familles) >= 5 and "cg" not in familles, familles


@test
def turbo_sur_l_accueil(o):
    """Chaque rubrique a sa carte Turbo sous son titre ; un appui lance ses seules questions, puis on revient à l'accueil."""
    p = o.page(largeur=360)
    cartes = p.evaluate("[...document.querySelectorAll('.tbcard:not(.memocard)')].map(c => [c.dataset.a.split(':')[1], c.closest('.rooms').previousElementSibling.innerText, c.previousElementSibling.classList.contains('memocard')])")
    assert cartes == [["me", "Mémoire", True], ["si", "Soins infirmiers", True], ["fr", "Français", True], ["fs", "Figures de style", True], ["pm", "Pays du monde", True], ["cg", "Culture générale", True], ["my", "Mythologie", True]], cartes
    assert p.locator(".room").count() == 36, "les autres épreuves restent"
    o.largeur_ok(p)
    o.photo(p, "accueil_turbo", True)
    for f, *_ in cartes:
        p.click(f'[data-a="tbhome:{f}"]')
        p.wait_for_selector(".turboplay")
        assert p.evaluate("range(8).every(() => { turboNext(); return TB.q.card.f === TB.f; })") and p.evaluate("TB.f") == f
        p.evaluate("TB.given[0] = 'x'; TB.until = 0; TB.t0 = 0")
        p.wait_for_selector("text=Turbo terminé")
        p.click(f'[data-a="tbgo:{f}"]')
        p.wait_for_selector(".turboplay")
        p.wait_for_timeout(100)
        p.click("[data-a=tbquit]")
        p.wait_for_selector(".tbcard")
        assert p.evaluate("location.hash") == "#seance"
    # Les réglages de la rubrique se voient sur la carte.
    p.evaluate("act.tbpart('pm-area'); act.tbdur(60)")
    texte = p.locator('[data-a="tbhome:pm"]').inner_text()
    assert "Superficie" not in texte and "1 min" in texte


@test
def fiches_a_memoriser_completes(o):
    """Chaque rubrique : toutes les leçons à retenir ont leurs fiches, de taille raisonnable, avec la bonne réponse et des choix différents."""
    p = o.page()
    nombres = p.evaluate("Object.fromEntries(Object.keys(CARD_FAMS).map(f => [f, cardsOf(f).length]))")
    print("  ", nombres)
    assert nombres["si"] == p.evaluate("allSheets.length")
    assert p.evaluate("(() => { const l = Object.keys(CARD_FAMS).flatMap(cardsOf).map(c => c.id); return new Set(l).size === l.length; })()")
    faux = p.evaluate("""() => {
      const out = [];
      for (const f of Object.keys(CARD_FAMS).filter(f => !CARD_FAMS[f].p)) for (const c of cardsOf(f)) {
        const items = c.make();
        if (!c.t || !c.g || !items.length || items.length > 10) out.push([c.id, 'taille', items.length]);
        for (const x of items) {
          if (x.order) { if (new Set(x.order).size !== x.order.length || x.order.length !== c.size) out.push([c.id, 'ordre']); continue; }
          if (!x.rows.length || !x.show) out.push([c.id, 'vide']);
          for (const r of x.rows) {
            const l = uniqueChoices(r);
            if (!r.good || !l.includes(r.good) || new Set(l).size !== l.length || l.some(t => typeof t !== 'string')) out.push([c.id, r.l, r.good, l]);
            if (l.length < 2 && !r.same) out.push([c.id, 'seul choix', r.good]);
            if (r.same && !r.same(r.good)) out.push([c.id, 'refuse sa réponse', r.good]);
            if (r.same) for (const w of l) if (w !== r.good && r.same(w)) out.push([c.id, 'mauvais choix juste', r.good, w]);
            if (/undefined|null|NaN/.test(x.show + x.head + l.join())) out.push([c.id, 'texte', x.show]);
          }
        }
      }
      return out;
    }""")
    assert faux == [], (len(faux), faux[:12])
    # Tout pays, toute figure, toute fiche de culture et de mythologie, toute leçon de français est dans une fiche.
    assert p.evaluate("CULTURE.entries.concat(MYTHS.entries).filter(x => x.l.dom).every(x => lessonCards(x.key).length)")
    assert p.evaluate("frenchLessons.every(x => lessonCards(x.key).length)")
    assert p.evaluate("(() => { const t = cardsOf('pm').reduce((a, c) => a + c.size, 0); return t === COUNTRIES.length; })()")
    assert p.evaluate("new Set(FIG_LESSONS.flatMap(x => x.figs.map(f => f.id))).size === cardsOf('fs').reduce((a, c) => a + c.size, 0)")


@test
def memoriser_une_fiche(o):
    """Choisir la fiche et le temps, mémoriser, restituer sans correction, puis score, record et prochaine révision."""
    p = o.page(largeur=360, hash="#cours/pm")
    haut = p.evaluate("[...document.querySelectorAll('#app h2, main h2')].map(h => h.innerText)[0]")
    assert haut == "Mémoriser une fiche", haut
    assert p.locator(".turbo").count() == 1, "le Turbo reste"
    o.largeur_ok(p)
    o.photo(p, "memo_rubrique", True)
    p.click('.memo [data-a="mftime:60"]')
    p.click('.memo [data-a^="mfgo:"]')
    p.wait_for_selector(".facts2", timeout=6000)
    ident = p.evaluate("MF.c.id")
    assert p.locator(".fact").count() == p.evaluate("MF.items.length")
    o.largeur_ok(p)
    o.photo(p, "memo_fiche", True)
    p.wait_for_timeout(1100)
    p.click(".sdtop [data-a=mfdone]")
    assert p.locator(".facts2").count() == 0, "la fiche disparaît"
    # Tout juste, en touchant les choix comme un joueur ; aucune correction avant la fin.
    for i, bon in p.evaluate("cardRows().map(x => [x.id, x.r.good])"):
        k = p.evaluate("([i, b]) => cardRows().find(x => x.id === i).r.choices.indexOf(b)", [i, bon])
        p.click(f'[data-a="mfpick:{i}.{k}"]')
    assert p.locator(".yes, .bad").count() == 0
    o.largeur_ok(p)
    o.photo(p, "memo_rappel", True)
    p.click(".sdtop [data-a=mfcheck]")
    p.wait_for_selector("text=Fiche réussie")
    u = p.evaluate("(i) => cardUnit(i)", ident)
    assert u[1] - u[2] == 1 and u[3] == 100 and 1 <= u[4] <= 60, u
    o.photo(p, "memo_resultat", True)
    # Le lendemain, la fiche revient en premier et se fait à l'écrit ; le record tombe si on va plus vite.
    p.evaluate("(i) => { const d = cardUnit(i); d[1] -= 1; d[2] -= 1; d[4] = 50; save(); }", ident)
    assert p.evaluate("nextCard('pm').id") == ident
    p.evaluate("(i) => act.mfgo(i)", ident)
    p.wait_for_selector(".facts2", timeout=6000)
    p.click(".sdtop [data-a=mfdone]")
    p.wait_for_timeout(200)
    assert p.locator("[data-mf]").count() >= 7
    o.photo(p, "memo_ecrire", True)
    for i, bon, ecrit in p.evaluate("cardRows().map(x => [x.id, x.r.good, x.r.typed])"):
        if ecrit:
            p.fill(f'[data-mf="{i}"]', bon.lower())
        else:
            p.click(f'[data-a="mfpick:{i}.' + str(p.evaluate("([i, b]) => cardRows().find(x => x.id === i).r.choices.indexOf(b)", [i, bon])) + '"]')
    p.click(".sdtop [data-a=mfcheck]")
    p.wait_for_selector("text=Nouveau record")
    assert p.evaluate("(i) => cardUnit(i)[1] - today()", ident) == 7
    # Ratée : pas de prochaine étape, réponses montrées, et rien n'est acquis.
    p.evaluate("act.mfgo('cg.' + cardsOf('cg')[0].id.slice(3))")
    p.wait_for_selector(".facts2", timeout=6000)
    p.evaluate("MF.t0 = 0")
    p.wait_for_selector("text=Restitue la fiche")
    p.evaluate("MF.t0 = 0")
    p.wait_for_selector("text=Presque")
    assert p.locator(".miss li").count() == p.evaluate("MF.res.n") and p.evaluate("cardUnit(MF.c.id) === undefined")
    o.photo(p, "memo_ratee", True)
    p.click("[data-a=mfquit]")
    assert p.evaluate("location.hash") == "#cours/cg"
    assert p.evaluate("nextCard('cg').id === cardsOf('cg')[0].id"), "la fiche ratée revient"


@test
def memoriser_temps_lecon_recit(o):
    """Temps libre, seuil de 80 %, leçon acquise quand toutes ses parties le sont, récit dans l'ordre, tâches des programmes."""
    p = o.page(largeur=360, hash="#cours/mf-fr")
    o.largeur_ok(p)
    o.photo(p, "memo_liste", True)
    p.evaluate("act.mfopen(cardsOf('fr')[0].id)")
    p.wait_for_timeout(200)
    assert "La règle" in p.inner_text("main") and p.locator("#mfmin").count() == 0
    p.click("[data-a=mfown]")
    p.fill("#mfmin", "1")
    p.fill("#mfsec", "45")
    assert p.evaluate("cardPref().tl") == 105
    p.evaluate("render()")
    assert p.input_value("#mfsec") == "45"
    o.largeur_ok(p)
    o.photo(p, "memo_page", True)
    # 80 % réussit, moins ne réussit pas ; la leçon attend toutes ses parties.
    etat = p.evaluate("""() => {
      const key = cardsOf('pm').map(c => c.key).find(k => lessonCards(k).length === 2), [a, b] = lessonCards(key), out = [];
      gradeCard(a, 0.79, 30); out.push(!!cardUnit(a.id));
      gradeCard(a, 0.8, 30); out.push(!!cardUnit(a.id), !!lessonUnit(key));
      gradeCard(b, 1, 30); out.push(!!lessonUnit(key));
      const u = lessonUnit(key); u[1] -= 5; u[2] -= 5; for (const c of [a, b]) { cardUnit(c.id)[2] -= 5; cardUnit(c.id)[1] += 9; }
      act.mfles(key); out.push(sub() === 'mf-' + a.id);
      gradeCard(a, 1, 20); out.push(lessonUnit(key)[1] > today()); act.mfles(key); out.push(sub() === 'mf-' + b.id);
      gradeCard(b, 1, 20); out.push(lessonUnit(key)[1] > today());
      return out;
    }""")
    assert etat == [False, True, False, True, True, False, True, True], etat
    # Ancienne progression gardée : une leçon déjà acquise le reste, et la fiche conseillée est une nouvelle.
    assert p.evaluate("(() => { const c = nextCard('my'); setUnit('cours', c.key, [2, today() + 30, today() - 1, 0]); return nextCard('my').key !== c.key && lessonUnit(c.key)[0] === 2; })()")
    recit = p.evaluate("cardsOf('my').find(c => c.story).id")
    p.evaluate("(i) => act.mfgo(i)", recit)
    p.wait_for_selector("ol.story", timeout=6000)
    o.photo(p, "memo_recit", True)
    p.click(".sdtop [data-a=mfdone]")
    n = p.evaluate("MF.items[0].order.length")
    for i in range(n):
        p.click(f'[data-a="mfput:{i}"]')
    o.photo(p, "memo_recit_ordre", True)
    p.click(".sdtop [data-a=mfcheck]")
    p.wait_for_selector("text=Fiche réussie")
    # Les programmes donnent une fiche à mémoriser ; une leçon de méthode garde sa page.
    assert p.evaluate("lessonToCard('cropen:pm.afo1')") == "mfles:pm.afo1"
    assert p.evaluate("lessonToCard('cropen:tr.x11')") == "cropen:tr.x11"
    assert p.evaluate("lessonToCard('siopen:' + allSheets[0].key).startsWith('mfles:')")
    # Soins, à l'écrit : une énumération se donne dans n'importe quel ordre, sans compter deux fois le même mot.
    ordre = p.evaluate("""() => {
      const c = cardsOf('si')[0], items = c.make().filter(x => /classe les os/.test(x.head)), note = l => {
        MF = { c, items: [{ ...items[0], rows: items[0].rows.map(r => ({ ...r, typed: true })) }], given: {}, put: [] };
        l.forEach((t, k) => MF.given['0.' + k] = t); settleLists();
        return [cardRows().filter(cardRight).length, cardRows().filter(x => !cardRight(x)).map(x => x.r.good)]; };
      const out = [note(['plats', 'longs', 'courts']), note(['courts', '', 'plats']), note(['longs', 'longs', 'longs'])]; MF = null; return out; }""")
    assert ordre == [[3, []], [2, ["longs"]], [1, ["courts", "plats"]]], ordre
    # Emporter sa progression garde les fiches.
    assert p.evaluate("(() => { const s = JSON.stringify(S); delete S.docs.fiches; readBackup(s); return Object.keys(unitsOf('fiches')).length > 2; })()")
    assert p.evaluate("Object.keys(CARD_FAMS).every(f => PRACTICE['mf' + f])")


@test
def fiches_sur_l_accueil(o):
    """Une carte par rubrique, au-dessus du Turbo ; elle ouvre la fiche, et on revient à l'accueil."""
    for theme in ("light", "dark"):
        p = o.page(theme=theme, largeur=360)
        cartes = p.evaluate("[...document.querySelectorAll('.memocard')].map(c => [findCard(c.dataset.a.slice(7)).f, c === c.parentElement.firstElementChild])")
        assert cartes == [[f, True] for f in ("me", "si", "fr", "fs", "pm", "cg", "my")], cartes
        o.largeur_ok(p)
        o.photo(p, f"memo_accueil_{theme}", True)
        for f, _ in cartes:
            p.evaluate("(f) => document.querySelector(`.memocard[data-a='mfhome:${nextCard(f).id}']`).click()", f)
            p.wait_for_timeout(120)
            assert p.evaluate("colorOf('cours') === famColor(famOfSub(sub()))")
            o.largeur_ok(p)
            p.click('[data-a^="mfgo:"]')
            p.wait_for_selector(".sdtop", timeout=6000)
            o.largeur_ok(p)
            o.photo(p, f"memo_{f}_{theme}", True)
            p.click(".sdtop [data-a=mfdone]")
            o.largeur_ok(p)
            o.photo(p, f"memo_{f}_rappel_{theme}", True)
            p.click(".sdtop [data-a=mfcheck]")
            p.click("[data-a=mfquit]")
            p.wait_for_timeout(120)
            assert p.evaluate("location.hash") == "#seance"


# Paquets inventés, de la taille annoncée par l'appli : les vrais ne sont jamais lisibles dans le dépôt.
FAUX_PAQUET = """(id) => INFAS_DECKS.find(d => d.id === id).ch.map(([t, q, r], c) => [t,
  range(q).map(i => [`Question ${c}.${i} ?`, `Juste ${c}.${i}`, ['Faux A', 'Faux B', 'Faux C'], 'Parce que.']),
  range(r.length).map(i => [`Cite ${c}.${i} <b>`, `Réponse longue ${c}.${i} & suite`, ''])])"""


@test
def matieres_infas(o):
    """Matières tirées de Révision INFAS : fiches à choix et à réciter, paquet absent, code du téléphone."""
    import base64
    import importlib.util
    import json

    p = o.page(largeur=360, hash="#cours/si")
    assert p.locator('a[href^="#cours/mf-i"]').count() == 9
    o.largeur_ok(p)
    p.route("**/fiches/*.json", lambda x: x.abort())
    p.evaluate("act.mfgo('ich.0.q0')")
    p.evaluate("location.hash = 'cours/mf-ich.0.q0'")
    p.wait_for_selector("text=Les fiches ne se chargent pas")
    assert p.evaluate("MF === null")
    p.unroute("**/fiches/*.json")
    paquets = {k: json.dumps(p.evaluate(FAUX_PAQUET, k)) for k in p.evaluate("INFAS_DECKS.map(d => d.id)")}
    p.route("**/fiches/*.json", lambda x: x.fulfill(body=paquets[x.request.url.split("/")[-1][:3]], content_type="application/json"))
    p.click(".box [data-a^=mfgo]")
    p.wait_for_selector(".facts2", timeout=8000)
    assert p.evaluate("colorOf('cours') === famColor('si')")
    p.click(".sdtop [data-a=mfdone]")
    for i, bon in p.evaluate("cardRows().map(x => [x.id, x.r.good])"):
        p.click(f'[data-a="mfpick:{i}.' + str(p.evaluate("([i, b]) => cardRows().find(x => x.id === i).r.choices.indexOf(b)", [i, bon])) + '"]')
    p.click(".sdtop [data-a=mfcheck]")
    p.wait_for_selector("text=Fiche réussie")
    # À réciter : la réponse se découvre, puis on se note ; « À revoir » compte faux.
    p.evaluate("act.mfgo('ich.0.r0')")
    p.wait_for_selector(".facts2", timeout=8000)
    p.click(".sdtop [data-a=mfdone]")
    assert "Réponse longue" not in p.inner_text("main"), "la réponse reste cachée"
    n = p.evaluate("MF.items.length")
    for k in range(n):
        p.click(f'[data-a="mfsee:{k}.0"]')
        p.click(f'[data-a="mfself:{k}.0.{0 if k == 0 else 1}"]')
    o.largeur_ok(p)
    p.click(".sdtop [data-a=mfcheck]")
    p.wait_for_selector(".miss")
    assert p.evaluate("[MF.res.s, MF.res.n]") == [n - 1, n] and p.locator(".miss li").count() == 1
    p.click("[data-a=mfquit]")
    p.wait_for_timeout(150)
    assert p.evaluate("location.hash") == "#cours/si"
    # Toutes les fiches : codes uniques, bonne taille, aucune question oubliée.
    p.evaluate("Promise.all(INFAS_DECKS.map(async d => deckPacks[d.id] = await readDeck(d)))")
    p.wait_for_function("INFAS_DECKS.every(d => deckPacks[d.id])")
    assert p.evaluate("""INFAS_DECKS.every(d => { const l = cardsOf(d.id);
      return new Set(l.map(c => c.id)).size === l.length && l.every(c => c.size <= 6 && c.make().length === c.size)
        && l.reduce((a, c) => a + c.size, 0) === d.ch.reduce((a, x) => a + x[1] + x[2].length, 0); })""")
    # Téléphone : sans code, la page le demande ; avec le code, le paquet chiffré s'ouvre et la fiche part.
    spec = importlib.util.spec_from_file_location("diapos", RACINE / "tools/diapos.py")
    outil = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(outil)
    bloc = base64.b64encode(outil.coffre("TESTCODE2345")([paquets["ich"].encode()])).decode()
    c = o.nav.new_context(viewport={"width": 360, "height": 740})
    p = c.new_page()
    p.on("pageerror", lambda e: o.erreurs.append(str(e)))
    p.goto(o.url + "?sw#cours/mf-ich.0.q0")
    p.evaluate("""async (b) => { const s = await caches.open('palais-diapos');
      await s.put(`coffre/ich-${INFAS_DECKS[0].v}.bin`, new Response(Uint8Array.from(atob(b), (x) => x.charCodeAt(0)))); }""", bloc)
    p.click('[data-a^="mfgo:"]')
    p.wait_for_selector("#slcode")
    o.largeur_ok(p)
    p.fill("#slcode", "FAUX")
    p.click("[data-a=slcode]")
    p.wait_for_selector("text=Ce code n'ouvre pas tes cours", timeout=30000)
    p.fill("#slcode", "test-code-2345")
    p.click("[data-a=slcode]")
    p.wait_for_selector(".facts2", timeout=30000)
    assert "Question 0.0" in p.inner_text("main")


# Texte inventé, de la forme annoncée par l'index : le vrai cours n'est jamais lisible dans le dépôt.
FAUX_COURS = """() => COURSE_DECKS[0].ch.map(([t, l], c) => l.map(([th, n], k) =>
  range(n).map(i => [i % 2 ? '' : `Titre ${c}.${k}.${i} <i>`, ['• Première & ligne', `– Seconde ${c}.${k}.${i}`]])))"""


@test
def cours_de_medecine(o):
    """Cours en PDF : une fiche par thème de maladie, texte montré ligne à ligne, récitation, thèmes, pages du cours."""
    import json

    p = o.page(largeur=360, hash="#cours/si")
    assert p.locator('a[href="#cours/mf-cme"]').count() == 1
    o.largeur_ok(p)
    paquet = json.dumps(p.evaluate(FAUX_COURS))
    p.route("**/fiches/cme-*.json", lambda x: x.fulfill(body=paquet, content_type="application/json"))
    p.click('a[href="#cours/mf-cme"]')
    p.wait_for_selector("text=Les maladies")
    o.largeur_ok(p)
    o.photo(p, "medecine_liste", True)
    tout = p.locator("ol.less li").count()
    for k in "SFT":
        p.click(f'[data-a="cotheme:{k}"]')
        n = p.locator("ol.less li").count()
        assert 1 < n < tout and n == 1 + p.evaluate("(k) => cardsOf('cme').filter(c => c.th === k).length", k)
    p.click('[data-a="cotheme:"]')
    # Chaque fiche : code unique, bonne taille, page du cours existante, titre unique dans sa maladie.
    assert p.evaluate("""() => { const l = cardsOf('cme');
      return new Set(l.map(c => c.id)).size === l.length && new Set(l.map(c => c.t)).size === l.length
        && l.every(c => c.size >= 1 && c.size <= 4 && COURSE_THEMES[c.th] && +c.page.split('.')[1] <= PAGE_BOOKS[0].slides); }""")
    p.evaluate("act.mfopen('cme.0.4')")
    p.wait_for_selector("text=Voir la page du cours")
    p.click('[data-a^="mfgo:"]')
    p.wait_for_selector(".facts2", timeout=8000)
    assert "• Première & ligne\n– Seconde 0.4.0" in p.inner_text(".facts2")
    p.click(".sdtop [data-a=mfdone]")
    assert "Seconde" not in p.inner_text("main"), "le texte doit disparaître"
    n = p.evaluate("MF.items.length")
    for k in range(n):
        p.click(f'[data-a="mfsee:{k}.0"]')
        p.click(f'[data-a="mfself:{k}.0.{0 if k == 0 else 1}"]')
    o.largeur_ok(p)
    p.click(".sdtop [data-a=mfcheck]")
    p.wait_for_selector(".miss li")
    assert p.locator(".miss li").count() == 1
    # Téléphone : le code du cours s'ajoute à celui des diapos sans le remplacer ; le lien le range et quitte l'adresse.
    import base64
    import importlib.util

    spec = importlib.util.spec_from_file_location("diapos", RACINE / "tools/diapos.py")
    outil = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(outil)
    bloc = base64.b64encode(outil.coffre("COURSTEST2345")([paquet.encode()])).decode()
    t = o.nav.new_context(viewport={"width": 360, "height": 740}).new_page()
    t.on("pageerror", lambda e: o.erreurs.append(str(e)))
    t.goto(o.url + "?sw#cours/mf-cme.0.4")
    t.evaluate("""async (b) => { localStorage.setItem('palais-diapos-code', 'DIAPOS'); const s = await caches.open('palais-diapos');
      await s.put(`coffre/cme-${COURSE_DECKS[0].v}.bin`, new Response(Uint8Array.from(atob(b), (x) => x.charCodeAt(0)))); }""", bloc)
    t.click('[data-a^="mfgo:"]')
    t.wait_for_selector("text=commence par COURS")
    o.largeur_ok(t)
    t.goto(o.url + "?sw#cours/si-code-COURSTEST2345")
    t.reload()
    t.goto(o.url + "?sw#cours/si-code-COURSTEST2345")
    t.wait_for_function("localStorage.getItem('palais-cours-code') === 'COURSTEST2345' && location.hash === '#cours/mf-cme'")
    assert t.evaluate("localStorage.getItem('palais-diapos-code')") == "DIAPOS"
    t.evaluate("act.mfgo('cme.0.4')")
    t.wait_for_selector(".facts2", timeout=30000)
    assert "Seconde 0.4.0" in t.inner_text("main")
    # Une page du cours, ouverte au bon endroit.
    p.evaluate("location.hash = 'cours/si-diapos-cmp.47'")
    p.wait_for_selector("text=Page 47 du cours")
    o.largeur_ok(p)


@test
def cours_de_chirurgie(o):
    """Les trois cours de chirurgie : tuile, parties, thèmes présents seulement, tailles, une fiche ouverte et récitée, dernière page."""
    import json

    p = o.page(largeur=360, hash="#cours/si")
    decks = p.evaluate("COURSE_DECKS.slice(1).map((d) => [d.id, d.pages, d.parts, PAGE_BOOKS.find((b) => b.id === d.pages).slides])")
    assert [d[0] for d in decks] == ["cma", "cmb", "cmc"]
    for ident, pages, parties, n in decks:
        p.evaluate("location.hash = 'cours/si'")
        p.click(f'a[href="#cours/mf-{ident}"]')
        for t in parties:
            p.wait_for_selector(f"h2:text-is('{t}')")
        o.largeur_ok(p)
        assert p.evaluate("""(id) => { const l = cardsOf(id); return new Set(l.map(c => c.id)).size === l.length && new Set(l.map(c => c.t)).size === l.length
          && l.every(c => c.size >= 1 && c.size <= 4 && COURSE_THEMES[c.th] && +c.page.split('.')[1] <= PAGE_BOOKS.find(b => b.deck === id).slides)
          && [...document.querySelectorAll('[data-a^="cotheme:"]')].every(b => b.dataset.a === 'cotheme:' || l.some(c => c.th === b.dataset.a.slice(8))); }""", ident)
        paquet = json.dumps(p.evaluate(FAUX_COURS.replace("COURSE_DECKS[0]", f"COURSE_DECKS.find(d => d.id === '{ident}')")))
        p.route(f"**/fiches/{ident}-*.json", lambda x, _, b=paquet: x.fulfill(body=b, content_type="application/json"))
        p.evaluate(f"act.mfgo('{ident}.0.0')")
        p.wait_for_selector(".facts2", timeout=8000)
        assert "Seconde 0.0.0" in p.inner_text(".facts2")
        p.evaluate("act.mfquit()")
        p.evaluate(f"location.hash = 'cours/si-diapos-{pages}.{n}'")
        p.wait_for_selector(f"text=Page {n} du cours")


@test
def trente_programmes(o):
    """Dix programmes par durée, sur de vrais cours ; ajout, retrait, reprise avec la courbe d'oubli, calendrier unique."""
    import icalendar
    import recurring_ical_events
    import datetime as dt

    p = o.page(largeur=360, hash="#programme")
    casse = p.evaluate(
        """() => Object.entries(MIXES).flatMap(([k, l]) => l.length !== 10 ? [k] : l.filter(([n, d, c, x]) => c.split(' ').some(t => !tokenLessons(t).length) || (x && x.split(' ').some(e => !MIX_EXTRAS[e]))).map(x => x[0]))"""
    )
    assert casse == [], casse
    assert p.evaluate("mixLessons(MIXES[12][9][2].split(' ')).length === allLessons.length + allSheets.length"), "le programme complet contient toute l'appli"
    # Tout cours de l'appli peut s'ajouter, sans liste à tenir à la main.
    assert p.evaluate("COURSES.every(c => mixCatalog().some(x => x.token === c.id))")
    for duree in (3, 6, 12):
        p.click(f'[data-a="mxlong:{duree}"]')
        assert p.locator(".mixcard").count() == 10
        o.largeur_ok(p)
        o.photo(p, f"programmes_{duree}", True)
    # Chaque programme tient sa durée : toutes les leçons prévues avant la fin.
    tenus = p.evaluate(
        """() => Object.keys(MIXES).flatMap(k => range(10).map(i => { act.mxsee(k + '-' + (i + 1)); const m = mixPlan(), jours = mixDays(m);
        const l = jours.flatMap(x => x.lessons); return [m.p, l.length === mixAll(m).length && new Set(l.map(x => x.key)).size === l.length, jours.filter(x => x.lessons.length).pop().d <= m.last, mixTasks(m).length > 0]; })).filter(x => !x[1] || !x[2] || !x[3])"""
    )
    assert tenus == [], tenus
    # Tâches : chacune ouvre quelque chose.
    p.evaluate("act.mxsee('3-1')")
    assert p.evaluate("mixTasks(mixPlan()).every(t => act[t.a.split(':')[0]] && GROUPS[t.s])")
    p.wait_for_selector("text=Mes prochaines séances")
    # Examen infirmier : l'examen blanc tombe le samedi, et seulement là.
    p.evaluate("act.mxsee('3-5')")
    assert p.evaluate("range(14).map(i => extrasOn(mixPlan(), today() + i).length ? weekday(today() + i) : -1).filter(x => x >= 0)") == [5, 5]
    p.evaluate("act.mxsee('3-1')")
    # Ajouter puis retirer un cours : le rythme change, la fin reste.
    avant = p.evaluate("[mixPlan().r, mixPlan().last]")
    p.click('a[href="#programme/ajouter"]')
    p.click('[data-a="mxadd:cg"]')
    p.wait_for_selector('[data-a="mxdrop:cg"]')
    apres = p.evaluate("[mixPlan().r, mixPlan().last]")
    assert apres[0] > avant[0] and apres[1] == avant[1]
    assert "Charge lourde" in p.locator("main").inner_text()
    o.largeur_ok(p)
    p.click('[data-a="mxdrop:cg"]')
    assert p.evaluate("[mixPlan().r, mixPlan().last]") == avant
    # Une partie est remplacée par le cours entier.
    p.evaluate("act.mxadd('my.heros'); act.mxadd('my')")
    assert p.evaluate("mixPref().c") == ["ch", "my"]
    # Reprise : 12 jours d'arrêt, 25 leçons en retard.
    p.evaluate(
        """() => { act.mxsee('3-2'); act.mxsee('3-8'); save('pref', { ...S.pref.v, mx: { ...mixPref(), s: today() - 40 } }); S.log = []; const d = new Date(Date.now() - 13 * 864e5); logEntry({ d: 'cou', s: 1, n: 1, t: 0, l: 0, j: day(d), h: +d });
        mixAll(mixPlan()).slice(0, 25).forEach((x, i) => setUnit('cours', x.key, [i % 3, today() - 12, today() - 13 - [1, 7, 30][i % 3], 0])); render(); }"""
    )
    fin = p.evaluate("mixPlan().last")
    assert "arrêté 12 jours" in p.locator("main").inner_text()
    ordre = p.evaluate("byForgetting(mixDue(mixPlan())).map(x => recall(x.unit()))")
    assert ordre == sorted(ordre) and 0 < ordre[0] < 0.5 < ordre[-1] < 0.95
    o.photo(p, "reprise", True)
    p.click("[data-a=mxresume]")
    assert p.evaluate("mixPlan().last") == fin + 12
    assert p.evaluate("[catchUpEnd(mixPlan()) - today(), mixDays(mixPlan()).slice(0, 3).map(x => [x.lessons.length, x.rev])]") == [3, [[0, 10], [0, 10], [0, 5]]]
    assert p.evaluate("mixTasks(mixPlan())[0].t").startswith("Réviser 25 leçons")
    p.goto(o.url + "#programme/revoir")
    assert p.locator(".less li").count() == 25
    # Calendrier unique : une séance par jour, chaque programme à son heure, lu par un vrai lecteur.
    q = o.page(hash="?")
    q.goto(o.url + "?sw#programme")
    q.evaluate("() => { act.mxsee('12-4'); act.frplan(1); saveMix({ at: '06:15' }); goTo('programme'); render(); }")
    with q.expect_download() as d:
        q.click("[data-a=mxallics]")
    brut = Path(d.value.path()).read_bytes()
    assert max(map(len, brut.split(b"\r\n"))) <= 75
    cal = icalendar.Calendar.from_ical(brut)
    uids = [str(e["UID"]) for e in cal.walk("VEVENT")]
    assert len(uids) == len(set(uids))
    debut = dt.date.fromisoformat(q.evaluate("day()"))
    tout = recurring_ical_events.of(cal).between(debut, debut + dt.timedelta(days=364))
    mix = [e["DTSTART"].dt for e in tout if str(e["UID"]).startswith("palais-mix")]
    assert all((x.hour, x.minute) == (6, 15) for x in mix) and len({x.date() for x in mix}) == len(mix) > 300
    assert any(not str(e["UID"]).startswith("palais-mix") and e["DTSTART"].dt.hour == 20 for e in tout)
    q.evaluate("goTo('programme/mon')")
    q.wait_for_selector("[data-a=mxstop]")
    q.click("[data-a=mxstop]")
    q.click("[data-a=mxstop]")
    assert q.evaluate("mixPlan()") is None
    # Une leçon commune à deux programmes n'apparaît qu'une fois.
    q.evaluate("act.mxsee('6-2')")
    assert q.evaluate("(() => { const a = todayTasks().map(x => x.a); return a.length === new Set(a).size; })()")


@test
def cahier_de_charge(o):
    """L'outil crée, ajoute et coche sans rien perdre ; le cahier du dépôt se lit."""
    import subprocess
    import tempfile

    from openpyxl import load_workbook

    def cahier(*a, juste=True):
        r = subprocess.run([sys.executable, str(RACINE / "tools/cahier.py"), *map(str, a)], capture_output=True, text=True)
        assert (r.returncode == 0) == juste, r.stderr or r.stdout
        return r.stdout

    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / "essai.xlsx"
        cahier(f, "creer", "Essai")
        cahier(f, "creer", "Essai", juste=False)  # jamais par-dessus un cahier existant
        cahier(f, "ajouter", "Première tâche", "--partie", "Test", "--priorite", "Haute")
        cahier(f, "ajouter", "Deuxième tâche", "--statut", "En cours")
        cahier(f, "statut", 1, "Fait", "--preuve", "abc")
        cahier(f, "statut", 9, "Fait", juste=False)
        t = load_workbook(f)["Tâches"]
        assert [t["C5"].value, t["F5"].value, t["J5"].value, t["F6"].value] == ["Première tâche", "Fait", "abc", "En cours"] and t["I5"].value
        assert len(t.data_validations.dataValidation) == 2 and t["B200"].value.startswith("=IF(")
    assert "Memory Training" in load_workbook(RACINE / "docs/CAHIER-DE-CHARGE.xlsx")["Tâches"]["A1"].value
    assert "[Fait]" in cahier(RACINE / "docs/CAHIER-DE-CHARGE.xlsx", "liste")


@test
def telephone_clair_et_sombre(o):
    for theme in ("light", "dark"):
        for largeur, hauteur in ((390, 844), (360, 640)):
            for h in ("", "#cours/mf-cg", "#cours/mf-pm.afo1.0", "#cours/mf-fo.accents.0", "#seance/im", "#programme", "#programme/memoire", "#cours/turbo", "#atelier/personnages", "#atelier/scenes", "#atelier/chiffres", "#atelier/siecles", "#cours", "#cours/tr", "#cours/tr.x7", "#cours/my", "#cours/my-objectif", "#cours/my-prog", "#cours/my.dieux-nord", "#cours/my.r-persee", "#seance/my-gr", "#cours/cg", "#cours/cg-dico", "#cours/cg-objectif", "#cours/cg-prog", "#cours/cg.univers", "#cours/cg.methode", "#seance/cg-fr", "#cours/pm", "#cours/pm-atlas", "#cours/pm-objectif", "#cours/pm-prog", "#cours/pm.afo1", "#cours/pm.jumeaux", "#cours/pm.pieges", "#seance/pm-dr", "#cours/fs", "#cours/fs-dico", "#cours/fs-objectif", "#cours/fs-prog", "#cours/fs.repeter", "#seance/fs-pa", "#cours/si", "#cours/si-mu", "#cours/si-ne.tronc", "#cours/si-prog", "#cours/si-defi", "#cours/si-diapos-os", "#bible", "#championnat/nb", "#atelier/palais", "#atelier/table", "#championnat", "#duel", "#progres", "#atelier"):
                p = o.page(theme, largeur, hauteur, h)
                o.largeur_ok(p)
                petits = p.evaluate(
                    "[...document.querySelectorAll('button,nav a,a.round,a.b,.less a,select,input[type=text]')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 43).map(e => e.outerHTML.slice(0, 80))"
                )
                assert not petits, f"{h} : zones trop petites {petits[:3]}"
                if theme == "dark" and largeur == 390:
                    o.photo(p, "sombre" + (h[1:].replace("/", "_") or "accueil"))
                p.context.close()


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("noms", nargs="*")
    a.add_argument("--captures", type=Path)
    a = a.parse_args()
    if a.captures:
        a.captures.mkdir(parents=True, exist_ok=True)
    choisis = [t for t in TESTS if not a.noms or any(n in t.__name__ for n in a.noms)]
    reussis = 0
    with sync_playwright() as pw:
        nav = pw.chromium.launch()
        url = serveur()
        for t in choisis:
            o = Outils(nav, url, a.captures)
            try:
                t(o)
                assert not o.erreurs, f"erreurs JavaScript : {o.erreurs[:3]}"
                reussis += 1
                print("OK    ", t.__name__)
            except Exception as e:  # un test cassé ne doit pas arrêter les autres
                ligne = [x for x in traceback.extract_tb(e.__traceback__) if x.filename == __file__][-1].lineno
                print("ÉCHEC ", t.__name__, f"(ligne {ligne})", re.sub(r"\s+", " ", str(e))[:400], o.erreurs[:2])
    print(f"RÉSULTAT {reussis} / {len(choisis)}")
    sys.exit(reussis != len(choisis))


if __name__ == "__main__":
    main()
