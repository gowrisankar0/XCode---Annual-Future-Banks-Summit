# X-Code Event Landing Page

A premium, high-performance event landing page, meticulously designed to showcase an upcoming tech conference or event. This project leverages the latest modern web technologies to deliver a dynamic, responsive, and visually stunning user experience.

## 🚀 Tech Stack

This project is built using a cutting-edge stack to ensure performance, scalability, and developer experience.

| Category | Technology | Description |
|----------|------------|-------------|
| **Core** | [React 19](https://react.dev/) | The library for web and native user interfaces. |
| **Build Tool** | [Vite](https://vitejs.dev/) | Next Generation Frontend Tooling. |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) | A utility-first CSS framework for rapid and custom UI development. |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) | Production-ready motion library for React. |
| **Language** | Javascript (ES Modules) | Modern Javascript features. |



## 📂 Project Structure

```
x-code/
├── public/              # Static assets
├── src/
│   ├── assets/          # Project images and icons
│   ├── components/      # Reusable React components
│   │   ├── Navbar.jsx       # Top navigation bar
│   │   ├── Hero.jsx         # Landing hero section
│   │   ├── Overview.jsx     # Event details & countdown
│   │   ├── Topics.jsx       # "Zigzag" topic highlights
│   │   ├── WhoWillMeet.jsx  # Attendee demographics
│   │   ├── WhyAttend.jsx    # Benefits of attending
│   │   └── Footer.jsx       # Footer links & contact
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles & Tailwind directive
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## ✨ Sections & Features

The application is composed of several distinct sections, each designed to provide specific information to potential attendees in an engaging way.

### 1. **Hero Section (`Hero.jsx`)**
   - **Purpose**: Creates a strong first impression.
   - **Features**: Large impactful typography, call-to-action (CTA) buttons, and dynamic background elements.

### 2. **Event Overview (`Overview.jsx`)**
   - **Purpose**: Provides the "What," "When," and "Where."
   - **Features**: General description of the event, potentially including dates and location details.

### 3. **Topic Highlights (`Topics.jsx`)**
   - **Purpose**: Showcases the key subjects covered at the event.
   - **Features**: 
     - **Zigzag Layout**: A unique alternating card layout.
     - **Interactive Nodes**: Visual connections representing networking and flow.
     - **Micro-animations**: Cards animate on scroll for a dynamic feel.

### 4. **Who You Will Meet (`WhoWillMeet.jsx`)**
   - **Purpose**: Highlights the target audience and networking opportunities.
   - **Features**: Profiles or categories of attendees (e.g., Developers, CEOs, Investors) to build efficient social proof.

### 5. **Why Attend (`WhyAttend.jsx`)**
   - **Purpose**: Sales arguments for why this event is unmissable.
   - **Features**: Key benefits, statistics, or testimonials presented in a clean, grid-based layout.

### 6. **Navigation & Footer (`Navbar.jsx`, `Footer.jsx`)**
   - **Purpose**: Easy traversal of the page and access to secondary links.
   - **Features**: Sticky navigation for easy access; substantial footer for contact info, social links, and legal text.

## 🎨 Design & Aesthetics

- **Color Palette**: A "Royal" and "Gold" theme (as seen in `tailwind classes`) that evokes a premium, exclusive feel.
- **Glassmorphism**: Subtle usage of translucent backgrounds to add depth.
- **Responsiveness**: Fully adapted for Mobile, Tablet, and Desktop screens using Tailwind's responsive prefixes.
