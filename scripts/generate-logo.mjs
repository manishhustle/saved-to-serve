import fs from "fs";
import { execSync } from "child_process";

// 1. Read PermanentMarker TTF and base64 encode it
const fontBuffer = fs.readFileSync("/tmp/PermanentMarker.ttf");
const fontBase64 = fontBuffer.toString("base64");

// 2. Build the SVG with exact visual identity and embedded base64 font
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <style>
      @font-face {
        font-family: 'Permanent Marker';
        src: url('data:font/ttf;base64,${fontBase64}') format('truetype');
        font-weight: normal;
        font-style: normal;
      }
      .logo-title {
        font-family: 'Permanent Marker', cursive, sans-serif;
        font-size: 34px;
        fill: #6B3F21;
        letter-spacing: 0.06em;
      }
    </style>
  </defs>

  <!-- Clean Pure White Canvas -->
  <rect width="500" height="500" fill="#FFFFFF"/>

  <g id="saved-to-serve-logo-group" transform="translate(0, 10)">
    <!-- ======================================================== -->
    <!-- 1. CENTER FIGURE: UPWARD GREEN WINGS / SPREAD ARMS       -->
    <!-- ======================================================== -->
    <!-- Left Wing (Green) reaching up and out to top-left -->
    <path
      d="M 248 168 
         C 236 150, 214 130, 188 118 
         C 185 116, 187 114, 191 115 
         C 216 124, 240 144, 250 164 Z"
      fill="#1EB348"
    />
    <!-- Right Wing (Green) reaching up and out to top-right -->
    <path
      d="M 252 168 
         C 264 150, 286 130, 312 118 
         C 315 116, 313 114, 309 115 
         C 284 124, 260 144, 250 164 Z"
      fill="#1EB348"
    />

    <!-- ======================================================== -->
    <!-- 2. CENTER FIGURE: HEAD (WARM EARTH BROWN)                -->
    <!-- ======================================================== -->
    <circle cx="250" cy="126" r="14" fill="#6B3F21" />

    <!-- ======================================================== -->
    <!-- 3. LEFT FIGURE (WARM EARTH BROWN)                        -->
    <!-- ======================================================== -->
    <!-- Head -->
    <circle cx="214" cy="158" r="11" fill="#6B3F21" />

    <!-- Left Arm reaching upward/outward to left -->
    <path
      d="M 205 170 
         C 190 158, 174 150, 156 144 
         C 153 143, 154 140, 158 141 
         C 178 148, 194 160, 208 173 Z"
      fill="#6B3F21"
    />

    <!-- Left Body Curve (sweeps down and right to center base) -->
    <path
      d="M 206 172 
         C 198 190, 199 214, 217 238 
         C 224 247, 233 254, 243 256 
         C 238 253, 231 244, 227 234 
         C 217 211, 216 190, 224 177 
         C 218 174, 211 173, 206 172 Z"
      fill="#6B3F21"
    />

    <!-- ======================================================== -->
    <!-- 4. RIGHT FIGURE (VIBRANT GREEN)                          -->
    <!-- ======================================================== -->
    <!-- Head (Vibrant Green) -->
    <circle cx="286" cy="158" r="11" fill="#1EB348" />

    <!-- Right Arm reaching upward/outward to right -->
    <path
      d="M 295 170 
         C 310 158, 326 150, 344 144 
         C 347 143, 346 140, 342 141 
         C 322 148, 306 160, 292 173 Z"
      fill="#1EB348"
    />

    <!-- Right Body Curve (sweeps down and left to center base) -->
    <path
      d="M 294 172 
         C 302 190, 301 214, 283 238 
         C 276 247, 267 254, 257 256 
         C 262 253, 269 244, 273 234 
         C 283 211, 284 190, 276 177 
         C 282 176, 289 175, 294 172 Z"
      fill="#1EB348"
    />

    <!-- Central Torso linking brown head down into center -->
    <path
      d="M 248.5 144 C 248.5 180, 248 215, 250 252 C 252 215, 251.5 180, 251.5 144 Z"
      fill="#6B3F21"
      stroke="#6B3F21"
      stroke-width="3"
    />

    <!-- ======================================================== -->
    <!-- 5. BASE ELLIPTICAL CRADLE / RING (BROWN)                 -->
    <!-- ======================================================== -->
    <path
      d="M 152 226 
         C 144 246, 180 270, 250 271 
         C 320 270, 356 246, 348 226 
         C 345 220, 332 212, 312 206 
         C 309 205, 309 207, 312 208 
         C 334 217, 350 230, 343 241 
         C 328 262, 288 266, 250 266 
         C 212 266, 172 262, 157 241 
         C 150 230, 166 217, 188 208 
         C 191 207, 191 205, 188 206 
         C 168 212, 155 220, 152 226 Z"
      fill="#6B3F21"
    />

    <!-- ======================================================== -->
    <!-- 6. TYPOGRAPHY: EXACT "SAVED TO SERVE" IN PERMANENT MARKER -->
    <!-- ======================================================== -->
    <text
      x="250"
      y="320"
      text-anchor="middle"
      class="logo-title"
    >SAVED TO SERVE</text>

    <!-- ======================================================== -->
    <!-- 7. DYNAMIC GREEN BRUSH UNDERLINES                        -->
    <!-- ======================================================== -->
    <!-- Primary Green Underline -->
    <path
      d="M 152 342 
         C 190 336, 240 333, 296 334 
         C 328 335, 354 337, 372 339 
         C 358 342, 322 344, 286 344 
         C 226 344, 178 343, 152 342 Z"
      fill="#1EB348"
    />

    <!-- Secondary Accent Green Underline (Shorter stroke below) -->
    <path
      d="M 222 350 
         C 255 348, 290 348, 342 350 
         C 322 353, 286 353, 248 352 
         C 234 352, 226 351, 222 350 Z"
      fill="#1EB348"
    />
  </g>
</svg>`;

fs.writeFileSync("public/saved-to-serve-logo.svg", svg);
console.log("Written SVG with embedded font");

// 3. Render directly using ImageMagick and sharp
// First compose SVG onto high-res canvas with fontconfig
execSync(`convert -background white -font /tmp/PermanentMarker.ttf -density 300 public/saved-to-serve-logo.svg -resize 512x512 public/logo.png`);
execSync(`convert public/logo.png -quality 95 public/saved-to-serve-logo.jpg`);
console.log("Successfully rendered public/logo.png and public/saved-to-serve-logo.jpg");
