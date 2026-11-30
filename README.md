
# ICHGRAM – Full-Stack Instagram Clone

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel)
![Render](https://img.shields.io/badge/Render-46E3B7?logo=render)

## Live Demo

**Webanwendung:**  
https://instagram-clone-ivory-ten.vercel.app

**Backend API:**  
https://instagram-clone-api-usxp.onrender.com

**API Health Check:**  
https://instagram-clone-api-usxp.onrender.com/health

> Hinweis: Das Backend wird auf einer kostenlosen Render-Instanz betrieben. Nach längerer Inaktivität kann der erste API-Aufruf 50 Sekunden oder länger dauern.

## Über das Projekt

ICHGRAM ist eine Full-Stack-Social-Media-Webanwendung im Stil von Instagram, die ich im Rahmen meiner Weiterbildung zum Webentwickler entwickelt und anschließend für den Cloud-Betrieb erweitert habe.

Das Projekt umfasst die Entwicklung einer React-Anwendung, einer REST API mit Node.js und Express sowie die Integration einer relationalen Datenbank.

Mein Ziel war es, eine vollständige Webanwendung mit Authentifizierung, Benutzerverwaltung, Datenbankanbindung, Bild-Uploads und sozialen Interaktionen zu entwickeln und online bereitzustellen.

## Funktionen

### Authentifizierung

- Registrierung und Anmeldung
- JWT-basierte Authentifizierung
- Passwort-Hashing mit bcrypt
- Geschützte Frontend-Routen
- Automatische Weiterleitung zur Login-Seite
- Abmeldung

### Beiträge

- Beiträge erstellen, bearbeiten und löschen
- Bilder über Cloudinary hochladen
- Bildvorschau vor dem Upload
- Emoji-Picker
- Likes und Kommentare
- Anzeige von Veröffentlichungszeiten

### Benutzer und Profile

- Benutzerprofile mit Beitragsübersicht
- Benutzer suchen
- Benutzern folgen
- Follower- und Following-Listen
- Profilinformationen bearbeiten
- Profilbild ändern
- Suchverlauf im Local Storage

### Benachrichtigungen

- Anzeige von Benachrichtigungen
- Unterteilung in neue und ältere Benachrichtigungen
- Ladezustände und Fehlerbehandlung

## Tech Stack

| Bereich | Technologien |
| --- | --- |
| Frontend | React 19, TypeScript, Vite |
| Routing | React Router |
| Styling | CSS |
| Backend | Node.js, Express 5, TypeScript |
| Datenbank | MySQL, TiDB Cloud |
| ORM | Sequelize |
| Migrationen | Sequelize CLI |
| Authentifizierung | JWT, bcryptjs |
| Bildspeicherung | Cloudinary |
| Versionsverwaltung | Git, GitHub |
| Codequalität | ESLint, TypeScript, npm Audit |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## Architektur

```mermaid
flowchart TD
    A[Benutzer / Browser] --> B[React Frontend - Vercel]
    B -->|HTTPS / REST API / JWT| C[Express Backend - Render]
    C -->|Sequelize ORM / TLS| D[(TiDB Cloud - MySQL)]
    B -->|Image Upload| E[Cloudinary]
    E -->|Image URL| B
```

Die Anwendung verwendet eine Client-Server-Architektur.

- Das Frontend ist für die Benutzeroberfläche und Benutzerinteraktionen verantwortlich.
- Das Backend stellt REST-Endpunkte bereit und verarbeitet die Geschäftslogik.
- Sequelize verbindet das Backend mit der relationalen Datenbank.
- Cloudinary übernimmt die Speicherung und Bereitstellung von Bildern.
- JWT wird für die Authentifizierung geschützter API-Anfragen verwendet.

## Projektstruktur

```text
instagram_clone/
├── backend/
│   ├── src/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── types/
│   │   ├── utils/
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── entitites/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── shared/
│   │   └── widgets/
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
│
└── README.md
```

## Technische Umsetzung

Im Rahmen der Weiterentwicklung wurden unter anderem folgende Konzepte umgesetzt:

- Wiederverwendbare React-Komponenten
- TypeScript-Typisierung
- REST API und zentraler API-Client
- Relationale Datenbankmodelle
- Datenbankmigrationen
- JWT-Authentifizierung
- Geschützte Routen
- Asynchrone API-Anfragen
- Fehlerbehandlung mit try/catch
- Loading States
- Debouncing bei der Benutzersuche
- Vermeidung veralteter Suchergebnisse
- Cleanup von Timern und temporären Bild-URLs
- Umgebungsvariablen für die Konfiguration
- Cloud Deployment mit GitHub-Integration

## Lokale Installation

### Voraussetzungen

- Node.js 24 LTS
- npm
- MySQL oder eine kompatible Datenbank
- Git
- Optional: eigener Cloudinary-Account

### 1. Repository klonen

```bash
git clone https://github.com/TarnavskyiNazar/instagram_clone.git
cd instagram_clone
```

### 2. Backend konfigurieren

```bash
cd backend
npm ci
```

Eine `.env`-Datei auf Basis von `.env.example` erstellen und die eigenen Zugangsdaten eintragen.

Beispiel für eine lokale Datenbank:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=final_base
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_DIALECT=mysql
DB_SSL=false
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

Einen zufälligen JWT Secret kann man mit Node.js generieren:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Datenbank erstellen und Migrationen ausführen:

```bash
npm run db:create
npm run db:migrate
npm run dev
```

Bei einer bereits vorhandenen Cloud-Datenbank ist `db:create` nicht erforderlich. Die Verbindung muss entsprechend dem Datenbankanbieter konfiguriert werden.

Das Backend ist standardmäßig erreichbar unter:

http://localhost:3000

### 3. Frontend konfigurieren

In einem zweiten Terminal:

```bash
cd frontend
npm ci
```

Eine `.env`-Datei erstellen:

```env
VITE_API_URL=http://localhost:3000
```

Frontend starten:

```bash
npm run dev
```

Die Anwendung ist erreichbar unter:

http://localhost:5173

### 4. Cloudinary konfigurieren

Die Bilder werden direkt vom Frontend über einen unsigned Upload Preset zu Cloudinary hochgeladen.

Für eine eigene Installation müssen der Cloud Name und der Upload Preset in folgender Datei angepasst werden:

```text
frontend/src/shared/api/uploadImage.ts
```

Der Upload Preset sollte hinsichtlich Dateitypen und Dateigröße eingeschränkt werden.

## REST API

Geschützte Endpunkte benötigen einen JWT im Authorization Header:

```http
Authorization: Bearer <token>
```

### Authentifizierung

| Methode | Endpunkt | Beschreibung |
| --- | --- | --- |
| POST | `/auth/register` | Benutzer registrieren |
| POST | `/auth/login` | Benutzer anmelden |
| GET | `/auth/me` | Aktuellen Benutzer abrufen |
| PATCH | `/auth/me` | Profil aktualisieren |

### Beiträge

| Methode | Endpunkt | Beschreibung |
| --- | --- | --- |
| GET | `/posts` | Beiträge abrufen |
| POST | `/posts` | Beitrag erstellen |
| GET | `/posts/:id` | Einzelnen Beitrag abrufen |
| PATCH | `/posts/:id` | Beitrag bearbeiten |
| DELETE | `/posts/:id` | Beitrag löschen |

### Likes und Kommentare

| Methode | Endpunkt | Beschreibung |
| --- | --- | --- |
| GET | `/posts/:id/likes` | Likes abrufen |
| POST | `/posts/:id/like` | Like umschalten |
| GET | `/posts/:id/comments` | Kommentare abrufen |
| POST | `/posts/:id/comments` | Kommentar erstellen |
| DELETE | `/comments/:id` | Kommentar löschen |

### Benutzer

| Methode | Endpunkt | Beschreibung |
| --- | --- | --- |
| GET | `/users/search` | Benutzer suchen |
| GET | `/users/:id` | Benutzerprofil abrufen |
| GET | `/users/:id/posts` | Benutzerbeiträge abrufen |
| POST | `/users/:id/follow` | Benutzer folgen |
| GET | `/users/:id/followers` | Follower abrufen |
| GET | `/users/:id/following` | Following abrufen |

### Benachrichtigungen und Status

| Methode | Endpunkt | Beschreibung |
| --- | --- | --- |
| GET | `/notifications` | Benachrichtigungen abrufen |
| GET | `/health` | API- und Datenbankstatus prüfen |

## Deployment

| Service | Aufgabe |
| --- | --- |
| Vercel | Frontend Hosting |
| Render | Backend Hosting |
| TiDB Cloud | MySQL-kompatible Cloud-Datenbank |
| Cloudinary | Bildspeicherung |
| GitHub | Versionsverwaltung und Deployment-Integration |

Frontend und Backend werden unabhängig voneinander bereitgestellt.

Die Verbindung zwischen Backend und Cloud-Datenbank erfolgt über TLS. Die Kommunikation zwischen Frontend und Backend erfolgt über HTTPS.

Die Konfiguration der Zugangsdaten erfolgt über Umgebungsvariablen.

## Codequalität

### Frontend

```bash
npm run lint
npm run build
npm audit
```

### Backend

```bash
npm run typecheck
npm run build
npm audit
```

Ergebnisse der letzten lokalen Überprüfung:

| Überprüfung | Ergebnis |
| --- | --- |
| Frontend ESLint | 0 Fehler, 0 Warnungen |
| Frontend Build | Erfolgreich |
| Frontend npm Audit | 0 bekannte Schwachstellen |
| Backend Typecheck | Erfolgreich |
| Backend Build | Erfolgreich |
| Backend Health Check | Erfolgreich |
| Backend npm Audit | 0 kritische und 0 hohe Schwachstellen |

Im Backend bestehen noch moderate Hinweise zu transitiven Abhängigkeiten. Diese werden bei zukünftigen kompatiblen Dependency-Updates berücksichtigt.

## Geplante Verbesserungen

- Automatisierte Unit- und Integrationstests
- Erweiterte serverseitige Eingabevalidierung
- Optimierung der JavaScript-Bundle-Größe
- Pagination für Beiträge
- Optimierung der API-Anfragen
- Verbesserte Verwaltung abgelaufener JWTs
- Rate Limiting
- Erweiterte Sicherheitsmaßnahmen für Bild-Uploads
- Datenbankbenutzer mit eingeschränkten Berechtigungen
- Weitere Optimierung der Benutzeroberfläche

## Lernziele

Durch dieses Projekt konnte ich meine Kenntnisse in folgenden Bereichen vertiefen:

- Full-Stack-Webentwicklung
- React und TypeScript
- Node.js und Express
- REST API Design
- SQL und relationale Datenbanken
- Authentifizierung und Autorisierung
- Debugging und Fehleranalyse
- Git und GitHub
- Cloud Deployment
- Wartung und Aktualisierung von Abhängigkeiten

## Projektstatus

Die Anwendung ist online verfügbar und dient als Portfolio- und Lernprojekt. Sie ist nicht für die Verarbeitung vertraulicher oder produktiver personenbezogener Daten vorgesehen.

## Autor

**Nazar Tarnavskyi**

Webentwickler | Frontend & Full-Stack Development

- GitHub: https://github.com/TarnavskyiNazar
- Live Demo: https://instagram-clone-ivory-ten.vercel.app
