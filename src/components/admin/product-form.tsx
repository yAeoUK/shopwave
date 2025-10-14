
'use client';

import * as React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Product, Category } from '@/lib/types';
import { useProducts } from '@/contexts/product-context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PlusCircle, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getAllCategories } from '@/lib/categories';
import { ChangeEvent } from 'react';
import { useTranslation, useLanguage } from '@/contexts/language-context';
import { Switch } from '../ui/switch';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(3, { message: 'Product name must be at least 3 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  price: z.coerce.number().min(0.01, { message: 'Price must be greater than 0.' }),
  category: z.string().min(1, { message: 'Category is required.' }),
  subcategory: z.string().min(1, { message: 'Subcategory is required.' }),
  isFeatured: z.boolean(),
  imageUrls: z.array(z.object({
    url: z.string().min(1, { message: 'Please upload an image.' }),
    hint: z.string().min(2, { message: 'Image hint is required.' }),
  })).min(1, { message: 'At least one image is required.' }),
});

interface ProductFormProps {
  product?: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductForm({ product, isOpen, onClose }: ProductFormProps) {
  const { addProduct, updateProduct } = useProducts();
  const { t } = useTranslation();
  const { locale } = useLanguage();
  const { toast } = useToast();
  const isEditing = !!product;
  
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = React.useState<string | undefined>(product?.category);

  React.useEffect(() => {
    async function fetchCategories() {
      try {
        const allCategories = await getAllCategories(undefined, locale);
        setCategories(allCategories);
      } catch (e: any) {
          toast({
              variant: 'destructive',
              title: 'Failed to load categories',
              description: e.message
          })
      }
    }
    if (isOpen) {
        fetchCategories();
    }
  }, [isOpen, locale, toast]);

  const subcategories = React.useMemo(() => {
    const category = categories.find(c => c.name === selectedCategory);
    return category ? category.subcategories : [];
  }, [selectedCategory, categories]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      category: '',
      subcategory: '',
      isFeatured: false,
      imageUrls: [{ url: 'https://picsum.photos/seed/new/600/400', hint: 'new product' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'imageUrls',
  });
  
  React.useEffect(() => {
    if (isOpen) {
        if (isEditing && product) {
          form.reset(product);
          setSelectedCategory(product.category);
        } else {
          form.reset({
              name: '',
              description: '',
              price: 0,
              category: '',
              subcategory: '',
              isFeatured: false,
              imageUrls: [{ url: 'https://picsum.photos/seed/new/600/400', hint: 'new product' }],
          });
          setSelectedCategory(undefined);
        }
    }
  }, [isOpen, product, isEditing, form]);

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    form.setValue('category', value);
    form.setValue('subcategory', ''); // Reset subcategory when category changes
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        form.setValue(`imageUrls.${index}.url`, base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (isEditing && product) {
      await updateProduct(product.id, values);
    } else {
      await addProduct(values);
    }
    onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? t('admin.edit_product') : t('admin.add_new_product')}</DialogTitle>
          <DialogDescription>
            {isEditing ? t('admin.update_product_details') : t('admin.fill_product_details')}
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 max-h-[80vh] overflow-y-auto pr-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('admin.name')}</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('admin.description')}</FormLabel>
                    <FormControl><Textarea {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('admin.price')}</FormLabel>
                        <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
               <div className="grid grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('admin.category')}</FormLabel>
                          <Select onValueChange={handleCategoryChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder={t('admin.select_category')} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories.map(cat => (
                                <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subcategory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('admin.subcategory')}</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                              <FormControl>
                                  <SelectTrigger>
                                      <SelectValue placeholder={t('admin.select_subcategory')} />
                                  </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                  {subcategories.map(sub => (
                                      <SelectItem key={sub.id} value={sub.name}>{sub.name}</SelectItem>
                                  ))}
                              </SelectContent>
                          </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
               </div>

                <FormField
                    control={form.control}
                    name="isFeatured"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                            <div className="space-y-0.5">
                                <FormLabel>{t('admin.featured_product')}</FormLabel>
                                <FormMessage />
                            </div>
                            <FormControl>
                                <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />
               
              <div>
                <FormLabel>{t('admin.images')}</FormLabel>
                <div className="space-y-4 mt-2">
                  {fields.map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-end">
                      <div className="grid grid-cols-2 gap-2 flex-1">
                        <FormField
                            control={form.control}
                            name={`imageUrls.${index}.url`}
                            render={({ field: urlField }) => (
                                <FormItem>
                                    <FormLabel className={cn(index !== 0 && "sr-only")}>{t('admin.image')}</FormLabel>
                                    <FormControl>
                                        <Input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={(e) => handleFileChange(e, index)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                          control={form.control}
                          name={`imageUrls.${index}.hint`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={cn(index !== 0 && "sr-only")}>{t('admin.hint')}</FormLabel>
                              <FormControl><Input {...field} placeholder={t('admin.image_hint')} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        onClick={() => remove(index)}
                        disabled={fields.length <= 1}
                        aria-label={t('admin.delete')}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ url: '', hint: '' })}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    {t('admin.add_image')}
                  </Button>
                </div>
              </div>

              <DialogFooter className='pt-4'>
                <Button type="button" variant="outline" onClick={onClose}>{t('admin.cancel')}</Button>
                <Button type="submit">
                    {form.formState.isSubmitting ? t('admin.saving') : t('admin.save_product')}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
