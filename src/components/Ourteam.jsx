import React from 'react';
import { Mail, Linkedin } from 'lucide-react';


const OurTeam = () => {
  const teamMembers = [
    {
      name: "Rajesh Kumar",
      position: "Founder & CEO",
      description: "Leading Torero's vision with 22+ years of expertise in healthcare distribution and enterprise solutions.",
      email: "rajesh@torero.in",
      linkedin: "#",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      borderColor: "border-[#1E3A8A]",
      size: "large"
    },
    {
      name: "Priya Sharma",
      position: "Chief Technology Officer", 
      description: "Driving technical innovation and leading our development teams to create cutting-edge ERP solutions.",
      email: "priya@torero.in",
      linkedin: "#",
      photo: "https://images.unsplash.com/photo-1494790108755-2616c0763c88?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
      borderColor: "border-[#FF6B35]",
      size: "medium-large"
    },
    {
      name: "Amit Patel",
      position: "Head of Operations",
      description: "Ensuring seamless operations and delivery excellence for our 3,500+ clients nationwide.",
      email: "amit@torero.in",
      linkedin: "#",
      photo: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      borderColor: "border-[#1E3A8A]",
      size: "medium"
    },
    {
      name: "Sneha Gupta",
      position: "Business Development Manager",
      description: "Expanding our market reach and building strategic partnerships in healthcare distribution.",
      email: "sneha@torero.in", 
      linkedin: "#",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      borderColor: "border-[#FF6B35]",
      size: "small"
    },
    {
      name: "Vikram Singh",
      position: "Product Manager",
      description: "Defining product strategy and roadmap for our enterprise suite solutions.",
      email: "vikram@torero.in",
      linkedin: "#",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
      borderColor: "border-[#1E3A8A]",
      size: "small"
    },
    {
      name: "Kavita Mehta", 
      position: "Engineering Manager",
      description: "Leading engineering excellence and technical architecture for scalable solutions.",
      email: "kavita@torero.in",
      linkedin: "#",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1988&q=80",
      borderColor: "border-[#FF6B35]",
      size: "small"
    },
  ];


  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto text-center mb-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4 font-['Open_Sans']">
          Our Core <span className="text-[#FF6B35]">Team</span>
        </h2>
        <p className="text-lg text-gray-600">
          Meet the experienced leaders behind Torero Softwares, driving innovation in enterprise software solutions
        </p>
      </div>


      {/* Same masonry-style grid layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-max">
          {teamMembers.map((member, index) => {
            const cardClasses = {
              large: "md:col-span-2 lg:col-span-2 h-80",
              "medium-large": "md:col-span-1 lg:col-span-2 h-80",
              medium: "md:col-span-1 lg:col-span-2 h-64",
              small: "md:col-span-1 lg:col-span-1 h-72"
            };


            return (
              <div
                key={index}
                className={`group relative ${member.borderColor} border-2 ${cardClasses[member.size]} rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                style={{
                  backgroundImage: `url(${member.photo})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
                
                {/* Content overlay */}
                <div className="relative z-10 h-full flex flex-col p-5">
                  <div className="flex-1">
                    <h3 className="text-lg lg:text-xl font-bold mb-2 text-white font-['Open_Sans'] drop-shadow-lg">
                      {member.name}
                    </h3>
                    <p className="text-sm lg:text-base font-medium mb-3 text-[#FF6B35] drop-shadow-lg">
                      {member.position}
                    </p>
                    {(member.size === 'large' || member.size === 'medium' || member.size === 'medium-large') && (
                      <p className="text-sm text-white/90 leading-relaxed pr-4 drop-shadow-md">
                        {member.description}
                      </p>
                    )}
                  </div>


                  {/* Social links */}
                  <div className="flex space-x-2 mt-4">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors border border-white/20"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors border border-white/20"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};


export default OurTeam;
