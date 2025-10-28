
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { PlusCircle, Trash2, Edit, Save, X } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  getAllCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  addSubcategory,
  updateSubcategory,
  deleteSubcategory,
} from '@/lib/categories';
import type { Category } from '@/lib/types';
import { useTranslation } from '@/contexts/language-context';
import { useAuth } from '@/contexts/auth-context';
import { useParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';

export function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newSubcategoryNames, setNewSubcategoryNames] = useState<Record<string, string>>({});
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryName, setEditingCategoryName] = useState('');
  const [editingSubcategoryId, setEditingSubcategoryId] = useState<string | null>(null);
  const [editingSubcategoryName, setEditingSubcategoryName] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'category' | 'subcategory'; id: string; name: string; parentId?: string } | null>(null);
  const { t } = useTranslation();
  const { user } = useAuth();
  const params = useParams();
  const storeName = params.store_name as string;
  const { toast } = useToast();
  const { locale } = useLanguage();

  const fetchCategories = async () => {
    if (!storeName) return;
    try {
      const fetchedCategories = await getAllCategories(storeName, locale);
      setCategories(fetchedCategories);
    } catch (e: any) {
        toast({
            variant: "destructive",
            title: "Failed to load categories",
            description: e.message || "There was a problem fetching category data.",
        });
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [storeName, locale]);

  const handleAddCategory = async () => {
    if (newCategoryName.trim() && user?.storeId) {
      try {
        await addCategory(newCategoryName, user.storeId, locale);
        setNewCategoryName('');
        fetchCategories();
        toast({ title: "Category added", description: `"${newCategoryName}" has been created.` });
      } catch (e: any) {
        toast({
            variant: "destructive",
            title: "Failed to add category",
            description: e.message || "An unexpected error occurred.",
        });
      }
    }
  };

  const handleAddSubcategory = async (categoryId: string) => {
    const subcategoryName = newSubcategoryNames[categoryId];
    if (subcategoryName && subcategoryName.trim() && user?.storeId) {
      try {
        await addSubcategory(categoryId, subcategoryName, user.storeId, locale);
        setNewSubcategoryNames({ ...newSubcategoryNames, [categoryId]: '' });
        fetchCategories();
        toast({ title: "Subcategory added", description: `"${subcategoryName}" has been created.` });
      } catch (e: any) {
        toast({
            variant: "destructive",
            title: "Failed to add subcategory",
            description: e.message || "An unexpected error occurred.",
        });
      }
    }
  };
  
  const handleUpdateCategory = async (categoryId: string) => {
    if (editingCategoryName.trim() && user?.storeId) {
      try {
        await updateCategory(categoryId, editingCategoryName, user.storeId, locale);
        setEditingCategoryId(null);
        setEditingCategoryName('');
        fetchCategories();
        toast({ title: "Category updated" });
      } catch (e: any) {
        toast({
            variant: "destructive",
            title: "Failed to update category",
            description: e.message || "An unexpected error occurred.",
        });
      }
    }
  }

  const handleUpdateSubcategory = async (categoryId: string, subcategoryId: string) => {
      if (editingSubcategoryName.trim() && user?.storeId) {
        try {
          await updateSubcategory(categoryId, subcategoryId, editingSubcategoryName, user.storeId, locale);
          setEditingSubcategoryId(null);
          setEditingSubcategoryName('');
          fetchCategories();
          toast({ title: "Subcategory updated" });
        } catch (e: any) {
            toast({
                variant: "destructive",
                title: "Failed to update subcategory",
                description: e.message || "An unexpected error occurred.",
            });
        }
      }
  }
  
  const startEditingCategory = (category: Category) => {
    setEditingCategoryId(category.id);
    setEditingCategoryName(category.name);
    setEditingSubcategoryId(null);
  }

  const startEditingSubcategory = (subcategory: {id: string, name: string}) => {
    setEditingSubcategoryId(subcategory.id);
    setEditingSubcategoryName(subcategory.name);
    setEditingCategoryId(null);
  }

  const handleDelete = async () => {
    if (deleteTarget && user?.storeId) {
      try {
        if (deleteTarget.type === 'category') {
          await deleteCategory(deleteTarget.id, user.storeId, locale);
        } else if (deleteTarget.type === 'subcategory' && deleteTarget.parentId) {
          await deleteSubcategory(deleteTarget.parentId, deleteTarget.id, user.storeId, locale);
        }
        fetchCategories();
        setDeleteTarget(null);
        toast({ title: `${deleteTarget.type.charAt(0).toUpperCase() + deleteTarget.type.slice(1)} deleted` });
      } catch (e: any) {
        toast({
            variant: "destructive",
            title: `Failed to delete ${deleteTarget.type}`,
            description: e.message || "An unexpected error occurred.",
        });
      }
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{t('admin.manage_categories')}</CardTitle>
          <CardDescription>{t('admin.manage_categories_desc')}</CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className="flex space-x-2">
            <Input
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder={t('admin.new_category_name')}
            />
            <Button onClick={handleAddCategory}>
              <PlusCircle className="mr-2 h-4 w-4" /> {t('admin.add_category')}
            </Button>
          </div>

          <Accordion type="multiple" className="w-full">
            {categories.map((category) => (
              <AccordionItem value={category.id} key={category.id}>
                <AccordionTrigger>
                    {editingCategoryId === category.id ? (
                        <div className="flex items-center gap-2 w-full pr-8">
                            <Input value={editingCategoryName} onChange={e => setEditingCategoryName(e.target.value)} className='h-8' />
                            <Button size="icon" className='h-8 w-8' onClick={() => handleUpdateCategory(category.id)}><Save className='h-4 w-4' /></Button>
                            <Button size="icon" variant="ghost" className='h-8 w-8' onClick={() => setEditingCategoryId(null)}><X className='h-4 w-4' /></Button>
                        </div>
                    ) : (
                        <div className='flex items-center justify-between w-full'>
                            <span className='font-semibold'>{category.name}</span>
                            <div className='space-x-2 pr-2'>
                                <Button variant="ghost" size="icon" className='h-8 w-8' aria-label={t('admin.edit')} onClick={(e) => { e.stopPropagation(); startEditingCategory(category); }}><Edit className='h-4 w-4' /></Button>
                                <Button variant="ghost" size="icon" className='h-8 w-8 text-destructive' aria-label={t('admin.delete')} onClick={(e) => { e.stopPropagation(); setDeleteTarget({ type: 'category', id: category.id, name: category.name })}}><Trash2 className='h-4 w-4' /></Button>
                            </div>
                        </div>
                    )}
                </AccordionTrigger>
                <AccordionContent className='pl-6 space-y-4'>
                  {category.subcategories.map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between">
                         {editingSubcategoryId === sub.id ? (
                            <div className="flex items-center gap-2 w-full">
                                <Input value={editingSubcategoryName} onChange={e => setEditingSubcategoryName(e.target.value)} className='h-8' />
                                <Button size="icon" className='h-8 w-8' onClick={() => handleUpdateSubcategory(category.id, sub.id)}><Save className='h-4 w-4' /></Button>
                                <Button size="icon" variant="ghost" className='h-8 w-8' onClick={() => setEditingSubcategoryId(null)}><X className='h-4 w-4' /></Button>
                            </div>
                        ) : (
                            <>
                                <p>{sub.name}</p>
                                <div className='space-x-2'>
                                    <Button variant="ghost" size="icon" className='h-8 w-8' aria-label={t('admin.edit')} onClick={() => startEditingSubcategory(sub)}><Edit className='h-4 w-4' /></Button>
                                    <Button variant="ghost" size="icon" className='h-8 w-8 text-destructive' aria-label={t('admin.delete')} onClick={() => setDeleteTarget({type: 'subcategory', id: sub.id, name: sub.name, parentId: category.id})}><Trash2 className='h-4 w-4' /></Button>
                                </div>
                            </>
                        )}
                    </div>
                  ))}
                  <div className="flex space-x-2 pt-2">
                    <Input
                      value={newSubcategoryNames[category.id] || ''}
                      onChange={(e) => setNewSubcategoryNames({ ...newSubcategoryNames, [category.id]: e.target.value })}
                      placeholder={t('admin.new_subcategory_name')}
                    />
                    <Button onClick={() => handleAddSubcategory(category.id)} size="sm">
                      <PlusCircle className="mr-2 h-4 w-4" /> {t('admin.add_subcategory')}
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.are_you_sure')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.cannot_be_undone', { type: deleteTarget?.type || '', name: deleteTarget?.name || '' })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('admin.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              {t('admin.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
