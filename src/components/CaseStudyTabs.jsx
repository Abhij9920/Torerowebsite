import React from "react"
import { ChevronDown } from "lucide-react"

 function CaseStudyTabs({ items, activeTab, onTabChange }) {
  return (
    <div>
      {items.map((item, index) => {
        const isEven = index % 2 === 0;
        
        return (
          <section key={item.id} className="relative mb-16">
            <div className="relative flex flex-wrap md:flex-nowrap max-w-[1211px] mx-auto">
              
              {/* Image Section - Changes order based on index */}
              <div className={`relative flex min-h-px w-full md:w-[49.997%] ${
                isEven ? 'md:order-1' : 'md:order-2'
              }`}>
                <div className="relative content-start flex flex-wrap w-full p-2.5">
                  <div className="relative hidden md:block text-center w-full">
                    <div className="mb-[-45px] mt-[-45px] ml-3 mr-[63px]">
                      <div className="inline-block">
                        {item.image ? (
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full max-w-lg mx-auto rounded-lg"
                          />
                        ) : (
                          <div className="w-full max-w-lg mx-auto bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                            <span className="text-gray-500 text-lg">Case Study Image</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Section - Changes order based on index */}
              <div className={`relative flex min-h-px w-full md:w-[50.003%] ${
                isEven ? 'md:order-2' : 'md:order-1'
              }`}>
                <div className="relative content-start flex flex-wrap w-full p-2.5">
                  <div className="relative text-center md:text-start w-full mb-5">
                    <h2 className={`text-black text-2xl md:text-[28px] font-bold leading-[28.8px] md:leading-[33.6px] font-['Open_Sans'] ${
                      isEven ? 'text-center md:text-start' : 'text-center md:text-end'
                    }`}>
                      <span className={`text-2xl md:text-[28px] leading-[28.8px] md:leading-[33.6px] ${
                        isEven ? 'text-center md:text-start' : 'text-center md:text-end'
                      }`}>
                        {item.title}
                      </span>
                    </h2>
                  </div>

                  {/* Mobile Image - Always shows on mobile */}
                  <div className="relative block md:hidden text-center w-full mb-5">
                    <div className="-m-7">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full max-w-lg mx-auto rounded-lg"
                        />
                      ) : (
                        <div className="w-full max-w-lg mx-auto bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                          <span className="text-gray-500 text-lg">Case Study Image</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="relative w-full">
                    <div className="text-left">
                      {/* Challenges Tab */}
                      <div className="border border-neutral-300 border-solid">
                        <button
                          onClick={() => onTabChange(item.id, "challenges")}
                          className={`font-bold bg-white leading-[14.592px] md:leading-4 px-[15px] md:px-5 py-3 md:py-[15px] w-full text-left flex justify-between items-center ${
                            activeTab[item.id] === "challenges" ? "text-brand-primary" : "text-black"
                          }`}
                        >
                          Challenges Faced
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              activeTab[item.id] === "challenges" ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {activeTab[item.id] === "challenges" && (
                          <div className="text-black text-[15px] border-t-neutral-300 leading-[27.8571px] px-[15px] md:px-5 py-[7px] md:py-[15px] border-t">
                            <p className="mb-[15px]">{item.challenges}</p>
                          </div>
                        )}
                      </div>

                      {/* Solution Tab */}
                      <div className="border-b border-l border-r border-neutral-300">
                        <button
                          onClick={() => onTabChange(item.id, "solution")}
                          className={`font-bold bg-white leading-[14.592px] md:leading-4 px-[15px] md:px-5 py-3 md:py-[15px] w-full text-left flex justify-between items-center ${
                            activeTab[item.id] === "solution" ? "text-brand-primary" : "text-black"
                          }`}
                        >
                          Our Solution
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              activeTab[item.id] === "solution" ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {activeTab[item.id] === "solution" && (
                          <div className="text-black text-[15px] border-t-neutral-300 leading-[27.8571px] px-[15px] md:px-5 py-[7px] md:py-[15px] border-t">
                            <p className="mb-[15px]">{item.solution}</p>
                          </div>
                        )}
                      </div>

                      {/* Results Tab */}
                      <div className="border-b border-l border-r border-neutral-300">
                        <button
                          onClick={() => onTabChange(item.id, "results")}
                          className={`font-bold bg-white leading-[14.592px] md:leading-4 px-[15px] md:px-5 py-3 md:py-[15px] w-full text-left flex justify-between items-center ${
                            activeTab[item.id] === "results" ? "text-brand-primary" : "text-black"
                          }`}
                        >
                          Results
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              activeTab[item.id] === "results" ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {activeTab[item.id] === "results" && (
                          <div className="text-black text-[15px] border-t-neutral-300 leading-[27.8571px] px-[15px] md:px-5 py-[7px] md:py-[15px] border-t">
                            <ul className="ml-[45px] mb-[22.5px] pl-0">
                              {item.results.map((result, resultIndex) => (
                                <li key={resultIndex}>{result}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  )
}
export { CaseStudyTabs };