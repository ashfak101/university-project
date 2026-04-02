"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShoppingBag } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CheckoutSuccessPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    setIsMounted(true);
    setOrderId("71829465".split("").sort(() => Math.random() - 0.5).join(""));
  }, []);

  return (
    <div className="container mx-auto px-4 py-20 md:py-32 flex flex-col items-center text-center">
      <div className="max-w-2xl space-y-8">
        <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
          <CheckCircle2 className="h-16 w-16 text-primary" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl font-black tracking-tight tracking-tighter">Order Confirmed!</h1>
          <p className="text-xl text-muted-foreground font-medium">
            Thank you for your purchase. We've received your order and are preparing it for shipment. 
            A confirmation email has been sent to your inbox.
          </p>
        </div>

        <div className="bg-muted/50 p-8 rounded-3xl border border-border/50 text-left space-y-4">
          <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-muted-foreground">
            <span>Order Number</span>
            <span className="text-foreground">#ORD-{isMounted ? orderId : "..."}</span>
          </div>
          <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-muted-foreground">
            <span>Estimated Delivery</span>
            <span className="text-foreground">3-5 Business Days</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "rounded-full px-8 h-14 text-lg font-black"
            )}
          >
            Continue Shopping
          </Link>
          <Link
            href="/orders"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full px-8 h-14 text-lg font-black gap-2 shadow-xl"
            )}
          >
            View Order Status
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
