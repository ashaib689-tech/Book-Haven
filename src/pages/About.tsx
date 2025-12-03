import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">
                About{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  BookHaven
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                We're passionate about connecting readers with the books they love through
                an exceptional online shopping experience.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-border/50">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To make quality books accessible to everyone through a curated collection
                    and seamless shopping experience.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">Our Community</h3>
                  <p className="text-muted-foreground">
                    Join thousands of book lovers who trust BookHaven for their reading journey.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">Our Values</h3>
                  <p className="text-muted-foreground">
                    Quality curation, customer satisfaction, and fostering a love for reading in every interaction.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-center">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  BookHaven was founded in 2023 by a team of passionate readers who believed that finding
                  and purchasing great books should be as enjoyable as reading them. We noticed that many
                  online bookstores lacked the personal touch and curated experience of traditional bookshops.
                </p>
                <p>
                  We created BookHaven to bridge this gap - combining the convenience of online shopping
                  with personalized recommendations, detailed book information, and a user-friendly interface.
                  Our platform makes it easy to discover your next favorite read, whether you're into fiction,
                  non-fiction, classics, or contemporary bestsellers.
                </p>
                <p>
                  Today, we're proud to serve a growing community of book enthusiasts who appreciate our
                  carefully curated collection and exceptional service. Our goal is to become the go-to
                  destination for readers seeking quality books and a superior shopping experience.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
