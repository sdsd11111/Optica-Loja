import os

os.makedirs('public/images/diagnostico', exist_ok=True)

# 1. PENTACAM: 3D Scheimpflug corneal topography map + device silhouette
pentacam_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bgP" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b192c"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
    <radialGradient id="corneaG" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="25%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#10b981"/>
      <stop offset="75%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </radialGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <!-- Background -->
  <rect width="600" height="400" fill="url(#bgP)" rx="16"/>
  
  <!-- Grid lines -->
  <g stroke="#334155" stroke-width="0.75" opacity="0.4">
    <line x1="50" y1="50" x2="550" y2="50"/>
    <line x1="50" y1="120" x2="550" y2="120"/>
    <line x1="50" y1="190" x2="550" y2="190"/>
    <line x1="50" y1="260" x2="550" y2="260"/>
    <line x1="50" y1="330" x2="550" y2="330"/>
    <line x1="120" y1="30" x2="120" y2="370"/>
    <line x1="220" y1="30" x2="220" y2="370"/>
    <line x1="320" y1="30" x2="320" y2="370"/>
    <line x1="420" y1="30" x2="420" y2="370"/>
    <line x1="520" y1="30" x2="520" y2="370"/>
  </g>

  <!-- Corneal 3D Elevation Map (Topography) -->
  <g transform="translate(180, 185)">
    <circle cx="0" cy="0" r="120" fill="none" stroke="#60a5fa" stroke-width="1.5" opacity="0.3"/>
    <circle cx="0" cy="0" r="95" fill="none" stroke="#60a5fa" stroke-width="1.5" opacity="0.5"/>
    <circle cx="0" cy="0" r="70" fill="none" stroke="#60a5fa" stroke-width="1.5" opacity="0.7"/>
    <circle cx="0" cy="0" r="45" fill="none" stroke="#60a5fa" stroke-width="1.5" opacity="0.9"/>
    
    <!-- Heatmap shape -->
    <ellipse cx="5" cy="-8" rx="85" ry="78" fill="url(#corneaG)" opacity="0.85" filter="url(#glow)"/>
    
    <!-- Crosshairs -->
    <line x1="-125" y1="0" x2="125" y2="0" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.7"/>
    <line x1="0" y1="-125" x2="0" y2="125" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.7"/>
    
    <!-- Astigmatism Axis -->
    <line x1="-90" y1="50" x2="90" y2="-50" stroke="#fef08a" stroke-width="2.5"/>
    <text x="100" y="-45" fill="#fef08a" font-size="11" font-family="sans-serif" font-weight="bold">K1: 43.25 D</text>
    <text x="-165" y="65" fill="#67e8f9" font-size="11" font-family="sans-serif" font-weight="bold">K2: 44.50 D</text>
  </g>

  <!-- Scale bar -->
  <g transform="translate(365, 80)">
    <rect x="0" y="0" width="16" height="210" rx="4" fill="#0f172a" stroke="#334155" stroke-width="1"/>
    <rect x="2" y="2" width="12" height="40" fill="#ef4444"/>
    <rect x="2" y="42" width="12" height="40" fill="#f59e0b"/>
    <rect x="2" y="82" width="12" height="40" fill="#10b981"/>
    <rect x="2" y="122" width="12" height="40" fill="#06b6d4"/>
    <rect x="2" y="162" width="12" height="46" fill="#3b82f6"/>
    <text x="25" y="15" fill="#fca5a5" font-size="10" font-family="monospace">52.0D (Ectasia)</text>
    <text x="25" y="95" fill="#86efac" font-size="10" font-family="monospace">44.0D (Normal)</text>
    <text x="25" y="195" fill="#93c5fd" font-size="10" font-family="monospace">38.0D (Plano)</text>
  </g>

  <!-- Device badge -->
  <rect x="30" y="25" width="235" height="34" rx="8" fill="rgba(15, 23, 42, 0.85)" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="48" cy="42" r="5" fill="#38bdf8"/>
  <text x="62" y="46" fill="#f8fafc" font-size="12" font-family="system-ui, sans-serif" font-weight="bold" letter-spacing="0.5">OCULUS PENTACAM® HR</text>
  <text x="32" y="365" fill="#94a3b8" font-size="11" font-family="system-ui, sans-serif">Escaneo Scheimpflug 3D · 138,000 puntos corneales</text>
</svg>'''

# 2. OCT: Optical Coherence Tomography (retinal cross-section layers)
oct_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bgO" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050814"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#bgO)" rx="16"/>
  
  <!-- Title Badge -->
  <rect x="30" y="25" width="220" height="34" rx="8" fill="rgba(30, 27, 75, 0.85)" stroke="#6366f1" stroke-width="1.5"/>
  <circle cx="48" cy="42" r="5" fill="#818cf8"/>
  <text x="62" y="46" fill="#ffffff" font-size="12" font-family="system-ui, sans-serif" font-weight="bold" letter-spacing="0.5">HD-OCT SPECTRALIS</text>

  <!-- Retinal Layer Cross-Section (Tomography curve with foveal pit) -->
  <g transform="translate(40, 140)">
    <!-- Vitreous humor (dark) -->
    
    <!-- ILM / RNFL (Nerve Fiber Layer - Top hyper-reflective layer in gold/white) -->
    <path d="M 0 110 Q 150 115 230 145 Q 260 160 290 145 Q 370 115 520 110" fill="none" stroke="#facc15" stroke-width="4"/>
    
    <!-- GCL / IPL (Ganglion & Plexiform layers - blue/cyan) -->
    <path d="M 0 120 Q 150 125 235 150 Q 260 163 285 150 Q 370 125 520 120" fill="none" stroke="#38bdf8" stroke-width="5" opacity="0.8"/>
    
    <!-- INL / OPL (Nuclear layers - violet) -->
    <path d="M 0 135 Q 150 138 240 156 Q 260 166 280 156 Q 370 138 520 135" fill="none" stroke="#a855f7" stroke-width="7" opacity="0.7"/>
    
    <!-- Photoreceptors / IS-OS Junction (high reflective green line) -->
    <path d="M 0 155 Q 260 160 520 155" fill="none" stroke="#4ade80" stroke-width="3"/>
    
    <!-- RPE (Retinal Pigment Epithelium - brilliant red/orange band) -->
    <path d="M 0 165 Q 260 168 520 165" fill="none" stroke="#ef4444" stroke-width="6"/>
    
    <!-- Choroid (deep red/brown granular layer) -->
    <path d="M 0 185 Q 260 190 520 185" fill="none" stroke="#b91c1c" stroke-width="16" opacity="0.6"/>

    <!-- Fovea centralis marker -->
    <line x1="260" y1="70" x2="260" y2="155" stroke="#f43f5e" stroke-width="1.5" stroke-dasharray="3,3"/>
    <polygon points="260,158 255,148 265,148" fill="#f43f5e"/>
    <text x="220" y="60" fill="#fda4af" font-size="11" font-family="sans-serif" font-weight="bold">Fóvea Central</text>

    <!-- Layer labels -->
    <text x="430" y="95" fill="#fde047" font-size="10" font-family="monospace">RNFL (Fibras)</text>
    <text x="430" y="148" fill="#86efac" font-size="10" font-family="monospace">IS/OS Elipsoide</text>
    <text x="430" y="172" fill="#f87171" font-size="10" font-family="monospace">EPR (Epitelio)</text>
  </g>

  <!-- Analysis Box -->
  <g transform="translate(40, 40)">
    <rect x="360" y="0" width="160" height="60" rx="8" fill="#0f172a" stroke="#4338ca" stroke-width="1"/>
    <text x="375" y="24" fill="#a5b4fc" font-size="10" font-family="sans-serif">Espesor Foveal:</text>
    <text x="375" y="44" fill="#ffffff" font-size="14" font-family="monospace" font-weight="bold">248 µm</text>
    <text x="450" y="44" fill="#4ade80" font-size="11" font-family="sans-serif">· Normal</text>
  </g>

  <text x="40" y="365" fill="#94a3b8" font-size="11" font-family="system-ui, sans-serif">Resolución axial de 3.9 µm · Detección de glaucoma y edema macular</text>
</svg>'''

# 3. CAMPIMETRIA: Humphrey Field Analyzer computerized visual field map
campimetria_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bgC" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#022c22"/>
      <stop offset="100%" stop-color="#064e3b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#bgC)" rx="16"/>

  <rect x="30" y="25" width="240" height="34" rx="8" fill="rgba(6, 78, 59, 0.85)" stroke="#10b981" stroke-width="1.5"/>
  <circle cx="48" cy="42" r="5" fill="#34d399"/>
  <text x="62" y="46" fill="#ffffff" font-size="12" font-family="system-ui, sans-serif" font-weight="bold" letter-spacing="0.5">HUMPHREY HFA3 · 24-2</text>

  <!-- Visual Field Circular Grid (Perimetry 30 degrees) -->
  <g transform="translate(190, 195)">
    <circle cx="0" cy="0" r="115" fill="#0f172a" stroke="#10b981" stroke-width="1.5" opacity="0.6"/>
    <circle cx="0" cy="0" r="85" fill="none" stroke="#10b981" stroke-width="1" stroke-dasharray="3,3" opacity="0.4"/>
    <circle cx="0" cy="0" r="50" fill="none" stroke="#10b981" stroke-width="1" stroke-dasharray="3,3" opacity="0.4"/>
    <line x1="-125" y1="0" x2="125" y2="0" stroke="#10b981" stroke-width="1" opacity="0.5"/>
    <line x1="0" y1="-125" x2="0" y2="125" stroke="#10b981" stroke-width="1" opacity="0.5"/>
    
    <!-- Sensitivity Decibel Points (Matrix of test targets) -->
    <!-- Center (High sensitivity, 30-33 dB, light circles) -->
    <circle cx="0" cy="0" r="8" fill="#d1fae5"/>
    <text x="-7" y="3" font-size="8" fill="#064e3b" font-weight="bold" font-family="monospace">33</text>

    <circle cx="25" cy="20" r="7" fill="#a7f3d0"/><text x="19" y="23" font-size="8" fill="#064e3b" font-family="monospace">31</text>
    <circle cx="-25" cy="20" r="7" fill="#a7f3d0"/><text x="-31" y="23" font-size="8" fill="#064e3b" font-family="monospace">30</text>
    <circle cx="25" cy="-20" r="7" fill="#a7f3d0"/><text x="19" y="-17" font-size="8" fill="#064e3b" font-family="monospace">32</text>
    <circle cx="-25" cy="-20" r="7" fill="#a7f3d0"/><text x="-31" y="-17" font-size="8" fill="#064e3b" font-family="monospace">31</text>

    <!-- Mid Periphery (25-28 dB) -->
    <circle cx="55" cy="40" r="7" fill="#6ee7b7"/><text x="49" y="43" font-size="8" fill="#064e3b" font-family="monospace">27</text>
    <circle cx="-55" cy="40" r="7" fill="#6ee7b7"/><text x="-61" y="43" font-size="8" fill="#064e3b" font-family="monospace">28</text>
    <circle cx="55" cy="-40" r="7" fill="#6ee7b7"/><text x="49" y="-37" font-size="8" fill="#064e3b" font-family="monospace">26</text>
    <circle cx="-55" cy="-40" r="7" fill="#6ee7b7"/><text x="-61" y="-37" font-size="8" fill="#064e3b" font-family="monospace">27</text>

    <!-- Normal Blind Spot (Mariotte spot, temporal side 15 deg: 0 dB black) -->
    <circle cx="55" cy="-5" r="10" fill="#000000" stroke="#f43f5e" stroke-width="1.5"/>
    <text x="50" y="-2" font-size="7" fill="#f43f5e" font-family="monospace" font-weight="bold">&lt;0</text>
    <text x="70" y="-2" fill="#fda4af" font-size="9" font-family="sans-serif">Punto ciego</text>
  </g>

  <!-- Side Report Stats Card -->
  <g transform="translate(360, 95)">
    <rect x="0" y="0" width="180" height="190" rx="10" fill="#064e3b" stroke="#059669" stroke-width="1"/>
    <text x="15" y="25" fill="#6ee7b7" font-size="11" font-family="sans-serif" font-weight="bold">ÍNDICES GLOBALES</text>
    <line x1="15" y1="35" x2="165" y2="35" stroke="#047857"/>
    
    <text x="15" y="60" fill="#d1fae5" font-size="10" font-family="sans-serif">Desviación Media (MD):</text>
    <text x="15" y="80" fill="#ffffff" font-size="13" font-family="monospace" font-weight="bold">-0.82 dB (Normal)</text>

    <text x="15" y="110" fill="#d1fae5" font-size="10" font-family="sans-serif">Patrón Estándar (PSD):</text>
    <text x="15" y="130" fill="#ffffff" font-size="13" font-family="monospace" font-weight="bold">1.45 dB (P &gt; 5%)</text>

    <text x="15" y="160" fill="#d1fae5" font-size="10" font-family="sans-serif">Pérdidas de Fijación:</text>
    <text x="15" y="178" fill="#34d399" font-size="11" font-family="monospace">0/14 (Fiable 100%)</text>
  </g>

  <text x="35" y="365" fill="#6ee7b7" font-size="11" font-family="system-ui, sans-serif">Protocolo perimétrico blanco sobre blanco (SITA-Fast &amp; SITA-Standard)</text>
</svg>'''

# 4. RETINOGRAFIA: Digital Fundus Photography (macula, optic disc, vascular arcade)
retinografia_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bgR" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1c1917"/>
      <stop offset="100%" stop-color="#451a03"/>
    </linearGradient>
    <radialGradient id="fundusG" cx="42%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#ea580c"/>
      <stop offset="60%" stop-color="#c2410c"/>
      <stop offset="85%" stop-color="#9a3412"/>
      <stop offset="100%" stop-color="#431407"/>
    </radialGradient>
    <radialGradient id="opticDiscG" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="70%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </radialGradient>
  </defs>
  <rect width="600" height="400" fill="url(#bgR)" rx="16"/>

  <rect x="30" y="25" width="230" height="34" rx="8" fill="rgba(69, 26, 3, 0.85)" stroke="#ea580c" stroke-width="1.5"/>
  <circle cx="48" cy="42" r="5" fill="#fb923c"/>
  <text x="62" y="46" fill="#ffffff" font-size="12" font-family="system-ui, sans-serif" font-weight="bold" letter-spacing="0.5">CANON CR-2 PLUS AF</text>

  <!-- Fundus Eye Circle (Eyeball interior view) -->
  <g transform="translate(195, 195)">
    <circle cx="0" cy="0" r="125" fill="url(#fundusG)" stroke="#78350f" stroke-width="4"/>
    
    <!-- Optic Disc (Nasal side: yellowish oval) -->
    <ellipse cx="50" cy="5" rx="18" ry="24" fill="url(#opticDiscG)" stroke="#d97706" stroke-width="1.5"/>
    <ellipse cx="50" cy="5" rx="7" ry="10" fill="#fef9c3" opacity="0.8"/> <!-- Physiological cup -->

    <!-- Macula & Fovea (Temporal side: darker pigment) -->
    <circle cx="-35" cy="8" r="32" fill="#7c2d12" opacity="0.6"/>
    <circle cx="-35" cy="8" r="6" fill="#451a03"/>
    <circle cx="-35" cy="8" r="1.5" fill="#fef08a"/> <!-- Foveal light reflex -->
    <text x="-65" y="-30" fill="#fed7aa" font-size="10" font-family="sans-serif" font-weight="bold">Mácula / Fóvea</text>

    <!-- Retinal Vascular Arcades (Blood vessels branching from optic disc) -->
    <!-- Superior temporal arcade -->
    <path d="M 48 0 Q 30 -60 -25 -70 Q -65 -65 -100 -40" fill="none" stroke="#7f1d1d" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 52 -3 Q 32 -55 -20 -65 Q -60 -60 -95 -36" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
    
    <!-- Inferior temporal arcade -->
    <path d="M 48 10 Q 35 65 -20 75 Q -65 75 -100 45" fill="none" stroke="#7f1d1d" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 52 12 Q 38 60 -15 70 Q -60 70 -95 40" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>

    <!-- Nasal vessels -->
    <path d="M 58 2 Q 85 -20 115 -10" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>
    <path d="M 58 8 Q 85 30 115 20" fill="none" stroke="#7f1d1d" stroke-width="2.5" stroke-linecap="round"/>
  </g>

  <!-- Side Info Box -->
  <g transform="translate(365, 90)">
    <rect x="0" y="0" width="180" height="195" rx="10" fill="#292524" stroke="#78350f" stroke-width="1"/>
    <text x="15" y="25" fill="#fb923c" font-size="11" font-family="sans-serif" font-weight="bold">FONDO DE OJO DIGITAL</text>
    <line x1="15" y1="35" x2="165" y2="35" stroke="#44403c"/>

    <text x="15" y="55" fill="#fed7aa" font-size="10" font-family="sans-serif">Resolución:</text>
    <text x="15" y="72" fill="#ffffff" font-size="12" font-family="monospace" font-weight="bold">24 Megapíxeles Real</text>

    <text x="15" y="100" fill="#fed7aa" font-size="10" font-family="sans-serif">Ángulo de Campo:</text>
    <text x="15" y="117" fill="#ffffff" font-size="12" font-family="monospace" font-weight="bold">45° No Midriática</text>

    <text x="15" y="145" fill="#fed7aa" font-size="10" font-family="sans-serif">Detección Clínica:</text>
    <text x="15" y="162" fill="#4ade80" font-size="10" font-family="sans-serif">Retinopatía Diabética</text>
    <text x="15" y="177" fill="#4ade80" font-size="10" font-family="sans-serif">Nevo &amp; Mácula Sana</text>
  </g>

  <text x="35" y="365" fill="#fdba74" font-size="11" font-family="system-ui, sans-serif">Fotografía no midriática · Sin necesidad de dilatar pupila en la mayoría de casos</text>
</svg>'''

# 5. BIOMETRIA / CALCULO LIO: Optical biometer + Intraocular lens diagram
biometria_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bgB" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181b"/>
      <stop offset="100%" stop-color="#450a0a"/>
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#bgB)" rx="16"/>

  <rect x="30" y="25" width="245" height="34" rx="8" fill="rgba(69, 10, 10, 0.85)" stroke="#ef4444" stroke-width="1.5"/>
  <circle cx="48" cy="42" r="5" fill="#f87171"/>
  <text x="62" y="46" fill="#ffffff" font-size="12" font-family="system-ui, sans-serif" font-weight="bold" letter-spacing="0.5">IOL MASTER 700 ZEISS</text>

  <!-- Eye Cross Section with Laser Biometry Beam -->
  <g transform="translate(50, 130)">
    <!-- Cornea -->
    <path d="M 50 40 C 90 70 90 130 50 160" fill="none" stroke="#38bdf8" stroke-width="4"/>
    
    <!-- Sclera and Retina globe -->
    <path d="M 50 40 C 150 0 250 20 280 100 C 250 180 150 200 50 160" fill="none" stroke="#fca5a5" stroke-width="3" opacity="0.6"/>

    <!-- Intraocular Lens (IOL with haptics) in capsular bag -->
    <g transform="translate(110, 100)">
      <!-- Optic (clear central lens) -->
      <ellipse cx="0" cy="0" rx="10" ry="25" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <!-- Haptic arms (C-loop flexible anchors) -->
      <path d="M 0 -25 C 10 -40 25 -42 22 -30" fill="none" stroke="#0284c7" stroke-width="2"/>
      <path d="M 0 25 C -10 40 -25 42 -22 30" fill="none" stroke="#0284c7" stroke-width="2"/>
      <text x="-40" y="-35" fill="#bae6fd" font-size="10" font-family="sans-serif" font-weight="bold">Lente LIO</text>
    </g>

    <!-- Laser Biometry Measurement Beam (axial length) -->
    <line x1="50" y1="100" x2="280" y2="100" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,4"/>
    <circle cx="50" cy="100" r="4" fill="#38bdf8"/>
    <circle cx="280" cy="100" r="4" fill="#ef4444"/>

    <!-- Dimension bracket -->
    <line x1="50" y1="180" x2="280" y2="180" stroke="#fca5a5" stroke-width="1.5"/>
    <line x1="50" y1="175" x2="50" y2="185" stroke="#fca5a5" stroke-width="1.5"/>
    <line x1="280" y1="175" x2="280" y2="185" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="125" y="174" fill="#fef2f2" font-size="11" font-family="monospace" font-weight="bold">AL = 23.64 mm</text>
  </g>

  <!-- Side Calculation Formula Card -->
  <g transform="translate(365, 80)">
    <rect x="0" y="0" width="185" height="215" rx="10" fill="#27272a" stroke="#7f1d1d" stroke-width="1"/>
    <text x="15" y="25" fill="#f87171" font-size="11" font-family="sans-serif" font-weight="bold">CÁLCULO LIO EXACTO</text>
    <line x1="15" y1="35" x2="170" y2="35" stroke="#3f3f46"/>

    <text x="15" y="55" fill="#d4d4d8" font-size="10" font-family="sans-serif">Fórmula Clínica:</text>
    <text x="15" y="72" fill="#ffffff" font-size="12" font-family="monospace" font-weight="bold">Barrett Universal II</text>

    <text x="15" y="98" fill="#d4d4d8" font-size="10" font-family="sans-serif">Profundidad Cámara (ACD):</text>
    <text x="15" y="115" fill="#ffffff" font-size="12" font-family="monospace">3.24 mm</text>

    <text x="15" y="140" fill="#d4d4d8" font-size="10" font-family="sans-serif">Poder LIO Calculado:</text>
    <text x="15" y="162" fill="#4ade80" font-size="15" font-family="monospace" font-weight="bold">+21.50 D</text>

    <text x="15" y="185" fill="#d4d4d8" font-size="10" font-family="sans-serif">Refracción Diana:</text>
    <text x="15" y="200" fill="#38bdf8" font-size="11" font-family="monospace">0.00 D (Emétrope)</text>
  </g>

  <text x="35" y="365" fill="#fca5a5" font-size="11" font-family="system-ui, sans-serif">Biometría óptica SWEPT Source OCT · Precisión milimétrica previa a cirugía de catarata</text>
</svg>'''

# 6. YAG LASER: Capsulotomy treatment laser
yag_laser_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="bgY" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
    <radialGradient id="laserBurst" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="30%" stop-color="#818cf8"/>
      <stop offset="70%" stop-color="#4f46e5"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
  </defs>
  <rect width="600" height="400" fill="url(#bgY)" rx="16"/>

  <rect x="30" y="25" width="220" height="34" rx="8" fill="rgba(49, 46, 129, 0.85)" stroke="#6366f1" stroke-width="1.5"/>
  <circle cx="48" cy="42" r="5" fill="#818cf8"/>
  <text x="62" y="46" fill="#ffffff" font-size="12" font-family="system-ui, sans-serif" font-weight="bold" letter-spacing="0.5">ELLEX SUPER Q Nd:YAG</text>

  <!-- Posterior Capsule & Photodisruption Spark -->
  <g transform="translate(190, 190)">
    <!-- Opaque posterior capsule membrane (cloudy haze) -->
    <ellipse cx="0" cy="0" rx="90" ry="110" fill="#334155" opacity="0.4" stroke="#64748b" stroke-dasharray="4,4"/>
    
    <!-- Capsulotomy clear aperture opening (central window created by laser) -->
    <ellipse cx="0" cy="0" rx="45" ry="50" fill="#020617" stroke="#818cf8" stroke-width="2"/>
    <text x="-35" y="4" fill="#a5b4fc" font-size="9" font-family="sans-serif" font-weight="bold">Ventana Óptica</text>
    
    <!-- Laser Micro-Pulses / Energy Beams converging -->
    <line x1="-150" y1="-70" x2="-15" y2="-5" stroke="#ec4899" stroke-width="2.5" opacity="0.8"/>
    <line x1="-150" y1="70" x2="-15" y2="5" stroke="#ec4899" stroke-width="2.5" opacity="0.8"/>
    
    <!-- Dual Aiming Beams (Red HeNe laser) -->
    <line x1="-140" y1="-20" x2="0" y2="0" stroke="#ef4444" stroke-width="1.5"/>
    <line x1="-140" y1="20" x2="0" y2="0" stroke="#ef4444" stroke-width="1.5"/>

    <!-- Photodisruption Plasma Spark at focal point -->
    <circle cx="0" cy="0" r="18" fill="url(#laserBurst)"/>
    <circle cx="0" cy="0" r="5" fill="#ffffff"/>
    
    <!-- Spark rays -->
    <line x1="0" y1="-22" x2="0" y2="22" stroke="#ffffff" stroke-width="2"/>
    <line x1="-22" y1="0" x2="22" y2="0" stroke="#ffffff" stroke-width="2"/>
  </g>

  <!-- Side Treatment Facts Card -->
  <g transform="translate(365, 80)">
    <rect x="0" y="0" width="185" height="215" rx="10" fill="#1e1b4b" stroke="#4338ca" stroke-width="1"/>
    <text x="15" y="25" fill="#a5b4fc" font-size="11" font-family="sans-serif" font-weight="bold">CAPSULOTOMÍA POSTERIOR</text>
    <line x1="15" y1="35" x2="170" y2="35" stroke="#3730a3"/>

    <text x="15" y="55" fill="#c7d2fe" font-size="10" font-family="sans-serif">Duración:</text>
    <text x="15" y="72" fill="#ffffff" font-size="12" font-family="monospace" font-weight="bold">5 Minutos en Consultorio</text>

    <text x="15" y="98" fill="#c7d2fe" font-size="10" font-family="sans-serif">Molestia:</text>
    <text x="15" y="115" fill="#ffffff" font-size="12" font-family="monospace">100% Indoloro (Gotas)</text>

    <text x="15" y="140" fill="#c7d2fe" font-size="10" font-family="sans-serif">Recuperación:</text>
    <text x="15" y="158" fill="#4ade80" font-size="12" font-family="sans-serif" font-weight="bold">Visión nítida inmediata</text>

    <text x="15" y="185" fill="#c7d2fe" font-size="10" font-family="sans-serif">Tipo de procedimiento:</text>
    <text x="15" y="202" fill="#38bdf8" font-size="11" font-family="monospace">Ambulatorio / Sin corte</text>
  </g>

  <text x="35" y="365" fill="#c7d2fe" font-size="11" font-family="system-ui, sans-serif">Láser de neodimio de pulso ultracorto · Limpieza de membrana post-catarata sin entrar a quirófano</text>
</svg>'''

files = {
    'pentacam.svg': pentacam_svg,
    'oct.svg': oct_svg,
    'campimetria.svg': campimetria_svg,
    'retinografia.svg': retinografia_svg,
    'biometria.svg': biometria_svg,
    'yag-laser.svg': yag_laser_svg
}

for name, content in files.items():
    with open(f'public/images/diagnostico/{name}', 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Created public/images/diagnostico/{name}")
