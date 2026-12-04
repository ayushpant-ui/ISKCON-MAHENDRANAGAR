<h1 align="center">ISKCON Mahendranagar 🛕</h1>

<p align="center">
  A digital temple portal and community management platform built with Next.js, NestJS, shadcn/ui, and PostgreSQL.
</p>

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-in%20development-orange" />
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white" />
  <img alt="NestJS" src="https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="shadcn/ui" src="https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" />
  <img alt="Prisma" src="https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white" />
</p>

---

<p align="center">
  <img src="./frontend/public/images/ISKCON-Mahendranagar-Demo.png" alt="ISKCON Mahendranagar portal preview" width="100%" />
</p>

---

## Overview

This application serves as the official digital hub for **ISKCON Mahendranagar** (Bhimdatta, Kanchanpur), connecting devotees, youth, and visitors with daily temple activities. Built around a scalable collapsible sidebar layout using shadcn/ui, the platform provides daily Shringar Darshan galleries, Aarti schedules, festival and youth program registrations, Prasadam/Annadaan seva bookings, and local digital donation workflows, backed by a secure NestJS and PostgreSQL API.

## Features and Status

✅ Done &nbsp;·&nbsp; 🚧 In progress &nbsp;·&nbsp; 📋 Planned

| Feature | Status |
| --- | :---: |
| Responsive app shell with collapsible shadcn/ui sidebar | 🚧 |
| Warm saffron & ivory devotional UI theme | 🚧 |
| Daily Darshan gallery & Aarti timings | 📋 |
| Festival & youth program (IYF) registrations | 📋 |
| Prasadam & Annadaan seva booking | 📋 |
| Seva donations with eSewa / Khalti / Fonepay QR | 📋 |
| Role-based authentication with JWT (Devotee / Admin) | 📋 |
| Admin dashboard for darshan uploads & event management | 📋 |

## Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Frontend** | Next.js (App Router) | Framework and routing |
| | React | UI components |
| | TypeScript | Type safety |
| | Tailwind CSS | Custom devotional theming and styling |
| | shadcn/ui | Collapsible sidebar, modals, and accessible primitives |
| **Backend** | NestJS (Node.js) | Modular REST API server |
| | TypeScript | Type safety |
| | Cloudinary / Multer | Deity darshan image uploads and optimization |
| **Database** | PostgreSQL | Relational data store |
| | Prisma ORM | Type-safe queries and schema migrations |
| **Authentication** | JSON Web Tokens (JWT) | Role-based access control (Admin / Devotee) |
| **Tools** | Git and GitHub | Version control |
| | Postman | API testing |
| | pgAdmin | Database management |

## Architecture

The application follows a decoupled client-server architecture.

```mermaid
flowchart LR
    Client["Next.js + shadcn/ui client"] -- "REST API (JSON / Multipart)" --> API

    subgraph Backend["NestJS backend"]
        API["REST Controllers & Guards"]
        Storage["Media & Payment Services"]
    end

    API --> DB[("PostgreSQL via Prisma")]
    Storage --> Cloud["Image Storage / Payment Verification"]
