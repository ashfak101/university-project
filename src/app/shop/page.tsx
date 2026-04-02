import { getProducts } from "@/actions/products";
import { getCategories } from "@/actions/categories";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { SectionReveal } from "@/components/animations/section-reveal";
import Link from "next/link";

interface ShopPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { search } = await searchParams;
  const productsData = await getProducts(search);
  const categoriesData = await getCategories();

  // Mapping data to UI props
  const products = productsData.map((prod: any) => ({
    id: prod.id,
    name: prod.name,
    slug: prod.slug,
    price: Number(prod.price),
    discountPrice: Number(prod.discountPrice) || undefined,
    image: prod.images?.[0] || "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2071&auto=format&fit=crop",
    category: prod.category?.name || "Uncategorized",
    rating: prod.rating || 5,
    isNew: prod.isNew || false,
  }));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <SectionReveal direction="right" className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-6">Categories</h3>
            <div className="flex flex-col gap-3">
              <Link 
                href="/shop" 
                className="text-sm font-semibold text-primary hover:underline flex items-center justify-between"
              >
                All Products
                <Badge variant="secondary" className="rounded-full">
                  {products.length}
                </Badge>
              </Link>
              {categoriesData.map((cat: any) => (
                <Link 
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center justify-between"
                >
                  {cat.name}
                  <span className="text-[10px] text-muted-foreground/50">
                    ({cat._count?.products || 0})
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6">Price Range</h3>
            <div className="space-y-4">
               {/* Simplified price filter for now */}
               <div className="flex items-center gap-2">
                 <input type="checkbox" id="range-1" className="rounded border-muted" />
                 <label htmlFor="range-1" className="text-sm font-medium text-muted-foreground">Under $50</label>
               </div>
               <div className="flex items-center gap-2">
                 <input type="checkbox" id="range-2" className="rounded border-muted" />
                 <label htmlFor="range-2" className="text-sm font-medium text-muted-foreground">$50 - $200</label>
               </div>
               <div className="flex items-center gap-2">
                 <input type="checkbox" id="range-3" className="rounded border-muted" />
                 <label htmlFor="range-3" className="text-sm font-medium text-muted-foreground">$200 - $1000</label>
               </div>
               <div className="flex items-center gap-2">
                 <input type="checkbox" id="range-4" className="rounded border-muted" />
                 <label htmlFor="range-4" className="text-sm font-medium text-muted-foreground">Over $1000</label>
               </div>
            </div>
          </div>
        </SectionReveal>

        {/* Product Grid */}
        <SectionReveal delay={0.2} className="flex-1 space-y-8">
          <div className="flex items-center justify-between pb-6 border-b">
            <h2 className="text-3xl font-black tracking-tight">Our Collection</h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Showing <span className="font-bold text-foreground">{products.length}</span> products
              </span>
              <select className="bg-transparent text-sm font-bold border-none focus:ring-0 cursor-pointer">
                <option>Sort by: Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Popularity</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product: any) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
