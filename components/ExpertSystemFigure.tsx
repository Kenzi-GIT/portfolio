export function ExpertSystemFigure() {
  return (
    <svg viewBox="0 0 800 500" aria-hidden="true">
      <rect width="800" height="500" fill="#F4EEE4" />
      <text
        x="32"
        y="44"
        fontFamily="JetBrains Mono, monospace"
        fontSize="12"
        fill="#6B6358"
        letterSpacing="1.5"
      >
        SCHEMATIC / 03
      </text>
      <g fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#1E1E1E">
        <rect x="40" y="220" width="130" height="64" fill="#FFFDF9" stroke="#1E1E1E" />
        <text x="58" y="248">Symptoms</text>
        <text x="58" y="266">checklist</text>
        <rect x="210" y="220" width="130" height="64" fill="#FFFDF9" stroke="#1E1E1E" />
        <text x="228" y="248">RBR rules</text>
        <text x="228" y="266">forward chain</text>
        <path d="M440 200L490 252L440 304L390 252Z" fill="#FFFDF9" stroke="#1E1E1E" />
        <text x="418" y="257">match?</text>
        <rect x="600" y="160" width="160" height="64" fill="#FFFDF9" stroke="#1E1E1E" />
        <text x="618" y="188">Diagnosis</text>
        <text x="618" y="206">returned</text>
        <rect x="390" y="360" width="160" height="64" fill="#FFFDF9" stroke="#1E1E1E" />
        <text x="408" y="388">CBR retrieve</text>
        <text x="408" y="406">weighted score</text>
        <rect x="600" y="360" width="160" height="64" fill="#FFFDF9" stroke="#1E1E1E" />
        <text x="618" y="388">Expert review</text>
        <text x="618" y="406">revise + retain</text>
      </g>
      <g stroke="#24483E" strokeWidth="2" fill="none">
        <path d="M170 252H202" markerEnd="url(#expert-arrow)" />
        <path d="M340 252H382" markerEnd="url(#expert-arrow)" />
        <path d="M490 252H592" markerEnd="url(#expert-arrow)" />
        <path d="M440 304V352" markerEnd="url(#expert-arrow)" />
        <path d="M550 392H592" markerEnd="url(#expert-arrow)" />
      </g>
      <defs>
        <marker
          id="expert-arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8Z" fill="#24483E" />
        </marker>
      </defs>
      <text
        x="502"
        y="238"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="#A64B2A"
      >
        YES
      </text>
      <text
        x="452"
        y="336"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10"
        fill="#A64B2A"
      >
        NO
      </text>
      <text
        x="40"
        y="450"
        fontFamily="JetBrains Mono, monospace"
        fontSize="11"
        fill="#6B6358"
      >
        RBR + CBR / KNOWLEDGE BASE + EXPERT VALIDATION
      </text>
    </svg>
  );
}
