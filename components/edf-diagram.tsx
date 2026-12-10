export function EdfDiagram() {
  return (
    <svg className="edf-diagram" viewBox="0 0 640 380" role="img" aria-label="Conceptual instrumentation diagram. The fan feeds thrust, speed and electrical measurement channels into Arduino acquisition and MATLAB analysis.">
      <defs>
        <pattern id="edf-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#343a36" strokeWidth=".65" /></pattern>
      </defs>
      <rect width="640" height="380" fill="#1b211e" />
      <rect width="640" height="380" fill="url(#edf-grid)" />
      <g fill="none" stroke="#69756a" strokeWidth="1">
        <circle cx="186" cy="171" r="91" strokeDasharray="3 6" />
        <circle cx="186" cy="171" r="74" strokeWidth="2" />
        <circle cx="186" cy="171" r="64" />
        <path d="M80 171H291M186 63v216" strokeDasharray="5 6" />
        <path d="M257 144h53v-34h34m-83 61h83m-87 26h53v36h34M471 110h65v123h-65m0-62h65v107H402v32" />
        <path d="M77 310h239m85 0h160" />
      </g>
      <g fill="#adbfaa" stroke="#adbfaa" strokeWidth="1">
        {Array.from({ length: 7 }, (_, index) => (
          <path key={index} transform={`rotate(${index * 360 / 7} 186 171)`} d="M186 159Q194 124 225 120Q219 139 201 164Z" opacity=".48" />
        ))}
        <circle cx="186" cy="171" r="13" fill="#1b211e" />
        <circle cx="186" cy="171" r="4" fill="#e6b777" stroke="none" />
      </g>
      <g fill="#e6b777"><circle cx="344" cy="110" r="3" /><circle cx="344" cy="171" r="3" /><circle cx="344" cy="233" r="3" /></g>
      <g fill="#e4e9df" fontFamily="monospace" fontSize="15" letterSpacing="1">
        <text x="358" y="115">THRUST</text><text x="358" y="176">RPM</text><text x="358" y="238">VOLTAGE / I</text>
        <text x="81" y="337">90 MM FAN</text><text x="402" y="337">ARDUINO → MATLAB</text>
      </g>
    </svg>
  )
}
