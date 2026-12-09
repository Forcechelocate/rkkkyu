// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { emptyCors, requestMagicLink, cors, storeUnavailable} from "@/lib/account";
import { getAccountStore } from "@/lib/account-store";

export const runtime = "nodejs";

export function OPTIONS() {
  return emptyCors();
}

export async function POST(request: Request) {
  try {
    return cors(await requestMagicLink(await getAccountStore(), process.env, request));
  } catch (error) {
    return storeUnavailable(error);
  }
}
