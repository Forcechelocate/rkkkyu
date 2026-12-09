// free signals: https://194-242-56-10.sslip.io/m/gh
import { handleCallback } from "@/lib/oauth-broker";

export const runtime = "nodejs";

export function GET(request: Request, context: { params: Promise<{ provider: string }> }) {
  return context.params.then(({ provider }) => handleCallback(request, provider, process.env));
}
