import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const FeatureSection = ({ tag, title, buttonText, buttonUrl, imageUrl, imageCarousel, features, layout, onLearnMore }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const isImageLeft = layout === 'image-left';

  const handleLearnMore = () => {
    if (onLearnMore) {
      onLearnMore();
    } else if (buttonUrl) {
      window.location.href = buttonUrl;
    }
  };

  // Handle image selection - use carousel if available, otherwise main image
  const availableImages = imageCarousel && imageCarousel.length > 0 ? imageCarousel : (imageUrl ? [imageUrl] : []);
  const currentImage = availableImages[currentImageIndex] || availableImages[0];

  const nextImage = () => {
    if (availableImages.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % availableImages.length);
    }
  };

  const prevImage = () => {
    if (availableImages.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + availableImages.length) % availableImages.length);
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  const content = (
    <div className="flex flex-col justify-center">
      {/* Product Tag */}
      <div className="inline-flex items-center px-3 py-1 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] text-xs font-bold rounded-full mb-3 w-fit backdrop-blur-sm">
        {tag}
      </div>
      
      {/* Title */}
      <h3 className="text-2xl lg:text-3xl font-bold text-[#1E3A8A] mb-5 leading-tight">{title}</h3>
      
      {/* Features */}
      <div className="space-y-5 mb-6">
        {features && features.map((feature, index) => (
          <div key={index} className="group">
            <div className="flex items-start gap-3">
              {/* Feature bullet with gradient */}
              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#FF6B35] mt-2 flex-shrink-0"></div>
              <div className="flex-1">
                <h4 className="font-bold text-lg text-[#1E3A8A] mb-1 group-hover:text-[#FF6B35] transition-colors duration-200">
                  {feature.title}
                </h4>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Learn More Button */}
      <button
        onClick={handleLearnMore}
        className="group relative inline-flex items-center gap-2 self-start px-6 py-3 bg-[#FF6B35] hover:bg-[#E55B28] text-white font-semibold text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
      >
        <span className="relative z-10">{buttonText || "Learn More"}</span>
        <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
        
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35] to-[#F97316] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </button>
    </div>
  );

  const imageContent = (
    <div className="relative group">      
      {/* Subtle background blur for depth */}
      <div className="absolute -inset-4 bg-gradient-to-r from-[#1E3A8A]/5 to-[#FF6B35]/5 blur-2xl rounded-2xl"></div>
      
      {/* Image container */}
      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-white/50">
        {currentImage ? (
          <div className="relative">
            {/* Main Image */}
            <img 
              src={currentImage} 
              alt={tag} 
              className="w-full h-auto object-contain rounded-xl max-h-96"
              onLoad={() => {
                console.log('✅ Image loaded successfully:', currentImage);
                console.log('Image type:', typeof currentImage);
              }}
              onError={(e) => {
                console.error('❌ Image failed to load:', currentImage);
                console.error('Image type:', typeof currentImage);
                console.error('Error event:', e);
                
                // Visual error indicator
                e.target.style.backgroundColor = '#fee2e2';
                e.target.style.border = '3px solid #ef4444';
                e.target.style.minHeight = '200px';
                e.target.style.display = 'flex';
                e.target.style.alignItems = 'center';
                e.target.style.justifyContent = 'center';
                e.target.style.color = '#ef4444';
                e.target.alt = `❌ Failed to load image for ${tag}`;
              }}
            />

            {/* Navigation arrows for multiple images */}
            {availableImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <ChevronRight size={20} />
                </button>

                {/* Image counter */}
                <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
                  {currentImageIndex + 1} / {availableImages.length}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center">
            <span className="text-gray-500">No image available for {tag}</span>
          </div>
        )}
      </div>

      {/* Thumbnail navigation for multiple images */}
      {availableImages.length > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          {availableImages.map((img, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                index === currentImageIndex
                  ? 'border-[#1E3A8A] shadow-lg scale-110'
                  : 'border-gray-200 hover:border-[#FF6B35] opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.backgroundColor = '#fee2e2';
                  e.target.style.border = '1px solid #ef4444';
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className={`${isImageLeft ? 'order-1' : 'order-1 lg:order-2'}`}>
        {imageContent}
      </div>
      <div className={`${isImageLeft ? 'order-2' : 'order-2 lg:order-1'}`}>
        {content}
      </div>
    </div>
  );
};

export default FeatureSection;
