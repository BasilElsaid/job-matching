# Platform Aziende – Job Matching SPA

## Overview

Web application sviluppata come caso di studio per l’analisi dell’architettura **Single Page Application (SPA)**.

La piattaforma consente alle aziende di pubblicare annunci di lavoro e agli studenti di consultarli in base ai permessi di accesso.

---

## Obiettivi del progetto

- Sviluppo di una SPA completa
- Comunicazione frontend/backend tramite API REST
- Autenticazione con JWT
- Autorizzazione basata su ruoli (RBAC)
- Gestione CRUD di utenti e annunci
- Persistenza dati su MongoDB

---

## Architettura

Sistema basato su architettura **client-server separata**.

### Frontend
- Angular 19
- Routing client-side
- Reactive Forms
- HTTP Client
- Route Guards per protezione accessi
- Tailwind CSS

### Backend
- NestJS
- REST API
- JWT Authentication
- Role-based Access Control (ADMIN, COMPANY, GUEST)
- Validazione DTO
- MongoDB con Mongoose

### Database
- MongoDB
- Collezioni principali:
  - Users
  - Jobs

---

## Ruoli del sistema

### Admin
- Gestione utenti e aziende
- Approvazione o rifiuto annunci
- Eliminazione annunci e aziende

### Azienda (Company)
- Gestione profilo aziendale
- Creazione e gestione annunci
- Visualizzazione stato annunci (PENDING / APPROVED)

### Utente (Guest/Student)
- Visualizzazione annunci approvati

---

## Avvio in locale (Docker)

### Requisiti
- Docker Desktop

### Avvio progetto

L'applicazione può essere avviata con Docker Compose, includendo frontend Angular, NestJS e MongoDB.

```bash
cp .env.example .env
docker compose up --build
```

Il comando `cp .env.example .env` crea il file `.env` locale con le variabili necessarie a Docker.  

### Credenziali Admin (Demo)
- **Email:** `admin@admin.it`
- **Password:** `admin`

Credenziali create automaticamente all'avvio e lasciate pubbliche **volutamente solo per uso demo/portfolio in locale**, per permettere di testare subito il ruolo `ADMIN` senza passaggi extra.

---

## Preview
Una breve panoramica delle schermate principali dell'applicazione.

### Home page
<img width="1101" height="640" alt="home" src="https://github.com/user-attachments/assets/24d83c52-154e-4b58-b571-927c5cc1cdd8" />

### Dashboard Page
<img width="1096" height="643" alt="azienda-dashboard" src="https://github.com/user-attachments/assets/e8ff228d-4573-4660-a04a-49825f2f3c90" />

### Annunci
<img width="1105" height="644" alt="annunci" src="https://github.com/user-attachments/assets/958eb777-ac2a-4ccc-b2ac-ba3bab2b6dc3" />

### Dettagli Annuncio
<img width="1097" height="645" alt="dettagli-annuncio" src="https://github.com/user-attachments/assets/910d189b-7de8-4fc8-8f00-aa9237240918" />
