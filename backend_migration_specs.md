# Specification for Laravel Backend Migration

This document outlines the required database schema and API endpoints for the new Laravel backend that will serve the ShopWave Next.js frontend.

## 1. Database Schema

The following tables and relationships are required. The schema is based on the original Prisma schema.

### `users` Table

Stores admin user information.

| Column          | Type                | Modifiers/Notes                           |
|-----------------|---------------------|-------------------------------------------|
| `id`            | `id()` / `uuid`     | Primary Key                               |
| `name`          | `string`            |                                           |
| `email`         | `string`            | Must be unique per `store_id`             |
| `password`      | `string`            | **Must be hashed securely (e.g., with Bcrypt)** |
| `isAdmin`       | `boolean`           | Default: `true`                           |
| `store_id`      | `foreignId`         | Foreign key referencing `store_settings.id` |
| `created_at`    | `timestamp`         |                                           |
| `updated_at`    | `timestamp`         |                                           |

### `store_settings` Table

Stores all configuration and branding for a single store.

| Column               | Type          | Modifiers/Notes                     |
|----------------------|---------------|-------------------------------------|
| `id`                 | `id()` / `uuid` | Primary Key                         |
| `storeName`          | `string`      | Unique. Used as the URL slug.       |
| `storeDescription`   | `text`        | Nullable                            |
| `storeIconUrl`       | `string`      | Nullable, for the store's icon.     |
| `contactEmail`       | `string`      | Nullable                            |
| `contactPhone`       | `string`      | Nullable                            |
| `address`            | `string`      | Nullable                            |
| `googleMapsLink`     | `string`      | Nullable                            |
| `twitter`            | `string`      | Nullable. Full URL to social media. |
| `facebook`           | `string`      | Nullable. Full URL to social media. |
| `instagram`          | `string`      | Nullable. Full URL to social media. |
| `linkedin`           | `string`      | Nullable. Full URL to social media.  |
| `created_at`         | `timestamp`   |                                     |
| `updated_at`         | `timestamp`   |                                     |

### `products` Table

Stores all product information.

| Column          | Type                | Modifiers/Notes                                     |
|-----------------|---------------------|-----------------------------------------------------|
| `id`            | `id()` / `uuid`     | Primary Key                                         |
| `name`          | `string`            |                                                     |
| `description`   | `text`              |                                                     |
| `price`         | `decimal(8, 2)`     |                                                     |
| `imageUrls`     | `json`              | Stores an array of image objects, e.g., `[{ "url": "...", "hint": "..." }]` |
| `isFeatured`    | `boolean`           | Default: `false`. To mark featured products.        |
| `store_id`      | `foreignId`         | Foreign key referencing `store_settings.id`         |
| `category_id`   | `foreignId`         | Foreign key referencing `categories.id`             |
| `subcategory_id`| `foreignId`         | Nullable. Foreign key referencing `subcategories.id`|
| `created_at`    | `timestamp`         |                                                     |
| `updated_at`    | `timestamp`         |                                                     |

### `categories` Table

Stores main product categories for a store.

| Column          | Type                | Modifiers/Notes                           |
|-----------------|---------------------|-------------------------------------------|
| `id`            | `id()` / `uuid`     | Primary Key                               |
| `name`          | `string`            |                                           |
| `store_id`      | `foreignId`         | Foreign key referencing `store_settings.id` |
| `created_at`    | `timestamp`         |                                           |
| `updated_at`    | `timestamp`         |                                           |

*Unique Constraint:* `(name, store_id)` must be unique.

### `subcategories` Table

Stores sub-categories, linked to a main category.

| Column          | Type                | Modifiers/Notes                           |
|-----------------|---------------------|-------------------------------------------|
| `id`            | `id()` / `uuid`     | Primary Key                               |
| `name`          | `string`            |                                           |
| `category_id`   | `foreignId`         | Foreign key referencing `categories.id`     |
| `created_at`    | `timestamp`         |                                           |
| `updated_at`    | `timestamp`         |                                           |

*Unique Constraint:* `(name, category_id)` must be unique.

## 2. API Endpoints

The base URL for all endpoints should be `/api`. Use Laravel's Sanctum or Passport for authentication on protected routes.

### Authentication

---

#### POST `/api/auth/login`

-   **Description:** Authenticates an admin user and returns a session token.
-   **Request Body:**
    ```json
    {
      "email": "admin@shopwave.com",
      "password": "password",
      "storeName": "shopwave"
    }
    ```
-   **Success Response (200):**
    ```json
    {
      "id": "user-id-123",
      "name": "Admin User",
      "email": "admin@shopwave.com",
      "isAdmin": true,
      "storeId": "store-id-456"
    }
    ```
-   **Error Response (401):**
    ```json
    { "message": "Invalid email or password for this store" }
    ```

#### POST `/api/auth/logout`

-   **Description:** Invalidates the user's session/token.
-   **Success Response (200):**
    ```json
    { "message": "Logged out" }
    ```

#### GET `/api/auth/user`

-   **Description:** Retrieves the currently authenticated user's data. (Protected Route)
-   **Success Response (200):**
    ```json
    {
      "id": "user-id-123",
      "name": "Admin User",
      "email": "admin@shopwave.com",
      "isAdmin": true,
      "storeId": "store-id-456"
    }
    ```
-   **Error Response (401):** `{"message": "Not authenticated"}`

#### PUT `/api/users/{id}/password`

-   **Description:** Updates the password for a specific user. (Protected Route)
-   **URL Parameter:** `id` - The ID of the user.
-   **Request Body:**
    ```json
    {
      "currentPassword": "old_password",
      "newPassword": "new_secure_password"
    }
    ```
-   **Success Response (200):** `{"message": "Password updated successfully"}`
-   **Error Response (400):** `{"message": "Invalid current password"}`

### Products

---

#### GET `/api/products`

-   **Description:** Retrieves a list of products, with filtering capabilities.
-   **Query Parameters:**
    -   `store` (string, required): The `storeName` slug.
    -   `q` (string, optional): Search query for name, description, category, subcategory.
    -   `category` (string, optional): Filter by category name.
    -   `subcategory` (string, optional): Filter by subcategory name.
-   **Success Response (200):**
    ```json
    [
      {
        "id": "prod-1",
        "name": "Aura Wireless Headphones",
        "description": "...",
        "price": 199.99,
        "imageUrls": [{ "url": "...", "hint": "..." }],
        "isFeatured": true,
        "category": "Electronics",
        "subcategory": "Audio",
        "storeId": "store-id-456"
      }
    ]
    ```

#### POST `/api/products`

-   **Description:** Creates a new product. (Protected Route)
-   **Request Body:** `Product` object data (name, description, price, imageUrls, isFeatured, category, subcategory, storeId).
-   **Success Response (201):** The newly created product object.

#### GET `/api/products/{id}`

-   **Description:** Retrieves a single product by its ID.
-   **Success Response (200):** A single product object.
-   **Error Response (404):** `{"error": "Product not found"}`

#### PUT `/api/products/{id}`

-   **Description:** Updates an existing product. (Protected Route)
-   **Request Body:** Partial or full `Product` object data.
--   **Success Response (200):** The updated product object.

#### DELETE `/api/products/{id}`

-   **Description:** Deletes a product. (Protected Route)
-   **Success Response (200):** `{"message": "Product deleted"}`

### Categories & Subcategories

---

#### GET `/api/categories`

-   **Description:** Retrieves all categories and their subcategories for a given store.
-   **Query Parameters:**
    -   `store` (string, required): The `storeName` slug.
-   **Success Response (200):**
    ```json
    [
      {
        "id": "cat-1",
        "name": "Electronics",
        "storeId": "store-id-456",
        "subcategories": [
          { "id": "sub-1", "name": "Audio" },
          { "id": "sub-2", "name": "Wearables" }
        ]
      }
    ]
    ```

#### POST `/api/categories`

-   **Description:** Creates a new main category. (Protected Route)
-   **Request Body:** `{"name": "New Category Name", "storeId": "store-id-456"}`
-   **Success Response (201):** The new category object, including an empty `subcategories` array.

#### PUT `/api/categories/{id}`

-   **Description:** Updates a main category's name. (Protected Route)
-   **Request Body:** `{"name": "Updated Category Name"}`
-   **Success Response (200):** The updated category object.

#### DELETE `/api/categories/{id}`

-   **Description:** Deletes a main category. (Protected Route)
-   **Success Response (200):** `{"message": "Category deleted"}`

#### POST `/api/categories/{id}/subcategories`

-   **Description:** Creates a new subcategory within a main category. (Protected Route)
-   **URL Parameter:** `id` - The parent category ID.
-   **Request Body:** `{"name": "New Subcategory Name"}`
-   **Success Response (201):** The parent category object, with the updated list of subcategories.

#### PUT `/api/categories/{categoryId}/subcategories/{subcategoryId}`

-   **Description:** Updates a subcategory's name. (Protected Route)
-   **Request Body:** `{"name": "Updated Subcategory Name"}`
-   **Success Response (200):** The parent category object, with the updated list of subcategories.

#### DELETE `/api/categories/{categoryId}/subcategories/{subcategoryId}`

-   **Description:** Deletes a subcategory. (Protected Route)
-   **Success Response (200):** `{"message": "Subcategory deleted"}`

### Store Settings

---

#### GET `/api/settings`

-   **Description:** Retrieves the settings for a specific store.
-   **Query Parameters:**
    -   `store` (string, required): The `storeName` slug.
-   **Success Response (200):**
    ```json
    {
      "storeName": "shopwave",
      "storeDescription": "A taste of excellence...",
      "storeIconUrl": "...",
      "contactEmail": "...",
      "contactPhone": "...",
      "address": "...",
      "googleMapsLink": "...",
      "social": {
        "twitter": "...",
        "facebook": "...",
        "instagram": "...",
        "linkedin": "..."
      }
    }
    ```

#### POST `/api/settings`

-   **Description:** Updates the settings for a store. (Protected Route)
-   **Request Body:**
    ```json
    {
      "storeId": "store-id-456",
      "storeName": "shopwave",
      "storeDescription": "A new description...",
      // ... other fields
      "social": {
        "twitter": "...",
        "facebook": "..."
      }
    }
    ```
-   **Success Response (200):** The updated settings object.
