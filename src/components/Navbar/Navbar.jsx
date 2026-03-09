import React from 'react';
import { Search, User, Heart, ShoppingBag, LayoutGrid } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={`${styles.container} container`}>
        <div className={styles.logo}>
          ShooraShop
        </div>
        
        <div className={styles.navLinks}>
          <a href="#" className={styles.navItem}>
            <LayoutGrid size={18} />
            <span>ALL</span>
          </a>
          <a href="#" className={styles.navItem}>Today's Deals</a>
          <a href="#" className={styles.navItem}>Gift Cards</a>
          <a href="#" className={styles.navItem}>Registry & Gifting</a>
        </div>

        <div className={styles.searchBar}>
          <div className={styles.searchWrapper}>
            <input type="text" placeholder="Search..." className={styles.searchInput} />
            <Search className={styles.searchIcon} size={18} />
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.iconButton}>
            <User size={22} />
          </button>
          <button className={styles.iconButton}>
            <Heart size={22} />
          </button>
          <button className={styles.iconButton}>
            <ShoppingBag size={22} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
