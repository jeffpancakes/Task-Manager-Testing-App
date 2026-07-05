# Task Manager Testing App

Webová aplikace vytvořená jako praktická část bakalářské práce zaměřené na manuální a automatizované testování webových aplikací.

Aplikace slouží jako testovací prostředí obsahující autentizaci uživatelů, správu úkolů, validaci vstupů, simulaci chyb backendu a další funkcionality vhodné pro tvorbu manuálních i automatizovaných testovacích scénářů.

---

# Instalace závislostí

Před prvním spuštěním aplikace je nutné nainstalovat všechny potřebné závislosti.

## Backend

```bash
cd backend
npm install
```

## Frontend

```bash
cd frontend
npm install
```

---

# Spuštění aplikace

Pro správné fungování aplikace musí být spuštěn backend i frontend.

## Backend

```bash
cd backend
node server.js
```

Backend poběží na adrese:

```txt
http://localhost:3000
```

## Frontend

Ve druhém terminálu:

```bash
cd frontend
npm run dev
```

Frontend poběží na adrese:

```txt
http://localhost:5173
```

Po spuštění otevřete:

```txt
http://localhost:5173
```

---

# Použité technologie

## Frontend

- React
- React Router
- Vite
- React Toastify
- JavaScript (ES6)
- CSS

## Backend

- Node.js
- Express
- bcryptjs
- REST API
- JSON soubor jako jednoduché datové úložiště

## Automatizované testování

- Playwright
- Cypress
- Selenium

---

# Struktura projektu

```txt
task-manager-app/

├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── cypress/
│   │   ├── e2e/
│   │   └── support/
│   │
│   ├── selenium/
│   │   ├── utils/
│   │   ├── login.test.js
│   │   ├── tasks.test.js
│   │   └── profile.test.js
│   │
│   ├── playwright/
│   │   └── auth/
│   │   └── profile/
│   │   └── tasks/
│   │   └── utils/
│   │
│   └── package.json
│
├── backend/
│   ├── data/
│   │   └── db.json
│   │
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── server.js
│
└── README.md
```

---

# Implementované funkce

## Autentizace

- registrace uživatele
- přihlášení uživatele
- odhlášení uživatele
- hashování hesel pomocí bcrypt
- ochrana neveřejných stránek

## Správa úkolů

- vytvoření nového úkolu
- úprava úkolu
- odstranění úkolu
- označení úkolu jako dokončeného nebo nedokončeného
- nastavení kategorie
- nastavení priority
- nastavení termínu dokončení

## Filtrování a řazení

- vyhledávání podle názvu
- filtrování dokončených úkolů
- filtrování nedokončených úkolů
- zobrazení všech úkolů
- řazení podle data vytvoření
- řazení podle termínu dokončení
- řazení podle priority
- řazení podle názvu

## Uživatelský profil

- zobrazení údajů uživatele
- změna jména uživatele
- statistiky úkolů
- datum registrace

## Vizuální označení úkolů

- barevné zvýraznění dokončených a nedokončených úkolů
- badge stavu úkolu
- barevné označení priorit
- badge kategorií
- zvýraznění úkolů po termínu dokončení

## Validace

- povinná pole
- validace e-mailu
- potvrzení hesla při registraci
- minimální délka hesla
- minimální délka názvu úkolu
- maximální délka názvu úkolu
- maximální délka popisu úkolu
- minimální a maximální délka jména
- validace termínu dokončení

## Testovací funkcionality

- simulace API zpoždění
- simulace náhodných chyb backendu
- toast notifikace
- loading indikátory
- error handling
- chráněné routy

---

# Automatizované testování

Projekt obsahuje implementaci end-to-end testů ve třech různých frameworkách.

## Playwright

Implementované scénáře:

- úspěšné přihlášení
- neúspěšné přihlášení
- registrace
- vytvoření úkolu
- validace krátkého názvu
- úprava úkolu
- označení úkolu jako dokončeného
- odstranění úkolu

## Cypress

Implementované scénáře:

- registrace uživatele
- přihlášení
- vytvoření úkolu
- validace formulářů
- úprava úkolu
- označení úkolu jako dokončeného
- odstranění úkolu
- úprava profilu

## Selenium

Implementované scénáře:

- přihlášení
- vytvoření úkolu
- úprava úkolu
- odstranění úkolu
- úprava uživatelského profilu

---

# Vhodné manuální testovací scénáře

- Registrace s prázdnými poli
- Registrace s neplatným e-mailem
- Registrace s již existujícím e-mailem
- Přihlášení s neplatným heslem
- Přihlášení s neexistujícím účtem
- Vytvoření úkolu s neplatnými daty
- Úprava existujícího úkolu
- Odstranění úkolu
- Vyhledávání úkolů
- Filtrování úkolů
- Řazení úkolů
- Změna údajů profilu
- Přístup na chráněné stránky bez přihlášení
- Ověření hashování hesel
- Simulace chyb backendu
- Ověření toast notifikací
- Ověření loading stavů

---

# Spuštění automatizovaných testů

## Playwright

```bash
npx playwright test
```

## Cypress

Otevření grafického rozhraní:

```bash
npx cypress open
```

Spuštění všech testů:

```bash
npx cypress run
```

## Selenium

```bash
npm run selenium
```

---

# Datové úložiště

Aplikace využívá JSON soubor jako jednoduché datové úložiště. Toto řešení bylo zvoleno z důvodu jednoduché implementace a vhodnosti pro demonstrační účely.

Projekt není určen pro produkční nasazení, ale jako prostředí pro testování webových aplikací.

---

# Účel projektu

Hlavním cílem projektu je vytvořit webovou aplikaci vhodnou pro ukázku manuálního i automatizovaného testování.

Projekt slouží jako praktická část bakalářské práce zaměřené na porovnání různých přístupů k testování webových aplikací pomocí nástrojů Playwright, Cypress a Selenium.