export interface Slide {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: string; // we can map this to a lucide-react icon name or just use text
  color: string;
}

export interface Service {
  id: string;
  type: string; // e.g., "تصليح", "تنصيب", "تأسيس"
  title: string;
  description: string;
  priceText: string;
  priceValue: number;
}

export interface Professional {
  id: string;
  name: string;
  phone: string;
  specialty: string;
  categorySlug: string;
  rating: number; // 1-5
  image: string;
  services: Service[];
}

export const sliderData: Slide[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
    title: "خدمات كهربائية متكاملة",
    description: "أفضل المهندسين والفنيين لجميع أعمال الكهرباء بأعلى معايير الجودة والأمان.",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop",
    title: "صيانة وتأسيس الصحيات",
    description: "خدمات سباكة وصيانة شبكات المياه بحلول عصرية ومضمونة.",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800&auto=format&fit=crop",
    title: "أعمال البناء والتشييد",
    description: "خبراء في البناء والترميم والتصميم الداخلي لتحقيق منزل أحلامك.",
  }
];

export const categories: Category[] = [
  { id: "c1", slug: "electrician", name: "كهربائي", icon: "Zap", color: "#f59e0b" },
  { id: "c2", slug: "plumbing", name: "صيانة ماء", icon: "Droplet", color: "#3b82f6" },
  { id: "c3", slug: "appliances", name: "صيانة أجهزة", icon: "Wrench", color: "#ef4444" },
  { id: "c4", slug: "builder", name: "بناء", icon: "Hammer", color: "#8b5cf6" },
  { id: "c5", slug: "cleaning", name: "تنظيف", icon: "Sparkles", color: "#10b981" },
  { id: "c6", slug: "painter", name: "صباغ", icon: "Paintbrush", color: "#ec4899" },
];

export const professionals: Professional[] = [
  {
    id: "p1",
    name: "أحمد علي",
    phone: "0770 123 4567",
    specialty: "تأسيس وصيانة كهرباء منازل",
    categorySlug: "electrician",
    rating: 4.8,
    image: "https://i.pravatar.cc/150?img=11",
    services: [
      { id: "s1", type: "تصليح", title: "تصليح نقطة كهرباء", description: "تصليح أو استبدال نقاط", priceText: "15,000 د.ع", priceValue: 15000 },
      { id: "s2", type: "تأسيس", title: "تأسيس غرفة", description: "تأسيس شبكة كهرباء متكاملة لغرفة من الصفر", priceText: "150,000 د.ع", priceValue: 150000 },
      { id: "s3", type: "تصليح", title: "تصليح سخان الماء", description: "فحص وتصليح أعطال السخان الكهربائي", priceText: "50,000 د.ع", priceValue: 50000 },
      { id: "s3_1", type: "تنصيب", title: "تنصيب سخان ماء", description: "تثبيت وربط سخان ماء جديد", priceText: "50,000 د.ع", priceValue: 50000 },
      { id: "s3_2", type: "تنصيب", title: "تنصيب ثريا", description: "تعليق وربط ثريا في السقف", priceText: "25,000 د.ع", priceValue: 25000 }
    ]
  },
  {
    id: "p2",
    name: "مصطفى كريم",
    phone: "0780 987 6543",
    specialty: "تصليح جميع أعطال السباكة",
    categorySlug: "plumbing",
    rating: 4.5,
    image: "https://i.pravatar.cc/150?img=12",
    services: [
      { id: "s4", type: "تصليح", title: "صيانة ماطور ماء", description: "تصليح أو استبدال ماطور الماء مع الفحص", priceText: "20,000 د.ع", priceValue: 20000 },
      { id: "s5", type: "تأسيس", title: "تأسيس حمام", description: "تأسيس سباكة متكاملة للحمام", priceText: "50,000 د.ع", priceValue: 50000 },
      { id: "s6", type: "تصليح", title: "فتح انسداد الأنابيب", description: "تسليك وفتح المجاري المغلقة", priceText: "15,000 د.ع", priceValue: 15000 }
    ]
  },
  {
    id: "p3",
    name: "علي حسن",
    phone: "0750 345 6789",
    specialty: "بناء وترميمات عامة",
    categorySlug: "builder",
    rating: 4.9,
    image: "https://i.pravatar.cc/150?img=13",
    services: [
      { id: "s7", type: "بناء", title: "بناء بلوك / طابوق", description: "السعر للمتر المربع الواحد", priceText: "150,000 د.ع", priceValue: 150000 },
      { id: "s8", type: "ترميم", title: "لبخ وتبييض", description: "تغطية الجدران بالأسمنت أو الجص", priceText: "80,000 د.ع", priceValue: 80000 },
      { id: "s9", type: "تنصيب", title: "تطبيق سيراميك", description: "تركيب سيراميك أرضيات أو جدران", priceText: "300,000 د.ع", priceValue: 300000 }
    ]
  },
  {
    id: "p4",
    name: "عمر سعد",
    phone: "0771 234 5678",
    specialty: "صيانة غسالات وثلاجات",
    categorySlug: "appliances",
    rating: 4.6,
    image: "https://i.pravatar.cc/150?img=14",
    services: [
      { id: "s10", type: "تصليح", title: "تصليح غسالة أوتوماتيك", description: "فحص وتشخيص العطل وتصليحه", priceText: "25,000 د.ع", priceValue: 25000 },
      { id: "s11", type: "صيانة", title: "شحن غاز ثلاجة", description: "إعادة شحن الغاز للثلاجات والمجمدات", priceText: "35,000 د.ع", priceValue: 35000 }
    ]
  },
  {
    id: "p5",
    name: "محمد جاسم",
    phone: "0781 555 6666",
    specialty: "كهربائي سيارات ומولدات",
    categorySlug: "electrician",
    rating: 4.2,
    image: "https://i.pravatar.cc/150?img=15",
    services: [
      { id: "s12", type: "تصليح", title: "صيانة عقل سيارة", description: "فحص وتصليح العطل الكهربائي للسيارة", priceText: "30,000 د.ع", priceValue: 30000 },
      { id: "s13", type: "تنصيب", title: "ربط مولدة منزل", description: "ربط أسلاك المولدة للمنزل بالكامل", priceText: "150,000 د.ع", priceValue: 150000 }
    ]
  }
];
