// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { agentWalletGET } from "@/lib/credits/agent-wallet";

export const runtime = "nodejs";

export async function GET(request: Request) {
  return agentWalletGET(request);
}
