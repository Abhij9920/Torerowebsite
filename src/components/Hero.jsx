import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureSection from '../components/FeatureSection';
import BlogSection from '../components/Blogsection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

// Direct image imports - test these one by one
import medicaImage1 from '../Assets/Medica images/Medica image (1).png';
import medicaImage3 from '../Assets/Medica images/Medica image (3).png';
import medicaImage6 from '../Assets/Medica images/Medica image (6).png';

import onepickerImage1 from '../Assets/Onepicker images/One picker image (1).png';
import onepickerImage2 from '../Assets/Onepicker images/One picker image (2).png';
import onepickerImage3 from '../Assets/Onepicker images/One picker image (3).png';

import oneretailImage1 from '../Assets/Oneretail images/Oneretail image (1).png';
import oneretailImage2 from '../Assets/Oneretail images/Oneretail image (2).png';
import oneretailImage3 from '../Assets/Oneretail images/Oneretail image (3).png';

import onesalesmanImage1 from '../Assets/Onesalesman images/Onesalesman image (1).png';
import onesalesmanImage2 from '../Assets/Onesalesman images/Onesalesman image (2).png';
import onesalesmanImage3 from '../Assets/Onesalesman images/Onesalesman image (3).png';

// Debug log to check if imports work
console.log('🔍 Image imports:', {
  medicaImage1,
  onepickerImage1,
  oneretailImage1,
  onesalesmanImage1
});

const solutionsData = [
  {
    id: "medica-ultimate",
    tag: "Medica Ultimate",
    title: "Medica Ultimate — ERP for healthcare distribution with 20+ modules, multi-branch control, mobile apps, and BI dashboards.",
    buttonText: "Learn More",
    buttonUrl: "/products/medica-ultimate",
    imageUrl: medicaImage6,
    imageCarousel: [
      medicaImage6,
      medicaImage1,
      medicaImage3
    ],
    features: [
      { title: "Comprehensive ERP", description: "End-to-end modules for sales, purchases, inventory, finance, pricing, and compliance tailored to pharmacy/general/surgical/FMCG distribution." },
      { title: "Multi-Branch & Mobile", description: "Centralized master data with branch-level controls, native mobile apps for approvals and key KPIs on the go." },
      { title: "Dashboards & BI", description: "Role-based dashboards, drilldowns, and scheduled reports for data-driven decisions across the organization." }
    ],
    layout: "image-left"
  },
  {
    id: "onepicker",
    tag: "OnePicker",
    title: "OnePicker — Real-time warehouse execution with tray→pick→check→pack flow and barcode-driven accuracy.",
    buttonText: "Learn More",
    buttonUrl: "/products/onepicker",
    imageUrl: onepickerImage1,
    imageCarousel: [
      onepickerImage1,
      onepickerImage2,
      onepickerImage3
    ],
    features: [
      { title: "Zero-Error Picking", description: "Barcode validation at each step ensures right item, batch, and quantity—reducing picker errors dramatically." },
      { title: "Tray Workflow", description: "Structured tray assignment guides pick→check→pack, optimizing routes and minimizing congestion on the floor." },
      { title: "On-Prem Data Option", description: "Low-latency operations with on-premise storage support; resilient to network hiccups in demanding environments." }
    ],
    layout: "image-right"
  },
  {
    id: "oneretail",
    tag: "OneRetail",
    title: "OneRetail — Retailer ordering with live stock, schemes, and pricing, synced directly to Medica for instant invoices.",
    buttonText: "Learn More",
    buttonUrl: "/products/oneretail",
    imageUrl: oneretailImage1,
    imageCarousel: [
      oneretailImage1,
      oneretailImage2,
      oneretailImage3
    ],
    features: [
      { title: "Live Catalog", description: "Real-time stock, price, and scheme visibility boosts order value and reduces bounced items." },
      { title: "Instant Conversion", description: "Orders convert to invoices in Medica automatically; synced sales returns keep ledgers tidy." },
      { title: "End-to-End Tracking", description: "Track order status from placement to delivery; streamline communications with retailers." }
    ],
    layout: "image-left"
  },
  {
    id: "onesalesman",
    tag: "OneSalesman",
    title: "OneSalesman — Mobile field sales for paperless orders, GPS tracking, instant collections, and returns management.",
    buttonText: "Learn More",
    buttonUrl: "/products/onesalesman",
    imageUrl: onesalesmanImage1,
    imageCarousel: [
      onesalesmanImage1,
      onesalesmanImage2,
      onesalesmanImage3
    ],
    features: [
      { title: "Paperless Ordering", description: "Quick order capture with customer price lists, schemes, and credit checks directly on device." },
      { title: "Location Intelligence", description: "GPS-enabled visit logs and route insights for better territory planning and coverage." },
      { title: "Live Sync & Collections", description: "Instant receipts and returns sync to backend; reduce DSO with on-spot collections capture." }
    ],
    layout: "image-right"
  }
];

const Home = () => {
  const [activeProduct, setActiveProduct] = useState(null);

  // Scroll to specific product section
  const scrollToProduct = (productId) => {
    setActiveProduct(productId);
    const element = document.getElementById(productId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Navigation for Learn More buttons
  const handleLearnMore = (url) => {
    window.location.href = url;
  };

  return (
    <div className="relative bg-white overflow-hidden">
      {/* Debug section - remove this after testing */}
      <div style={{ padding: '10px', backgroundColor: '#f0f8ff', border: '2px solid blue', margin: '10px' }}>
        <h3>🔍 Debug Info:</h3>
        <p>Medica Image 1: {typeof medicaImage1} - {String(medicaImage1).substring(0, 50)}...</p>
        <p>Onepicker Image 1: {typeof onepickerImage1} - {String(onepickerImage1).substring(0, 50)}...</p>
      </div>

      {/* Gradient backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/15 via-[#3B82F6]/8 to-transparent"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FF6B35]/12 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#1E3A8A]/12 to-transparent"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-16 right-16 w-48 h-48 bg-[#1E3A8A]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 left-32 w-64 h-64 bg-[#FF6B35]/8 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-[#3B82F6]/6 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          
          {/* Products (Enterprise Suite) */}
          <section className="py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-10 sm:px-12 lg:px-14">
              <h2 className="text-5xl font-bold text-center text-[#1E3A8A] mb-4">
                Torero's <span className="text-[#FF6B35]">Enterprise Suite</span>
              </h2>

              {/* Navigation Buttons */}
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 mt-8 mb-16">
                <button 
                  onClick={() => scrollToProduct('medica-ultimate')}
                  className={`group relative overflow-hidden bg-white/98 hover:bg-[#1E3A8A] border-2 border-[#1E3A8A]/30 hover:border-[#1E3A8A] rounded-2xl px-6 py-3 text-base font-semibold text-[#1E3A8A] hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm ${
                    activeProduct === 'medica-ultimate' ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]' : ''
                  }`}
                >
                  <span className="relative z-10">Medica Ultimate</span>
                </button>
                
                <button 
                  onClick={() => scrollToProduct('onepicker')}
                  className={`group relative overflow-hidden bg-white/98 hover:bg-[#FF6B35] border-2 border-[#FF6B35]/30 hover:border-[#FF6B35] rounded-2xl px-6 py-3 text-base font-semibold text-[#FF6B35] hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm ${
                    activeProduct === 'onepicker' ? 'bg-[#FF6B35] text-white border-[#FF6B35]' : ''
                  }`}
                >
                  <span className="relative z-10">OnePicker</span>
                </button>
                
                <button 
                  onClick={() => scrollToProduct('oneretail')}
                  className={`group relative overflow-hidden bg-white/98 hover:bg-[#1E3A8A] border-2 border-[#1E3A8A]/30 hover:border-[#1E3A8A] rounded-2xl px-6 py-3 text-base font-semibold text-[#1E3A8A] hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm ${
                    activeProduct === 'oneretail' ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]' : ''
                  }`}
                >
                  <span className="relative z-10">OneRetail</span>
                </button>
                
                <button 
                  onClick={() => scrollToProduct('onesalesman')}
                  className={`group relative overflow-hidden bg-white/98 hover:bg-[#FF6B35] border-2 border-[#FF6B35]/30 hover:border-[#FF6B35] rounded-2xl px-6 py-3 text-base font-semibold text-[#FF6B35] hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm ${
                    activeProduct === 'onesalesman' ? 'bg-[#FF6B35] text-white border-[#FF6B35]' : ''
                  }`}
                >
                  <span className="relative z-10">OneSalesman</span>
                </button>
              </div>

              <div className="space-y-20">
                {solutionsData.map((solution, index) => (
                  <div key={index} id={solution.id}>
                    <FeatureSection 
                      {...solution} 
                      onLearnMore={() => handleLearnMore(solution.buttonUrl)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <BlogSection />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  );
};

export default Home;
