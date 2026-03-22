import Link from 'next/link';
import { Zap, Droplet, Wrench, Hammer, Sparkles, Paintbrush, LucideIcon } from 'lucide-react';
import { Category } from '@/data/mockData';
import styles from './CategoryCard.module.css';

interface Props {
  category: Category;
}

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Droplet,
  Wrench,
  Hammer,
  Sparkles,
  Paintbrush
};

export default function CategoryCard({ category }: Props) {
  const IconComponent = iconMap[category.icon] || Wrench;

  return (
    <Link href={`/categories/${category.slug}`} className={styles.card}>
      <div 
        className={styles.iconContainer} 
        style={{ backgroundColor: `${category.color}15`, color: category.color }}
      >
        <IconComponent size={32} />
      </div>
      <h3 className={styles.name}>{category.name}</h3>
    </Link>
  );
}
