export type StackSectionId = "systems-cloud" | "pcb-robotics" | "ai-backend";

export type StackIconKey =
  | "python"
  | "vision"
  | "agents"
  | "math"
  | "fastapi"
  | "postgres"
  | "graph"
  | "ship"
  | "edge"
  | "control";

export interface StackTool {
  name: string;
  role: string;
  note: string;
  icon: StackIconKey;
}

export interface StackGroup {
  id: StackSectionId;
  title: string;
  subtitle: string;
  tools: StackTool[];
}

export const stackFilters: { id: "all" | StackSectionId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "systems-cloud", label: "Systems & Cloud" },
  { id: "pcb-robotics", label: "PCBs & Robotics" },
  { id: "ai-backend", label: "AI & Backend" },
];

export const stackGroups: StackGroup[] = [
  {
    id: "systems-cloud",
    title: "Systems, Kernel & Cloud-Native",
    subtitle: "Core",
    tools: [
      {
        name: "C, Go & eBPF CO-RE",
        role: "Kernel",
        note: "x86_64 ZenithOS & PCIe/L3 profilers",
        icon: "ship",
      },
      {
        name: "Kubernetes (CNCF)",
        role: "Upstream",
        note: "SIG Node DRA, API Server & Scheduler",
        icon: "graph",
      },
      {
        name: "Linux, QEMU & LLVM",
        role: "Runtime",
        note: "Limine kernels, GDB & OBS packaging",
        icon: "math",
      },
      {
        name: "Rust (Axum & Tokio)",
        role: "Services",
        note: "Async APIs & OpenAPI codegen",
        icon: "fastapi",
      },
    ],
  },
  {
    id: "pcb-robotics",
    title: "PCBs, Firmware & Robotics",
    subtitle: "Hardware",
    tools: [
      {
        name: "KiCad 10 (4-Layer)",
        role: "PCB",
        note: "35A BLDC ESC & H743 FC layouts",
        icon: "edge",
      },
      {
        name: "STM32H7 & STM32G0",
        role: "MCU",
        note: "Gate drivers, DMA & SPI Blackbox",
        icon: "control",
      },
      {
        name: "Cube Orange & MAVLink",
        role: "Flight",
        note: "ArduPilot, LiDAR & optical flow",
        icon: "vision",
      },
      {
        name: "ESP32 & Arduino C++",
        role: "Edge",
        note: "Wi-Fi robotic arm, PID & AQI nodes",
        icon: "python",
      },
    ],
  },
  {
    id: "ai-backend",
    title: "AI, Backend & Web",
    subtitle: "Applications",
    tools: [
      {
        name: "Python, PyTorch & SciPy",
        role: "ML",
        note: "RoBERTa, ResNet34 & biophysics tracking",
        icon: "agents",
      },
      {
        name: "FastAPI, Next.js & PostgreSQL",
        role: "Web",
        note: "TypeScript UIs & REST backends",
        icon: "postgres",
      },
    ],
  },
];

export const alsoFamiliarWith: string[] = [
  "C#",
  "JavaScript",
  "TypeScript",
  "SQL",
  "Bash",
  "Docker",
  "Flask",
  "Django",
  "GitHub Actions",
  "OpenCV",
  "MPU6050",
  "SPI / I2C / UART",
];
