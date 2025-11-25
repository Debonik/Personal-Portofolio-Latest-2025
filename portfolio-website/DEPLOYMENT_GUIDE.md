# Deployment Guide

This guide explains how to deploy your full stack application:
1.  **Frontend**: The React Portfolio (Vercel/Netlify)
2.  **Backend**: The Strapi CMS (Render/Railway/Strapi Cloud)

---

## 🏗 Architecture Overview
Since you are using a Headless CMS, your deployment consists of two parts:
*   **The Backend (Strapi)**: Hosted on a server (e.g., Render). It stores your data (PostgreSQL) and images (Cloudinary).
*   **The Frontend (React)**: Hosted on a CDN (e.g., Vercel). It fetches content from your Backend.

---

## Part 1: Deploying the Backend (Strapi)

**Important**: You cannot use the default SQLite database (local file) for production on most cloud platforms because data will be lost when the server restarts. You need a **PostgreSQL** database and a storage provider like **Cloudinary** for images.

### Option A: Strapi Cloud (Easiest, Paid)
1.  Go to [cloud.strapi.io](https://cloud.strapi.io).
2.  Connect your GitHub repository.
3.  Strapi Cloud handles the database, email, and media storage automatically.
4.  **Done!**

### Option B: Render.com (Free/Cheap, Requires Config)
This is a popular choice for developers.

#### 1. Prepare your Code (Local Steps)
You need to install plugins for Postgres and Cloudinary.
*   **Ask me to "Setup Strapi for Production"** if you want me to install these packages and create the configuration files for you. You will need a Cloudinary account (Free).

#### 2. Create Services on Render
1.  **Database**: Create a new **PostgreSQL** database on Render. Copy the `Internal Database URL`.
2.  **Web Service**: Create a new Web Service connected to your Strapi GitHub repo.
3.  **Environment Variables**: Add the following in Render:
    *   `DATABASE_CLIENT`: `postgres`
    *   `DATABASE_URL`: (Paste your Internal Database URL)
    *   `CLOUDINARY_NAME`: (From your Cloudinary Dashboard)
    *   `CLOUDINARY_KEY`: (From your Cloudinary Dashboard)
    *   `CLOUDINARY_SECRET`: (From your Cloudinary Dashboard)
    *   `NODE_ENV`: `production`
    *   `JWT_SECRET`: (Generate a random string)
    *   `API_TOKEN_SALT`: (Generate a random string)
    *   `APP_KEYS`: (Generate 4 comma-separated random strings)

---

## Part 2: Deploying the Frontend (React)

### Option 1: Vercel (Recommended)
1.  Push your `portfolio-website` code to GitHub.
2.  Go to [vercel.com](https://vercel.com) and "Add New Project".
3.  Select your repository.
4.  **Environment Variables**:
    *   Add `VITE_API_URL`.
    *   Value: The URL of your deployed Strapi backend (e.g., `https://my-strapi-app.onrender.com`). **Do not add `/api` at the end**, just the base URL.
5.  Click **Deploy**.

### Option 2: Netlify
1.  Go to [netlify.com](https://netlify.com) and "Import from Git".
2.  Select your repository.
3.  **Build Settings**:
    *   Build command: `npm run build`
    *   Publish directory: `dist`
4.  **Environment Variables**:
    *   Go to "Site settings" > "Build & deploy" > "Environment".
    *   Add `VITE_API_URL` with your Strapi URL.
5.  Deploy.

---

## Part 3: Final Connection
1.  Once both are deployed, go to your **Strapi Admin Panel** (on the production URL).
2.  Go to **Settings > Users & Permissions > Roles > Public**.
3.  Ensure `Article` permissions (`find`, `findOne`) are checked.
4.  **Publish your articles** again (Production data is separate from Local data).
5.  Visit your Vercel/Netlify URL. Your blog should now be working!
