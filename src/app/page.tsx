import ImageSlider from '@/components/ImageSlider';
import ProfessionalCard from '@/components/ProfessionalCard';
import { professionals } from '@/data/mockData';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.logo}></div>
          <h1 className={styles.title}>صلحلي</h1>
        </div>
        <p className={styles.subtitle}>المنصة الأولى للبحث عن المهنيين في منطقتك</p>
      </header>

      <section className={styles.sliderSection}>
        <ImageSlider />
      </section>

      <section className={styles.professionalsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>أفضل المهنيين</h2>
          <span className={styles.badge}>موصى بهم</span>
        </div>
        
        <div className={styles.grid}>
          {professionals.slice(0, 3).map((prof) => (
            <ProfessionalCard key={prof.id} professional={prof} />
          ))}
        </div>
      </section>
    </div>
  );
}
