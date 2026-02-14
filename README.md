
# Sunteang Phone Store

Sunteang Phone Store is a small e-commerce frontend built with Vite + React + TypeScript and styled using Tailwind CSS. It demonstrates a component-driven UI, client-side routing, context-based state for authentication and cart management, and sample data for phones and orders.

**Main Goals:**
- Showcase a responsive product catalog and detail pages.
- Provide a simple cart and checkout flow (frontend-only demo).
- Include an admin area for managing phones, brands, and orders (UI mockups).

**Tech Stack**
- Framework: React + TypeScript (Vite)
- Styling: Tailwind CSS
- Tooling: Vite, ESLint, PostCSS

**Features**
- Home page with hero, featured phones, categories, and brand showcase.
- Phones listing and product detail pages with image, specs and add-to-cart.
- Cart, Checkout and Order History pages (demo data).
- Wishlist and basic authentication flow (context-based UI state).
- Admin pages for phones, brands and orders (UI only).

**Repository Structure (high level)**
- [src/main.tsx](src/main.tsx) — app entry
- [src/App.tsx](src/App.tsx) — route container
- [src/components](src/components) — UI components and pages
- [src/context](src/context) — `AuthContext` and `CartContext`
- [src/pages](src/pages) — route pages (Phones, PhoneDetail, Cart, Checkout, Admin)
- [src/data](src/data) — sample data for phones and orders

**Getting Started**

Prerequisites: Node.js (recommended 16+), package manager (npm/yarn/pnpm/bun).

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

Project scripts in `package.json` include the usual `dev`, `build`, and `preview` commands.

**Key Files**
- [src/components/layout/Layout.tsx](src/components/layout/Layout.tsx) — app layout and navigation
- [src/pages/Phones.tsx](src/pages/Phones.tsx) — phone listing page
- [src/pages/PhoneDetail.tsx](src/pages/PhoneDetail.tsx) — phone detail page
- [src/context/CartContext.tsx](src/context/CartContext.tsx) — cart state and helpers

Contributing
- This repository is a frontend demo. Feel free to open issues or PRs to improve components, accessibility, or add tests.

License
- No license specified. Add a LICENSE file if you intend to open-source the project.

**Usage & Demo**

After starting the dev server the app is available at `http://localhost:5173` (Vite default). Use the UI to browse phones, open a product detail page, add items to the cart, and try the checkout demo.

Recommended quick commands:

```bash
npm install
npm run dev
```

**Screenshots**

Add a brief screenshot or animated GIF to `public/` and reference it here. Example placeholder:

![App screenshot](public/screenshot.png)

**Contributing**

- Improve components, accessibility, or add tests via PRs.
- Run `npm run lint` and ensure changes are formatted before opening a PR.
- Describe UI or behavior changes clearly in PR descriptions.

If you want to add features (example: persistent cart, backend API, or authentication), open an issue to discuss the design first.

**Code style & tests**

- ESLint and Prettier are recommended. Add or enable project-specific configs if needed.
- There are no unit tests by default — adding component tests (React Testing Library + Vitest/Jest) is a good first contribution.


