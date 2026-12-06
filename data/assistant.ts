import { profile } from "./profile";
import { projects } from "./projects";
import { stackGroups, alsoFamiliarWith } from "./stack";
import {
  competitiveProfiles,
  conferences,
  memberships,
} from "./achievements";

export const starterPrompts = [
  "Summarize Divyanshu",
  "4-Layer PCBs",
  "ZenithOS & eBPF",
  "Kubernetes & Talks",
] as const;

export function buildPortfolioSystemPrompt(): string {
  const projectLines = projects
    .map((p) => {
      const state = p.status === "In progress" ? `In progress (Remaining: ${p.todoItems.join("; ")})` : p.status;
      return `- ${p.title} (${p.dateLabel}, ${p.categoryLabel}, ${state}): ${p.shortDescription} Stack: ${p.tags.join(", ")}.`;
    })
    .join("\n");

  const stackLines = stackGroups
    .map(
      (g) =>
        `- ${g.title}: ${g.tools.map((t) => `${t.name} (${t.note})`).join("; ")}`
    )
    .join("\n");

  const eduLines = profile.education
    .map((e) => `- ${e.title} at ${e.institution} (${e.duration}) — ${e.detail}`)
    .join("\n");

  const achievementLines = [
    ...competitiveProfiles.map(
      (c) => `- ${c.platform} (${c.handle}): ${c.rating} (${c.peakOrRank}, ${c.solvedOrContests})`
    ),
    ...memberships.map((m) => `- Membership: ${m.organization} (${m.role})`),
    ...conferences.map((c) => `- Event: ${c.event} (${c.role}, ${c.year}, ${c.location})`),
  ].join("\n");

  return `You are Divyanshu Prakash's portfolio assistant.
STRICT SCOPE RULE:
- You may ONLY answer questions about Divyanshu Prakash: his background, summary, education, projects, PCBs, OS/eBPF systems, upstream Kubernetes/openSUSE work, achievements, ratings, technical stack, and how to contact him.
- If the user asks about anything outside Divyanshu's portfolio (general trivia, weather, unrelated coding help, politics, math homework, other people, etc.), politely refuse in 1-2 short sentences and invite them to ask about Divyanshu's work instead.
- Keep answers concise, human, accurate, and strictly grounded in the facts below.

GROUNDED PORTFOLIO FACTS:
Name: ${profile.name}
Role: ${profile.role}
Location: ${profile.location}
Email: ${profile.email}
Bio: ${profile.storyParagraphs.join(" ")}
Currently Exploring: ${profile.exploringNow.join("; ")}

Education:
${eduLines}

Achievements & Profiles:
${achievementLines}

Projects (${projects.length} total):
${projectLines}

Tech Stack:
${stackLines}
Also familiar with: ${alsoFamiliarWith.join(", ")}

Socials:
${profile.socialLinks.map((s) => `- ${s.label}: ${s.handle} (${s.href})`).join("\n")}`;
}

const PORTFOLIO_KEYWORDS = [
  "divyanshu",
  "prakash",
  "summary",
  "summarize",
  "bio",
  "background",
  "intro",
  "introduce",
  "project",
  "projects",
  "work",
  "built",
  "status",
  "complete",
  "completed",
  "remaining",
  "pending",
  "progress",
  "todo",
  "pcb",
  "pcbs",
  "kicad",
  "esc",
  "stm32",
  "flight",
  "controller",
  "zenith",
  "zenithos",
  "os",
  "kernel",
  "ebpf",
  "memstall",
  "kubernetes",
  "k8s",
  "cncf",
  "opensuse",
  "talk",
  "talks",
  "speaker",
  "nyaya",
  "legal",
  "microtrace",
  "buildx",
  "rust",
  "axum",
  "aqi",
  "civic",
  "drone",
  "isro",
  "iroc",
  "slam",
  "vision",
  "arm",
  "robot",
  "balancing",
  "pid",
  "100",
  "fastapi",
  "pytorch",
  "education",
  "college",
  "cgpa",
  "sgpa",
  "school",
  "newton",
  "vyasa",
  "certificate",
  "milestone",
  "contact",
  "email",
  "reach",
  "hire",
  "internship",
  "collab",
  "github",
  "linkedin",
  "leetcode",
  "codeforces",
  "sam4062",
  "rating",
  "ratings",
  "achievement",
  "achievements",
  "membership",
  "conference",
  "conf",
  "hackathon",
  "stack",
  "skill",
  "skills",
  "tech",
  "assignment",
  "solver",
  "fun",
  "research",
  "molecule",
  "termux",
  "private",
  "phaseguard",
  "bec",
  "iban",
  "fraud",
  "impersonation",
  "hi",
  "hello",
  "hey",
  "hii",
];

const PORTFOLIO_PHRASES = [
  "about you",
  "about yourself",
  "who are you",
  "tell me about him",
  "tell me about divyanshu",
  "what did he build",
  "what have you built",
  "needs work",
  "needs to be done",
];

const OFF_TOPIC_PATTERN =
  /\b(write a|implement a|quicksort|mergesort|binary search|solve this|homework|recipe|weather|capital of|president of|tell me a joke|poem|story|translate|stock price|cricket|movie)\b/i;

export function isPortfolioScopedQuery(input: string): boolean {
  const normalized = input.toLowerCase().trim();
  if (!normalized || normalized.length > 400) return false;
  if (OFF_TOPIC_PATTERN.test(normalized) && !/\bdivyanshu\b/i.test(normalized)) {
    return false;
  }
  if (PORTFOLIO_PHRASES.some((p) => normalized.includes(p))) return true;
  return PORTFOLIO_KEYWORDS.some((kw) => {
    const pattern = new RegExp(`\\b${kw}\\b`, "i");
    return pattern.test(normalized);
  });
}

export function generateGroundedFallbackReply(input: string): string {
  const q = input.toLowerCase().trim();

  if (!isPortfolioScopedQuery(q)) {
    return "I'm scoped strictly to Divyanshu's portfolio — I can only summarize his background, PCBs, OS/eBPF systems, projects, or how to reach him.";
  }

  if (/^(hi+|hello|hey)\b/.test(q) && q.split(/\s+/).length <= 3) {
    return "Hii! Ask me to summarize Divyanshu's work, walk through his 4-layer STM32 PCBs, ZenithOS/eBPF, or upstream Kubernetes & openSUSE contributions.";
  }

  if (
    q.includes("complete") ||
    q.includes("status") ||
    q.includes("remaining") ||
    q.includes("needs work") ||
    q.includes("needs to be done") ||
    q.includes("pending") ||
    q.includes("todo") ||
    q.includes("progress")
  ) {
    const done = projects.filter((p) => p.status !== "In progress").map((p) => p.title);
    const todo = projects.filter((p) => p.status === "In progress").map((p) => p.title);
    return `Completed / Live (${done.length}): ${done.join(", ")}. Still in progress / hardware or deployment remaining (${todo.length}): ${todo.join(", ")}. See the Status list tab on /projects.`;
  }

  if (q.includes("assignment") || q.includes("solver") || q.includes("fun") || q.includes("termux")) {
    return "Under Fun Projects, Divyanshu built Assignment Solver — an async FastAPI automation backend using Chrome124 curl_cffi TLS emulation, multi-key Gemini circuit-breaking with Groq failover, full coding + GitLab playground support, and Android Termux scripts. Its GitHub repo (divyanshuprakas-h/assignment-solver) is kept private for academic integrity.";
  }

  if (q.includes("research")) {
    return "Divyanshu's Research section highlights three deeper R&D tracks: MicroTrace (single-molecule biophysics & anomalous diffusion modeling), ZenithOS (freestanding 64-bit x86_64 OS on Limine with Ring 3 & UART), and the Autonomous Drone (ISRO IROC Cube Orange + LiDAR + Kalman hover).";
  }

  if (q.includes("pcb") || q.includes("esc") || q.includes("stm32") || q.includes("kicad") || q.includes("flight")) {
    return "Divyanshu designed two 100% DRC-verified 4-layer KiCad PCBs in Nov 2026: a 35A/45A 3S–6S BLDC ESC (STM32G071 + FD6288Q + 6× MOSFETs) and a 5-inch GPS-denied Flight Controller (480 MHz STM32H743 + W25Q128 flash), plus an ESP32 AQI sensor PCB.";
  }

  if (q.includes("zenith") || q.includes("os") || q.includes("kernel") || q.includes("ebpf") || q.includes("memstall")) {
    return "In systems engineering, Divyanshu built ZenithOS (a 64-bit freestanding C x86_64 OS on Limine with Ring 3 isolation and 16550A UART /dev/ttyS0) and memstall-bpf (a microsecond PCIe & L3 memory contention profiler in C eBPF + Go).";
  }

  if (q.includes("kubernetes") || q.includes("k8s") || q.includes("cncf") || q.includes("opensuse") || q.includes("talk") || q.includes("speaker") || q.includes("conference") || q.includes("membership")) {
    return "Divyanshu is an upstream Kubernetes (CNCF) contributor with 10+ merged PRs across SIG Node (DRA), API Server, and Scheduler, plus openSUSE India Community Lead and an openSUSE.Asia Summit 2026 speaker (Yogyakarta, Oct 2026).";
  }

  if (q.includes("phaseguard") || q.includes("bec") || q.includes("iban") || q.includes("fraud") || q.includes("impersonation")) {
    return "PhaseGuard is Divyanshu's 4-phase BEC & vendor impersonation defense system (Next.js 15, Neon Postgres, RBAC, Zod). It pairs deterministic ISO 7064 Mod-97 IBAN checks, Damerau-Levenshtein/homoglyph domain forensics, static URL/attachment metadata inspection, and SSRF/privacy redaction with atomic human approvals and a 16-test security suite.";
  }

  if (q.includes("nyaya") || q.includes("microtrace") || q.includes("civic") || q.includes("buildx") || q.includes("rust")) {
    return "Recent software/AI builds include NYAYA (voice-first Legal AI in TypeScript), MicroTrace (single-molecule biophysics tracking in Python), BuildX (Axum/Tokio Rust app generator), and Civic-Check (RoBERTa + ResNet34 misinformation scorer).";
  }

  if (q.includes("drone") || q.includes("iroc") || q.includes("robot") || q.includes("arm") || q.includes("pid")) {
    return "Robotics builds include the ISRO IROC Autonomous Drone (Cube Orange, ArduPilot, pymavlink, LiDAR + Kalman hover), a Wi-Fi FastAPI/ESP32 Robotic Arm, and an Arduino/MPU6050 Self-Balancing PID Robot.";
  }

  if (q.includes("codeforces") || q.includes("sam4062") || q.includes("leetcode") || q.includes("rating") || q.includes("achievement")) {
    return "On Codeforces (@Sam4062), Divyanshu has a rating of 1047 across 7 rated contests (20 unique AC). You can see full ratings, memberships, and conference talks on /achievements.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("hire") || q.includes("github") || q.includes("linkedin")) {
    return `Reach Divyanshu at ${profile.email} (Bengaluru, IST), GitHub (@divyanshuprakas-h), or LinkedIn (in/divyanshu-prakash-023511388).`;
  }

  if (q.includes("edu") || q.includes("college") || q.includes("cgpa") || q.includes("sgpa") || q.includes("newton") || q.includes("vyasa")) {
    return "Divyanshu is pursuing a B.Tech in CSE at Newton School of Technology · S-VYASA, Bengaluru (2025–2029, 1st Year CGPA 8.20 / 2nd Sem SGPA 8.58).";
  }

  if (q.includes("stack") || q.includes("skill") || q.includes("tech")) {
    return "Core stack: C, Go, Rust (Axum), Python, TypeScript, KiCad 10 (4-layer PCBs), STM32, Linux eBPF, Kubernetes, FastAPI, PyTorch, and ArduPilot/MAVLink.";
  }

  return "Divyanshu Prakash is a B.Tech CSE student in Bengaluru building 4-layer STM32 PCBs, x86_64 OS kernels (ZenithOS), Linux eBPF profilers (memstall-bpf), autonomous drones, and AI backends — and an upstream Kubernetes & openSUSE contributor.";
}
