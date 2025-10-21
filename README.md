# ShopWave E-commerce Starter

This is a Next.js starter project for an e-commerce application, built with Firebase Studio. It features a full-stack setup with a storefront, an admin panel, and a backend powered by Next.js API Routes and Prisma.

## Running the Project

To get your development environment running, follow these steps:

1.  **Install Dependencies**: Open your terminal and run the following command to install all the necessary packages.
    ```bash
    npm install
    ```

2.  **Apply Database Migrations**: This project uses Prisma with a SQLite database for local development. The following command will create the database file and set up the tables based on the schema defined in `prisma/schema.prisma`.
    ```bash
    npx prisma migrate dev
    ```

3.  **Seed the Database**: To populate your new database with an initial admin user and store settings, run the seed script.
    ```bash
    npm run db:seed
    ```

4.  **Run the Development Server**: Now you can start the application.
    ```bash
    npm run dev
    ```

Your storefront will be available at `http://localhost:9002/shopwave`, and the admin panel will be at `http://localhost:9002/shopwave/admin`.

## Database

This project uses Prisma with a SQLite database for local development. The database file is located at `prisma/dev.db`.

### Modifying the Database Schema

If you want to add or change tables (models) or columns (fields) in the database, follow these steps:

1.  **Edit the Schema File**: Open `prisma/schema.prisma` and make your desired changes. For example, you could add a new field to the `Product` model or create an entirely new model.

2.  **Run a Database Migration**: After saving your schema changes, run the following command in your terminal. This command will create a new SQL migration file that records your schema changes and apply it to your database.

    ```bash
    npx prisma migrate dev --name your-migration-name
    ```

    Replace `your-migration-name` with a descriptive name for your changes (e.g., `add-product-stock-field`).

3.  **Prisma Client is Updated**: The `prisma migrate dev` command also automatically runs `prisma generate`, which updates the Prisma Client (`@prisma/client`) to include your new models and fields. You can now use them in your API routes and backend code.

That's it! Your database and your type-safe client are now in sync with your new schema.

## Deploying to Production

When you're ready to deploy your application to a production environment, you must switch from the local SQLite database to a managed cloud database provider. Using SQLite in production is not recommended as it can lead to data loss and performance issues.

Follow these steps to configure your project for production:

1.  **Set Up a Cloud Database**:
    *   Choose a cloud database provider that is supported by Prisma (e.g., PostgreSQL or MySQL). Popular options include Supabase, Neon, PlanetScale, or AWS RDS.
    *   Create a new database instance on your chosen platform.
    *   You will receive a **Database Connection URL** (often called `DATABASE_URL`). This URL contains the credentials to connect to your database.

2.  **Configure Prisma for a Production Database**:
    *   Open `prisma/schema.prisma`.
    *   Change the `datasource` block from `sqlite` to your chosen provider (`postgresql` or `mysql`).

    For example, if you chose a PostgreSQL provider:
    ```prisma
    datasource db {
      provider = "postgresql" // or "mysql"
      url      = env("DATABASE_URL")
    }
    ```

3.  **Set Environment Variables**:
    *   On your hosting provider (like Firebase App Hosting, Vercel, or Netlify), set the following environment variables:
        *   `DATABASE_URL`: The full connection URL you got from your cloud database provider.
        *   `ROOT_URL`: The public URL of your deployed application (e.g., `https://your-app-name.web.app`).

4.  **Run Production Migrations**:
    *   Before you deploy, or as part of your deployment process, you need to apply your database migrations to the production database. Run the following command:
    ```bash
    npx prisma migrate deploy
    ```
    This command applies all existing migration files to your production database without generating new ones.

5.  **Build and Deploy**:
    *   Run the production build command:
    ```bash
    npm run build
    ```
    *   Deploy the output to your hosting provider.

After these steps, your application will be running in production mode, connected to a robust and persistent cloud database.
