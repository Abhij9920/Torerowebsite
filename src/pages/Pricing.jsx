import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Hero Section Component
const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] min-h-[400px] flex items-center justify-center text-center text-white">
      <div className="relative items-center flex flex-wrap md:flex-nowrap max-w-[390px] md:max-w-[1211px] min-h-[400px] mx-auto">
        <div className="relative flex min-h-px w-full">
          <div className="relative content-start flex flex-wrap w-full p-2.5">
            <div className="relative text-center w-full mb-5">
              <div>
                <h2 className="text-white text-[37px] md:text-[50px] font-bold leading-[44.4px] md:leading-[60px] font-['Open_Sans']">
                  Enterprise Solutions Pricing
                </h2>
              </div>
            </div>
            <div className="relative text-white text-lg md:text-[22px] leading-[33.4286px] md:leading-[40.8571px] text-center w-full">
              <div>
                <p className="leading-[33.4286px] md:leading-[40.8571px] mb-[18px] md:mb-[22px]">
                  Comprehensive pricing for Medica Ultimate, OnePicker, OneRetail, and OneSalesman solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Smaller Pricing Card Component
const PricingCard = ({ title, price, priceSubtext, features, ctaUrl, ctaText, variant, popular = false }) => {
  return (
    <div className="relative flex min-h-px w-full sm:w-[50%] lg:w-[33.333%] xl:w-[25%] p-3">
      <div className={`relative content-start flex flex-wrap w-full ${variant}`}>
        <div className="relative w-full">
          <div className={`bg-white overflow-hidden rounded-lg shadow-md border-2 ${popular ? 'border-[#FF6B35] scale-105 shadow-lg' : 'border-gray-200'} transition-all duration-300 hover:scale-105 hover:shadow-lg`}>
            {popular && (
              <div className="bg-[#FF6B35] text-white text-center py-2 text-xs font-semibold">
                Most Popular
              </div>
            )}
            
            <div className="text-center">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] p-4">
                <h3 className="text-white text-lg font-bold font-['Open_Sans']">
                  {title}
                </h3>
              </div>
              
              {/* Price */}
              <div className="bg-white py-6 px-3">
                <div className="flex items-start justify-center">
                  <span className="text-[#1E3A8A] text-base self-start mr-1">₹</span>
                  <span className="text-[#1E3A8A] text-3xl font-bold leading-none">{price}</span>
                </div>
                <span className="text-gray-500 text-xs font-normal block mt-2">
                  {priceSubtext}
                </span>
              </div>
              
              {/* Features */}
              <ul className="bg-white text-left px-4 pb-4 min-h-[200px]">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start py-1.5 border-t border-gray-100 first:border-t-0">
                    <span className="text-[#FF6B35] text-xs mr-2 mt-0.5 font-bold">✓</span>
                    <span className="text-gray-600 text-xs leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <div className="bg-white py-4 px-4">
                <a
                  href={ctaUrl}
                  className="bg-[#FF6B35] text-white text-xs font-medium inline-block px-4 py-2 rounded-full hover:bg-[#E55B28] transition-colors w-full"
                >
                  {ctaText}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Solution Section Component
const SolutionSection = ({ title, description, cards }) => {
  return (
    <section className="relative py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E3A8A] mb-3 font-['Open_Sans']">
            <span className="text-[#FF6B35]">{title.split(' ')[0]}</span> {title.split(' ').slice(1).join(' ')}
          </h2>
          <p className="text-gray-600 text-base max-w-3xl mx-auto">
            {description}
          </p>
        </div>
        
        {/* Pricing Cards */}
        <div className="flex flex-wrap justify-center">
          {cards.map((card, index) => (
            <PricingCard key={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Main Pricing Page Component
const Pricing = () => {
  // Medica Ultimate Pricing
  const medicaPlans = [
    {
      title: "Medica Starter",
      price: "25,000",
      priceSubtext: "per month",
      features: [
        "Core ERP functionality",
        "Up to 10 users",
        "Basic inventory management",
        "Standard reports",
        "Email support",
        "GST compliance",
        "Single branch"
      ],
      ctaUrl: "/contact",
      ctaText: "Get Started",
      variant: ""
    },
    {
      title: "Medica Professional",
      price: "45,000",
      priceSubtext: "per month",
      features: [
        "Complete ERP suite",
        "Up to 50 users",
        "Advanced inventory & pricing",
        "Multi-branch management",
        "BI dashboards",
        "Priority support",
        "Mobile apps included",
        "Custom integrations"
      ],
      ctaUrl: "/contact",
      ctaText: "Choose Professional",
      variant: "",
      popular: true
    },
    {
      title: "Medica Enterprise",
      price: "Custom",
      priceSubtext: "based on scale",
      features: [
        "Full enterprise suite",
        "Unlimited users",
        "Multi-location support",
        "Advanced analytics",
        "24/7 dedicated support",
        "On-premise deployment",
        "White-label options",
        "Custom modules"
      ],
      ctaUrl: "/contact",
      ctaText: "Contact Sales",
      variant: ""
    }
  ];

  // OnePicker Warehouse Pricing
  const onePickerPlans = [
    {
      title: "Picker Basic",
      price: "8,000",
      priceSubtext: "per month",
      features: [
        "Basic warehouse execution",
        "Up to 5 pickers",
        "Barcode scanning",
        "Pick-pack workflow",
        "Basic reporting",
        "Email support"
      ],
      ctaUrl: "/contact",
      ctaText: "Start Picking",
      variant: ""
    },
    {
      title: "Picker Pro",
      price: "18,000",
      priceSubtext: "per month",
      features: [
        "Advanced execution system",
        "Up to 25 pickers",
        "Tray management",
        "Route optimization",
        "Real-time tracking",
        "Analytics dashboard",
        "Priority support"
      ],
      ctaUrl: "/contact",
      ctaText: "Go Pro",
      variant: "",
      popular: true
    }
  ];

  // OneRetail Pricing
  const oneRetailPlans = [
    {
      title: "Retail Connect",
      price: "5,000",
      priceSubtext: "per month",
      features: [
        "Retailer ordering portal",
        "Up to 100 retailers",
        "Live catalog access",
        "Basic order management",
        "Email notifications",
        "Standard support"
      ],
      ctaUrl: "/contact",
      ctaText: "Connect Retailers",
      variant: ""
    },
    {
      title: "Retail Plus",
      price: "12,000",
      priceSubtext: "per month",
      features: [
        "Complete retail solution",
        "Up to 500 retailers",
        "Live pricing & schemes",
        "Instant invoice conversion",
        "Order tracking",
        "Advanced analytics",
        "Priority support"
      ],
      ctaUrl: "/contact",
      ctaText: "Upgrade to Plus",
      variant: "",
      popular: true
    }
  ];

  // OneSalesman Pricing
  const oneSalesmanPlans = [
    {
      title: "Sales Mobile",
      price: "3,000",
      priceSubtext: "per salesman/month",
      features: [
        "Mobile field sales app",
        "Up to 10 salesmen",
        "Basic order capture",
        "GPS tracking",
        "Customer management",
        "Standard reporting"
      ],
      ctaUrl: "/contact",
      ctaText: "Mobilize Sales",
      variant: ""
    },
    {
      title: "Sales Pro",
      price: "5,500",
      priceSubtext: "per salesman/month",
      features: [
        "Complete field solution",
        "Unlimited salesmen",
        "Advanced order capture",
        "Route planning",
        "Collection management",
        "Returns handling",
        "Real-time sync",
        "Advanced analytics"
      ],
      ctaUrl: "/contact",
      ctaText: "Go Sales Pro",
      variant: "",
      popular: true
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
          <Hero />
          
          {/* Medica Ultimate Section */}
          <SolutionSection
            title="Medica Ultimate Pricing"
            description="Comprehensive ERP solution for healthcare distribution with 20+ modules, multi-branch control, and advanced BI dashboards"
            cards={medicaPlans}
          />

          {/* OnePicker Section */}
          <div className="bg-white/50 backdrop-blur-sm">
            <SolutionSection
              title="OnePicker Pricing"
              description="Real-time warehouse execution system with tray→pick→check→pack workflow and barcode-driven accuracy"
              cards={onePickerPlans}
            />
          </div>

          {/* OneRetail Section */}
          <SolutionSection
            title="OneRetail Pricing"
            description="Retailer ordering platform with live stock, schemes, and pricing, synced directly to Medica for instant invoices"
            cards={oneRetailPlans}
          />

          {/* OneSalesman Section */}
          <div className="bg-white/50 backdrop-blur-sm">
            <SolutionSection
              title="OneSalesman Pricing"
              description="Mobile field sales solution for paperless orders, GPS tracking, instant collections, and returns management"
              cards={oneSalesmanPlans}
            />
          </div>

          {/* Enterprise Bundle CTA */}
          <section className="relative py-16 bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35]">
            <div className="max-w-4xl mx-auto text-center px-4">
              <h2 className="text-white text-2xl md:text-3xl font-bold mb-4 font-['Open_Sans']">
                Need the Complete Suite?
              </h2>
              <p className="text-white text-base md:text-lg mb-8 opacity-90">
                Get Medica Ultimate + OnePicker + OneRetail + OneSalesman with enterprise-level support and custom pricing
              </p>
              <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
                <a
                  href="/contact"
                  className="bg-white text-[#1E3A8A] text-base font-semibold inline-block px-6 py-3 rounded-full hover:bg-gray-100 transition-colors"
                >
                  Request Enterprise Quote
                </a>
                <a
                  href="/contact"
                  className="bg-transparent border-2 border-white text-white text-base font-semibold inline-block px-6 py-3 rounded-full hover:bg-white hover:text-[#1E3A8A] transition-colors"
                >
                  Schedule Demo
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        
        {/* WhatsApp Float Button */}
        <div className="fixed z-[999999999] right-[30px] bottom-[30px] font-[Arial]">
          <div className="bg-green-600 shadow-[rgba(0,0,0,0.14)_0px_6px_8px_2px] h-14 w-14 rounded-[50%] bg-[url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NzguMTY1IDQ3OC4xNjUiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDQ3OC4xNjUgNDc4LjE2NSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiPjxwYXRoIGQ9Ik00NzguMTY1IDIzMi45NDZjMCAxMjguNTY3LTEwNS4wNTcgMjMyLjk2Ni0yMzQuNjc5IDIzMi45NjYtNDEuMTAyIDAtNzkuODE0LTEwLjU5OS0xMTMuNDQ1LTI4Ljk2OUwwIDQ3OC4xNjVsNDIuNDM3LTEyNS4wNGMtMjEuNDM4LTM1LjA2NS0zMy43Ny03Ni4yMDctMzMuNzctMTIwLjE1OUM4LjY2NyAxMDQuMzQgMTEzLjc2MyAwIDI4My40ODUgMGMxMjkuNjIzIDAgMjM0LjY4IDEwNC4zNCAyMzQuNjggMjMyLjk0NnpNMjQzLjQ4NSAzNy4wOThjLTEwOC44MDIgMC0xOTcuNDIyIDg3LjgwMy0xOTcuNDIyIDE5NS44NjggMCA0Mi45MTUgMTMuOTg2IDgyLjYwMyAzNy41NzYgMTE0Ljg3OWwtMjQuNTg2IDcyLjU0MiA3NS44NDktMjMuOTY4YzMxLjEyMSAyMC40ODEgNjguNDU3IDMyLjI5NiAxMDguNTgzIDMyLjI5NiAxMDguNzIzIDAgMTk3LjMyMy04Ny44NDMgMTk3LjMyMy0xOTUuOTA4IDAtMTA3Ljg4Ni04OC42LTE5NS43MDktMTk3LjMyMy0xOTUuNzA5ek0zNjEuOTMxIDI4Ni42MmMtMS4zOTUtMi4zMzEtNS4yMi0zLjc0Ni0xMC44OTgtNi44MTQtNS45MTctMi44NDktMzQuMDg5LTE2LjQ5Ny0zOS41MDgtMTguMzctNS4xNi0xLjkxMy04Ljk4Ni0yLjg0OS0xMi44MTEgMi44MjktNC4wMDUgNS42MzgtMTQuOTAzIDE4LjYyOS0xOC4yMyAyMi4zNTQtMy41NDYgMy43ODUtNi44NTQgNi4yNjQtMTIuNTUyIDEuNDM1LTUuNjE4LTIuODA5LTI0LjI2Ny04Ljg2Ni00Ni4yMDMtMjguMzkxLTE3LjA1NS0xNS4wNDItMjguNjctMzMuNzExLTMxLjk5Ny0zOS41MDgtMy40MjctNS43NTgtLjM5OC04LjgyNiAyLjQ3MS0xMS42MzUgMi42OS0yLjU5IDUuNzc4LTYuNzM0IDguNjI3LTEwLjA0MSAyLjk2OS0zLjI4NyAzLjkwNS01LjYzOCA1Ljc5OC05LjQyNCAxLjkxMy0zLjkwNS45MzYtNy4xOTItLjQ3OC0xMC4xNDEtMS40MTUtMi44NDktMTMuMDEtMzAuODgxLTE3Ljc1Mi00Mi4zMzctNC44NDEtMTEuNDE2LTkuNTQzLTkuNTIzLTEyLjg3MS05LjUyMy0zLjQ2NyAwLTcuMjEyLS40NzgtMTEuMTE3LS40NzgtMy43ODUgMC0xMC4wNDEgMS4zOTUtMTUuMzgxIDcuMTkyLTUuMiA1LjY1OC0yMC4xMjMgMTkuNDY1LTIwLjEyMyA0Ny41OTcgMCAyOC4wNTIgMjAuNjAxIDU1LjMwOCAyMy41NSA1OS4wNTMgMi44NjkgMy43ODUgMzkuNzQ3IDYzLjE5NyA5OC4zMDMgODYuMDcgNTguNDc2IDIyLjg3MiA1OC40NzYgMTUuMzIxIDY5LjExNSAxNC4zNjUgMTAuMzgtLjk1NiAzNC4wNjktMTMuODY3IDM4LjgxMS0yNy4wOTYgNC42Ni0xMy40NSA0LjY2LTI0Ljc2NiAzLjI0Ni0yNy4xMzd6IiBmaWxsPSIjRkZGIi8+PC9zdmc+)] bg-center bg-no-repeat bg-[length:30px] hover:scale-110 transition-transform cursor-pointer"></div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
