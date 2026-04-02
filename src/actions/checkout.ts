"use server";

export const createCheckoutSession = async (items: any[]) => {
  if (items.length === 0) {
    return { error: "Your cart is empty" };
  }

  // Simulate a delay for order processing
  await new Promise((resolve) => setTimeout(resolve, 500));

  return { url: "/checkout/success" };
};
