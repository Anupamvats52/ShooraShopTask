import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './ProductCard.module.css';

const ProductCard = ({ name, image, rating, reviews, price }) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.imageBox}>
        <img src={image} alt={name} />
      </div>
      <div className={styles.info}>
        <h3>{name}</h3>
        <div className={styles.rating}>
          {"★★★★★".slice(0, rating)} <span>{reviews} Reviews</span>
        </div>
        <div className={styles.price}>
          $ {price.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

const ProductGrid = ({ title, products }) => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < (scrollWidth - clientWidth - 10));
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [products]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8; // Scroll 80% of view
      const scrollTo = direction === 'left' 
        ? scrollRef.current.scrollLeft - scrollAmount 
        : scrollRef.current.scrollLeft + scrollAmount;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className={`${styles.productSection} container`}>
      <div className={styles.header}>
        <h2>{title}</h2>
        <div className={styles.controls}>
          <button 
            onClick={() => scroll('left')} 
            className={`${styles.scrollBtn} ${!showLeftArrow ? styles.hidden : ''}`} 
            disabled={!showLeftArrow}
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => scroll('right')} 
            className={`${styles.scrollBtn} ${!showRightArrow ? styles.hidden : ''}`} 
            disabled={!showRightArrow}
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <div 
        className={styles.scrollWrapper} 
        ref={scrollRef}
        onScroll={checkScroll}
      >
        {products.map((product, idx) => (
          <ProductCard key={idx} {...product} />
        ))}
      </div>
    </section>
  );
};

export { ProductCard, ProductGrid };
