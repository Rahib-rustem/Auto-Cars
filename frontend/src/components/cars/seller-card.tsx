"use client";

import { Phone, MessageCircle, ShieldCheck, Star, Calendar, Car } from "lucide-react";
import { Seller } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatNumber } from "@/lib/utils";

interface Props {
  seller: Seller;
}

function TrustScoreBar({ score }: { score: number }) {
  const color =
    score >= 80 ? "bg-emerald-500" : score >= 60 ? "bg-amber-500" : "bg-red-500";
  const label =
    score >= 80 ? "Yüksək güvən" : score >= 60 ? "Orta güvən" : "Aşağı güvən";

  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-gray-500">Güvən xalı</span>
        <span className="font-semibold text-gray-900 dark:text-gray-100">{score}/100 — {label}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${score}%` }}
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

export function SellerCard({ seller }: Props) {
  const memberYear = new Date(seller.memberSince).getFullYear();

  const handleCall = () => {
    window.location.href = `tel:${seller.phone}`;
  };

  const handleWhatsApp = () => {
    const phone = seller.phone.replace(/\D/g, "");
    window.open(`https://wa.me/${phone}`, "_blank");
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-xl font-bold text-blue-600">
          {seller.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">
              {seller.name}
            </span>
            {seller.verified && (
              <Badge variant="success" className="text-[10px] gap-0.5">
                <ShieldCheck className="h-3 w-3" />
                Təsdiqlənmiş
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {seller.isDealer ? "🏢 Avtomobil salonu" : "👤 Şəxsi satıcı"}
          </p>
        </div>
      </div>

      <TrustScoreBar score={seller.trustScore} />

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <Car className="h-4 w-4 text-gray-400" />
          <span>{formatNumber(seller.totalListings)} elan</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span>{memberYear}-dən</span>
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <Button onClick={handleCall} className="flex-1 gap-2">
          <Phone className="h-4 w-4" />
          Zəng et
        </Button>
        <Button onClick={handleWhatsApp} variant="secondary" className="flex-1 gap-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400">
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </Button>
      </div>

      <p className="text-xs text-gray-400 text-center">
        Satıcı nömrəsini paylaşmayın. Ödəniş üçün diqqətli olun.
      </p>
    </div>
  );
}
