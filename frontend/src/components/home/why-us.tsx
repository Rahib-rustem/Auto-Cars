import { Brain, ShieldCheck, Video, Zap } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Qiymət Analizi",
    description: "Süni intellekt bazarı analiz edib hər avtomobilin ədalətli qiymətini müəyyənləşdirir. 'Əla Qiymət' və 'Bahalı' bildirişləri ilə ağıllı qərar verin.",
    color: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
  },
  {
    icon: ShieldCheck,
    title: "Satıcı Trust Score",
    description: "Hər satıcının aktivliyi, satış tarixçəsi və reytinqi əsasında hesablanan güvən xalı. Etibarlı satıcılarla işləyin.",
    color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
  },
  {
    icon: Video,
    title: "Video Elanlar",
    description: "Şəkillə yanaşı 60 saniyəlik video ilə avtomobilin real vəziyyətini görün. Aldanmayın, canlı görün.",
    color: "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400",
  },
  {
    icon: Zap,
    title: "Sürətli və Rahat",
    description: "2 dəqiqədə elan yaz. Şəkilləri birbaşa telefondan yüklə. WhatsApp ilə satıcıya dərhal müraciət et.",
    color: "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
  },
];

export function WhyUs() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-950" aria-labelledby="why-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 id="why-heading" className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Niyə AutoBazar.az?
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Sadəcə elan saytı deyil — ağıllı avtomobil alqı-satqı platforması
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description, color }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 hover:shadow-md transition-shadow"
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
