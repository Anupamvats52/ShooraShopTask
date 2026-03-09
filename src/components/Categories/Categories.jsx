import React from 'react';
import styles from './Categories.module.css';

const CategoryCard = ({ image, title }) => {
  return (
    <div className={styles.categoryCard}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.bgImage} />
        <div className={styles.overlay}>
          <h3 className={styles.label}>{title}</h3>
        </div>
      </div>
    </div>
  );
};

const CategoryGrid = () => {
  const categories = [
    { title: "Beauty Picks", image: "/assets/cat-beauty.png" },
    { title: "Computer & Accessories", image: "/assets/cat-computer.png" },
    { title: "Video Games", image: "/assets/cat-vr.png" },
    { title: "Video Games", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section className={`${styles.categorySection} container`}>
      <h2 className={styles.sectionTitle}>Shop by Categories</h2>
      <div className={styles.grid}>
        {categories.map((cat, idx) => (
          <CategoryCard key={idx} {...cat} />
        ))}
      </div>
    </section>
  );
};

const PromoBanners = () => {
  return (
    <section className={`${styles.promoSection} container`}>
      <div className={styles.promoCard}>
        <div className={styles.promoContent}>
          <h2>ShooraShop Basics</h2>
          <a href="#" className={styles.shopLink}>Shop now →</a>
        </div>
        <div className={styles.promoImage}>
          <img src="/assets/promos/controller.png" alt="Gaming Controller" />
        </div>
      </div>

      <div className={styles.promoCard}>
        <div className={styles.promoContent}>
          <h2>Deals & Promotion</h2>
          <a href="#" className={styles.shopLink}>Shop now →</a>
        </div>
        <div className={styles.promoImage}>
          <img src="/assets/promos/clock.png" alt="Alarm Clock" />
        </div>
      </div>
    </section>
  );
};

export { CategoryGrid, PromoBanners };
