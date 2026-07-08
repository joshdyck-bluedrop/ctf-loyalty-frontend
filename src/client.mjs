// Renders fields from the backend's memberStatus response.
export function displayTier(memberStatus) {
  return memberStatus.tier ?? "unknown";
}

// BUG: the contract renamed the field to `balance`, but this still reads `points`.
export function displayBalance(memberStatus) {
  return memberStatus.points ?? 0;
}
