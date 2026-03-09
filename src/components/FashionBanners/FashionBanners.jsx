import React from 'react';
import styles from './FashionBanners.module.css';

const FashionCard = ({ title, description, image, badgeTitle, badgeSub, isAlt }) => {
  return (
    <div className={`${styles.fashionCard} ${isAlt ? styles.alt : ''}`}>
      <div className={styles.fashionContent}>
        <h2>{title}</h2>
        <p>{description}</p>
        <a href="#" className={styles.seeMore}>see more →</a>
        
        <div className={styles.magazineBadge}>
          <div className={styles.badgeLine}></div>
          <div className={styles.badgeText}>
            <strong>{badgeTitle}</strong>
            <span>{badgeSub}</span>
          </div>
        </div>
      </div>
      <div className={styles.fashionImage}>
        <img src={image} alt={title} />
      </div>
    </div>
  );
};

const FashionBanners = () => {
  const banners = [
    {
      title: "Comfy Styles for Her",
      description: "Shop ShooraShop Fashion including clothing, shoes, jewelry, watches, bags and more.",
      image: "/assets/fashion/her.png",
      badgeTitle: "Top Handbags",
      badgeSub: "Big Save 30% off",
      isAlt: false
    },
    {
      title: "Comfy Styles for Him",
      description: "Shop ShooraShop Fashion including clothing, shoes, jewelry, watches, bags and more.",
      image: "/assets/fashion/him.png",
      badgeTitle: "Top Watches",
      badgeSub: "Big Save 30% off",
      isAlt: true
    }
  ];

  return (
    <section className={`${styles.fashionSection} container`}>
      {banners.map((b, i) => (
        <FashionCard key={i} {...b} />
      ))}
    </section>
  );
};

export default FashionBanners;
