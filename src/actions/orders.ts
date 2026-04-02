"use server";
import { MOCK_ORDERS } from "@/lib/mock-data";

export const getOrders = async () => {
  return MOCK_ORDERS;
};
