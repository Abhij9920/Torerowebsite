import React, { useState, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import Header from '../components/Header'
import Footer from '../components/Footer'

function OurClients() {
  const [activeTab, setActiveTab] = useState({
    "medica-ultimate": "challenges",
    "onepicker": "challenges", 
    "oneretail": "challenges",
    "onesalesman": "challenges",
  })

  const [visibleSections, setVisibleSections] = useState({})
  const [counters, setCounters] = useState({ products: 0, clients: 0, years: 0 })
  
  // Client showcase state
  const [clientFilter, setClientFilter] = useState('All')
  const [selectedClient, setSelectedClient] = useState(null)
  const [showAllClients, setShowAllClients] = useState(false)

  const setTab = (section, tab) => {
    setActiveTab((prev) => ({ ...prev, [section]: tab }))
  }

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => ({
              ...prev,
              [entry.target.id]: true
            }))
          }
        })
      },
      { threshold: 0.1 }
    )

    const sections = document.querySelectorAll('[data-animate]')
    sections.forEach(section => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  // Counter animation for statistics
  useEffect(() => {
    if (visibleSections.statistics) {
      const animateCounter = (target, key) => {
        let start = 0
        const increment = target / 60
        const timer = setInterval(() => {
          start += increment
          if (start >= target) {
            start = target
            clearInterval(timer)
          }
          setCounters(prev => ({ ...prev, [key]: Math.floor(start) }))
        }, 20)
      }

      animateCounter(4, 'products')
      animateCounter(3500, 'clients')
      animateCounter(22, 'years')
    }
  }, [visibleSections.statistics])

  const caseStudies = [
    {
      id: "medica-ultimate",
      title: "Medica Ultimate ERP:",
      subtitle: "Complete Healthcare Distribution Management",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      challenges: "Healthcare distributors struggled with inventory management, GST compliance, and multi-location operations without real-time visibility.",
      solution: "Medica Ultimate ERP provided comprehensive distribution management with GST compliance, real-time inventory tracking, and multi-location support for pharmaceutical businesses.",
      results: [
        "3,500+ successful implementations",
        "100% GST compliance achieved", 
        "Real-time inventory visibility",
        "Streamlined multi-location operations",
        "Reduced manual processing by 80%"
      ]
    },
    {
      id: "onepicker",
      title: "OnePicker:",
      subtitle: "Advanced Warehouse Execution System",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      challenges: "Warehouse operations lacked efficiency with manual picking processes, incorrect order fulfillment, and poor inventory accuracy.",
      solution: "OnePicker warehouse execution system automated picking processes, optimized warehouse layouts, and provided real-time inventory tracking with barcode integration.",
      results: [
        "95% improvement in picking accuracy",
        "60% faster order processing",
        "Real-time inventory updates",
        "Optimized warehouse operations", 
        "Reduced operational costs by 40%"
      ]
    },
    {
      id: "oneretail",
      title: "OneRetail:", 
      subtitle: "B2B Retail Ordering Platform",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
      challenges: "Retailers faced difficulties in order placement, product catalog management, and maintaining customer relationships with distributors.",
      solution: "OneRetail B2B platform enabled seamless online ordering, digital product catalogs, automated invoicing, and customer relationship management for retail pharmacies.",
      results: [
        "500+ retail partners connected",
        "70% increase in order frequency", 
        "Automated order processing",
        "Digital catalog management",
        "Enhanced customer satisfaction"
      ]
    },
    {
      id: "onesalesman",
      title: "OneSalesman:",
      subtitle: "Field Sales Automation System", 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      challenges: "Field sales teams lacked visibility into customer data, order history, and performance metrics, leading to missed opportunities and inefficient sales processes.",
      solution: "OneSalesman mobile app provided real-time customer data, order management, route optimization, and performance analytics for field sales representatives.",
      results: [
        "1000+ field sales reps using system",
        "50% increase in sales productivity",
        "Real-time customer insights",
        "Optimized sales routes",
        "Improved customer engagement"
      ]
    }
  ]

  // Client data
  const clients = [
    {
      id: 1,
      name: "Human Care Pharmaceuticals",
      category: "Pharmaceutical",
      logo: "https://via.placeholder.com/120x80/1E3A8A/FFFFFF?text=Human+Care",
      products: ["Medica Ultimate", "OnePicker"],
      metrics: ["2000+ SKUs managed", "99.8% order accuracy", "40% cost reduction"],
      description: "Leading pharmaceutical distributor serving 500+ retailers across Maharashtra"
    },
    {
      id: 2,
      name: "S. Parikh Pharma Pvt. Ltd.",
      category: "Pharmaceutical", 
      logo: "https://via.placeholder.com/120x80/FF6B35/FFFFFF?text=Parikh",
      products: ["Medica Ultimate", "OneSalesman"],
      metrics: ["Multi-location sync", "Real-time inventory", "GST compliant"],
      description: "Established pharma distributor with 25+ years of excellence"
    },
    {
      id: 3,
      name: "First Supply",
      category: "Medical",
      logo: "https://via.placeholder.com/120x80/1E3A8A/FFFFFF?text=First+Supply", 
      products: ["OnePicker", "OneRetail"],
      metrics: ["95% pick accuracy", "60% faster processing", "500+ retail partners"],
      description: "Innovative medical supply chain solutions provider"
    },
    {
      id: 4,
      name: "Kamal Enterprises",
      category: "FMCG",
      logo: "https://via.placeholder.com/120x80/FF6B35/FFFFFF?text=Kamal",
      products: ["OneRetail", "OneSalesman"],
      metrics: ["1000+ products", "24/7 ordering", "Mobile sales force"],
      description: "Premier FMCG distributor covering North India markets"
    },
    {
      id: 5,
      name: "PharmaCare Logistics",
      category: "Pharmaceutical",
      logo: "https://via.placeholder.com/120x80/1E3A8A/FFFFFF?text=PharmaCare",
      products: ["Medica Ultimate", "OnePicker", "OneSalesman"],
      metrics: ["Complete automation", "Real-time tracking", "Multi-state operations"],
      description: "End-to-end pharmaceutical logistics and distribution"
    },
    {
      id: 6,
      name: "Sangli Medical Hub LLP",
      category: "Medical",
      logo: "https://via.placeholder.com/120x80/FF6B35/FFFFFF?text=Sangli",
      products: ["Medica Ultimate", "OneRetail"],
      metrics: ["Digital transformation", "Paperless operations", "Customer portal"],
      description: "Modern healthcare distribution with digital excellence"
    },
    {
      id: 7,
      name: "A2Z Pharmaceuticals", 
      category: "Pharmaceutical",
      logo: "https://via.placeholder.com/120x80/1E3A8A/FFFFFF?text=A2Z",
      products: ["Medica Ultimate"],
      metrics: ["Scalable growth", "Compliance ready", "Multi-brand management"],
      description: "Comprehensive pharmaceutical distribution solutions"
    },
    {
      id: 8,
      name: "D Plus Life LLP",
      category: "Medical",
      logo: "https://via.placeholder.com/120x80/FF6B35/FFFFFF?text=D+Plus",
      products: ["OnePicker", "OneSalesman"],
      metrics: ["Smart warehousing", "Mobile workforce", "Real-time insights"],
      description: "Next-generation healthcare distribution network"
    },
    {
      id: 9,
      name: "MediServe Distributors",
      category: "Pharmaceutical",
      logo: "https://via.placeholder.com/120x80/1E3A8A/FFFFFF?text=MediServe",
      products: ["Medica Ultimate", "OneRetail"],
      metrics: ["5 state coverage", "B2B portal", "Automated billing"],
      description: "Regional pharmaceutical distribution leader"
    },
    {
      id: 10,
      name: "HealthFirst Supplies",
      category: "Medical",
      logo: "https://via.placeholder.com/120x80/FF6B35/FFFFFF?text=HealthFirst",
      products: ["OnePicker", "OneSalesman"],
      metrics: ["Cold chain management", "GPS tracking", "Quality assurance"],
      description: "Specialized medical equipment and supplies distributor"
    },
    {
      id: 11,
      name: "Unity FMCG Network",
      category: "FMCG",
      logo: "https://via.placeholder.com/120x80/1E3A8A/FFFFFF?text=Unity",
      products: ["OneRetail", "OneSalesman"],
      metrics: ["Pan-India network", "Brand partnerships", "Retail analytics"],
      description: "Leading FMCG distribution network across India"
    },
    {
      id: 12,
      name: "QuickMed Retail",
      category: "Retail",
      logo: "https://via.placeholder.com/120x80/FF6B35/FFFFFF?text=QuickMed",
      products: ["OneRetail"],
      metrics: ["Online ordering", "Inventory sync", "Customer loyalty"],
      description: "Modern pharmacy retail chain with digital integration"
    }
  ]

  // Filter logic
  const filteredClients = clientFilter === 'All' 
    ? (showAllClients ? clients : clients.slice(0, 8))
    : clients.filter(client => client.category === clientFilter)

  return (
    <div className="relative bg-white overflow-hidden">
      {/* Same gradient background as other pages */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/15 via-[#3B82F6]/8 to-transparent"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FF6B35]/12 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#1E3A8A]/12 to-transparent"></div>
      
      {/* Animated decorative elements */}
      <div className="absolute top-16 right-16 w-48 h-48 bg-[#1E3A8A]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-32 left-32 w-64 h-64 bg-[#FF6B35]/8 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-[#3B82F6]/6 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

      <div className="relative z-10">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <section className="relative bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] min-h-[400px] flex items-center justify-center overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Open_Sans'] animate-fade-in-up">
                Success Stories from Our Clients
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-300">
                Explore the transformative impact of Torero's solutions through case studies of leading healthcare
                providers who trust us to drive innovation and excellence
              </p>
            </div>
          </section>

          {/* Case Studies */}
          {caseStudies.map((study, index) => (
            <section 
              key={study.id} 
              className="py-16"
              id={`case-${index}`}
              data-animate
            >
              <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-4 sm:px-6 lg:px-8">
                <div 
                  className={`${index % 2 === 0 ? "order-2 md:order-1" : "order-1 md:order-2"} ${
                    visibleSections[`case-${index}`] ? 'animate-slide-in-left' : 'opacity-0 translate-x-8'
                  } transition-all duration-700`}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-6 font-['Open_Sans']">
                    {study.title}
                    <span className="text-[#FF6B35]"> {study.subtitle}</span>
                  </h2>

                  {/* Seamless Tabbed Content */}
                  <div className="space-y-3">
                    {/* Challenges Tab */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
                      <button
                        onClick={() => setTab(study.id, "challenges")}
                        className={`font-bold w-full text-left flex justify-between items-center p-5 rounded-lg transition-all duration-300 ${
                          activeTab[study.id] === "challenges" ? "text-[#FF6B35] bg-white/90" : "text-[#1E3A8A] hover:bg-white/90"
                        }`}
                      >
                        <span>Challenges Faced</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            activeTab[study.id] === "challenges" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div className={`overflow-hidden transition-all duration-500 ${
                        activeTab[study.id] === "challenges" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}>
                        <div className="text-gray-600 text-sm md:text-base px-5 pb-5 animate-fade-in">
                          <p>{study.challenges}</p>
                        </div>
                      </div>
                    </div>

                    {/* Solution Tab */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
                      <button
                        onClick={() => setTab(study.id, "solution")}
                        className={`font-bold w-full text-left flex justify-between items-center p-5 rounded-lg transition-all duration-300 ${
                          activeTab[study.id] === "solution" ? "text-[#FF6B35] bg-white/90" : "text-[#1E3A8A] hover:bg-white/90"
                        }`}
                      >
                        <span>Our Solution</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            activeTab[study.id] === "solution" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div className={`overflow-hidden transition-all duration-500 ${
                        activeTab[study.id] === "solution" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}>
                        <div className="text-gray-600 text-sm md:text-base px-5 pb-5 animate-fade-in">
                          <p>{study.solution}</p>
                        </div>
                      </div>
                    </div>

                    {/* Results Tab */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
                      <button
                        onClick={() => setTab(study.id, "results")}
                        className={`font-bold w-full text-left flex justify-between items-center p-5 rounded-lg transition-all duration-300 ${
                          activeTab[study.id] === "results" ? "text-[#FF6B35] bg-white/90" : "text-[#1E3A8A] hover:bg-white/90"
                        }`}
                      >
                        <span>Results</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            activeTab[study.id] === "results" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div className={`overflow-hidden transition-all duration-500 ${
                        activeTab[study.id] === "results" ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}>
                        <div className="text-gray-600 text-sm md:text-base px-5 pb-5 animate-fade-in">
                          <ul className="space-y-2">
                            {study.results.map((result, idx) => (
                              <li key={idx} className="flex items-start animate-slide-in-right" style={{animationDelay: `${idx * 100}ms`}}>
                                <span className="w-2 h-2 bg-[#FF6B35] rounded-full mt-2 mr-3 flex-shrink-0 animate-pulse"></span>
                                {result}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div 
                  className={`${index % 2 === 0 ? "order-1 md:order-2" : "order-2 md:order-1"} ${
                    visibleSections[`case-${index}`] ? 'animate-slide-in-right' : 'opacity-0 -translate-x-8'
                  } transition-all duration-700`}
                >
                  <div className="w-full rounded-lg h-64 md:h-80 overflow-hidden shadow-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl group">
                    <img 
                      src={study.image}
                      alt={`${study.title} case study`}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>
            </section>
          ))}

          {/* Client Showcase Section */}
          <section className="py-16" id="client-showcase" data-animate>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Section Header */}
              <div className={`text-center mb-12 ${
                visibleSections['client-showcase'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
              } transition-all duration-700`}>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4 font-['Open_Sans']">
                  Trusted by <span className="text-[#FF6B35]">3,500+</span> Leading Companies
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  From pharmaceutical distributors to healthcare retailers, our solutions power businesses across India
                </p>
              </div>

              {/* Category Filter */}
              <div className={`flex flex-wrap justify-center gap-4 mb-12 ${
                visibleSections['client-showcase'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
              } transition-all duration-700 animation-delay-300`}>
                {['All', 'Pharmaceutical', 'Medical', 'FMCG', 'Retail'].map((category, index) => (
                  <button
                    key={category}
                    onClick={() => setClientFilter(category)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-sm ${
                      clientFilter === category
                        ? 'bg-[#FF6B35] text-white shadow-lg'
                        : 'bg-white text-[#1E3A8A] hover:bg-gray-50 hover:shadow-md'
                    }`}
                    style={{animationDelay: `${index * 100}ms`}}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Client Grid - Clean Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredClients.map((client, index) => (
                  <div
                    key={client.id}
                    className={`group relative bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer ${
                      visibleSections['client-showcase'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
                    }`}
                    style={{animationDelay: `${index * 100}ms`}}
                    onClick={() => setSelectedClient(client)}
                  >
                    {/* Category Badge */}
                    <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${
                      client.category === 'Pharmaceutical' ? 'bg-blue-100 text-blue-800' :
                      client.category === 'Medical' ? 'bg-green-100 text-green-800' :
                      client.category === 'FMCG' ? 'bg-purple-100 text-purple-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {client.category}
                    </div>

                    {/* Client Logo */}
                    <div className="h-16 flex items-center justify-center mb-4">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/120x80/1E3A8A/FFFFFF?text=${client.name.split(' ')[0]}`
                        }}
                      />
                    </div>

                    {/* Client Info Box */}
                    <div className="text-center">
                      <h3 className="font-bold text-[#1E3A8A] text-sm mb-2 group-hover:text-[#FF6B35] transition-colors duration-300 leading-tight">
                        {client.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-3">{client.description}</p>
                      
                      {/* Products Used */}
                      <div className="mb-3">
                        <div className="text-xs text-[#FF6B35] font-medium mb-1">Products Used:</div>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {client.products.map((product, idx) => (
                            <span key={idx} className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded-full">
                              {product}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Success Metrics */}
                      <div className="text-xs text-gray-600">
                        <div className="font-medium text-[#1E3A8A] mb-1">Key Results:</div>
                        {client.metrics.slice(0, 2).map((metric, idx) => (
                          <div key={idx} className="mb-1">• {metric}</div>
                        ))}
                      </div>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl"></div>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              {!showAllClients && (
                <div className="text-center mt-12">
                  <button
                    onClick={() => setShowAllClients(true)}
                    className="px-8 py-3 bg-[#1E3A8A] text-white font-bold rounded-full hover:bg-[#FF6B35] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    View All {clients.length} Clients
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Statistics Section */}
          <section 
            className="py-16 bg-gray-50" 
            id="statistics" 
            data-animate
          >
            <div className={`max-w-4xl mx-auto text-center mb-12 px-4 ${
              visibleSections.statistics ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
            } transition-all duration-700`}>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4 font-['Open_Sans']">
                Driven by <span className="text-[#FF6B35]">Trust</span>, Proven by{" "}
                <span className="text-[#FF6B35]">Numbers</span>
              </h2>
            </div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
              <div className={`text-center transform transition-all duration-700 hover:scale-110 ${
                visibleSections.statistics ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
              }`} style={{animationDelay: '200ms'}}>
                <div className="text-[#FF6B35] text-5xl md:text-6xl font-bold mb-2 counter-animation">
                  {counters.products}+
                </div>
                <div className="text-[#1E3A8A] text-lg font-semibold">Enterprise Software Solutions</div>
              </div>
              <div className={`text-center transform transition-all duration-700 hover:scale-110 ${
                visibleSections.statistics ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
              }`} style={{animationDelay: '400ms'}}>
                <div className="text-[#FF6B35] text-5xl md:text-6xl font-bold mb-2 counter-animation">
                  {counters.clients.toLocaleString()}+
                </div>
                <div className="text-[#1E3A8A] text-lg font-semibold">Clients Across Healthcare & Distribution</div>
              </div>
              <div className={`text-center transform transition-all duration-700 hover:scale-110 ${
                visibleSections.statistics ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
              }`} style={{animationDelay: '600ms'}}>
                <div className="text-[#FF6B35] text-5xl md:text-6xl font-bold mb-2 counter-animation">
                  {counters.years}+
                </div>
                <div className="text-[#1E3A8A] text-lg font-semibold">Years of Industry Experience</div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] py-16 overflow-hidden">
            <div className="max-w-4xl mx-auto text-center px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-['Open_Sans'] animate-fade-in-up">
                Ready to get started?
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-8 animate-fade-in-up animation-delay-300">
                Comprehensive, scalable, and tailored for your business!
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#1E3A8A] font-bold text-lg rounded-full shadow-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-110 hover:shadow-2xl animate-fade-in-up animation-delay-600 group"
              >
                Explore Our Solutions
                <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </section>
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        
        .animation-delay-300 {
          animation-delay: 300ms;
        }
        
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
        
        .animation-delay-2000 {
          animation-delay: 2000ms;
        }
        
        .counter-animation {
          transition: all 0.3s ease-out;
        }
        
        .group:hover .counter-animation {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  )
}

export default OurClients;
