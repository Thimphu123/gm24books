import type { Metadata } from "next";
import { teamMembers } from "@/data/team";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "คณะผู้จัดทำ",
  description: "ทีมงานผู้จัดทำหนังสือชุด เอื้อมพระเกี้ยว ๑๘ และ Zenith XXI",
};

export default function TeamPage() {
  return (
    <div className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          title="คณะผู้จัดทำ"
          subtitle="ทีมงานที่ร่วมกันสร้างสรรค์หนังสือทั้งสามเล่ม"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <GlassPanel key={member.id} className="text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--bg-secondary)] text-2xl text-fg-muted">
                {member.name.charAt(1)}
              </div>
              <h3 className="font-display text-lg font-semibold text-fg">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-accent">{member.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                {member.bio}
              </p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </div>
  );
}
