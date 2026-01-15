import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function MerchantPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Untuk Pemilik Usaha</CardTitle>
          <CardDescription>Langkah singkat agar garansi lebih terpercaya.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          <ol className="list-decimal pl-4 space-y-2">
            <li>Buat garansi digital setelah transaksi.</li>
            <li>Bagikan tautan garansi ke pelanggan.</li>
            <li>Catat servis ketika ada perbaikan.</li>
            <li>Setujui atau tolak klaim secara transparan.</li>
            <li>Jaminan IDRX membantu meningkatkan kepercayaan.</li>
          </ol>
          <Button asChild className="w-fit">
            <Link to="/">Buka dashboard</Link>
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Kenapa ini penting?</CardTitle>
          <CardDescription>Garansi yang mudah dicek membuat pelanggan balik lagi.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          Tidak ada lagi nota hilang atau chat yang tercecer. Semua riwayat servis tersimpan rapi.
        </CardContent>
      </Card>
    </div>
  );
}
