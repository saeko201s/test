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

export interface Professional {
  id: string;
  name: string;
  phone: string;
  specialty: string;
  categorySlug: string;
  rating: number; // 1-5
  price: string;
  image: string;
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
    price: "25k د.ع / زيارة",
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: "p2",
    name: "مصطفى كريم",
    phone: "0780 987 6543",
    specialty: "تصليح جميع أعطال السباكة",
    categorySlug: "plumbing",
    rating: 4.5,
    price: "15k د.ع / زيارة",
    image: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: "p3",
    name: "علي حسن",
    phone: "0750 345 6789",
    specialty: "بناء وترميمات عامة",
    categorySlug: "builder",
    rating: 4.9,
    price: "حسب الاتفاق",
    image: "https://i.pravatar.cc/150?img=13"
  },
  {
    id: "p4",
    name: "عمر سعد",
    phone: "0771 234 5678",
    specialty: "صيانة غسالات وثلاجات",
    categorySlug: "appliances",
    rating: 4.6,
    price: "20k د.ع / كشف",
    image: "https://i.pravatar.cc/150?img=14"
  },
  {
    id: "p5",
    name: "محمد جاسم",
    phone: "0781 555 6666",
    specialty: "كهربائي سيارات ומولدات",
    categorySlug: "electrician",
    rating: 4.2,
    price: "30k د.ع / زيارة",
    image: "https://i.pravatar.cc/150?img=15"
  }
];
