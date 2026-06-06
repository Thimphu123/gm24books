import type { Metadata } from "next";
import Link from "next/link";
import { promotions } from "@/data/promotion";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "โปรโมชัน",
  description: "โปรโมชันและข่าวสารล่าสุดจาก GM24 Books",
};

export default function PromotionPage() {
  return (
    <div className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          title="โปรโมชัน"
          subtitle="ข่าวสารและโปรโมชันพิเศษสำหรับหนังสือของเรา"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {promotions.map((promo) => (
            <GlassPanel key={promo.id} className="flex flex-col">
              <div className="mb-4 flex items-center justify-between gap-2">
                {promo.badge && (
                  <span className="rounded-full bg-accent px-3 py-0.5 text-xs font-medium text-[var(--bg)]">
                    {promo.badge}
                  </span>
                )}
                {promo.date && (
                  <span className="text-xs text-fg-muted">{promo.date}</span>
                )}
              </div>
              <h3 className="font-display text-xl font-semibold text-fg">
                {promo.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">
                {promo.description}
              </p>
              {promo.link && promo.linkLabel && (
                <Link
                  href={promo.link}
                  className="mt-6 inline-flex text-sm text-accent transition-opacity hover:opacity-80"
                >
                  {promo.linkLabel} →
                </Link>
              )}
            </GlassPanel>
          ))}
        </div>
      </div>
    </div>
  );
}
