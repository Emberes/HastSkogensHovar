# Handover – Hästskogens Hovar

Senast uppdaterad: 2026-11-30. Nästa steg: **backend och inloggningssida**.

## Projektet i korthet

- Webbplats för **Hästskogens Hovar**, ett litet hovvårdsföretag som drivs av Nelly (studerar till Hovformsspecialist på SANHCP). Elin bygger sajten.
- **Stack:** React 19 + TypeScript + Vite 7, `react-router-dom` 7. Ingen backend ännu.
- **Hosting:** Vercel. Bygget skapar en HTML-fil per väg i `src/routes.ts` (`build/seoPlugin.ts`); `vercel.json` skriver bara om `/admin/...`. Övriga okända adresser får `404.html`.
- **SEO:** titel och metabeskrivning per sida i `src/routes.ts`, webbadressen i `SITE_URL` i `src/seo.ts` (**byt när Nellys domän är på plats**). `robots.txt` och `sitemap.xml` skapas vid bygget. Telefon, e-post och område saknas i företagsdatan (`businessData`) tills de är bestämda.
- **Repo:** `https://github.com/Emberes/HastSkogensHovar`, branch `main`. Pushar fungerar från Claude-sessionen (inloggningen är sparad).
- **Sidor** (`src/pages/`): `HomePage` (`/`), `AboutPage` (`/about`), `PricePage` (`/priser`), `VisitTempPage` (`/visit`, "Inför besöket"), `NewsPage` (`/nyheter`). Layout i `src/components/layout/` (`Navbar`, `Footer`).
- **CSS:** en fil per sida i `src/styles/`, globala regler och färgvariabler i `src/index.css`.

## Miljö på datorn

- Git 2.56 och Node 26 / npm 11 är installerade. I PowerShell-verktyget behöver PATH läsas om i varje kommando:
  `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`
- Git-identitet är satt **lokalt i repot** (samma som tidigare commits).
- npm hoppade över `esbuild`s postinstall-skript. Bygget fungerar ändå; vid problem: `npm install-scripts approve esbuild`.
- `.claude/launch.json` har en `dev`-konfiguration (Vite på port 5173) för förhandsvisning.
- Python 3.11 finns (`py -3`). Skillen **ui-ux-pro-max** är installerad i `~/.claude/skills/ui-ux-pro-max` (granskad: lokal sökning, inga nätverksanrop).
- Kontroller före commit: `npx tsc -b` och `npx eslint .` (båda passerar i dag), `npx vite build`.

## Arbetssätt som fungerat

- Elin skriver på svenska; svara på svenska.
- Commit och push görs först när Elin säger till ("committa och pusha"). Kör tsc + eslint först.
- Commit-meddelanden på engelska, en commit per logisk ändring, avslutas med `Co-Authored-By`-raden.
- Visuella ändringar kontrolleras i förhandsvisningen på mobil (375 px), surfplatta (768 px) och dator.

## Gjort hittills (i commit-ordning)

1. Tillgänglighetsfixar: `aria-label` på menyknappen, bokningspopupen stängs med Escape och flyttar fokus, `lang="sv"`, död kod borttagen.
2. Prissidan responsiv (1/2/4 kolumner vid 0/600/1200 px). Kortknapparna heter "Boka" med `aria-label` per tjänst.
3. Inför besöket: rätt klassnamn så sektionsavstånden fungerar, nytt första steg "Förberedelser".
4. Om mig: "Vem är Nelly?" i full bredd på surfplatta; "Utbildning & erfarenhet" beskriver SANHCP-utbildningen och länkar till sanhcp.se.
5. Startsidan: de fyra små introrutorna sammanslagna till ett textblock.
6. Footer: samma textstorlek, copyright till vänster och "Godkänd för F-skatt" till höger längst ner, tunn hover-understrykning.
7. Meny: aktiv länk har mörk fet text i stället för vit.
8. **Färgtema** i `src/index.css`:
   - `--green-dark: #234127` – all text, rubriker, länkar
   - `--green-light: #a2e696` / `--green-light-hover: #8bd97d` – alla knappar och aktiv menylänk
   - `--green-forest-soft: #c3d3b4` / `--green-forest-border: #a9bf98` – rutorna Betalning och Boka tid
   - Bakgrunder: `#f4f7f2` (sida), `#e8f3e6` (meny/footer), vita kort med kant `#dfe9dc`
9. Prissidan: riktiga texter för Verkning, Helskoning, Halvskoning och Konsultation; "Boka tid nu" till höger; mer luft i listorna.

## Öppna punkter (innehåll – kräver beslut från Nelly)

- **Skoning:** enligt Jordbruksverket krävs godkänd hovslagare för att sko hästar. Kontrollera om hel-/halvskoning får erbjudas under utbildningen, annars ta bort eller skriv om de korten.
- **Priser:** Halvskoning (1500 kr) är dyrare än Helskoning (1 200 kr); Konsultation står som "200000 kr". "Material ingår" är antaget.
- **Kontaktuppgifter är platshållare och inkonsekventa:** Swish `070-111 111 111`, sms-länk `+46701111111`, footer `tel:0701111111` / visar `070-11111111`, e-post `info@skogenshovar.se`.
- **Mejlmallen** i `PricePage.tsx` innehåller `{...}`-platshållare som kunden ser.
- **Om mig:** "Vem är Nelly?" börjar med en konstig mening ("Nelly var namnet (Hästskogens hovar)…"); utbildningstexten ska fyllas på.
- **Villkor som saknas:** framkörning/resekostnad och område, moms (inkl./exkl.), avbokningsregel, F-skatt/försäkring.
- **Lokala bilder:** de 9 bilderna i repot är lokala versioner (ca 5,7 kB större än originalen). Committade på Elins begäran.

## Research (sammanfattning)

**Hovvårdssajter (21 sajter, svenska + internationella):**
- Nästan alla har Hem, Om mig, Priser, Kontakt. Ribban är låg (Wix/WordPress, mycket text, svag mobil).
- Barfota-/hovformsutövare skiljer sig genom personlig ton, kunskapsinnehåll (blogg/FAQ), före/efter-bilder och tydlig utbildning (SANHCP som kvalitetsstämpel).
- Typiska priser: verkning 450–750 kr, helskoning 1 300–2 100 kr, halvskoning 900–1 500 kr. Framkörning oftast en zon som ingår plus 40–80 kr/mil.

**Bokning (15 svenska sajter):**
- **Ingen** har ett bokningssystem med kalender. Bokning sker via mejl (11), telefon (10), formulär (6), sms (5). Flera säger "sms:a, jag svarar inte i telefon när jag jobbar".
- Avbokning 24 h (4 sajter, ibland 50 % avgift), Swish på plats vanligast, tappsko/akut med eget pris, förberedelselistor, nästa tid bokas helst vid besöket.

**Rekommenderad backlog för sajten:**
1. Bokningsrutan som kort formulär som bygger ett färdigt sms/mejl (tjänst, namn, telefon, stall/ort, antal hästar, ny/befintlig kund, skodd/barfota, problem, önskade dagar).
2. Villkorsrad vid bokningsknappen (avbokning, betalning, framkörning, svarstid, "sms är bäst").
3. Akut/tappsko som eget val som öppnar sms direkt.
4. Status för nya kunder ("Tar emot nya kunder i [område]") som är lätt att ändra.
5. Före/efter-galleri med fallbeskrivningar, kunskap/FAQ, områdeslista.

## Nästa steg: backend och inloggning

**Läge 2026-11-27:**
- Bara Nelly loggar in (admin). Supabase testades och togs bort: databasen ska kunna bytas.
- **Databasen är pausad.** Förslag när den tas upp igen: Netlify (gratis även kommersiellt, Postgres, deploy från GitHub) och domänen i Nellys namn på ett eget konto. Vercel Hobby är bara för icke-kommersiellt bruk. Loopia har bara MySQL och släpper bara in vitlistade IP-adresser.
- **Byggt (ej committat):**
  - Tillfällig inloggning utan backend i `src/lib/auth.ts`: SHA-256-hash i `VITE_ADMIN_PASSWORD_HASH`, se `.env.example`. Ingen riktig säkerhet.
  - `/login` (dold, noindex) leder till `/admin`, som listar alla sidor.
  - Sidorna definieras i `src/routes.ts`.
  - Priserna ligger som data i `src/data/prices.ts`.
- **Kvar:** byt `auth.ts` mot riktig inloggning när backenden finns.

**Redigering och nyheter (2026-11-30, ej committat):**
- Plan: Nelly köper domän, Elin sätter upp backend i Supabase (gratis) senare.
- Beslut 2026-11-30: Nelly ska bara kunna ändra **priserna** och skriva inlägg på **Nyheter och uppdateringar**. Redigering av allt annat är borttaget; de sidorna har fasta texter i koden igen.
- `/admin/priser`: penna på varje priskort, ändrar bara priset (`PriceEditor`). Grundpriserna ligger i `src/data/prices.ts`.
- `/nyheter` (i menyn som "Nyheter") och `/admin/nyheter`: skapa, redigera och ta bort inlägg med rubrik, text och valfri bild (`NewsPage`, `PostEditor`). Bilder krymps till max 1600 px JPEG.
- Inlägg kan arkiveras (dolda för kunder, `archived` i `Post`) och visas igen från listan "Arkiverade inlägg" på `/admin/nyheter`.
- Texten formateras med knappar (`FormattedTextField`, även Ctrl+B/I/U) och sparas som markup som `RichText` renderar: `**fet**`, `*kursiv*`, `__understruken__`, `[länk](https://...)`. Webbadresser i texten blir länkar automatiskt.
- Alla sidor finns även som `/admin/home`, `/admin/about` och `/admin/visit` (`adminPath` i `src/routes.ts`), men utan redigering. När Nelly är i admin leder menyn till adminversionerna.
- `/admin` listar sidorna med etiketten Live, Ej publicerat eller Dold.
- **Sparas bara i Nellys webbläsare** (`src/content/drafts.ts`, localStorage `hh-drafts`) och syns bara under `/admin`. Kunderna ser inga inlägg förrän backenden finns. Byt funktionerna i `drafts.ts` mot Supabase; sidorna behöver inte ändras.

Ursprungliga frågor:

1. **Vem loggar in och varför?**
   - Bara Nelly (admin) för att ändra priser, texter, status "tar nya kunder", galleri? → enklast, ingen kundinloggning.
   - Kunder också (se/boka tider, sina hästar, historik)? → kräver mer: konton, GDPR, lösenordsåterställning.
2. **Vad ska backenden göra?** Exempel: spara bokningsförfrågningar från formuläret, skicka mejl/sms-notis till Nelly, lagra innehåll som i dag är hårdkodat (priser, villkor, kontaktuppgifter).
3. **Teknikval** (passar Vercel):
   - Hostad auth + databas, t.ex. Supabase (Postgres + inbyggd inloggning), anropad direkt från React.
   - Eller Vercel Functions (`/api`) + en hostad databas (t.ex. Neon/Postgres) + ett auth-bibliotek.
   - Bygg inte egen lösenordshantering.
4. **Säkerhet och GDPR:** personuppgifter från kunder (namn, telefon, stalladress) kräver integritetstext och att uppgifter inte sparas längre än nödvändigt. Hemligheter (API-nycklar) i Vercels miljövariabler, aldrig i repot.
5. **Routing:** ny sida t.ex. `/login` och skyddad `/admin`; nya vägar läggs till i `src/routes.ts`.

Förslag på första steg: bestäm punkt 1, välj Supabase eller Vercel Functions, bygg `/login` + en skyddad `/admin` där Nelly kan ändra en sak (t.ex. priserna), och flytta priserna från `PricePage.tsx` till databasen.
