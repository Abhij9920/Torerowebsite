import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Ourteam from '../components/Ourteam';


const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] min-h-[400px] flex items-center justify-center text-center text-white">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 font-['Open_Sans']">About Us</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Empowering healthcare and distribution businesses with innovative ERP solutions, Torero Softwares provides
          comprehensive enterprise software for seamless management, automation and growth
        </p>
      </div>
    </section>
  );
};


const StorySection = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-4 sm:px-6 lg:px-8">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-6 font-['Open_Sans']">
            Our <span className="text-[#FF6B35]">Story</span>
          </h2>
          <div className="space-y-4 text-sm md:text-lg leading-relaxed text-justify">
            <p className="text-gray-600">
              Torero Softwares Limited, founded over two decades ago, began with a vision to revolutionize{" "}
              <strong className="text-[#1E3A8A]">business distribution</strong> in the healthcare and pharmaceutical sectors. Starting as a{" "}
              <strong className="text-[#1E3A8A]">Windows-based ERP solution</strong>, Torero has evolved into a comprehensive software provider
              serving <strong className="text-[#1E3A8A]">3,500+ clients</strong> across pharmacy, general, surgical, and FMCG distribution.
            </p>
            <p className="text-gray-600">
              Our journey spans <strong className="text-[#1E3A8A]">22+ years of expertise</strong>, transforming from a single ERP solution to a
              complete <strong className="text-[#1E3A8A]">enterprise suite</strong> including Medica Ultimate, OnePicker, OneRetail, and OneSalesman.
              Torero's commitment to <strong className="text-[#1E3A8A]">innovation</strong> and <strong className="text-[#1E3A8A]">client success</strong> has made us a trusted
              partner in business automation and growth.
            </p>
          </div>
        </div>
        <div className="order-1 md:order-2 text-center">
          <div className="w-4/5 mx-auto rounded-lg h-64 overflow-hidden shadow-lg border border-gray-200">
            <img 
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1926&q=80"
              alt="Healthcare distribution and business automation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};


const VisionSection = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="w-full max-w-lg mx-auto rounded-lg h-64 overflow-hidden shadow-lg border border-gray-200">
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Technology innovation and digital transformation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-6 font-['Open_Sans']">
            Our <span className="text-[#FF6B35]">Vision</span>
          </h2>
          <div className="space-y-4 text-sm md:text-lg leading-relaxed text-justify">
            <p className="text-gray-600">
              Torero envisions becoming the <strong className="text-[#1E3A8A]">leading ERP provider</strong> for healthcare distribution, pharmaceutical
              retail, and FMCG businesses across India and beyond. Our comprehensive suite addresses three key stakeholders:{" "}
              <strong className="text-[#1E3A8A]">Distribution Companies</strong>, <strong className="text-[#1E3A8A]">Retail Pharmacies & Medical Stores</strong>, and
              <strong className="text-[#1E3A8A]"> Field Sales Teams</strong>.
            </p>
            <p className="text-gray-600">
              With <strong className="text-[#1E3A8A]">GST compliance</strong> and <strong className="text-[#1E3A8A]">modern technology integration</strong>, Torero aims to
              bridge the gap between traditional business practices and digital transformation. Our vision is to empower
              every client with <strong className="text-[#1E3A8A]">transparent implementations</strong>, <strong className="text-[#1E3A8A]">scalable solutions</strong>, and
              continuous innovation that drives sustainable business growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};


const ProcessSection = () => {
  const processes = [
    {
      title: "Requirement Analysis",
      description: "Torero's consultants understand your business workflow to strategize tailored ERP solutions",
    },
    {
      title: "Solution Design",
      description: "Our technical and business teams craft customized implementations for client approval and success",
    },
    {
      title: "Transparent Implementation",
      description: "Complete transparency in workflows, costs, timelines, and post-implementation support is guaranteed",
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto text-center mb-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4 font-['Open_Sans']">
          Our <span className="text-[#FF6B35]">Process</span> Workflow
        </h2>
        <p className="text-lg md:text-xl text-gray-600">
          Torero follows a proven 3-step approach to deliver enterprise solutions for every client
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
        {processes.map((process, index) => (
          <div key={index} className="bg-white/95 backdrop-blur-sm shadow-lg rounded-lg p-8 text-center border border-white/20 hover:bg-white hover:shadow-xl transition-all duration-300 hover:scale-105">
            <h3 className="text-xl md:text-2xl font-bold text-[#FF6B35] mb-4 font-['Open_Sans']">{process.title}</h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">{process.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};


const AboutUs = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Same gradient background as Home section */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/15 via-[#3B82F6]/8 to-transparent"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FF6B35]/12 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#1E3A8A]/12 to-transparent"></div>
      
      {/* Decorative elements with exact same positioning as Home */}
      <div className="absolute top-16 right-16 w-48 h-48 bg-[#1E3A8A]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 left-32 w-64 h-64 bg-[#FF6B35]/8 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-[#3B82F6]/6 rounded-full blur-3xl"></div>

      {/* Content with relative positioning */}
      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />
          <StorySection />
          <VisionSection />
          <ProcessSection />
          <Ourteam />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default AboutUs;
