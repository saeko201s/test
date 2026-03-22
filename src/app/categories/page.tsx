import { categories } from '@/data/mockData';
import CategoryCard from '@/components/CategoryCard';
import styles from './page.module.css';

export default function CategoriesPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>جميع الأقسام</h1>
        <p className={styles.subtitle}>اختر القسم المطلوب للبحث عن المهنيين</p>
      </header>

      <div className={styles.grid}>
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
