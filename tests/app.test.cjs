// Browsertests voor de prullenbak, de kopie per dag en de voortgangsrapportage.
// Draaien: node --test "tests/*.test.cjs" (Playwright met Chromium moet geïnstalleerd zijn).
const { test, before, after, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const startServer = require('./server.cjs');

let server, browser, context, page, fouten;
before(async () => { server = await startServer(); browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

// Verzonnen gegevens: twee sectoren, een contact dat overal aan hangt en een map in de browser zelf (OPFS)
beforeEach(async () => {
    context = await browser.newContext({ locale: 'nl-NL', viewport: { width: 1300, height: 900 } });
    page = await context.newPage();
    page.setDefaultTimeout(8000);
    fouten = [];
    page.on('pageerror', (e) => fouten.push(e.message));
    await page.goto(server.url);
    await page.evaluate(async () => {
        window.dag = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
        const act = (id, titel, extra) => Object.assign(newProject(), { id, titel, _open: false, startdatum: dag(-400) }, extra);
        applyLoadedState({
            org: [{ sector: 'Bedrijfsvoering', afdelingen: [{ naam: 'ICT' }, { naam: 'Inkoop' }] }, { sector: 'Ruimte', afdelingen: [{ naam: 'Wonen' }] }],
            contacten: [Object.assign(newContact(), { id: 'c1', naam: 'Robin Voorbeeld' })],
            afdelingen: {
                ICT: { managerContactId: 'c1', projects: [
                    act('a1', 'Nieuw zaaksysteem', { contacten: [{ id: 'k1', contactId: 'c1' }], besluitNodig: 'Akkoord op <extra> budget', acties: [{ id: 't1', text: 'Offerte vragen', done: false, due: '' }, { id: 't2', text: 'Demo', done: true }] }),
                    act('a2', 'Wifi vervangen', { status: 'on hold' }),
                    act('a3', 'Laptops uitgerold', { status: 'afgerond', afgerondOp: dag(0) }),
                    act('a4', 'Oud project', { status: 'afgerond', afgerondOp: dag(-800) })] },
                Inkoop: { projects: [act('a5', 'Contractenregister', { einddatum: dag(-3), logboek: [{ id: 'l1', ts: new Date().toISOString(), text: 'Vertrouwelijke notitie' }] })] },
                Wonen: { projects: [act('a6', 'Omgevingsplan')] },
            },
        });
        const root = await navigator.storage.getDirectory();
        folderHandle = await root.getDirectoryHandle('werkmap', { create: true });
        await tryLoadFromFolder();
        window.pad = async (p) => { let d = folderHandle; const delen = p.split('/'), laatste = delen.pop(); for (const x of delen) d = await d.getDirectoryHandle(x); return d.getFileHandle(laatste); };
        window.bestaat = (p) => pad(p).then(() => true, () => false);
        window.vindProject = (id) => findProjectAnywhere(id)?.p;
    });
});
afterEach(async () => { await context.close(); assert.deepEqual(fouten, []); });

const klaarMetOpslaan = () => page.waitForFunction(() => !folderSavePending);
const klik = (knop) => page.locator('.modal-backdrop').last().getByRole('button', { name: knop, exact: true }).click();

test('een verwijderde activiteit komt met Ongedaan maken terug, met bijlage', async () => {
    await page.evaluate(async () => {
        const h = houderActiviteit('ICT', vindProject('a1'));
        vindProject('a1').attachments.push(await bijlageSchrijven(h, new File(['inhoud'], 'offerte.txt')));
        navTo('ICT');
    });
    const mapNaam = await page.evaluate(() => vindProject('a1').folderName);
    await page.locator('[data-proj-id="a1"] .project-head .danger-btn').click();
    await klik('Verwijderen');
    await page.waitForFunction(() => !vindProject('a1') && getPrullenbak().length === 1);
    assert.ok(await page.evaluate((m) => bestaat(`Bijlagen/ICT/${m}/offerte.txt`), mapNaam), 'de bijlage blijft staan zolang het item in de prullenbak zit');
    await page.getByRole('button', { name: 'Ongedaan maken' }).click();
    await page.waitForFunction(() => vindProject('a1'));
    const na = await page.evaluate(() => ({ p: vindProject('a1'), plek: state.afdelingen.ICT.projects.findIndex((x) => x.id === 'a1'), bak: getPrullenbak().length }));
    assert.equal(na.plek, 0);
    assert.equal(na.bak, 0);
    assert.equal(na.p.attachments[0].filename, 'offerte.txt');
});

test('definitief verwijderen haalt ook de bijlagen weg, maar niet die van een activiteit die nog bestaat', async () => {
    const uit = await page.evaluate(async () => {
        const maak = async (id, afd) => { const p = vindProject(id); p.attachments.push(await bijlageSchrijven(houderActiviteit(afd, p), new File(['x'], 'f.txt'))); return `Bijlagen/${afd}/${p.folderName}/f.txt`; };
        const p1 = await maak('a1', 'ICT'), p2 = await maak('a5', 'Inkoop');
        const weg = (id, afd) => inPrullenbak({ soort: 'Activiteit', naam: id }, () => { state.afdelingen[afd].projects = state.afdelingen[afd].projects.filter((p) => p.id !== id); });
        const a5 = vindProject('a5');
        weg('a1', 'ICT'); weg('a5', 'Inkoop');
        state.afdelingen.Inkoop.projects.push(a5);   // bijvoorbeeld teruggekomen vanaf een andere computer
        await prullenbakWissen(getPrullenbak().map((x) => x.id));
        return [await bestaat(p1), await bestaat(p2), getPrullenbak().length];
    });
    assert.deepEqual(uit, [false, true, 0]);
});

test('een losse bijlage gaat naar de map Prullenbak en weer terug, ook als de naam intussen bezet is', async () => {
    await page.evaluate(async () => {
        const p = vindProject('a1');
        p.attachments.push(await bijlageSchrijven(houderActiviteit('ICT', p), new File(['eerste'], 'plan.txt')));
        p._open = true; navTo('ICT');
    });
    await page.locator('[data-role="atts"]').getByTitle(/verwijder/i).first().click();
    await klik('Verwijderen');
    await page.waitForFunction(() => getPrullenbak().length === 1);
    const uit = await page.evaluate(async () => {
        const item = getPrullenbak()[0], p = vindProject('a1');
        const inBak = await bestaat(`Prullenbak/${item.id}/plan.txt`), opPlek = await bestaat(`Bijlagen/ICT/${p.folderName}/plan.txt`);
        p.attachments.push(await bijlageSchrijven(houderActiviteit('ICT', p), new File(['tweede'], 'plan.txt')));
        await prullenbakTerugzetten(item.id);
        const terug = vindProject('a1').attachments.find((a) => a.id === item.stappen[0].waarde.id);
        return { inBak, opPlek, naam: terug.filename, tekst: await (await (await pad(`Bijlagen/ICT/${p.folderName}/${terug.filename}`)).getFile()).text(), nogInBak: await bestaat(`Prullenbak/${item.id}/plan.txt`), n: vindProject('a1').attachments.length };
    });
    assert.deepEqual(uit, { inBak: true, opPlek: false, naam: 'plan (2).txt', tekst: 'eerste', nogInBak: false, n: 2 });
});

test('een contact komt terug met zijn koppelingen, behalve waar je intussen iemand anders koos', async () => {
    const uit = await page.evaluate(async () => {
        inPrullenbak({ soort: 'Contact', naam: 'Robin' }, () => { ontkoppelContactOveral('c1'); state.contacten = []; });
        const los = [vindProject('a1').contacten[0].contactId, state.afdelingen.ICT.managerContactId];
        state.contacten.push(Object.assign(newContact(), { id: 'c2', naam: 'Sam Anders' }));
        state.afdelingen.ICT.managerContactId = 'c2';
        await prullenbakTerugzetten(getPrullenbak()[0].id);
        return { los, act: vindProject('a1').contacten[0].contactId, mgr: state.afdelingen.ICT.managerContactId, namen: state.contacten.map((c) => c.naam).sort() };
    });
    assert.deepEqual(uit, { los: [null, null], act: 'c1', mgr: 'c2', namen: ['Robin Voorbeeld', 'Sam Anders'] });
});

test('een afdeling en een hele sector komen compleet terug', async () => {
    const uit = await page.evaluate(async () => {
        const voor = JSON.stringify([state.org, state.afdelingen]);
        inPrullenbak({ soort: 'Afdeling', naam: 'Inkoop' }, () => { verwijderAfdelingOveral('Inkoop'); ORG[0].afdelingen.splice(1, 1); });
        inPrullenbak({ soort: 'Sector', naam: 'Bedrijfsvoering' }, () => { verwijderAfdelingOveral('ICT'); ORG.splice(0, 1); });
        const [sector, afd] = getPrullenbak().map((x) => x.id);
        const teVroeg = await prullenbakTerugzetten(afd);   // de sector is er nog niet
        const na = [await prullenbakTerugzetten(sector), await prullenbakTerugzetten(afd)];
        const s = (o) => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
        return { teVroeg, na, gelijk: s(JSON.parse(voor)) === s([state.org, state.afdelingen]) };
    });
    assert.deepEqual(uit, { teVroeg: false, na: [true, true], gelijk: true });
});

test('een actie komt terug nadat de afdeling een andere naam kreeg', async () => {
    const uit = await page.evaluate(async () => {
        const p = vindProject('a1');
        inPrullenbak({ soort: 'Actie', naam: 'Offerte vragen' }, () => { p.acties = p.acties.filter((a) => a.id !== 't1'); });
        renameAfdelingOveral('ICT', 'I&A'); ORG[0].afdelingen[0].naam = 'I&A';
        const ok = await prullenbakTerugzetten(getPrullenbak()[0].id);
        return [ok, vindProject('a1').acties.map((a) => a.id)];
    });
    assert.deepEqual(uit, [true, ['t1', 't2']]);
});

test('de prullenbak ruimt na 30 dagen op', async () => {
    const uit = await page.evaluate(async () => {
        const weg = (id) => inPrullenbak({ soort: 'Activiteit', naam: id }, () => { state.afdelingen.ICT.projects = state.afdelingen.ICT.projects.filter((p) => p.id !== id); });
        weg('a1').verwijderd = new Date(Date.now() - 31 * 86400000).toISOString();
        weg('a2').verwijderd = new Date(Date.now() - 29 * 86400000).toISOString();
        await prullenbakOpruimen();
        return getPrullenbak().map((x) => x.naam);
    });
    assert.deepEqual(uit, ['a2']);
});

test('de eerste opslag van een dag bewaart de stand van daarvoor, latere opslagen veranderen die niet', async () => {
    const uit = await page.evaluate(async () => {
        vindProject('a1').titel = 'Eerste wijziging'; await saveToFolder();
        vindProject('a1').titel = 'Tweede wijziging'; await saveToFolder();
        dagkopieGemaakt = '';   // alsof de app opnieuw is geopend
        vindProject('a1').titel = 'Derde wijziging'; await saveToFolder();
        const l = await dagkopieLijst();
        return { namen: l.map((x) => x.naam), titel: (await dagkopieLees(l[0])).afdelingen.ICT.projects[0].titel };
    });
    assert.deepEqual(uit, { namen: [`tracker-data-${await page.evaluate(() => todayISO())}.json`], titel: 'Nieuw zaaksysteem' });
});

test('er blijven 30 kopieën per dag staan, en andere bestanden in de map worden niet aangeraakt', async () => {
    const uit = await page.evaluate(async () => {
        const map = await folderHandle.getDirectoryHandle('Back-ups', { create: true });
        for (let i = 1; i <= 34; i++) await map.getFileHandle(`tracker-data-${dag(-i)}.json`, { create: true });
        await map.getFileHandle('eigen bestand.json', { create: true });
        vindProject('a1').titel = 'x'; await saveToFolder();
        const l = await dagkopieLijst();
        return [l.length, l[0].dag === dag(0), l[29].dag === dag(-29), await bestaat('Back-ups/eigen bestand.json')];
    });
    assert.deepEqual(uit, [30, true, true, true]);
});

test('een kopie terugzetten bewaart eerst de stand van nu', async () => {
    await page.evaluate(async () => {
        await saveToFolder();
        vindProject('a1').titel = 'Verkeerde titel';
        state.afdelingen.Wonen.projects = [];
        await saveToFolder();
        navTo('veiligstellen');
    });
    await page.locator('#vsKopieen').getByRole('button', { name: 'Terugzetten…' }).click();
    const tekst = await page.locator('.bev-tekst').innerText();
    assert.match(tekst, /activiteiten: nu 5, in de kopie 6/);
    await klik('Terugzetten');
    await page.waitForFunction(() => vindProject('a1').titel === 'Nieuw zaaksysteem');
    await klaarMetOpslaan();
    const uit = await page.evaluate(async () => {
        const bewaard = (await dagkopieLijst()).find((x) => x.tijd);
        return { nu: (await dagkopieLees(bewaard)).afdelingen.ICT.projects[0].titel, map: JSON.parse(await (await fileHandle.getFile()).text()).afdelingen.Wonen.projects.length };
    });
    assert.deepEqual(uit, { nu: 'Verkeerde titel', map: 1 });
});

test('een onleesbaar databestand herstelt uit de kopie per dag als ook de reservekopie kapot is', async () => {
    const titel = await page.evaluate(async () => {
        await saveToFolder(); vindProject('a1').titel = 'x'; await saveToFolder();
        for (const n of ['tracker-data.json', 'tracker-data.bak.json']){ const w = await (await folderHandle.getFileHandle(n)).createWritable(); await w.write('{kapot'); await w.close(); }
        await tryLoadFromFolder();
        return vindProject('a1').titel;
    });
    assert.equal(titel, 'Nieuw zaaksysteem');
});

test('de rapportage deelt activiteiten goed in en telt alleen wat erin hoort', async () => {
    const uit = await page.evaluate(() => {
        const k = { titel: 'T', scope: 's:Bedrijfsvoering', van: dag(-30), tot: dag(30), inleiding: '', omschrijving: true, notitie: false, kosten: true, congres: false, uit: new Set() };
        const ids = (g) => Object.fromEntries(['afgerond', 'loopt', 'aandacht', 'besluiten'].map((x) => [x, g[x].map((r) => r.p.id)]));
        return { sector: ids(rapportGegevens(k)), afd: ids(rapportGegevens({ ...k, scope: 'a:Wonen' })), zonder: ids(rapportGegevens({ ...k, uit: new Set(['a1']) })),
            reden: rapportGegevens(k).aandacht.map((r) => r.redenen.length), html: buildRapportHTML(k), metNotitie: buildRapportHTML({ ...k, notitie: true }) };
    });
    assert.deepEqual(uit.sector, { afgerond: ['a3'], loopt: ['a1'], aandacht: ['a2', 'a5'], besluiten: ['a1'] });
    assert.deepEqual(uit.afd, { afgerond: [], loopt: ['a6'], aandacht: [], besluiten: [] });
    assert.deepEqual(uit.zonder.besluiten, []);
    assert.deepEqual(uit.reden, [1, 1]);
    assert.match(uit.html, /Akkoord op &lt;extra&gt; budget/);
    assert.doesNotMatch(uit.html, /Vertrouwelijke notitie|Omgevingsplan|Oud project/);
    assert.match(uit.metNotitie, /Vertrouwelijke notitie/);
});

test('de kosten in de rapportage: gekoppelde regels en inhuur zonder namen', async () => {
    const html = await page.evaluate(() => {
        const jaar = Number(todayISO().slice(0, 4));
        const prog = newBegrProgramma('Informatie');
        prog.jaren[jaar] = { budget: 100000 };
        prog.regels.push(Object.assign(newBegrRegel(jaar), { projectnaam: 'Licenties', activiteitId: 'a1', begroot: 5000, uitgegeven: 6000 }),
            Object.assign(newBegrRegel(jaar - 1), { projectnaam: 'Oud', activiteitId: 'a1', begroot: 777, uitgegeven: 777 }));
        getBegroting().programmas.push(prog);
        getExterneInhuur().push(Object.assign(newExterneInhuur(), { naam: 'Kim Inhuur', afdelingen: ['ICT'], begroting: { actief: true, programmaId: prog.id, perJaar: { [jaar]: { begroot: 20000, uitgegeven: 8000 } } } }));
        return buildRapportHTML({ titel: 'T', scope: '', ...rapportPeriode('jaar'), inleiding: '', omschrijving: true, notitie: false, kosten: true, congres: false, uit: new Set() });
    });
    const plat = html.replace(/<style>.*?<\/style>/s, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    assert.match(plat, /Nieuw zaaksysteem € 5\.000 € 6\.000 −€ 1\.000/);
    assert.match(plat, /Externe inhuur \(1 persoon\) € 20\.000 € 8\.000 € 12\.000/);
    assert.match(plat, /Totaal € 25\.000 € 14\.000 € 11\.000/);
    assert.doesNotMatch(plat, /Kim Inhuur|777/);
});

test('perioden kloppen, ook rond de jaarwisseling', async () => {
    const uit = await page.evaluate(() => [rapportPeriode('vorigkwartaal', '2027-02-10'), rapportPeriode('kwartaal', '2026-12-23'), rapportPeriode('vorigemaand', '2027-01-31'), rapportPeriode('maand', '2028-02-01')]);
    assert.deepEqual(uit, [{ van: '2026-10-01', tot: '2026-12-31' }, { van: '2026-10-01', tot: '2026-12-31' }, { van: '2026-12-01', tot: '2026-12-31' }, { van: '2028-02-01', tot: '2028-02-29' }]);
});

test('afronden legt de datum vast en heropenen haalt die weer weg', async () => {
    await page.evaluate(() => { vindProject('a1')._open = true; navTo('ICT'); });
    const kies = (v) => page.locator(`[data-proj-id="a1"] [data-pick="status"][data-val="${v}"]`).click();
    await kies('afgerond');
    assert.equal(await page.evaluate(() => vindProject('a1').afgerondOp === todayISO()), true);
    await kies('gearchiveerd');
    assert.equal(await page.evaluate(() => vindProject('a1').afgerondOp === todayISO()), true);
    await kies('lopend');
    assert.equal(await page.evaluate(() => 'afgerondOp' in vindProject('a1')), false);
});

test('het rapportagevenster opent vanaf een afdeling en maakt een download', async () => {
    await page.evaluate(() => navTo('ICT'));
    await page.locator('#afdRapport').click();
    assert.equal(await page.locator('#rpScope').inputValue(), 'a:ICT');
    await page.locator('#rpInleiding').fill('Het gaat goed.');
    await page.locator('.rp-kies summary').click();
    await page.locator('[data-pid="a2"]').uncheck();
    assert.match(await page.locator('#rpInfo').innerText(), /0 vragen aandacht/);
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#rpDownload').click()]);
    assert.match(download.suggestedFilename(), /^voortgangsrapportage_ict_.*\.html$/);
    const html = require('node:fs').readFileSync(await download.path(), 'utf8');
    assert.match(html, /Het gaat goed\./);
    assert.doesNotMatch(html, /Wifi vervangen/);
});

test('de omschrijving van een link loopt door en het webadres blijft op één regel', async () => {
    const lang = 'https://voorbeeld.example/sites/projecten/' + 'zaaksysteem/'.repeat(12);
    await page.evaluate((url) => {
        const p = vindProject('a1');
        p._open = true;
        p.links = [{ label: 'Projectmap van het nieuwe zaaksysteem met alle verslagen, offertes en besluiten van de stuurgroep', url }, { label: '', url }];
        navTo('ICT');
    }, lang);
    const rijen = page.locator('[data-proj-id="a1"] .link-row.is-view');
    const maten = await rijen.evaluateAll((els) => els.map((el) => {
        const meet = (n) => n && { regels: Math.round(n.clientHeight / parseFloat(getComputedStyle(n).lineHeight)), afgekapt: n.scrollWidth > n.clientWidth };
        return { naam: meet(el.querySelector('.link-naam')), url: meet(el.querySelector('.link-url')), titel: el.querySelector('.link-txt').title };
    }));
    assert.ok(maten[0].naam.regels > 1);
    assert.equal(maten[0].naam.afgekapt, false);
    assert.deepEqual(maten[0].url, { regels: 1, afgekapt: true });
    assert.deepEqual(maten[1].naam, { regels: 1, afgekapt: true });
    assert.deepEqual(maten.map((m) => m.titel), [lang, lang]);
    if (process.env.SHOT) await page.locator('[data-proj-id="a1"] .pb-side').first().screenshot({ path: process.env.SHOT });
});

test('wie je met @ noemt, komt na een vraag bij de contactpersonen van de activiteit', async () => {
    await page.evaluate(() => {
        for (const [id, naam] of [['c2', 'Sam Test'], ['c3', 'Kim Proef']]) getContacts().push(Object.assign(newContact(), { id, naam }));
        vindProject('a1')._open = true;
        navTo('ICT');
    });
    const kaart = page.locator('[data-proj-id="a1"]');
    const venster = page.locator('.modal-backdrop');
    const noteer = async (tekst) => { await kaart.locator('[data-role="newlog"]').fill(tekst); await kaart.locator('[data-action="add-log"]').click(); };
    const ids = (id) => page.evaluate((x) => (vindProject(x).contacten || []).map((c) => c.contactId), id);

    // Al contactpersoon, of geen vermelding: geen vraag
    await noteer('Gesproken met @Robin Voorbeeld en mail@sam test');
    assert.equal(await venster.count(), 0);

    // Kiezen uit de lijst en weigeren: de notitie blijft, de persoon komt er niet bij
    await kaart.locator('[data-role="newlog"]').pressSequentially('Overleg met @sam');
    await page.keyboard.press('Enter');
    await kaart.locator('[data-action="add-log"]').click();
    assert.match(await venster.innerText(), /Sam Test/);
    await klik('Niet toevoegen');
    assert.deepEqual(await ids('a1'), ['c1']);
    assert.equal(await page.evaluate(() => vindProject('a1').logboek.length), 2);

    // Bewerken: alleen wie er nieuw bij komt, telt
    await kaart.locator('.log-entry', { hasText: 'Overleg met' }).locator('.edit').click();
    await kaart.locator('[data-role="editlog"]').fill('Overleg met @Sam Test en @Kim Proef');
    await kaart.locator('[data-act="save-log"]').click();
    assert.doesNotMatch(await venster.innerText(), /Sam Test/);
    await klik('Toevoegen');
    await kaart.locator('[data-role="contacts"]', { hasText: 'Kim Proef' }).waitFor();
    assert.deepEqual(await ids('a1'), ['c1', 'c3']);

    // Snel vastleggen met meer mensen: kiezen met vinkjes
    await page.evaluate(() => openQuickCaptureModal({ p: vindProject('a2'), afdNaam: 'ICT' }));
    await page.locator('#qcNotitie').fill('Met @Sam Test, @Kim Proef en nog eens @Sam Test');
    await page.locator('#qcSave').click();
    assert.equal(await venster.locator('input[type="checkbox"]').count(), 2);
    await page.waitForFunction(() => !document.querySelector('.contact-suggest'));   // keuzelijsten sluiten kort na het verlaten van hun veld
    if (process.env.SHOT_VRAAG) await page.screenshot({ path: process.env.SHOT_VRAAG });
    await venster.getByLabel('Kim Proef').uncheck();
    await klik('Toevoegen');
    await page.waitForFunction(() => vindProject('a2').contacten.length === 1);
    assert.deepEqual(await ids('a2'), ['c2']);
});

test('vanuit de zoekresultaten maak je een activiteit aan die je niet vindt', async () => {
    const zoek = page.locator('#search');
    const venster = page.locator('.modal-backdrop').last();
    // Niets gevonden: de zoekopdracht wordt de titel
    await zoek.fill('glasvezel "west" <b>');
    await page.locator('#main [data-nieuwe-act]').click();
    assert.equal(await venster.locator('#naTitel').inputValue(), 'Glasvezel "west" <b>');
    await venster.locator('#naBestemming').selectOption('afdeling|Wonen');
    await klik('Aanmaken');
    await page.getByText('Activiteit aangemaakt bij Wonen.').waitFor();
    assert.equal(await page.evaluate(() => state.afdelingen.Wonen.projects[0].titel), 'Glasvezel "west" <b>');
    assert.equal(await page.locator('.zr-titel').first().textContent(), 'Glasvezel "west" <b>', 'de nieuwe activiteit staat meteen in de resultaten');
    // Wel treffers, maar niet de juiste: de knop staat onder de activiteiten, en de hoofdknop in de werkbalk doet hetzelfde
    await zoek.fill('wifi');
    assert.equal(await page.locator('.zr-groep', { hasText: 'Wifi vervangen' }).locator('[data-nieuwe-act]').count(), 1);
    await page.locator('#hdrPrimary button').click();
    await venster.locator('#naTitel').fill('Wifi uitbreiden');
    await venster.locator('#naBestemming').selectOption('afdeling|ICT');
    await klik('Aanmaken en openen');
    assert.equal(await page.evaluate(() => activeView), 'ICT');
    assert.equal(await page.evaluate(() => state.afdelingen.ICT.projects[0].titel), 'Wifi uitbreiden');
    // Wel andere treffers maar geen activiteit: de knop staat er ook
    await zoek.fill('offerte vragen');
    assert.equal(await page.locator('#main [data-nieuwe-act]').count(), 1);
});

test('in het Activiteiten-overzicht maak je een activiteit aan die je niet vindt', async () => {
    await page.evaluate(() => navTo('activiteiten'));
    assert.equal(await page.locator('#main [data-nieuwe-act]').count(), 0, 'zonder zoekopdracht geen knop');
    await page.locator('#actSearchInput').fill('zaaksysteem');
    assert.equal(await page.locator('#main [data-nieuwe-act]').count(), 1);
    await page.locator('#actSearchInput').fill('zaaksysteem fase 2');
    await page.locator('#main [data-nieuwe-act]').click();
    await page.locator('#naBestemming').selectOption('afdeling|ICT');
    await klik('Aanmaken');
    await page.locator('.ar-titel', { hasText: 'Zaaksysteem fase 2' }).waitFor();
});

test('in Snel vastleggen en bij een losse actie is de nieuwe activiteit meteen gekozen', async () => {
    await page.evaluate(() => openQuickCaptureModal());
    await page.locator('#qcNotitie').fill('Gebeld over de planning');
    await page.locator('#qcActInput').fill('telefooncentrale');
    await page.getByText('Nieuwe activiteit “telefooncentrale” aanmaken').click();
    assert.equal(await page.locator('#naOpen').count(), 0);
    await page.locator('#naBestemming').selectOption('afdeling|ICT');
    await klik('Aanmaken');
    await page.locator('#qcActChosen', { hasText: 'Telefooncentrale' }).waitFor();
    await klik('Toevoegen aan logboek');
    assert.equal(await page.evaluate(() => state.afdelingen.ICT.projects[0].logboek[0].text.includes('Gebeld over de planning')), true);

    await page.evaluate(() => { addLosseActie('Leverancier bellen'); navTo('acties'); });
    await page.getByText('Leverancier bellen').first().click();
    await page.locator('#aeActInput').fill('nieuwe printers');
    await page.getByText('Nieuwe activiteit “nieuwe printers” aanmaken').click();
    await page.locator('#naBestemming').selectOption('afdeling|Inkoop');
    await klik('Aanmaken');
    await page.locator('#aeActChosen', { hasText: 'Nieuwe printers' }).waitFor();
    await klik('Opslaan');
    assert.equal(await page.evaluate(() => state.afdelingen.Inkoop.projects[0].acties[0].text), 'Leverancier bellen');
});

// ---- Proces als Markdown exporteren, bewerken en importeren ----
const zetProces = () => page.evaluate(() => {
    getContacts().push(Object.assign(newContact(), { id: 'c2', naam: 'Kim Voorbeeld' }));
    getChecklistSjablonen().push({ id: 'p1', naam: 'Aanschaf software', type: 'proces', procesKoppeling: ['inkoop'], omschrijving: 'Wanneer?\n\n## Nodig\n- budget', taken: [
        { id: 's1', text: '2. Intake', fase: 'Start', rol: 'inkoop', contactId: 'c1', termijnDagen: 5, links: [{ label: 'Formulier | A', url: 'https://x.nl/a_(b)' }, { label: 'https://y.nl', url: 'https://y.nl' }],
            instructie: '- Rol: hoort bij de tekst\n\n# Kop\n## Kop 2\n#### vier\n##### vijf\n\n| a | b |\n|---|---|\n| 1 | 2 |' },
        { id: 's2', text: 'Offerte' },
        { id: 's3', text: 'Contract', instructie: '- Link: ook tekst\n1. een' }] });
    navTo('checklist-beheer');
});

test('een proces verandert niet als je het exporteert en ongewijzigd importeert', async () => {
    await zetProces();
    const v = await page.evaluate(() => {
        const s = getChecklistSjablonen()[0];
        const v = clVergelijkProces(s, clLeesProcesMarkdown(clSjabloonNaarMarkdown(s).replace(/\n/g, '\r\n')));
        return { verschil: v.verschil, letOp: v.let_op, na: v.naGewijzigd, gelijk: JSON.stringify(v.stappen.map((x) => x.t)) === JSON.stringify(s.taken) };
    });
    assert.deepEqual(v, { verschil: false, letOp: [], na: false, gelijk: true });
});

test('een bewerkt Markdown-bestand werkt het bestaande proces bij, en Ongedaan maken zet het terug', async () => {
    await zetProces();
    const voor = await page.evaluate(() => JSON.stringify(getChecklistSjablonen()));
    await page.locator('[data-tpl="p1"] [data-tpl-export]').click();
    const wacht = page.waitForEvent('download');
    await klik('Markdown');
    const dl = await wacht;
    assert.equal(dl.suggestedFilename(), 'werkinstructie-aanschaf-software.md');
    let md = require('node:fs').readFileSync(await dl.path(), 'utf8');
    // Intake hernoemen en wijzigen, Offerte weg, Contract naar voren, nieuwe stap erbij
    const [kop, een, , drie] = md.split(/^(?=## )/m);
    md = kop + drie + een.replace('2. Intake', 'Kennismaking').replace('Robin Voorbeeld', 'kim voorbeeld').replace('5 dagen', '2 weken').replace('**Rol:** inkoop', '**Rol:**')
        + '\n## Evaluatie\n- **Uitvoerder:** Onbekend Persoon\n- **Termijn:** ooit\n\nKijk terug.\n';
    await page.locator('#clImportTpl').click();
    await page.locator('#wiFile').setInputFiles({ name: 'x.md', mimeType: 'text/markdown', buffer: Buffer.from(md) });
    await page.waitForFunction(() => document.querySelector('#wiDoel').value === 'p1');
    assert.equal(await page.locator('#wiPreview [data-kop]').textContent(), '1 nieuwe stap, 1 gewijzigde stap, 1 stap verdwijnt, andere volgorde');
    assert.equal(await page.locator('#wiPreview [data-let-op]').count(), 2);
    await klik('Proces bijwerken');
    const s = await page.evaluate(() => getChecklistSjablonen());
    assert.equal(s.length, 1);
    assert.deepEqual(s[0].procesKoppeling, ['inkoop']);
    assert.deepEqual(s[0].taken.map((t) => t.text), ['Contract', 'Kennismaking', 'Evaluatie']);
    const t = s[0].taken[1];
    assert.deepEqual([t.id, t.contactId, t.termijnDagen, t.rol, t.fase, t.links.length], ['s1', 'c2', 14, '', 'Start', 2]);
    assert.ok(t.instructie.startsWith('- Rol: hoort bij de tekst\n\n# Kop\n## Kop 2'));
    assert.equal(s[0].taken[2].instructie, 'Kijk terug.');
    await page.getByRole('button', { name: 'Ongedaan maken' }).click();
    assert.equal(await page.evaluate(() => JSON.stringify(getChecklistSjablonen())), voor);
});

test('importeren waarschuwt als het proces na de export is gewijzigd, en een gewone werkinstructie blijft een nieuw proces', async () => {
    await zetProces();
    const md = await page.evaluate(() => { const m = clSjabloonNaarMarkdown(getChecklistSjablonen()[0]); getChecklistSjablonen()[0].taken[1].instructie = 'later toegevoegd'; return m; });
    await page.locator('[data-tpl="p1"] [data-tpl-import]').click();
    await page.locator('#wiText').fill(md);
    assert.match(await page.locator('#wiPreview [data-let-op]').textContent(), /na de export nog in de app gewijzigd/);
    await page.locator('.modal-backdrop [data-close]').click();
    await page.locator('#clImportTpl').click();
    await page.locator('#wiText').fill('# Werkinstructie: verlof\n\nIntro\n\n## Stap 1 Aanvragen\nTekst\n### Let op\nx');
    assert.equal(await page.locator('#wiDoel').inputValue(), '');
    await klik('Sjabloon aanmaken');
    const n = await page.evaluate(() => getChecklistSjablonen()[1]);
    assert.deepEqual([n.naam, n.omschrijving, n.taken[0].text, n.taken[0].instructie], ['Verlof', 'Intro', 'Aanvragen', 'Tekst\n### Let op\nx']);
});

test('via Markdown Studio komt de bewerkte tekst terug als voorstel om bij te werken', async () => {
    await zetProces();
    // Nagebootste Markdown Studio met hetzelfde berichtenprotocol
    await context.route('**/markdown-studio/', (r) => r.fulfill({ contentType: 'text/html', body: `<script>
        const kanaal = new BroadcastChannel('im-koppeling-' + location.hash.split('=')[1]);
        kanaal.onmessage = async ({ data: d }) => {
            if (d.type === 'im:open') { const t = new TextDecoder().decode(d.bestanden[0].bytes).replace('Offerte', 'Offertes vergelijken');
                window.gesloten = !(await navigator.locks.query()).held.some((l) => l.name === kanaal.name);
                kanaal.postMessage({ type: 'mdstudio:resultaat', versie: 1, sessie: d.sessie, naam: d.bestanden[0].naam, bytes: new TextEncoder().encode(t).buffer }); }
            if (d.type === 'im:ontvangen') document.title = d.ok ? 'ok' : d.fout; };
        kanaal.postMessage({ type: 'mdstudio:klaar', versie: 1 });</script>` }));
    const popup = context.waitForEvent('page');
    await page.locator('[data-tpl="p1"] [data-tpl-studio]').click();
    await (await popup).waitForFunction(() => document.title === 'ok');
    // Alleen zonder window.opener geeft Edge de link aan een geïnstalleerde app
    assert.deepEqual(await (await popup).evaluate(() => [window.opener, window.gesloten]), [null, false]);
    assert.equal(await page.locator('#wiPreview [data-kop]').textContent(), '1 gewijzigde stap');
    await klik('Proces bijwerken');
    assert.equal(await page.evaluate(() => getChecklistSjablonen()[0].taken[1].text), 'Offertes vergelijken');
});
