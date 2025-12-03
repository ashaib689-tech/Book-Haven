import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ShoppingCart, Star, BookMarked, Truck, CreditCard } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Search,
      title: "Advanced Search",
      description: "Find books by title, author, genre, ISBN, or keywords with our powerful search engine.",
      benefits: [
        "Filter by genre, price, and publication date",
        "Autocomplete suggestions as you type",
        "Search history for quick access"
      ]
    },
    {
      icon: Star,
      title: "Personalized Recommendations",
      description: "Get book suggestions tailored to your reading preferences and browsing history.",
      benefits: [
        "AI-powered recommendation engine",
        "Similar books based on your purchases",
        "Curated lists by our book experts"
      ]
    },
    {
      icon: ShoppingCart,
      title: "Easy Shopping Cart",
      description: "Add books to your cart and checkout seamlessly with a few clicks.",
      benefits: [
        "Save items for later",
        "Apply discount codes easily",
        "Real-time price updates"
      ]
    },
    {
      icon: BookMarked,
      title: "Reading Lists & Wishlist",
      description: "Create custom reading lists and wishlists to organize your book collection.",
      benefits: [
        "Organize books by category",
        "Share lists with friends",
        "Get notified on price drops"
      ]
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Multiple shipping options to get your books quickly and safely.",
      benefits: [
        "Free shipping on orders over $50",
        "Express delivery available",
        "Track your order in real-time"
      ]
    },
    {
      icon: CreditCard,
      title: "Secure Checkout",
      description: "Shop with confidence using our secure payment gateway.",
      benefits: [
        "Multiple payment methods accepted",
        "Encrypted transactions",
        "Easy returns and refunds"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">
                Powerful Features for{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Book Lovers
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Everything you need to discover, purchase, and enjoy your favorite books
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="border-border/50 hover:shadow-lg transition-all">
                  <CardContent className="pt-6 space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Explore Our Collection?
              </h2>
              <p className="text-lg text-muted-foreground">
                Start browsing thousands of books and experience the BookHaven difference
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Features;
