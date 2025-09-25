import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ImageCarousel = ({ images, className }) => {
  // Debug: Log what images we're receiving
  console.log('ImageCarousel received:', {
    images,
    imagesLength: images?.length,
    firstImage: images?.[0]
  });

  if (!images || images.length === 0) {
    console.log('ImageCarousel: No images provided');
    return (
      <div className={`bg-gray-200 rounded-lg flex items-center justify-center h-48 ${className}`}>
        <span className="text-gray-500">No images to display</span>
      </div>
    );
  }

  // If only one image, don't use swiper
  if (images.length === 1) {
    console.log('ImageCarousel: Single image, using simple img tag');
    return (
      <div className={`relative ${className}`}>
        <img 
          src={images[0]} 
          alt="Product"
          className="w-full h-auto object-contain rounded-lg"
          onLoad={() => console.log('✅ Single image loaded:', images[0])}
          onError={(e) => {
            console.error('❌ Single image failed to load:', images[0]);
            e.target.style.backgroundColor = '#fee2e2';
            e.target.style.border = '2px dashed #ef4444';
          }}
        />
      </div>
    );
  }

  console.log('ImageCarousel: Using Swiper with', images.length, 'images');

  return (
    <div className={`relative ${className}`}>
      {/* Debug info */}
      <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs p-1 z-50 rounded">
        Swiper: {images.length} images
      </div>
      
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation={{
          prevEl: '.swiper-button-prev',
          nextEl: '.swiper-button-next',
        }}
        pagination={{ 
          clickable: true,
          el: '.swiper-pagination'
        }}
        loop={images.length > 1}
        autoplay={images.length > 1 ? {
          delay: 3000,
          disableOnInteraction: false,
        } : false}
        className="w-full h-full rounded-lg"
        onSwiper={(swiper) => console.log('Swiper initialized:', swiper)}
        onSlideChange={(swiper) => console.log('Slide changed to:', swiper.activeIndex)}
      >
        {images.map((src, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              {/* Debug info for each slide */}
              <div className="absolute top-1 right-1 bg-green-500 text-white text-xs p-1 z-10 rounded">
                {index + 1}
              </div>
              <img 
                src={src} 
                alt={`Slide ${index + 1}`} 
                className="w-full h-auto object-contain rounded-lg"
                onLoad={() => console.log(`✅ Carousel image ${index + 1} loaded:`, src)}
                onError={(e) => {
                  console.error(`❌ Carousel image ${index + 1} failed to load:`, src);
                  e.target.style.backgroundColor = '#fee2e2';
                  e.target.style.border = '2px dashed #ef4444';
                  e.target.alt = `Failed to load slide ${index + 1}`;
                }}
              />
            </div>
          </SwiperSlide>
        ))}
        
        {/* Custom navigation buttons */}
        <div className="swiper-button-prev"></div>
        <div className="swiper-button-next"></div>
        <div className="swiper-pagination"></div>
      </Swiper>
    </div>
  );
};

export default ImageCarousel;