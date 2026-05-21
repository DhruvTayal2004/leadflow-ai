#!/bin/bash

# --- Color Scheme & Typography ---
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
PURPLE='\033[0;35m'
NC='\033[0m' # No Color
BOLD='\033[1m'

clear
echo -e "${CYAN}${BOLD}================================================================${NC}"
echo -e "${CYAN}${BOLD}                 LEADFLOW AI - LOCAL SYSTEM LAUNCHER             ${NC}"
echo -e "${CYAN}${BOLD}================================================================${NC}"
echo ""

# 1. Environment Verification
echo -e "${BOLD}🔍 Stage 1: Verifying Local Environment...${NC}"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "❌ ${RED}Node.js is not installed.${NC} Please install Node.js 18+ to run the frontend."
    exit 1
else
    NODE_VERSION=$(node -v)
    echo -e "✅ Node.js Detected: ${GREEN}${NODE_VERSION}${NC}"
fi

# Check Python 3
if ! command -v python3 &> /dev/null; then
    echo -e "❌ ${RED}Python 3 is not installed.${NC} Please install Python 3.10+ to run AI services."
    exit 1
else
    PYTHON_VERSION=$(python3 --version)
    echo -e "✅ Python Detected:  ${GREEN}${PYTHON_VERSION}${NC}"
fi

echo ""

# 2. Database & Client Setup
echo -e "${BOLD}📦 Stage 2: Syncing Database & Client Libraries...${NC}"
cd frontend
echo -e "⚙️ Running Prisma DB push and Client Generation..."
npx prisma db push
npx prisma generate
cd ..
echo -e "✅ Prisma Client generated successfully."
echo ""

# 3. Python Virtual Environment Check
echo -e "${BOLD}🤖 Stage 3: Setting Up AI Services Virtual Environment...${NC}"
cd ai-services
if [ ! -d "venv" ]; then
    echo -e "⚙️ Creating python virtual environment 'venv'..."
    python3 -m venv venv
fi
echo -e "⚙️ Activating virtual environment & installing requirements..."
source venv/bin/activate
pip install -r requirements.txt
deactivate
cd ..
echo -e "✅ AI Services ready to launch."
echo ""

# 4. macOS AppleScript Terminal Launcher with Chrome Integration
echo -e "${BOLD}🚀 Stage 4: Launching Servers & Opening Google Chrome...${NC}"
echo -e "💡 Starting ${CYAN}Next.js Frontend${NC} and ${CYAN}FastAPI AI Microservice${NC} concurrently..."

# Launch Frontend and auto-open Chrome after 5 seconds
osascript -e "tell application \"Terminal\" to do script \"cd \\\"$PWD/frontend\\\" && echo -e '\\033[1;36mStarting LeadFlow Next.js Frontend...\\033[0m' && (sleep 5 && open -a 'Google Chrome' http://localhost:3000 || open http://localhost:3000 &) && npm run dev\""

# Launch Backend
osascript -e "tell application \"Terminal\" to do script \"cd \\\"$PWD/ai-services\\\" && source venv/bin/activate && echo -e '\\033[1;35mStarting LeadFlow FastAPI Service on Port 8080...\\033[0m' && uvicorn main:app --reload --port 8080\""

echo ""
echo -e "${GREEN}${BOLD}🎉 Launcher triggered successfully!${NC}"
echo -e "🖥️  Check the newly opened terminal windows to see your services running."
echo -e "🌐 Chrome will open automatically to the dashboard in 5 seconds!"
echo -e "🔗 Frontend UI:    ${BOLD}${CYAN}http://localhost:3000${NC}"
echo -e "🔗 FastAPI Docs:  ${BOLD}${CYAN}http://localhost:8080/docs${NC}"
echo -e "${CYAN}${BOLD}================================================================${NC}"
