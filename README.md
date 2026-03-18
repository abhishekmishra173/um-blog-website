# Unified Mentor - UM BLOG

A responsive, highly interactive, and beautifully animated blog platform built to fulfill the **"Hard" difficulty level** web development assignment for the Unified Mentor skill journey.

This project transcends basic HTML/CSS by utilizing a modern React framework to deliver a seamless, single-page-application experience with a custom "Slate & Sky" UI theme, smooth animations, and advanced interactivity.

## ✨ Key Features

* **Modern Aesthetic:** Features a custom "Dim Slate" theme with Sky Blue accents and a vibrant, animated sunset gradient (Pink to Yellow) for main typography.
* **Dynamic Article Navigation:** Users can seamlessly switch between the main feed and individual full-length articles without page reloads.
* **Interactive Discussion Board:** A fully functional, state-driven comment section where users can submit their names and thoughts on individual posts.
* **Real-Time Search:** An integrated search bar that instantly filters the blog feed by post title or category.
* **Social Amplification:** Dynamic sharing buttons that allow users to share specific articles directly to Twitter, LinkedIn, or GitHub.
* **Micro-Interactions:** Built with Framer Motion to provide premium tactile feedback (hover lifts, tap compressions, and smooth entrance transitions).
* **Fully Responsive:** Fluid grid layouts that adapt perfectly from mobile screens to ultrawide desktop monitors.

## 🛠️ Tech Stack

* **Framework:** Next.js (App Router) / React
* **Styling:** Tailwind CSS
* **Animations:** Framer Motion & Custom CSS Keyframes
* **Icons:** Lucide-React

## 🚀 Getting Started

Follow these instructions to set up and run the project locally on your machine.

### Prerequisites
Make sure you have Node.js installed (v18 or higher recommended).

### Installation Steps

1. **Initialize the Project**
   If you haven't already created the Next.js app:
   ```bash
   npx create-next-app@latest blog-platform
   cd blog-platform
   ```
   *(Select **Yes** for App Router, Tailwind CSS, and the `src/` directory).*

2. **Install Dependencies**
   Install the required libraries for icons and animations:
   ```bash
   npm install lucide-react framer-motion
   ```

3. **Configure the Theme**
   Ensure your `tailwind.config.js` is set up with the custom color palette:
   ```javascript
   module.exports = {
     content: ["./src/**/*.{js,jsx,ts,tsx}"],
     theme: {
       extend: {
         colors: {
           dimBg: "#15171E",       
           dimCard: "#222531",     
           dimText: "#F8FAFC",     
           dimMuted: "#94A3B8",    
           dimAccent: "#38BDF8",   
           gradPink: "#FF0078",
           gradYellow: "#F6EFA7",   
         },
       },
     },
     plugins: [],
   }
   ```

4. **Add the Gradient Animation (Safari Fix)**
   Clear everything out of your `src/app/globals.css` and paste this to ensure the animated gradient works across all browsers:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;

   .animate-text-gradient {
     background: linear-gradient(to right, #FF0078, #F6EFA7, #FF0078);
     background-size: 200% auto;
     color: transparent;
     -webkit-text-fill-color: transparent;
     -webkit-background-clip: text;
     background-clip: text;
     display: inline-block; 
     animation: shine 5s linear infinite;
   }

   @keyframes shine {
     0% { background-position: 0% 50%; }
     100% { background-position: 200% 50%; }
   }
   ```

5. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the blog.

## 📋 Unified Mentor Assignment Checklist

This project successfully fulfills all requirements outlined in the objective brief:

- [x] **Project Structure:** Organized inside the modern Next.js `src/app` directory.
- [x] **Blog Layout:** Clean, visually appealing UI focusing on typography, colors, and aesthetics (Glassmorphism, Slate & Sky theme).
- [x] **Blog Posts:** Contains 3 distinct posts, each with a Title, Content, Date, and relevant Image.
- [x] **Navigation:** Menu implemented allowing users to switch between the feed and individual articles.
- [x] **Comment Section:** JavaScript-handled submission allowing users to leave names and messages.
- [x] **Responsiveness:** Optimized for mobile and desktop using CSS Grid and Tailwind media queries.
- [x] **Extra Features (Optional):** Implemented a Search Bar, Social Media sharing, and Categories/Tags.
- [x] **Documentation:** Code is structured clearly, and this README serves as the project documentation.

## 📝 Author
Developed for the Unified Mentor learning track.