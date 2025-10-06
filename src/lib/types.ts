
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrls: { url: string; hint: string }[];
  category: string;
  subcategory: string;
  isFeatured: boolean;
};

export type CartItem = {
  id: string;
  quantity: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
};

export type Category = {
  id: string;
  name: string;
  subcategories: { id: string; name: string }[];
};
