# Nex Frontend — RAG Platform Prototype

A **high-fidelity frontend prototype** for a Retrieval-Augmented Generation (RAG) platform. This project includes admin dashboards and an embeddable chatbot widget, designed to demonstrate the UI/UX for a production system.

> ⚠️ **Prototype Status**: All backend logic (authentication, file uploads, web crawling, chat responses) is currently **mocked** and runs entirely in the browser using `localStorage` and `setTimeout`. This is a UI demonstration, not a production-ready application.

---

## ✨ Features

### Super Admin Dashboard
- **Client Management**: Add, edit, delete, and search clients.
- **Analytics Overview**: Stat cards for API calls, active clients, system health, and response times (mocked data).
- **Responsive Sidebar Navigation**: Dashboard, Analytics, Clients, Knowledge Base, Configuration, Audit Logs, Billing, System Health.

### Client Admin Dashboard
- **Document Upload**: Drag-and-drop UI with simulated upload progress.
- **Website Crawler**: Configure seed URL, concurrency, and max pages; simulated crawl jobs.
- **API Key Management**: Store and manage LLM API keys (persisted in browser `localStorage`).
- **Public Chat Link**: Share a direct link to the chat interface for end-users.

### Embeddable Chat Widget
- **Standalone Script**: `widget/embeddable.js` can be embedded on any website.
- **Floating Chat Button**: Opens an iframe-based chatbot interface.
- **Demo Responses**: Returns fixed responses for demonstration purposes.

---

## 🛠️ Tech Stack

| Layer         | Technology                                      |
|---------------|-------------------------------------------------|
| **Framework** | React 18                                        |
| **Build Tool**| Vite 7                                          |
| **Routing**   | react-router-dom v7                             |
| **Styling**   | Vanilla CSS with CSS Variables (Design System) |
| **Icons**     | `react-icons`                                   |

---

## 🔗 Routes

| Path | Component | Access |
|------|-----------|--------|
| `/` | Landing | Public |
| `/login/super` | SuperAdminLogin | Public |
| `/login/client` | ClientAdminLogin | Public |
| `/admin/super` | SuperAdminDashboard | Protected (super-admin) |
| `/admin/client` | ClientAdminDashboard | Protected (client-admin) |
| `/chat` | Chat | Public (with optional `?client_id=xxx`) |

---

## 🚀 Quick Start

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open the app**: Navigate to [http://localhost:5173](http://localhost:5173).

---

## 📂 Project Structure

```
NexFrontend/
├── src/
│   ├── App.jsx                 # Main app with react-router-dom routing
│   ├── main.jsx                # React entry point with BrowserRouter
│   ├── styles.css              # Global CSS design system
│   │
│   ├── context/                # React Context providers
│   │   └── AuthContext.jsx     # Global authentication state
│   │
│   ├── hooks/                  # Custom React hooks
│   │   └── index.js            # Exports useAuth hook
│   │
│   ├── pages/                  # Page components (one per route)
│   │   ├── Landing.jsx
│   │   ├── Chat.jsx
│   │   ├── SuperAdminLogin.jsx
│   │   ├── ClientAdminLogin.jsx
│   │   ├── SuperAdminDashboard.jsx
│   │   └── ClientAdminDashboard.jsx
│   │
│   └── components/
│       ├── ui/                 # Reusable UI components
│       │   ├── StatCard.jsx
│       │   └── index.js
│       │
│       ├── layout/             # Layout wrappers
│       │   ├── ProtectedRoute.jsx
│       │   ├── ClientAdminLayout.jsx
│       │   └── index.js
│       │
│       └── features/           # Feature-specific panels
│           ├── UploadPanel.jsx
│           ├── CrawlPanel.jsx
│           ├── ApiKeyPanel.jsx
│           └── index.js
│
├── widget/
│   ├── embeddable.js           # Standalone embeddable script
│   ├── embeddable_preview.html # Preview for widget testing
│   └── preview_inner.html      # Inner HTML for widget preview
│
├── index.html                  # Main HTML entry point
├── vite.config.js              # Vite configuration
└── package.json                # Project dependencies
```

---

## 🔌 Embedding the Chatbot Widget

Add the following script to your website's HTML before the closing `</body>` tag:

```html
<script src="https://your-domain.com/widget/embeddable.js"></script>
```

### Configuration Options

```html
<script>
  window.NEX_WIDGET_SRC = 'https://your-frontend-domain.com/chat'; // Chat page URL
  window.NEX_CLIENT_ID = 'your_client_id';                         // Optional: Client identifier
  window.NEX_API_KEY = 'your_api_key';                             // Optional: API key
</script>
<script src="https://your-domain.com/widget/embeddable.js"></script>
```

### Programmatic API

```javascript
window.NexWidget.open();  // Open the chat widget
window.NexWidget.close(); // Close the chat widget
```

---

## 🎨 Design System

The project uses a robust CSS variable system defined in `src/styles.css`:

- **Light/Dark Mode**: Automatic theme switching via `prefers-color-scheme`.
- **Color Tokens**: `--accent`, `--success`, `--warning`, `--error`, etc.
- **Typography**: Clean, modern font stack with responsive sizing.
- **Components**: Pre-styled buttons, cards, inputs, badges, and tables.
- **Responsive**: Breakpoints for mobile, tablet, and desktop.

---

## 🗺️ Roadmap / Next Steps

- [x] **Routing**: Migrated to `react-router-dom` with protected routes.
- [x] **Folder Structure**: Organized into pages, components, hooks, and context.
- [ ] **Backend Integration**: Connect to a real backend (Python/FastAPI or Node.js/Express).
- [ ] **LLM Integration**: Replace demo chat responses with real RAG-powered answers.
- [ ] **Authentication**: Implement secure JWT-based authentication.
- [ ] **Deployment**: Deploy widget script to a CDN.

---

## 📄 License

This project is private and intended for demonstration purposes.
