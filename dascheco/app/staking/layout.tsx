// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Staking — Polydash',
  description:
    'How staking works on Polypad: lock tokens in a pool contract, earn rewards every second, claim or exit any time. Staking runs on polypad.family.',
}

// Descriptive only — no terms gate, no wallet. Staking runs on Polypad.
export default function StakingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white">
      {children}
    </div>
  )
}
