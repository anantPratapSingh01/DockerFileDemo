# React + Backend App (Docker Compose)

Ye README file **React (Vite) frontend** aur **Node.js backend** ko Docker Compose ke through run karne ke liye hai.

---

## Prerequisites

System me ye installed hona chahiye:

* **Docker**
* **Docker Compose**

---

## Project Structure

```
project-root/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── .env
│   ├── package.json
│   └── src/
└── vite-project/
    ├── Dockerfile
    ├── .env.docker
    ├── package.json
    └── src/
```

---

## docker-compose.yml (Current Setup)

```yaml
version: "3.8"
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    volumes:
      - ./backend:/demo
    env_file:
      - ./backend/.env
    restart: unless-stopped

  frontend:
    build: ./vite-project
    ports:
      - "3000:5173"
    volumes:
      - ./vite-project:/frontend
      - /frontend/node_modules
    env_file:
      - ./vite-project/.env.docker
    depends_on:
      - backend
    command: npm run dev -- --host
    restart: unless-stopped
```

---

## Backend Service (Port 5000)

* Backend container `5000` port expose karta hai
* Environment variables `backend/.env` se load hote hain
* Volume mount ki wajah se **live code changes reflect** hote hain

Example `.env`:

```
PORT=5000
MONGO_URL=mongodb://localhost:27017/demo
```

---

## Frontend Service (Vite + React)

* Browser me app open hoga: **[http://localhost:3000](http://localhost:3000)**
* Container ke andar Vite `5173` port par run hota hai
* `--host` flag zaroori hai taaki Docker ke bahar access mile

Example `.env.docker`:

```
VITE_API_URL=http://localhost:5000
```

---

## Containers Build & Run Karna

Project root me jaakar:

```bash
docker-compose up --build
```

Background me run karne ke liye:

```bash
docker-compose up -d
```

---

## Containers Stop / Remove

```bash
docker-compose down
```

Volumes ke sath clean karna ho:

```bash
docker-compose down -v
```

---

## Common Issues & Fixes

### 1. Frontend load nahi ho raha

* Ensure `command: npm run dev -- --host` present ho
* Port mapping `3000:5173` sahi ho

### 2. Backend API hit nahi ho rahi

* `VITE_API_URL` sahi backend port (5000) pe ho
* Backend container running ho (`docker ps` check karein)

### 3. node_modules issue

* Anonymous volume `/frontend/node_modules` sahi tarah se use ho raha ho

---

## Useful Commands

```bash
docker ps
docker-compose logs frontend
docker-compose logs backend
```

---

## Author

Anant

---

Agar aap chaho to main isi setup ke liye:

* Kubernetes / Minikube YAML
* Production (Nginx + build)
* CI/CD ready README

bhi bana sakta hoon.
