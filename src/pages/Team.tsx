import { Github, Linkedin, Twitter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import vishalImg from "@/assets/team/vishal.jpg";
import bavaneshImg from "@/assets/team/bavanesh.jpg";
import tamizharasanImg from "@/assets/team/tamizharasan.jpg";
import chinmayeeImg from "@/assets/team/chinmayee.jpg";
import levinImg from "@/assets/team/levin.jpg";
import lathikaImg from "@/assets/team/lathika.jpg";
import laksanaImg from "@/assets/team/laksana.jpg";
import koushikSImg from "@/assets/team/koushik-s.jpg";
import kiranshreeImg from "@/assets/team/kiranshree.jpg";
import keerthanaImg from "@/assets/team/keerthana.jpg";
import hudsonImg from "@/assets/team/hudson.jpg";
import hinndujaImg from "@/assets/team/hinnduja.jpg";
import koushikRVImg from "@/assets/team/koushik-rv.jpg";
import varshaImg from "@/assets/team/varsha.jpg";
import lokeshImg from "@/assets/team/lokesh.jpg";
import santhoshImg from "@/assets/team/santhosh.jpg";
import kishoreImg from "@/assets/team/kishore.jpg";
import ayyanImg from "@/assets/team/ayyan.jpg";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Bavanesh Kumar S",
      designation: "Supreme Lead",
      image: bavaneshImg,
      position: "object-[center_20%]"
    },
    {
      id: 2,
      name: "Hudson Kennedy C",
      designation: "Team Lead",
      image: hudsonImg,
      position: "object-[center_15%]"
    },
    {
      id: 3,
      name: "Hinnduja V G",
      designation: "Team Lead",
      image: hinndujaImg,
      position: "object-[center_25%]"
    },
    {
      id: 4,
      name: "Vishal",
      designation: "Sub Lead",
      image: vishalImg,
      position: "object-[center_20%]"
    },
    {
      id: 5,
      name: "Laksana GD",
      designation: "Sub Lead",
      image: laksanaImg,
      position: "object-[center_25%]"
    },
    {
      id: 6,
      name: "Koushik R V",
      designation: "Sub Lead",
      image: koushikRVImg,
      position: "object-[center_20%]"
    },
    {
      id: 7,
      name: "Keerthana S",
      designation: "Tech Head",
      image: keerthanaImg,
      position: "object-[center_25%]"
    },
    {
      id: 8,
      name: "Santhosh R",
      designation: "Tech Head",
      image: santhoshImg,
      position: "object-[center_20%]"
    },
    {
      id: 9,
      name: "Mohammed Ayyan",
      designation: "Tech Head",
      image: ayyanImg,
      position: "object-[center_15%]"
    },
    {
      id: 10,
      name: "Koushik S",
      designation: "Sub Tech",
      image: koushikSImg,
      position: "object-[center_20%]"
    },
    {
      id: 11,
      name: "Lokesh S",
      designation: "Sub Tech",
      image: lokeshImg,
      position: "object-[center_15%]"
    },
    {
      id: 12,
      name: "Kishore J",
      designation: "Sub Tech",
      image: kishoreImg,
      position: "object-[center_20%]"
    },
    {
      id: 13,
      name: "Tamizharasan",
      designation: "Media",
      image: tamizharasanImg,
      position: "object-[center_25%]"
    },
    {
      id: 14,
      name: "Levin Jehith A",
      designation: "Media",
      image: levinImg,
      position: "object-[center_20%]"
    },
    {
      id: 15,
      name: "Lathika Shree P",
      designation: "Media",
      image: lathikaImg,
      position: "object-[center_25%]"
    },
    {
      id: 16,
      name: "Chinmayee",
      designation: "Hospitality",
      image: chinmayeeImg,
      position: "object-[center_30%]"
    },
    {
      id: 17,
      name: "Kiranshree",
      designation: "Hospitality",
      image: kiranshreeImg,
      position: "object-[center_25%]"
    },
    {
      id: 18,
      name: "Varsha R",
      designation: "Hospitality",
      image: varshaImg,
      position: "object-[center_30%]"
    }
  ];

  const MemberCard = ({ member }: { member: any }) => (
    <Card className="shadow-card hover:shadow-glow transition-smooth group">
      <CardContent className="p-6 text-center">
        <div className="relative mb-4">
          <img
            src={member.image}
            alt={member.name}
            className={`w-32 h-32 rounded-full mx-auto object-cover ${member.position} ring-4 ring-blue-400/20 group-hover:ring-blue-400/40 transition-smooth`}
          />
          <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 transition-smooth w-32 h-32 mx-auto"></div>
        </div>
        
        <h3 className="text-xl font-bold text-blue-400 mb-1">{member.name}</h3>
        <p className="text-blue-400 font-semibold mb-2">{member.designation}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16">
        {/* Header Section */}
        <section className="py-20 gradient-hero text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Meet Our Team
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              The passionate individuals who make AIDRIOTX a thriving community of tech enthusiasts
            </p>
          </div>
        </section>

        {/* Core Team */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-400 mb-4">
                Core Team
              </h2>
              <p className="text-xl text-muted-foreground">
                The dedicated students leading AIDRIOTX
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
};

export default Team;