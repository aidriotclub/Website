import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CountdownTimer from "@/components/CountdownTimer";
import { Trophy, Calendar, Users, Award } from "lucide-react";

const Events = () => {
  // Mock data for past events
  const pastEvents = [
    {
      id: 1,
      name: "AIDRIOTX - Technical Event",
      date: "2025",
      category: "Technical",
      rounds: [
        { name: "Round 1: Choose Wisely", description: "Each team picks one code syntax and writes a meaningful, working code snippet. Judged on correctness, creativity, and efficiency." },
        { name: "Round 2: Code an Art", description: "Players use header files and print statements to create ASCII art or designs using characters, numbers, and alphabets." },
        { name: "Round 3: Burst the Myth", description: "Teams identify which technical statements are myths and which are facts in a rapid-fire format. Points awarded for correct answers." }
      ],
      winners: [
        { position: "Winner", team: "TRYHARD TRIBES" },
        { position: "Runner", team: "GOVINDHA GUMMBAL" }
      ],
      participants: 0,
      highlights: "Syntax challenges, ASCII art competition, myth-busting quiz",
      photos: []
    },
    {
      id: 2,
      name: "Innovation Project Expo 2025",
      date: "2025",
      category: "Project Expo",
      description: "A showcase of innovative student projects spanning multiple domains including IoT, robotics, web applications, and sustainable technology solutions.",
      winners: [
        { position: "Winner", team: "ECE TECHIES" },
        { position: "Runner", team: "TRYHARD TRIBES" }
      ],
      participants: 25,
      highlights: "Live demonstrations, interactive exhibits",
      photos: []
    },
    {
      id: 3,
      name: "AI Innovation Summit",
      date: "February 20, 2024",
      category: "Technical",
      description: "An event focused on artificial intelligence and machine learning. Teams presented AI solutions for healthcare, education, and sustainability.",
      winners: [
        { position: "1st Place", team: "AI Pioneers", prize: "$4000" },
        { position: "2nd Place", team: "Neural Networks", prize: "$2500" },
        { position: "3rd Place", team: "Deep Learners", prize: "$1500" }
      ],
      participants: 40,
      highlights: "Groundbreaking AI demos, industry expert talks, networking sessions",
      photos: []
    },
    {
      id: 4,
      name: "Tech Trivia Fiesta",
      date: "2025",
      category: "Non-Technical",
      rounds: [
        { name: "Round 1: Logo Mania", description: "Guess brand logos that are zoomed-in, scrambled, or just a tiny part. 10 seconds per question, 10 points for each correct answer." },
        { name: "Round 2: Sound Sync", description: "Identify apps, gadgets, or companies from short sound clips like notification tones, startup sounds, or classic ringtones." },
        { name: "Round 3: Rapid Fire", description: "Answer rapid questions one after another. 60 seconds to answer as many as you can, 5 points per correct answer." },
        { name: "Round 4: Guess the Gadget", description: "Identify blurred or zoomed-in gadgets - retro phones, gaming controllers, or latest wearables. Bonus points for exact model or year!" }
      ],
      winners: [
        { position: "Winner", team: "GOVINDHA GUMMBAL" },
        { position: "Runner", team: "BOTIFIED" }
      ],
      participants: 0,
      highlights: "Exciting rounds, fun challenges, engaging competition",
      photos: []
    },
    {
      id: 6,
      name: "Web Dev Championship",
      date: "April 5, 2024",
      category: "Technical",
      description: "Teams competed to build the most innovative and responsive web applications using modern frameworks and technologies.",
      winners: [
        { position: "1st Place", team: "Full Stack Heroes", prize: "$4500" },
        { position: "2nd Place", team: "React Masters", prize: "$2800" },
        { position: "3rd Place", team: "Web Wizards", prize: "$1800" }
      ],
      participants: 45,
      highlights: "Impressive web apps, live coding demos, tech talks",
      photos: []
    },
    {
      id: 7,
      name: "Final Year Project Expo",
      date: "April 20, 2024",
      category: "Project Expo",
      description: "Annual exhibition of final year engineering projects featuring innovative solutions in embedded systems, software development, and hardware design.",
      winners: [
        { position: "Best Project", team: "Innovation Squad", prize: "$3000" },
        { position: "Best Technical", team: "Engineering Excellence", prize: "$2000" },
        { position: "Best Presentation", team: "Project Pros", prize: "$1500" }
      ],
      participants: 55,
      highlights: "Working prototypes, poster presentations, industry evaluations",
      photos: []
    },
  ];


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16">
        {/* Header Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Trophy className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Our Events Journey
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Celebrating our successful past events and exciting upcoming challenges
            </p>
          </div>
        </section>

        {/* Past Events Gallery Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Past Events Gallery</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Relive the amazing moments from our successfully conducted events
              </p>
            </div>

            {/* Technical Events */}
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <Badge className="text-lg px-4 py-2" variant="default">Technical Events</Badge>
              </div>
              <Carousel className="w-full max-w-5xl mx-auto">
                <CarouselContent>
                  {pastEvents.filter(event => event.category === "Technical").map((event) => (
                    <CarouselItem key={event.id}>
                      <Card className="border-2">
                        <CardContent className="p-8">
                          <div className="grid md:grid-cols-2 gap-8">
                            {/* Event Details */}
                            <div className="space-y-6">
                              <div>
                                <h3 className="text-3xl font-bold mb-2">{event.name}</h3>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Calendar className="w-4 h-4" />
                                  <span>{event.date}</span>
                                </div>
                              </div>

                              {event.description && (
                                <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                              )}

                              {event.rounds && (
                                <div className="space-y-3">
                                  {event.rounds.map((round, idx) => (
                                    <div key={idx} className="bg-muted/30 rounded-lg p-3 border border-border/50">
                                      <p className="font-semibold text-primary">{round.name}</p>
                                      <p className="text-sm text-muted-foreground">{round.description}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="space-y-3">
                                {event.participants > 0 && (
                                  <div className="flex items-center gap-3">
                                    <Users className="w-5 h-5 text-primary" />
                                    <span className="font-semibold">Participants:</span>
                                    <span>{event.participants} teams</span>
                                  </div>
                                )}
                                <div className="flex items-start gap-3">
                                  <Award className="w-5 h-5 text-primary mt-1" />
                                  <div>
                                    <span className="font-semibold">Highlights:</span>
                                    <p className="text-sm text-muted-foreground">{event.highlights}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Winners & Photo Placeholder */}
                            <div className="space-y-6">
                              {/* Photo Placeholder */}
                              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center border-2 border-dashed border-primary/30">
                                <div className="text-center">
                                  <Trophy className="w-12 h-12 mx-auto mb-2 text-primary/50" />
                                  <p className="text-sm text-muted-foreground">Event Photo Placeholder</p>
                                </div>
                              </div>

                              {/* Winners List */}
                              <div>
                                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                  <Trophy className="w-5 h-5 text-primary" />
                                  Winners
                                </h4>
                                <div className="space-y-3">
                                  {event.winners.map((winner, idx) => (
                                    <div key={idx} className="bg-muted/50 rounded-lg p-3 border border-border">
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <Badge variant={idx === 0 ? "default" : "secondary"} className="mb-1">
                                            {winner.position}
                                          </Badge>
                                          <p className="font-semibold">{winner.team}</p>
                                        </div>
                                        {winner.prize && <span className="text-primary font-bold">{winner.prize}</span>}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>

            {/* Non-Technical Events */}
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <Badge className="text-lg px-4 py-2" variant="secondary">Non-Technical Events</Badge>
              </div>
              <Carousel className="w-full max-w-5xl mx-auto">
                <CarouselContent>
                  {pastEvents.filter(event => event.category === "Non-Technical").map((event) => (
                    <CarouselItem key={event.id}>
                      <Card className="border-2">
                        <CardContent className="p-8">
                          <div className="grid md:grid-cols-2 gap-8">
                            {/* Event Details */}
                            <div className="space-y-6">
                              <div>
                                <h3 className="text-3xl font-bold mb-2">{event.name}</h3>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Calendar className="w-4 h-4" />
                                  <span>{event.date}</span>
                                </div>
                              </div>

                              {event.description && (
                                <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                              )}

                              {event.rounds && (
                                <div className="space-y-3">
                                  {event.rounds.map((round, idx) => (
                                    <div key={idx} className="bg-muted/30 rounded-lg p-3 border border-border/50">
                                      <p className="font-semibold text-primary">{round.name}</p>
                                      <p className="text-sm text-muted-foreground">{round.description}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="space-y-3">
                                {event.participants > 0 && (
                                  <div className="flex items-center gap-3">
                                    <Users className="w-5 h-5 text-primary" />
                                    <span className="font-semibold">Participants:</span>
                                    <span>{event.participants} teams</span>
                                  </div>
                                )}
                                <div className="flex items-start gap-3">
                                  <Award className="w-5 h-5 text-primary mt-1" />
                                  <div>
                                    <span className="font-semibold">Highlights:</span>
                                    <p className="text-sm text-muted-foreground">{event.highlights}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Winners & Photo Placeholder */}
                            <div className="space-y-6">
                              {/* Photo Placeholder */}
                              <div className="aspect-video bg-gradient-to-br from-secondary/20 to-primary/20 rounded-lg flex items-center justify-center border-2 border-dashed border-secondary/30">
                                <div className="text-center">
                                  <Trophy className="w-12 h-12 mx-auto mb-2 text-secondary/50" />
                                  <p className="text-sm text-muted-foreground">Event Photo Placeholder</p>
                                </div>
                              </div>

                              {/* Winners List */}
                              <div>
                                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                  <Trophy className="w-5 h-5 text-primary" />
                                  Winners
                                </h4>
                                <div className="space-y-3">
                                  {event.winners.map((winner, idx) => (
                                    <div key={idx} className="bg-muted/50 rounded-lg p-4 border border-border">
                                      <div>
                                        <Badge variant={idx === 0 ? "default" : "secondary"} className="mb-1">
                                          {winner.position}
                                        </Badge>
                                        <p className="font-semibold">{winner.team}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>

            {/* Project Expo Events */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Badge className="text-lg px-4 py-2" variant="outline">Project Expo</Badge>
              </div>
              <Carousel className="w-full max-w-5xl mx-auto">
                <CarouselContent>
                  {pastEvents.filter(event => event.category === "Project Expo").map((event) => (
                    <CarouselItem key={event.id}>
                      <Card className="border-2">
                        <CardContent className="p-8">
                          <div className="grid md:grid-cols-2 gap-8">
                            {/* Event Details */}
                            <div className="space-y-6">
                              <div>
                                <Badge className="mb-3" variant="outline">{event.category}</Badge>
                                <h3 className="text-3xl font-bold mb-2">{event.name}</h3>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Calendar className="w-4 h-4" />
                                  <span>{event.date}</span>
                                </div>
                              </div>

                              <p className="text-muted-foreground leading-relaxed">{event.description}</p>

                              <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                  <Users className="w-5 h-5 text-primary" />
                                  <span className="font-semibold">Participants:</span>
                                  <span>{event.participants} teams</span>
                                </div>
                                <div className="flex items-start gap-3">
                                  <Award className="w-5 h-5 text-primary mt-1" />
                                  <div>
                                    <span className="font-semibold">Highlights:</span>
                                    <p className="text-sm text-muted-foreground">{event.highlights}</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Winners & Photo Placeholder */}
                            <div className="space-y-6">
                              {/* Photo Placeholder */}
                              <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center border-2 border-dashed border-accent/30">
                                <div className="text-center">
                                  <Trophy className="w-12 h-12 mx-auto mb-2 text-accent/50" />
                                  <p className="text-sm text-muted-foreground">Event Photo Placeholder</p>
                                </div>
                              </div>

                              {/* Winners List */}
                              <div>
                                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                  <Trophy className="w-5 h-5 text-primary" />
                                  Winners
                                </h4>
                                <div className="space-y-3">
                                  {event.winners.map((winner, idx) => (
                                    <div key={idx} className="bg-muted/50 rounded-lg p-3 border border-border">
                                      <div className="flex items-center justify-between">
                                        <div>
                                          <Badge variant={idx === 0 ? "default" : "secondary"} className="mb-1">
                                            {winner.position}
                                          </Badge>
                                          <p className="font-semibold">{winner.team}</p>
                                        </div>
                                        <span className="text-primary font-bold">{winner.prize}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Events;
