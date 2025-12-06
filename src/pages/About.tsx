import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Users, Lightbulb, Rocket, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To foster innovation and technological excellence among students while building a strong community of tech enthusiasts.",
    },
    {
      icon: Lightbulb,
      title: "Our Vision",
      description: "To be the leading tech club that bridges the gap between academic learning and industry requirements.",
    },
    {
      icon: Users,
      title: "Our Community",
      description: "A diverse group of passionate individuals working together to create meaningful technological solutions.",
    },
    {
      icon: Rocket,
      title: "Our Impact",
      description: "Empowering students with skills, knowledge, and opportunities to excel in the tech industry.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16">
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
            About AIDRIOTX
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Discover our journey, mission, and the impact we're making in the tech community through innovation, collaboration, and excellence.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="shadow-card hover:shadow-glow transition-smooth">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-full flex items-center justify-center shadow-glow">
                    <value.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-blue-400 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Register Events Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-cyan/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <a href="/events">
            <Card className="max-w-md mx-auto shadow-card hover:shadow-glow transition-smooth cursor-pointer transform hover:scale-105 border-2 border-transparent hover:border-accent/20">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto mb-4 gradient-accent rounded-full flex items-center justify-center shadow-glow">
                  <Calendar className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-blue-400 mb-4">
                  Join Our Events
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Participate in exciting technical workshops, coding competitions, and networking events. Showcase your skills and connect with fellow tech enthusiasts!
                </p>
                <Button className="gradient-accent hover:opacity-90 transition-smooth text-accent-foreground font-semibold">
                  Explore Events
                </Button>
              </CardContent>
            </Card>
          </a>
        </div>
      </section>

      </div>

      <Footer />
    </div>
  );
};

export default About;