# Strapi Portfolio Blog

A full-stack **portfolio and blog application** built with **Strapi v5** as a headless CMS and a **React + Tailwind** frontend.  
The project allows easy content management (posts, projects, media) through Strapi and displays them beautifully on a modern frontend.

---

## Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React 19, React Router 7, Apollo Client, TailwindCSS |
| **Backend (CMS)** | Strapi 5, SQLite |
| **GraphQL API** | Strapi GraphQL Plugin |
| **Styling** | TailwindCSS + Radix UI + Lucide Icons |
| **Language** | TypeScript |

---

## Features

### Frontend
- Fetches content via **GraphQL** from Strapi  
- Displays **blog posts**, **portfolio projects**, and **about info**
- Modern **responsive UI** built with **TailwindCSS**
- Navigation via **React Router**
- Simple and minimal design with animation support

### Backend (Strapi)
- Fully functional **admin panel** for managing content
- Supports **GraphQL queries and mutations**
- Includes authentication via **Users & Permissions plugin**
- Uses **SQLite** for development (can switch to Postgres or MySQL easily)

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/plinadev/strapi-portfolio-blog.git
cd strapi-portfolio-blog
````

### 2. Install dependencies

#### Backend

```bash
cd backend
npm install
```

#### Frontend

```bash
cd ../frontend
npm install
```

### 3. Run the development servers

#### Start Strapi

```bash
cd backend
npm run develop
```

#### Start Frontend

```bash
cd ../frontend
npm run dev
```

* Strapi Admin Panel → [http://localhost:1337/admin](http://localhost:1337/admin)
* Frontend App → [http://localhost:5173](http://localhost:5173)

---

## Environment Variables

In `/backend/.env`:

```env
HOST=0.0.0.0
PORT=1337
APP_KEYS=your_app_keys
API_TOKEN_SALT=your_salt
ADMIN_JWT_SECRET=your_admin_jwt
TRANSFER_TOKEN_SALT=your_transfer_salt
JWT_SECRET=your_jwt_secret
```

In `/frontend/.env`:

```env
VITE_API_URL=http://localhost:1337/graphql
```

---

## GraphQL Example Query

```graphql
query GetPosts {
  posts {
    data {
      id
      attributes {
        title
        content
        publishedAt
      }
    }
  }
}
```

---
