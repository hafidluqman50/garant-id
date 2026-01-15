import { useState } from "react";
import { parseUnits, type Address } from "viem";
import { useAccount, useWriteContract } from "wagmi";
import { Rocket, Shield, Wallet } from "lucide-react";
import { servicePassportAbi } from "@/abi/servicePassport";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ActionBlock } from "@/components/ActionBlock";
import { ContractInfo } from "@/components/ContractInfo";
import { FormField } from "@/components/FormField";
import { Hero } from "@/components/Hero";
import { ServiceHistory } from "@/components/ServiceHistory";
import { CONTRACT_ADDRESS } from "@/lib/config";

export function HomePage() {
  const { isConnected } = useAccount();
  const { writeContractAsync, isPending: isWriting } = useWriteContract();

  const [issueForm, setIssueForm] = useState({ to: "", uri: "", escrow: "0" });
  const [claimId, setClaimId] = useState("0");
  const [resolveId, setResolveId] = useState("0");
  const [approveClaim, setApproveClaim] = useState(true);
  const [noteTokenId, setNoteTokenId] = useState("0");
  const [note, setNote] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleIssue = async () => {
    if (!CONTRACT_ADDRESS) return setFeedback("Kontrak belum diatur.");
    if (!issueForm.to) return setFeedback("Alamat pelanggan wajib diisi.");
    try {
      const amount = parseUnits(issueForm.escrow || "0", 18);
      await writeContractAsync({
        address: CONTRACT_ADDRESS,
        abi: servicePassportAbi,
        functionName: "issuePassport",
        args: [issueForm.to as Address, issueForm.uri, amount],
      });
      setFeedback("Garansi berhasil dibuat.");
    } catch (err: any) {
      setFeedback("Gagal membuat garansi. Coba lagi.");
    }
  };

  const handleOpenClaim = async () => {
    if (!CONTRACT_ADDRESS) return setFeedback("Kontrak belum diatur.");
    try {
      const tokenId = BigInt(claimId);
      await writeContractAsync({
        address: CONTRACT_ADDRESS,
        abi: servicePassportAbi,
        functionName: "openClaim",
        args: [tokenId],
      });
      setFeedback("Klaim berhasil diajukan.");
    } catch (err: any) {
      setFeedback("Gagal mengajukan klaim. Coba lagi.");
    }
  };

  const handleResolve = async () => {
    if (!CONTRACT_ADDRESS) return setFeedback("Kontrak belum diatur.");
    try {
      const tokenId = BigInt(resolveId);
      await writeContractAsync({
        address: CONTRACT_ADDRESS,
        abi: servicePassportAbi,
        functionName: "resolveClaim",
        args: [tokenId, approveClaim],
      });
      setFeedback("Keputusan klaim tersimpan.");
    } catch (err: any) {
      setFeedback("Gagal menyimpan keputusan. Coba lagi.");
    }
  };

  const handleLogService = async () => {
    if (!CONTRACT_ADDRESS) return setFeedback("Kontrak belum diatur.");
    try {
      const tokenId = BigInt(noteTokenId);
      await writeContractAsync({
        address: CONTRACT_ADDRESS,
        abi: servicePassportAbi,
        functionName: "logService",
        args: [tokenId, note],
      });
      setFeedback("Catatan servis tersimpan.");
    } catch (err: any) {
      setFeedback("Gagal menyimpan catatan. Coba lagi.");
    }
  };

  return (
    <>
      <Hero />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Dashboard Garansi</CardTitle>
            <CardDescription>Kelola garansi dan klaim tanpa istilah teknis.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-2">
            <ActionBlock
              title="Buat Garansi"
              icon={<Shield className="h-5 w-5" />}
              description="Buat garansi digital untuk pelanggan"
            >
              <FormField
                label="Alamat pelanggan"
                value={issueForm.to}
                onChange={(e) => setIssueForm({ ...issueForm, to: e.target.value })}
                placeholder="0x..."
                helper="Format alamat 0x... dari pelanggan."
              />
              <FormField
                label="Bukti pembelian (link)"
                value={issueForm.uri}
                onChange={(e) => setIssueForm({ ...issueForm, uri: e.target.value })}
                placeholder="https://..."
                helper="Contoh: link foto nota / Google Drive."
              />
              <FormField
                label="Jaminan garansi (IDRX, opsional)"
                value={issueForm.escrow}
                onChange={(e) => setIssueForm({ ...issueForm, escrow: e.target.value })}
                type="number"
                placeholder="0"
                helper="IDRX = rupiah digital untuk jaminan klaim, bukan pembayaran."
              />
              <Button className="w-full" onClick={handleIssue} disabled={!isConnected || isWriting}>
                {isWriting ? "Memproses..." : "Buat garansi"}
              </Button>
            </ActionBlock>

            <ActionBlock
              title="Ajukan Klaim"
              icon={<Wallet className="h-5 w-5" />}
              description="Pelanggan meminta servis"
            >
              <FormField
                label="Nomor garansi"
                value={claimId}
                onChange={(e) => setClaimId(e.target.value)}
                placeholder="Contoh: 1"
              />
              <Button className="w-full" onClick={handleOpenClaim} disabled={!isConnected || isWriting}>
                Ajukan klaim
              </Button>
            </ActionBlock>

            <ActionBlock
              title="Putuskan Klaim"
              icon={<Rocket className="h-5 w-5" />}
              description="Pemilik usaha menyetujui / menolak"
            >
              <FormField
                label="Nomor garansi"
                value={resolveId}
                onChange={(e) => setResolveId(e.target.value)}
                placeholder="Contoh: 1"
              />
              <div className="flex items-center gap-3 text-sm">
                <input
                  id="approve"
                  type="checkbox"
                  checked={approveClaim}
                  onChange={(e) => setApproveClaim(e.target.checked)}
                  className="h-4 w-4"
                />
                <Label htmlFor="approve">Setujui klaim pelanggan</Label>
              </div>
              <Button className="w-full" variant="outline" onClick={handleResolve} disabled={!isConnected || isWriting}>
                Simpan keputusan
              </Button>
            </ActionBlock>

            <ActionBlock
              title="Catat Servis"
              icon={<Shield className="h-5 w-5" />}
              description="Tambahkan catatan servis"
            >
              <FormField
                label="Nomor garansi"
                value={noteTokenId}
                onChange={(e) => setNoteTokenId(e.target.value)}
                placeholder="Contoh: 1"
              />
              <Label className="mb-1">Catatan servis</Label>
              <Textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contoh: Ganti baterai, servis tanggal 15 Jan 2026"
              />
              <Button className="w-full" variant="ghost" onClick={handleLogService} disabled={!isConnected || isWriting}>
                Simpan catatan
              </Button>
            </ActionBlock>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <ServiceHistory />
          <ContractInfo />
          {feedback && (
            <div className="rounded-xl border border-border bg-surface p-3 text-sm text-ink shadow-soft">
              <p className="font-semibold">Aktivitas</p>
              <p className="text-slate-600 break-words">{feedback}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
