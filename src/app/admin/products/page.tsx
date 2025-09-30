import { ProductTable } from "@/components/admin/product-table";

export default function AdminProductsPage() {
    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold mb-6">Products</h1>
            <ProductTable />
        </div>
    );
}
