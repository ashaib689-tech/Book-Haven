import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Search, ShoppingCart, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-bookstore.jpg";
import featureSearch from "@/assets/feature-search.jpg";
import featurePurchase from "@/assets/feature-purchase.jpg";
import featureRecommendations from "@/assets/feature-recommendations.jpg";

const Home = () => {
  const features = [
    {
      icon: Search,
      title: "Smart Search",
      description: "Find your next favorite book with advanced search filters and recommendations.",
      image: featureSearch,
    },
    {
      icon: ShoppingCart,
      title: "Easy Purchasing",
      description: "Secure checkout with multiple payment options and fast delivery.",
      image: featurePurchase,
    },
    {
      icon: Star,
      title: "Personalized Recommendations",
      description: "Get book suggestions tailored to your reading preferences and history.",
      image: featureRecommendations,
    },
  ];

  const stats = [
    { icon: BookOpen, value: "10K+", label: "Books Available" },
    { icon: Search, value: "50K+", label: "Searches Daily" },
    { icon: ShoppingCart, value: "98%", label: "Satisfaction Rate" },
    { icon: Star, value: "4.9", label: "Average Rating" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-background z-0" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Discover Your Next{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Great Read
                </span>{" "}
                Today
              </h1>
              <p className="text-lg text-muted-foreground">
                Browse thousands of books, get personalized recommendations, and enjoy seamless shopping 
                with BookHaven - your ultimate online bookstore.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/dashboard">
                  <Button variant="hero" size="lg" className="text-lg">
                    Browse Books
                  </Button>
                </Link>
                <Link to="/features">
                  <Button variant="outline" size="lg" className="text-lg">
                    Explore Features
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-2xl opacity-20" />
              <img
                src={heroImage}
                alt="Cozy bookstore interior with wooden shelves"
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="border-none shadow-none bg-transparent">
                <CardContent className="pt-6 text-center space-y-2">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">
              Everything You Need for{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Book Shopping
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful features to help you discover, purchase, and enjoy your favorite books
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-border/50 overflow-hidden"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Reading?</h2>
          <p className="text-lg max-w-2xl mx-auto text-white/90">
            Join thousands of book lovers who trust BookHaven for their reading journey
          </p>
          <Link to="/dashboard">
            <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90 border-white">
              Browse Our Collection
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
