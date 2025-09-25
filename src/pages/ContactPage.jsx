import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] min-h-[400px] flex items-center justify-center">
      <div className="relative items-center flex flex-wrap md:flex-nowrap max-w-full min-h-[400px] mx-auto">
        <div className="relative flex min-h-px w-full">
          <div className="relative content-start flex flex-wrap w-full">
            <div className="relative text-center w-full mb-5">
              <div>
                <h2 className="text-white text-[38px] md:text-[50px] font-bold leading-[48px] md:leading-[60px] font-['Open_Sans']">
                  Contact Us
                </h2>
              </div>
            </div>
            <div className="relative text-white text-base md:text-[22px] leading-[29.7143px] md:leading-[40.8571px] text-center w-full">
              <div className="p-5 md:p-0">
                <p className="leading-[29.7143px] md:leading-[40.8571px] mb-4 md:mb-[22px]">
                  Let's connect and find the right enterprise solution to meet your business requirements
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Card Component
const ContactCard = ({ href, iconClass, title, description, cardVariant }) => {
  return (
    <div className="relative flex min-h-px w-full md:w-[33.333%]">
      <div className="relative content-start flex flex-wrap w-full p-2.5">
        <div className="relative w-full">
          <div className={`bg-white shadow-lg border-2 border-[#FF6B35]/20 rounded-xl p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 ${cardVariant}`}>
            <div className="text-center">
              <div className="mb-4 mx-auto">
                <a href={href} className="text-[#FF6B35] text-[50px] inline-block hover:text-[#E55B28] transition-colors">
                  <div className="w-16 h-16 bg-[#FF6B35] rounded-full flex items-center justify-center text-white text-2xl hover:bg-[#E55B28] transition-colors">
                    {title === 'Call Us' && '📞'}
                    {title === 'Email Us' && '✉️'}
                    {title === 'Visit Us' && '📍'}
                  </div>
                </a>
              </div>
              <div className="grow">
                <h3 className="text-[#1E3A8A] text-lg md:text-xl font-bold leading-[21.6px] md:leading-[28.8px] font-['Open_Sans'] mb-2">
                  <a href={href} className="hover:text-[#FF6B35] transition-colors">
                    {title}
                  </a>
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-[26px] md:leading-[29.7143px]">
                  {description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Form Container Component
const FormContainer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    city: '',
    organizationType: 'Hospital',
    organizationName: '',
    numberOfLocations: '',
    productInterest: 'Medica Ultimate ERP',
    currentSoftware: '',
    requirements: '',
    preferredCallTime: '10:00'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div className="bg-white shadow-xl border-2 border-[#FF6B35]/20 rounded-xl mt-[-70px] md:mt-[-120px] p-6 md:p-10 relative z-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          />
        </div>

        {/* Email Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Email <span className="text-red-600">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          />
        </div>

        {/* Contact Number Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Contact Number <span className="text-red-600">*</span>
          </label>
          <input
            type="tel"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          />
        </div>

        {/* City Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            City <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          />
        </div>

        {/* Organization Type Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Organization Type <span className="text-red-600">*</span>
          </label>
          <select
            name="organizationType"
            value={formData.organizationType}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          >
            <option value="Hospital">Hospital</option>
            <option value="Clinic">Clinic</option>
            <option value="Pharmacy">Pharmacy</option>
            <option value="Distribution">Healthcare Distribution</option>
            <option value="Retail Pharmacy">Retail Pharmacy</option>
            <option value="Consultant">Consultant</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Organization Name Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Organization Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="organizationName"
            value={formData.organizationName}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          />
        </div>

        {/* Number of Locations Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Number of Locations
          </label>
          <input
            type="text"
            name="numberOfLocations"
            value={formData.numberOfLocations}
            onChange={handleInputChange}
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          />
        </div>

        {/* Product Interest Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Product Interest <span className="text-red-600">*</span>
          </label>
          <select
            name="productInterest"
            value={formData.productInterest}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          >
            <option value="Medica Ultimate ERP">Medica Ultimate</option>
            <option value="OnePicker Warehouse">OnePicker</option>
            <option value="OneRetail Portal">OneRetail</option>
            <option value="OneSalesman Mobile">OneSalesman</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Current Software Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Current Software (if any)
          </label>
          <input
            type="text"
            name="currentSoftware"
            value={formData.currentSoftware}
            onChange={handleInputChange}
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          />
        </div>

        {/* Requirements Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Describe your requirements
          </label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleInputChange}
            rows="4"
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          ></textarea>
        </div>

        {/* Preferred Call Time Field */}
        <div className="relative">
          <label className="text-[#1E3A8A] text-base font-bold block mb-2 font-['Open_Sans']">
            Preferred time for a call <span className="text-red-600">*</span>
          </label>
          <select
            name="preferredCallTime"
            value={formData.preferredCallTime}
            onChange={handleInputChange}
            required
            className="w-full p-3 border border-[#1E3A8A]/30 rounded-lg focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20 transition-colors"
          >
            <option value="9:00">9:00 AM</option>
            <option value="10:00">10:00 AM</option>
            <option value="11:00">11:00 AM</option>
            <option value="12:00">12:00 PM</option>
            <option value="14:00">2:00 PM</option>
            <option value="15:00">3:00 PM</option>
            <option value="16:00">4:00 PM</option>
            <option value="17:00">5:00 PM</option>
            <option value="18:00">6:00 PM</option>
          </select>
        </div>

        {/* Submit Button */}
        <div className="relative">
          <button
            type="submit"
            className="w-full bg-[#FF6B35] text-white text-lg font-bold py-4 px-6 rounded-lg hover:bg-[#E55B28] transition-all duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/20"
          >
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
};

// Map Section Component
const MapSection = () => {
  return (
    <section className="relative py-16">
      <div className="relative flex flex-wrap md:flex-nowrap min-h-[400px] mx-auto">
        <div className="relative flex min-h-px w-full">
          <div className="relative content-start flex flex-wrap w-full p-2.5">
            <div className="relative max-w-full w-full">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <div>
                  <iframe
                    src="https://maps.google.com/maps?q=Level%208%2C%20Tower%20A%2C%20Phoenix%20Mills%20Compound%2C%20Lower%20Parel%2C%20Mumbai%2C%20400013&t=m&z=15&output=embed&iwloc=near"
                    title="Torero Software Office, Level 8, Tower A, Phoenix Mills Compound, Lower Parel, Mumbai, 400013"
                    aria-label="Torero Software Office Location"
                    className="h-[500px] md:h-[400px] w-full border-0"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Cards Section
const ContactCardsSection = () => {
  const contactCards = [
    {
      href: "tel:+919876543210",
      iconClass: "fas fa-phone",
      title: "Call Us",
      description: "Speak directly with our enterprise solution experts for immediate assistance",
      cardVariant: ""
    },
    {
      href: "mailto:support@torero.com",
      iconClass: "fas fa-envelope", 
      title: "Email Us",
      description: "Send us your requirements and we'll respond with a detailed solution proposal",
      cardVariant: ""
    },
    {
      href: "https://maps.google.com/maps?q=Level%208%2C%20Tower%20A%2C%20Phoenix%20Mills%20Compound%2C%20Lower%20Parel%2C%20Mumbai%2C%20400013",
      iconClass: "fas fa-map-marker-alt",
      title: "Visit Us", 
      description: "Schedule a meeting at our Mumbai office to see live demos of our solutions",
      cardVariant: ""
    }
  ];

  return (
    <section className="relative py-16 bg-white/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4 font-['Open_Sans']">
            Get in <span className="text-[#FF6B35]">Touch</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Multiple ways to connect with our team for enterprise software solutions
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center">
          {contactCards.map((card, index) => (
            <ContactCard key={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Floating Button Component
const FloatingButton = () => {
  return (
    <div className="fixed z-[999999999] right-[30px] bottom-[30px] font-[Arial]">
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
        <div className="bg-green-600 shadow-[rgba(0,0,0,0.14)_0px_6px_8px_2px] h-14 w-14 rounded-[50%] bg-[url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NzguMTY1IDQ3OC4xNjUiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDQ3OC4xNjUgNDc4LjE2NSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiPjxwYXRoIGQ9Ik00NzguMTY1IDIzMi45NDZjMCAxMjguNTY3LTEwNS4wNTcgMjMyLjk2Ni0yMzQuNjc5IDIzMi45NjYtNDEuMTAyIDAtNzkuODE0LTEwLjU5OS0xMTMuNDQ1LTI4Ljk2OUwwIDQ3OC4xNjVsNDIuNDM3LTEyNS4wNGMtMjEuNDM4LTM1LjA2NS0zMy43Ny03Ni4yMDctMzMuNzctMTIwLjE1OUM4LjY2NyAxMDQuMzQgMTEzLjc2MyAwIDI0My40ODUgMGMxMjkuNjIzIDAgMjM0LjY4IDEwNC4zNCAyMzQuNjggMjMyLjk0NnpNMjQzLjQ4NSAzNy4wOThjLTEwOC44MDIgMC0xOTcuNDIyIDg3LjgwMy0xOTcuNDIyIDE5NS44NjggMCA0Mi45MTUgMTMuOTg2IDgyLjYwMyAzNy41NzYgMTE0Ljg3OWwtMjQuNTg2IDcyLjU0MiA3NS44NDktMjMuOTY4YzMxLjEyMSAyMC40ODEgNjguNDU3IDMyLjI5NiAxMDguNTgzIDMyLjI5NiAxMDguNzIzIDAgMTk3LjMyMy04Ny44NDMgMTk3LjMyMy0xOTUuOTA4IDAtMTA3Ljg4Ni04OC42LTE5NS43MDktMTk3LjMyMy0xOTUuNzA5ek0zNjEuOTMxIDI4Ni42MmMtMS4zOTUtMi4zMzEtNS4yMi0zLjc0Ni0xMC44OTgtNi44MTQtNS45MTctMi44NDktMzQuMDg5LTE2LjQ5Ny0zOS41MDgtMTguMzctNS4xNi0xLjkxMy04Ljk4Ni0yLjg0OS0xMi44MTEgMi44MjktNC4wMDUgNS42MzgtMTQuOTAzIDE4LjYyOS0xOC4yMyAyMi4zNTQtMy41NDYgMy43ODUtNi44NTQgNi4yNjQtMTIuNTUyIDEuNDM1LTUuNjE4LTIuODA5LTI0LjI2Ny04Ljg2Ni00Ni4yMDMtMjguMzkxLTE3LjA1NS0xNS4wNDItMjguNjctMzMuNzExLTMxLjk5Ny0zOS41MDgtMy40MjctNS43NTgtLjM5OC04LjgyNiAyLjQ3MS0xMS42MzUgMi42OS0yLjU5IDUuNzc4LTYuNzM0IDguNjI3LTEwLjA0MSAyLjk2OS0zLjI4NyAzLjkwNS01LjYzOCA1Ljc5OC05LjQyNCAxLjkxMy0zLjkwNS45MzYtNy4xOTItLjQ3OC0xMC4xNDEtMS40MTUtMi44NDktMTMuMDEtMzAuODgxLTE3Ljc1Mi00Mi4zMzctNC44NDEtMTEuNDE2LTkuNTQzLTkuNTIzLTEyLjg3MS05LjUyMy0zLjQ2NyAwLTcuMjEyLS40NzgtMTEuMTE3LS40NzgtMy43ODUgMC0xMC4wNDEgMS4zOTUtMTUuMzgxIDcuMTkyLTUuMiA1LjY1OC0yMC4xMjMgMTkuNDY1LTIwLjEyMyA0Ny41OTcgMCAyOC4wNTIgMjAuNjAxIDU1LjMwOCAyMy41NSA1OS4wNTMgMi44NjkgMy43ODUgMzkuNzQ3IDYzLjE5NyA5OC4zMDMgODYuMDcgNTguNDc2IDIyLjg3MiA1OC40NzYgMTUuMzIxIDY5LjExNSAxNC4zNjUgMTAuMzgtLjk1NiAzNC4wNjktMTMuODY3IDM4LjgxMS0yNy4wOTYgNC42Ni0xMy40NSA0LjY2LTI0Ljc2NiAzLjI0Ni0yNy4xMzd6IiBmaWxsPSIjRkZGIi8+PC9zdmc+)] bg-center bg-no-repeat bg-[length:30px] hover:scale-110 transition-transform cursor-pointer"></div>
      </a>
    </div>
  );
};

// Main Contact Page Component
const ContactPage = () => {
  return (
    <div className="relative bg-white overflow-hidden min-h-screen">
      {/* Same gradient background as other pages */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/15 via-[#3B82F6]/8 to-transparent"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FF6B35]/12 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#1E3A8A]/12 to-transparent"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-16 right-16 w-48 h-48 bg-[#1E3A8A]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-32 left-32 w-64 h-64 bg-[#FF6B35]/8 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-[#3B82F6]/6 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10">
        <Header />
        <main>
          <HeroSection />
          <ContactCardsSection />
          
          {/* Form Section */}
          <section className="relative py-16">
            <div className="max-w-4xl mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4 font-['Open_Sans']">
                  Request a <span className="text-[#FF6B35]">Consultation</span>
                </h2>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  Fill out the form below and our enterprise solution experts will contact you within 24 hours
                </p>
              </div>
              <FormContainer />
            </div>
          </section>

          <MapSection />
        </main>
        <Footer />
        <FloatingButton />
      </div>
    </div>
  );
};

export default ContactPage;
