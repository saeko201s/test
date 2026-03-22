import Link from 'next/link';
import Image from 'next/image';
import { Star, Phone, Briefcase } from 'lucide-react';
import { Professional } from '@/data/mockData';
import styles from './ProfessionalCard.module.css';

interface Props {
  professional: Professional;
}

export default function ProfessionalCard({ professional }: Props) {
  return (
    <Link href={`/professional/${professional.id}`} className={styles.card}>
      <div className={styles.header}>
        <div className={styles.imageContainer}>
          <Image 
            src={professional.image} 
            alt={professional.name} 
            width={60} 
            height={60} 
            className={styles.image} 
          />
        </div>
        <div className={styles.info}>
          <h3 className={styles.name}>{professional.name}</h3>
          <div className={styles.rating}>
            <Star size={14} className={styles.starIcon} fill="currentColor" />
            <span>{professional.rating}</span>
          </div>
        </div>
      </div>
      
      <div className={styles.details}>
        <div className={styles.detailRow}>
          <Briefcase size={16} className={styles.icon} />
          <span>{professional.specialty}</span>
        </div>
        <div className={styles.detailRow}>
          <Phone size={16} className={styles.icon} />
          <span dir="ltr">{professional.phone}</span>
        </div>
      </div>
    </Link>
  );
}
