# 3D Unity — Custom 3D Printing & Product Showcase Website

A full-stack web application for **3D Unity**, a custom 3D printing studio based in Surat, Gujarat, India. Designed for showcasing 3D-printed home decor, religious idols, stationery, personalized gifts, and rapid prototyping services with direct WhatsApp and quote inquiry workflows.

---

## Key Features

- **Product Catalogue & Real Gallery:** Interactive product browsing by category, material (`PLA`, `PETG`, `ABS`, `Resin`, `Marble PLA`), price range, customization availability, and search.
- **Detailed Product Views:** Product image previews, specifications (material, finish, water resistance, print technology), color/size selection, and direct inquiry actions.
- **Custom Quote & WhatsApp Integration:** Built-in quote request modal and pre-filled WhatsApp inquiry links that log customer inquiries for follow-up.
- **SEO Ready:** Dynamic page titles, meta descriptions, keywords, Open Graph / Twitter tags, `robots.txt`, JSON-LD `LocalBusiness` structured data, and dynamic sitemap support.
- **Responsive Design:** Mobile-friendly navigation and layout built for desktop, tablet, and mobile browsers.
- **Protected Management Console:** Role-restricted backend & admin interface for managing products, categories, inquiries, media uploads, and site configuration.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite 7, React Router 7, Bootstrap 5, Axios |
| Backend | Node.js, Express 5, MongoDB (Mongoose) |
| Security & Auth | JWT, bcryptjs, Helmet, CORS, Express Rate Limit |
| Media & Uploads | Multer, Cloudinary |

---

## Project Structure

```text
3D_Unity_Website/
├── frontend/                  # React + TypeScript + Vite application
│   ├── public/                # Static assets (logo, favicons, hero & product images)
│   ├── src/
│   │   ├── assets/            # Bundled visual assets
│   │   ├── components/        # Reusable UI components, SEO, Header/Footer, Modals
│   │   ├── context/           # Auth state provider
│   │   ├── data/              # Product catalogue & gallery fallback data
│   │   ├── layouts/           # Admin console layout wrapper
│   │   ├── pages/             # Public pages and admin console views
│   │   ├── services/          # API client layer
│   │   └── styles/            # Custom theme CSS
│   ├── .env.example           # Sample frontend environment configuration
│   └── package.json
│
├── backend/                   # Express + MongoDB REST API
│   ├── config/                # Database connection setup
│   ├── controllers/           # Request handlers (products, categories, inquiries, etc.)
│   ├── middleware/            # Authentication & error middleware
│   ├── models/                # Mongoose data schemas
│   ├── routes/                # Express API route definitions
│   ├── utils/                 # Media upload helpers
│   ├── .env.example           # Sample backend environment configuration
│   ├── package.json
│   └── server.js              # Backend entry point
│
├── .gitignore
└── README.md
```

---

## Local Setup

### 1. Install Dependencies

```bash
# Install backend packages
cd backend
npm install

# Install frontend packages
cd ../frontend
npm install
```

### 2. Environment Configuration

Create your local `.env` files from the provided templates and supply your own private credentials. **Never commit `.env` files or credentials to version control.**

- **Backend (`backend/.env`):** Copy `backend/.env.example` and configure:
  - `PORT` — Server port (default: `5000`)
  - `MONGODB_URI` — Your MongoDB connection string
  - `JWT_SECRET` — Strong random signing secret for authentication tokens
  - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — Cloudinary media credentials
  - `WHATSAPP_NUMBER` — Business WhatsApp number (with country code, no `+`)
  - `CORS_ORIGIN` — Allowed frontend origin URL

- **Frontend (`frontend/.env`):** Copy `frontend/.env.example` and configure:
  - `VITE_API_URL` — Backend API base URL
  - `VITE_WHATSAPP_NUMBER` — Business WhatsApp number for inquiry links

### 3. Start Development Servers

```bash
# Terminal 1 — Start Backend API
cd backend
npm run dev

# Terminal 2 — Start Frontend App
cd frontend
npm run dev
```

---

## Public Routes

| Route | Description |
|---|---|
| `/` | Home page with studio hero, categories, featured products & gallery preview |
| `/products` | Full product catalogue with filters, search & sorting |
| `/products/:slug` | Detailed product view with specs & inquiry options |
| `/services` | 3D printing, CAD modeling & prototyping services |
| `/process` | Step-by-step 3D printing workflow |
| `/gallery` | Showcase of completed 3D prints & creations |
| `/about` | Studio overview, technology & mission |
| `/contact` | Contact details, studio location & inquiry form |
| `/privacy-policy` | Privacy policy |
| `/terms` | Terms & conditions |

---

## Production Build

```bash
cd frontend
npm run build
```

The production bundle is generated in `frontend/dist/` and can be deployed to any static hosting provider (such as Vercel or Netlify), paired with your hosted Node.js backend service.

---

## Security & Operational Notes

- All secrets, database URIs, API keys, and admin credentials must be stored exclusively in `.env` files (already excluded via `.gitignore`) or your hosting provider's environment manager.
- Inquiry-first storefront workflow (no online payment gateway stored or required).
- Pan-India shipping supported.
