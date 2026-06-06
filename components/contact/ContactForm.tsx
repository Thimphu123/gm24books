"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { contactInfo } from "@/data/contact";
import { GlassPanel } from "@/components/ui/GlassPanel";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const subject = encodeURIComponent(`ติดต่อจาก ${data.name}`);
    const body = encodeURIComponent(
      `ชื่อ: ${data.name}\nอีเมล: ${data.email}\n\n${data.message}`,
    );
    const link = document.createElement("a");
    link.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    link.click();
    setSubmitted(true);
    reset();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <GlassPanel>
        <h2 className="font-display text-xl font-semibold text-fg">
          ข้อมูลติดต่อ
        </h2>
        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="text-fg-muted">องค์กร</dt>
            <dd className="mt-1 text-fg">{contactInfo.organization}</dd>
          </div>
          <div>
            <dt className="text-fg-muted">อีเมล</dt>
            <dd className="mt-1">
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-accent hover:underline"
              >
                {contactInfo.email}
              </a>
            </dd>
          </div>
          {contactInfo.line && (
            <div>
              <dt className="text-fg-muted">LINE</dt>
              <dd className="mt-1 text-fg">{contactInfo.line}</dd>
            </div>
          )}
          {contactInfo.instagram && (
            <div>
              <dt className="text-fg-muted">Instagram</dt>
              <dd className="mt-1 text-fg">{contactInfo.instagram}</dd>
            </div>
          )}
          {contactInfo.address && (
            <div>
              <dt className="text-fg-muted">ที่อยู่</dt>
              <dd className="mt-1 text-fg">{contactInfo.address}</dd>
            </div>
          )}
        </dl>
      </GlassPanel>

      <GlassPanel>
        <h2 className="font-display text-xl font-semibold text-fg">
          ส่งข้อความ
        </h2>

        {submitted ? (
          <p className="mt-6 text-fg-muted">
            กำลังเปิดโปรแกรมอีเมลของคุณ... หากไม่เปิดอัตโนมัติ กรุณาส่งอีเมลไปที่{" "}
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-accent hover:underline"
            >
              {contactInfo.email}
            </a>
          </p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm text-fg-muted">
                ชื่อ
              </label>
              <input
                id="name"
                type="text"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-fg outline-none transition-colors focus:border-accent"
                {...register("name", { required: "กรุณากรอกชื่อ" })}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-fg-muted">
                อีเมล
              </label>
              <input
                id="email"
                type="email"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-fg outline-none transition-colors focus:border-accent"
                {...register("email", {
                  required: "กรุณากรอกอีเมล",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "รูปแบบอีเมลไม่ถูกต้อง",
                  },
                })}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-fg-muted">
                ข้อความ
              </label>
              <textarea
                id="message"
                rows={5}
                className="mt-1.5 w-full resize-none rounded-lg border border-[var(--card-border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-fg outline-none transition-colors focus:border-accent"
                {...register("message", { required: "กรุณากรอกข้อความ" })}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-accent px-6 py-3 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              ส่งข้อความ
            </button>
          </form>
        )}
      </GlassPanel>
    </div>
  );
}
