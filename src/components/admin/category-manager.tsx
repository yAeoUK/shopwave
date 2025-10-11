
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
import { useParams } from 'next/navigation';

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

  const fetchCategories = async () => {
    if (!storeName) return;
    const fetchedCategories = await getAllCategories(storeName);
    setCategories(fetchedCategories);
  };

  useEffect(() => {
    fetchCategories();
  }, [storeName]);

  const handleAddCategory = async () => {
    if (newCategoryName.trim() && user?.storeId) {
      await addCategory(newCategoryName, user.storeId);
      setNewCategoryName('');
      fetchCategories();
    }
  };

  const handleAddSubcategory = async (categoryId: string) => {
    const subcategoryName = newSubcategoryNames[categoryId];
    if (subcategoryName && subcategoryName.trim() && user?.storeId) {
      await addSubcategory(categoryId, subcategoryName, user.storeId);
      setNewSubcategoryNames({ ...newSubcategoryNames, [categoryId]: '' });
      fetchCategories();
    }
  };
  
  const handleUpdateCategory = async (categoryId: string) => {
    if (editingCategoryName.trim() && user?.storeId) {
        await updateCategory(categoryId, editingCategoryName, user.storeId);
        setEditingCategoryId(null);
        setEditingCategoryName('');
        fetchCategories();
    }
  }

  const handleUpdateSubcategory = async (categoryId: string, subcategoryId: string) => {
      if (editingSubcategoryName.trim() && user?.storeId) {
          await updateSubcategory(categoryId, subcategoryId, editingSubcategoryName, user.storeId);
          setEditingSubcategoryId(null);
          setEditingSubcategoryName('');
          fetchCategories();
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
      if (deleteTarget.type === 'category') {
        await deleteCategory(deleteTarget.id, user.storeId);
      } else if (deleteTarget.type === 'subcategory' && deleteTarget.parentId) {
        await deleteSubcategory(deleteTarget.parentId, deleteTarget.id, user.storeId);
      }
      fetchCategories();
      setDeleteTarget(null);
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
