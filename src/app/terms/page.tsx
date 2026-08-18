import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 text-foreground">
      <Link href="/home" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="size-3.5" /> Back to Dashboard
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          <FileText className="size-5" />
        </div>
        <h1 className="text-3xl font-extrabold font-heading">Terms of Service</h1>
      </div>

      <p className="text-xs text-muted-foreground mb-8">Last Updated: August 2026</p>

      <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">1. Acceptance of Terms</h2>
          <p>
            By accessing or using Cohort PCCOE, you agree to comply with campus conduct rules and community standards.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">2. Prohibited Content</h2>
          <p>
            Harassment, unauthorized advertisements, spam, offensive language, academic dishonesty materials, or unauthorized commercial promotions are strictly forbidden.
          </p>
        </section>
      </div>
    </div>
  );
}
