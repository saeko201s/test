"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid } from 'lucide-react';
import styles from './BottomNav.module.css';

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.bottomNav}>
      <Link href="/" className={`${styles.navItem} ${pathname === '/' ? styles.active : ''}`}>
        <Home size={24} className={styles.icon} />
        <span className={styles.label}>الرئيسية</span>
      </Link>
      
      <Link 
        href="/categories" 
        className={`${styles.navItem} ${pathname.startsWith('/categories') ? styles.active : ''}`}
      >
        <Grid size={24} className={styles.icon} />
        <span className={styles.label}>الاقسام</span>
      </Link>
    </nav>
  );
}
