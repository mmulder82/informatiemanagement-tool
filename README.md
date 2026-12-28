# Informatiemanagement-tool

**Eén overzichtelijke werkomgeving voor informatiemanagers bij gemeenten.**
Houd per afdeling bij wat er speelt (activiteiten, acties, processen, wet- en regelgeving en software) en houd grip op je begroting, externe inhuur, functioneel beheer en terugkerende processen. Alles zit in één HTML-bestand dat in je browser draait. Je gegevens blijven bij jou.

**[▶ Open de tool](https://mmulder82.github.io/informatiemanagement-tool/)** · [Hoofdfuncties](#hoofdfuncties) · [Aan de slag](#aan-de-slag) · [Waar staan je gegevens?](#waar-staan-je-gegevens) · [Licentie: EUPL-1.2](#licentie)

![Het dashboard: kengetallen, acties voor deze week, lopende processen en recent bewerkte activiteiten](screenshots/dashboard.png)

<sub>Alle schermafbeeldingen tonen een verzonnen gemeente ("Voorbeeldstad") met fictieve gegevens.</sub>

---

## Waarom deze tool?

Als informatiemanager werk je met veel afdelingen tegelijk. Je hebt lopende projecten, vragen en toezeggingen, applicaties met hun functioneel beheerders, externe inhuur met contracten die aflopen, een budget dat bewaakt moet worden en processen die je af en toe opnieuw doorloopt. Die informatie raakt al snel verspreid over mail, notities en spreadsheets.

Deze tool brengt alles samen op één plek, ingedeeld zoals een gemeente werkt: sectoren, afdelingen, het college en de organisatie eromheen. Er is geen installatie, geen account en geen server nodig.

---

## Hoofdfuncties

### Dagelijks werk

- **Dashboard.** Je ziet in één oogopslag wat er vandaag speelt: kengetallen, alle acties met een deadline deze week (te laat in rood), lopende weekstarts en processen, recent bewerkte activiteiten (ook na een nieuwe notitie in het logboek) en een vrij aantekeningenveld.
- **Activiteiten per afdeling.** Een activiteit is alles waar je mee bezig bent: een project, een vraag of een traject. Per activiteit leg je vast:
  - status, prioriteit, start- en einddatum en tags;
  - acties met deadlines;
  - contactpersonen, links en bijlagen;
  - een logboek.
- **Overzichtelijke activiteitenkaart.** Links staat waar je mee werkt: omschrijving, acties en logboek. Rechts staat een zijpaneel met status, prioriteit, data en alles wat je koppelt. Lange logboeken tonen de vijf nieuwste notities; de rest klap je open. Een verlopen deadline staat in rood.
- **PDF's ondertekenen en samenvoegen.** Open een PDF-bijlage met één klik in [PDF & Beeld Studio](https://mmulder82.github.io/pdf-beeld-studio/). Onderteken, vul in of voeg samen. Met **Terugzetten** komt het resultaat als nieuwe bijlage terug bij de activiteit of de inhuur. Alles blijft in je browser.
- **Plaatjes bijsnijden.** Een JPG, PNG of WebP bij de bijlagen open je ook in PDF & Beeld Studio. Snijd bij of draai, en zet het resultaat met **Terugzetten** terug als nieuwe bijlage. Het origineel blijft staan.
- **Word of PDF omzetten naar Markdown.** Zet een Word-bijlage (.docx) of een PDF met één klik om in [Markdown Studio](https://mmulder82.github.io/markdown-studio/), handig om een document aan een AI-chat te geven. Het .md-bestand komt als nieuwe bijlage terug, onder het origineel. Bij een Word-document opent een klik op de naam daarna dat .md-bestand; wijzigingen schrijf je met **Opslaan en terug** naar hetzelfde bestand. Een PDF opent bij een klik gewoon zelf. Het Word-document zelf open je altijd met de knop **Openen in Word**; Excel- en PowerPoint-bijlagen hebben een eigen knop. Met het SharePoint-adres bij Instellingen openen ze online. Alles blijft in je browser.
- **Rustige bijlagenlijst.** Bij meer dan drie bijlagen toont de kaart de laatste drie; een .md uit een Word-document of PDF staat als regeltje onder zijn bron. Lange bestandsnamen zijn volledig te lezen.
- **Bestanden slepen of plakken.** Sleep een bestand naar een activiteit, of kopieer het en plak het met Ctrl+V (Mac: ⌘V). Een geplakte schermafbeelding krijgt een naam met datum en tijd. Niet elke bijlage uit Outlook komt via het klembord mee; sleep hem dan naar het vak.

![De bestanden van een activiteit: de laatste bijlagen in beeld, met een plaatje, een PDF, een Word-bijlage, het bijbehorende .md-bestand eronder en oudere bijlagen ingeklapt](screenshots/bijlagen.png)

- **Logboek en Snel vastleggen.** Leg notities en gespreksverslagen vast met eenvoudige opmaak (Markdown).
  - Plakken uit Outlook, Word, OneNote of Excel behoudt koppen, lijsten, links en tabellen.
  - Een doorgestuurde mail krijgt automatisch Van, Onderwerp en Datum bovenaan.
  - Met een **@** noem je iemand uit je contacten. Typ @ en de eerste letters van een naam en kies uit de lijst. In de notitie klik je op de naam om het contact te openen. Staat die persoon nog niet bij de contactpersonen van de activiteit, dan vraagt de app of je die wilt toevoegen.
  - Met **Snel vastleggen** (⌘K, ⌘⇧L of Ctrl+Shift+L) zet je een mail of gesprek vanuit elk scherm bij de juiste activiteit.
- **Rustig in gebruik.** Bovenaan het werkvlak staat een werkbalk met de naam van het scherm, het zoekveld en één hoofdknop. Onderaan het menu zie je met een gekleurd stipje of alles is opgeslagen. Vensters sluit je met Esc; heb je iets gewijzigd, dan vraagt de app eerst of je wilt sluiten zonder op te slaan. Meldingen verschijnen kort rechtsonder, en bij verwijderen vraagt de app het in een eigen venster.
- **Activiteiten- en Acties-overzicht.** Je ziet alle activiteiten en open acties van alle afdelingen in één lijst. Je kunt zoeken en filteren op afdeling, manager, status en tag.
- **Voortgangsrapportage.** Met één knop maak je een rapportage voor je manager of directie, voor alle sectoren, één sector of één afdeling, over een periode die je kiest.
  - Erin staat wat af is, wat loopt, wat aandacht vraagt en waarom, welke besluiten je nodig hebt en wat het kost.
  - Je kiest zelf welke activiteiten erin komen en schrijft er een inleiding bij. Notities uit het logboek staan er standaard niet in.
  - Je deelt hem als webpagina of als PDF.
- **Weekstart & processen.** Werk met terugkerende checklists en draaiboeken, bijvoorbeeld *Aanschaf nieuwe software*.
  - Elke stap kan een werkinstructie, een uitvoerder uit je contacten, een fase en een deadline hebben.
  - Een bestaande werkinstructie uit Word of Markdown zet je met één import om in een sjabloon.
  - Een proces exporteer je als Markdown, bewerk je in Markdown Studio of een ander programma, en importeer je weer. Je ziet eerst wat er verandert; daarna wordt het bestaande proces bijgewerkt.
- **Congressen, opleidingen en landelijke overleggen.** Per congres, opleiding of overleg houd je activiteiten, acties en verslagen bij.
- **Meldingen.** Het belletje rechtsboven in de werkbalk waarschuwt voor acties die te laat zijn, aflopende contracten, komende bijeenkomsten en beleid dat herzien moet worden. Desgewenst krijg je ook een systeemmelding.
- **Zoeken.** Eén zoekveld doorzoekt activiteiten, acties, mensen, software, processen, beleid, standaarden, eisen, begrotingsregels, weekstart- en processjablonen en de namen van bijlagen.
  - Activiteiten vind je ook op de naam van een contactpersoon.
  - Vind je de juiste activiteit niet, dan maak je hem meteen aan met je zoekopdracht als titel. Dat kan ook in het Activiteiten-overzicht en in Snel vastleggen.
  - Bij een persoon in de zoekresultaten maak je met **+ Activiteit** meteen een activiteit aan. Die persoon is dan contactpersoon, en de afdeling waar hij of zij bij hoort staat al gekozen.

![Een afdeling met een opengeklapte activiteit: links de omschrijving en acties, rechts een zijpaneel met status, prioriteit, data, tags en contactpersonen](screenshots/afdeling.png)

![Het logboek van een activiteit met de nieuwste notities, waarin contacten met een @ genoemd zijn, en ernaast in het zijpaneel de contactpersonen, links en bestanden](screenshots/logboek.png)

![Een voortgangsrapportage: aantallen, gevraagde besluiten en de activiteiten die aandacht vragen, met de reden erbij](screenshots/rapportage.png)

![Het Activiteiten-overzicht over alle afdelingen heen, met filters](screenshots/activiteiten.png)

![Een proces als stappenplan: fasen, uitvoerders, deadlines en werkinstructie per stap](screenshots/proces.png)

### Financiën

- **Begroting per programma.** Per programma beheer je:
  - het jaarbudget en een meerjarenbegroting;
  - begrotingsregels met grootboekrekening, inkooporder (IO-nummer) en contractnummer;
  - inkomsten zoals subsidies.
- In één blik zie je **budget − gereserveerd = vrije ruimte**, wat er daadwerkelijk is uitgegeven en wat er nog gefactureerd moet worden.
- **Uitgaven importeren.** Je leest een rapport met crediteurtransacties uit het financiële systeem in (Excel of CSV). De app koppelt de transacties via het IO-nummer aan de juiste begrotingsregels.
- Externe inhuur kan rechtstreeks ten laste van de begroting komen. De kosten worden dan per jaar berekend. Krijgt de inhuur elk jaar een nieuwe inkooporder, dan geef je elk jaar zijn eigen IO-nummer.
- Begrotingsregels die aan een activiteit gekoppeld zijn, zie je terug in die activiteit en bij de afdeling. Vanuit een activiteit voeg je direct een regel toe en kies je bij welk programma die hoort.
- Je kunt het overzicht exporteren naar Excel of PDF.

![De begroting: totaal budget, gereserveerd, vrije ruimte en nog te factureren](screenshots/begroting.png)

### Organisatie

- **Sectoren en afdelingen** richt je zelf in. Per afdeling leg je vast:
  - de manager (met foto), de teams en het bedrijf;
  - hoofdprocessen en wet- en regelgeving;
  - de applicaties die de afdeling gebruikt;
  - de gekoppelde functioneel beheerders en externe inhuur.
- **Organogram.** Je ziet de bestuurlijke opbouw: raad, griffie, College B&W, Control, de gemeentesecretaris en de sectoren met hun afdelingen. Per collegelid houd je de portefeuille, acties en notities bij. De burgemeester, de gemeentesecretaris en de directeuren van de sectoren kies je hier uit je contacten.
  - Je exporteert het organogram als afbeelding (PNG of SVG) voor een presentatie of document, of als PDF om af te drukken. Je kiest zelf of namen, foto's en teams erin staan, voor de hele organisatie of één sector. Je kunt het ook direct kopiëren en in PowerPoint, Word of Teams plakken.
  - Met **Organisatieoverzicht** maak je een webpagina om te delen. Bovenaan staat het organogram, daaronder per afdeling de manager, teams, hoofdprocessen, wet- en regelgeving en software met de functioneel beheerders en de processen volgens GEMMA. Klik op een afdeling in het organogram om naar de gegevens te gaan. Activiteiten, notities en financiën gaan er nooit in.
- **Functioneel beheerders.** Je registreert wie welke applicaties beheert, voor welke afdelingen.
- **Externe inhuur.** Hier staan per inhuur:
  - de contractperiode, het aantal mogelijke verlengingen en de verlengduur;
  - uren per week, het uurtarief en de inkooporder;
  - periodieke beoordelingen.

  Op elke kaart zie je meteen tot wanneer het contract loopt en hoe vaak er nog verlengd mag worden. De rest klap je open met Details.

  De app signaleert op tijd wanneer een contract verlengd moet worden en houdt de verlengingshistorie bij. Contracten en andere bijlagen werken net als bij activiteiten: slepen of plakken, openen in PDF & Beeld Studio of Markdown Studio, en openen in Word, Excel of PowerPoint.

![Het organogram met College B&W, Control, sectoren en afdelingen](screenshots/organogram.png)

### Relaties

- **Contacten** staan in één centraal register: naam, rol, e-mail, telefoon, bedrijf, LinkedIn en foto. Overal waar iemand gekoppeld is, worden wijzigingen direct overgenomen. Ook managers, directeuren, de burgemeester, de gemeentesecretaris, collegeleden en de personen bij Control komen hier automatisch in. Dubbele contacten voeg je eenvoudig samen. Per contact zie je in welke logboeknotities hij of zij met een @ genoemd is.
- **Afdeling bij een contact.** Hoort iemand bij je eigen organisatie, dan koppel je hem aan een afdeling uit het organogram, of aan Raad, Griffie, College B&W, Control of Directie. Bij elke afdeling zie je zo wie erbij hoort, en in Contacten filter je op afdeling.
- **Contacten importeren** uit een CSV- of Excel-bestand met elke indeling, bijvoorbeeld een export uit Outlook of Google of een eigen lijst.
  - Je kiest per kolom of hij wordt ingelezen en bij welk veld hij hoort. Meerdere kolommen kunnen samen één veld vormen, zoals voornaam en achternaam.
  - Importeer je vaker een bestand uit dezelfde applicatie? Sla de koppeling dan op als indeling. De volgende keer herkent de app de kolommen en past hij de indeling vanzelf toe.
  - Met één vinkje koppel je alle contacten aan hetzelfde bedrijf, bijvoorbeeld je eigen organisatie. Staan er meerdere telefoonnummers in het bestand, dan wordt het mobiele nummer gekozen.
  - Staat er een kolom met de afdeling in het bestand? Dan koppel je elke afdeling in één overzicht aan een afdeling uit je organogram. De app doet zelf een voorstel.
  - Staat iemand al in je contacten, of komt iemand twee keer voor in het bestand? Dan worden de gegevens aangevuld in plaats van dubbel aangemaakt.
  - Je ziet vooraf per persoon wat er gebeurt, en je kunt de import daarna nog ongedaan maken.
- **Bedrijven** leg je één keer vast en koppel je aan contacten, managers en collegeleden.
- Optioneel synchroniseer je contacten met een telefoonnummer naar **Contacten op je iPhone en Mac**. Zie [hieronder](#contacten-synchroniseren-met-iphone-en-mac-optioneel).

![Contacten importeren: een opgeslagen indeling wordt herkend en toegepast, per kolom zie je het veld, en de afdelingen uit het bestand koppel je aan de afdelingen in je organogram](screenshots/contactimport.png)

### ICT en kennis

- **Software-catalogus.** Per applicatie zie je de Middel-ID, de BIV-classificatie, welke afdelingen hem gebruiken en wie de functioneel beheerders zijn.
  - Filters tonen bijvoorbeeld applicaties zonder Middel-ID, zonder beheerder of met een hoge BIV.
  - Je kunt importeren uit een Topdesk-export (Excel), dubbele applicaties opsporen en samenvoegen, en een deelbaar applicatie-overzicht maken.
- **Processen per applicatie, volgens GEMMA.** Per applicatie zie je welke processen hij ondersteunt. De app zoekt het pakket op in de [GEMMA Softwarecatalogus](https://www.softwarecatalogus.nl) en leest in [GEMMA](https://www.gemmaonline.nl) welke processen bij de referentiecomponenten van dat pakket horen. GEMMA noemt die processen bedrijfsfuncties.
  - Met één knop koppel je al je applicaties aan een pakket. Een exacte naam staat al aangevinkt, de rest kies of zoek je zelf.
  - Per applicatie zie je het pakket, de referentiecomponenten en de processen. Gebruiken jullie een breed pakket maar voor een deel? Haal dan weg wat niet klopt.
  - Onder Processen zie je ook andersom welke applicaties een proces ondersteunen.
  - Bij elke afdeling zie je per applicatie de processen, en per proces de software van die afdeling.
  - De processen gaan mee in het applicatie-overzicht, het organisatieoverzicht en de export naar Excel.
- **Processen en wet- en regelgeving.** Je ziet welke processen en wetten bij meerdere afdelingen terugkomen.
- **Beleid.** Leg je beleidsstukken vast, zoals het informatiebeveiligingsbeleid of het privacybeleid. Per stuk bewaar je een korte uitleg, de documenten, links (bijvoorbeeld naar de openbare versie), tags en wie er meer van weet.
  - Je noteert de status, de versie, de eigenaar, het zaaknummer uit het zaaksysteem en wanneer en door wie het beleid is vastgesteld.
  - Vul je een herzieningsdatum in, dan krijg je op tijd een seintje op het dashboard en bij de meldingen.
- **Standaarden.** Leg vast met welke open standaarden je werkt (zoals ZGW API's, NEN 2082, StUF en DigiD). Je ziet de status bij de gemeente en of de standaard volgens Forum Standaardisatie verplicht of aanbevolen is. Op de kaart van een standaard zie je ook welke eisen (PvE) eruit komen.
- **Eisen (PvE).** Leg standaardeisen voor een Programma van Eisen vast, elke eis apart. Per eis noteer je de eistekst, een toelichting, het soort, de categorie en de prioriteit (MoSCoW). Koppel elke eis aan één standaard uit je lijst met standaarden, zodat duidelijk is waar de eis vandaan komt. Ook koppelen aan software en activiteiten kan.
  - Vink eisen aan en exporteer ze naar Excel, Word of CSV als startpunt voor een PvE. De eisnummers worden bij het exporteren automatisch toegekend.
- **Apps.** Je eigen bibliotheek met links naar applicaties en portalen, gegroepeerd per categorie.

![De software-catalogus met Middel-ID, BIV, afdelingen, functioneel beheerders en de processen volgens GEMMA](screenshots/software.png)

![Het venster van één applicatie: het pakket uit de Softwarecatalogus, de GEMMA-referentiecomponenten en de processen die daarbij horen](screenshots/gemma.png)

![De eisenbibliotheek voor een Programma van Eisen: per eis de bron-standaard, prioriteit en categorie, met een aangevinkte selectie klaar voor export](screenshots/eisen.png)

### Back-ups, importeren en exporteren

- **Prullenbak.** Wat je verwijdert, blijft 30 dagen staan bij Instellingen → **Back-ups & prullenbak**. Je zet het terug met alle koppelingen en bijlagen, of maakt het meteen ongedaan.
- **Kopie per dag.** Met een gekoppelde map bewaart de app van de laatste 30 werkdagen hoe je gegevens er aan het begin van de dag uitzagen. Je kunt al je gegevens terugzetten naar zo'n dag.

De rest staat bij elkaar onder Instellingen → **Importeren & exporteren**.

- **Volledige back-up** als JSON-bestand.
- **Basisdata delen** met een collega. Dat is alleen de organisatiestructuur, managers, processen, wetten, software en beheerders, zonder je activiteiten en notities.
- **Exporteren naar Excel, CSV of PDF** voor afdelingen, activiteiten, functioneel beheerders, applicaties, processen volgens GEMMA, externe inhuur, begroting en contacten. Je kiest zelf de kolommen.
- **Organogram** als afbeelding (PNG of SVG) of als PDF.
- **Organisatieoverzicht** als losse webpagina: het organogram, met per afdeling de manager, teams, processen, wetten en software, met de processen volgens GEMMA. Iedereen kan het openen, doorzoeken en afdrukken.
- **Applicatie-overzicht** als losse webpagina die iedereen kan openen, doorzoeken en afdrukken. Per applicatie staan de beheerders en de processen volgens GEMMA erin, en onderaan per proces de applicaties.
- **Contacten importeren** uit CSV of Excel, met elke indeling. Bestaande contacten worden aangevuld.
- **Pakketlijst van de GEMMA Softwarecatalogus bijwerken.** Je leest de nieuwste export *Alle pakketten* in, zodat de app ook nieuwe pakketten herkent.
- **Markdown-bestand per activiteit** in je gekoppelde map. Zo vind je activiteiten ook terug met Spotlight, Verkenner of Obsidian.

De ingebouwde **Help & handleiding** (de knop **?** in de werkbalk, of F1) legt elk onderdeel stap voor stap uit en opent bij het scherm waar je bent.

De app volgt de lichte of donkere weergave van je computer. Onder Instellingen → **Weergave** kies je zelf Systeem, Licht of Donker.

---

## Aan de slag

1. **Open de tool** in Chrome of Edge: <https://mmulder82.github.io/informatiemanagement-tool/>
2. **Koppel een map** (aanbevolen). Zolang er geen map gekoppeld is, staat er bovenaan het dashboard een melding met de knop **Map koppelen…**. Je vindt het ook bij Instellingen (het tandwiel linksonder) → **Map koppelen**. Kies bij voorkeur een map die met OneDrive of SharePoint synchroniseert. De app slaat alles automatisch op in `tracker-data.json` in die map, met een reservekopie.
3. **Richt je organisatie in** via Instellingen → **Sectoren & afdelingen beheren**. Heeft een collega de tool al ingericht? Dan kun je ook zijn basisdata importeren.
4. **Stel je gemeente in als standaardbedrijf** (optioneel). Dat doe je met de ster bij Relaties → Bedrijven. Nieuwe afdelingen en managers krijgen het bedrijf dan automatisch, en contacten van je gemeente koppel je dan ook aan een afdeling.
5. **Begin.** Met **+ Nieuwe activiteit** op het dashboard leg je je eerste activiteit vast.

> **Als app installeren.** In Edge en Chrome kun je de tool installeren als app, met het installatie-icoon in de adresbalk. In Edge kan het ook via het menu, onder **Apps**. De tool opent dan in een eigen venster en krijgt een eigen icoon in de Dock of de taakbalk. Je gegevens blijven dezelfde als in het tabblad. Dit werkt met de online versie, niet met een gedownload bestand.

> **Liever lokaal?** Download de hele repository (op GitHub: **Code**, dan **Download ZIP**) en open `index.html` in Chrome of Edge. Ook dat werkt volledig. Laat de map `vendor` naast `index.html` staan, want die heeft de tool nodig voor Excel. De browser bewaart gegevens per adres. Wissel je tussen de online versie en een lokaal bestand, koppel dan in beide dezelfde map. Dan werk je steeds met hetzelfde `tracker-data.json`.

---

## Waar staan je gegevens?

- **Er is geen server en geen account.** De tool draait helemaal in je browser. GitHub levert alleen het bestand. Je gegevens gaan nooit naar GitHub of naar een andere server.
- Alles wordt bewaard in de **lokale opslag van je browser**. Heb je een map gekoppeld, dan ook in **`tracker-data.json`** in die map, met **`tracker-data.bak.json`** als reservekopie.
- In die map staan ook de kopieën per dag (`Back-ups`) en losse bijlagen die je hebt verwijderd (`Prullenbak`). Na 30 dagen verdwijnt wat in de prullenbak zit definitief. Van de kopieën per dag blijven de laatste 30 bewaard, dus daarin kan verwijderde informatie langer staan.
- Zonder gekoppelde map staat alles alleen in je browser. Wis je de browsergegevens, dan ben je het kwijt. Het dashboard waarschuwt je daarvoor met een melding, totdat je een map koppelt.
- Werk je op twee computers of in twee vensters tegelijk, dan herkent de app dat en voegt hij de wijzigingen samen.
- De app maakt maar een paar verbindingen met internet:
  - Voor de tegels in **Apps** haalt hij het icoon van een website op, van de website zelf of via de icoondienst van Google. Interne adressen, zoals intranet en SharePoint, worden nooit naar buiten gestuurd.
  - De LinkedIn-knoppen bij contacten openen LinkedIn in een nieuw tabblad.
- De gegevens van GEMMA en de Softwarecatalogus zitten in de tool zelf. Om te zien welke processen een applicatie ondersteunt, gaat er dus niets naar buiten. Alleen als je op een link klikt, open je GEMMA Online of de Softwarecatalogus in een nieuw tabblad.

---

## Contacten synchroniseren met iPhone en Mac (optioneel)

Wil je de contacten met een telefoonnummer ook op je telefoon hebben? In de map [`contacten-sync`](contacten-sync/) staat een klein achtergrondprogramma voor macOS. Het zet die contacten automatisch in een aparte groep in Contacten op je Mac en iPhone, via iCloud.

- Het programma draait alleen op je eigen Mac. Je app-specifieke Apple-wachtwoord staat alleen in de macOS-sleutelhanger. Bij het opslaan gaat het niet als argument van een commando mee, zodat andere programma's op je Mac het niet kunnen zien.
- De tool en het programma worden aan elkaar gekoppeld met een **koppelcode**. Andere websites kunnen het programma daardoor niet aansturen of uitlezen.
- Het programma raakt alleen de contacten aan die het zelf heeft aangemaakt.

Installatie en uitleg vind je in [`contacten-sync/LEES-MIJ.md`](contacten-sync/LEES-MIJ.md).

---

## Browsers

| | Chrome / Edge | Safari / Firefox |
|---|:---:|:---:|
| De tool gebruiken (opslag in de browser) | ✓ | ✓ |
| Installeren als app, met eigen venster en icoon | ✓ | alleen Safari |
| Map koppelen, back-ups en bijlagen | ✓ | – |
| Markdown-bestanden per activiteit | ✓ | – |
| PDF's en plaatjes openen in PDF & Beeld Studio | ✓ | – |
| Word- en PDF-bijlagen omzetten in Markdown Studio | ✓ | – |
| Contacten synchroniseren met iPhone/Mac | ✓ | – |
| Glas dat aan de rand buigt wat erachter ligt | ✓ | – (gewoon matglas) |

Map koppelen gebruikt de *File System Access API*, die alleen Chrome en Edge ondersteunen.

---

## Techniek

- **Eén bestand** (`index.html`) met HTML, CSS en JavaScript. Er is geen build-stap, geen framework en geen installatie.
- Voor Excel gebruikt de tool [SheetJS](https://sheetjs.com) (Apache-licentie 2.0). Dat is de enige losse bibliotheek: ze staat in de map `vendor` en wordt pas geladen als je haar nodig hebt. Er is geen internetverbinding voor nodig.
- Iconen: [Font Awesome Free](https://fontawesome.com) (CC BY 4.0), inline opgenomen als SVG. De iconen in het menu zijn eigen lijntekeningen.
- Uiterlijk: witte kaarten op een lichtgrijze ondergrond. Alleen wat boven de inhoud zweeft is licht doorschijnend, als matglas: het menu, de balk bovenin, meldingen en keuzelijstjes. De inhoud zelf blijft dekkend. Vraagt je computer om minder doorzichtigheid of meer contrast, dan is ook het glas dekkend.
- In Chrome en Edge buigt het glas aan de rand wat erachter ligt. Dat doet `refraction.js` uit [liquid-glass-skill](https://github.com/xenitV1/liquid-glass-skill) van Xenit (MIT-licentie). Het script staat onderaan in `index.html`, met de licentietekst erbij; er wordt niets van internet geladen. Ook het recept voor het glas komt uit dat project.
- GEMMA-gegevens: referentiecomponenten en bedrijfsfuncties uit het [GEMMA-model van VNG Realisatie](https://github.com/VNG-Realisatie/GEMMA-Archi-repository) (EUPL), en pakketten uit de openbare export *Alle pakketten* van de [GEMMA Softwarecatalogus](https://www.softwarecatalogus.nl/Beschikbare%20downloads). Ze zitten compact in `index.html`, met de datum van de bronnen erbij. Een nieuwere export van de Softwarecatalogus lees je in bij Instellingen → Importeren & exporteren.
- Gegevens worden opgeslagen als JSON. Oudere gegevensbestanden blijven altijd inlaadbaar.
- De contacten-sync gebruikt alleen Python 3 uit macOS zelf, zonder extra pakketten.

```
index.html          de tool
contacten-sync/     optioneel achtergrondprogramma voor iPhone/Mac
screenshots/        afbeeldingen voor deze README
LICENSE             de licentie (EUPL-1.2)
```

---

## Licentie

Deze tool is open source onder de **European Union Public Licence v1.2** ([EUPL-1.2](LICENSE)). In het kort mag je de tool gebruiken, aanpassen en verder verspreiden, ook binnen je eigen organisatie. Verspreid je een aangepaste versie, of stel je die online beschikbaar? Dan doe je dat onder de EUPL (of een daarmee compatibele licentie) en maak je de broncode beschikbaar.

De EUPL is opgesteld door de Europese Commissie en is in alle officiële EU-talen even geldig, ook in het [Nederlands](https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12).

Onderdelen van anderen houden hun eigen licentie:

| Onderdeel | Waarvoor | Licentie |
|---|---|---|
| [SheetJS](https://sheetjs.com) | Excel lezen en schrijven | Apache-2.0 |
| [Font Awesome Free](https://fontawesome.com) | iconen | CC BY 4.0 |
| `refraction.js` uit [liquid-glass-skill](https://github.com/xenitV1/liquid-glass-skill), © 2026 Xenit (Mehmet) | het buigeffect van het glas | MIT; de volledige tekst staat bij het script in `index.html` |
| [GEMMA-model](https://github.com/VNG-Realisatie/GEMMA-Archi-repository) van VNG Realisatie | referentiecomponenten en bedrijfsfuncties | EUPL |

Neem je de tool of een deel ervan over, laat die vermeldingen dan staan.

---

## Vragen en ideeën

Loop je ergens tegenaan of heb je een idee voor een verbetering? [Maak een issue aan](https://github.com/mmulder82/informatiemanagement-tool/issues).
