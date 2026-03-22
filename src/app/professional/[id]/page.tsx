"use client";

import { use, useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Phone, Briefcase, ChevronDown, ChevronUp, CheckCircle2, AlertTriangle, Circle } from 'lucide-react';
import { professionals, Service } from '@/data/mockData';
import styles from './page.module.css';

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProfessionalDetailsPage({ params }: Props) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const professional = professionals.find(p => p.id === id);

  const [expandedType, setExpandedType] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [descriptionStr, setDescriptionStr] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Group services by type
  const groupedServices = useMemo(() => {
    if (!professional) return {};
    return professional.services.reduce((acc, service) => {
      if (!acc[service.type]) acc[service.type] = [];
      acc[service.type].push(service);
      return acc;
    }, {} as Record<string, Service[]>);
  }, [professional]);

  const toggleType = (type: string) => {
    setExpandedType(expandedType === type ? null : type);
  };

  const toggleService = (service: Service) => {
    setSelectedServices(prev => {
      const isSelected = prev.find(s => s.id === service.id);
      if (isSelected) {
        return prev.filter(s => s.id !== service.id);
      } else {
        return [...prev, service];
      }
    });
  };

  const totalPrice = selectedServices.reduce((sum, s) => sum + s.priceValue, 0);

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  if (!professional) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <p>الصفحة غير موجودة</p>
          <Link href="/" className={styles.backButton}>العودة للرئيسية</Link>
        </div>
      </div>
    );
  }

  // Success view
  if (isSubmitted) {
    return (
      <div className={styles.container}>
        <div className={styles.successState}>
          <CheckCircle2 size={64} className={styles.successIcon} />
          <h2>تم إرسال طلبك بنجاح</h2>
          <p>سوف يتصل بك الـ {professional.categorySlug === 'electrician' ? 'كهربائي' : professional.categorySlug === 'plumbing' ? 'سباك' : 'مختص'} {professional.name} قريباً.</p>
          <p className={styles.summaryText}>إجمالي السعر المبدئي: {totalPrice.toLocaleString()} د.ع</p>
          <Link href="/" className={styles.backButton}>العودة للرئيسية</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href={`/categories/${professional.categorySlug}`} className={styles.backIcon}>
          <ArrowRight size={24} />
        </Link>
        <h1 className={styles.title}>تفاصيل المهني</h1>
      </header>

      <div className={styles.profileSection}>
        <div className={styles.profileHeader}>
          <Image 
            src={professional.image} 
            alt={professional.name} 
            width={80} 
            height={80} 
            className={styles.profileImage}
          />
          <div className={styles.profileInfo}>
            <h2 className={styles.name}>{professional.name}</h2>
            <div className={styles.rating}>
              <Star size={16} className={styles.starIcon} fill="currentColor" />
              <span>{professional.rating} تقييم</span>
            </div>
          </div>
        </div>
        <div className={styles.contactRow}>
          <Briefcase size={20} className={styles.icon} />
          <span>{professional.specialty}</span>
        </div>
      </div>

      <div className={styles.servicesSection}>
        <h3 className={styles.sectionTitle}>الخدمات (اختر ما تحتاجه)</h3>
        <div className={styles.typesList}>
          {Object.entries(groupedServices).map(([type, services]) => (
            <div key={type} className={styles.typeGroup}>
              <div 
                className={`${styles.typeHeader} ${expandedType === type ? styles.typeHeaderActive : ''}`}
                onClick={() => toggleType(type)}
              >
                <span className={styles.typeName}>{type}</span>
                {expandedType === type ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
              
              {expandedType === type && (
                <div className={styles.servicesList}>
                  {services.map(service => {
                    const isSelected = selectedServices.some(s => s.id === service.id);
                    return (
                      <div 
                        key={service.id} 
                        className={`${styles.serviceCard} ${isSelected ? styles.serviceCardSelected : ''}`}
                        onClick={() => toggleService(service)}
                      >
                        <div className={styles.serviceCheck}>
                          {isSelected ? <CheckCircle2 size={24} className={styles.checkedIcon} /> : <Circle size={24} className={styles.uncheckedIcon} />}
                        </div>
                        <div className={styles.serviceContent}>
                          <div className={styles.serviceHeader}>
                            <h4 className={styles.serviceTitle}>{service.title}</h4>
                            <span className={styles.servicePrice}>{service.priceText}</span>
                          </div>
                          <p className={styles.serviceDescription}>{service.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Bottom Bar */}
      {selectedServices.length > 0 && (
        <div className={styles.floatingBar}>
          <div className={styles.floatingInfo}>
            <div className={styles.totalPrice}>
              المجموع: <span>{totalPrice.toLocaleString()} د.ع</span>
            </div>
            <div className={styles.priceNote}>يتغير السعر حسب الاتفاق إلى الأقل</div>
          </div>
          <button className={styles.orderBtn} onClick={() => setIsModalOpen(true)}>طلب الان</button>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h3>تأكيد الطلب</h3>
              <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            
            <div className={styles.warningBox}>
              <AlertTriangle size={20} className={styles.warningIcon} />
              <span>تحذير: السعر لا يشمل المواد، أجور العمل فقط.</span>
            </div>

            <div className={styles.selectedSummary}>
              <p>الخدمات المطلوبة: {selectedServices.length}</p>
              <p>المجموع: <strong>{totalPrice.toLocaleString()} د.ع</strong></p>
            </div>

            <div className={styles.formGroup}>
              <label>وصف إضافي للمشكلة (اختياري)</label>
              <textarea 
                placeholder="اكتب تفاصيل المشكلة هنا ليتمكن المختص من فهمها بشكل أفضل..."
                value={descriptionStr}
                onChange={(e) => setDescriptionStr(e.target.value)}
                rows={4}
              />
            </div>

            <button className={styles.submitBtn} onClick={handleSubmit}>تم (تأكيد الطلب)</button>
          </div>
        </div>
      )}
    </div>
  );
}
