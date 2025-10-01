import { CategoryManager } from "@/components/admin/category-manager";

export default function AdminCategoriesPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Categories</h1>
            <CategoryManager />
        </div>
    );
}
