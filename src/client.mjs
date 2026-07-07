// Renders a member's tier from the backend's memberStatus response.
export function displayTier(memberStatus) {
  return memberStatus.tier ?? "unknown";
}
