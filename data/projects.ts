export type ProjectCategory =
  | "pcb-hardware"
  | "systems-kernel"
  | "robotics-cv"
  | "ai-backend"
  | "web-ui";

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
  { id: "pcb-hardware", label: "PCBs & Hardware" },
  { id: "systems-kernel", label: "Systems & eBPF" },
  { id: "robotics-cv", label: "Robotics & CV" },
  { id: "ai-backend", label: "AI & Backend" },
  { id: "web-ui", label: "Web & UI" },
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
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
