import { useState } from "react";
import { Search, Star, SlidersHorizontal } from "lucide-react";

const allProducts = [
  {
    id: 1,
    name: "Urban Runner Pro",
    category: "Running",
    price: 4999,
    originalPrice: 6500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=500&fit=crop&crop=center",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Classic Leather Oxford",
    category: "Formal",
    price: 6499,
    originalPrice: 8000,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&h=500&fit=crop&crop=center",
    badge: "New Arrival",
    rating: 4.9,
    reviews: 87,
  },
  {
    id: 3,
    name: "Street Flex Sneaker",
    category: "Casual",
    price: 3499,
    originalPrice: 4500,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=500&fit=crop&crop=center",
    badge: "Sale",
    rating: 4.7,
    reviews: 203,
  },
  {
    id: 4,
    name: "Desert Trek Boot",
    category: "Boots",
    price: 7999,
    originalPrice: 9500,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&h=500&fit=crop&crop=center",
    badge: "Limited",
    rating: 4.9,
    reviews: 56,
  },
  {
    id: 5,
    name: "Comfort Slip-On",
    category: "Casual",
    price: 2799,
    originalPrice: 3500,
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23be5c7?w=600&h=500&fit=crop&crop=center",
    badge: "Popular",
    rating: 4.6,
    reviews: 178,
  },
  {
    id: 6,
    name: "Sport Trainer Elite",
    category: "Sports",
    price: 5499,
    originalPrice: 7000,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=500&fit=crop&crop=center",
    badge: "New",
    rating: 4.8,
    reviews: 92,
  },
  {
    id: 7,
    name: "Khussa Heritage",
    category: "Traditional",
    price: 2499,
    originalPrice: 3200,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=500&fit=crop&crop=center",
    badge: "Heritage",
    rating: 4.9,
    reviews: 311,
  },
  {
    id: 8,
    name: "Racer Speed Lite",
    category: "Running",
    price: 4299,
    originalPrice: 5500,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&h=500&fit=crop&crop=center",
    badge: "New",
    rating: 4.7,
    reviews: 64,
  },
  {
    id: 9,
    name: "Canvas High-Top",
    category: "Casual",
    price: 2999,
    originalPrice: 3800,
    image: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&h=500&fit=crop&crop=center",
    badge: "Popular",
    rating: 4.5,
    reviews: 145,
  },
  {
    id: 10,
    name: "Executive Derby",
    category: "Formal",
    price: 8499,
    originalPrice: 10000,
    image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&h=500&fit=crop&crop=center",
    badge: "Premium",
    rating: 4.9,
    reviews: 48,
  },
  {
    id: 11,
    name: "Mountain Grip Boot",
    category: "Boots",
    price: 9499,
    originalPrice: 11500,
    image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&h=500&fit=crop&crop=center",
    badge: "Outdoor",
    rating: 4.8,
    reviews: 73,
  },
  {
    id: 12,
    name: "Court Classic",
    category: "Sports",
    price: 3799,
    originalPrice: 4800,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=500&fit=crop&crop=center",
    badge: "Trending",
    rating: 4.6,
    reviews: 189,
  },
];

const categories = ["All", "Running", "Casual", "Formal", "Boots", "Sports", "Traditional"];

const badgeColors: Record<string, string> = {
  "Best Seller": "bg-black text-white",
  "New Arrival": "bg-primary text-primary-foreground",
  "Sale": "bg-red-600 text-white",
  "Limited": "bg-amber-500 text-white",
  "Popular": "bg-blue-600 text-white",
  "New": "bg-primary text-primary-foreground",
  "Heritage": "bg-amber-700 text-white",
  "Premium": "bg-gray-800 text-white",
  "Outdoor": "bg-emerald-700 text-white",
  "Trending": "bg-purple-600 text-white",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-300"}`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">{rating}</span>
    </div>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  const filtered = allProducts
    .filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="hero-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <span className="green-badge mb-4">Full Collection</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2" data-testid="products-title">
            All Shoes
          </h1>
          <p className="text-gray-300 mt-3 text-lg">Find your perfect pair from our curated collection</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Filters Row */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search shoes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              data-testid="search-input"
            />
          </div>
          {/* Sort */}
          <div className="relative flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-border rounded-lg py-2.5 px-3 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-8"
              data-testid="sort-select"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-foreground text-background"
                  : "bg-card border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
              data-testid={`category-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-6">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No products found for your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <div key={product.id} className="product-card" data-testid={`product-card-${product.id}`}>
                <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full ${badgeColors[product.badge] || "bg-black text-white"}`}>
                    {product.badge}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-primary font-medium uppercase tracking-wider mb-0.5">{product.category}</p>
                  <h3 className="font-semibold text-foreground leading-tight mb-1.5">{product.name}</h3>
                  <StarRating rating={product.rating} />
                  <p className="text-xs text-muted-foreground mt-0.5 mb-3">{product.reviews} reviews</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base font-bold text-foreground">PKR {product.price.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground line-through">PKR {product.originalPrice.toLocaleString()}</p>
                    </div>
                    <button
                      className="btn-green text-xs px-3 py-2"
                      data-testid={`buy-btn-${product.id}`}
                      onClick={() => alert(`Added "${product.name}" to cart!`)}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
