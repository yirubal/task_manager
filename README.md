# 🗂️ Task Manager – Laravel + Inertia.js

This is a simple Task Management web application built with **Laravel**, **Inertia.js**, and **React**.
It lets you create projects, add tasks to projects, and reorder tasks with drag-and-drop. The app demonstrates full‑stack skills and smooth Laravel ↔ React communication via Inertia.

---

## 🚀 Features

- Create and manage multiple projects
- Add, edit, and delete tasks under each project
- Drag-and-drop task reordering (priority)
- Task order persists in the database
- Dynamic UI updates without full page reloads (Inertia.js)

---

## 🛠 Tech Stack

Backend
- Laravel (PHP)
- Eloquent ORM
- MYSQL 

Frontend
- React
- Inertia.js
- Tailwind CSS

---

## 🧭 How it works

- Each Task has a numeric `priority` used to sort tasks.
- Drag-and-drop updates local state immediately, then posts the new order to `/tasks/reorder`.
- Backend persists priorities; page reload shows tasks ordered by priority.
- Inertia bridges Laravel routes and React pages to provide SPA-like UX.

---

## 📦 Local setup

1. Clone repo
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

2. Install PHP deps
```bash
composer install
```

3. Install JS deps
```bash
npm install
# or: pnpm install / yarn
```

4. Environment
```bash
cp .env.example .env
php artisan key:generate
# Edit .env (DB_*, APP_URL, etc.)
```

5. (MySQL) create a database and update .env
```bash
# create a database (example using MySQL CLI)
mysql -u root -p -e "CREATE DATABASE task_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

Then update your `.env` with your MySQL connection details:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=your_mysql_user
DB_PASSWORD=your_mysql_password
```

6. Migrate
```bash
php artisan migrate
```

7. Run dev servers
```bash
php artisan serve
npm run dev
```
Open http://127.0.0.1:8000 or visit /tasks

---

## 🔄 Routes overview

- GET    /              — Redirects to /tasks (root)
- GET    /tasks         — Tasks page
- POST   /projects      — Create project
- POST   /tasks         — Create task
- PUT    /tasks/{task}  — Update task
- DELETE /tasks/{task}  — Delete task
- POST   /tasks/reorder — Persist task order after drag/drop

---

## ⚙️ Production deploy (summary)

1. Pull code on server
2. composer install --no-dev --optimize-autoloader
3. npm ci && npm run build
4. Configure .env (APP_ENV=production, APP_DEBUG=false, DB)
5. php artisan migrate --force
6. php artisan config:cache && php artisan route:cache && php artisan view:cache
7. Serve `public/` via Nginx/Apache, set file permissions for storage & bootstrap/cache

---



## 👨‍💻 Author

Built as a concise recruiter-friendly technical assessment to showcase full-stack development with Laravel + Inertia.js + React.

---