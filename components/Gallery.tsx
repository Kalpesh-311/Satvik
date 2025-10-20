
import React from 'react';

const images = [
  "https://picsum.photos/id/102/400/400",
  "https://picsum.photos/id/103/400/400",
  "https://picsum.photos/id/218/400/400",
  "https://picsum.photos/id/234/400/400",
  "https://picsum.photos/id/312/400/400",
  "https://picsum.photos/id/349/400/400",
  "https://picsum.photos/id/431/400/400",
  "https://picsum.photos/id/488/400/400",
];

const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-orange-900 mb-12">Moments of Delight</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md">
              <img 
                src={src} 
                alt={`Satvik Dairy delight ${index + 1}`} 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
