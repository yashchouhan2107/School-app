import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { GraduationCap, Plus, School, BookOpen, Users, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

const Index = () => {
  const features = [
    {
      icon: School,
      title: "School Directory",
      description: "Browse through our comprehensive database of educational institutions"
    },
    {
      icon: Plus,
      title: "Add Schools",
      description: "Contribute to our community by adding new schools to the directory"
    },
    {
      icon: MapPin,
      title: "Location-based Search",
      description: "Find schools near you with our location-based search functionality"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Built by educators, for educators and students seeking quality education"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Educational hero background" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary-glow/20" />
        </div>
        
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <GraduationCap className="h-16 w-16 text-primary mr-4" />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                EduVista Directory
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Your comprehensive platform for discovering and connecting with educational institutions. 
              Find the perfect school for your educational journey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary text-white px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Link to="/schools" className="flex items-center gap-2">
                  <School className="h-5 w-5" />
                  Browse Schools
                </Link>
              </Button>
              
              <Button 
                asChild 
                variant="outline" 
                size="lg"
                className="border-primary/30 hover:bg-primary/5 px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
              >
                <Link to="/add-school" className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Add Your School
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background/50 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose EduVista?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're dedicated to making educational discovery simple, comprehensive, and accessible for everyone.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-0 bg-card/50 backdrop-blur">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join our community of educators and students. Start exploring schools or contribute by adding institutions to our growing directory.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg"
                className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary text-white px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300"
              >
                <Link to="/schools" className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Explore Schools Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 backdrop-blur border-t py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="h-6 w-6 text-primary mr-2" />
            <span className="text-lg font-semibold">EduVista Directory</span>
          </div>
          <p className="text-muted-foreground">
            Connecting students and educators with quality educational institutions worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
