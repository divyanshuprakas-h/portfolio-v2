export type ProjectCategory =
  | "pcb-hardware"
  | "systems-kernel"
  | "robotics-cv"
  | "ai-backend"
  | "web-ui"
  | "research"
  | "fun-project";

export type ProjectArtKind =
  | "pcb-esc"
  | "pcb-fc"
  | "kernel"
  | "ebpf"
  | "microtrace"
  | "aqi"
  | "voice-ai"
  | "rust-api"
  | "drone"
  | "slam"
  | "tracking"
  | "pid"
  | "rag"
  | "js100";

export interface ProjectBenchmark {
  stage: string;
  latency: string;
  throughput: string;
  notes: string;
}

export interface ProjectSection {
  id: string;
  heading: string;
  body: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  kicker: string;
  category: ProjectCategory;
  categoryLabel: string;
  art: ProjectArtKind;
  image?: string;
  year: string;
  dateLabel: string;
  readingTime: string;
  status: "Completed" | "In progress" | "Live";
  featured: boolean;
  hasGuide: boolean;
  isPrivateRepo?: boolean;
  shortDescription: string;
  guideSummary: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  specs: { label: string; value: string }[];
  architectureFlow: string[];
  whatBroke: string;
  codeFile: string;
  codeLang: string;
  codeSnippet: string;
  sections: ProjectSection[];
  completedItems: string[];
  todoItems: string[];
  benchmarks: ProjectBenchmark[];
}

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "research", label: "Research" },
  { id: "pcb-hardware", label: "PCBs & Hardware" },
  { id: "systems-kernel", label: "Systems & eBPF" },
  { id: "robotics-cv", label: "Robotics & CV" },
  { id: "ai-backend", label: "AI & Backend" },
  { id: "web-ui", label: "Web & UI" },
  { id: "fun-project", label: "Fun Projects" },
];

export const projects: ProjectItem[] = [
  {
    slug: "custom-esc-35a",
    title: "35A/45A 4-Layer BLDC ESC",
    kicker: "KiCad 10 · 4-Layer PCB",
    category: "pcb-hardware",
    categoryLabel: "PCBs & Hardware",
    art: "pcb-esc",
    image: "/projects/custom-esc-35a.png",
    year: "2026",
    dateLabel: "November 12, 2026",
    readingTime: "6 min read",
    status: "In progress",
    featured: true,
    hasGuide: true,
    shortDescription: "3S–6S BLDC ESC with STM32G071, FD6288Q & 6× 100A MOSFETs.",
    guideSummary: "102-hour 4-layer 30×16mm BLDC ESC routed & DRC-verified in KiCad 10.",
    tags: ["KiCad 10", "STM32G071", "4-Layer PCB"],
    repoUrl: "https://github.com/divyanshuprakas-h/custom_esc_35a",
    specs: [
      { label: "MCU", value: "STM32G071KBT6 (64 MHz)" },
      { label: "Power", value: "3S–6S · 35A / 45A" },
      { label: "Driver", value: "FD6288Q + 6× DFN-8" },
      { label: "DRC", value: "0 Errors · 4-Layer" },
    ],
    architectureFlow: ["3S–6S LiPo", "FD6288Q", "3-Phase Bridge", "BLDC Motor"],
    whatBroke:
      "Tight 30×16mm footprints forced switching high-current copper pours onto inner layers with via stitching to prevent thermal hotspots.",
    codeFile: "esc_pwm.c",
    codeLang: "C",
    codeSnippet: `// Complementary 3-phase TIM1 deadtime setup on STM32G071
TIM1->BDTR |= (0x18 << TIM_BDTR_DTG_Pos); // ~375ns deadtime
TIM1->CCER |= TIM_CCER_CC1E | TIM_CCER_CC1NE;`,
    sections: [
      {
        id: "layout",
        heading: "4-layer stackup & high-current pours",
        body: "Most off-the-shelf 4-in-1 ESCs hide how tight a 35A three-phase bridge gets when shrunk down to a single 30×16mm arm mount. I split the board into high-current top/bottom polygons for VBatt, GND, and phases A/B/C while reserving inner Signal/Ground layers for the STM32G071KBT6, FD6288Q gate drives, and differential INA180A1 Kelvin current sensing.",
      },
      {
        id: "verification",
        heading: "Gerber generation & DRC",
        body: "Across 52 layout and schematic sessions (102 logged hours in KiCad 10), I checked clearances for 2oz outer copper, stitched high-current vias under every DFN-8 MOSFET drain pad, and exported manufacturing Gerbers, drill files, and centroid pick-and-place outputs with 0 DRC violations and 0 unconnected nets.",
      },
      {
        id: "next-bringup",
        heading: "What remains: fabrication & AM32 bench load",
        body: "The electrical CAD stage is finished, so the next phase is ordering a 5-board panel with 2oz outer copper, reflowing the SMD power stage with hot air, flashing AM32 over SWD, and running a 35A continuous prop-load thermal soak before mounting four boards on an airframe.",
      },
    ],
    completedItems: [
      "Full schematic with STM32G071, FD6288Q gate driver & INA180A1 current sense",
      "4-layer 30×16mm PCB routed with 0 KiCad DRC errors",
      "Production Gerbers, drill files & BOM exported",
    ],
    todoItems: [
      "Order 4-layer 2oz copper PCB fabrication & SMD stencil",
      "Assemble board & flash AM32 bootloader over SWD",
      "Run 35A continuous current & MOSFET thermal bench test",
    ],
    benchmarks: [
      { stage: "Board footprint", latency: "30 × 16 mm", throughput: "4-Layer FR4", notes: "2oz outer copper target" },
      { stage: "KiCad DRC check", latency: "0 errors", throughput: "0 unconnected", notes: "Gerbers & BOM ready" },
    ],
  },
  {
    slug: "flight-controller-5in",
    title: "5-Inch Wall-Inspection FC PCB",
    kicker: "KiCad · STM32H743",
    category: "pcb-hardware",
    categoryLabel: "PCBs & Hardware",
    art: "pcb-fc",
    image: "/projects/flight-controller-5in.png",
    year: "2026",
    dateLabel: "November 11, 2026",
    readingTime: "6 min read",
    status: "In progress",
    featured: true,
    hasGuide: true,
    shortDescription: "GPS-denied STM32H743VIT6 4-layer flight controller PCB.",
    guideSummary: "480 MHz STM32H743 flight controller with dual-stage power & SPI Blackbox.",
    tags: ["KiCad", "STM32H743", "4-Layer PCB"],
    repoUrl: "https://github.com/divyanshuprakas-h/flight-controller-5in",
    specs: [
      { label: "MCU", value: "STM32H743VIT6 (480 MHz)" },
      { label: "Flash", value: "W25Q128 (16 MB SPI)" },
      { label: "Power", value: "TPS54302 + MIC5219" },
      { label: "Protection", value: "SMBJ28A TVS Clamp" },
    ],
    architectureFlow: ["3S–6S + TVS", "TPS54302 5V", "MIC5219 3.3V", "H743 + Sensors"],
    whatBroke:
      "Shared switching rails introduced high-frequency ripple into analog gyro lines; isolating sensors behind a dedicated MIC5219-3.3 LDO cleaned up the noise floor.",
    codeFile: "blackbox_spi.c",
    codeLang: "C",
    codeSnippet: `// W25Q128 SPI NOR Blackbox page write
spi_cs_low();
spi_tx(CMD_PAGE_PROGRAM);
spi_tx_addr24(log_offset);
spi_tx_dma(frame_buf, 256);`,
    sections: [
      {
        id: "power",
        heading: "Power protection & rail isolation",
        body: "Facade and indoor structural inspection puts a 5-inch quad close to concrete walls where sudden throttle corrections dump regenerative voltage back onto VBAT. An SMBJ28A TVS clamp absorbs transients ahead of the TPS54302 synchronous 5V/3A buck, while a dedicated MIC5219-3.3 LDO feeds clean power solely to the ICM-42688-P IMU and DPS310 barometer.",
      },
      {
        id: "compute",
        heading: "480 MHz Cortex-M7 & Blackbox logging",
        body: "Around the STM32H743VIT6 clocked by a 25 MHz crystal, the layout breaks out 16 MB of W25Q128 SPI NOR flash for blackbox logs, four DShot600 motor channels, dedicated forward ToF LiDAR and downward optical-flow ports, a high-speed MAVLink UART to a companion SBC, and a 2N7002 camera trigger.",
      },
      {
        id: "next-fc",
        heading: "What remains: target config & wall-standoff flight",
        body: "The 4-layer board routing and 3D checks are complete; remaining work covers PCBA ordering, defining the pin-mapping target in ArduPilot/Betaflight, and verifying indoor position hold using the downward optical-flow + forward ToF pair.",
      },
    ],
    completedItems: [
      "4-layer STM32H743VIT6 schematic & PCB routing completed in KiCad",
      "Dual-rail power tree (TVS + TPS54302 + MIC5219) and SPI Blackbox verified",
      "Dedicated ToF LiDAR, Optical Flow & companion MAVLink headers routed",
    ],
    todoItems: [
      "Fabricate prototype PCB & solder QFP/DFN sensor package",
      "Write ArduPilot / Betaflight hwdef pin mapping & test IMU over SPI1",
      "Hover-test indoor wall-standoff loop without GPS",
    ],
    benchmarks: [
      { stage: "Core clock", latency: "480 MHz", throughput: "Cortex-M7", notes: "25 MHz HSE crystal" },
      { stage: "Power stage", latency: "5V @ 3A", throughput: "3S–6S input", notes: "TPS54302 + TVS clamp" },
    ],
  },
  {
    slug: "zenith-os",
    title: "ZenithOS — x86_64 Robotics OS",
    kicker: "C · Limine · Ring 3",
    category: "research",
    categoryLabel: "Research",
    art: "kernel",
    image: "/projects/zenith-os.png",
    year: "2026",
    dateLabel: "November 22, 2026",
    readingTime: "7 min read",
    status: "In progress",
    featured: true,
    hasGuide: true,
    shortDescription: "64-bit freestanding C kernel with UART telemetry & Ring 3.",
    guideSummary: "Freestanding x86_64 kernel on Limine with /dev/ttyS0 VFS & Device Studio.",
    tags: ["C", "x86_64", "Limine"],
    repoUrl: "https://github.com/divyanshuprakas-h/ZenithOS",
    specs: [
      { label: "Arch", value: "x86_64 (Limine)" },
      { label: "Isolation", value: "Ring 3 User Mode" },
      { label: "Serial", value: "16550A /dev/ttyS0" },
      { label: "Toolchain", value: "Clang/LLVM + QEMU" },
    ],
    architectureFlow: ["Limine", "Kernel VFS", "Ring 3", "Device Studio"],
    whatBroke:
      "Unvalidated user pointers during early syscalls caused triple faults under QEMU; adding strict copy_from_user bounds checks and fault cleanup stabilized Ring 3.",
    codeFile: "uart_16550.c",
    codeLang: "C",
    codeSnippet: `void uart_write_byte(uint8_t c) {
  while ((inb(COM1_PORT + 5) & 0x20) == 0) {}
  outb(COM1_PORT, c);
}`,
    sections: [
      {
        id: "kernel",
        heading: "Safe Ring 3 & VFS boundaries",
        body: "ZenithOS boots directly from the Limine protocol into a 64-bit freestanding kernel (~1,500+ lines of C and x86_64 assembly). The bitmap physical memory allocator reports all 2047 MB of guest RAM, sets up 4-level paging, and isolates user shell commands inside Ring 3 with validated copy_from_user/copy_to_user boundary checks.",
      },
      {
        id: "studio",
        heading: "Zenith Device Studio over UART",
        body: "Instead of stopping at a blank VGA console, I built a 16550A COM1 serial driver exposed through /dev/ttyS0 in the VFS plus a minimalist framebuffer windowing shell (zenith$ help, mem, uname, about). Telemetry frames can stream straight over UART to host debugging tools.",
      },
      {
        id: "next-kernel",
        heading: "What remains: writable filesystem & SMP",
        body: "QEMU boots reliably into the Ring 3 interactive shell, and PMM/VFS read primitives work. Still left to build: a writable initrd/ext2 storage driver, a preemptive APIC timer scheduler across multiple cores, and an ELF loader for standalone C robotics binaries.",
      },
    ],
    completedItems: [
      "Limine x86_64 bootloader handoff, GDT/IDT & 4-level paging",
      "Bitmap PMM (2047 MB mapped), /dev/ttyS0 16550A UART & Ring 3 interactive shell",
      "Safe copy_from_user / FD teardown tested inside QEMU + GDB",
    ],
    todoItems: [
      "Add writable ext2 / FAT32 storage driver via AHCI or VirtIO-blk",
      "Implement LAPIC timer preemptive multitasking & SMP core bring-up",
      "Support loading standalone Ring 3 ELF binaries from disk",
    ],
    benchmarks: [
      { stage: "QEMU boot to shell", latency: "< 400 ms", throughput: "Limine x86_64", notes: "GDB remote verified" },
      { stage: "Serial /dev/ttyS0", latency: "115200 baud", throughput: "16550A UART", notes: "Bounded VFS ring buffer" },
    ],
  },
  {
    slug: "memstall-bpf",
    title: "memstall-bpf — eBPF Profiler",
    kicker: "Go · C (eBPF) · Kubernetes",
    category: "systems-kernel",
    categoryLabel: "Systems & eBPF",
    art: "ebpf",
    image: "/projects/memstall-bpf.png",
    year: "2026",
    dateLabel: "November 16, 2026",
    readingTime: "6 min read",
    status: "In progress",
    featured: true,
    hasGuide: true,
    shortDescription: "Microsecond PCIe & L3 cache contention profiler via eBPF.",
    guideSummary: "Diagnosing silent noisy-neighbor memory bus stalls in Linux & Kubernetes.",
    tags: ["Go", "C / eBPF", "Linux"],
    repoUrl: "https://github.com/divyanshuprakas-h/memstall-bpf",
    specs: [
      { label: "Probe", value: "eBPF CO-RE" },
      { label: "Control Plane", value: "Go Ringbuf" },
      { label: "Focus", value: "L3 & PCIe Stalls" },
      { label: "Target", value: "K8s SIG Node / DRA" },
    ],
    architectureFlow: ["PMU / Tracepoint", "eBPF CO-RE", "Ringbuf", "Go Profiler"],
    whatBroke:
      "Per-event userspace perf copies choked high-frequency workloads; switching to eBPF CO-RE ring buffers with in-kernel histograms cut profiler overhead under 1%.",
    codeFile: "memstall.bpf.c",
    codeLang: "C",
    codeSnippet: `SEC("tp_btf/sched_switch")
int BPF_PROG(handle_switch, bool preempt, struct task_struct *prev) {
  u64 ns = bpf_ktime_get_ns();
  bpf_map_update_elem(&stall_ts, &prev->pid, &ns, BPF_ANY);
  return 0;
}`,
    sections: [
      {
        id: "problem",
        heading: "Catching silent noisy-neighbor slowdowns",
        body: "In multi-tenant HPC and Kubernetes nodes, standard CPU and GPU utilization panels (top, nvidia-smi) report plenty of headroom even while co-located streaming loggers hammer DRAM channels and L3 cache. Those memory stalls happen in 10–250 µs bursts that millisecond sampling misses completely.",
      },
      {
        id: "ebpf",
        heading: "In-kernel aggregation with Go CLI",
        body: "memstall-bpf hooks kprobe/handle_mm_fault, kprobe/dma_map_page_attrs, and tp_btf/sched_switch in C using CO-RE BTF, pushing only threshold-breaching microsecond events over a zero-copy BPF ring buffer to a Go daemon. A portable --demo flag simulates noisy-neighbor contention on macOS or non-root shells too.",
      },
      {
        id: "next-ebpf",
        heading: "What remains: multi-node Kubernetes DaemonSet runs",
        body: "Both the eBPF C instrumentation and Go live TUI / JSON exporter compile cleanly today. Next up is deploying it as a privileged DaemonSet across a multi-node Linux cluster to expose Prometheus /metrics histograms and correlate DRA pod placements with PCIe/DRAM contention spikes.",
      },
    ],
    completedItems: [
      "eBPF CO-RE C probes for page-fault, DMA-map & scheduler stalls",
      "Go ring-buffer collector, severity spectrum TUI & --export-json CLI",
      "Noisy-neighbor C benchmark suite & macOS-compatible --demo simulation mode",
    ],
    todoItems: [
      "Expose Prometheus /metrics HTTP endpoint in the Go daemon",
      "Test privileged DaemonSet manifests on multi-node Linux Kubernetes cluster",
      "Correlate stall events directly to Kubernetes Pod UID / cgroup v2 paths",
    ],
    benchmarks: [
      { stage: "Ringbuf aggregation", latency: "< 1 µs", throughput: "In-kernel map", notes: "CO-RE portable BTF" },
      { stage: "CPU overhead", latency: "< 1%", throughput: "Multi-tenant", notes: "Under saturation test" },
    ],
  },
  {
    slug: "phaseguard",
    title: "PhaseGuard — BEC & Email Fraud Defense",
    kicker: "Next.js 15 · Neon Postgres · RBAC",
    category: "ai-backend",
    categoryLabel: "AI & Backend",
    art: "rag",
    image: "/projects/phaseguard.png",
    year: "2026",
    dateLabel: "December 5, 2026",
    readingTime: "6 min read",
    status: "In progress",
    featured: false,
    hasGuide: true,
    shortDescription: "4-phase BEC & vendor impersonation defense with RBAC & forensics.",
    guideSummary: "4-phase triage pipeline, deterministic IBAN/domain forensics, RBAC & redaction.",
    tags: ["Next.js 15", "TypeScript", "Neon Postgres", "RBAC", "Zod", "SSRF Guard"],
    repoUrl: "https://github.com/divyanshuprakas-h/phaseguard",
    liveUrl: "https://phaseguard-eight.vercel.app/",
    specs: [
      { label: "Pipeline", value: "4-Phase Hybrid Triage" },
      { label: "Database", value: "Neon Postgres (Single-Tenant)" },
      { label: "Auth & RBAC", value: "scrypt + HttpOnly Sessions" },
      { label: "Forensics", value: "ISO 7064 Mod-97 + Typo" },
    ],
    architectureFlow: [
      "Dedup + Redact",
      "Model A / Hints",
      "Vendor & IBAN DB",
      "Model B Guardrails",
      "Policy + Audit",
    ],
    whatBroke:
      "Early prototypes trusted caller-supplied SPF/DKIM passes, leaked IBAN digits into alerts, and could leave human-released approvals mislabeled as fake invoices. Hardening enforced gateway-only auth provenance, deterministic floor locks, atomic approvals, and fail-closed 32+ char webhook checks.",
    codeFile: "phase3_guardrails.ts",
    codeLang: "typescript",
    codeSnippet: `const hasConfirmedThreat = phase2.deterministic_flags.some((f) =>
  CONFIRMED_HIGH_RISK_FLAGS.has(f)
);
const enforcedScore = hasConfirmedThreat
  ? Math.max(llmScore, baseDeterministic.calibrated_risk_score, 75)
  : llmScore;
const auditVerdict =
  hasConfirmedThreat || enforcedScore >= 75 ? "quarantined" : d.audit_verdict;
const classification = hasConfirmedThreat
  ? baseDeterministic.calibrated_classification
  : auditVerdict === "verified"
    ? "verified_legitimate"
    : d.calibrated_classification;`,
    sections: [
      {
        id: "pipeline-architecture",
        heading: "Four-phase hybrid BEC triage",
        body: "PhaseGuard processes incoming messages through four deterministic-first stages backed by Neon Postgres: Phase 1 deduplicates by Message-ID and SHA-256 content hash while extracting financial cues and redacting IBANs, cards, and SSNs prior to AI calls; Phase 2 disambiguates vendors and executives via Damerau-Levenshtein edit distance, Unicode/digit confusable normalization, ISO 7064 Mod-97 IBAN validation, static URL inspection, and attachment metadata checks; Phase 3 validates Model B output with Zod and locks confirmed threats so AI leniency cannot downgrade them; Phase 4 writes atomic policy decisions and audit logs.",
      },
      {
        id: "security-hardening",
        heading: "Auth provenance, SSRF guards & atomic approvals",
        body: "Every sensitive API route enforces server-side scrypt/SHA-256 session authentication, single-tenant RBAC across security_admin, security_analyst, and approver roles, and CSRF origin checks. Manual submissions never self-assert SPF/DKIM/DMARC pass status — gateway verification is granted only when Authentication-Results matches configured receiving MX hosts. Outbound webhooks and IMAP settings block private/reserved/metadata IPs, credentialed URLs, plain HTTP, and unsafe redirects, while concurrent approvals use conditional Postgres updates returning 409 Conflict once resolved.",
      },
      {
        id: "honest-readiness",
        heading: "What works today vs integration wiring left",
        body: "Core security controls, deterministic forensics, RBAC, privacy redaction, static URL/attachment checks, and 16/16 automated unit/API route tests pass cleanly and are deployed to Vercel Preview. Production rollout (phaseguard-eight.vercel.app) and live Slack alerts, IMAP polling, n8n workflow activation, and multi-provider live LLM keys (OpenAI/Anthropic/Gemini or enabled Neon AI Gateway billing beyond deterministic fallback) still require configuring runtime secrets in Vercel.",
      },
    ],
    completedItems: [
      "scrypt auth, SHA-256 HttpOnly sessions, CSRF origin checks & single-tenant RBAC",
      "Damerau-Levenshtein/homoglyph domain matching & ISO 7064 Mod-97 IBAN verification",
      "Strict Zod schemas for Model A/B, privacy redaction, static URL/attachment checks & SSRF guards",
      "Atomic human approval transitions, coherent classification/verdict mapping & 16/16 passing tests",
    ],
    todoItems: [
      "Configure Vercel production admin bootstrap env vars, 32+ char webhook secret & isolated Preview DB",
      "Enable live Slack webhook/bot credentials, IMAP inbox sync & active n8n ingestion workflow",
      "Provide direct OpenAI/Anthropic/Gemini keys or enable Neon AI Gateway billing for live dual-model review",
    ],
    benchmarks: [
      { stage: "Security test suite", latency: "448 ms", throughput: "16 / 16 tests", notes: "Auth, RBAC, SSRF, metrics" },
      { stage: "IBAN validation", latency: "ISO 7064 Mod-97", throughput: "Deterministic", notes: "Cannot be downgraded by AI" },
      { stage: "Outbound alerts", latency: "Masked IBAN/PII", throughput: "Redacted metadata", notes: "Raw content opt-in only" },
    ],
  },
  {
    slug: "nyaya-legal-ai",
    title: "NYAYA — Legal AI Voice Counsel",
    kicker: "TypeScript · Voice Orb · AI",
    category: "ai-backend",
    categoryLabel: "AI & Backend",
    art: "voice-ai",
    image: "/projects/nyaya-legal-ai.png",
    year: "2026",
    dateLabel: "November 29, 2026",
    readingTime: "5 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    shortDescription: "Voice-first legal counsel, risk detection & document parser.",
    guideSummary: "Reactive 3D voice orb + chat mode with PDF/DOCX contract clause analysis.",
    tags: ["TypeScript", "Voice AI", "Next.js"],
    repoUrl: "https://github.com/divyanshuprakas-h/nyaya-legal-ai",
    specs: [
      { label: "UI Mode", value: "Voice Orb + Chat" },
      { label: "Inputs", value: "PDF · DOCX · TXT" },
      { label: "Analysis", value: "Clause Risk Scan" },
      { label: "Stack", value: "TypeScript · Next.js" },
    ],
    architectureFlow: ["Voice / Doc", "Extractor", "Risk Scan", "Spoken + Chat"],
    whatBroke:
      "Switching from voice mode to text chat initially reset uploaded contract context; lifting parsed document state into a shared session store preserved full continuity.",
    codeFile: "clause_risk.ts",
    codeLang: "TypeScript",
    codeSnippet: `export function flagRiskyClauses(text: string) {
  return RISK_PATTERNS.filter((rule) => rule.regex.test(text));
}`,
    sections: [
      {
        id: "voice",
        heading: "Seamless voice-to-chat workflow",
        body: "Most legal AI tools trap users inside dense form UIs. NYAYA opens directly into a reactive canvas Voice Orb that mirrors live microphone amplitude across Listening, Analyzing, and Speaking states, while a single click swaps into a full formatted chat workspace with zero state loss.",
      },
      {
        id: "docs",
        heading: "In-conversation contract analysis",
        body: "Instead of separating document upload from conversation, PDFs, DOCX files, and plain text contracts parse inline during a voice session. A deterministic clause scanner flags asymmetric termination, indemnification, and jurisdiction clauses alongside plain-English explanations.",
      },
      {
        id: "nyaya-outcome",
        heading: "Outcome & architecture takeaway",
        body: "All core flows — voice state machine, seamless chat toggle, client/server contract parsing, and clause risk annotation — are implemented and verified end-to-end in TypeScript and Next.js.",
      },
    ],
    completedItems: [
      "Interactive Voice Orb UI (Listening / Analyzing / Speaking states)",
      "Zero-state-loss toggle between Voice Mode and structured markdown Chat Mode",
      "PDF, DOCX & TXT ingestion pipeline with inline contract risk detection",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "PDF/DOCX extraction", latency: "~180 ms", throughput: "Client + API", notes: "Preserved across modes" },
      { stage: "Mode transition", latency: "0 ms state loss", throughput: "Shared context", notes: "Voice ↔ Chat" },
    ],
  },
  {
    slug: "microtrace",
    title: "MicroTrace — Molecule Tracker",
    kicker: "Python · Biophysics · CV",
    category: "research",
    categoryLabel: "Research",
    art: "microtrace",
    image: "/projects/microtrace.png",
    year: "2026",
    dateLabel: "November 16, 2026",
    readingTime: "5 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    shortDescription: "Sub-pixel fluorescence tracking & anomalous diffusion model.",
    guideSummary: "Biophysical simulation, Crocker-Grier linking & diffusion classification.",
    tags: ["Python", "SciPy", "Physics"],
    repoUrl: "https://github.com/divyanshuprakas-h/microtrace",
    specs: [
      { label: "Linking", value: "Crocker-Grier" },
      { label: "Dynamics", value: "Brownian / Confined" },
      { label: "Precision", value: "Sub-pixel PSF" },
      { label: "Language", value: "Python 3.11+" },
    ],
    architectureFlow: ["PSF Sim", "Sub-pixel Detect", "Track Link", "MSD Classify"],
    whatBroke:
      "Dense molecular crossing caused greedy frame linking to swap IDs; constraining displacement search radius by local MSD priors reduced track switches.",
    codeFile: "msd_fit.py",
    codeLang: "Python",
    codeSnippet: `def classify_diffusion(alpha: float) -> str:
  if alpha < 0.75: return "confined"
  if alpha > 1.25: return "directed"
  return "brownian"`,
    sections: [
      {
        id: "physics",
        heading: "Coupling ground-truth simulation with tracking",
        body: "Live-cell microscopy papers often tune computer-vision trackers without knowing true molecule trajectories. MicroTrace closes that gap by synthesizing noisy point-spread-function stacks with known physical diffusion regimes—unconstrained Brownian motion, cytoskeletal corral confinement, and active motor transport.",
      },
      {
        id: "linking",
        heading: "Sub-pixel localization & Crocker-Grier linking",
        body: "Candidate fluorophores are localized to sub-pixel precision (< 0.25 px RMSE), linked across frames via Crocker-Grier optimal assignment, and fitted against log-log Mean Squared Displacement curves (MSD ~ tau^alpha) to separate diffusive, sub-diffusive, and directed populations.",
      },
      {
        id: "verification-micro",
        heading: "Automated benchmark suite",
        body: "Every experiment script produces reproducible plots (including experiment_01.png Brownian ensembles) alongside automated unit tests asserting centroid error bounds and trajectory recovery under Poisson camera noise.",
      },
    ],
    completedItems: [
      "Synthetic PSF microscopy stack generator for Brownian, confined & directed motion",
      "Sub-pixel detector (< 0.25 px RMSE) & Crocker-Grier trajectory linker",
      "MSD anomalous exponent classifier & passing test/experiment suite",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "Sub-pixel centroiding", latency: "< 0.25 px RMSE", throughput: "Tested suite", notes: "Synthetic ground-truth" },
    ],
  },
  {
    slug: "opensuse-connect-2027",
    title: "openSUSE Bengaluru Connect",
    kicker: "TypeScript · Community Site",
    category: "web-ui",
    categoryLabel: "Web & UI",
    art: "rag",
    image: "/projects/opensuse-connect-2027.jpg",
    year: "2026",
    dateLabel: "November 8, 2026",
    readingTime: "4 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    shortDescription: "Official platform for openSUSE India – Bengaluru Connect 2027.",
    guideSummary: "Minimalism + neo-brutalist conference & 10-hour hackathon platform.",
    tags: ["TypeScript", "Next.js", "openSUSE"],
    repoUrl: "https://github.com/divyanshuprakas-h/opensuse-event-blr",
    specs: [
      { label: "Event", value: "2-Day Summit" },
      { label: "Hackathon", value: "10-Hour Track" },
      { label: "Venue", value: "NST Bengaluru" },
      { label: "Stack", value: "TypeScript · Next.js" },
    ],
    architectureFlow: ["Landing", "Tracks", "Workshops", "Pre-Register"],
    whatBroke:
      "Dense schedule tables broke on narrow mobile screens; restructuring tracks into a 3-phase card flow kept mobile navigation crisp.",
    codeFile: "tracks.ts",
    codeLang: "TypeScript",
    codeSnippet: `export const phases = [
  "01 // Keynotes & Kernel Talks",
  "02 // Hands-on OBS Packaging",
  "03 // 10-Hour Open Source Sprint",
];`,
    sections: [
      {
        id: "event",
        heading: "Designing for an upstream community conference",
        body: "For openSUSE India's Bengaluru Connect summit (300+ hackers, 10-hour sprint, and ₹90,000 prize pool), the site pairs sharp neo-brutalist framing with canonical openSUSE Geeko contrast (#090e0d, #173f35, #73ba25) and terminal-style event telemetry.",
      },
      {
        id: "tracks",
        heading: "Responsive 3-phase event flow",
        body: "Instead of wide multi-column timetables that break on mobile phones, Day 1 Keynotes, hands-on OBS packaging workshops, and Day 2 Hackathon tracks collapse cleanly into a sequential 3-phase card flow with clear CTAs.",
      },
      {
        id: "shipping-suse",
        heading: "Production-ready Next.js bundle",
        body: "Built statically in Next.js and TypeScript with sub-100ms load times, high-res mockups, and complete pre-registration / track sections ready for community rollout.",
      },
    ],
    completedItems: [
      "Hero & Pre-Registration UI matching canonical openSUSE palette",
      "Responsive 3-phase conference & 10-hour hackathon track cards",
      "Static Next.js TypeScript codebase shipped to GitHub",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "Static page load", latency: "< 90 ms", throughput: "SSG Next.js", notes: "Responsive tracks" },
    ],
  },
  {
    slug: "buildx-rust-engine",
    title: "BuildX — Rust App Generator",
    kicker: "Rust · Axum · Tokio",
    category: "ai-backend",
    categoryLabel: "AI & Backend",
    art: "rust-api",
    image: "/projects/buildx-rust-engine.jpg",
    year: "2026",
    dateLabel: "June 17, 2026",
    readingTime: "5 min read",
    status: "In progress",
    featured: false,
    hasGuide: true,
    shortDescription: "Axum + Tokio Rust backend generating & zipping web apps.",
    guideSummary: "Rust 2024 Axum 0.8 API with Utoipa OpenAPI & automated zip bundling.",
    tags: ["Rust", "Axum", "Tokio"],
    repoUrl: "https://github.com/divyanshuprakas-h/BuildX-Backend",
    specs: [
      { label: "Framework", value: "Axum 0.8 + Tokio" },
      { label: "Docs", value: "Utoipa Swagger" },
      { label: "Output", value: "Zip Bundle Stream" },
      { label: "Frontend", value: "BuildX-Frontend" },
    ],
    architectureFlow: ["Prompt / Spec", "Axum API", "Codegen", "Zip Bundle"],
    whatBroke:
      "Blocking file writes during archive assembly stalled Tokio worker threads; moving zip creation onto spawn_blocking restored concurrent request throughput.",
    codeFile: "Cargo.toml",
    codeLang: "TOML",
    codeSnippet: `[dependencies]
axum = "0.8"
tokio = { version = "1", features = ["full"] }
utoipa = { version = "5", features = ["axum_extras"] }`,
    sections: [
      {
        id: "rust",
        heading: "Why Axum 0.8 & Utoipa",
        body: "BuildX separates club workflows and automated full-stack scaffolding into a Rust Edition 2024 backend (BuildX-Backend) paired with a Vite/React dashboard (BuildX-Frontend). Using Axum and Utoipa keeps HTTP handlers strongly typed while auto-generating OpenAPI Swagger schemas directly from Rust structs.",
      },
      {
        id: "archiving",
        heading: "Non-blocking zip assembly on Tokio",
        body: "Scaffolding dozens of template files and compressing them synchronously inside async handlers starved Tokio executor threads under load tests. Offloading archive creation onto tokio::task::spawn_blocking and streaming bytes back fixed request tail latency.",
      },
      {
        id: "next-buildx",
        heading: "What remains: sandboxed build runner & hosting",
        body: "Core backend scaffolding endpoints and the BuildX Overview dashboard work locally. Remaining items before public launch are isolated sandbox containers for user-generated previews and production deployment.",
      },
    ],
    completedItems: [
      "Rust 2024 Axum 0.8 API with Utoipa Swagger documentation",
      "Non-blocking zip scaffold bundler via Tokio spawn_blocking",
      "BuildX React Overview & Matchmaker dashboard UI",
    ],
    todoItems: [
      "Add isolated Docker/container preview sandbox for generated bundles",
      "Deploy BuildX backend + PostgreSQL store to production host",
    ],
    benchmarks: [
      { stage: "Archive bundle build", latency: "~18 ms", throughput: "Tokio async", notes: "Non-blocking zip stream" },
    ],
  },
  {
    slug: "robotic-arm-wifi",
    title: "RoboControl — Wi-Fi Robotic Arm",
    kicker: "FastAPI · ESP32 · Wi-Fi",
    category: "robotics-cv",
    categoryLabel: "Robotics & CV",
    art: "tracking",
    image: "/projects/robotic-arm-wifi.png",
    year: "2026",
    dateLabel: "May 22, 2026",
    readingTime: "4 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    shortDescription: "Real-time web slider UI → FastAPI → ESP32 servo control.",
    guideSummary: "Full-stack modular Wi-Fi control architecture for multi-axis servo arms.",
    tags: ["Python", "FastAPI", "ESP32"],
    repoUrl: "https://github.com/divyanshuprakas-h/Robotic-Arm",
    specs: [
      { label: "Controller", value: "ESP32 Wi-Fi" },
      { label: "API", value: "FastAPI" },
      { label: "Actuators", value: "Multi-DOF Servos" },
      { label: "UI", value: "Live Joint Sliders" },
    ],
    architectureFlow: ["Web Sliders", "FastAPI", "Wi-Fi", "ESP32 Servos"],
    whatBroke:
      "Rapid slider drags flooded the ESP32 socket with stale joint angles; throttling updates and sending only latest target frames kept arm motion smooth.",
    codeFile: "joint_api.py",
    codeLang: "Python",
    codeSnippet: `@app.post("/move")
async def move_joint(joint: int, angle: int):
  await esp32_bridge.send({"j": joint, "a": max(0, min(180, angle))})
  return {"ok": True}`,
    sections: [
      {
        id: "stack",
        heading: "End-to-end wireless actuation",
        body: "To avoid hard-coding inverse kinematics into microcontroller firmware, RoboControl splits responsibility cleanly across three layers: a browser slider interface, a FastAPI coordination bridge with clamped safety limits, and an ESP32 Wi-Fi receiver driving the multi-servo PWM outputs.",
      },
      {
        id: "wiring",
        heading: "Power & ground isolation for 6 servos",
        body: "Multi-servo stall current brown-outs reset the ESP32 whenever powered off USB 5V. Separating servo power onto an external buck rail with a shared common ground (mapped cleanly in the Cirkit circuit schematic) eliminated spurious MCU reboots.",
      },
      {
        id: "smoothing",
        heading: "Throttling slider bursts over LAN",
        body: "Dragging browser range sliders fires dozens of events per second, queuing laggy stale frames on the ESP32 TCP buffer. Coalescing outgoing commands to the latest joint angle delivered crisp ~14 ms local responsiveness.",
      },
    ],
    completedItems: [
      "Cirkit hardware schematic isolating external servo rail from ESP32 logic",
      "FastAPI REST bridge with [0..180] joint angle clamping",
      "Browser joint-slider UI & debounced ESP32 Wi-Fi firmware",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "LAN command roundtrip", latency: "~14 ms", throughput: "Wi-Fi TCP", notes: "Throttled joint frames" },
    ],
  },
  {
    slug: "autonomous-drone-system",
    title: "Autonomous Drone (ISRO IROC)",
    kicker: "Cube Orange · ArduPilot · LiDAR",
    category: "research",
    categoryLabel: "Research",
    art: "drone",
    image: "/projects/autonomous-drone-system.png",
    year: "2026",
    dateLabel: "May 19, 2026",
    readingTime: "6 min read",
    status: "In progress",
    featured: false,
    hasGuide: true,
    shortDescription: "Cube Orange, ArduPilot, pymavlink, LiDAR & Kalman hover.",
    guideSummary: "MAVLink mission automation, laser altitude Kalman filter & RTL failsafe.",
    tags: ["Python", "ArduPilot", "MAVLink"],
    repoUrl: "https://github.com/divyanshuprakas-h",
    specs: [
      { label: "Autopilot", value: "Cube Orange" },
      { label: "Protocol", value: "MAVLink (pymavlink)" },
      { label: "Sensors", value: "LiDAR + Optical Flow" },
      { label: "Failsafe", value: "Heartbeat RTL" },
    ],
    architectureFlow: ["LiDAR + Flow", "Kalman Filter", "pymavlink", "Cube Orange"],
    whatBroke:
      "Noisy laser range-finder spikes triggered abrupt throttle surges; adding height_kf.py Kalman filtering smoothed hover hold.",
    codeFile: "height_kf.py",
    codeLang: "Python",
    codeSnippet: `def update_altitude(pred_z, meas_z, gain=0.28):
  # Fuse baro/IMU prediction with LiDAR measurement
  return pred_z + gain * (meas_z - pred_z)`,
    sections: [
      {
        id: "mavlink",
        heading: "Companion computer mission routines",
        body: "For both the ISRO IROC autonomous hover track and the ADD-Drone grid-inspection stack, control logic splits between a real-time flight controller (500 Hz IMU stabilization and fail-closed ESC mixer) and a companion computer running MAVLink / CBFP telemetry loops, LiDAR Kalman altitude smoothing, and automated heartbeat RTL.",
      },
      {
        id: "bench",
        heading: "Prop-off ESC bench safety & FastAPI GCS",
        body: "Before touching propellers, I wrote a dedicated ADD-Drone ESC Bench Test Mode serial harness on ESP32 (1000–1100 µs capped PWM with a 2-second watchdog disarm) plus a FastAPI Ground Control Station logging RGB/Thermal feeds, catenary sag estimates, and PDF inspection reports.",
      },
      {
        id: "next-drone",
        heading: "What remains: outdoor field flight & live IR",
        body: "Unit tests (test_protocol.py, test_sag.py, test_severity.py), the prop-off bench harness, and the Ground Control Station demo loop all pass locally. Remaining work is strapping the live MLX90640 thermal camera + downward optical flow onto the quad for outdoor feeder test flights.",
      },
    ],
    completedItems: [
      "ESC Bench Test Mode firmware with 2-second failsafe disarm",
      "Onboard Raspberry Pi 5 pipeline (demo RGB/Thermal, sag estimator, severity engine)",
      "FastAPI Ground Control Station backend, SQLite logging & unit test suite",
    ],
    todoItems: [
      "Mount & calibrate physical MLX90640 thermal sensor + optical flow on airframe",
      "Run tethered hover & outdoor feeder inspection flight test",
    ],
    benchmarks: [
      { stage: "MAVLink telemetry loop", latency: "20 ms", throughput: "50 Hz", notes: "pymavlink serial link" },
    ],
  },
  {
    slug: "aqi-detector-node",
    title: "AQI Monitor — ESP32 & KiCad",
    kicker: "ESP32 · MQ135 · KiCad",
    category: "pcb-hardware",
    categoryLabel: "PCBs & Hardware",
    art: "aqi",
    image: "/projects/aqi-detector-node.png",
    year: "2026",
    dateLabel: "April 15, 2026",
    readingTime: "4 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    shortDescription: "ESP32 air-quality node with PMS5003, BME280 & OLED.",
    guideSummary: "Multi-sensor environmental monitor with KiCad layout & Gerber files.",
    tags: ["ESP32", "KiCad", "Sensors"],
    repoUrl: "https://github.com/divyanshuprakas-h",
    specs: [
      { label: "MCU", value: "ESP32" },
      { label: "Sensors", value: "MQ135 · BME280 · PMS" },
      { label: "Display", value: "0.96\" I2C OLED" },
      { label: "Output", value: "Gerbers + Enclosure" },
    ],
    architectureFlow: ["MQ135 + PMS", "ESP32", "AQI Calc", "OLED + Buzzer"],
    whatBroke:
      "MQ135 analog readings drifted heavily during first boot; adding a warm-up baseline calibration and moving averages stabilized AQI alerts.",
    codeFile: "aqi_loop.ino",
    codeLang: "C++",
    codeSnippet: `float readGasBaseline(int pin) {
  long sum = 0;
  for (int i = 0; i < 16; i++) sum += analogRead(pin);
  return sum / 16.0f;
}`,
    sections: [
      {
        id: "sensors",
        heading: "Sensor fusion & KiCad production",
        body: "Built an affordable environmental sensing node around an ESP32-WROOM-32 integrating an MQ135 gas sensor, PMS5003 laser particulate counter (PM2.5/PM10), BME280 ambient temperature/humidity/pressure module, a 0.96\" I2C OLED screen, and a piezoelectric warning buzzer.",
      },
      {
        id: "pcb-aqi",
        heading: "2-layer routing & calibration",
        body: "Routed cleanly on a 2-layer KiCad board (wire.png & schematic.png) keeping the high-current PMS5003 fan feed separated from analog ADC sensing traces. Firmware compensates MQ135 readings with an initial heater warm-up average before sounding threshold alerts.",
      },
      {
        id: "bom-aqi",
        heading: "Full BOM & fabrication package",
        body: "Total component BOM sits around ₹2,445 per unit with exported Gerbers, drill maps, and enclosure dimensions documented in the project folder.",
      },
    ],
    completedItems: [
      "Full KiCad schematic, routed 2-layer PCB & fabrication Gerbers",
      "ESP32 firmware fusing MQ135 warm-up calibration, BME280 & PMS5003",
      "Local OLED readout, piezo threshold buzzer & itemized BOM",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "BOM cost", latency: "~₹2,445", throughput: "Continuous", notes: "Production Gerbers ready" },
    ],
  },
  {
    slug: "civic-check-ai",
    title: "Civic-Check — Fact-Check AI",
    kicker: "RoBERTa · ResNet34 · FastAPI",
    category: "ai-backend",
    categoryLabel: "AI & Backend",
    art: "rag",
    image: "/projects/civic-check-ai.png",
    year: "2026",
    dateLabel: "April 9, 2026",
    readingTime: "5 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    shortDescription: "Multimodal misinformation scorer with live evidence retrieval.",
    guideSummary: "RoBERTa + ResNet34 inference API with SERPAPI/TF-IDF evidence.",
    tags: ["PyTorch", "RoBERTa", "FastAPI"],
    repoUrl: "https://github.com/divyanshuprakas-h/Civic-Check",
    specs: [
      { label: "Text", value: "RoBERTa (LLRD+EMA)" },
      { label: "Vision", value: "ResNet34" },
      { label: "Evidence", value: "SERPAPI + TF-IDF" },
      { label: "API", value: "FastAPI /predict" },
    ],
    architectureFlow: ["Claim / Image", "RoBERTa + ResNet", "Evidence", "Score 0–100"],
    whatBroke:
      "External search rate limits stalled /predict; adding a local TF-IDF semantic evidence fallback guaranteed instant responses.",
    codeFile: "predict_route.py",
    codeLang: "Python",
    codeSnippet: `@app.post("/predict")
async def predict(payload: ClaimRequest):
  score = text_model.infer(payload.text)
  evidence = evidence_engine.top_k(payload.text, k=3)
  return {"confidence": score, "evidence": evidence}`,
    sections: [
      {
        id: "models",
        heading: "Multimodal models & reliability scoring",
        body: "Built for Mumbai Hack, Civic-Check scores viral news claims and manipulated images before they spread. On the NLP side, a fine-tuned RoBERTa model trained with layerwise learning rate decay (LLRD), EMA weights, and focal loss evaluates headline framing alongside a ResNet34 visual forensics branch.",
      },
      {
        id: "evidence",
        heading: "Surviving API rate limits with TF-IDF fallback",
        body: "Live web fact-check retrieval via SERPAPI worked well until burst queries hit quota limits mid-demo. Layering a cached local TF-IDF semantic corpus fallback directly inside /predict guaranteed every claim still returned its top-3 supporting headlines under ~210 ms.",
      },
      {
        id: "frontend-civic",
        heading: "Clean verification interface",
        body: "The React + Tailwind frontend (CivicCheck: Verify News Claims) pairs a fast claim input box with live international headline feeds so reviewers can test suspicious posts in one paste.",
      },
    ],
    completedItems: [
      "RoBERTa (LLRD + EMA) & ResNet34 FastAPI /predict inference backend",
      "SERPAPI live lookup with local TF-IDF semantic evidence fallback",
      "React + Tailwind claim-verification web interface & headline ticker",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "/predict endpoint", latency: "~210 ms", throughput: "Cached FastAPI", notes: "Top-3 supporting links" },
    ],
  },
  {
    slug: "self-balancing-robot",
    title: "Self-Balancing PID Robot",
    kicker: "Arduino · MPU6050 · PID",
    category: "robotics-cv",
    categoryLabel: "Robotics & CV",
    art: "pid",
    image: "/projects/self-balancing-robot.png",
    year: "2026",
    dateLabel: "March 30, 2026",
    readingTime: "4 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    shortDescription: "Arduino Nano + MPU6050 two-wheel inverted pendulum.",
    guideSummary: "Complementary filter & deadzone-compensated PID motor loop.",
    tags: ["C++", "Arduino", "PID"],
    repoUrl: "https://github.com/divyanshuprakas-h/Self-Balancing-bot",
    specs: [
      { label: "MCU", value: "Arduino Nano" },
      { label: "IMU", value: "MPU6050 6-DOF" },
      { label: "Driver", value: "L298N H-Bridge" },
      { label: "Loop", value: "200 Hz PID" },
    ],
    architectureFlow: ["MPU6050", "Comp Filter", "PID Loop", "L298N Motors"],
    whatBroke:
      "DC gearmotors stalled below PWM 45 causing upright wobble; adding a calibrated deadzone offset eliminated limit-cycle oscillation.",
    codeFile: "balance_pid.cpp",
    codeLang: "C++",
    codeSnippet: `float computeMotorPwm(float angleErr, float dt) {
  integral += angleErr * dt;
  float deriv = (angleErr - prevErr) / dt;
  prevErr = angleErr;
  return kp * angleErr + ki * integral + kd * deriv;
}`,
    sections: [
      {
        id: "filter",
        heading: "Sensor fusion & 200 Hz timing",
        body: "An accelerometer alone reacts cleanly at rest but picks up motor vibration, whereas integrating raw gyroscope rates drifts within seconds. Fusing 98% integrated MPU6050 gyro angle with 2% accelerometer tilt over 400 kHz I2C keeps pitch estimation responsive at a fixed 5 ms control tick.",
      },
      {
        id: "deadzone",
        heading: "Fixing gearmotor deadzone wobble",
        body: "Small yellow DC gearmotors driven through an L298N H-bridge barely turn below PWM ~45, forcing a pure PID controller to hunt back and forth around vertical (limit-cycle oscillation). Mapping non-zero PID sign commands past the static friction threshold locked upright balance.",
      },
      {
        id: "cad-bot",
        heading: "Two-tier Fusion 360 chassis",
        body: "Modeled the full stacked frame in Fusion 360 to balance battery mass high enough for a slower natural pendulum period—giving the 200 Hz Nano loop plenty of recovery margin.",
      },
    ],
    completedItems: [
      "Two-tier stacked Fusion 360 3D CAD assembly & BOM",
      "400 kHz I2C MPU6050 complementary filter & 200 Hz PID loop",
      "L298N static-friction deadzone compensation eliminating upright wobble",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "Control loop", latency: "5 ms", throughput: "200 Hz", notes: "400 kHz I2C MPU6050" },
    ],
  },
  {
    slug: "100-js-projects",
    title: "100 JavaScript Projects",
    kicker: "Vanilla JS · DOM · Canvas",
    category: "web-ui",
    categoryLabel: "Web & UI",
    art: "js100",
    image: "/projects/100-js-projects.png",
    year: "2026",
    dateLabel: "February 27, 2026",
    readingTime: "3 min read",
    status: "Live",
    featured: false,
    hasGuide: true,
    shortDescription: "100 standalone browser utilities, canvas & DOM apps.",
    guideSummary: "100 self-contained vanilla JS builds from js-1 through Project-Rock.",
    tags: ["JavaScript", "HTML", "CSS"],
    repoUrl: "https://github.com/divyanshuprakas-h/js-2",
    liveUrl: "https://100js-project.vercel.app/",
    specs: [
      { label: "Volume", value: "100 Mini-Apps" },
      { label: "Stack", value: "Vanilla JS + DOM" },
      { label: "Focus", value: "APIs & Canvas" },
      { label: "Hosting", value: "Vercel" },
    ],
    architectureFlow: ["Index", "Module", "DOM / Canvas", "Live Demo"],
    whatBroke:
      "Maintaining 100 folders cleanly meant standardizing shared reset styles and zero-dependency ES module patterns early.",
    codeFile: "gallery_filter.js",
    codeLang: "JavaScript",
    codeSnippet: `const visible = projects.filter((item) =>
  item.title.toLowerCase().includes(query.trim().toLowerCase())
);`,
    sections: [
      {
        id: "volume",
        heading: "Mastering browser fundamentals",
        body: "Before leaning on React or Next.js abstractions, I built 100 focused vanilla JavaScript builds spanning event delegation, requestAnimationFrame physics loops, Web Audio synthesis, Canvas drawing apps, and zero-dependency state updates.",
      },
      {
        id: "gallery",
        heading: "Searchable Next.js showcase hub",
        body: "To keep all community and student builds easy to explore, I wrapped the catalogue inside a fast Vercel-deployed showcase (100js-project.vercel.app) with instant search, sort filtering, and live project cards.",
      },
      {
        id: "live-status",
        heading: "Shipped & live",
        body: "All core vanilla JS tracks (js-1, js-2, Project-Rock) and the deployed gallery index are complete and live online.",
      },
    ],
    completedItems: [
      "100 standalone DOM, Canvas & Web API micro-apps across GitHub repos",
      "Searchable community project gallery deployed live on Vercel",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "Gallery load", latency: "< 80 ms", throughput: "Static CDN", notes: "Zero framework bloat" },
    ],
  },
  {
    slug: "assignment-solver",
    title: "Assignment Solver — FastAPI Automation",
    kicker: "FastAPI · Gemini/Groq · curl_cffi",
    category: "fun-project",
    categoryLabel: "Fun Projects",
    art: "rust-api",
    image: "/projects/assignment-solver.png",
    year: "2026",
    dateLabel: "December 2, 2026",
    readingTime: "5 min read",
    status: "Completed",
    featured: false,
    hasGuide: true,
    isPrivateRepo: true,
    shortDescription: "Async FastAPI solver with TLS emulation, AI failover & Termux runtime.",
    guideSummary: "What was built inside the solver service and why the repository stays private.",
    tags: ["FastAPI", "Python", "Gemini", "Groq", "curl_cffi", "Termux"],
    repoUrl: "https://github.com/divyanshuprakas-h/assignment-solver",
    specs: [
      { label: "Backend", value: "FastAPI · Python 3" },
      { label: "HTTP Client", value: "curl_cffi + httpx" },
      { label: "LLM Failover", value: "Gemini Keys + Groq" },
      { label: "Mobile Host", value: "Termux (S25 Ultra)" },
    ],
    architectureFlow: [
      "Assignment URL / API",
      "curl_cffi Session",
      "Gemini -> Groq Failover",
      "Comment Stripper",
      "AutoSave Draft",
    ],
    whatBroke:
      "LLMs occasionally returned markdown-fenced JSON or raw payload text instead of plain code, and standard HTTP clients tripped portal TLS checks. Adding an AST/JSON extractor with Groq self-healing plus Chrome124 curl_cffi impersonation fixed both.",
    codeFile: "solver_pipeline.py",
    codeLang: "python",
    codeSnippet: `async def insert_solution_to_playground(course, assign, q):
    ai_res = await solve_question_with_ai(
        course, assign, q["hash"]
    )
    code = strip_code_comments(ai_res["solution_code"])
    clean = sanitize_extracted_code(code)

    if clean.startswith("{") and '"solution_code"' in clean:
        clean = sanitize_extracted_code(
            generate_solution_with_groq(q)
        )

    payload = {
        "source_code": clean,
        "autoSave": True,
        "isAttempt": False,
    }
    pg = ai_res["playground_hash"]
    return await SubmitClient().patch(
        f"/playground/coding/h/{pg}/", payload
    )`,
    sections: [
      {
        id: "what-we-built",
        heading: "What we built in Assignment Solver",
        body: "Built as an asynchronous FastAPI service in Python (main_.py) to automate coding portal API workflows end-to-end across desktop and Termux on Android. It wraps Chrome124 TLS fingerprinting with curl_cffi and automatic httpx failover, orchestrates multi-key Gemini model waterfalls with per-key cooldown tracking, falls back to Groq when responses degrade, parses starter files from both standalone coding playgrounds and multi-file GitLab project repositories (Python, JavaScript, Node/Express, React, SQL, and MongoDB), strips comments cleanly by language, and polls timed exam windows cleanly in background tasks.",
      },
      {
        id: "safety-and-self-healing",
        heading: "Self-healing extraction & draft-only staging",
        body: "Model outputs frequently leak markdown fences or nested JSON payloads, so every response passes through sanitize_extracted_code and strip_code_comments before anything leaves the worker. If the sanitizer catches malformed JSON, the pipeline immediately invokes Groq to regenerate a clean solution and refreshes stale playground hashes automatically. Generated answers only patch autoSave drafts with isAttempt and run_hidden_test set to false so final execution remains manual.",
      },
      {
        id: "private-source",
        heading: "Why the source repository is private",
        body: "The full implementation is pushed to a private GitHub repository under divyanshuprakas-h/assignment-solver, so public source access is not provided here. Keeping it private protects academic integrity and prevents straightforward abuse against live course portals, while leaving the architectural lessons open to discuss: TLS session hardening, LLM circuit breakers, async task state machines, and portable Termux deployment.",
      },
    ],
    completedItems: [
      "FastAPI backend with classic assignment, URL auto-router & timed mash-up pollers",
      "Multi-key Gemini circuit-breaker pipeline with Groq failover and JSON/AST healing",
      "Full coding + GitLab project playground support across Python, JS, React, SQL & MongoDB",
      "Android Termux setup scripts (setup_phone.sh, run.sh) and private GitHub repo archive",
    ],
    todoItems: [],
    benchmarks: [
      { stage: "TLS session handshake", latency: "~110 ms", throughput: "curl_cffi chrome124", notes: "Auto httpx failover" },
      { stage: "Classic / Mashup poll", latency: "5 s interval", throughput: "Async watcher", notes: "Skips MCQ sections cleanly" },
      { stage: "Draft stage safety", latency: "isAttempt: False", throughput: "AutoSave only", notes: "No blind auto-submit" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
