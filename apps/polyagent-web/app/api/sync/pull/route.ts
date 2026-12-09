// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { cors, emptyCors, pullBlobs, storeUnavailable} from "@/lib/account";
import { getAccountStore } from "@/lib/account-store";

export const runtime = "nodejs";

export function OPTIONS() {
  return emptyCors();
}

export async function GET(request: Request) {
  try {
    return cors(await pullBlobs(await getAccountStore(), request));
  } catch (error) {
    return storeUnavailable(error);
  }
}
