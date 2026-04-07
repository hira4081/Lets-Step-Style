import { Link } from "wouter";
import { ArrowRight, Star, Truck, Shield, RefreshCw } from "lucide-react";

const featuredProducts = [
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
];

const features = [
  { icon: Truck, title: "Free Delivery", desc: "On orders above PKR 3,000" },
  { icon: Shield, title: "Quality Assured", desc: "100% genuine products" },
  { icon: RefreshCw, title: "Easy Returns", desc: "7-day hassle-free returns" },
  { icon: Star, title: "Top Rated", desc: "Loved by 10,000+ customers" },
];

const badgeColors: Record<string, string> = {
  "Best Seller": "bg-black text-white",
  "New Arrival": "bg-primary text-primary-foreground",
  "Sale": "bg-red-600 text-white",
  "Limited": "bg-amber-500 text-white",
  "Popular": "bg-blue-600 text-white",
  "New": "bg-primary text-primary-foreground",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-300"}`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">{rating}</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-gradient min-h-[90vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl">
            <div className="green-badge mb-6 animate-fade-up" data-testid="hero-badge">
              <span className="text-primary">✦</span>
              <span className="ml-1">Pakistan's Premier Shoe Brand</span>
            </div>
            <h1
              className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight animate-fade-up animate-fade-up-delay-1"
              data-testid="hero-title"
            >
              Lets <span className="text-primary">Step</span>
            </h1>
            <p
              className="text-2xl md:text-3xl text-gray-300 mt-3 font-light animate-fade-up animate-fade-up-delay-2"
              data-testid="hero-tagline"
            >
              Step into Style
            </p>
            <p
              className="text-gray-400 text-lg mt-6 max-w-xl animate-fade-up animate-fade-up-delay-3"
              data-testid="hero-description"
            >
              Discover premium footwear crafted for the modern Pakistani — where comfort meets bold design, at prices that make sense.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-10 animate-fade-up animate-fade-up-delay-4">
              <Link href="/products">
                <button className="btn-green flex items-center gap-2 text-base" data-testid="hero-shop-btn">
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/about">
                <button className="btn-outline border-gray-600 text-gray-300 hover:bg-white hover:text-black text-base" data-testid="hero-learn-btn">
                  Our Story
                </button>
              </Link>
            </div>
            <div className="flex items-center gap-8 mt-14">
              <div>
                <p className="text-white text-2xl font-bold">10K+</p>
                <p className="text-gray-400 text-sm">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-gray-700" />
              <div>
                <p className="text-white text-2xl font-bold">50+</p>
                <p className="text-gray-400 text-sm">Shoe Styles</p>
              </div>
              <div className="w-px h-10 bg-gray-700" />
              <div>
                <p className="text-white text-2xl font-bold">4.8★</p>
                <p className="text-gray-400 text-sm">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 w-full h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Features */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-3" data-testid={`feature-${i}`}>
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <span className="green-badge mb-3">Featured Collection</span>
              <h2 className="section-title mt-2" data-testid="featured-title">Our Top Picks</h2>
              <p className="section-subtitle">Handpicked styles that define the season</p>
            </div>
            <Link href="/products">
              <button className="btn-outline mt-6 md:mt-0 flex items-center gap-2 text-sm" data-testid="view-all-btn">
                View All
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <div key={product.id} className="product-card" data-testid={`product-card-${product.id}`}>
                <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${badgeColors[product.badge] || "bg-black text-white"}`}>
                    {product.badge}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">{product.category}</p>
                  <h3 className="font-semibold text-foreground text-lg leading-tight">{product.name}</h3>
                  <div className="mt-1.5 mb-3">
                    <StarRating rating={product.rating} />
                    <p className="text-xs text-muted-foreground mt-0.5">{product.reviews} reviews</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-foreground">PKR {product.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground line-through ml-2">PKR {product.originalPrice.toLocaleString()}</span>
                    </div>
                    <button
                      className="btn-green text-sm px-4 py-2"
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
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Step Up?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
            Explore our full collection and find the perfect pair for every occasion.
          </p>
          <Link href="/products">
            <button className="btn-green text-base flex items-center gap-2 mx-auto" data-testid="cta-shop-btn">
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
