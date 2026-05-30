export function formatNumber(n: number): string {
  if (n >= 100000) return (n / 100000).toFixed(1) + "L";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

export const platformColors: Record<string, string> = {
  instagram: "#E1306C",
  facebook: "#1877F2",
  youtube: "#FF0000",
  linkedin: "#0A66C2",
};

export const platformLabels: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  linkedin: "LinkedIn",
};

export const stageConfig: Record<string, { label: string; color: string; bg: string }> = {
  new_lead:    { label: "New Lead",    color: "#0C447C", bg: "#E6F1FB" },
  site_visit:  { label: "Site Visit",  color: "#633806", bg: "#FAEEDA" },
  token_paid:  { label: "Token Paid",  color: "#27500A", bg: "#EAF3DE" },
  registered:  { label: "Registered",  color: "#3C3489", bg: "#EEEDFE" },
  possession:  { label: "Possession",  color: "#0F6E56", bg: "#E1F5EE" },
};
