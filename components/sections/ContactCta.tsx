"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function ContactCta() {
  return (
    <section className="section-padding bg-white">
      <div className="container-base">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-5xl font-bold text-navy leading-tight tracking-tight mb-6">
              まずはお気軽に
              <br />
              ご相談ください。
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="text-text-gray text-base leading-relaxed mb-10">
              課題が明確でなくても構いません。
              <br />
              現状をお聞かせいただくことから始めます。
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white text-sm font-medium rounded-btn hover:bg-navy-light transition-all duration-300 hover:-translate-y-0.5 hover:shadow-btn group"
            >
              30分無料相談はこちら
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
