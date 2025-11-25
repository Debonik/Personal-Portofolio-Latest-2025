# Content Editing Guide

Here is a quick guide on where to find and edit the content for each section of your portfolio.

## 1. Homepage (Hero Section)
To change the main headline, introduction text, or CTA buttons:
- **File**: `src/components/Hero.jsx`
- **What to edit**: Look for the `<h1>` and `<p>` tags inside the `Hero` component.

## 2. About Page
To update your bio, skills, experience, stats, or certifications:
- **File**: `src/components/About.jsx`
- **What to edit**:
    - **Bio**: Edit the text inside the `<p>` tags.
    - **Skills**: Update the `skills` array.
    - **Stats**: Update the `stats` array.
    - **Experience**: Update the `experience` array.
    - **Certifications**: Update the `certifications` array.

## 3. Blogs
To add, remove, or edit blog posts:
- **File**: `src/data/blogs.js`
- **What to edit**: This file contains an array of blog objects. You can add a new object to the array to create a new post.
    - `title`: The title of the blog post.
    - `excerpt`: A short summary shown on the listing page.
    - `content`: The full HTML content of the post.
    - `category`: The category used for filtering.
    - `image`: URL to the featured image.

## 4. Contact Page
To update contact information or form fields:
- **File**: `src/components/Contact.jsx`
- **What to edit**:
    - **Email/Location**: Scroll down to the "Contact Information" section.
    - **Social Links**: Update the `href` attributes in the "Follow Me" section.

## 5. Navigation & Footer
To change the links in the navigation bar or footer:
- **Navbar**: `src/components/Navbar.jsx` (Update the `navLinks` array).
- **Footer**: `src/components/Footer.jsx`.
