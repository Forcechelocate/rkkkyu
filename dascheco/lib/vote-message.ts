// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Message a voter signs to prove wallet ownership. Shared by the DAO page and the vote API. */
export function voteMessage(pollId: string, optionIndex: number, wallet: string, issuedAt: string) {
  return `Polydash DAO vote\n\nPoll: ${pollId}\nOption: ${optionIndex}\nWallet: ${wallet.toLowerCase()}\nIssued: ${issuedAt}`
}
