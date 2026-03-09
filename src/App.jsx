import React from 'react';
import Navbar from './components/Navbar/Navbar';
import { DeliveryBanner, HeroBanner } from './components/Hero/Hero';
import InfoBar from './components/InfoBar/InfoBar';
import { ProductGrid } from './components/Product/Product';
import { CategoryGrid, PromoBanners } from './components/Categories/Categories';
import FashionBanners from './components/FashionBanners/FashionBanners';
import './App.css';

function App() {
  const lastViewedProducts = [
    { name: "Nike Air man light", image: "/assets/nike-green.png", rating: 5, reviews: 131, price: 212.00 },
    { name: "Apple Watch Series 7", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800", rating: 5, reviews: 842, price: 399.00 },
    { name: "Sony WH-1000XM4", image: "/assets/headphones.png", rating: 5, reviews: 1311, price: 299.00 },
    { name: "Oculus Quest 2", image: "/assets/cat-vr.png", rating: 4, reviews: 521, price: 299.00 },
    { name: "Logitech G Pro X", image: "/assets/promos/controller.png", rating: 5, reviews: 242, price: 129.00 },
    { name: "Kindle Paperwhite", image: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&q=80&w=800", rating: 5, reviews: 1024, price: 139.00 },
    { name: "Nintendo Switch", image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&q=80&w=800", rating: 5, reviews: 2311, price: 349.00 },
    { name: "Fujifilm X-T4", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800", rating: 5, reviews: 412, price: 1699.00 },
  ];

  return (
    <div className="app">
      <Navbar />
      
      <main>
        {/* User order: HeroBanner, InfoBar, CategoryGrid, PromoBanners, DeliveryBanner, LastViewed (x2), FashionBanners */}
        <HeroBanner />
        <InfoBar />
        <CategoryGrid />
        <PromoBanners />
        <DeliveryBanner />
        
        <ProductGrid title="Last Viewed" products={lastViewedProducts} />
        <ProductGrid title="Today's Recommended Deals" products={lastViewedProducts} />
        
        <FashionBanners />
      </main>
      
      <footer className="footer container">
        <p>© 2026 ShooraShop. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
