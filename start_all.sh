
#!/bin/bash
echo "Starting backend..."
(cd backend && python -m uvicorn main:app --host 0.0.0.0 --port 8000) &
sleep 1
echo "Starting frontend... (open http://localhost:3000)"
(cd frontend && npm install --silent && npm start)
