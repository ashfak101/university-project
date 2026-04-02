"use server";

import { MOCK_CATEGORIES } from "@/lib/mock-data";

export const getCategories = async () => {
  return MOCK_CATEGORIES;
};
