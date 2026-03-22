"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { sliderData } from '@/data/mockData';
import styles from './ImageSlider.module.css';

export default function ImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderData.length);
    }, 5000); // 5 seconds interval
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.sliderContainer}>
      {sliderData.map((slide, index) => (
        <div 
          key={slide.id}
          className={`${styles.slide} ${index === currentIndex ? styles.active : ''}`}
        >
          <Image 
            src={slide.image} 
            alt={slide.title} 
            fill 
            className={styles.image}
            priority={index === 0}
          />
          <div className={styles.overlay}>
            <div className={styles.textContainer}>
              <h2 className={styles.title}>{slide.title}</h2>
              <p className={styles.description}>{slide.description}</p>
            </div>
          </div>
        </div>
      ))}
      
      {/* Indicators */}
      <div className={styles.indicators}>
        {sliderData.map((_, index) => (
          <div 
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.dotActive : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
