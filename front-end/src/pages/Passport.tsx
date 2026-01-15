import { useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceHistory } from "@/components/ServiceHistory";

export function PassportPage() {
  const params = useParams();
  const initialTokenId = params.tokenId ?? "0";

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Cek Garansi</CardTitle>
          <CardDescription>Masukkan nomor garansi untuk melihat riwayat servis.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-600">
          Nomor garansi: <span className="font-mono text-ink">{initialTokenId}</span>
        </CardContent>
      </Card>
      <ServiceHistory initialTokenId={initialTokenId} />
    </div>
  );
}
