export interface BodyTemplate {
  id: string;
  name: string;
  category: 'Torso' | 'Arms' | 'Legs' | 'Hands';
  description: string;
  painLevel: number; // 1-5 scale
  canvasWidth: number; // reference canvas size
  canvasHeight: number;
  // A function that returns the SVG path elements and shading
  render: (skinColor: string, outlineColor: string, shadowColor: string) => string;
  // Suggested dimensions for tattoo placement
  suggestedWidth: number;
}

export const bodyTemplates: BodyTemplate[] = [
  {
    id: 'back',
    name: 'Full Back',
    category: 'Torso',
    description: 'A large flat canvas, perfect for detailed murals and large-scale compositions.',
    painLevel: 3, // Spine and lower back hurt, shoulder blades moderate
    canvasWidth: 500,
    canvasHeight: 600,
    suggestedWidth: 260,
    render: (skinColor, outlineColor, shadowColor) => `
      <g>
        <!-- Outer skin area background -->
        <rect width="500" height="600" fill="${skinColor}" />
        
        <!-- Depth shadowing on side torso -->
        <path d="M 0 0 L 120 0 C 130 100, 140 250, 150 400 C 155 480, 145 550, 130 600 L 0 600 Z" fill="${shadowColor}" opacity="0.12" />
        <path d="M 500 0 L 380 0 C 370 100, 360 250, 350 400 C 345 480, 355 550, 370 600 L 500 600 Z" fill="${shadowColor}" opacity="0.12" />
        
        <!-- Back Torso Outline & Silhouette -->
        <!-- Shoulder, Neck, Spine, Shoulder Blades, Waist, Hips -->
        <path d="M 160,100 
                 C 170,100 185,115 250,115 
                 C 315,115 330,100 340,100 
                 C 365,100 395,115 410,130 
                 C 435,160 440,220 425,320 
                 C 410,400 390,480 375,540 
                 C 365,580 355,600 355,600 
                 L 145,600 
                 C 145,600 135,580 125,540 
                 C 110,480 90,400 75,320 
                 C 60,220 65,160 90,130 
                 C 105,115 135,100 160,100 Z" 
              fill="${skinColor}" 
              stroke="${outlineColor}" 
              stroke-width="3" 
              stroke-linejoin="round" />
              
        <!-- Anatomy Details / Spine -->
        <path d="M 250,115 L 250,560" stroke="${outlineColor}" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.35" />
        
        <!-- Shoulder Blades -->
        <path d="M 130,170 C 170,180 200,200 220,240" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.25" />
        <path d="M 370,170 C 330,180 300,200 280,240" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.25" />
        
        <!-- Waist Contours -->
        <path d="M 112,380 C 135,420 145,470 142,520" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.2" />
        <path d="M 388,380 C 365,420 355,470 358,520" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.2" />
        
        <!-- Neck base -->
        <path d="M 210,105 C 230,112 270,112 290,105" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.3" />
        
        <!-- Shadows for realistic roundness -->
        <path d="M 90,130 C 105,115 135,100 160,100 C 170,100 185,115 250,115 C 315,115 330,100 340,100 C 365,100 395,115 410,130 C 425,145 425,180 400,200 C 370,220 330,220 250,220 C 170,220 130,220 100,200 C 75,180 75,145 90,130 Z" fill="${shadowColor}" opacity="0.06" />
        <path d="M 75,320 C 90,400 110,480 125,540 C 115,540 100,500 85,420 C 70,360 65,330 75,320 Z" fill="${shadowColor}" opacity="0.15" />
        <path d="M 425,320 C 410,400 390,480 375,540 C 385,540 400,500 415,420 C 430,360 435,330 425,320 Z" fill="${shadowColor}" opacity="0.15" />
      </g>
    `
  },
  {
    id: 'forearm',
    name: 'Forearm (Inner)',
    category: 'Arms',
    description: 'Highly visible, ideal for scripts, fine-line, and geometric designs.',
    painLevel: 2, // Low-moderate pain, except near the elbow crease or wrist
    canvasWidth: 500,
    canvasHeight: 600,
    suggestedWidth: 150,
    render: (skinColor, outlineColor, shadowColor) => `
      <g>
        <rect width="500" height="600" fill="${skinColor}" />
        
        <!-- Lateral shadowing for 3D arm roundness -->
        <path d="M 0 0 L 160 0 C 170,150 180,450 190,600 L 0 600 Z" fill="${shadowColor}" opacity="0.1" />
        <path d="M 500 0 L 340 0 C 330,150 320,450 310,600 L 500 600 Z" fill="${shadowColor}" opacity="0.1" />
        
        <!-- Forearm Outline -->
        <path d="M 160,-20 
                 C 170,80 175,200 190,320 
                 C 205,420 215,500 215,540 
                 C 215,560 210,570 200,580 
                 L 300,580 
                 C 290,570 285,560 285,540 
                 C 285,500 295,420 310,320 
                 C 325,200 330,80 340,-20" 
              fill="${skinColor}" 
              stroke="${outlineColor}" 
              stroke-width="3" 
              stroke-linejoin="round" />
              
        <!-- Wrist tendon lines and muscle details -->
        <path d="M 215,540 C 235,530 265,530 285,540" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.3" />
        <path d="M 235,540 L 235,460" stroke="${outlineColor}" stroke-width="1.2" opacity="0.2" />
        <path d="M 265,540 L 265,460" stroke="${outlineColor}" stroke-width="1.2" opacity="0.2" />
        <path d="M 250,540 L 250,420" stroke="${outlineColor}" stroke-width="1" opacity="0.15" />
        
        <!-- Forearm Muscle Contours (Brachioradialis / Flexors) -->
        <path d="M 175,100 C 190,180 205,280 220,380" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.2" />
        <path d="M 325,100 C 310,180 295,280 280,380" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.2" />
        
        <!-- 3D Cylindrical Shading Overlays -->
        <path d="M 160,-20 C 170,80 175,200 190,320 C 205,420 215,500 215,540 L 235,540 C 235,500 220,400 205,300 C 195,200 190,80 180,-20 Z" fill="${shadowColor}" opacity="0.14" />
        <path d="M 340,-20 C 330,80 325,200 310,320 C 295,420 285,500 285,540 L 265,540 C 265,500 280,400 295,300 C 305,200 310,80 320,-20 Z" fill="${shadowColor}" opacity="0.14" />
        
        <!-- Elbow Crease at top -->
        <path d="M 190,20 C 220,35 280,35 310,20" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.3" />
      </g>
    `
  },
  {
    id: 'bicep',
    name: 'Outer Arm (Shoulder/Bicep)',
    category: 'Arms',
    description: 'Perfect for half-sleeves, traditional medallions, and bold portrait work.',
    painLevel: 2, // Generally low pain on the outer arm
    canvasWidth: 500,
    canvasHeight: 600,
    suggestedWidth: 170,
    render: (skinColor, outlineColor, shadowColor) => `
      <g>
        <rect width="500" height="600" fill="${skinColor}" />
        
        <!-- 3D lighting shadow -->
        <path d="M 0 0 L 150 0 C 145,150 135,400 160,600 L 0 600 Z" fill="${shadowColor}" opacity="0.12" />
        <path d="M 500 0 L 350 0 C 355,150 365,400 340,600 L 500 600 Z" fill="${shadowColor}" opacity="0.12" />
        
        <!-- Shoulder & Bicep Outline -->
        <path d="M 250,40 
                 C 210,40 165,50 145,90 
                 C 125,130 115,220 120,280 
                 C 125,330 135,390 140,430 
                 C 145,465 145,510 155,580 
                 L 345,580 
                 C 355,510 355,465 360,430 
                 C 365,390 375,330 380,280 
                 C 385,220 375,130 355,90 
                 C 335,50 290,40 250,40 Z" 
              fill="${skinColor}" 
              stroke="${outlineColor}" 
              stroke-width="3" 
              stroke-linejoin="round" />
              
        <!-- Deltoid / Shoulder Line -->
        <path d="M 145,90 C 180,120 250,130 320,120 M 355,90 C 320,120 250,130 180,120" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.25" />
        <path d="M 250,40 L 250,110" stroke="${outlineColor}" stroke-width="1.5" opacity="0.2" />
        
        <!-- Bicep contour -->
        <path d="M 125,240 C 150,280 155,340 150,380" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        <!-- Tricep/Outer curve -->
        <path d="M 375,240 C 350,280 345,340 350,380" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        
        <!-- Arm curvature shading -->
        <path d="M 145,90 C 125,130 115,220 120,280 C 125,330 135,390 140,430 C 145,465 145,510 155,580 L 195,580 C 185,510 180,450 175,410 C 170,370 160,320 155,270 C 150,220 155,160 170,125 Z" fill="${shadowColor}" opacity="0.15" />
        <path d="M 355,90 C 375,130 385,220 380,280 C 375,330 365,390 360,430 C 355,465 355,510 345,580 L 305,580 C 315,510 320,450 325,410 C 330,370 340,320 345,270 C 350,220 345,160 330,125 Z" fill="${shadowColor}" opacity="0.15" />
        
        <!-- Shoulder Roundness shadow -->
        <path d="M 250,40 C 210,40 165,50 145,90 C 160,115 200,125 250,125 C 300,125 340,115 355,90 C 335,50 290,40 250,40 Z" fill="${shadowColor}" opacity="0.08" />
      </g>
    `
  },
  {
    id: 'chest',
    name: 'Chest / Sternum',
    category: 'Torso',
    description: 'Perfect for bold symmetrical pieces, wings, collarbone scripts, or sternum designs.',
    painLevel: 4, // High pain, especially on the sternum (collarbone & rib bone areas)
    canvasWidth: 500,
    canvasHeight: 600,
    suggestedWidth: 240,
    render: (skinColor, outlineColor, shadowColor) => `
      <g>
        <rect width="500" height="600" fill="${skinColor}" />
        
        <!-- Shading outer canvas -->
        <path d="M 0 0 L 100 0 C 110,120 120,380 90,600 L 0 600 Z" fill="${shadowColor}" opacity="0.1" />
        <path d="M 500 0 L 400 0 C 390,120 380,380 410,600 L 500 600 Z" fill="${shadowColor}" opacity="0.1" />
        
        <!-- Torso Silhouette Front -->
        <path d="M 120,0 
                 C 140,50 170,70 250,70 
                 C 330,70 360,50 380,0 
                 C 410,20 440,70 455,110 
                 C 475,160 480,240 460,340 
                 C 440,420 420,500 405,580 
                 L 95,580 
                 C 80,500 60,420 40,340 
                 C 20,240 25,160 45,110 
                 C 60,70 90,20 120,0 Z" 
              fill="${skinColor}" 
              stroke="${outlineColor}" 
              stroke-width="3" 
              stroke-linejoin="round" />
              
        <!-- Collarbones -->
        <path d="M 125,40 C 160,75 200,85 240,85 M 375,40 C 340,75 300,85 260,85" fill="none" stroke="${outlineColor}" stroke-width="2.5" opacity="0.35" />
        
        <!-- Pectoral / Chest contours -->
        <path d="M 80,180 C 130,195 200,200 245,175 C 248,170 248,150 250,110" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.3" />
        <path d="M 420,180 C 370,195 300,200 255,175 C 252,170 252,150 250,110" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.3" />
        
        <!-- Sternum vertical line -->
        <path d="M 250,85 L 250,300" stroke="${outlineColor}" stroke-width="1.5" stroke-dasharray="2 4" opacity="0.25" />
        
        <!-- Sternum shading (indentation) -->
        <path d="M 235,100 Q 250,110 265,100 L 255,240 Q 250,250 245,240 Z" fill="${shadowColor}" opacity="0.08" />
        
        <!-- Rib Cage arcs -->
        <path d="M 120,240 C 150,285 200,305 240,300" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.15" />
        <path d="M 380,240 C 350,285 300,305 260,300" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.15" />
        
        <!-- Neck throat line -->
        <path d="M 215,0 C 220,30 230,45 250,45 C 270,45 280,30 285,0" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.35" />
        
        <!-- Outer lateral shading for rib cage curve -->
        <path d="M 45,110 C 25,160 20,240 40,340 C 60,420 80,500 95,580 L 135,580 C 120,500 100,425 80,345 C 60,250 65,170 85,125 Z" fill="${shadowColor}" opacity="0.14" />
        <path d="M 455,110 C 475,160 480,240 460,340 C 440,420 420,500 405,580 L 365,580 C 380,500 400,425 420,345 C 440,250 435,170 415,125 Z" fill="${shadowColor}" opacity="0.14" />
      </g>
    `
  },
  {
    id: 'hand',
    name: 'Hand (Top/Back)',
    category: 'Hands',
    description: 'Extremely visible, popular for bold roses, traditional icons, or geometric patterns.',
    painLevel: 5, // High pain: thin skin, lots of bones/nerves
    canvasWidth: 500,
    canvasHeight: 600,
    suggestedWidth: 140,
    render: (skinColor, outlineColor, shadowColor) => `
      <g>
        <rect width="500" height="600" fill="${skinColor}" />
        
        <!-- Lateral shadowing -->
        <path d="M 0 0 L 180 0 C 180,200 150,400 140,600 L 0 600 Z" fill="${shadowColor}" opacity="0.08" />
        <path d="M 500 0 L 320 0 C 320,200 350,400 360,600 L 500 600 Z" fill="${shadowColor}" opacity="0.08" />
        
        <!-- Hand and Wrist Silhouette -->
        <path d="M 195,600 
                 C 190,520 180,440 170,390 
                 C 155,340 150,310 155,270 
                 C 158,250 148,220 142,190 
                 C 136,155 140,145 152,145 
                 C 162,145 170,170 175,200 
                 C 178,215 180,225 180,225 
                 C 180,225 178,160 180,105 
                 C 181,60 188,50 198,50 
                 C 208,50 213,65 215,115 
                 C 217,145 220,200 220,200 
                 C 220,200 223,130 228,75 
                 C 231,30 240,20 250,20 
                 C 260,20 268,30 271,75 
                 C 276,130 279,200 279,200 
                 C 279,200 281,145 285,90 
                 C 287,55 294,45 304,45 
                 C 313,45 319,55 320,95 
                 C 321,145 321,215 321,215 
                 C 321,215 326,180 334,160 
                 C 342,140 354,140 357,155 
                 C 360,170 350,210 342,250 
                 C 330,300 325,340 327,390 
                 C 320,440 310,520 305,600 Z" 
              fill="${skinColor}" 
              stroke="${outlineColor}" 
              stroke-width="3" 
              stroke-linejoin="round" />
              
        <!-- Knuckle and Tendon Lines -->
        <!-- Wrist joint -->
        <path d="M 180,410 C 210,425 290,425 320,410" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.3" />
        
        <!-- Hand tendons -->
        <path d="M 195,400 L 195,245" stroke="${outlineColor}" stroke-width="1.2" opacity="0.18" />
        <path d="M 225,400 L 225,225" stroke="${outlineColor}" stroke-width="1.2" opacity="0.18" />
        <path d="M 275,400 L 275,225" stroke="${outlineColor}" stroke-width="1.2" opacity="0.18" />
        <path d="M 305,400 L 305,245" stroke="${outlineColor}" stroke-width="1.2" opacity="0.18" />
        
        <!-- Knuckles -->
        <circle cx="185" cy="225" r="7" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        <circle cx="218" cy="210" r="8" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        <circle cx="279" cy="210" r="8" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        <circle cx="316" cy="222" r="7" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        
        <!-- Finger crease details -->
        <path d="M 152,175 Q 160,180 168,175" fill="none" stroke="${outlineColor}" stroke-width="1.2" opacity="0.25" />
        <path d="M 190,120 Q 198,125 206,120" fill="none" stroke="${outlineColor}" stroke-width="1.2" opacity="0.25" />
        <path d="M 238,90 Q 250,96 262,90" fill="none" stroke="${outlineColor}" stroke-width="1.2" opacity="0.25" />
        <path d="M 289,105 Q 297,110 305,105" fill="none" stroke="${outlineColor}" stroke-width="1.2" opacity="0.25" />
        
        <!-- Shading for 3D hand back -->
        <path d="M 155,270 C 158,250 148,220 142,190 C 136,155 140,145 152,145 C 157,145 162,155 165,170 C 168,185 168,210 173,225 C 165,250 162,280 167,310 Z" fill="${shadowColor}" opacity="0.15" />
        <path d="M 357,155 C 360,170 350,210 342,250 C 330,300 325,340 327,390 L 315,395 C 310,345 315,305 326,255 C 336,215 342,185 342,165 Z" fill="${shadowColor}" opacity="0.15" />
      </g>
    `
  },
  {
    id: 'thigh',
    name: 'Thigh (Front/Outer)',
    category: 'Legs',
    description: 'A large, smooth canvas. Very versatile, accommodating huge statement designs.',
    painLevel: 2, // Moderate pain on outer thigh, high pain on inner thigh/knee
    canvasWidth: 500,
    canvasHeight: 600,
    suggestedWidth: 200,
    render: (skinColor, outlineColor, shadowColor) => `
      <g>
        <rect width="500" height="600" fill="${skinColor}" />
        
        <!-- Shadow borders -->
        <path d="M 0 0 L 110 0 C 110,150 120,400 90,600 L 0 600 Z" fill="${shadowColor}" opacity="0.12" />
        <path d="M 500 0 L 390 0 C 390,150 380,400 410,600 L 500 600 Z" fill="${shadowColor}" opacity="0.12" />
        
        <!-- Thigh Outline -->
        <path d="M 125,-50 
                 C 115,50 100,200 95,300 
                 C 90,400 95,480 120,530 
                 C 130,550 145,565 155,570 
                 L 345,570 
                 C 355,565 370,550 380,530 
                 C 405,480 410,400 405,300 
                 C 400,200 385,50 375,-50" 
              fill="${skinColor}" 
              stroke="${outlineColor}" 
              stroke-width="3" 
              stroke-linejoin="round" />
              
        <!-- Knee Cap outline at bottom -->
        <path d="M 180,560 C 200,545 300,545 320,560" fill="none" stroke="${outlineColor}" stroke-width="2.5" opacity="0.3" />
        <path d="M 210,568 C 220,558 280,558 290,568" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        
        <!-- Quadriceps Muscle lines -->
        <path d="M 130,120 C 170,180 200,250 220,380" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.2" />
        <path d="M 370,120 C 330,180 300,250 280,380" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.2" />
        <path d="M 250,50 L 250,220" stroke="${outlineColor}" stroke-width="1.2" stroke-dasharray="3 6" opacity="0.15" />
        
        <!-- Lateral shading for cylinder roundness -->
        <path d="M 95,300 C 90,400 95,480 120,530 C 130,550 145,565 155,570 L 195,570 C 180,550 160,530 145,480 C 130,420 125,320 135,300 Z" fill="${shadowColor}" opacity="0.15" />
        <path d="M 405,300 C 410,400 405,480 380,530 C 370,550 355,565 345,570 L 305,570 C 320,550 340,530 355,480 C 370,420 375,320 365,300 Z" fill="${shadowColor}" opacity="0.15" />
      </g>
    `
  },
  {
    id: 'ankle',
    name: 'Ankle / Foot',
    category: 'Legs',
    description: 'Great for wrap-around bands, micro-tattoos, quotes, or small floral details.',
    painLevel: 4, // High pain near the ankle bone, moderate on calf
    canvasWidth: 500,
    canvasHeight: 600,
    suggestedWidth: 130,
    render: (skinColor, outlineColor, shadowColor) => `
      <g>
        <rect width="500" height="600" fill="${skinColor}" />
        
        <!-- Shadow backgrounds -->
        <path d="M 0 0 L 200 0 C 190,150 160,350 150,600 L 0 600 Z" fill="${shadowColor}" opacity="0.08" />
        
        <!-- Lower Leg & Foot Silhouette -->
        <path d="M 180,-10 
                 C 185,120 190,260 190,320 
                 C 190,360 170,390 150,420 
                 C 130,450 110,480 115,520 
                 C 120,550 150,560 210,560 
                 C 290,560 360,560 390,550 
                 C 405,545 410,530 405,510 
                 C 395,470 340,430 310,410 
                 C 290,390 280,360 280,320 
                 C 280,260 285,120 290,-10" 
              fill="${skinColor}" 
              stroke="${outlineColor}" 
              stroke-width="3" 
              stroke-linejoin="round" />
              
        <!-- Ankle bone (Lateral Malleolus) detail -->
        <path d="M 175,440 C 185,455 200,455 210,445" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.3" />
        <path d="M 285,435 C 275,445 260,445 250,430" fill="none" stroke="${outlineColor}" stroke-width="2" opacity="0.3" />
        
        <!-- Achilles Tendon curve -->
        <path d="M 190,320 C 185,360 175,400 165,420" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        
        <!-- Top of Foot tendon lines -->
        <path d="M 280,415 L 350,520" stroke="${outlineColor}" stroke-width="1.2" opacity="0.18" />
        <path d="M 260,425 L 310,530" stroke="${outlineColor}" stroke-width="1.2" opacity="0.18" />
        <path d="M 240,435 L 270,540" stroke="${outlineColor}" stroke-width="1.2" opacity="0.18" />
        
        <!-- Heel / Foot sole details -->
        <path d="M 125,540 C 145,550 200,552 260,552 C 320,552 360,550 375,540" fill="none" stroke="${outlineColor}" stroke-width="1.5" opacity="0.25" />
        
        <!-- 3D Shading -->
        <path d="M 180,-10 C 185,120 190,260 190,320 C 190,360 170,390 150,420 L 180,425 C 205,395 215,360 215,320 C 215,260 210,120 205,-10 Z" fill="${shadowColor}" opacity="0.15" />
      </g>
    `
  }
];
