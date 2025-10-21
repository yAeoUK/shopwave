# ShopWave E-commerce Starter

This is a Next.js starter project for an e-commerce application, built with Firebase Studio. It features a full-stack setup with a storefront, an admin panel, and a backend powered by Next.js API Routes and Prisma.

## Running the Project

To get your development environment running, follow these steps:

1.  **Install Dependencies**: Open your terminal and run the following command to install all the necessary packages.
    ```bash
    npm install
    ```
2.  **Run the Development Server**: Now you can start the application.
    ```bash
    npm run dev
    ```

Your storefront will be available at `http://localhost:9002/shopwave`, and the admin panel will be at `http://localhost:9002/shopwave/admin`.

**Note:** The backend has been decoupled. This starter now serves as a frontend application that needs to be connected to a separate backend API (e.g., one built with Laravel) as specified in `backend_migration_specs.md`.

## Deploying to Production

When you're ready to deploy your application to a production environment, you will deploy the Next.js frontend and your Laravel backend separately.

### Frontend Deployment (Next.js)

This Next.js application is a standard Node.js application. It can be deployed to any hosting provider that supports Node.js.

1.  **Choose a Hosting Provider**:
    *   Popular choices include Vercel (recommended for Next.js), Firebase App Hosting, Netlify, or any other platform that supports Node.js.

2.  **Set Environment Variables**:
    *   On your hosting provider, you will need to set an environment variable to tell your frontend where your Laravel backend is located.
        *   `NEXT_PUBLIC_API_URL`: The public URL of your deployed Laravel application (e.g., `https://api.yourdomain.com`).

3.  **Build and Deploy**:
    *   Connect your Git repository to your hosting provider.
    *   The provider will automatically run the build command (`npm run build`) and deploy the application.

### Backend Deployment (Laravel)

Follow the standard deployment procedures for a Laravel application on your chosen hosting provider (e.g., Forge, Vapor, or a traditional server). Ensure it is publicly accessible via the URL you configured in the frontend's environment variables.
