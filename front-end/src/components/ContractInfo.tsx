import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CONTRACT_ADDRESS, IDRX_ADDRESS, BASE_SEPOLIA_RPC_URL } from "@/lib/config";

export function ContractInfo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Info Teknis (Opsional)</CardTitle>
        <CardDescription>Untuk demo/hackathon. Tidak perlu untuk pengguna UMKM.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm text-slate-600">
        <InfoRow label="Alamat Kontrak" value={CONTRACT_ADDRESS ?? "Belum diisi"} />
        <InfoRow label="Token IDRX" value={IDRX_ADDRESS ?? "Belum diisi"} />
        <InfoRow label="Jaringan" value={BASE_SEPOLIA_RPC_URL} />
      </CardContent>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-2 rounded-xl border border-border/60 bg-background px-3 py-2">
      <span className="text-slate-500">{label}</span>
      <span className="font-mono text-xs text-ink break-all">{value}</span>
    </div>
  );
}
