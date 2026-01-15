import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatPill } from "@/components/StatPill";

export function Hero() {
  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-surface p-8 shadow-soft border border-border">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge className="bg-accent text-white">
            GarantID — Garansi digital untuk UMKM
          </Badge>
          <h1 className="mt-4 font-display text-4xl text-ink leading-tight">
            Garansi & Riwayat Servis, Tanpa Ribet
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 text-lg leading-relaxed">
            Buat kartu garansi digital, catat servis, dan selesaikan klaim dengan
            jaminan IDRX opsional. Mudah dibagikan lewat WhatsApp atau QR.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Badge className="bg-accentMuted text-ink">Tanpa kertas</Badge>
            <Badge className="bg-accentMuted text-ink">Catatan servis rapi</Badge>
            <Badge className="bg-accentMuted text-ink">Jaminan IDRX</Badge>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/merchant">Untuk Pemilik Usaha</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/customer">Untuk Pelanggan</Link>
            </Button>
          </div>
        </div>
        <div className="flex gap-3">
          <StatPill label="Rata-rata klaim" value="< 1 menit" />
          <StatPill label="Jaminan" value="IDRX opsional" />
          <StatPill label="Biaya" value="hemat" />
        </div>
      </div>
    </div>
  );
}
