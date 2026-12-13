"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "id" | "en";

const translations = {
  id: {
    overview: "Ringkasan",
    merchant: "Merchant",
    wifi: "Jaringan WiFi",
    campaign: "Campaign",
    promotion: "Promotion Engine",
    customers: "Pelanggan",
    coupons: "Penukaran Kupon",
    analytics: "Analitik",
    settings: "Pengaturan",
    workspace: "RUANG KERJA PLATFORM",
    operational: "Seluruh sistem beroperasi normal",
    platform: "Platform",
    development: "PENGEMBANGAN",
    intelligence: "PROXIMITY MARKETING & LOCAL COMMERCE",
    title: "Ringkasan Platform",
    subtitle: "Pantau jaringan WiFi, merchant UMKM, dan performa promosi dalam satu platform.",
    addMerchant: "Tambah Merchant",
    network: "PROXIMITY INTELLIGENCE",
    heroTitle: "Connect Local.",
    heroTitle2: "Grow Together.",
    heroDescription: "Satu jaringan pemasaran digital untuk menghubungkan UMKM dengan pelanggan di sekitarnya.",
    heroFoot: "Smart WiFi · Pemasaran Lokal · Jaringan UMKM",
    networkIntelligence: "Intelijen Jaringan",
    networkDescription: "Ringkasan aktivitas jaringan platform",
    today: "Hari ini",
    merchants: "Total Merchant",
    merchantsChange: "+12 bulan ini",
    activeWifi: "WiFi Aktif",
    wifiChange: "67,2% dari merchant",
    visitors: "Pengunjung Hari Ini",
    visitorsChange: "+18,6% dibanding kemarin",
    redeemed: "Kupon Ditukarkan",
    redeemedChange: "Tingkat penukaran 24,8%",
    monitoring: "Pemantauan Campaign",
    monitoringDescription: "Aktivitas promosi merchant lintas kategori",
    viewAll: "Lihat semua",
    merchantColumn: "MERCHANT",
    promotionColumn: "PROMOSI",
    statusColumn: "STATUS",
    couponColumn: "KUPON",
    active: "Aktif",
    scheduled: "Terjadwal",
    completed: "Selesai",
    activity: "Aktivitas Terbaru",
    activityDescription: "Log aktivitas platform",
    newMerchant: "Merchant baru terdaftar",
    campaignActivated: "Campaign BOGO diaktifkan",
    couponRedeemed: "Kupon berhasil ditukarkan",
    minutes5: "5 menit lalu",
    minutes18: "18 menit lalu",
    minutes32: "32 menit lalu",
    categoryFood: "Kuliner & Minuman",
    categoryFashion: "Fashion & Retail",
    categoryService: "Jasa & Perawatan",
    categoryElectronics: "Elektronik",
    footer: "PRATINJAU PENGEMBANGAN · DATA SIMULASI",
    admin: "Administrator Platform",
    superAdmin: "Super Administrator",
  },
  en: {
    overview: "Overview",
    merchant: "Merchants",
    wifi: "WiFi Network",
    campaign: "Campaigns",
    promotion: "Promotion Engine",
    customers: "Customers",
    coupons: "Coupon Redemption",
    analytics: "Analytics",
    settings: "Settings",
    workspace: "PLATFORM WORKSPACE",
    operational: "All systems operational",
    platform: "Platform",
    development: "DEVELOPMENT",
    intelligence: "PROXIMITY MARKETING & LOCAL COMMERCE",
    title: "Platform Overview",
    subtitle: "Monitor WiFi networks, SME merchants, and promotion performance in one platform.",
    addMerchant: "Add Merchant",
    network: "PROXIMITY INTELLIGENCE",
    heroTitle: "Connect Local.",
    heroTitle2: "Grow Together.",
    heroDescription: "One digital marketing network connecting local businesses with nearby customers.",
    heroFoot: "Smart WiFi · Local Marketing · SME Network",
    networkIntelligence: "Network Intelligence",
    networkDescription: "Platform network activity summary",
    today: "Today",
    merchants: "Total Merchants",
    merchantsChange: "+12 this month",
    activeWifi: "Active WiFi",
    wifiChange: "67.2% of merchants",
    visitors: "Today's Visitors",
    visitorsChange: "+18.6% vs yesterday",
    redeemed: "Coupons Redeemed",
    redeemedChange: "Redemption rate 24.8%",
    monitoring: "Campaign Monitoring",
    monitoringDescription: "Promotion activity across merchant categories",
    viewAll: "View all",
    merchantColumn: "MERCHANT",
    promotionColumn: "PROMOTION",
    statusColumn: "STATUS",
    couponColumn: "COUPONS",
    active: "Active",
    scheduled: "Scheduled",
    completed: "Completed",
    activity: "Recent Activity",
    activityDescription: "Platform activity log",
    newMerchant: "New merchant registered",
    campaignActivated: "BOGO campaign activated",
    couponRedeemed: "Coupon successfully redeemed",
    minutes5: "5 minutes ago",
    minutes18: "18 minutes ago",
    minutes32: "32 minutes ago",
    categoryFood: "Food & Beverage",
    categoryFashion: "Fashion & Retail",
    categoryService: "Services & Care",
    categoryElectronics: "Electronics",
    footer: "DEVELOPMENT PREVIEW · SIMULATED DATA",
    admin: "Platform Administrator",
    superAdmin: "Super Administrator",
  },
};

type TranslationKey = keyof typeof translations.id;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("proximity-wifi-language");

    if (saved === "id" || saved === "en") {
      setLanguageState(saved);
    }

    setReady(true);
  }, []);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    localStorage.setItem("proximity-wifi-language", next);
  };

  const t = (key: TranslationKey) => translations[language][key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div lang={language}>
        {ready ? children : null}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
