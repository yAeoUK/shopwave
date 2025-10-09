# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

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
