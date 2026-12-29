# Trymopol

Et nytt, selvstendig eiendomsspill. Første versjon er et kvadratisk, mørklilla spillebrett med hvit tekst, 10 felt per side (hjørnene inngår i tellingen, altså 36 unike felt), START nederst til høyre og to klikkbare terninger. Ingen andre felt er fylt ut.

Laget med React, TypeScript, Vite og Tailwind CSS v4. Firebase er klargjort som en valgfri integrasjon; brettet fungerer uten Firebase.

## 1. GitHub Desktop og Visual Studio Code

Du trenger [Node.js 22 LTS](https://nodejs.org/), [GitHub Desktop](https://desktop.github.com/) og [VS Code](https://code.visualstudio.com/).

1. Pakk ut ZIP-filen, og behold mappen `Trymopol`.
2. Åpne GitHub Desktop og velg **File > Add local repository**. Velg mappen `Trymopol`.
3. GitHub Desktop vil opplyse at mappen ikke er et Git-repository; velg å opprette et repository der. Kontroller at repository-mappen er den eksisterende Trymopol-mappen, ikke en ny undermappe. Alternativt kan du åpne terminalen i mappen og kjøre `git init` før du legger den til i GitHub Desktop.
4. Første commit og **Publish repository** publiserer prosjektet på GitHub. Velg privat repository om ønskelig.
5. Velg **Repository > Open in Visual Studio Code**.

## 2. Kjør prosjektet lokalt

Åpne terminalen i VS Code (Terminal > New Terminal), i mappen som inneholder package.json:

```bash
npm install
npm run dev
```

Åpne adressen Vite skriver i terminalen, vanligvis `http://localhost:5173`.

```bash
npm run build
npm run preview
```

Første kommando bygger produksjonsversjonen; andre forhåndsviser den lokalt. package-lock.json er inkludert og skal beholdes i Git, men ikke node_modules.

## 3. Netlify

1. Logg inn på [Netlify](https://app.netlify.com/) og importer et nytt prosjekt fra GitHub.
2. Velg Trymopol-repositoriet og hovedbranchen (vanligvis main).
3. Bruk build command `npm run build` og publish directory `dist`. Dette er også angitt i netlify.toml.
4. Deploy prosjektet. Senere pushes til hovedbranchen utløser nye deploys automatisk.

## 4. Firebase (valgfritt foreløpig)

1. Åpne [Firebase Console](https://console.firebase.google.com/) og opprett et prosjekt for Trymopol.
2. Registrer en webapp (</>) og hent Firebase-konfigurasjonen.
3. Kopier `.env.example` til `.env.local` i prosjektroten og fyll inn verdiene fra konfigurasjonen. Start Vite på nytt.
4. Når du skal lagre spilltilstand, aktiver Cloud Firestore i konsollen. Planlegg Firebase Authentication og tilgangsregler før du åpner databasen for brukere. Ikke bruk åpne lese-/skriveregler i produksjon.
5. Legg de samme `VITE_FIREBASE_...`-variablene inn i Netlifys miljøvariabler for produksjonsbygg når integrasjonen tas i bruk. Disse variablene går til nettleseren, så bruk kun den offentlige Firebase-webkonfigurasjonen, aldri hemmelige servernøkler.

`src/lib/firebase.ts` eksporterer `firebaseApp` og `db`. De er null hvis nødvendig konfigurasjon mangler. Ingen data skrives eller leses fra Firebase i første versjon.

## Prosjektstruktur

```text
Trymopol/
├── src/
│   ├── components/
│   │   ├── Board.tsx       # Brett og felter
│   │   └── Dice.tsx        # To terninger
│   ├── lib/
│   │   ├── board.ts        # Feltdata, posisjoner og rekkefølge
│   │   └── firebase.ts     # Valgfritt Firebase-oppsett
│   ├── App.tsx
│   ├── index.css          # Tailwind og brettets layout
│   └── main.tsx
├── .env.example
├── netlify.toml
├── package.json
└── vite.config.ts
```

Neste naturlige steg er å gi feltene innhold, definere spillerne og plassere spillebrikker på brettet.
