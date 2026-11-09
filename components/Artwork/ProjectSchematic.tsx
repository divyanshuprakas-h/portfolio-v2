import Image from "next/image";
import type { ProjectArtKind } from "@/data/projects";
import ProjectArtDrone from "./ProjectArtDrone";
import ProjectArtSlam from "./ProjectArtSlam";
import ProjectArtTracking from "./ProjectArtTracking";
import ProjectArtPid from "./ProjectArtPid";
import ProjectArtRag from "./ProjectArtRag";
import ProjectArtJs100 from "./ProjectArtJs100";
import ProjectArtPcbEsc from "./ProjectArtPcbEsc";
import ProjectArtFlightController from "./ProjectArtFlightController";
import ProjectArtKernel from "./ProjectArtKernel";
import ProjectArtEbpf from "./ProjectArtEbpf";
import ProjectArtMicrotrace from "./ProjectArtMicrotrace";
import ProjectArtAqi from "./ProjectArtAqi";
import ProjectArtVoiceAi from "./ProjectArtVoiceAi";
import ProjectArtRustApi from "./ProjectArtRustApi";

interface ProjectSchematicProps {
  kind: ProjectArtKind;
  image?: string;
  alt?: string;
  fit?: "cover" | "contain";
  className?: string;
}

export default function ProjectSchematic({
  kind,
  image,
  alt = "",
  fit = "cover",
  className = "",
}: ProjectSchematicProps) {
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-[#F7F7F7] ${className}`}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className={
            fit === "contain"
              ? "object-contain p-2"
              : "object-cover object-center"
          }
        />
      </div>
    );
  }

  return (
    <div className={className}>
      {kind === "pcb-esc" && <ProjectArtPcbEsc />}
      {kind === "pcb-fc" && <ProjectArtFlightController />}
      {kind === "kernel" && <ProjectArtKernel />}
      {kind === "ebpf" && <ProjectArtEbpf />}
      {kind === "microtrace" && <ProjectArtMicrotrace />}
      {kind === "aqi" && <ProjectArtAqi />}
      {kind === "voice-ai" && <ProjectArtVoiceAi />}
      {kind === "rust-api" && <ProjectArtRustApi />}
      {kind === "drone" && <ProjectArtDrone />}
      {kind === "slam" && <ProjectArtSlam />}
      {kind === "tracking" && <ProjectArtTracking />}
      {kind === "pid" && <ProjectArtPid />}
      {kind === "rag" && <ProjectArtRag />}
      {kind === "js100" && <ProjectArtJs100 />}
    </div>
  );
}
