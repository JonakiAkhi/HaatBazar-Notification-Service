@echo off
echo Starting Notification Service...
start cmd /k "cd Haat-Bazar-Backend\notification-service && set DB_PASSWORD=JonakiAkhi#2004 && mvn spring-boot:run"

echo Starting Frontend...
start cmd /k "cd Haat-Bazar-Frontend && npm run dev"

echo Done! Open http://localhost:5173