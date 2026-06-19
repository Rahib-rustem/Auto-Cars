"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CAR_BRANDS, AZ_CITIES, FUEL_TYPES, TRANSMISSION_TYPES, DRIVE_TYPES, CAR_FEATURES } from "@/config";
import { cn } from "@/lib/utils";

const carSchema = z.object({
  brand: z.string().min(1, "Marka seçin"),
  model: z.string().min(1, "Model daxil edin"),
  year: z.number().min(1990).max(new Date().getFullYear() + 1),
  price: z.number().min(100, "Qiymət 100 AZN-dən az ola bilməz"),
  mileage: z.number().min(0),
  fuelType: z.string().min(1, "Yanacaq növü seçin"),
  transmission: z.string().min(1, "Sürətlər qutusu seçin"),
  driveType: z.string().min(1, "Çəkiş növü seçin"),
  engineVolume: z.number().min(0.6).max(10),
  color: z.string().min(1, "Rəng daxil edin"),
  condition: z.enum(["yeni", "işlənmiş"]),
  city: z.string().min(1, "Şəhər seçin"),
  description: z.string().min(20, "Ən az 20 simvol yazın"),
  phone: z.string().min(10, "Telefon nömrəsi daxil edin"),
  features: z.array(z.string()).optional(),
});

type FormData = z.infer<typeof carSchema>;

const STEPS = [
  { id: 1, title: "Əsas məlumatlar", description: "Marka, model, il" },
  { id: 2, title: "Texniki", description: "Motor, yanacaq, sürət" },
  { id: 3, title: "Qiymət & yer", description: "Qiymət, şəhər, telefon" },
  { id: 4, title: "Şəkillər", description: "Foto & video yüklə" },
  { id: 5, title: "Təsvir", description: "Əlavə məlumat" },
];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        {STEPS.map((step, i) => (
          <div key={step.id} className="flex items-center">
            <div className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all",
              current > step.id ? "bg-blue-600 text-white" :
              current === step.id ? "bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-900/30" :
              "bg-gray-100 text-gray-400 dark:bg-gray-800"
            )}>
              {current > step.id ? <Check className="h-4 w-4" /> : step.id}
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn(
                "h-0.5 w-full mx-2 transition-all",
                current > step.id ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700"
              )} style={{ width: "clamp(16px, 5vw, 40px)" }} />
            )}
          </div>
        ))}
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
          Addım {current} / {total}: {STEPS[current - 1].title}
        </p>
        <p className="text-xs text-gray-500">{STEPS[current - 1].description}</p>
      </div>
    </div>
  );
}

export function CreateCarForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<File[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(carSchema),
    defaultValues: { condition: "işlənmiş", features: [] },
  });

  const nextStep = async () => {
    const fieldsToValidate: Record<number, (keyof FormData)[]> = {
      1: ["brand", "model", "year", "condition"],
      2: ["fuelType", "transmission", "driveType", "engineVolume", "mileage", "color"],
      3: ["price", "city", "phone"],
      4: [],
      5: ["description"],
    };
    const valid = await trigger(fieldsToValidate[step]);
    if (valid) setStep((s) => Math.min(s + 1, 5));
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // TODO: Send to API
    await new Promise((r) => setTimeout(r, 1500));
    router.push("/profile?success=true");
  };

  const handleImageAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setImages((prev) => [...prev, ...files].slice(0, 10));
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const currentYear = new Date().getFullYear();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <StepIndicator current={step} total={STEPS.length} />

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Marka *</label>
                <select
                  {...register("brand")}
                  className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 h-11 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Marka seçin</option>
                  {CAR_BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                {errors.brand && <p className="mt-1 text-xs text-red-500">{errors.brand.message}</p>}
              </div>
              <Input
                id="model"
                label="Model *"
                placeholder="5 Series, Camry..."
                error={errors.model?.message}
                {...register("model")}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">İl *</label>
                <select
                  {...register("year", { valueAsNumber: true })}
                  className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 h-11 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">İl seçin</option>
                  {Array.from({ length: currentYear - 1989 }, (_, i) => currentYear - i).map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
                {errors.year && <p className="mt-1 text-xs text-red-500">{errors.year.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Vəziyyət *</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["işlənmiş", "yeni"] as const).map((c) => (
                    <label key={c} className="relative cursor-pointer">
                      <input type="radio" value={c} {...register("condition")} className="peer sr-only" />
                      <div className="rounded-xl border-2 border-gray-200 dark:border-gray-700 px-3 py-2.5 text-center text-sm font-medium peer-checked:border-blue-600 peer-checked:bg-blue-50 dark:peer-checked:bg-blue-900/20 peer-checked:text-blue-600 transition-all capitalize">
                        {c}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Technical */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Yanacaq növü *</label>
                <select {...register("fuelType")} className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 h-11 text-sm outline-none focus:border-blue-500">
                  <option value="">Seçin</option>
                  {FUEL_TYPES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
                {errors.fuelType && <p className="mt-1 text-xs text-red-500">{errors.fuelType.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Sürətlər qutusu *</label>
                <select {...register("transmission")} className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 h-11 text-sm outline-none focus:border-blue-500">
                  <option value="">Seçin</option>
                  {TRANSMISSION_TYPES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
                {errors.transmission && <p className="mt-1 text-xs text-red-500">{errors.transmission.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Çəkiş növü *</label>
                <select {...register("driveType")} className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 h-11 text-sm outline-none focus:border-blue-500">
                  <option value="">Seçin</option>
                  {DRIVE_TYPES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                </select>
                {errors.driveType && <p className="mt-1 text-xs text-red-500">{errors.driveType.message}</p>}
              </div>
              <Input
                id="engineVolume"
                type="number"
                label="Motor həcmi (L) *"
                placeholder="2.0"
                step="0.1"
                error={errors.engineVolume?.message}
                {...register("engineVolume", { valueAsNumber: true })}
              />
              <Input
                id="mileage"
                type="number"
                label="Yürüş (km) *"
                placeholder="50000"
                error={errors.mileage?.message}
                {...register("mileage", { valueAsNumber: true })}
              />
            </div>

            <Input
              id="color"
              label="Rəng *"
              placeholder="Ağ, Qara, Gümüşü..."
              error={errors.color?.message}
              {...register("color")}
            />
          </div>
        )}

        {/* Step 3: Price & Location */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <Input
              id="price"
              type="number"
              label="Qiymət (AZN) *"
              placeholder="35000"
              hint="Bazar qiyməti ilə müqayisə göstəriləcək"
              error={errors.price?.message}
              {...register("price", { valueAsNumber: true })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Şəhər *</label>
              <select {...register("city")} className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 h-11 text-sm outline-none focus:border-blue-500">
                <option value="">Şəhər seçin</option>
                {AZ_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>}
            </div>

            <Input
              id="phone"
              type="tel"
              label="Əlaqə nömrəsi *"
              placeholder="+994 50 000 00 00"
              error={errors.phone?.message}
              hint="Alıcılar bu nömrəyə zəng edəcək"
              {...register("phone")}
            />

            <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 text-sm text-blue-800 dark:text-blue-300">
              💡 Qiymət düzgün olduqda AI analizi aparılacaq — alıcılara "Əla Qiymət" göstəriləcək
            </div>
          </div>
        )}

        {/* Step 4: Images */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Şəkillər (max 10) *
              </label>
              <label className={cn(
                "flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 cursor-pointer transition-colors",
                "border-gray-300 dark:border-gray-700 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10"
              )}>
                <input type="file" multiple accept="image/*" onChange={handleImageAdd} className="sr-only" />
                <Upload className="h-10 w-10 text-gray-400" />
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Şəkilləri sürükləyin və ya seçin</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP • Max 5MB hər biri</p>
                </div>
              </label>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={URL.createObjectURL(img)}
                      alt={`Şəkil ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                    {i === 0 && (
                      <div className="absolute bottom-1 left-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                        Əsas
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-500 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs text-gray-500 text-center">
              İlk şəkil əsas şəkil olacaq. Ən az 1 şəkil əlavə edin.
            </p>
          </div>
        )}

        {/* Step 5: Description + Features */}
        {step === 5 && (
          <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Elanın təsviri *
              </label>
              <textarea
                {...register("description")}
                rows={5}
                placeholder="Avtomobil haqqında ətraflı yazın — texniki vəziyyəti, xüsusiyyətləri, qüsurları (varsa)..."
                className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500 resize-none"
              />
              {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Avadanlıqlar</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CAR_FEATURES.map((feature) => (
                  <label key={feature} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedFeatures.includes(feature)}
                      onChange={() => toggleFeature(feature)}
                      className="h-4 w-4 rounded border-gray-300 accent-blue-600"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep((s) => Math.max(s - 1, 1))}
            disabled={step === 1}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Geri
          </Button>

          {step < STEPS.length ? (
            <Button type="button" onClick={nextStep} className="gap-2">
              İrəli
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit" isLoading={isSubmitting} className="gap-2 px-8">
              <Check className="h-4 w-4" />
              Elanı yayımla
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
