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

export function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newSubcategoryNames, setNewSubcategoryNames] = useState<Record<string, string>>({});
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryName, setEditingCategoryName] = useState('');
  const [editingSubcategoryId, setEditingSubcategoryId] = useState<string | null>(null);
  const [editingSubcategoryName, setEditingSubcategoryName] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'category' | 'subcategory'; id: string; name: string; parentId?: string } | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const fetchedCategories = await getAllCategories();
    setCategories(fetchedCategories);
  };

  const handleAddCategory = async () => {
    if (newCategoryName.trim()) {
      await addCategory(newCategoryName);
      setNewCategoryName('');
      fetchCategories();
    }
  };

  const handleAddSubcategory = async (categoryId: string) => {
    const subcategoryName = newSubcategoryNames[categoryId];
    if (subcategoryName && subcategoryName.trim()) {
      await addSubcategory(categoryId, subcategoryName);
      setNewSubcategoryNames({ ...newSubcategoryNames, [categoryId]: '' });
      fetchCategories();
    }
  };
  
  const handleUpdateCategory = async (categoryId: string) => {
    if (editingCategoryName.trim()) {
        await updateCategory(categoryId, editingCategoryName);
        setEditingCategoryId(null);
        setEditingCategoryName('');
        fetchCategories();
    }
  }

  const handleUpdateSubcategory = async (categoryId: string, subcategoryId: string) => {
      if (editingSubcategoryName.trim()) {
          await updateSubcategory(categoryId, subcategoryId, editingSubcategoryName);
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
    if (deleteTarget) {
      if (deleteTarget.type === 'category') {
        await deleteCategory(deleteTarget.id);
      } else if (deleteTarget.type === 'subcategory' && deleteTarget.parentId) {
        await deleteSubcategory(deleteTarget.parentId, deleteTarget.id);
      }
      fetchCategories();
      setDeleteTarget(null);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Manage Categories</CardTitle>
          <CardDescription>Add, edit, or delete categories and subcategories for your store.</CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className="flex space-x-2">
            <Input
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="New category name"
            />
            <Button onClick={handleAddCategory}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Category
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
                                <Button variant="ghost" size="icon" className='h-8 w-8' onClick={(e) => { e.stopPropagation(); startEditingCategory(category); }}><Edit className='h-4 w-4' /></Button>
                                <Button variant="ghost" size="icon" className='h-8 w-8 text-destructive' onClick={(e) => { e.stopPropagation(); setDeleteTarget({ type: 'category', id: category.id, name: category.name })}}><Trash2 className='h-4 w-4' /></Button>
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
                                    <Button variant="ghost" size="icon" className='h-8 w-8' onClick={() => startEditingSubcategory(sub)}><Edit className='h-4 w-4' /></Button>
                                    <Button variant="ghost" size="icon" className='h-8 w-8 text-destructive' onClick={() => setDeleteTarget({type: 'subcategory', id: sub.id, name: sub.name, parentId: category.id})}><Trash2 className='h-4 w-4' /></Button>
                                </div>
                            </>
                        )}
                    </div>
                  ))}
                  <div className="flex space-x-2 pt-2">
                    <Input
                      value={newSubcategoryNames[category.id] || ''}
                      onChange={(e) => setNewSubcategoryNames({ ...newSubcategoryNames, [category.id]: e.target.value })}
                      placeholder="New subcategory name"
                    />
                    <Button onClick={() => handleAddSubcategory(category.id)} size="sm">
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Subcategory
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
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the {deleteTarget?.type} &quot;{deleteTarget?.name}&quot;.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
