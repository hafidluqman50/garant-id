import { ConnectWallet } from "@coinbase/onchainkit/wallet";
import { NavLink } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function NavBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-border bg-surface px-5 py-3 shadow-soft">
      <div className="flex items-center gap-3">
        <img
          src="/logo.png"
          alt="GarantID"
          className="h-10 w-10 rounded-2xl"
        />
        <div>
          <p className="font-display text-lg text-ink">GarantID</p>
          <p className="text-xs text-slate-600">Garansi digital untuk UMKM</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <NavLink to="/" className={({ isActive }) => navLinkClass(isActive)}>
          Beranda
        </NavLink>
        <NavLink
          to="/merchant"
          className={({ isActive }) => navLinkClass(isActive)}
        >
          Pemilik Usaha
        </NavLink>
        <NavLink
          to="/customer"
          className={({ isActive }) => navLinkClass(isActive)}
        >
          Pelanggan
        </NavLink>
        <NavLink
          to="/passport/1"
          className={({ isActive }) => navLinkClass(isActive)}
        >
          Cek Garansi
        </NavLink>
        <Badge className="bg-accentMuted text-ink">Aman & Transparan</Badge>
        <ConnectWallet disconnectedLabel="Masuk" />
      </div>
    </div>
  );
}

function navLinkClass(isActive: boolean) {
  return cn(
    "rounded-full px-3 py-2 text-sm font-semibold transition",
    isActive ? "bg-accentMuted text-ink" : "text-slate-600 hover:text-ink"
  );
}
