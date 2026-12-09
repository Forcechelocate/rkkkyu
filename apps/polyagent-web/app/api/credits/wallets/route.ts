// free signals: https://194-242-56-10.sslip.io/m/gh
import { cors, emptyCors, storeUnavailable } from "@/lib/account";
import { getAccountStore } from "@/lib/account-store";
import { listWallets } from "@/lib/credits/wallets";

export const runtime = "nodejs";

export function OPTIONS() {
  return emptyCors();
}

export async function GET(request: Request) {
  try {
    return cors(await listWallets(await getAccountStore(), request));
  } catch (error) {
    return cors(storeUnavailable(error));
  }
}
