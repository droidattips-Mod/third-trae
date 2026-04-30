import type { Locale } from "@/app/lib/i18n/types";

export type ReferenceCard = {
  title: string;
  image: string;
};

export type ReferenceCategory = {
  title: string;
  cards: ReferenceCard[];
};

type LocalizedCatalog = {
  equipmentSectionTitle: string;
  equipmentSectionSubtitle: string;
  servicesSectionTitle: string;
  servicesSectionSubtitle: string;
  equipmentCategories: ReferenceCategory[];
  serviceCards: ReferenceCard[];
};

export const REFERENCE_CATALOG: Record<Locale, LocalizedCatalog> = {
  ar: {
    equipmentSectionTitle: "جميع المعدات المتاحة",
    equipmentSectionSubtitle: "استعرض أسطولنا الكامل من المعدات الثقيلة والرافعات المتطورة",
    servicesSectionTitle: "بعض من خدماتنا",
    servicesSectionSubtitle: "نوفر لكم العديد من الخدمات المتوفرة للأيجار بشكل يومي / شهري / سنوي",
    equipmentCategories: [
      {
        title: "الرافعات الشوكية",
        cards: [
          {
            title: "رافعة شوكية تويوتا 3 طن - ديزل",
            image: "/images/equipment/forklift-1.jpg",
          },
          {
            title: "رافعة شوكية كوماتسو 5 طن",
            image: "/images/equipment/forklift-2.jpg",
          },
          {
            title: "رافعة شوكية لنيد 2.5 طن - كهرباء",
            image: "/images/equipment/forklift-3.jpg",
          },
          {
            title: "رافعة شوكية تويوتا 3 طن ديزل",
            image: "/images/equipment/forklift-4.jpg",
          },
        ],
      },
      {
        title: "الرافعات المقصية",
        cards: [
          { title: "رافعة مقصية جيني 12 متر - كهرباء", image: "/images/equipment/scissor-lift-1.jpg" },
          { title: "رافعة مقصية جي ال جي 18 متر - ديزل", image: "/images/equipment/scissor-lift-2.jpg" },
          { title: "سيزر لفت جي إل جي 8 متر", image: "/images/equipment/scissor-lift-3.jpg" },
          { title: "سيزر لفت جيني 12 متر ديزل", image: "/images/equipment/scissor-lift-4.jpg" },
        ],
      },
      {
        title: "الكرينات",
        cards: [
          { title: "كرين ليبر 100 طن", image: "/images/equipment/crane-1.jpg" },
          { title: "كرين موبايل تادانو 50 طن", image: "/images/equipment/crane-2.jpg" },
          { title: "كرين تادانو 50 طن", image: "/images/equipment/crane-3.jpg" },
          { title: "كرين كاتو 25 طن", image: "/images/equipment/crane-4.jpg" },
        ],
      },
      {
        title: "البوبكات",
        cards: [
          { title: "بوبكات S450 للمشاريع الصغيرة", image: "/images/equipment/bobcat-1.jpg" },
          { title: "بوبكات S450", image: "/images/equipment/bobcat-2.jpg" },
        ],
      },
      {
        title: "البوكلينات",
        cards: [
          { title: "بوكلين كتربلر 428", image: "/images/equipment/backhoe-loader-1.jpg" },
          { title: "حفار صغير 3.5 طن", image: "/images/equipment/mini-excavator-1.jpg" },
        ],
      },
      {
        title: "الشيولات",
        cards: [
          { title: "شيول كتربلر 966H للأيجار في الدمام", image: "/images/equipment/wheel-loader-1.jpg" },
          { title: "رصاصة أسفلت 3 طن", image: "/images/equipment/roller-1.jpg" },
        ],
      },
      {
        title: "التليهندلر",
        cards: [
          { title: "تلهندلر جي سي بي 17 متر للإيجار في الدمام", image: "/images/equipment/telehandler-1.jpg" },
          { title: "تلهندلر مانيتو 14 متر", image: "/images/equipment/telehandler-2.jpg" },
          { title: "جي سي بي تليهندر 17متر", image: "/images/equipment/telehandler-3.jpg" },
        ],
      },
      {
        title: "مان لفت",
        cards: [
          { title: "بوم لفت جيني 20 متر", image: "/images/equipment/boom-lift-1.jpg" },
          { title: "بوم لفت مفصلي 16 متر للايجار في الدمام", image: "/images/equipment/boom-lift-2.jpg" },
          { title: "بوم لفت 26 متر", image: "/images/equipment/boom-lift-3.jpg" },
          { title: "رافعات ذراعية (مان لفت & بوم لفت)", image: "/images/equipment/boom-lift-4.jpg" },
        ],
      },
    ],
    serviceCards: [
      { title: "تأجير رافعات شوكية الدمام الرياض", image: "/images/services/forklift-rental-1.jpg" },
      { title: "فوركلفت 10طن للأيجار في الدمام", image: "/images/services/forklift-heavy-1.jpg" },
      { title: "سيزرلفت 16متر للأيجار في الدمام", image: "/images/services/scissor-lift-rental-1.jpg" },
      { title: "تأجير رافعات مقصية", image: "/images/services/scissor-lift-rental-2.jpg" },
      { title: "رافعة شوكية ديزل 3 طن", image: "/images/services/diesel-forklift-1.jpg" },
      { title: "تأجير كرينات موبايل", image: "/images/services/mobile-crane-rental-1.jpg" },
      { title: "بوم لفت تلسكوبي 22 متر", image: "/images/services/telescopic-boom-lift-1.jpg" },
      { title: "بوبكات S450", image: "/images/services/bobcat-rental-1.jpg" },
      { title: "تأجير كرين سطحة 10 طن في الدمام", image: "/images/services/flatbed-crane-1.jpg" },
      { title: "ريتش تراك 1.6 طن للايجار في جدة والرياض", image: "/images/services/reach-truck-1.jpg" },
    ],
  },
  en: {
    equipmentSectionTitle: "All Available Equipment",
    equipmentSectionSubtitle: "Browse our complete fleet of advanced heavy equipment and cranes",
    servicesSectionTitle: "Our Services",
    servicesSectionSubtitle: "We offer a variety of services available for daily, monthly, and yearly rental.",
    equipmentCategories: [
      { title: "Forklifts", cards: [
        { title: "Toyota 3 Ton Diesel Forklift", image: "/images/equipment/forklift-1.jpg" },
        { title: "Komatsu 5 Ton Forklift", image: "/images/equipment/forklift-2.jpg" },
        { title: "Linde 2.5 Ton Electric Forklift", image: "/images/equipment/forklift-3.jpg" },
        { title: "Toyota 3-Ton Diesel Forklift", image: "/images/equipment/forklift-4.jpg" },
      ] },
      { title: "Scissor Lifts", cards: [
        { title: "Genie 12m Electric Scissor Lift", image: "/images/equipment/scissor-lift-1.jpg" },
        { title: "JLG 18m Diesel Scissor Lift", image: "/images/equipment/scissor-lift-2.jpg" },
        { title: "JLG 8m Electric Scissor Lift", image: "/images/equipment/scissor-lift-3.jpg" },
        { title: "Genie 12m Diesel Scissor Lift", image: "/images/equipment/scissor-lift-4.jpg" },
      ] },
      { title: "Cranes", cards: [
        { title: "Liebherr 100-Ton All Terrain", image: "/images/equipment/crane-1.jpg" },
        { title: "Tadano 50 Ton Mobile Crane", image: "/images/equipment/crane-2.jpg" },
        { title: "Tadano 50-Ton Mobile Crane", image: "/images/equipment/crane-3.jpg" },
        { title: "Kato 25-Ton Mobile Crane", image: "/images/equipment/crane-4.jpg" },
      ] },
      { title: "Bobcats", cards: [
        { title: "Bobcat S450 for Small Projects", image: "/images/equipment/bobcat-1.jpg" },
        { title: "Bobcat S450 Skid Steer", image: "/images/equipment/bobcat-2.jpg" },
      ] },
      { title: "Backhoe Loaders", cards: [
        { title: "CAT 428 Backhoe Loader", image: "/images/equipment/backhoe-loader-1.jpg" },
        { title: "3.5 Ton Mini Excavator", image: "/images/equipment/mini-excavator-1.jpg" },
      ] },
      { title: "Loaders", cards: [
        { title: "CAT 966H Wheel Loader", image: "/images/equipment/wheel-loader-1.jpg" },
        { title: "3 Ton Roller", image: "/images/equipment/roller-1.jpg" },
      ] },
      { title: "Telehandlers", cards: [
        { title: "JCB 540-170 Telehandler in Dammam", image: "/images/equipment/telehandler-1.jpg" },
        { title: "Manitou MT-X 1440", image: "/images/equipment/telehandler-2.jpg" },
        { title: "10m Te", image: "/images/equipment/telehandler-3.jpg" },
      ] },
      { title: "Man Lifts", cards: [
        { title: "Genie S-65 Telescopic Boom", image: "/images/equipment/boom-lift-1.jpg" },
        { title: "JLG 450AJ Articulating Boom Dammam & Jubail", image: "/images/equipment/boom-lift-2.jpg" },
        { title: "26m Boom Lift", image: "/images/equipment/boom-lift-3.jpg" },
        { title: "Articulating & Boom Lift Rental in Dammam, Jubail & Khobar | 22-42m", image: "/images/equipment/boom-lift-4.jpg" },
      ] },
    ],
    serviceCards: [
      { title: "Forklift Rental Dammam Riyadh", image: "/images/services/forklift-rental-1.jpg" },
      { title: "Forklifts 10Ton For Rent Dammam", image: "/images/services/forklift-heavy-1.jpg" },
      { title: "16m Scissor Lift for Rental in Dammam", image: "/images/services/scissor-lift-rental-1.jpg" },
      { title: "Scissor Lift Rental", image: "/images/services/scissor-lift-rental-2.jpg" },
      { title: "3 Ton Diesel Forklift", image: "/images/services/diesel-forklift-1.jpg" },
      { title: "Mobile Crane Rental", image: "/images/services/mobile-crane-rental-1.jpg" },
      { title: "22m Telescopic Boom Lift", image: "/images/services/telescopic-boom-lift-1.jpg" },
      { title: "Bobcat S450 Skid Steer", image: "/images/services/bobcat-rental-1.jpg" },
      { title: "10 Ton Flatbed Crane For rental Dammam", image: "/images/services/flatbed-crane-1.jpg" },
      { title: "1.6 Ton Reach Truck for rental Jeddah and Riyadh", image: "/images/services/reach-truck-1.jpg" },
    ],
  },
};
