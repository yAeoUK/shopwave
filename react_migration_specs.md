# Specification for Migrating Next.js Frontend to a Standard React App

This document provides a comprehensive guide for migrating the existing Next.js frontend application to a standard React single-page application (SPA), likely using a tool like Vite.

## 1. Project Overview

The project is the frontend for "ShopWave," an e-commerce platform. It includes a customer-facing storefront and a password-protected admin panel. The frontend is currently decoupled and designed to communicate with a separate backend API (specified in `backend_migration_specs.md`). The goal is to remove all Next.js-specific features and convert it into a standard React SPA.

## 2. Core Technologies to Keep

The following technologies are already in use and should be maintained in the new React project:

-   **React**: The core UI library.
-   **TypeScript**: For type safety.
-   **Tailwind CSS**: For styling. All configuration is in `tailwind.config.ts` and `src/app/globals.css`.
-   **ShadCN UI**: The component library used for UI elements (Button, Card, etc.). These components are located in `src/components/ui` and can be copied directly.
-   **Lucide React**: For icons.
-   **Zod**: For schema validation.
-   **React Hook Form**: For form management.
-   **Genkit**: For AI-powered features like product recommendations.

## 3. Key Migration Steps

### Step 1: Set Up a New React Project

Create a new React project using a modern build tool like Vite.

```bash
# Using Vite (recommended)
npm create vite@latest my-react-store -- --template react-ts
cd my-react-store
npm install
```

### Step 2: Copy Project Files

Copy the following directories and files from the Next.js project into your new React project's `src` folder:

-   `src/components`
-   `src/contexts`
-   `src/hooks`
-   `src/lib`
-   `src/locales`
-   `src/ai`

You will also need to copy these configuration files to the root of your new project:

-   `tailwind.config.ts`
-   `postcss.config.js` (if it exists, or create one for Tailwind)
-   `tsconfig.json` (you may need to merge its `paths` configuration with the one from Vite).
-   `components.json`

### Step 3: Install Dependencies

Open the `package.json` from the old Next.js project and copy all dependencies from `dependencies` and `devDependencies` into the `package.json` of your new React project. Then run:

```bash
npm install
```

### Step 4: Replace Next.js-Specific Features

This is the most critical part of the migration.

#### a) Routing

Next.js uses a file-based router. This must be replaced with a client-side routing library, like `react-router-dom`.

-   **Install `react-router-dom`**:
    ```bash
    npm install react-router-dom
    ```
-   **Create a Router Configuration**: In your main `App.tsx` file, set up your routes.

    **Example `App.tsx`:**

    ```tsx
    import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
    import RootLayout from './layouts/RootLayout'; // You'll create this
    import StoreLayout from './layouts/StoreLayout';
    import AdminLayout from './layouts/AdminLayout';

    // Import all your page components
    import LandingPage from './pages/LandingPage';
    import StoreHomePage from './pages/store/StoreHomePage';
    import ProductDetailPage from './pages/store/ProductDetailPage';
    import CategoryPage from './pages/store/CategoryPage';
    import SearchPage from './pages/store/SearchPage';
    import AdminLoginPage from './pages/admin/AdminLoginPage';
    import AdminDashboardPage from './pages/admin/AdminDashboardPage';
    // ... import other admin pages

    function App() {
      return (
        <BrowserRouter>
          <Routes>
            <Route element={<RootLayout />}>
              <Route index element={<LandingPage />} />

              {/* Store Routes */}
              <Route path="/:store_name" element={<StoreLayout />}>
                <Route index element={<StoreHomePage />} />
                <Route path="products/:slug" element={<ProductDetailPage />} />
                <Route path="category/:name" element={<CategoryPage />} />
                <Route path="search" element={<SearchPage />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/:store_name/admin" element={<AdminLayout />}>
                 <Route index element={<Navigate to="dashboard" replace />} />
                 <Route path="dashboard" element={<AdminDashboardPage />} />
                 <Route path="login" element={<AdminLoginPage />} />
                 {/* ... add other admin routes */}
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      );
    }

    export default App;
    ```

-   **Refactor `page.tsx` files**: Move the content from each `src/app/.../page.tsx` file into a new file inside a `src/pages` directory (e.g., `src/app/[store_name]/page.tsx` becomes `src/pages/store/StoreHomePage.tsx`). Remove the `'use client';` directive as it's not needed.

-   **Hooks**:
    -   Replace `useRouter`, `usePathname`, `useParams`, and `useSearchParams` from `next/navigation` with their equivalents from `react-router-dom`.
    -   `useParams()` will work similarly.
    -   `useNavigate()` replaces `router.push()`.
    -   `useLocation()` can be used to get the current path.

#### b) Layouts

The concept of `layout.tsx` files needs to be recreated using `react-router-dom`'s "Outlet" feature.

-   Create layout components (e.g., `src/layouts/RootLayout.tsx`) that render their children via an `<Outlet />` component from `react-router-dom`. The existing code in `src/app/layout.tsx` and `src/app/[store_name]/admin/layout.tsx` can be adapted for this.

    **Example `StoreLayout.tsx`:**

    ```tsx
    import { Outlet } from 'react-router-dom';
    import { Header } from '../components/header';
    import { Footer } from '../components/footer';
    // ... import context providers ...

    export default function StoreLayout() {
        return (
            <LanguageProvider>
              <SettingsProvider>
                <ProductProvider>
                  <CartProvider>
                      <Header />
                      <main className="flex-1">
                          <Outlet /> {/* This will render the nested route's component */}
                      </main>
                      <Footer />
                  </CartProvider>
                </ProductProvider>
              </SettingsProvider>
            </LanguageProvider>
        );
    }
    ```

#### c) Components (`<Link>` and `<Image>`)

-   **`<Link>` Component**: Replace all instances of `import Link from 'next/link'` with `import { Link } from 'react-router-dom'`. The usage is very similar.
-   **`<Image>` Component**: The `next/image` component provides automatic optimization that won't be available. Replace all instances with a standard `<img>` tag. You will lose the performance benefits, so ensure images are manually optimized before upload.

#### d) Environment Variables

Next.js uses `NEXT_PUBLIC_` for client-side environment variables. In a Vite-based React app, the convention is `VITE_`.

-   Create a `.env` file in the root of your new project.
-   Rename `NEXT_PUBLIC_API_URL` to `VITE_API_URL`.
-   Access it in your code using `import.meta.env.VITE_API_URL`. You will need to update the `src/lib/products.ts` and `src/lib/categories.ts` files to use this new syntax.

## 4. Final Structure (Example)

Your new React project structure might look something like this:

```
my-react-store/
├── public/
│   └── ...
├── src/
│   ├── ai/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── layouts/
│   │   ├── RootLayout.tsx
│   │   ├── StoreLayout.tsx
│   │   └── AdminLayout.tsx
│   ├── lib/
│   ├── locales/
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── store/
│   │   └── admin/
│   ├── App.tsx         # Main router configuration
│   └── main.tsx        # Entry point, renders <App />
├── .env
├── package.json
└── vite.config.ts
```

This guide provides the necessary steps to refactor the application from Next.js to a standard React SPA, ensuring all existing functionality and UI components are preserved while adapting to a client-side rendered architecture.