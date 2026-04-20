# Student Enrollment System

## Tech Stack

- Backend: Laravel 13 (PHP 8.3)
- Frontend: React 19 (Vite)
- Local Development: Docker
- Mail Server: Mailpit

## Setup

1. Clone the repository
2. Run 
   ```bash
   docker compose up -d --build
   ```
3. Install dependencies on composer inside docker container 
   ```bash
   docker compose exec enrollment-php composer install
   ```
4. Copy .env.example to .env
   ```bash
   cp .env.example .env
   ```
5. Generate application key
   ```bash
   docker compose exec enrollment-php php artisan key:generate
   ```
6. Change this in .env to use Mailpit as SMTP
    ```
    MAIL_MAILER=smtp
    ...
    MAIL_HOST=mailpit
    MAIL_PORT=1025
    ```
7. Migrate and seed database
   ```bash
   docker compose exec enrollment-php php artisan migrate --seed
   ```
8. Install dependencies on npm (make sure you have npm installed)
   ```bash
   npm install
   ```
9. Run dev server
   ```bash
   npm run dev
   ```
10. Access the application at `http://localhost:8080`
* Mailpit is accessible at `http://localhost:8025`

## Default Staff User
- Email: staff@example.com
- Password: staff@123