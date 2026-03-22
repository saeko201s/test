import { use } from 'react';
import Link from 'next/link';
import { ArrowRight, Frown } from 'lucide-react';
import { categories, professionals } from '@/data/mockData';
import ProfessionalCard from '@/components/ProfessionalCard';
import styles from './page.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export default function CategoryDetailsPage({ params }: Props) {
  // Fix Next.js 15 params unwrapping using Next's React.use
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const category = categories.find(c => c.slug === slug);
  const filteredProfessionals = professionals.filter(p => p.categorySlug === slug);

  if (!category) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <Frown size={48} color="var(--text-muted)" />
          <p>القسم غير موجود</p>
          <Link href="/categories" className={styles.backButton}>العودة للأقسام</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/categories" className={styles.backIcon}>
          <ArrowRight size={24} />
        </Link>
        <h1 className={styles.title}>مهنيو قسم {category.name}</h1>
      </header>

      <div className={styles.content}>
        {filteredProfessionals.length > 0 ? (
          <div className={styles.list}>
            {filteredProfessionals.map((prof) => (
              <ProfessionalCard key={prof.id} professional={prof} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>لا يوجد مهنيين في هذا القسم حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
}
