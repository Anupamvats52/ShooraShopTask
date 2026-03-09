import React, { useState } from 'react';
import { Package, Headphones, UtensilsCrossed, UserCircle } from 'lucide-react';
import styles from './InfoBar.module.css';

const InfoBar = () => {
  const [activeItem, setActiveItem] = useState(0);

  const items = [
    {
      id: 0,
      icon: <UserCircle size={28} className={styles.avatarIcon} />,
      title: "Hi User",
      subtitle: "top Recommendations for you 👉",
      type: "user"
    },
    {
      id: 1,
      icon: <Package size={24} />,
      title: "Your Orders",
      subtitle: "View your orders"
    },
    {
      id: 2,
      icon: <Headphones size={24} />,
      title: "Electronics",
      subtitle: "Big Save 20%"
    },
    {
      id: 3,
      icon: <UtensilsCrossed size={24} />,
      title: "Home & Kitchen",
      subtitle: "Big Save 20%"
    }
  ];

  return (
    <div className={`${styles.infoBarWrapper} container`}>
      <div className={styles.scrollContainer}>
        {items.map((item) => (
          <div 
            key={item.id} 
            className={`${styles.card} ${activeItem === item.id ? styles.active : ''}`}
            onClick={() => setActiveItem(item.id)}
          >
            <div className={styles.iconBox}>
              {item.icon}
            </div>
            <div className={styles.textBox}>
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </div>
            {activeItem === item.id && <div className={styles.indicator} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoBar;
