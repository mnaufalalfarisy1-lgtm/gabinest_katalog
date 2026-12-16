function SingleGabinVector({ variant }) {
  const palette = {
    'gabin-coklat': {
      iceTop: '#6A3A1E',
      iceMain: '#522A14',
      iceDeep: '#3A1C0B',
      highlight: '#845032',
    },
    'gabin-cookies-cream': {
      iceTop: '#FAF7F0',
      iceMain: '#EFE9DC',
      iceDeep: '#DDD4C2',
      highlight: '#FFFFFF',
    },
    'gabin-strawberry': {
      iceTop: '#F8A9B6',
      iceMain: '#EB6D83',
      iceDeep: '#CE4B63',
      highlight: '#FFD1D9',
    },
  }[variant] || {
    iceTop: '#6A3A1E',
    iceMain: '#522A14',
    iceDeep: '#3A1C0B',
    highlight: '#845032',
  };

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full overflow-visible select-none"
      role="img"
      aria-label={`Ilustrasi ${variant}`}
    >
      <defs>
        <linearGradient id={`biscuit-top-${variant}`} x1="60" y1="55" x2="255" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5CA86" />
          <stop offset="55%" stopColor="#E4A758" />
          <stop offset="100%" stopColor="#C98336" />
        </linearGradient>
        <linearGradient id={`biscuit-edge-${variant}`} x1="50" y1="115" x2="270" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C77F33" />
          <stop offset="50%" stopColor="#AD6722" />
          <stop offset="100%" stopColor="#8E4E16" />
        </linearGradient>
        <linearGradient id={`ice-front-${variant}`} x1="70" y1="130" x2="250" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.iceTop} />
          <stop offset="60%" stopColor={palette.iceMain} />
          <stop offset="100%" stopColor={palette.iceDeep} />
        </linearGradient>
      </defs>

      {/* Soft Contact Ground Shadow */}
      <ellipse cx="160" cy="276" rx="108" ry="20" fill="#1E1510" fillOpacity="0.28" />

      {/* Bottom Gabin Cracker */}
      <path
        d="M52 214 L154 256 C158 258 164 258 168 256 L268 214 C274 211 275 204 271 199 L264 191 L56 191 L49 199 C45 204 46 211 52 214 Z"
        fill={`url(#biscuit-edge-${variant})`}
      />
      <path
        d="M54 196 L154 238 C158 240 164 240 168 238 L266 196 C272 193 272 186 266 183 L168 145 C164 143 158 143 154 145 L54 183 C48 186 48 193 54 196 Z"
        fill="#D89445"
      />

      {/* Thick Ice Cream Block */}
      <path
        d="M64 132 L156 168 C160 170 164 170 168 168 L256 132 L256 196 C256 202 252 207 246 210 L168 242 C163 244 157 244 152 242 L74 210 C68 207 64 202 64 196 Z"
        fill={`url(#ice-front-${variant})`}
      />
      {/* Left Side Shading on Ice Cream */}
      <path
        d="M64 132 L160 170 L160 243 C156 243 153 243 150 241 L74 210 C68 207 64 202 64 196 Z"
        fill="#1E1510"
        fillOpacity="0.08"
      />
      {/* Creamy Edge Highlight */}
      <path
        d="M166 168 C166 168 175 186 184 182 C192 178 199 196 208 188 C217 180 232 184 244 166"
        stroke={palette.highlight}
        strokeWidth="5"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />

      {/* Variant Ice Cream Toppings / Inclusions */}
      {variant === 'gabin-coklat' && (
        <g>
          {/* Choco chips embedded along ice cream block */}
          <path d="M88 168 C91 158 98 160 101 169 C102 174 87 174 88 168 Z" fill="#2A1207" />
          <path d="M118 184 C121 174 128 175 131 185 C132 190 117 190 118 184 Z" fill="#230E05" />
          <path d="M142 204 C145 194 153 196 155 205 C156 210 141 210 142 204 Z" fill="#2A1207" />
          <path d="M174 194 C177 183 185 184 188 194 C189 200 173 200 174 194 Z" fill="#230E05" />
          <path d="M206 180 C209 170 217 171 220 181 C221 186 205 186 206 180 Z" fill="#2A1207" />
          <path d="M230 166 C233 157 240 159 242 167 C243 172 229 172 230 166 Z" fill="#230E05" />
          <circle cx="104" cy="197" r="5" fill="#2A1207" />
          <circle cx="195" cy="214" r="5.5" fill="#230E05" />
          <circle cx="222" cy="199" r="4.5" fill="#2A1207" />
        </g>
      )}

      {variant === 'gabin-cookies-cream' && (
        <g>
          {/* Chunky Oreo pieces embedded inside vanilla cream */}
          <rect x="82" y="164" width="16" height="12" rx="3" transform="rotate(-14 82 164)" fill="#22201E" />
          <rect x="114" y="182" width="19" height="14" rx="4" transform="rotate(12 114 182)" fill="#1A1817" />
          <rect x="138" y="206" width="13" height="10" rx="2.5" transform="rotate(-8 138 206)" fill="#2C2927" />
          <rect x="172" y="188" width="18" height="14" rx="4" transform="rotate(-18 172 188)" fill="#1E1C1A" />
          <rect x="208" y="174" width="17" height="12" rx="3" transform="rotate(16 208 174)" fill="#262422" />
          <rect x="228" y="192" width="12" height="10" rx="2.5" transform="rotate(-10 228 192)" fill="#1A1817" />
          <circle cx="102" cy="198" r="4" fill="#2B2826" />
          <circle cx="192" cy="212" r="4.5" fill="#1F1D1B" />
          <circle cx="158" cy="184" r="3.5" fill="#2B2826" />
          <circle cx="238" cy="164" r="3.5" fill="#1F1D1B" />
        </g>
      )}

      {variant === 'gabin-strawberry' && (
        <g>
          {/* Real strawberry flecks inside pink cream */}
          <ellipse cx="96" cy="176" rx="6" ry="4" transform="rotate(-18 96 176)" fill="#C62B49" />
          <ellipse cx="126" cy="196" rx="5" ry="3.5" transform="rotate(20 126 196)" fill="#B5223E" />
          <ellipse cx="154" cy="212" rx="4.5" ry="3" transform="rotate(-10 154 212)" fill="#C62B49" />
          <ellipse cx="182" cy="192" rx="6.5" ry="4" transform="rotate(14 182 192)" fill="#B5223E" />
          <ellipse cx="216" cy="182" rx="5.5" ry="3.8" transform="rotate(-22 216 182)" fill="#C62B49" />
          <ellipse cx="236" cy="166" rx="4.5" ry="3" fill="#B5223E" />
          <circle cx="108" cy="198" r="2.5" fill="#9E1B34" />
          <circle cx="204" cy="206" r="2.8" fill="#9E1B34" />
          {/* Cute strawberry accent tucked at bottom-right */}
          <path
            d="M236 226 C236 212 254 208 263 218 C271 227 262 246 247 248 C238 249 236 236 236 226 Z"
            fill="#D8314E"
          />
          <path d="M244 212 L252 204 L257 212 L265 208 L260 216 Z" fill="#2E7D32" />
          <circle cx="247" cy="227" r="1.2" fill="#FFE082" />
          <circle cx="255" cy="233" r="1.2" fill="#FFE082" />
          <circle cx="246" cy="238" r="1.2" fill="#FFE082" />
        </g>
      )}

      {/* Top Gabin Cracker Rim / Thickness */}
      <path
        d="M46 116 L154 161 C158 163 164 163 168 161 L274 116 C277 114 278 109 275 105 L270 100 L50 100 L45 105 C42 109 43 114 46 116 Z"
        fill={`url(#biscuit-edge-${variant})`}
      />

      {/* Top Gabin Cracker Face */}
      <path
        d="M52 106 L154 148 C158 150 164 150 168 148 L268 106 C274 103 274 96 268 93 L168 54 C164 52 158 52 154 54 L52 93 C46 96 46 103 52 106 Z"
        fill={`url(#biscuit-top-${variant})`}
      />

      {/* Toasted Inner Cracker Rim */}
      <path
        d="M64 101 L156 139 C159 140 162 140 165 139 L256 101 C260 99 260 95 256 93 L165 59 C162 58 159 58 156 59 L64 93 C60 95 60 99 64 101 Z"
        stroke="#B56D25"
        strokeOpacity="0.35"
        strokeWidth="2"
      />

      {/* Characteristic Gabin Perforation Dimples */}
      {[
        [160, 74],
        [132, 85],
        [188, 85],
        [104, 96],
        [160, 96],
        [216, 96],
        [132, 108],
        [188, 108],
        [160, 120],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <ellipse cx={cx} cy={cy} rx="4.2" ry="2.6" fill="#9A561B" fillOpacity="0.62" />
          <ellipse cx={cx} cy={cy - 0.7} rx="2.6" ry="1.2" fill="#FBE0AA" fillOpacity="0.4" />
        </g>
      ))}

      {/* Crisp Sugar Sparkle Dots */}
      <circle cx="116" cy="89" r="1.5" fill="#FFFDF7" fillOpacity="0.85" />
      <circle cx="174" cy="79" r="1.3" fill="#FFFDF7" fillOpacity="0.75" />
      <circle cx="204" cy="100" r="1.6" fill="#FFFDF7" fillOpacity="0.85" />
      <circle cx="145" cy="116" r="1.4" fill="#FFFDF7" fillOpacity="0.8" />
    </svg>
  );
}

function TrioGabinVector() {
  return (
    <svg
      viewBox="0 0 360 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full overflow-visible select-none"
      role="img"
      aria-label="Ilustrasi Trio Gabinest Box Mix 3 Rasa"
    >
      <defs>
        <linearGradient id="trio-biscuit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5CA86" />
          <stop offset="100%" stopColor="#CC8538" />
        </linearGradient>
        <linearGradient id="trio-kraft" x1="65" y1="185" x2="295" y2="275" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFBA8B" />
          <stop offset="100%" stopColor="#BA8C58" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="180" cy="284" rx="126" ry="20" fill="#1E1510" fillOpacity="0.28" />

      {/* Left Gabin: Coklat (tilted left) */}
      <g transform="translate(88 145) rotate(-14)">
        <rect x="-46" y="-66" width="92" height="114" rx="14" fill="#BA722C" />
        <rect x="-42" y="-74" width="84" height="106" rx="12" fill="url(#trio-biscuit)" />
        {/* Ice cream side peek */}
        <rect x="-36" y="-82" width="72" height="24" rx="8" fill="#522A14" />
        <circle cx="-18" cy="-72" r="3.5" fill="#2A1207" />
        <circle cx="6" cy="-74" r="3" fill="#2A1207" />
        <circle cx="22" cy="-70" r="3.5" fill="#2A1207" />
        {/* Cracker perforations */}
        {[-20, 0, 20].map((px) =>
          [-48, -26, -4].map((py) => (
            <circle key={`${px}-${py}`} cx={px} cy={py} r="2.8" fill="#9A561B" fillOpacity="0.6" />
          ))
        )}
      </g>

      {/* Right Gabin: Strawberry (tilted right) */}
      <g transform="translate(272 148) rotate(14)">
        <rect x="-46" y="-66" width="92" height="114" rx="14" fill="#BA722C" />
        <rect x="-42" y="-74" width="84" height="106" rx="12" fill="url(#trio-biscuit)" />
        {/* Ice cream side peek */}
        <rect x="-36" y="-82" width="72" height="24" rx="8" fill="#EB6D83" />
        <ellipse cx="-14" cy="-72" rx="4" ry="2.5" fill="#B5223E" />
        <ellipse cx="14" cy="-74" rx="4" ry="2.5" fill="#B5223E" />
        {/* Cracker perforations */}
        {[-20, 0, 20].map((px) =>
          [-48, -26, -4].map((py) => (
            <circle key={`${px}-${py}`} cx={px} cy={py} r="2.8" fill="#9A561B" fillOpacity="0.6" />
          ))
        )}
      </g>

      {/* Center Tall Gabin: Cookies & Cream */}
      <g transform="translate(180 128)">
        <rect x="-52" y="-76" width="104" height="132" rx="16" fill="#B56E29" />
        {/* Thick vanilla Oreo ice cream visible at top */}
        <rect x="-46" y="-92" width="92" height="34" rx="10" fill="#F6F1E6" />
        <rect x="-32" y="-86" width="11" height="8" rx="2" transform="rotate(-12 -32 -86)" fill="#22201E" />
        <rect x="-4" y="-84" width="13" height="9" rx="2" transform="rotate(14 -4 -84)" fill="#1A1817" />
        <rect x="20" y="-87" width="10" height="8" rx="2" transform="rotate(-8 20 -87)" fill="#282523" />
        <rect x="-48" y="-72" width="96" height="122" rx="14" fill="url(#trio-biscuit)" />
        {[-24, 0, 24].map((px) =>
          [-48, -24, 0, 24].map((py) => (
            <circle key={`${px}-${py}`} cx={px} cy={py} r="3.2" fill="#9A561B" fillOpacity="0.6" />
          ))
        )}
      </g>

      {/* Minimalist Kraft Tray Collar holding the Trio */}
      <path
        d="M66 184 L294 184 L280 264 C278 271 272 276 265 276 L95 276 C88 276 82 271 80 264 Z"
        fill="url(#trio-kraft)"
        stroke="#1E1510"
        strokeWidth="2.5"
      />
      <rect
        x="114"
        y="206"
        width="132"
        height="44"
        rx="10"
        fill="#FAF9F5"
        stroke="#1E1510"
        strokeWidth="2"
      />
      <text
        x="180"
        y="227"
        textAnchor="middle"
        fill="#1E1510"
        fontSize="13"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="1.2"
      >
        TRIO GABINEST
      </text>
      <text
        x="180"
        y="242"
        textAnchor="middle"
        fill="#5C3317"
        fontSize="9"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="0.8"
      >
        BOX MIX 3 RASA
      </text>
    </svg>
  );
}

export default function GabinShowcaseVisual({ item, className = '' }) {
  if (item.cutoutImage) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src={item.cutoutImage}
          alt={item.name}
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_26px_24px_rgba(30,21,16,0.36)] select-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center drop-shadow-[0_22px_20px_rgba(30,21,16,0.28)] ${className}`}
    >
      {item.id === 'trio-gabinest' ? (
        <TrioGabinVector />
      ) : (
        <SingleGabinVector variant={item.id} />
      )}
    </div>
  );
}
