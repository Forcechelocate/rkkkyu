// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { cors, emptyCors, verifyCode, storeUnavailable} from "@/lib/account";
import { getAccountStore } from "@/lib/account-store";

export const runtime = "nodejs";

export function OPTIONS() {
  return emptyCors();
}

export async function POST(request: Request) {
  try {
    return cors(await verifyCode(await getAccountStore(), request));
  } catch (error) {
    return storeUnavailable(error);
  }
}
