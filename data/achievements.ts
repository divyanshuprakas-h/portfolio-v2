export interface CompetitiveProfile {
  platform: "Codeforces" | "LeetCode";
  handle: string;
  rating: string;
  peakOrRank: string;
  solvedOrContests: string;
  url: string;
  curve: number[];
}

export interface MembershipItem {
  organization: string;
  role: string;
  since: string;
  status: "Active" | "Alumni";
}

export interface ConferenceItem {
  event: string;
  role: string;
  year: string;
  location: string;
}

export interface HighlightItem {
  title: string;
  context: string;
  year: string;
}

export const competitiveProfiles: CompetitiveProfile[] = [
  {
    platform: "Codeforces",
    handle: "@Sam4062",
    rating: "1047",
    peakOrRank: "Newbie · Peak 1047",
    solvedOrContests: "7 rated contests · 20 AC",
    url: "https://codeforces.com/profile/Sam4062",
    curve: [379, 634, 919, 969, 1036, 1013, 1047],
  },
  {
    platform: "LeetCode",
    handle: "@divyanshuprakas-h",
    rating: "DSA & DP",
    peakOrRank: "Graphs · Trees · DP",
    solvedOrContests: "Active problem solving",
    url: "https://leetcode.com/",
    curve: [24, 30, 38, 42, 49, 55, 62],
  },
];

export const memberships: MembershipItem[] = [
  {
    organization: "Kubernetes (CNCF)",
    role: "Upstream Contributor · SIG Node, API Server & Scheduler (10+ Merged PRs)",
    since: "2026 – Present",
    status: "Active",
  },
  {
    organization: "openSUSE Project",
    role: "India Community Lead & Upstream Contributor (OBS, openSUSE-repos)",
    since: "2026 – Present",
    status: "Active",
  },
  {
    organization: "Newton School of Technology · S-VYASA",
    role: "B.Tech CSE · 1st Year CGPA 8.20 · 2nd Sem SGPA 8.58",
    since: "2025 – 2029",
    status: "Active",
  },
];

export const conferences: ConferenceItem[] = [
  {
    event: "openSUSE.Asia Summit 2026",
    role: "Speaker · Linux Systems & Cloud-Native",
    year: "Oct 2026",
    location: "Yogyakarta, Indonesia",
  },
  {
    event: "openSUSE India – Bengaluru Connect 2027",
    role: "Organizer & Site Builder",
    year: "Nov 2026",
    location: "Bengaluru, India",
  },
  {
    event: "ISRO IROC Autonomous Drone Track",
    role: "Control, MAVLink & Optical Flow",
    year: "May 2026",
    location: "India",
  },
];

export const highlights: HighlightItem[] = [
  {
    title: "Kubernetes PRs #141898, #141877, #143211",
    context: "DRA allocation fixes, API watch cache & scheduler reliability",
    year: "2026",
  },
  {
    title: "Mentored 60+ Engineering Students",
    context: "4 universities · openSUSE packaging & Linux workshops",
    year: "2026",
  },
  {
    title: "100% DRC-Verified 4-Layer PCBs",
    context: "35A STM32G071 ESC & STM32H743 Flight Controller",
    year: "Nov 2026",
  },
];
