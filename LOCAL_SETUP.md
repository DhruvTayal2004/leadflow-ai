# 💎 LeadFlow AI - Local Deployment Guide (macOS)

Welcome to the local deployment guide for **LeadFlow AI (Autonomous Sales OS)**.

Due to the standard security sandbox constraints on model environment terminals, network port-binding is restricted inside the background process runner (resulting in `EPERM` socket errors). To solve this and present the application directly to your Chrome browser, a unified **macOS AppleScript Orchestrator** has been generated directly in your workspace that runs on your local host terminal.

---

## 🚀 Step-by-Step Launch Instructions

Running the entire platform locally requires just a single command. Follow these quick steps:

### 1. Open your macOS Terminal
Press `Cmd + Space` to open Spotlight, type **Terminal**, and press **Enter**.

### 2. Navigate to the project directory
Copy and paste this command into your terminal:
```bash
cd /Users/dhruvtayal/Downloads/APPS/Anti-gravity/leadflow-ai
```

### 3. Run the orchestrator
Execute the launcher script:
```bash
./run-local.sh
```

---

## 🛠️ What the Orchestrator Does

When you execute `./run-local.sh`, the orchestrator performs the following operations automatically:

```mermaid
graph TD
    A[Start ./run-local.sh] --> B[Verify Node.js & Python 3]
    B --> C[frontend: Sync SQLite Database via Prisma db push]
    C --> D[frontend: Compile Prisma Client Client Libraries]
    D --> E[ai-services: Create & configure virtualenv venv]
    E --> F[ai-services: Install requirements.txt dependencies]
    F --> G[AppleScript: Open Next.js Terminal Dev Server on Port 3000]
    F --> H[AppleScript: Open FastAPI Terminal Service on Port 8080]
    G --> I[Automated Chrome: Launches Chrome to http://localhost:3000 after 5s]
```

1. **System Health Check**: Verifies that Node.js and Python 3 are present on your Mac.
2. **Database Auto-Sync**: Runs `prisma db push` and `prisma generate` to configure your local SQLite database (`dev.db`).
3. **AI Virtualenv Setup**: Builds a Python virtual environment (`venv`) inside `ai-services` and installs the prospecting engine's packages.
4. **Clean macOS AppleScript Windows**: Launches two fresh Terminal windows:
   * **Window 1**: Runs `npm run dev` (Next.js development server on `http://localhost:3000`).
   * **Window 2**: Runs `uvicorn main:app --port 8080` (FastAPI backend service).
5. **✨ Automated Chrome Open**: Spawns a background timer in Window 1 that automatically opens **Google Chrome** to the Sales OS dashboard (`http://localhost:3000`) exactly 5 seconds after the server begins booting up!

---

## 🔗 Platform Endpoints

Once launched, you can immediately access the following local addresses in your web browser:

* **Sales OS Dashboard**: [http://localhost:3000](http://localhost:3000)
* **AI Prospecting Docs (FastAPI Swagger)**: [http://localhost:8080/docs](http://localhost:8080/docs)
* **FastAPI Direct API Endpoint**: [http://localhost:8080/search](http://localhost:8080/search)

---

> [!TIP]
> **Aesthetic Polish & Glassmorphism**:
> The LeadFlow AI platform has been meticulously polished with premium glassmorphic cards, ambient light glowing backgrounds, custom charts, and smooth responsive hover animations for a world-class user experience. Enjoy running it!
