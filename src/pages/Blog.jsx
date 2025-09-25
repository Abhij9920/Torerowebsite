import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Sample blog data - in a real app, this would come from an API or CMS
const blogPosts = [
  {
    id: 1,
    title: "The Future of Healthcare Distribution: How ERP Systems Are Transforming the Industry",
    slug: "future-healthcare-distribution-erp-transformation",
    excerpt: "Explore how modern ERP systems like Medica Ultimate are revolutionizing healthcare distribution with real-time analytics, automated workflows, and improved patient outcomes.",
    content: `
      <p>The healthcare distribution industry is undergoing a digital transformation that's reshaping how medical supplies, pharmaceuticals, and equipment reach healthcare providers. At the forefront of this change are comprehensive ERP systems that integrate every aspect of the distribution process.</p>
      
      <h3>The Current Landscape</h3>
      <p>Traditional healthcare distribution faces numerous challenges: manual inventory tracking, delayed order processing, compliance complications, and lack of real-time visibility across the supply chain. These inefficiencies can directly impact patient care and operational costs.</p>
      
      <h3>ERP Revolution in Healthcare Distribution</h3>
      <p>Modern ERP solutions like <strong>Medica Ultimate</strong> address these challenges through:</p>
      <ul>
        <li><strong>Real-time Inventory Management:</strong> Automated tracking of stock levels, expiry dates, and batch numbers</li>
        <li><strong>Regulatory Compliance:</strong> Built-in compliance features for GST, drug regulations, and quality standards</li>
        <li><strong>Predictive Analytics:</strong> Demand forecasting to prevent stockouts and reduce waste</li>
        <li><strong>Multi-location Coordination:</strong> Seamless management across warehouses and distribution centers</li>
      </ul>
      
      <h3>Looking Ahead</h3>
      <p>The future of healthcare distribution will be defined by intelligent automation, predictive analytics, and seamless integration between suppliers, distributors, and healthcare providers. Companies that embrace these technologies today will lead tomorrow's healthcare ecosystem.</p>
    `,
    author: "Rajesh Kumar",
    date: "2025-09-15",
    category: "Healthcare Technology",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    readTime: "5 min read",
    tags: ["ERP", "Healthcare", "Distribution", "Technology"]
  },
  {
    id: 2,
    title: "Warehouse Automation: Boosting Efficiency with OnePicker Technology",
    slug: "warehouse-automation-onepicker-efficiency",
    excerpt: "Discover how warehouse execution systems are increasing picking accuracy by 99.5% and reducing fulfillment time by 40% in modern distribution centers.",
    content: `
      <p>Warehouse automation has moved from luxury to necessity in today's competitive distribution landscape. The rise of e-commerce, increased customer expectations, and labor shortages have pushed companies to seek innovative solutions for their fulfillment operations.</p>
      
      <h3>The Challenge of Traditional Warehousing</h3>
      <p>Manual picking processes are prone to errors, inefficiencies, and scalability issues. Traditional warehouse operations often struggle with:</p>
      <ul>
        <li>Human error in order picking (typically 1-3% error rates)</li>
        <li>Inefficient routing leading to wasted time and resources</li>
        <li>Limited visibility into real-time operations</li>
        <li>Difficulty scaling during peak periods</li>
      </ul>
      
      <h3>OnePicker: The Game-Changing Solution</h3>
      <p>Our <strong>OnePicker Warehouse Execution System</strong> transforms operations through a streamlined tray→pick→check→pack workflow that delivers remarkable results:</p>
      
      <h4>Key Benefits:</h4>
      <ul>
        <li><strong>99.5% Accuracy:</strong> Barcode-driven processes eliminate human error</li>
        <li><strong>40% Faster Fulfillment:</strong> Optimized routing and smart tray assignment</li>
        <li><strong>Real-time Visibility:</strong> Live dashboards for complete operational oversight</li>
        <li><strong>Scalable Performance:</strong> Easily adapt to demand fluctuations</li>
      </ul>
      
      <h3>Implementation Success Stories</h3>
      <p>Companies implementing OnePicker have reported dramatic improvements in both efficiency and employee satisfaction. Workers appreciate the clear guidance and gamification features, while managers benefit from detailed performance analytics and predictive insights.</p>
    `,
    author: "Priya Sharma",
    date: "2025-09-10",
    category: "Warehouse Management",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    readTime: "4 min read",
    tags: ["Warehouse", "Automation", "OnePicker", "Efficiency"]
  },
  {
    id: 3,
    title: "Mobile Field Sales: Empowering Teams with OneSalesman Technology",
    slug: "mobile-field-sales-onesalesman-technology",
    excerpt: "Learn how field sales teams are increasing productivity by 50% and improving collection rates by 35% with comprehensive mobile sales solutions.",
    content: `
      <p>The field sales landscape has evolved dramatically in recent years. Modern sales teams need more than just product catalogs and order forms—they need comprehensive digital solutions that streamline every aspect of field operations.</p>
      
      <h3>Challenges in Traditional Field Sales</h3>
      <p>Traditional field sales operations face several pain points:</p>
      <ul>
        <li>Paper-based processes leading to delays and errors</li>
        <li>Poor route optimization resulting in wasted time and fuel</li>
        <li>Limited real-time visibility for managers</li>
        <li>Manual collection processes affecting cash flow</li>
        <li>Difficulty tracking territory coverage and performance</li>
      </ul>
      
      <h3>OneSalesman: Complete Field Sales Solution</h3>
      <p><strong>OneSalesman</strong> addresses these challenges with a comprehensive mobile platform that transforms field operations:</p>
      
      <h4>Core Capabilities:</h4>
      <ul>
        <li><strong>Paperless Order Capture:</strong> Digital catalogs with real-time pricing</li>
        <li><strong>GPS-Enabled Route Optimization:</strong> Intelligent visit planning</li>
        <li><strong>Integrated Payment Collection:</strong> Multiple payment methods with instant receipts</li>
        <li><strong>Territory Management:</strong> Visual mapping and coverage analytics</li>
        <li><strong>Performance Tracking:</strong> Real-time KPIs and team management</li>
      </ul>
      
      <h3>Measurable Results</h3>
      <p>Organizations using OneSalesman report significant improvements:</p>
      <ul>
        <li>50% increase in sales productivity</li>
        <li>35% improvement in collection rates</li>
        <li>30% reduction in travel time through route optimization</li>
        <li>Complete elimination of paperwork delays</li>
      </ul>
      
      <h3>The Future of Field Sales</h3>
      <p>As customer expectations continue to rise, field sales teams equipped with advanced mobile technology will have a significant competitive advantage. The integration of AI, predictive analytics, and IoT will further enhance field sales effectiveness in the coming years.</p>
    `,
    author: "Arjun Patel",
    date: "2025-09-05",
    category: "Sales Technology",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    readTime: "6 min read",
    tags: ["Field Sales", "Mobile", "OneSalesman", "Productivity"]
  },
  {
    id: 4,
    title: "B2B E-commerce Revolution: OneRetail Platform Transforming Retail Partnerships",
    slug: "b2b-ecommerce-oneretail-retail-partnerships",
    excerpt: "Explore how B2B ordering platforms are increasing retail orders by 60% and reducing processing time by 80% while strengthening distributor-retailer relationships.",
    content: `
      <p>The B2B e-commerce landscape is experiencing unprecedented growth, with businesses seeking digital solutions to streamline ordering processes and strengthen partner relationships. The traditional phone-and-fax ordering model is rapidly giving way to sophisticated digital platforms.</p>
      
      <h3>The Evolution of B2B Ordering</h3>
      <p>Traditional B2B ordering processes are plagued by inefficiencies:</p>
      <ul>
        <li>Time-consuming manual order processing</li>
        <li>Lack of real-time inventory visibility</li>
        <li>Pricing errors and scheme misapplication</li>
        <li>Limited ordering hours affecting business flexibility</li>
        <li>Poor communication between distributors and retailers</li>
      </ul>
      
      <h3>OneRetail: The B2B Commerce Solution</h3>
      <p><strong>OneRetail</strong> transforms B2B relationships through a comprehensive ordering platform that benefits both distributors and retailers:</p>
      
      <h4>For Distributors:</h4>
      <ul>
        <li><strong>Automated Order Processing:</strong> 80% reduction in processing time</li>
        <li><strong>Real-time ERP Integration:</strong> Instant inventory and pricing updates</li>
        <li><strong>Advanced Analytics:</strong> Detailed insights into retailer behavior</li>
        <li><strong>Reduced Support Overhead:</strong> Self-service ordering and tracking</li>
      </ul>
      
      <h4>For Retailers:</h4>
      <ul>
        <li><strong>24/7 Ordering Convenience:</strong> Place orders anytime, anywhere</li>
        <li><strong>Live Inventory Visibility:</strong> Real-time stock levels and availability</li>
        <li><strong>Dynamic Pricing:</strong> Automatic scheme application and tier-based pricing</li>
        <li><strong>Order History & Tracking:</strong> Complete visibility into past and current orders</li>
      </ul>
      
      <h3>Impact on Business Relationships</h3>
      <p>Beyond operational efficiency, OneRetail strengthens distributor-retailer partnerships by:</p>
      <ul>
        <li>Providing transparency in pricing and availability</li>
        <li>Enabling better communication through integrated messaging</li>
        <li>Offering business insights that help retailers grow</li>
        <li>Reducing friction in the ordering process</li>
      </ul>
      
      <h3>The Future of B2B Commerce</h3>
      <p>As digital natives enter decision-making roles in businesses, the expectation for consumer-like B2B experiences will only grow. Platforms like OneRetail that combine functionality with user experience will define the next generation of B2B commerce.</p>
    `,
    author: "Meera Gupta",
    date: "2025-08-30",
    category: "B2B Commerce",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
    readTime: "5 min read",
    tags: ["B2B", "E-commerce", "OneRetail", "Partnerships"]
  },
  {
    id: 5,
    title: "Digital Transformation in Distribution: A Complete Guide for 2025",
    slug: "digital-transformation-distribution-guide-2025",
    excerpt: "A comprehensive roadmap for distribution companies looking to modernize their operations with integrated ERP, warehouse automation, and mobile solutions.",
    content: `
      <p>Digital transformation in distribution isn't just about adopting new technology—it's about fundamentally reimagining how products move from manufacturers to end customers. As we progress through 2025, the companies that have embraced digital transformation are seeing remarkable results.</p>
      
      <h3>The Distribution Technology Stack</h3>
      <p>Modern distribution companies are building comprehensive technology stacks that include:</p>
      <ul>
        <li><strong>Core ERP Systems:</strong> Managing financials, inventory, and operations</li>
        <li><strong>Warehouse Execution Systems:</strong> Optimizing fulfillment operations</li>
        <li><strong>Mobile Sales Platforms:</strong> Empowering field teams</li>
        <li><strong>B2B Commerce Portals:</strong> Serving retail partners</li>
        <li><strong>Analytics & BI Tools:</strong> Driving data-driven decisions</li>
      </ul>
      
      <h3>The Torero Softwares Ecosystem</h3>
      <p>At Torero Softwares, we've developed an integrated ecosystem that addresses all aspects of distribution:</p>
      
      <h4>1. Medica Ultimate ERP</h4>
      <p>The foundation of digital transformation, providing comprehensive business management capabilities with specialized features for healthcare distribution.</p>
      
      <h4>2. OnePicker Warehouse Execution</h4>
      <p>Advanced warehouse automation that increases accuracy and reduces fulfillment time through intelligent workflows.</p>
      
      <h4>3. OneSalesman Field Sales</h4>
      <p>Mobile-first sales platform that empowers field teams with paperless processes and route optimization.</p>
      
      <h4>4. OneRetail B2B Portal</h4>
      <p>Customer-facing platform that transforms the ordering experience and strengthens business relationships.</p>
      
      <h3>Implementation Roadmap</h3>
      <p>Successful digital transformation follows a structured approach:</p>
      <ol>
        <li><strong>Assessment Phase:</strong> Evaluate current processes and identify pain points</li>
        <li><strong>Foundation Building:</strong> Implement core ERP system</li>
        <li><strong>Process Optimization:</strong> Add warehouse and sales automation</li>
        <li><strong>Customer Experience:</strong> Launch B2B commerce platforms</li>
        <li><strong>Continuous Improvement:</strong> Leverage analytics for ongoing optimization</li>
      </ol>
      
      <h3>ROI and Business Impact</h3>
      <p>Companies completing digital transformation typically see:</p>
      <ul>
        <li>25-40% reduction in operational costs</li>
        <li>50-75% improvement in order accuracy</li>
        <li>30-50% increase in sales productivity</li>
        <li>60-80% reduction in order processing time</li>
        <li>Significant improvement in customer satisfaction</li>
      </ul>
    `,
    author: "Vikram Singh",
    date: "2025-08-25",
    category: "Digital Transformation",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    readTime: "8 min read",
    tags: ["Digital Transformation", "ERP", "Distribution", "Technology"]
  }
];

// Blog Categories
const categories = ["All", "Healthcare Technology", "Warehouse Management", "Sales Technology", "B2B Commerce", "Digital Transformation"];

// FloatingButton Component
const FloatingButton = () => {
  return (
    <div className="fixed z-[999999999] right-[30px] bottom-[30px] font-[Arial]">
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
        <div className="bg-green-600 shadow-[rgba(0,0,0,0.14)_0px_6px_8px_2px] h-14 w-14 rounded-[50%] bg-[url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NzguMTY1IDQ3OC4xNjUiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDQ3OC4xNjUgNDc4LjE2NSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiPjxwYXRoIGQ9Ik00NzguMTY1IDIzMi45NDZjMCAxMjguNTY3LTEwNS4wNTcgMjMyLjk2Ni0yMzQuNjc5IDIzMi45NjYtNDEuMTAyIDAtNzkuODE0LTEwLjU5OS0xMTMuNDQ1LTI4Ljk2OUwwIDQ3OC4xNjVsNDIuNDM3LTEyNS4wNGMtMjEuNDM4LTM1LjA2NS0zMy43Ny03Ni4yMDctMzMuNzctMTIwLjE1OUM4LjY2NyAxMDQuMzQgMTEzLjc2MyAwIDI0My40ODUgMGMxMjkuNjIzIDAgMjM0LjY4IDEwNC4zNCAyMzQuNjggMjMyLjk0NnpNMjQzLjQ4NSAzNy4wOThjLTEwOC44MDIgMC0xOTcuNDIyIDg3LjgwMy0xOTcuNDIyIDE5NS44NjggMCA0Mi45MTUgMTMuOTg2IDgyLjYwMyAzNy41NzYgMTE0Ljg3OWwtMjQuNTg2IDcyLjU0MiA3NS44NDktMjMuOTY4YzMxLjEyMSAyMC40ODEgNjguNDU3IDMyLjI5NiAxMDguNTgzIDMyLjI5NiAxMDguNzIzIDAgMTk3LjMyMy04Ny44NDMgMTk3LjMyMy0xOTUuOTA4IDAtMTA3Ljg4Ni04OC42LTE5NS43MDktMTk3LjMyMy0xOTUuNzA5ek0zNjEuOTMxIDI4Ni42MmMtMS4zOTUtMi4zMzEtNS4yMi0zLjc0Ni0xMC44OTgtNi44MTQtNS45MTctMi44NDktMzQuMDg5LTE2LjQ5Ny0zOS41MDgtMTguMzctNS4xNi0xLjkxMy04Ljk4Ni0yLjg0OS0xMi44MTEgMi44MjktNC4wMDUgNS42MzgtMTQuOTAzIDE4LjYyOS0xOC4yMyAyMi4zNTQtMy41NDYgMy43ODUtNi44NTQgNi4yNjQtMTIuNTUyIDEuNDM1LTUuNjE4LTIuODA5LTI0LjI2Ny04Ljg2Ni00Ni4yMDMtMjguMzkxLTE3LjA1NS0xNS4wNDItMjguNjctMzMuNzExLTMxLjk5Ny0zOS41MDgtMy40MjctNS43NTgtLjM5OC04LjgyNiAyLjQ3MS0xMS42MzUgMi42OS0yLjU5IDUuNzc4LTYuNzM0IDguNjI3LTEwLjA0MSAyLjk2OS0zLjI4NyAzLjkwNS01LjYzOCA1Ljc5OC05LjQyNCAxLjkxMy0zLjkwNS45MzYtNy4xOTItLjQ3OC0xMC4xNDEtMS40MTUtMi44NDktMTMuMDEtMzAuODgxLTE3Ljc1Mi00Mi4zMzctNC44NDEtMTEuNDE2LTkuNTQzLTkuNTIzLTEyLjg3MS05LjUyMy0zLjQ2NyAwLTcuMjEyLS40NzgtMTEuMTE3LS40NzgtMy43ODUgMC0xMC4wNDEgMS4zOTUtMTUuMzgxIDcuMTkyLTUuMiA1LjY1OC0yMC4xMjMgMTkuNDY1LTIwLjEyMyA0Ny41OTcgMCAyOC4wNTIgMjAuNjAxIDU1LjMwOCAyMy41NSA1OS4wNTMgMi44NjkgMy43ODUgMzkuNzQ3IDYzLjE5NyA5OC4zMDMgODYuMDcgNTguNDc2IDIyLjg3MiA1OC40NzYgMTUuMzIxIDY5LjExNSAxNC4zNjUgMTAuMzgtLjk1NiAzNC4wNjktMTMuODY3IDM4LjgxMS0yNy4wOTYgNC42Ni0xMy40NSA0LjY2LTI0Ljc2NiAzLjI0Ni0yNy4xMzd6IiBmaWxsPSIjRkZGIi8+PC9zdmc+)] bg-center bg-no-repeat bg-[length:30px] hover:scale-110 transition-transform cursor-pointer"></div>
      </a>
    </div>
  );
};

// Blog Post Card Component
const BlogCard = ({ post }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <article className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105">
      <div className="aspect-w-16 aspect-h-9 bg-gray-200 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <span className="bg-[#FF6B35] text-white px-3 py-1 rounded-full text-xs font-medium">
            {post.category}
          </span>
          <span>{formatDate(post.date)}</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="text-xl font-bold text-[#1E3A8A] mb-3 hover:text-[#FF6B35] transition-colors leading-tight">
          <Link to={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#FF6B35] rounded-full flex items-center justify-center text-white text-sm font-bold">
              {post.author.charAt(0)}
            </div>
            <span className="text-sm text-gray-600 font-medium">{post.author}</span>
          </div>
          <Link 
            to={`/blog/${post.slug}`}
            className="text-[#FF6B35] hover:text-[#E55B28] font-medium text-sm transition-colors flex items-center gap-1 group"
          >
            Read More 
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

// Blog List Component
const BlogList = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Filter posts by category
  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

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
        <main className="min-h-screen">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] py-20">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Open_Sans']">
                Torero Insights
              </h1>
              <p className="text-xl text-white/90 max-w-3xl mx-auto">
                Stay updated with the latest trends, insights, and innovations in distribution technology, ERP systems, and business automation
              </p>
            </div>
          </section>

          {/* Category Filter */}
          <section className="py-8 bg-white/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-wrap gap-4 justify-center">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                    }}
                    className={`px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 font-medium shadow-sm ${
                      selectedCategory === category
                        ? "bg-[#FF6B35] text-white shadow-lg"
                        : "bg-white text-[#1E3A8A] hover:bg-gray-50 hover:shadow-md border border-gray-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Blog Posts Grid */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4">
              {currentPosts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {currentPosts.map(post => (
                      <BlogCard key={post.id} post={post} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Previous
                      </button>
                      
                      {Array.from({ length: totalPages }, (_, index) => (
                        <button
                          key={index + 1}
                          onClick={() => setCurrentPage(index + 1)}
                          className={`px-4 py-2 rounded-lg transition-colors ${
                            currentPage === index + 1
                              ? "bg-[#FF6B35] text-white shadow-lg"
                              : "bg-white border border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {index + 1}
                        </button>
                      ))}
                      
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">No posts found in this category.</p>
                </div>
              )}
            </div>
          </section>
        </main>
        <Footer />
        <FloatingButton />
      </div>
    </div>
  );
};

// Individual Blog Post Component
const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="relative bg-white overflow-hidden">
        {/* Same gradient background as other pages */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/15 via-[#3B82F6]/8 to-transparent"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FF6B35]/12 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#1E3A8A]/12 to-transparent"></div>
        
        <div className="relative z-10">
          <Header />
          <main className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-[#1E3A8A] mb-4">Post Not Found</h1>
              <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
              <Link 
                to="/blog" 
                className="bg-[#FF6B35] text-white px-6 py-3 rounded-lg hover:bg-[#E55B28] transition-colors"
              >
                Back to Blog
              </Link>
            </div>
          </main>
          <Footer />
          <FloatingButton />
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Related posts (same category, excluding current post)
  const relatedPosts = blogPosts
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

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
          {/* Article Header */}
          <article className="max-w-4xl mx-auto px-4 py-16">
            {/* Breadcrumb */}
            <nav className="mb-8">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Link to="/" className="hover:text-[#FF6B35] transition-colors">Home</Link>
                <span>/</span>
                <Link to="/blog" className="hover:text-[#FF6B35] transition-colors">Blog</Link>
                <span>/</span>
                <span className="text-[#1E3A8A]">{post.title}</span>
              </div>
            </nav>

            {/* Article Meta */}
            <div className="mb-8">
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <span className="bg-[#FF6B35] text-white px-3 py-1 rounded-full text-xs font-medium">
                  {post.category}
                </span>
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-6 font-['Open_Sans']">
                {post.title}
              </h1>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#FF6B35] rounded-full flex items-center justify-center text-white text-lg font-bold">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-[#1E3A8A]">{post.author}</div>
                  <div className="text-sm text-gray-600">Author</div>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="mb-12">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-64 md:h-96 object-cover rounded-xl shadow-lg"
              />
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none mb-12 prose-headings:text-[#1E3A8A] prose-a:text-[#FF6B35] prose-strong:text-[#1E3A8A]">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            {/* Tags */}
            <div className="border-t pt-8 mb-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#1E3A8A] font-medium">Tags:</span>
                {post.tags.map(tag => (
                  <span 
                    key={tag}
                    className="bg-gray-100 text-[#1E3A8A] px-3 py-1 rounded-full text-sm hover:bg-[#FF6B35] hover:text-white transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="bg-white/80 backdrop-blur-sm py-16">
              <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-[#1E3A8A] mb-8 text-center">
                  Related Articles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {relatedPosts.map(relatedPost => (
                    <BlogCard key={relatedPost.id} post={relatedPost} />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] py-16">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-['Open_Sans']">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Discover how Torero Softwares can help modernize your distribution operations
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/contact"
                  className="bg-white text-[#1E3A8A] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                >
                  Contact Us
                </Link>
                <Link 
                  to="/products/medica"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-[#1E3A8A] transition-colors"
                >
                  Explore Products
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <FloatingButton />
      </div>
    </div>
  );
};

// Export both components
export { BlogList, BlogPost };
export default BlogList;
