import { Link } from "wouter";
import { ArrowRight, Heart, Award, Users, MapPin } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    desc: "Every pair is crafted with passion and attention to detail, reflecting the pride of Pakistani artisanship.",
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    desc: "We use only the finest materials — genuine leather, durable soles, and precision stitching.",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "We support local craftsmen and artisans across Pakistan, creating jobs and preserving traditions.",
  },
  {
    icon: MapPin,
    title: "Proudly Pakistani",
    desc: "Rooted in Lahore, we design shoes that carry the spirit of Pakistan to the world.",
  },
];

const milestones = [
  { year: "2018", event: "Founded in Lahore with a vision to modernize Pakistani footwear" },
  { year: "2019", event: "Launched our first flagship collection — 50 unique styles" },
  { year: "2021", event: "Expanded to 10 cities across Pakistan with 5,000+ customers" },
  { year: "2023", event: "Reached 10,000+ happy customers, earning a 4.8 star rating" },
  { year: "2024", event: "Launched our premium Heritage Collection celebrating traditional craft" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <span className="green-badge mb-4">Our Story</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2" data-testid="about-title">
            About Lets Step
          </h1>
          <p className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto">
            Born in the heart of Pakistan, built for the world
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="green-badge mb-4">Who We Are</span>
              <h2 className="section-title mt-3 mb-6">
                Premium Footwear,<br />
                <span className="brand-green">Pakistani Pride</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Lets Step was founded in 2018 with a single bold mission: to create world-class footwear that doesn't ask you to compromise — on style, on quality, or on price.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                We believe every Pakistani deserves shoes they're proud to wear — whether it's heading to the office, meeting friends at a dhaba, or stepping out for a late-night chai.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Our shoes are designed by local designers who understand the culture, built by skilled craftsmen who care about their work, and priced for real people.
              </p>
              <Link href="/products">
                <button className="btn-primary flex items-center gap-2" data-testid="about-shop-btn">
                  Shop the Collection
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1556906781-9a412961a6b1?w=700&h=500&fit=crop&crop=center"
                  alt="Shoemaking craftsmanship"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-5 shadow-lg">
                <p className="text-3xl font-bold text-foreground">10K+</p>
                <p className="text-muted-foreground text-sm">Happy Customers</p>
              </div>
              <div className="absolute -top-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-4 shadow-lg">
                <p className="text-2xl font-bold">4.8★</p>
                <p className="text-xs opacity-80">Avg Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="green-badge mb-3">What We Stand For</span>
            <h2 className="section-title mt-3">Our Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-background rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-md transition-all duration-200"
                data-testid={`value-card-${i}`}
              >
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="green-badge mb-3">Our Journey</span>
            <h2 className="section-title mt-3">How We Got Here</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-6 mb-8 relative" data-testid={`milestone-${i}`}>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {m.year.slice(2)}
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-px flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-primary font-semibold text-sm mb-1">{m.year}</p>
                  <p className="text-foreground">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Quote */}
      <section className="py-16 hero-gradient relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-2xl mx-auto">
            <p className="text-4xl text-gray-400 mb-4">"</p>
            <p className="text-white text-xl md:text-2xl font-light leading-relaxed italic">
              We don't just make shoes. We make the first impression, the confident stride, and the comfortable journey — all in one pair.
            </p>
            <p className="text-primary font-semibold mt-6">— Lets Step Founding Team, Lahore</p>
          </div>
        </div>
      </section>
    </div>
  );
}
