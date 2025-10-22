# ShopWave E-commerce Starter (Decoupled Frontend)

This is a Next.js project for an e-commerce application frontend. The backend has been fully decoupled and is intended to be provided by a separate API, such as one built with Laravel. This repository contains only the frontend code.

**NOTE:** This project was originally built with Next.js. For instructions on how to migrate this to a standard React SPA (Single-Page Application), please see the detailed guide in `react_migration_specs.md`.

## Backend Specification

All requirements for the backend, including database schema and API endpoints, are detailed in the `backend_migration_specs.md` file. This document should be provided to the backend developer (or AI) to build a compatible API.

## Getting Started (for Next.js Frontend)

To run the Next.js frontend in a development environment, follow these steps:

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Run the Development Server**: Before running, you must have the Laravel (or other) backend running and specify its URL in an environment variable. Create a `.env.local` file in the root of the project and add the following line:
    ```
    NEXT_PUBLIC_API_URL=http://localhost:8000
    ```
    Replace `http://localhost:8000` with the actual URL of your local backend server.

    Now, start the Next.js development server:
    ```bash
    npm run dev
    ```

Your storefront will be available at `http://localhost:9002/shopwave`, and the admin panel at `http://localhost:9002/shopwave/admin`.

## Deploying to Production

When you're ready to deploy your application to a production environment, you will deploy the Next.js frontend and your Laravel backend separately.

### Frontend Deployment (Next.js)

This Next.js application is a standard Node.js application. It can be deployed to any hosting provider that supports Node.js.

1.  **Choose a Hosting Provider**:
    *   Popular choices include Vercel (recommended for Next.js), Firebase App Hosting, or Netlify.

2.  **Set Environment Variables**:
    *   On your hosting provider's dashboard, you will need to set an environment variable to tell your frontend where your Laravel backend is located.
        *   `NEXT_PUBLIC_API_URL`: The public URL of your deployed Laravel application (e.g., `https://api.yourdomain.com`).

3.  **Build and Deploy**:
    *   Connect your Git repository to your hosting provider.
    *   The provider will automatically run the build command (`npm run build`) and deploy the application.

### Backend Deployment (Laravel)

Follow the standard deployment procedures for a Laravel application on your chosen hosting provider (e.g., Forge, Vapor, or a traditional server). Ensure it is publicly accessible via the URL you configured in the frontend's environment variables.
