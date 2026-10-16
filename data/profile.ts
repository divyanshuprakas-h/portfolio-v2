export interface SocialLinkItem {
  id: "email" | "github" | "linkedin" | "medium" | "leetcode" | "youtube";
  label: string;
  handle: string;
  href: string;
  copyValue?: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  duration: string;
  detail: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  date: string;
  summary: string;
  actionLabel: string;
  href?: string;
}

export interface NowItem {
  kicker: string;
  title: string;
  description: string;
  badge: string;
  href: string;
}

export const profile = {
  name: "Divyanshu Prakash",
  shortName: "Divyanshu",
  role: "building something",
  location: "Bengaluru · IST",
  availability: "Available for collabs",
  responseNote: "Bengaluru · IST",
  email: "divyanshuprakash914@gmail.com",
  heroGreeting: "Hey, I'm Divyanshu.",
  heroLead: "Currently member in Kubernetes & openSUSE.",
  dailyStackLine: "C · Go · Rust · Python · KiCad · Kubernetes",
  storyParagraphs: [
    "B.Tech CSE student at Newton School of Technology (S-VYASA, Bengaluru) building across 4-layer KiCad PCBs, bare-metal x86_64 OS kernels, Linux eBPF tooling, and autonomous drones.",
    "Upstream Kubernetes (CNCF) contributor (10+ merged PRs) and openSUSE India Community Lead.",
  ],
  exploringNow: [
    "4-Layer STM32 PCBs (KiCad)",
    "eBPF & Kubernetes DRA",
    "x86_64 OS Kernel (ZenithOS)",
    "Autonomous Drone Vision",
  ],
  principles: [
    "Hardware to kernel — understand every layer",
    "Ship upstream, verify with tests & DRC",
    "Keep interfaces fast & monochrome",
  ],
  education: [
    {
      title: "B.Tech in Computer Science & Engineering",
      institution: "Newton School of Technology · S-VYASA, Bengaluru",
      duration: "2025 – 2029",
      detail: "1st Year CGPA: 8.20 / 10.0 · 2nd Sem SGPA: 8.58 / 10.0",
    },
    {
      title: "Higher Secondary (Class 12 · PCM)",
      institution: "Hope Hall Foundation School · 92%",
      duration: "2023 – 2025",
      detail: "Physics, Chemistry & Mathematics",
    },
    {
      title: "Secondary Education (Class 10)",
      institution: "Samarthya · 96%",
      duration: "2019 – 2023",
      detail: "STEM foundation",
    },
  ] satisfies EducationItem[],
  milestones: [
    {
      id: "k8s-cncf",
      title: "Kubernetes (CNCF) Upstream",
      subtitle: "10+ merged PRs · SIG Node & API",
      issuer: "Cloud Native Computing Foundation",
      date: "2026",
      summary:
        "Fixed DRA allocation error handling (PR #141898 merged), API Server watch-cache metrics (PR #141877), and scheduler preemption test reliability (PR #143211).",
      actionLabel: "Details ↗",
      href: "https://github.com/kubernetes/kubernetes",
    },
    {
      id: "opensuse-asia",
      title: "openSUSE.Asia Summit 2026",
      subtitle: "Speaker · Yogyakarta, Indonesia",
      issuer: "openSUSE Project",
      date: "Oct 2026",
      summary:
        "Delivered an international technical talk on upstream Linux systems engineering, OBS packaging workflows, and cloud-native contributions.",
      actionLabel: "Details ↗",
      href: "/achievements",
    },
    {
      id: "pcb-4layer",
      title: "4-Layer STM32 Hardware",
      subtitle: "35A BLDC ESC & H743 Flight Controller",
      issuer: "KiCad 10 · 0 DRC Violations",
      date: "Nov 2026",
      summary:
        "Designed, routed, and DRC-verified two custom 4-layer drone boards from scratch: STM32G071 35A/45A ESC and STM32H743VIT6 autonomous wall-inspection FC.",
      actionLabel: "Read log ↗",
      href: "/blog/custom-esc-35a",
    },
  ] satisfies MilestoneItem[],
  socialLinks: [
    {
      id: "email",
      label: "Email",
      handle: "divyanshuprakash914@gmail.com",
      href: "mailto:divyanshuprakash914@gmail.com",
      copyValue: "divyanshuprakash914@gmail.com",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@divyanshuprakas-h",
      href: "https://github.com/divyanshuprakas-h",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/divyanshu-prakash",
      href: "https://www.linkedin.com/in/divyanshu-prakash-023511388/",
    },
    {
      id: "leetcode",
      label: "Codeforces",
      handle: "@Sam4062 · 1047",
      href: "https://codeforces.com/profile/Sam4062",
    },
    {
      id: "medium",
      label: "GitHub (Alt)",
      handle: "@2102508744-png",
      href: "https://github.com/2102508744-png",
    },
    {
      id: "youtube",
      label: "Build Notes",
      handle: "14 engineering logs",
      href: "/blog",
    },
  ] satisfies SocialLinkItem[],
} as const;
