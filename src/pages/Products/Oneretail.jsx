import React, { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] min-h-[400px] flex items-center justify-center">
      <div className="relative items-center flex flex-wrap md:flex-nowrap max-w-[390px] md:max-w-[1211px] min-h-[400px] mx-auto">
        <div className="relative flex min-h-px w-full">
          <div className="relative content-start flex flex-wrap w-full p-2.5">
            <div className="relative w-full mb-5">
              <div>
                <h1 className="text-white text-[40px] md:text-[50px] font-bold leading-[44px] md:leading-[60px] text-center font-['Open_Sans']">
                  OneRetail Ordering Portal
                </h1>
              </div>
            </div>
            <div className="relative text-white text-base md:text-[22px] leading-[29.7143px] md:leading-[40.8571px] text-center w-full">
              <div>
                <p className="leading-[29.7143px] md:leading-[40.8571px] mb-4 md:mb-[22px]">
                  Retailer ordering platform with live stock visibility, dynamic pricing, scheme management, and instant invoice generation synchronized with Medica Ultimate ERP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Carousel Controls Component
const CarouselControls = ({ variant, ariaLabel }) => {
  if (variant === "dots") {
    return (
      <div className="absolute text-center w-full z-10 left-0 bottom-[5px]">
        <span role="button" aria-label="Go to slide 1" className="bg-[#FF6B35] inline-block h-[8px] w-[8px] mx-1.5 rounded-full"></span>
        <span role="button" aria-label="Go to slide 2" className="bg-neutral-400 inline-block h-[8px] w-[8px] mx-1.5 rounded-full"></span>
        <span role="button" aria-label="Go to slide 3" className="bg-neutral-400 inline-block h-[8px] w-[8px] mx-1.5 rounded-full"></span>
      </div>
    );
  }
  if (variant === "previous") {
    return (
      <div role="button" aria-label={ariaLabel || "Previous slide"} className="absolute text-[#FF6B35] text-[25px] flex translate-y-[-50%] z-[1] left-2.5 top-2/4 cursor-pointer hover:text-[#E55B28] transition-colors">
        <span className="text-2xl">‹</span>
      </div>
    );
  }
  if (variant === "next") {
    return (
      <div role="button" aria-label={ariaLabel || "Next slide"} className="absolute text-[#FF6B35] text-[25px] flex translate-y-[-50%] z-[1] right-2.5 top-2/4 cursor-pointer hover:text-[#E55B28] transition-colors">
        <span className="text-2xl">›</span>
      </div>
    );
  }
  return null;
};

// Carousel Slider Component
const CarouselSlider = () => {
  const mobileAppImages = [
    {
      src: "",
      alt: "OneRetail Desktop Ordering Portal"
    },
    {
      src: "", 
      alt: "OneRetail Mobile Ordering App"
    },
    {
      src: "",
      alt: "OneRetail Real-time Inventory View"
    }
  ];

  return (
    <div className="overflow-hidden mx-auto relative max-w-4xl">
      <div className="relative flex h-full w-full">
        {mobileAppImages.map((image, index) => (
          <div key={index} className="relative shrink-0 h-full text-center w-[355px] md:w-[599px] overflow-hidden">
            <figure>
              <img src={image.src} alt={image.alt} className="max-w-full w-full rounded-xl shadow-lg" />
            </figure>
          </div>
        ))}
      </div>
      <CarouselControls variant="dots" />
      <CarouselControls variant="previous" />
      <CarouselControls variant="next" />
    </div>
  );
};

// Feature Section with Tabs Component
const FeatureSection = ({ title, image, features, imageOnRight = false }) => {
  const [activeTab, setActiveTab] = useState(0);

  const ContentSection = () => (
    <div className="relative flex min-h-px w-full md:w-[48%] p-4">
      <div className="relative content-start flex flex-wrap w-full">
        {/* Mobile Title */}
        <div className="relative block md:hidden text-center w-full mb-5">
          <h2 className="text-[#1E3A8A] text-3xl font-bold leading-9 text-center font-['Open_Sans']">
            {title}
          </h2>
        </div>

        {/* Mobile Image */}
        <div className="relative block md:hidden text-center w-full mb-5">
          <img src={image.src} alt={image.alt} className="max-w-full w-full rounded-xl shadow-lg" />
        </div>

        {/* Desktop Title */}
        <div className="relative hidden md:block text-start w-full mb-5">
          <h2 className="text-[#1E3A8A] text-[28px] font-bold leading-[33.6px] text-start font-['Open_Sans']">
            {title}
          </h2>
        </div>

        {/* Tabs */}
        <div className="relative w-full">
          <div role="tablist" className="text-left">
            {features.map((feature, index) => (
              <div key={index} className="border border-gray-300 mb-2 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                <div
                  role="tab"
                  onClick={() => setActiveTab(activeTab === index ? -1 : index)}
                  className={`font-bold bg-white leading-4 px-4 py-4 cursor-pointer flex justify-between items-center transition-all duration-300 ${
                    activeTab === index ? "text-[#FF6B35] bg-orange-50" : "text-[#1E3A8A] hover:bg-gray-50"
                  }`}
                >
                  {feature.title}
                  <span className={`text-lg transition-transform duration-300 ${activeTab === index ? "rotate-180" : ""}`}>
                    ▼
                  </span>
                </div>
                {activeTab === index && (
                  <div role="tabpanel" className="text-gray-600 text-[15px] border-t-gray-200 leading-[27.8571px] px-4 py-4 border-t bg-gray-50 animate-fadeIn">
                    <div dangerouslySetInnerHTML={{ __html: feature.content }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ImageSection = () => (
    <div className="relative hidden md:flex min-h-px w-full md:w-[52%] p-4">
      <div className="relative content-start flex flex-wrap w-full">
        <div className="relative text-center w-full">
          <img src={image.src} alt={image.alt} className="max-w-full w-full rounded-xl shadow-lg hover:scale-105 transition-transform duration-300" />
        </div>
      </div>
    </div>
  );

  return (
    <section className="relative py-16">
      <div className="relative flex flex-wrap md:flex-nowrap max-w-7xl mx-auto">
        {imageOnRight ? (
          <>
            <ContentSection />
            <ImageSection />
          </>
        ) : (
          <>
            <ImageSection />
            <ContentSection />
          </>
        )}
      </div>
    </section>
  );
};

// Mobile App Section
const MobileAppSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const mobileAppFeatures = [
    {
      title: "Live Ordering System",
      content: `<p>The <strong>OneRetail platform</strong> provides retailers with real-time access to inventory, live pricing with automated schemes, and instant order placement capabilities. <strong>Distributors</strong> get immediate order notifications, automated processing, and real-time inventory updates, while <strong>retailers</strong> enjoy 24/7 ordering convenience with instant confirmations.</p>`
    },
    {
      title: "Intelligent Catalog Management", 
      content: `<p>Advanced <strong>product catalog</strong> system with dynamic pricing based on customer tiers, quantity breaks, and promotional schemes. Smart search functionality, category filtering, and personalized recommendations help retailers find products quickly and maximize order values.</p>`
    },
    {
      title: "Credit & Payment Management",
      content: `<p>Comprehensive <strong>credit management</strong> system with automated credit limit checks, outstanding balance tracking, and flexible payment terms. Supports multiple payment methods with instant payment processing and automated reconciliation for streamlined financial operations.</p>`
    }
  ];

  return (
    <section className="relative py-16 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4 font-['Open_Sans']">
            OneRetail <span className="text-[#FF6B35]">Platform</span> Features
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Empower your retail partners with a comprehensive ordering platform that drives sales and streamlines operations
          </p>
        </div>
        
        <div className="flex flex-wrap md:flex-nowrap items-center">
          <div className="w-full md:w-1/2 mb-8 md:mb-0 md:pr-8">
            {/* Mobile App Features Tabs */}
            <div className="relative w-full">
              <div role="tablist" className="text-left">
                {mobileAppFeatures.map((feature, index) => (
                  <div key={index} className="border border-gray-300 mb-2 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                    <div
                      role="tab"
                      onClick={() => setActiveTab(activeTab === index ? -1 : index)}
                      className={`font-bold bg-white leading-4 px-4 py-4 cursor-pointer flex justify-between items-center transition-all duration-300 ${
                        activeTab === index ? "text-[#FF6B35] bg-orange-50" : "text-[#1E3A8A] hover:bg-gray-50"
                      }`}
                    >
                      {feature.title}
                      <span className={`text-lg transition-transform duration-300 ${activeTab === index ? "rotate-180" : ""}`}>
                        ▼
                      </span>
                    </div>
                    {activeTab === index && (
                      <div role="tabpanel" className="text-gray-600 text-[15px] border-t-gray-200 leading-[27.8571px] px-4 py-4 border-t bg-gray-50 animate-fadeIn">
                        <div dangerouslySetInnerHTML={{ __html: feature.content }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <CarouselSlider />
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Section Component
const CTAContent = () => {
  return (
    <section className="relative py-16 bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35]">
      <div className="relative text-white content-center items-center flex flex-wrap min-h-[100px] text-center w-full z-[1] overflow-hidden px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="relative text-[35px] font-bold leading-[42px] text-center w-full mb-[15px] font-['Open_Sans']">
            Ready to Transform Retail Partnerships?
          </h2>
          <div className="relative text-xl leading-[37.1429px] text-center w-full mb-[15px]">
            Increase retail orders by 60% and reduce order processing time by 80%
          </div>
          <div className="relative text-center w-full space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
            <a
              href="/contact"
              className="text-[#1E3A8A] text-base font-black bg-white inline-block leading-5 text-center px-6 py-3 rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Request Demo
            </a>
            <a
              href="/pricing"
              className="text-white text-base font-black bg-transparent border-2 border-white inline-block leading-5 text-center px-6 py-3 rounded-full hover:bg-white hover:text-[#1E3A8A] transition-all duration-300 hover:scale-105"
            >
              View Pricing
            </a>
          </div>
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

// Main OneRetail Product Page
const OneRetail = () => {
  const coreFeatures = [
    {
      title: "Live Ordering System",
      content: `<p>Real-time <strong>inventory visibility</strong> with live stock levels, dynamic pricing based on customer tiers, and automated scheme applications. Retailers can place orders 24/7 with instant confirmation, while distributors get immediate notifications and automated processing for <strong>seamless order fulfillment</strong>.</p>`
    },
    {
      title: "ERP Integration",
      content: `<p>Seamless <strong>synchronization with Medica Ultimate</strong> ensures instant invoice generation, automatic inventory updates, and real-time order processing. All transactions sync bidirectionally, maintaining accurate stock levels and financial records across all systems without manual intervention.</p>`
    },
    {
      title: "Partner Management", 
      content: `<p>Comprehensive <strong>retailer onboarding</strong> system with credit limit management, tiered pricing structures, and performance analytics. Advanced partner portal provides order history, payment tracking, and business insights to strengthen distributor-retailer relationships and drive growth.</p>`
    }
  ];

  const dashboardFeatures = [
    {
      title: "Retailer Analytics & Insights",
      content: `<p><strong>Comprehensive dashboard</strong> provides detailed insights into retailer behavior including order patterns, product preferences, payment history, and growth trends. Advanced analytics help identify high-value partners, optimize inventory placement, and develop targeted marketing strategies for increased sales.</p>`
    },
    {
      title: "Inventory & Pricing Management", 
      content: `<p>Dynamic <strong>inventory management</strong> system with real-time stock updates, automated reorder points, and intelligent pricing rules. Support for multiple price lists, quantity-based discounts, and promotional schemes ensures optimal pricing strategy execution and inventory optimization.</p>`
    },
    {
      title: "Order Processing Automation",
      content: `<p><strong>Automated order processing</strong> workflow from placement to fulfillment with intelligent routing, priority management, and delivery scheduling. Integration with warehouse systems ensures efficient picking, packing, and dispatch with real-time tracking and delivery confirmations.</p>`
    }
  ];

  return (
    <div className="relative bg-white overflow-hidden">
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
          
          {/* Core Features Section */}
          <FeatureSection
            title="Complete Retail Partner Solution"
            image={{
              src: "",
              alt: "OneRetail Ordering Portal Interface"
            }}
            features={coreFeatures}
            imageOnRight={false}
          />

          {/* Dashboard Section */}
          <div className="bg-white/50 backdrop-blur-sm">
            <FeatureSection
              title="Advanced Retail Management Dashboard"
              image={{
                src: "", 
                alt: "OneRetail Management Dashboard"
              }}
              features={dashboardFeatures}
              imageOnRight={true}
            />
          </div>

          {/* Mobile App Section */}
          <MobileAppSection />

          {/* CTA Section */}
          <CTAContent />
        </main>
        <Footer />
        <FloatingButton />
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default OneRetail;
