import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Hero.module.css';

const DeliveryBanner = () => {
  return (
    <section className={styles.bannerWrapper}>
      <div className={`${styles.banner} container`}>
        <div className={styles.bannerContent}>
          <h1>ShooraShop Delivers to You</h1>
          <button className={styles.shopNow}>Shop now</button>
        </div>
        <div className={styles.bannerImage}>
          <img src="/assets/hero-banner.png" alt="Delivery Dog" />
        </div>
      </div>
    </section>
  );
};

const slides = [
  {
    title: "SHOP COMPUTER & ACCESSORIES",
    description: "Shop Laptops, desktops, Monitors, Laptops, pc gaming, hardrives and electronics accessories and more.",
    image: "/assets/headphones.png",
    category: "WIRELESS HEADPHONES",
    productName: "JBL T460BT Black Headphones",
    price: 125.00,
    discount: "40% OFF",
    rating: 5,
    reviews: 1311
  },
  {
    title: "UPGRADE YOUR GAMING SETUP",
    description: "Experience next-level immersion with our curated collection of high-performance gaming gear and peripherals.",
    image: "/assets/cat-vr.png",
    category: "VR GAMING",
    productName: "Oculus Quest 2 Pro VR",
    price: 299.00,
    discount: "20% OFF",
    rating: 5,
    reviews: 842
  }
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <section className={styles.slider}>
        <div className={styles.sliderControls}>
          <button onClick={prevSlide} className={styles.arrowBtn} aria-label="Previous slide">
            <ChevronLeft size={24} />
          </button>
          <button onClick={nextSlide} className={styles.arrowBtn} aria-label="Next slide">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className={styles.sliderDots}>
          {slides.map((_, idx) => (
            <div 
              key={idx} 
              className={`${styles.dot} ${currentSlide === idx ? styles.active : ''}`}
              onClick={() => setCurrentSlide(idx)}
            ></div>
          ))}
        </div>
        
        <div className={styles.sliderContent} key={currentSlide}>
          <div className={styles.textSide}>
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
            <button className={styles.viewMore}>View more</button>
          </div>
          
          <div className={styles.productSide}>
            <div className={styles.badge}>{slide.discount}</div>
            <div className={styles.productInfo}>
              <span className={styles.category}>{slide.category}</span>
              <h3>{slide.productName}</h3>
              <div className={styles.rating}>
                <span className={styles.stars}>{"★★★★★".slice(0, slide.rating)}</span>
                <span className={styles.reviewsCount}>{slide.reviews} Reviews</span>
              </div>
              <div className={styles.price}>
                $ {slide.price.toFixed(2)}
              </div>
              <a href="#" className={styles.viewLink}>
                View More <span className={styles.longArrow}></span>
              </a>
            </div>
            <div className={styles.imageContainer}>
              <img src={slide.image} alt={slide.productName} className={styles.productImage} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export { DeliveryBanner, HeroBanner };
