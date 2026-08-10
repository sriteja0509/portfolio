# CS1303 Full-Stack Development Assignment — React Portfolio

A responsive, multi-page single page application (SPA) built with **React.js**, **React Router v6**, and **Vite**, converted from a pure HTML5/CSS3 portfolio codebase for CS1303 at NIT Warangal.

---

## 🛠️ Setup & Run Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- `npm` (v9.0.0 or higher)

### Steps to Run Locally

1. Open your terminal and navigate into the `portfolio-react` project directory:
   ```bash
   cd portfolio-react
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```text
   http://localhost:5173
   ```

### Building for Production

To compile and verify the production bundle:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

---

## 🌳 Component Tree & State-Lifting Decisions

### Component Hierarchy

```text
src/
├── main.jsx (ReactDOM root + BrowserRouter wrapper)
└── App.jsx (Theme state & React Router config)
    ├── Navbar.jsx (Theme Toggle button & NavLink routes)
    ├── Routes/
    │   ├── Home.jsx (Initial loading state & section layout)
    │   │   ├── Hero Section
    │   │   ├── About.jsx (Personal bio)
    │   │   ├── Education.jsx (Academic timeline)
    │   │   ├── Skills.jsx (Technical skills pills & details table)
    │   │   ├── ProjectCard.jsx (Reusable card rendered via .map())
    │   │   └── Contact.jsx (Controlled contact form)
    │   ├── AboutPage.jsx (Standalone About & Education page)
    │   ├── ProjectsPage.jsx (Standalone Projects grid using .map())
    │   ├── ProjectDetails.jsx (Dynamic project detail view via useParams)
    │   ├── ContactPage.jsx (Standalone Contact page)
    │   └── NotFound.jsx (404 Fallback page for unknown routes)
    └── Footer.jsx (Site footer with React Router links)
```

### State-Lifting Decisions

1. **Theme State (`theme`) — Lifted to `App.jsx`**:
   - **Rationale**: The theme state (`'light'` vs `'dark'`) controls styling across the entire DOM root (`data-theme="dark"` attribute) and must be toggled from the `Navbar.jsx` component. Lifting `theme` and `toggleTheme` to `App.jsx` allows both `Navbar` and the top-level layout to share theme controls cleanly without global state libraries.

2. **Contact Form State (`formData`) — Scoped to `Contact.jsx`**:
   - **Rationale**: Form input state (`name`, `email`, `subject`, `message`, `privacy`) and submission feedback (`submitted`) are used exclusively within `Contact.jsx`. Keeping state local prevents unnecessary re-renders in parent pages.

3. **Page Loading State (`loading`) — Scoped to `Home.jsx`**:
   - **Rationale**: Controls the mounting spinner sequence specifically for the `Home` page presentation without affecting global application initialization.

---

## ⚡ `useEffect` Hooks Implementation & Rationale

| Location | Hook Implementation | Why Necessary? |
| :--- | :--- | :--- |
| **`App.jsx`** | `useEffect(() => { document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('theme', theme); }, [theme]);` | **DOM Attribute Synchronization & Storage Persistence**: Fires whenever `theme` changes. Applies `data-theme` attribute to the root HTML element so CSS custom properties update instantly, and saves choice in browser `localStorage`. |
| **`Home.jsx`** | `useEffect(() => { const timer = setTimeout(() => setLoading(false), 400); return () => clearTimeout(timer); }, []);` | **Simulated Mounting Sequence & Timer Cleanup**: Executes once on component mount (`[]` dependency array) to simulate a brief loading sequence. Provides a return cleanup function (`clearTimeout`) to prevent memory leaks if unmounted early. |

---

## 📦 Project Structure

- `src/components/`: Reusable, modular UI components (`Navbar`, `About`, `Education`, `Skills`, `ProjectCard`, `Contact`, `Footer`).
- `src/pages/`: Page-level components corresponding to React Router paths.
- `src/data/projects.js`: Centralized JavaScript data array for dynamic project rendering.
- `src/style.css`: Preserved original styling with added CSS custom variables for dark mode.
