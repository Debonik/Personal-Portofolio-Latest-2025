# Strapi CMS Guide

Your portfolio now uses Strapi to manage blog posts. Here is how to get started.

## 1. Start the Server
You need to run the Strapi backend server alongside your frontend.
Open a **new terminal** window and run:

```bash
cd "Desktop/Trading Projects/portfolio-cms"
npm run develop
```

This will start the server at `http://localhost:1337`.

## 2. Create Admin User
The first time you open `http://localhost:1337/admin`, you will be asked to create an Admin user.
- Fill in your details.
- Click "Let's Start".

## 3. Create Content
1.  Go to **Content Manager** (left sidebar).
2.  Click on **Article**.
3.  Click **+ Create new entry**.
4.  Fill in the fields:
    -   **Title**: e.g., "My First Post"
    -   **Slug**: e.g., "my-first-post" (Click "Regenerate" if needed)
    -   **Content**: Write your blog post here.
    -   **Category**: e.g., "SEO"
    -   **Cover Image**: Upload an image.
    -   **Read Time**: e.g., "5 min read"
5.  **IMPORTANT**: Click **Save** and then **Publish**.
    -   Drafts will NOT show up on your website.

## 4. Permissions (Critical!)
By default, the API is private. You must make it public for your website to read it.
1.  Go to **Settings** -> **Users & Permissions Plugin** -> **Roles**.
2.  Click on **Public**.
3.  Scroll down to **Article**.
4.  Check **find** and **findOne**.
5.  Click **Save** (top right).

## 5. View Your Website
Now go back to your website (`http://localhost:5173/blogs`).
Refresh the page, and you should see your new article!
