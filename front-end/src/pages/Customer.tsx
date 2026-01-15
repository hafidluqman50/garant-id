import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CustomerPage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Untuk Pelanggan</CardTitle>
          <CardDescription>Garansi jelas, servis lebih cepat.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          <ol className="list-decimal pl-4 space-y-2">
            <li>Terima garansi digital setelah pembelian.</li>
            <li>Ajukan klaim tanpa perlu foto nota lagi.</li>
            <li>Semua servis tercatat dan bisa dicek kapan saja.</li>
          </ol>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="w-fit">
              <Link to="/">Buka dashboard</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/passport/1">Cek contoh garansi</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Tanpa ribet</CardTitle>
          <CardDescription>Semua bukti tersimpan aman.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          Cukup simpan satu tautan. Tidak ada lagi kertas hilang.
        </CardContent>
      </Card>
    </div>
  );
}
