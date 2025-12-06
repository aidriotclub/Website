import { Link } from "react-router-dom";
import { ArrowRight, Users, Trophy, Calendar, BookOpen, Zap, Target, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CountdownTimer from "@/components/CountdownTimer";
import heroImage from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";

const Index = () => {
  // Set next event date (example: 30 days from now)
  const nextEventDate = new Date();
  nextEventDate.setDate(nextEventDate.getDate() + 30);

  const features = [
    {
      icon: Trophy,
      title: "Technical Events",
      description: "Compete in coding contests, hackathons, and tech challenges",
      color: "text-blue-400"
    },
    {
      icon: BookOpen,
      title: "Workshops",
      description: "Learn from industry experts and enhance your skills",
      color: "text-blue-400"
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with like-minded tech enthusiasts and innovators",
      color: "text-blue-400"
    },
    {
      icon: Target,
      title: "Non Technical Events",
      description: "Engage in cultural activities, leadership workshops, and team building events",
      color: "text-blue-400"
    }
  ];

  const stats = [
    { number: "500+", label: "Active Members" },
    { number: "50+", label: "Events Hosted" },
    { number: "25+", label: "Industry Partners" },
    { number: "100+", label: "Projects Completed" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center text-white overflow-hidden pt-32"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.9)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex justify-center mb-4">
                <img 
                  src={logo} 
                  alt="AIDRIOT - Brains Meet Riot" 
                  className="h-24 md:h-32 w-auto"
                />
              </div>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Empowering the next generation of tech leaders through innovation, 
                collaboration, and cutting-edge technology experiences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-12 pb-8">
              <Button asChild size="lg" className="bg-blue-400 hover:bg-blue-500 text-white font-semibold px-10 py-6 text-lg shadow-glow transition-smooth hover:shadow-xl hover:scale-105">
                <Link to="/events">
                  <Trophy className="w-5 h-5 mr-2" />
                  Participate Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm font-semibold px-10 py-6 text-lg bg-transparent transition-smooth hover:scale-105">
                <Link to="/about">
                  Vision
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white font-semibold px-10 py-6 text-lg transition-smooth hover:scale-105 shadow-card">
                <Link to="/contact">
                  Get in Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-4">
              Why Join AIDRIOTX?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover opportunities to grow, learn, and innovate in the world of technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-card hover:shadow-glow transition-smooth border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-blue-400 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      <Footer />
    </div>
  );
};

export default Index;
