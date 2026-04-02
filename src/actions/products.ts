"use server";
import { MOCK_PRODUCTS } from "@/lib/mock-data";

export const getFeaturedProducts = async () => {
  return MOCK_PRODUCTS.filter(p => p.isNew || p.id === "6");
};

export const getProducts = async (search?: string) => {
  if (search) {
    return MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) || 
      p.category.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  return MOCK_PRODUCTS;
};

export const getProductsByCategory = async (slug: string) => {
  return MOCK_PRODUCTS.filter((p: any) => p.category.slug === slug);
};

export const getProductBySlug = async (slug: string) => {
  return MOCK_PRODUCTS.find((p) => p.slug === slug) || null;
};
