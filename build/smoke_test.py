"""Snabbtest av iForm: klickar igenom alla knappar och kollar att inget går sönder.

Kör från appens mapp:  python3 -m http.server 8777 --bind 127.0.0.1 &  python3 build/smoke_test.py
Kräver Playwright för Python (pip install playwright). Skriver "OK" eller vad som gick fel.
"""
import json, sys, tempfile, os
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8777/"

def main():
    with sync_playwright() as p:
        try: b = p.chromium.launch()
        except Exception: b = p.chromium.launch(channel="chrome")  # om Playwrights egen webbläsare saknas
        ctx = b.new_context(viewport={"width": 390, "height": 844}, service_workers="block", reduced_motion="reduce", accept_downloads=True)
        pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(URL); pg.evaluate("localStorage.clear()"); pg.reload()
        S = lambda expr: pg.evaluate(expr)
        ls = lambda k: json.loads(pg.evaluate(f"localStorage.getItem('iform.{k}')") or "null")
        click = lambda sel: pg.locator(sel).first.dispatch_event("click")  # klick direkt på knappen, även om något ligger över
        def check(cond, msg):
            if not cond: raise AssertionError(msg)

        # Hem och språk
        check(pg.locator(".hero h1").count() == 1, "Hem visas inte")
        click("[data-lang]"); check(pg.locator("nav").inner_text().startswith("Home"), "engelska")
        click("[data-lang]"); check(ls("lang") == "sv", "tillbaka till svenska")
        # Kroppskartan
        click('[data-area="chest"]'); check(S("S.tab") == "body" and S("S.muscle") == "chest", "snabbval bröst")
        check(pg.locator(".selbar").count() == 1, "valfältet syns inte")
        click("[data-showlist]"); click('[data-side="back"]'); click('[data-side="front"]')
        click('.selbar [data-m]'); check(S("S.muscle") is None, "stänga valet")
        click('.hit[data-m="abs"]'); check(S("S.muscle") == "abs", "tryck på magen")
        click('[data-type="strength"]'); check(S("S.type") == "strength", "typfilter")
        click('[data-type="all"]')
        ids = S("[...document.querySelectorAll('#app [data-add]')].slice(0,3).map(b=>b.dataset.add)")
        for i in ids: click(f'#app [data-add="{i}"]')
        check(len(ls("wo")["items"]) == 3, "lägga till i pass")
        check(pg.locator("nav .badge").inner_text() == "3", "siffran på Pass")
        # Övningsvyn och timern
        click(f'.card.ex[data-ex="{ids[0]}"]'); check(S("S.ex") == ids[0], "öppna övning")
        click("#app [data-timer]"); check(S("TM.open && TM.running"), "starta timer")
        for a in ["tmtoggle", "tmreset", "tmplus"]: click(f"[data-{a}]")
        click('[data-tmset="45"]'); check(S("TM.dur") == 45, "förval 45 s")
        click("[data-tmclose]"); check(not S("TM.open"), "stänga timer")
        click("#app [data-rest]"); check(S("TM.rest"), "vila"); click("[data-tmclose]")
        pg.fill("#note", "3 x 10"); click("[data-log]"); check(ls("log")[0]["note"] == "3 x 10", "logga")
        click("[data-uselast]"); check(pg.input_value("#note") == "3 x 10", "samma som förra")
        click("[data-fav]"); check(ls("favs") == [ids[0]], "favorit")
        click("[data-backbtn]"); check(S("S.ex") is None, "tillbaka")
        # Pass
        click('nav [data-tab="pass"]'); check(pg.locator(".woitem").count() == 3, "aktivt pass")
        click('[data-wodone="0"]'); pg.fill('[data-wonote="0"]', "bra"); pg.fill("#woname", "Testpass")
        click('[data-wodown="0"]'); check(ls("wo")["items"][1]["id"] == ids[0], "flytta ner")
        click('[data-woup="1"]'); check(ls("wo")["items"][0]["id"] == ids[0], "flytta upp")
        click('[data-worm="2"]'); check(len(ls("wo")["items"]) == 2, "ta bort ur pass")
        click("[data-wosavetpl]"); check(ls("tpls")[0]["name"] == "Testpass", "spara mall")
        click("[data-wofinish]"); check(S("S.tab") == "hist" and ls("wo") is None, "avsluta pass")
        check(any(l.get("workoutName") == "Testpass" and l["note"] == "bra" for l in ls("log")), "passet loggat")
        # Historik
        lid = ls("log")[0]["id"]
        click(f'[data-editlog="{lid}"]'); pg.fill("#editnote", "ändrad"); click(f'[data-savenote="{lid}"]')
        check(ls("log")[0]["note"] == "ändrad", "ändra anteckning")
        click(f'[data-editlog="{lid}"]'); click("[data-canceledit]")
        click(f'[data-editlog="{lid}"]'); click(f'[data-dellog="{lid}"]'); check(len(ls("log")) == 1, "ta bort logg")
        click("[data-again]"); check(S("S.ex") is not None, "kör igen"); click("[data-backbtn]")
        click("[data-rerun]"); check(ls("wo")["name"] == "Testpass", "kör pass igen")
        click("[data-wocancel]"); check(ls("wo") is not None, "avbryt kräver två tryck")
        click("[data-wocancel]"); check(ls("wo") is None, "avbryt pass")
        # Passmenyn, mallar och program
        click('nav [data-tab="pass"]'); click("[data-tplstart]"); check(ls("wo")["tplId"] == ls("tpls")[0]["id"], "starta mall")
        click("[data-wocancel]"); click("[data-wocancel]")
        click("[data-tpldel]"); click("[data-tpldel]"); check(ls("tpls") == [], "ta bort mall")
        click('[data-bstart="b_full"]'); check(len(ls("wo")["items"]) >= 4, "färdigt pass")
        click("[data-wocancel]"); click("[data-wocancel]")
        click("[data-wonew]"); check(ls("wo")["items"] == [], "tomt pass"); click("[data-wocancel]"); click("[data-wocancel]")
        click('.pcard[data-prog="fem"]'); check(S("S.tab") == "prog", "öppna program")
        click("[data-progfocus]"); check(ls("focus") == "fem", "välj program")
        click("[data-progstart]"); check(ls("wo")["prog"] == "fem:A", "starta programpass")
        click('[data-wodone="0"]'); click("[data-wofinish]"); check(S("S.tab") == "prog", "programpass klart")
        check(S("progStat('fem').next.k") == "B", "nästa pass är B")
        click('[data-tab="pass"]'); check(S("S.tab") == "pass", "tillbaka till Pass")
        # Alla program: övningarna finns, varje dag har färg och ger minst 4 övningar med bara hantlar
        bad = S("""(()=>{const out=[],eq=S.equip;S.equip=["dumbbells"];
          for(const [pk,P] of Object.entries(PROGS))for(const d of P.days){
            d.items.flat().forEach(i=>{if(!exById(i))out.push(pk+":"+i)});
            if(progIds(d).length<4)out.push(pk+d.k+" har bara "+progIds(d).length);
            if(!P.theme.days[d.k])out.push(pk+d.k+" saknar färg")}
          S.equip=eq;return out})()""")
        check(bad == [], "program: " + ", ".join(bad))
        check(pg.locator("#app .pcard").count() == S("Object.keys(PROGS).length"), "alla program på Pass")
        click('.pcard[data-prog="puls"]'); check(S("S.prog") == "puls" and pg.locator(".pview").count() == 1, "öppna Puls hemma")
        click('nav [data-tab="home"]'); check(pg.locator("#app .pcard").count() == 1 and pg.locator("#app .pcard").first.get_attribute("data-prog") == "fem", "Hem visar mitt program")
        click(".morep"); check(S("S.tab") == "pass", "se alla program")
        # Sök och utrustning
        click('nav [data-tab="home"]'); click('[data-gotype="mobility"]'); check(S("S.tab") == "search" and S("S.type") == "mobility", "typ från Hem")
        click('[data-type="all"]'); click('[data-sq="hantel"]'); check(S("S.q") == "hantel", "sökförslag")
        pg.fill("#q", "axlar hantel"); check(pg.locator("#app .card.ex").count() > 0, "söka två ord")
        click('[data-lvl="beginner"]'); click('[data-lvl="all"]')
        pg.fill("#q", "kettlebell"); click("[data-showall]"); check(pg.locator(".missing").count() > 0, "visa övningar som kräver annat")
        click('nav [data-tab="home"]'); click('.eqline [data-tab="equip"]')
        pg.locator('[data-eq="kettlebell"]').check(); check("kettlebell" in ls("equip"), "bocka i utrustning")
        pg.locator('[data-eq="kettlebell"]').uncheck()
        # Yoga och yogamatta
        yoga = "EX.filter(e=>e.type==='yoga'&&has(e)).length"; n0 = S(yoga)
        pg.locator('[data-eq="mat"]').check(); check("mat" in ls("equip") and S(yoga) > n0, "yogamattan ger fler yogaövningar")
        click('nav [data-tab="home"]'); click('[data-gotype="yoga"]')
        check(S("S.type") == "yoga" and pg.locator("#app .card.ex").count() >= 14, "yoga från Hem")
        click('.card.ex[data-ex="x_downdog"]'); check(S("S.ex") == "x_downdog" and S("defUnit(exById('x_downdog'))") == "sec", "yogaövning i sekunder")
        check(S("document.querySelector('.frames img').naturalWidth") > 0, "yogabilden laddas")
        click("[data-backbtn]"); click('[data-type="all"]'); pg.fill("#q", "")
        click('nav [data-tab="home"]'); click('.eqline [data-tab="equip"]'); pg.locator('[data-eq="mat"]').uncheck()
        # Set, reps och vikt (frivilligt)
        click('nav [data-tab="search"]'); pg.fill("#q", "goblet"); click('.card.ex[data-ex="Goblet_Squat"]')
        click('[data-setadd="ex"]'); click('[data-setstep="ex|0|reps|1"]')
        pg.fill('[data-setin="ex|0|kg"]', "8"); click('[data-setadd="ex"]')
        check(S("S.dsets.length") == 2 and S("S.dsets[1].kg") == 8, "lägga till set")
        pg.fill("#note", "lätt"); click('[data-setstep="ex|1|kg|1"]'); check(pg.input_value("#note") == "lätt", "anteckningen finns kvar")
        click("[data-log]"); L = ls("log")[-1]
        check(L["sets"] == [{"reps": 11, "kg": 8}, {"reps": 11, "kg": 9}] and L["note"] == "lätt", "spara set")
        click("[data-uselast]"); click("[data-log]"); check(pg.locator(".nextstep").count() == 1, "förslag att öka")
        click("[data-uselast]"); click('[data-setstep="ex|1|kg|1"]'); click("[data-log]")
        check("personbästa" in pg.inner_text("#toast").lower(), "personbästa")
        check(pg.locator(".trend svg circle.trdot").count() >= 3, "kurva")
        click('[data-setadd="ex"]'); click('[data-setunit="ex"]'); check(S("S.dsets[0].sec") == 30, "byta till sekunder")
        click('[data-setdel="ex|0"]'); check(S("S.dsets.length") == 0, "ta bort set")
        click("[data-backbtn]")
        S("addToWo('Goblet_Squat');render()"); click('nav [data-tab="pass"]')
        click('[data-setlast="wo:0"]'); check(len(ls("wo")["items"][0]["sets"]) == 2, "samma set som förra i passet")
        click('[data-setstep="wo:0|0|reps|1"]'); click('[data-wodone="0"]'); click("[data-wofinish]")
        check(ls("log")[-1]["sets"][0]["reps"] == 12, "set från passet sparas")
        lid = ls("log")[-1]["id"]; click(f'[data-editlog="{lid}"]'); click('[data-setdel="edit|1"]'); click(f'[data-savenote="{lid}"]')
        check(len(ls("log")[-1]["sets"]) == 1, "ändra set i historiken")
        click('nav [data-tab="home"]'); click('.eqline [data-tab="equip"]'); pg.locator("[data-showkg]").uncheck()
        check(ls("showKg") is False, "dölja kg")
        S("openEx('Goblet_Squat');render()"); click('[data-setadd="ex"]')
        check(pg.locator(".sets.nokg").count() == 1 and "kg" not in pg.inner_text(".logcard .last"), "kg syns inte")
        S("S.showKg=true;store.set('showKg',true);S.ex=null;S.dsets=[];render()")
        # Vad ska jag träna idag: förslag, senast tränat, statistik och veckomål
        click('nav [data-tab="home"]'); check(pg.locator(".card.today").count() == 1, "dagens förslag")
        check(S("S._today.kind") == "prog", "programmet föreslås först")
        t0 = pg.inner_text(".tdtitle"); click("[data-todaynext]"); check(pg.inner_text(".tdtitle") != t0 and S("S._today.ids.length") >= 4, "ge mig ett annat")
        click("[data-todaystart]"); check(len(ls("wo")["items"]) >= 4, "starta dagens förslag")
        click("[data-wocancel]"); click("[data-wocancel]"); click('nav [data-tab="home"]')
        S("S.todayN=0;S.focus=null;render()"); check(S("S._today.kind") == "groups", "förslag från muskelgrupper")
        click('nav [data-tab="body"]'); click("[data-bmode]"); check(pg.locator("svg.body.rest").count() == 1 and pg.locator(".legend i").count() == 3, "senast tränat")
        check(pg.locator("svg.body .m.r0").count() > 0, "nyss tränade muskler syns")
        click('.hit[data-m="quads"]'); check("Tränad" in pg.inner_text(".selbar"), "när muskeln tränades")
        click("[data-bmode]"); check(ls("bmode") == "pick", "tillbaka till att välja muskel")
        click('nav [data-tab="hist"]'); check(pg.locator(".stats .stnum b").first.inner_text() == "1", "veckor i rad")
        check(pg.locator(".stbar").count() >= 1, "mest tränat")
        click('nav [data-tab="home"]'); click("[data-goaledit]"); click('[data-goal="2"]'); check(ls("goal") == 2 and pg.locator(".goal .gbar").count() == 1, "veckomål")
        click("[data-goaledit]"); click('[data-goal="0"]'); check(ls("goal") is None, "stänga av veckomål")
        # Säkerhetskopia: spara och läs in
        click('nav [data-tab="hist"]')
        with pg.expect_download() as d: click(".bkcard [data-bksave]")
        path = os.path.join(tempfile.mkdtemp(), "b.json"); d.value.save_as(path)
        b2 = json.load(open(path)); check(b2["app"] == "iform" and b2["version"] == 2 and ls("lastBackup"), "spara kopia")
        pg.evaluate("localStorage.setItem('iform.log','[]');S.log=[];render()")
        pg.set_input_files("#bkfile", path); pg.wait_for_timeout(300)
        check(len(ls("log")) >= 2, "läsa in kopia")
        check(not errs, "fel på sidan: " + "; ".join(errs))
        b.close()
    print("OK")

if __name__ == "__main__":
    main()
