
'use client';

import { ProductTable } from "@/components/admin/product-table";
import { useTranslation } from "@/contexts/language-context";

export default function AdminProductsPage() {
    const { t } = useTranslation();
    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold mb-6">{t('admin.products')}</h1>
            <ProductTable />
        </div>
    );
}
