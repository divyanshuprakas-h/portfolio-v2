export default function ProjectArtRustApi() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="240" fill="#FAFAFA" />
      <rect x="24" y="28" width="352" height="184" rx="12" fill="#FFFFFF" stroke="#E2E2E2" />

      {/* Rust Axum Pipeline Nodes */}
      <rect x="44" y="54" width="88" height="44" rx="8" fill="#0D0D0D" />
      <text x="88" y="80" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="700" textAnchor="middle">
        Axum 0.8
      </text>

      <line x1="132" y1="76" x2="158" y2="76" stroke="#0D0D0D" strokeWidth="1.8" />

      <rect x="158" y="54" width="88" height="44" rx="8" fill="#F4F4F4" stroke="#0D0D0D" strokeWidth="1.5" />
      <text x="202" y="80" fill="#0D0D0D" fontSize="11" fontFamily="monospace" fontWeight="700" textAnchor="middle">
        Tokio
      </text>

      <line x1="246" y1="76" x2="272" y2="76" stroke="#0D0D0D" strokeWidth="1.8" />

      <rect x="272" y="54" width="84" height="44" rx="8" fill="#F4F4F4" stroke="#0D0D0D" strokeWidth="1.5" />
      <text x="314" y="80" fill="#0D0D0D" fontSize="11" fontFamily="monospace" fontWeight="700" textAnchor="middle">
        OpenAPI
      </text>

      {/* Output Codegen Archive Blocks */}
      <rect x="44" y="122" width="312" height="68" rx="8" fill="#F6F6F6" stroke="#DCDCDC" />
      <text x="60" y="146" fill="#0D0D0D" fontSize="10" fontFamily="monospace" fontWeight="600">
        POST /generate → app.zip (Tokio async)
      </text>
      <rect x="60" y="160" width="220" height="8" rx="4" fill="#0D0D0D" />
      <rect x="290" y="160" width="50" height="8" rx="4" fill="#CCCCCC" />
    </svg>
  );
}
