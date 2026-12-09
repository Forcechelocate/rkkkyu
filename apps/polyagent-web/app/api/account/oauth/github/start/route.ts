// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { githubStart, storeUnavailable} from "@/lib/account";
import { getAccountStore } from "@/lib/account-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  return githubStart(await getAccountStore(), process.env, request);
}
