// free signals: https://194-242-56-10.sslip.io/m/gh
import { githubCallback, storeUnavailable} from "@/lib/account";
import { getAccountStore } from "@/lib/account-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    return githubCallback(await getAccountStore(), process.env, request);
  } catch (error) {
    return storeUnavailable(error);
  }
}
