import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 text-foreground">
      <Link href="/home" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="size-3.5" /> Back to Dashboard
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          <Shield className="size-5" />
        </div>
        <h1 className="text-3xl font-extrabold font-heading">Privacy Policy</h1>
      </div>

      <p className="text-xs text-muted-foreground mb-8">Effective Date: August 2026 • Version 2.0</p>

      <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">1. Information We Collect</h2>
          <p>
            Cohort PCCOE is restricted strictly to students, alumni, and faculty of Pimpri Chinchwad College of Engineering. We collect your official college email address (<code className="text-foreground">@pccoepune.org</code>), full name, branch, PRN, and profile details you provide.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">2. Ephemeral Direct Messaging</h2>
          <p>
            Messages sent via the Connect messaging feature are ephemeral by design. All messages automatically self-destruct and are deleted 30 seconds after being read by the recipient.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">3. Marketplace Safety</h2>
          <p>
            Listings posted in the Exchange section are user-generated. Peer-to-peer exchanges and payments happen directly between students. We recommend conducting all exchanges in public campus locations like the Central Cafeteria or Reading Hall.
          </p>
        </section>
      </div>
    </div>
  );
}
