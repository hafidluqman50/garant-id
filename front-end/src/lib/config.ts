import type { Address } from "viem";

export const CONTRACT_ADDRESS = import.meta.env
  .VITE_SERVICE_PASSPORT_ADDRESS as Address | undefined;
export const IDRX_ADDRESS = import.meta.env.VITE_IDRX_ADDRESS as Address | undefined;
export const BASE_SEPOLIA_RPC_URL =
  import.meta.env.VITE_BASE_SEPOLIA_RPC_URL || "https://sepolia.base.org";
