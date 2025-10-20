import React, { useState } from 'react';

const menu = {
  kulfi: [
    { name: 'Malai', price: 60 },
    { name: 'Mango', price: 60 },
    { name: 'Pista', price: 60 },
    { name: 'Chickoo', price: 60 },
    { name: 'Choco Almond', price: 60 },
    { name: 'Lychee', price: 60 },
    { name: 'Kesar Pista', price: 60 },
    { name: 'Guava (Peru with Chilli)', price: 60 },
    { name: 'Gulkand', price: 60 },
    { name: 'Sugar Free Malai', price: 60 },
    { name: 'Malai Badam', price: 60 },
    { name: 'Badam Pista', price: 60 },
    { name: 'Casatta', price: 60 },
    { name: 'Kaju Draksh', price: 60 },
    { name: 'Carrot Halwa', price: 60 },
    { name: 'Rabadi Sitafal Kulfi', price: 60 },
    { name: 'Rabadi Dry Fruit Kulfi', price: 55 },
    { name: 'Rabadi Gulkand Kulfi', price: 45 },
    { name: 'Rabadi Mango Kulfi', price: 45 },
    { name: 'Rabadi Kulfi', price: 38 },
    { name: 'Kaju Badam Dry Fruit Mawa Kulfi', price: 35 },
    { name: 'Badam Pista Kesar Mawa Kulfi', price: 30 },
    { name: 'Sugar Free Mawa Kulfi', price: 30 },
    { name: 'Gulkand Mawa Kulfi', price: 25 },
    { name: 'Mango Mawa Kulfi', price: 25 },
    { name: 'Mawa Kulfi', price: 15 },
  ],
  lassi: [
    { name: 'Malai Lassi', price: 45 },
    { name: 'Mango Lassi', price: 45 },
    { name: 'Strawberry Lassi', price: 45 },
    { name: 'Gulkand Sangam Lassi', price: 55 },
  ],
  naturalIceCream: [
    { name: 'Tender Coconut' }, { name: 'Shahi Gulab' }, { name: 'Irish Coffee' },
    { name: 'Rajbogh' }, { name: 'Red Velvet Cheesecake' }, { name: 'Choco Chip' },
    { name: 'Roasted Almond' }, { name: 'Sugar Free Tender Coconut' }, { name: 'Butterscotch' },
    { name: 'Calcutta Pan' }, { name: 'Jelly Belly' }, { name: 'French Vanilla' },
    { name: 'Oreo' }, { name: 'Crunchy Caramel' }, { name: 'Dark Chocolate Crackle' },
  ],
  seasonal: [
    { name: 'Strawberry' }, { name: 'Sitafal' }, { name: 'Carrot Halwa' },
    { name: 'Black Grapes' }, { name: 'Alphonso Mango' }, { name: 'Jack Fruit' },
    { name: 'Black Jamun' }, { name: 'Musk Melon' }, { name: 'Pineapple' },
    { name: 'Lychee' }, { name: 'Jalebi' }, { name: 'Chickoo' },
    { name: 'Motichur' }, { name: 'Orange' }, { name: 'Thandai' }, { name: 'Gulab Jamun' },
  ],
  specials: [
    { name: 'Kulfi Shake / Naturals Shake' }, { name: 'Falooda' }, { name: 'Rangeela – 4 in 1' },
    { name: 'Malai Pot' }, { name: 'Kesar Pista Pot' }, { name: 'Desi Rabdi Pot' },
    { name: 'Chocolate / Nuts Topping' },
  ],
};

type Product = {
  name: string;
  price?: number;
};

type Category = keyof typeof menu;

const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
    <img src={`https://picsum.photos/400/300?image=${100 + index}`} alt={product.name} className="w-full h-48 object-cover" />
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-orange-900 mb-2 flex-grow">{product.name}</h3>
      <div className="flex justify-between items-center mt-4">
        {product.price ? (
          <p className="text-xl font-semibold text-stone-700">₹{product.price}</p>
        ) : <div />}
        <button className="bg-amber-500 text-orange-900 font-bold py-2 px-4 rounded-full text-sm hover:bg-amber-400 transition-all duration-300 shadow">
          Order Now
        </button>
      </div>
    </div>
  </div>
);

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Category>('kulfi');

  const TABS: { key: Category; label: string }[] = [
    { key: 'kulfi', label: 'Kulfi' },
    { key: 'lassi', label: 'Lassi' },
    { key: 'naturalIceCream', label: 'Natural Ice Cream' },
    { key: 'seasonal', label: 'Seasonal Flavours' },
    { key: 'specials', label: 'Satvik Specials' },
  ];

  return (
    <section id="products" className="py-20 bg-orange-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-orange-900 mb-8 text-center">Our Handcrafted Creations</h2>
        
        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-10">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-base md:text-lg font-semibold rounded-full transition-colors duration-300 ${
                activeTab === tab.key
                  ? 'bg-orange-800 text-white shadow-md'
                  : 'bg-white text-stone-600 hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {menu[activeTab].map((product, index) => (
            <ProductCard key={`${activeTab}-${product.name}`} product={product} index={index + TABS.findIndex(t => t.key === activeTab) * 20} />
          ))}
        </div>

        <div className="text-center mt-12">
            <p className="text-lg text-stone-700 bg-white inline-block p-4 rounded-lg shadow-md">
                Available in all flavours — <span className="font-bold">500ml</span> | <span className="font-bold">1800ml</span>
            </p>
        </div>
      </div>
    </section>
  );
};

export default Products;
