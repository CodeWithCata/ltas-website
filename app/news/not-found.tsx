import Link from "next/link";
import { FileQuestion, ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NewsNotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-background">
      <div className="text-center px-4">
        <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <FileQuestion className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-text-primary mb-3">
          Articolul nu a fost găsit
        </h1>
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          Ne pare rău, dar articolul pe care îl cauți nu există sau a fost mutat.
        </p>
        <Button href="/news" variant="primary" icon={<ArrowLeft className="w-4 h-4" />}>
          Înapoi la știri
        </Button>
      </div>
    </main>
  );
}