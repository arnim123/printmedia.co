# PrintCraft Studio — Web-to-Print Designer

PrintCraft Studio is a professional, production-ready web-to-print application that allows users to design and order customizable print products (business cards, flyers, banners, apparel, etc.) right from their browser.

## Architecture

The project uses a monorepo-style structure:
- **Client**: React + TypeScript, Vite, TailwindCSS v4, Framer Motion, Zustand, React-Konva
- **Server**: Node.js + Express, TypeScript, MongoDB, Mongoose, JWT, pdf-lib
- **Shared**: Shared types and interfaces between client and server

## Tech Stack & Highlights

### Frontend
- **Canvas Engine**: Powered by `react-konva` for high-performance 2D rendering.
- **State Management**: `zustand` with `immer` middleware for immutable, easy-to-use stores (`editorStore`, `historyStore`, `uiStore`).
- **Undo/Redo**: Snapshot-based history manager.
- **Styling**: Modern, premium UI utilizing **TailwindCSS v4**, glassmorphism, custom CSS properties, and rich micro-animations with **Framer Motion**.
- **Object Types**: Supports Text, Images (with filters), Vector Shapes, QR Codes, and Barcodes.
- **Offline First**: The editor auto-saves to `localStorage` every 30 seconds and recovers the session on reload.

### Backend
- **Express API**: RESTful architecture with structured routing and robust error handling.
- **Database**: MongoDB models for Users, Projects, Templates, Assets, Products, and Orders.
- **Exporting**: High-res PDF generation using `pdf-lib`, supporting bleed and safe margin configurations.
- **Authentication**: JWT-based auth with role-based access control (Admin, User).
- **Storage**: Configured for local Multer uploads, ready for S3/MinIO integration.

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or via Docker)
- Docker & Docker Compose (optional, but recommended)

### 1. Start Infrastructure (Docker)
The easiest way to get the backend services running is via Docker Compose, which spins up MongoDB, Redis, and MinIO.

```bash
docker-compose up -d
```

### 2. Setup Environment Variables
Copy the `.env.example` file in the server directory to `.env` and adjust the variables if needed.

### 3. Start the Backend
Navigate to the `server` directory, install dependencies, and start the dev server.

```bash
cd server
npm install
npm run dev
```
*API will run on http://localhost:5000*

### 4. Start the Frontend
Navigate to the `client` directory, install dependencies, and start Vite.

```bash
cd client
npm install
npm run dev
```
*Frontend will run on http://localhost:3000*

## Directory Structure
```
printcraft-studio/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── features/       # Feature-based architecture
│   │   │   ├── editor/     # Main Canvas Editor Module
│   │   │   ├── dashboard/  # Project Dashboard
│   │   │   └── auth/       # Authentication (stubbed)
│   │   ├── components/     # Reusable UI components
│   │   └── store/          # Zustand state stores
│   └── index.html
├── server/                 # Node.js Backend
│   ├── src/
│   │   ├── config/         # DB & Environment configs
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Auth, Upload, Error handling
│   │   ├── models/         # Mongoose Schemas
│   │   └── routes/         # Express API Routes
│   └── package.json
├── shared/                 # Shared Code
│   └── types/              # TypeScript Interfaces
└── docker-compose.yml
```
