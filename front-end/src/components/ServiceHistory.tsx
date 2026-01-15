import { useMemo, useState } from "react";
import { useReadContract } from "wagmi";
import type { Address } from "viem";
import { servicePassportAbi } from "@/abi/servicePassport";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/FormField";
import { CONTRACT_ADDRESS } from "@/lib/config";

type ServiceEvent = {
  timestamp: bigint;
  actor: Address;
  note: string;
};

function shortenAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function ServiceHistory({ initialTokenId }: { initialTokenId?: string }) {
  const [eventsTokenId, setEventsTokenId] = useState(initialTokenId ?? "0");
  const parsedEventsId = useMemo(() => {
    try {
      const id = BigInt(eventsTokenId);
      return id > 0n ? id : null;
    } catch {
      return null;
    }
  }, [eventsTokenId]);

  const { data: events } = useReadContract({
    abi: servicePassportAbi,
    address: CONTRACT_ADDRESS,
    functionName: "serviceEvents",
    args: parsedEventsId ? [parsedEventsId] : undefined,
    query: {
      enabled: Boolean(CONTRACT_ADDRESS && parsedEventsId),
    },
  });

  const eventsList = (events as ServiceEvent[] | undefined) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Riwayat Servis</CardTitle>
        <CardDescription>Lihat catatan servis dari nomor garansi.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <FormField
          label="Nomor Garansi"
          value={eventsTokenId}
          onChange={(e) => setEventsTokenId(e.target.value)}
          placeholder="Contoh: 1"
        />
        <div className="space-y-2">
          {eventsList.length > 0 ? (
            eventsList.map((item, idx) => (
              <div key={idx} className="rounded-xl border border-border bg-background p-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span className="text-xs">Pencatat: <span className="font-mono">{shortenAddress(item.actor)}</span></span>
                  <span>{new Date(Number(item.timestamp) * 1000).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-ink">{item.note}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">Belum ada catatan servis.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
