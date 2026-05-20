export interface FlashArtItem {
  id: string;
  title: string;
  category: 'Traditional' | 'Fine Line' | 'Gothic & Dark' | 'Japanese' | 'Minimalist';
  difficulty: 'Simple' | 'Medium' | 'Detailed';
  sizeInches: number; // typical starting size
  painScore: number; // additional context
  // The colored version SVG contents (viewBox assumed 0 0 100 100)
  colorSvg: string;
  // The black/outline version SVG contents
  outlineSvg: string;
}

export const flashArtLibrary: FlashArtItem[] = [
  {
    id: 'sacred-heart',
    title: 'Sacred Heart',
    category: 'Traditional',
    difficulty: 'Detailed',
    sizeInches: 5,
    painScore: 3,
    colorSvg: `
      <!-- Flame back -->
      <path d="M50 5 C40 18, 60 22, 50 35 C55 35, 63 25, 59 15 Z" fill="#FFA500" stroke="#000" stroke-width="1.5" />
      <path d="M50 5 C45 15, 35 12, 40 32 C35 28, 30 18, 35 10 Z" fill="#FF8C00" stroke="#000" stroke-width="1.5" />
      <path d="M50 5 C55 15, 65 12, 60 32 C65 28, 70 18, 65 10 Z" fill="#FF8C00" stroke="#000" stroke-width="1.5" />
      <!-- Heart -->
      <path d="M50 82 C50 82, 18 52, 18 35 C18 20, 32 15, 50 32 C68 15, 82 20, 82 35 C82 52, 50 82, 50 82 Z" fill="#D32F2F" stroke="#000" stroke-width="2.5" />
      <path d="M50 80 C50 80, 22 52, 22 36 C22 24, 34 20, 50 34 C66 20, 78 24, 78 36 C78 52, 50 80, 50 80 Z" fill="#F44336" />
      <!-- Shading -->
      <path d="M50 80 C40 70, 24 50, 24 36 C24 28, 30 23, 38 23 C45 23, 49 28, 50 34 Z" fill="#B71C1C" opacity="0.4" />
      <!-- Cross on top -->
      <path d="M46 22 H54 V34 H46 Z" fill="#FFD700" stroke="#000" stroke-width="1.5" />
      <path d="M41 25 H59 V29 H41 Z" fill="#FFD700" stroke="#000" stroke-width="1.5" />
      <!-- Crown of Thorns -->
      <path d="M16 40 C32 48, 68 48, 84 40" fill="none" stroke="#000" stroke-width="2" />
      <path d="M22 41 L20 37" stroke="#000" stroke-width="2" stroke-linecap="round" />
      <path d="M35 43 L37 47" stroke="#000" stroke-width="2" stroke-linecap="round" />
      <path d="M48 44 L46 40" stroke="#000" stroke-width="2" stroke-linecap="round" />
      <path d="M62 43 L64 48" stroke="#000" stroke-width="2" stroke-linecap="round" />
      <path d="M76 41 L74 36" stroke="#000" stroke-width="2" stroke-linecap="round" />
      <!-- Highlights -->
      <ellipse cx="32" cy="30" rx="4" ry="7" transform="rotate(-30 32 30)" fill="#FFF" opacity="0.6" />
    `,
    outlineSvg: `
      <!-- Flames outline -->
      <path d="M50 5 C40 18, 60 22, 50 35 C55 35, 63 25, 59 15 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <path d="M50 5 C45 15, 35 12, 40 32 C35 28, 30 18, 35 10 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <path d="M50 5 C55 15, 65 12, 60 32 C65 28, 70 18, 65 10 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <!-- Heart outline -->
      <path d="M50 82 C50 82, 18 52, 18 35 C18 20, 32 15, 50 32 C68 15, 82 20, 82 35 C82 52, 50 82, 50 82 Z" fill="none" stroke="currentColor" stroke-width="2.5" />
      <!-- Cross outline -->
      <path d="M46 22 H54 V34 H46 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <path d="M41 25 H59 V29 H41 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <!-- Crown of thorns -->
      <path d="M16 40 C32 48, 68 48, 84 40" fill="none" stroke="currentColor" stroke-width="2.2" />
      <path d="M22 41 L20 37" stroke="currentColor" stroke-width="2.2" />
      <path d="M35 43 L37 47" stroke="currentColor" stroke-width="2.2" />
      <path d="M48 44 L46 40" stroke="currentColor" stroke-width="2.2" />
      <path d="M62 43 L64 48" stroke="currentColor" stroke-width="2.2" />
      <path d="M76 41 L74 36" stroke="currentColor" stroke-width="2.2" />
    `
  },
  {
    id: 'coiled-snake',
    title: 'Coiled Serpent',
    category: 'Traditional',
    difficulty: 'Detailed',
    sizeInches: 6,
    painScore: 4,
    colorSvg: `
      <!-- Tongue -->
      <path d="M38 18 Q35 10 38 4 Q42 10 39 18" fill="none" stroke="#D32F2F" stroke-width="2" />
      <!-- Snake body back coils -->
      <path d="M32 75 C10 85, 10 50, 30 45 C45 42, 60 52, 70 45 C85 38, 80 15, 55 25" fill="#2E7D32" stroke="#000" stroke-width="2" />
      <path d="M36 73 C20 80, 18 55, 32 49 C44 45, 58 54, 66 48 C78 41, 74 22, 57 29" fill="#81C784" />
      <!-- Front coils overlapping -->
      <path d="M55 25 C30 35, 25 15, 45 15 C60 15, 75 35, 50 48 C30 58, 25 78, 50 85 C75 90, 85 70, 75 60" fill="#1B5E20" stroke="#000" stroke-width="2" />
      <!-- Underbelly yellow plates -->
      <path d="M45 15 C38 15, 33 22, 38 27" fill="none" stroke="#FFD700" stroke-width="3.5" stroke-linecap="round" />
      <path d="M44 44 C42 47, 41 53, 44 58" fill="none" stroke="#FFD700" stroke-width="4.5" stroke-linecap="round" />
      <!-- Head -->
      <path d="M45 15 C48 10, 58 13, 56 20 C54 25, 42 24, 45 15 Z" fill="#2E7D32" stroke="#000" stroke-width="2" />
      <!-- Eye -->
      <circle cx="51" cy="16" r="1.5" fill="#FFD700" stroke="#000" stroke-width="0.5" />
      <!-- Scales detailing (spots) -->
      <circle cx="62" cy="28" r="2" fill="#81C784" />
      <circle cx="67" cy="34" r="1.5" fill="#81C784" />
      <circle cx="34" cy="58" r="2.5" fill="#81C784" />
      <circle cx="28" cy="64" r="2" fill="#81C784" />
      <circle cx="48" cy="78" r="2" fill="#81C784" />
      <circle cx="58" cy="80" r="1.8" fill="#81C784" />
    `,
    outlineSvg: `
      <!-- Tongue -->
      <path d="M38 18 Q35 10 38 4 Q42 10 39 18" fill="none" stroke="currentColor" stroke-width="2" />
      <!-- Body outline -->
      <path d="M32 75 C10 85, 10 50, 30 45 C45 42, 60 52, 70 45 C85 38, 80 15, 55 25" fill="none" stroke="currentColor" stroke-width="2.2" />
      <path d="M55 25 C30 35, 25 15, 45 15 C60 15, 75 35, 50 48 C30 58, 25 78, 50 85 C75 90, 85 70, 75 60" fill="none" stroke="currentColor" stroke-width="2.5" />
      <!-- Head -->
      <path d="M45 15 C48 10, 58 13, 56 20 C54 25, 42 24, 45 15 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <circle cx="51" cy="16" r="1.5" fill="currentColor" />
      <!-- Scale details -->
      <path d="M35 52 L39 50 M29 59 L33 57 M24 67 L28 65 M50 81 L53 78 M61 80 L64 77" stroke="currentColor" stroke-width="1.8" />
    `
  },
  {
    id: 'chrysanthemum',
    title: 'Japanese Chrysanthemum',
    category: 'Japanese',
    difficulty: 'Detailed',
    sizeInches: 5.5,
    painScore: 3,
    colorSvg: `
      <!-- Background wind bar shadow -->
      <path d="M10 50 C25 35, 75 35, 90 50 C75 65, 25 65, 10 50 Z" fill="#212121" opacity="0.3" />
      <!-- Leaves -->
      <path d="M22 30 C15 15, 35 15, 38 28 C45 20, 55 25, 46 38 Z" fill="#2E7D32" stroke="#000" stroke-width="1.8" />
      <path d="M78 70 C85 85, 65 85, 62 72 C55 80, 45 75, 54 62 Z" fill="#2E7D32" stroke="#000" stroke-width="1.8" />
      <!-- Core petals center -->
      <circle cx="50" cy="50" r="8" fill="#FFD700" stroke="#000" stroke-width="1.5" />
      <!-- Petals layers, radiating outwards -->
      <!-- Inner layer -->
      <path d="M46 42 Q50 30 54 42 Q50 45 46 42 Z" fill="#E91E63" stroke="#000" stroke-width="1.5" />
      <path d="M54 58 Q50 70 46 58 Q50 55 54 58 Z" fill="#E91E63" stroke="#000" stroke-width="1.5" />
      <path d="M42 46 Q30 50 42 54 Q45 50 42 46 Z" fill="#E91E63" stroke="#000" stroke-width="1.5" />
      <path d="M58 54 Q70 50 58 46 Q55 50 58 54 Z" fill="#E91E63" stroke="#000" stroke-width="1.5" />
      <!-- Mid layer -->
      <path d="M38 38 Q50 20 62 38 Q50 30 38 38 Z" fill="#FF4081" stroke="#000" stroke-width="1.5" />
      <path d="M38 62 Q50 80 62 62 Q50 70 38 62 Z" fill="#FF4081" stroke="#000" stroke-width="1.5" />
      <path d="M38 38 Q20 50 38 62 Q30 50 38 38 Z" fill="#FF4081" stroke="#000" stroke-width="1.5" />
      <path d="M62 38 Q80 50 62 62 Q70 50 62 38 Z" fill="#FF4081" stroke="#000" stroke-width="1.5" />
      <!-- Diagonal petals -->
      <path d="M33 45 C20 30, 42 22, 45 35 C38 35, 33 40, 33 45 Z" fill="#F50057" stroke="#000" stroke-width="1.5" />
      <path d="M67 55 C80 70, 58 78, 55 65 C62 65, 67 60, 67 55 Z" fill="#F50057" stroke="#000" stroke-width="1.5" />
      <path d="M45 65 C30 80, 22 58, 35 55 C35 62, 40 67, 45 65 Z" fill="#F50057" stroke="#000" stroke-width="1.5" />
      <path d="M55 35 C70 20, 78 42, 65 45 C65 38, 60 33, 55 35 Z" fill="#F50057" stroke="#000" stroke-width="1.5" />
    `,
    outlineSvg: `
      <!-- Core center -->
      <circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" stroke-width="2.2" />
      <!-- Petals outline -->
      <!-- Inner -->
      <path d="M46 42 Q50 30 54 42 Q50 45 46 42 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M54 58 Q50 70 46 58 Q50 55 54 58 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M42 46 Q30 50 42 54 Q45 50 42 46 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M58 54 Q70 50 58 46 Q55 50 58 54 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <!-- Mid -->
      <path d="M38 38 Q50 20 62 38 Q50 30 38 38 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M38 62 Q50 80 62 62 Q50 70 38 62 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M38 38 Q20 50 38 62 Q30 50 38 38 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M62 38 Q80 50 62 62 Q70 50 62 38 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <!-- Diagonal -->
      <path d="M33 45 C20 30, 42 22, 45 35 C38 35, 33 40, 33 45 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M67 55 C80 70, 58 78, 55 65 C62 65, 67 60, 67 55 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M45 65 C30 80, 22 58, 35 55 C35 62, 40 67, 45 65 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M55 35 C70 20, 78 42, 65 45 C65 38, 60 33, 55 35 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <!-- Leaves -->
      <path d="M22 30 C15 15, 35 15, 38 28 C45 20, 55 25, 46 38" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M78 70 C85 85, 65 85, 62 72 C55 80, 45 75, 54 62" fill="none" stroke="currentColor" stroke-width="2" />
    `
  },
  {
    id: 'tribal-dragon',
    title: 'Tribal Dragon',
    category: 'Gothic & Dark',
    difficulty: 'Medium',
    sizeInches: 7,
    painScore: 4,
    colorSvg: `
      <!-- Solid Tribal Black Dragon Shape with Red Highlights -->
      <g stroke="#000" stroke-width="1" stroke-linejoin="miter">
        <path d="M50 15 C52 8, 62 10, 58 20 C64 16, 70 20, 68 28 C64 26, 62 28, 58 28 C56 32, 54 36, 57 42 C51 38, 48 30, 50 15 Z" fill="#000" />
        <!-- Horns/Back head spikes -->
        <path d="M54 13 L45 8 L50 16 Z" fill="#D32F2F" />
        <path d="M57 20 L48 18 L54 23 Z" fill="#D32F2F" />
        <!-- Wing 1 -->
        <path d="M58 28 C75 22, 90 28, 92 42 C85 40, 78 43, 75 49 C72 43, 68 40, 62 38 C60 44, 58 50, 63 56 C56 50, 55 42, 58 28 Z" fill="#000" />
        <path d="M85 36 L72 30 L80 40 Z" fill="#D32F2F" />
        <!-- Wing 2 -->
        <path d="M50 28 C35 22, 20 28, 18 42 C25 40, 32 43, 35 49 C38 43, 42 40, 48 38 C50 44, 52 50, 47 56 C54 50, 55 42, 50 28 Z" fill="#000" />
        <path d="M15 36 L28 30 L20 40 Z" fill="#D32F2F" />
        <!-- Spine and Claws -->
        <path d="M50 42 C53 47, 55 58, 48 64 C42 68, 38 60, 44 56 C40 60, 34 60, 36 68 C44 72, 58 64, 54 50 C58 58, 64 58, 62 66 C58 74, 45 88, 50 95 C52 88, 56 80, 58 74 C62 82, 70 82, 66 70 C60 62, 55 52, 50 42 Z" fill="#000" />
      </g>
    `,
    outlineSvg: `
      <!-- Bold Tribal Outline -->
      <path d="M50 15 C52 8, 62 10, 58 20 C64 16, 70 20, 68 28 C64 26, 62 28, 58 28 C56 32, 54 36, 57 42 C51 38, 48 30, 50 15 Z" fill="none" stroke="currentColor" stroke-width="2.5" />
      <!-- Wing 1 -->
      <path d="M58 28 C75 22, 90 28, 92 42 C85 40, 78 43, 75 49 C72 43, 68 40, 62 38 C60 44, 58 50, 63 56 C56 50, 55 42, 58 28" fill="none" stroke="currentColor" stroke-width="2.5" />
      <!-- Wing 2 -->
      <path d="M50 28 C35 22, 20 28, 18 42 C25 40, 32 43, 35 49 C38 43, 42 40, 48 38 C50 44, 52 50, 47 56 C54 50, 55 42, 50 28" fill="none" stroke="currentColor" stroke-width="2.5" />
      <!-- Tail & Body -->
      <path d="M50 42 C53 47, 55 58, 48 64 C42 68, 38 60, 44 56 C40 60, 34 60, 36 68 C44 72, 58 64, 54 50 C58 58, 64 58, 62 66 C58 74, 45 88, 50 95 C52 88, 56 80, 58 74 C62 82, 70 82, 66 70 C60 62, 55 52, 50 42" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
    `
  },
  {
    id: 'gothic-dagger',
    title: 'Gothic Dagger',
    category: 'Gothic & Dark',
    difficulty: 'Medium',
    sizeInches: 5.5,
    painScore: 3,
    colorSvg: `
      <!-- Blade Shadow -->
      <path d="M45 42 L50 85 L50 42 Z" fill="#78909C" stroke="#000" stroke-width="1.8" />
      <path d="M50 42 L50 85 L55 42 Z" fill="#CFD8DC" stroke="#000" stroke-width="1.8" />
      <!-- Crossguard (wings style) -->
      <path d="M50 38 C32 32, 26 44, 24 45 C35 45, 45 42, 50 42 C55 42, 65 45, 76 45 C74 44, 68 32, 50 38 Z" fill="#FFD700" stroke="#000" stroke-width="1.8" />
      <!-- Guard Ruby Gem -->
      <polygon points="50,37 54,41 50,45 46,41" fill="#D32F2F" stroke="#000" stroke-width="1" />
      <!-- Grip / Handle -->
      <rect x="46" y="22" width="8" height="15" rx="2" fill="#37474F" stroke="#000" stroke-width="1.8" />
      <line x1="46" y1="27" x2="54" y2="27" stroke="#000" stroke-width="1.5" />
      <line x1="46" y1="32" x2="54" y2="32" stroke="#000" stroke-width="1.5" />
      <!-- Pommel (top crown/skull ornament) -->
      <circle cx="50" cy="18" r="5" fill="#FFD700" stroke="#000" stroke-width="1.8" />
      <circle cx="50" cy="18" r="2.2" fill="#D32F2F" />
      <!-- Little droplets -->
      <path d="M50 87 Q48 92 50 95 Q52 92 50 87" fill="#D32F2F" stroke="#000" stroke-width="1" />
    `,
    outlineSvg: `
      <!-- Blade outline -->
      <path d="M45 42 L50 85 L55 42 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <line x1="50" y1="42" x2="50" y2="85" stroke="currentColor" stroke-width="1.8" />
      <!-- Crossguard outline -->
      <path d="M50 38 C32 32, 26 44, 24 45 C35 45, 45 42, 50 42 C55 42, 65 45, 76 45 C74 44, 68 32, 50 38 Z" fill="none" stroke="currentColor" stroke-width="2.2" />
      <polygon points="50,37 54,41 50,45 46,41" fill="none" stroke="currentColor" stroke-width="1.5" />
      <!-- Grip -->
      <rect x="46" y="22" width="8" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2.2" />
      <line x1="46" y1="27" x2="54" y2="27" stroke="currentColor" stroke-width="1.8" />
      <line x1="46" y1="32" x2="54" y2="32" stroke="currentColor" stroke-width="1.8" />
      <!-- Pommel -->
      <circle cx="50" cy="18" r="5" fill="none" stroke="currentColor" stroke-width="2.2" />
      <circle cx="50" cy="18" r="1.5" fill="none" stroke="currentColor" stroke-width="1.5" />
      <!-- Droplet -->
      <path d="M50 87 Q48 92 50 95 Q52 92 50 87" fill="none" stroke="currentColor" stroke-width="1.5" />
    `
  },
  {
    id: 'celestial-moon',
    title: 'Celestial Moon & Sun',
    category: 'Minimalist',
    difficulty: 'Simple',
    sizeInches: 3.5,
    painScore: 2,
    colorSvg: `
      <!-- Sun face inside Crescent Moon -->
      <!-- Crescent Moon -->
      <path d="M62 25 C40 25, 25 40, 25 60 C25 75, 36 87, 50 92 C38 88, 32 75, 32 60 C32 45, 45 32, 62 32 C66 32, 72 35, 76 38 C70 30, 68 25, 62 25 Z" fill="#FFE082" stroke="#000" stroke-width="1.5" />
      <!-- Sun rays -->
      <path d="M28 52 L18 50 L28 48 Z" fill="#FFB74D" stroke="#000" stroke-width="1.2" />
      <path d="M40 30 L35 20 L44 26 Z" fill="#FFB74D" stroke="#000" stroke-width="1.2" />
      <path d="M60 28 L64 18 L66 28 Z" fill="#FFB74D" stroke="#000" stroke-width="1.2" />
      <path d="M54 75 L56 85 L48 80 Z" fill="#FFB74D" stroke="#000" stroke-width="1.2" />
      <!-- Moon Sleeping Face -->
      <path d="M42 48 Q44 50 46 48" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" />
      <path d="M40 55 C43 55, 46 58, 44 62 C42 62, 40 58, 40 55" fill="#E57373" stroke="#000" stroke-width="1" />
      <path d="M37 62 Q42 65 47 62" fill="none" stroke="#000" stroke-width="1.5" />
      <!-- Sparkles / Stars -->
      <path d="M75 55 L77 50 L79 55 L84 57 L79 59 L77 64 L75 59 L70 57 Z" fill="#FFF" stroke="#000" stroke-width="1" />
      <circle cx="20" cy="70" r="1.5" fill="#FFE082" stroke="#000" stroke-width="0.8" />
      <circle cx="68" cy="80" r="2.5" fill="#FFE082" stroke="#000" stroke-width="0.8" />
    `,
    outlineSvg: `
      <!-- Clean Fine-Line Outline -->
      <path d="M62 25 C40 25, 25 40, 25 60 C25 75, 36 87, 50 92 C38 88, 32 75, 32 60 C32 45, 45 32, 62 32 C66 32, 72 35, 76 38 C70 30, 68 25, 62 25 Z" fill="none" stroke="currentColor" stroke-width="2" />
      <!-- Sun rays -->
      <path d="M28 52 L18 50 L28 48 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
      <path d="M40 30 L35 20 L44 26 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
      <path d="M60 28 L64 18 L66 28 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
      <path d="M54 75 L56 85 L48 80 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
      <!-- Moon Sleeping Face -->
      <path d="M42 48 Q44 50 46 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      <path d="M37 62 Q42 65 47 62" fill="none" stroke="currentColor" stroke-width="1.8" />
      <!-- Sparkles -->
      <path d="M75 55 L77 50 L79 55 L84 57 L79 59 L77 64 L75 59 L70 57 Z" fill="none" stroke="currentColor" stroke-width="1.5" />
      <circle cx="20" cy="70" r="1.5" fill="none" stroke="currentColor" stroke-width="1.5" />
      <circle cx="68" cy="80" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5" />
    `
  },
  {
    id: 'fine-line-butterfly',
    title: 'Fine-Line Butterfly',
    category: 'Fine Line',
    difficulty: 'Simple',
    sizeInches: 3,
    painScore: 2,
    colorSvg: `
      <!-- Wings filled with gradients or soft pastels -->
      <g stroke="#000" stroke-width="1.5">
        <!-- Top Left Wing -->
        <path d="M50 45 C40 35, 12 15, 18 48 C22 60, 42 55, 50 48" fill="#CE93D8" />
        <!-- Bottom Left Wing -->
        <path d="M50 48 C42 55, 20 62, 28 80 C36 84, 45 68, 50 52" fill="#E1BEE7" />
        <!-- Top Right Wing -->
        <path d="M50 45 C60 35, 88 15, 82 48 C78 60, 58 55, 50 48" fill="#CE93D8" />
        <!-- Bottom Right Wing -->
        <path d="M50 48 C58 55, 80 62, 72 80 C64 84, 55 68, 50 52" fill="#E1BEE7" />
        
        <!-- Butterfly body -->
        <ellipse cx="50" cy="48" rx="2" ry="16" fill="#311B92" />
        <circle cx="50" cy="30" r="3.5" fill="#311B92" />
        
        <!-- Antennae -->
        <path d="M48 27 Q40 18 35 20" fill="none" stroke-width="1.2" />
        <path d="M52 27 Q60 18 65 20" fill="none" stroke-width="1.2" />
        
        <!-- Wing details -->
        <path d="M28 35 Q38 42 45 46" fill="none" stroke-width="1" stroke-dasharray="2 2" />
        <path d="M72 35 Q62 42 55 46" fill="none" stroke-width="1" stroke-dasharray="2 2" />
      </g>
    `,
    outlineSvg: `
      <!-- Elegant fine-line strokes -->
      <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <!-- Top Left Wing -->
        <path d="M50 45 C40 35, 12 15, 18 48 C22 60, 42 55, 50 48" />
        <!-- Bottom Left Wing -->
        <path d="M50 48 C42 55, 20 62, 28 80 C36 84, 45 68, 50 52" />
        <!-- Top Right Wing -->
        <path d="M50 45 C60 35, 88 15, 82 48 C78 60, 58 55, 50 48" />
        <!-- Bottom Right Wing -->
        <path d="M50 48 C58 55, 80 62, 72 80 C64 84, 55 68, 50 52" />
        
        <!-- Antennae -->
        <path d="M48 27 Q40 18 35 20" stroke-width="1.2" />
        <path d="M52 27 Q60 18 65 20" stroke-width="1.2" />
        <!-- Antenna tips -->
        <circle cx="35" cy="20" r="1" fill="currentColor" />
        <circle cx="65" cy="20" r="1" fill="currentColor" />
        
        <!-- Body spine -->
        <line x1="50" y1="32" x2="50" y2="65" stroke-width="2.2" />
        <!-- Decorative wing dots -->
        <circle cx="28" cy="46" r="1" fill="currentColor" />
        <circle cx="72" cy="46" r="1" fill="currentColor" />
        <circle cx="36" cy="70" r="0.8" fill="currentColor" />
        <circle cx="64" cy="70" r="0.8" fill="currentColor" />
      </g>
    `
  },
  {
    id: 'geometric-compass',
    title: 'Geometric Compass',
    category: 'Fine Line',
    difficulty: 'Medium',
    sizeInches: 4.5,
    painScore: 2.5,
    colorSvg: `
      <!-- Standard compass in golden and grey tones -->
      <g stroke="#000" stroke-width="1.2" fill="none">
        <!-- Outer circles -->
        <circle cx="50" cy="50" r="40" stroke-width="1.8" />
        <circle cx="50" cy="50" r="37" stroke-dasharray="2 3" />
        <circle cx="50" cy="50" r="30" />
        
        <!-- Geometric triangles & lines extending outside -->
        <line x1="50" y1="2" x2="50" y2="98" stroke-width="1.5" />
        <line x1="2" y1="50" x2="98" y2="50" stroke-width="1.5" />
        
        <!-- Diagonal indicators -->
        <line x1="16" y1="16" x2="84" y2="84" stroke-dasharray="4 4" />
        <line x1="84" y1="16" x2="16" y2="84" stroke-dasharray="4 4" />
        
        <!-- Arrowhead elements -->
        <polygon points="50,15 54,30 46,30" fill="#FFC107" stroke="#000" stroke-width="1.2" />
        <polygon points="50,85 54,70 46,70" fill="#FFA000" stroke="#000" stroke-width="1.2" />
        <polygon points="85,50 70,54 70,46" fill="#FFC107" stroke="#000" stroke-width="1.2" />
        <polygon points="15,50 30,54 30,46" fill="#FFA000" stroke="#000" stroke-width="1.2" />
        
        <!-- Center circle & dot -->
        <circle cx="50" cy="50" r="5" fill="#37474F" stroke="#000" stroke-width="1" />
        <circle cx="50" cy="50" r="1.5" fill="#FFF" />
        
        <!-- Triangle overlays -->
        <polygon points="50,10 80,75 20,75" stroke="#FFC107" stroke-width="1.5" />
      </g>
    `,
    outlineSvg: `
      <!-- Fine Line Geometric Compass -->
      <g stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round">
        <circle cx="50" cy="50" r="40" stroke-width="2" />
        <circle cx="50" cy="50" r="36" stroke-dasharray="1 3" />
        <circle cx="50" cy="50" r="30" />
        
        <!-- Axes -->
        <line x1="50" y1="5" x2="50" y2="95" stroke-width="2" />
        <line x1="5" y1="50" x2="95" y2="50" stroke-width="2" />
        
        <!-- Arrow tips -->
        <polygon points="50,12 54,30 46,30" />
        <polygon points="50,88 54,70 46,70" />
        <polygon points="88,50 70,54 70,46" />
        <polygon points="12,50 30,54 30,46" />
        
        <!-- Diagonals -->
        <line x1="20" y1="20" x2="80" y2="80" stroke-dasharray="3 3" />
        <line x1="80" y1="20" x2="20" y2="80" stroke-dasharray="3 3" />
        
        <!-- Center core -->
        <circle cx="50" cy="50" r="5" fill="currentColor" />
        
        <!-- Triangle overlay -->
        <polygon points="50,8 82,78 18,78" stroke-width="1.2" />
      </g>
    `
  },
  {
    id: 'kanagawa-wave',
    title: 'Great Wave',
    category: 'Japanese',
    difficulty: 'Detailed',
    sizeInches: 5,
    painScore: 3,
    colorSvg: `
      <!-- Wave background dome -->
      <path d="M15 75 C15 40, 50 30, 85 75" fill="none" stroke="#FFA000" stroke-width="2" />
      <path d="M15 75 L85 75 C70 50, 30 50, 15 75 Z" fill="#E0F7FA" />
      <!-- Wave water main -->
      <path d="M15 75 C30 70, 45 60, 55 45 C65 30, 52 18, 42 22 C32 25, 20 40, 15 55 C12 62, 10 70, 15 75 Z" fill="#0D47A1" stroke="#000" stroke-width="1.8" />
      <path d="M15 75 C25 72, 38 68, 48 55 C58 42, 48 28, 38 32 C28 35, 18 52, 15 75 Z" fill="#1976D2" />
      <!-- Wave foam details -->
      <path d="M38 22 C34 18, 25 15, 22 22 Q20 28, 28 26 Z" fill="#FFF" stroke="#000" stroke-width="1.5" />
      <path d="M48 18 C46 12, 38 8, 35 15 Q33 22, 41 20 Z" fill="#FFF" stroke="#000" stroke-width="1.5" />
      <path d="M55 24 C57 18, 52 10, 47 12 Q42 16, 48 20 Z" fill="#FFF" stroke="#000" stroke-width="1.5" />
      <!-- Little splash droplets -->
      <circle cx="22" cy="12" r="1.5" fill="#FFF" stroke="#000" stroke-width="0.8" />
      <circle cx="31" cy="6" r="1.8" fill="#FFF" stroke="#000" stroke-width="0.8" />
      <circle cx="44" cy="4" r="1.2" fill="#FFF" stroke="#000" stroke-width="0.8" />
      <circle cx="58" cy="10" r="1.5" fill="#FFF" stroke="#000" stroke-width="0.8" />
      <circle cx="68" cy="22" r="1.8" fill="#FFF" stroke="#000" stroke-width="0.8" />
    `,
    outlineSvg: `
      <!-- Wave outline -->
      <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M15 75 C15 40, 50 30, 85 75" stroke-dasharray="4 4" />
        <path d="M15 75 C30 70, 45 60, 55 45 C65 30, 52 18, 42 22 C32 25, 20 40, 15 55 Z" stroke-width="2.2" />
        <path d="M15 75 C25 72, 38 68, 48 55 C58 42, 48 28, 38 32 C28 35, 18 52, 15 75" stroke-width="1.8" />
        <!-- Foam fingers -->
        <path d="M38 22 C34 18, 25 15, 22 22 C20 28, 28 26, 32 24" />
        <path d="M48 18 C46 12, 38 8, 35 15 C33 22, 41 20, 44 20" />
        <path d="M55 24 C57 18, 52 10, 47 12 C42 16, 48 20, 51 22" />
        <!-- Splash dots -->
        <circle cx="22" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="31" cy="6" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="44" cy="4" r="1" fill="currentColor" stroke="none" />
        <circle cx="58" cy="10" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="68" cy="22" r="1.5" fill="currentColor" stroke="none" />
      </g>
    `
  },
  {
    id: 'barbed-wire-heart',
    title: 'Barbed Wire Heart',
    category: 'Gothic & Dark',
    difficulty: 'Medium',
    sizeInches: 4,
    painScore: 3,
    colorSvg: `
      <!-- Gothic Barbed Wire Heart - Gunmetal grey and blood red drips -->
      <g stroke="#000" stroke-width="1.8" fill="none" stroke-linejoin="round">
        <!-- Main heart track -->
        <path d="M50 82 C50 82, 18 52, 18 35 C18 20, 32 15, 50 32 C68 15, 82 20, 82 35 C82 52, 50 82, 50 82 Z" stroke="#37474F" stroke-width="3" />
        <!-- Intertwined wire wire -->
        <path d="M50 78 C50 78, 22 50, 22 36 C22 24, 34 20, 50 34 C66 20, 78 24, 78 36 C78 50, 50 78, 50 78 Z" stroke="#78909C" stroke-width="1.5" />
        
        <!-- Barbed spikes -->
        <!-- Top middle -->
        <path d="M50 32 L46 25 M50 32 L54 26" stroke="#37474F" stroke-width="2" />
        <path d="M48 31 L53 36" stroke="#37474F" stroke-width="2" />
        <!-- Left curve -->
        <path d="M26 26 L20 22 M26 26 L23 34 M25 29 L31 24" stroke="#37474F" stroke-width="2" />
        <!-- Right curve -->
        <path d="M74 26 L80 22 M74 26 L77 34 M75 29 L69 24" stroke="#37474F" stroke-width="2" />
        <!-- Left center -->
        <path d="M18 42 L10 40 M18 42 L15 48 M16 45 L22 41" stroke="#37474F" stroke-width="2" />
        <!-- Right center -->
        <path d="M82 42 L90 40 M82 42 L85 48 M84 45 L78 41" stroke="#37474F" stroke-width="2" />
        <!-- Bottom left -->
        <path d="M34 65 L28 72 M34 65 L38 71" stroke="#37474F" stroke-width="2" />
        <!-- Bottom right -->
        <path d="M66 65 L72 72 M66 65 L62 71" stroke="#37474F" stroke-width="2" />
        
        <!-- Blood drops -->
        <path d="M34 67 Q32 75 34 77 Q36 75 34 67" fill="#D32F2F" stroke="#000" stroke-width="1" />
        <path d="M82 45 Q80 53 82 55 Q84 53 82 45" fill="#D32F2F" stroke="#000" stroke-width="1" />
      </g>
    `,
    outlineSvg: `
      <!-- Gothic Barbed Wire Heart Outline -->
      <g stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <!-- Main heart strands -->
        <path d="M50 82 C50 82, 18 52, 18 35 C18 20, 32 15, 50 32 C68 15, 82 20, 82 35 C82 52, 50 82, 50 82 Z" stroke-width="2.5" />
        <path d="M50 78 C50 78, 22 50, 22 36 C22 24, 34 20, 50 34 C66 20, 78 24, 78 36 C78 50, 50 78, 50 78 Z" stroke-width="1.2" />
        
        <!-- Spikes -->
        <path d="M50 32 L46 25 M50 32 L54 26 M48 31 L53 36" />
        <path d="M26 26 L20 22 M26 26 L23 34 M25 29 L31 24" />
        <path d="M74 26 L80 22 M74 26 L77 34 M75 29 L69 24" />
        <path d="M18 42 L10 40 M18 42 L15 48 M16 45 L22 41" />
        <path d="M82 42 L90 40 M82 42 L85 48 M84 45 L78 41" />
        <path d="M34 65 L28 72 M34 65 L38 71" />
        <path d="M66 65 L72 72 M66 65 L62 71" />
        <!-- Blood drop outline -->
        <path d="M34 67 Q32 75 34 77 Q36 75 34 67" stroke-width="1.5" />
      </g>
    `
  },
  {
    id: 'panther-head',
    title: 'Snarling Panther',
    category: 'Traditional',
    difficulty: 'Detailed',
    sizeInches: 5.5,
    painScore: 3.5,
    colorSvg: `
      <!-- Snarling Black Panther head with red mouth and yellow eyes -->
      <g stroke="#000" stroke-width="1.8" stroke-linejoin="round">
        <!-- Main Head Shape -->
        <path d="M22 40 C18 20, 40 10, 50 20 C60 10, 82 20, 78 40 C75 55, 68 62, 50 75 C32 62, 25 55, 22 40 Z" fill="#212121" />
        
        <!-- Ears -->
        <path d="M25 22 L15 12 L22 28 Z" fill="#212121" />
        <path d="M22 20 L16 14 L20 24 Z" fill="#FF8A80" />
        <path d="M75 22 L85 12 L78 28 Z" fill="#212121" />
        <path d="M78 20 L84 14 L80 24 Z" fill="#FF8A80" />
        
        <!-- Snout / Nose -->
        <path d="M45 42 Q50 35 55 42 L50 48 Z" fill="#D32F2F" />
        <!-- Nose bridge wrinkles -->
        <path d="M46 36 Q50 33 54 36" fill="none" stroke="#FFF" stroke-width="1.5" />
        <path d="M48 39 Q50 36 52 39" fill="none" stroke="#FFF" stroke-width="1.5" />
        
        <!-- Eyes -->
        <polygon points="34,30 42,32 38,26" fill="#FFEB3B" />
        <circle cx="38" cy="29" r="1" fill="#000" />
        <polygon points="66,30 58,32 62,26" fill="#FFEB3B" />
        <circle cx="62" cy="29" r="1" fill="#000" />
        
        <!-- Mouth / Fangs -->
        <!-- Open jaw red inside -->
        <path d="M30 50 C38 48, 62 48, 70 50 C65 65, 35 65, 30 50 Z" fill="#C62828" />
        <!-- Top Fangs -->
        <polygon points="36,49 39,56 42,49" fill="#FFF" />
        <polygon points="64,49 61,56 58,49" fill="#FFF" />
        <path d="M46 49 L48 52 L50 49 L52 52 L54 49" fill="none" stroke="#FFF" stroke-width="1.5" />
        <!-- Bottom Fangs -->
        <polygon points="38,60 41,53 44,60" fill="#FFF" />
        <polygon points="62,60 59,53 56,60" fill="#FFF" />
        
        <!-- Whiskers & fur highlights -->
        <path d="M26 44 L12 45 M26 48 L14 51" stroke="#FFF" stroke-width="1.5" stroke-linecap="round" />
        <path d="M74 44 L88 45 M74 48 L86 51" stroke="#FFF" stroke-width="1.5" stroke-linecap="round" />
        <path d="M34 20 Q28 28 32 34" fill="none" stroke="#424242" stroke-width="2.5" />
        <path d="M66 20 Q72 28 68 34" fill="none" stroke="#424242" stroke-width="2.5" />
      </g>
    `,
    outlineSvg: `
      <!--Snarling Panther Outline -->
      <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M22 40 C18 20, 40 10, 50 20 C60 10, 82 20, 78 40 C75 55, 68 62, 50 75 C32 62, 25 55, 22 40 Z" />
        <!-- Ears -->
        <path d="M25 22 L15 12 L22 28 M16 14 L20 24" />
        <path d="M75 22 L85 12 L78 28 M84 14 L80 24" />
        <!-- Nose -->
        <path d="M45 42 Q50 35 55 42 L50 48 Z" />
        <path d="M46 36 Q50 33 54 36 M48 39 Q50 36 52 39" />
        <!-- Eyes -->
        <polygon points="34,30 42,32 38,26" />
        <circle cx="38" cy="29" r="0.8" fill="currentColor" />
        <polygon points="66,30 58,32 62,26" />
        <circle cx="62" cy="29" r="0.8" fill="currentColor" />
        <!-- Mouth -->
        <path d="M30 50 C38 48, 62 48, 70 50 C65 65, 35 65, 30 50 Z" />
        <!-- Fangs -->
        <polygon points="36,49 39,56 42,49" />
        <polygon points="64,49 61,56 58,49" />
        <polygon points="38,60 41,53 44,60" />
        <polygon points="62,60 59,53 56,60" />
        <!-- Whiskers -->
        <path d="M25 44 L12 45 M25 48 L14 51 M75 44 L88 45 M75 48 L86 51" stroke-width="1.8" />
      </g>
    `
  },
  {
    id: 'minimalist-crescent',
    title: 'Minimalist Crescent Flower',
    category: 'Minimalist',
    difficulty: 'Simple',
    sizeInches: 3,
    painScore: 1.5,
    colorSvg: `
      <!-- Elegant floral crescent moon in soft pink and gold -->
      <g stroke="#000" stroke-width="1.2" fill="none">
        <path d="M65 30 C45 30, 32 45, 32 62 C32 75, 42 85, 55 88 C44 84, 38 74, 38 62 C38 50, 48 38, 65 38 Z" fill="#FFE082" />
        <!-- Stem wrapping around moon -->
        <path d="M32 65 Q45 80 62 82" stroke="#2E7D32" stroke-width="1.5" stroke-linecap="round" />
        <!-- Tiny Pink Blossom 1 -->
        <path d="M50 78 C47 75, 45 80, 50 82 C55 80, 53 75, 50 78 Z" fill="#FF8A80" />
        <circle cx="50" cy="79.5" r="1" fill="#FFF" />
        <!-- Tiny Pink Blossom 2 -->
        <path d="M60 82 C58 79, 57 84, 60 86 C63 84, 62 79, 60 82 Z" fill="#FF8A80" />
        <!-- Delicate leaves -->
        <path d="M42 71 C38 72, 38 68, 42 71 Z" fill="#81C784" />
        <path d="M55 81 C57 84, 53 84, 55 81 Z" fill="#81C784" />
        <!-- Fine dotted line sparkles -->
        <path d="M60 40 L60 36 M60 40 L64 40" stroke="#000" stroke-width="1" />
        <circle cx="52" cy="48" r="1.5" fill="#FFE082" />
        <circle cx="48" cy="56" r="0.8" fill="#FFE082" />
      </g>
    `,
    outlineSvg: `
      <!-- Clean Fine-Line floral crescent -->
      <g stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round">
        <path d="M65 30 C45 30, 32 45, 32 62 C32 75, 42 85, 55 88 C44 84, 38 74, 38 62 C38 50, 48 38, 65 38" />
        <!-- Stem -->
        <path d="M32 65 Q45 80 62 82" stroke-width="1.5" />
        <!-- Blossom outline -->
        <circle cx="50" cy="78" r="3.5" />
        <circle cx="60" cy="82" r="3.5" />
        <!-- Leaves -->
        <path d="M42 72 Q38 70 41 75" />
        <path d="M55 81 Q52 83 56 85" />
        <!-- Sparkles -->
        <path d="M60 38 L60 33 M58 35 L63 35" stroke-width="1.2" />
        <circle cx="52" cy="48" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="48" cy="56" r="0.8" fill="currentColor" stroke="none" />
      </g>
    `
  }
];
