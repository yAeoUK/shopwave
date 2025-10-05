
'use client';

import { CategoryManager } from "@/components/admin/category-manager";
import { useTranslation } from "@/contexts/language-context";

export default function AdminCategoriesPage() {
    const { t } = useTranslation();
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">{t('admin.categories')}</h1>
            <CategoryManager />
        </div>
    );
}
