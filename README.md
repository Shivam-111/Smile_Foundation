# 🌟 Smile Foundation — NGO Website

A modern, responsive website for **Smile Foundation**, a non-profit organization dedicated to empowering communities through education, healthcare, and sustainable development.

> **Live Preview**: [View Website](https://id-preview--a2732fe7-86c5-403a-a760-bef04355fbdc.lovable.app)

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Pages Overview](#pages-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Design System](#design-system)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 📖 About the Project

Smile Foundation's website serves as the digital presence for the NGO, enabling visitors to:

- Learn about the organization's mission, vision, and values
- Explore ongoing and completed community projects
- Make donations to support various causes
- Get in touch with the foundation via a contact form
- Read testimonials from beneficiaries

The website is built with a **mobile-first, responsive design** using modern web technologies, ensuring fast load times and an accessible experience across all devices.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Responsive Design** | Fully responsive layout that works on mobile, tablet, and desktop |
| **Modern UI/UX** | Clean, warm design with smooth animations and hover effects |
| **Dynamic Navigation** | Responsive navbar with mobile hamburger menu |
| **Hero Sections** | Eye-catching gradient hero banners on every page |
| **Project Showcase** | Card-based layout displaying NGO projects with images |
| **Donation Form** | Complete donation form with name, email, amount, and payment method |
| **Contact Form** | Contact form with validation and toast notifications |
| **Testimonials** | Real beneficiary stories displayed in card format |
| **Impact Statistics** | Animated counters showing the foundation's reach |
| **Social Media Links** | Footer with links to Facebook, Twitter, Instagram, LinkedIn |
| **SEO Optimized** | Proper meta tags, semantic HTML, and page titles |
| **Dark/Light Theme Ready** | CSS custom properties for easy theme switching |

---

## 📄 Pages Overview

### 🏠 Home Page (`/`)
- Hero banner with call-to-action buttons ("Donate Now" & "View Projects")
- About section with mission, community focus, global reach, and impact cards
- Featured projects preview with hover animations
- Testimonials from beneficiaries across the globe
- Call-to-action section encouraging donations

### ℹ️ About Page (`/about`)
- Organization's mission and vision statements
- Core values (Compassion, Transparency, Sustainability, Empowerment)
- Impact statistics (lives impacted, countries, projects, volunteers)
- "Our Story" narrative section
- Leadership team profiles with photos

### 📁 Projects Page (`/projects`)
- Grid of project cards with images, titles, and descriptions
- Projects include: Education, Clean Water, Healthcare, Women's Empowerment, Nutrition, Environmental Conservation
- Impact statistics section with key metrics

### 💰 Donate Page (`/donate`)
- "Why Donate" section explaining the impact of contributions
- Donation form with fields: Full Name, Email, Donation Amount, Payment Method
- Payment methods: Credit Card, PayPal, Bank Transfer, UPI
- Visual impact section showing what donations achieve

### 📞 Contact Page (`/contact`)
- Contact form with Name, Email, Subject, and Message fields
- Contact information cards (Address, Phone, Email, Hours)
- Embedded map placeholder section
- Form validation with success toast notifications

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI library for building component-based interfaces |
| **TypeScript** | Type-safe JavaScript for better developer experience |
| **Vite 5** | Fast build tool and development server with HMR |
| **Tailwind CSS 3** | Utility-first CSS framework for rapid styling |
| **shadcn/ui** | Pre-built, accessible UI components (Button, Card, Input, etc.) |
| **React Router v6** | Client-side routing for single-page navigation |
| **Lucide React** | Beautiful, consistent icon library |
| **React Hook Form** | Performant form handling with validation |
| **Zod** | Schema-based form validation |
| **TanStack React Query** | Data fetching and server state management |
| **Framer Motion** | Animation library (available for future enhancements) |
| **Sonner** | Toast notification system |
| **Radix UI** | Headless, accessible UI primitives |

---

## 📁 Project Structure

```
smile-foundation/
├── public/
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── assets/                    # Images and static assets
│   │   ├── hero-image.jpg         # Homepage hero background
│   │   ├── project-education.jpg  # Education project image
│   │   ├── project-water.jpg      # Clean water project image
│   │   └── project-health.jpg     # Healthcare project image
│   ├── components/
│   │   ├── ui/                    # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── select.tsx
│   │   │   ├── toast.tsx
│   │   │   └── ...               # 40+ reusable UI components
│   │   ├── Layout.tsx             # Main layout (Navbar + Content + Footer)
│   │   ├── Navbar.tsx             # Responsive navigation bar
│   │   ├── Footer.tsx             # Site footer with social links
│   │   └── ProjectCard.tsx        # Reusable project display card
│   ├── hooks/
│   │   ├── use-mobile.tsx         # Mobile detection hook
│   │   └── use-toast.ts           # Toast notification hook
│   ├── lib/
│   │   └── utils.ts               # Utility functions (cn helper)
│   ├── pages/
│   │   ├── Home.tsx               # Homepage
│   │   ├── About.tsx              # About page
│   │   ├── Projects.tsx           # Projects listing page
│   │   ├── Donate.tsx             # Donation form page
│   │   ├── Contact.tsx            # Contact form page
│   │   └── NotFound.tsx           # 404 error page
│   ├── App.tsx                    # Root component with routing
│   ├── App.css                    # Global styles
│   ├── index.css                  # Design tokens & Tailwind config
│   └── main.tsx                   # Application entry point
├── index.html                     # HTML template
├── tailwind.config.ts             # Tailwind CSS configuration
├── vite.config.ts                 # Vite build configuration
├── tsconfig.json                  # TypeScript configuration
├── components.json                # shadcn/ui configuration
└── package.json                   # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

```bash
# 1. Clone the repository
git clone <YOUR_GIT_URL>

# 2. Navigate to the project directory
cd smile-foundation

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Create an optimized production build
npm run build

# Preview the production build locally
npm run preview
```

---

## 🎨 Design System

### Color Palette

| Token | Color | Usage |
|---|---|---|
| `--primary` | Warm Orange (#E87C3E) | Primary actions, headings, icons |
| `--secondary` | Teal Green (#2A9D8F) | Secondary actions, accents |
| `--accent` | Coral (#E76F51) | Highlights, CTAs |
| `--background` | Warm White (#FFFBF7) | Page backgrounds |
| `--muted` | Light Warm Gray | Section backgrounds |
| `--foreground` | Dark Charcoal | Body text |

### Typography

- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, scaled from `text-xl` to `text-6xl`
- **Body**: Regular weight, `text-sm` to `text-lg`

### Components Used

- **Button** — Primary, secondary, outline, and ghost variants
- **Card** — Project cards, testimonial cards, stat cards
- **Input / Textarea** — Form fields with labels
- **Select** — Dropdown for payment methods
- **Toast** — Success/error notifications
- **Badge** — Status indicators

---

## 🖼️ Screenshots

| Page | Description |
|---|---|
| **Home** | Hero section with gradient overlay, about cards, project previews, testimonials |
| **About** | Mission/vision, core values grid, impact stats, team profiles |
| **Projects** | 6 project cards in responsive grid with hover animations |
| **Donate** | Split layout with info section and donation form |
| **Contact** | Contact form alongside info cards and map section |

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 📬 Contact

**Smile Foundation**
- 📧 Email: info@smilefoundation.org
- 🌐 Website: [smilefoundation.org](https://smilefoundation.org)
- 📍 Location: 123 Hope Street, New Delhi, India

---

<p align="center">Made with ❤️ for a better world</p>
