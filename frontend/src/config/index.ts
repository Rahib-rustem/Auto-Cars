export const siteConfig = {
  name: "AutoBazar.az",
  tagline: "Azərbaycanın Ən Böyük Avtomobil Bazarı",
  description:
    "Azərbaycanda yeni və işlənmiş avtomobil alqı-satqısı üçün ən güvənilir platforma. AI qiymət analizi, satıcı reytinqi və premium elanlarla ən yaxşı seçimi edin.",
  url: "https://autobizmarket.az",
  ogImage: "https://autobizmarket.az/og.jpg",
  keywords: [
    "avtomobil satışı azerbaijan",
    "maşın bazarı baku",
    "ikinci əl avtomobil",
    "araba satış az",
    "car marketplace azerbaijan",
  ],
  social: {
    instagram: "https://instagram.com/autobizmarket",
    facebook: "https://facebook.com/autobizmarket",
  },
};

export const CAR_BRANDS = [
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Toyota",
  "Volkswagen",
  "Honda",
  "Hyundai",
  "Kia",
  "Nissan",
  "Chevrolet",
  "Ford",
  "Lexus",
  "Porsche",
  "Land Rover",
  "Jeep",
  "Mazda",
  "Subaru",
  "Mitsubishi",
  "Peugeot",
  "Renault",
  "Lada",
  "Daewoo",
  "Opel",
  "Skoda",
  "Volvo",
  "Tesla",
  "Genesis",
  "Infiniti",
  "Acura",
  "Alfa Romeo",
].sort();

export const AZ_CITIES = [
  "Bakı",
  "Gəncə",
  "Sumqayıt",
  "Mingəçevir",
  "Naxçıvan",
  "Lənkəran",
  "Şirvan",
  "Şəki",
  "Yevlax",
  "Zaqatala",
  "Quba",
  "Qusar",
  "Sabirabad",
  "Masallı",
  "Astara",
  "Bərdə",
  "Ağdam",
  "Füzuli",
  "Şuşa",
  "Xankəndi",
];

export const FUEL_TYPES = [
  { value: "benzin", label: "Benzin" },
  { value: "dizel", label: "Dizel" },
  { value: "elektrik", label: "Elektrik" },
  { value: "hibrid", label: "Hibrid" },
  { value: "qaz", label: "Qaz (LPG/CNG)" },
] as const;

export const TRANSMISSION_TYPES = [
  { value: "avtomat", label: "Avtomat" },
  { value: "mexaniki", label: "Mexaniki" },
  { value: "yarıavtomat", label: "Yarıavtomat" },
] as const;

export const DRIVE_TYPES = [
  { value: "ön", label: "Ön çəkiş" },
  { value: "arxa", label: "Arxa çəkiş" },
  { value: "4x4", label: "Tam çəkiş (4x4)" },
] as const;

export const CAR_FEATURES = [
  "Kondisioner",
  "Isitmali oturacaqlar",
  "Panrouf",
  "Radar",
  "Kamera",
  "Navigasiya",
  "Bluetooth",
  "Android Auto / Apple CarPlay",
  "LED farlar",
  "Elektrik aynalar",
  "Keyless Entry",
  "Start/Stop düyməsi",
  "Duman farları",
  "Arxa park sensoru",
  "Ön park sensoru",
  "Adaptiv cruise control",
  "Lane assist",
  "ABS",
  "ESP",
  "Airbag",
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Ən yeni" },
  { value: "oldest", label: "Ən köhnə" },
  { value: "price_asc", label: "Qiymət: Aşağıdan yuxarı" },
  { value: "price_desc", label: "Qiymət: Yuxarıdan aşağı" },
  { value: "mileage_asc", label: "Yürüş: Az" },
] as const;
