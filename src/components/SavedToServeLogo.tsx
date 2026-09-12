import React from "react";

interface SavedToServeLogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
  textClassName?: string;
  animated?: boolean;
  useImageTag?: boolean;
}

/**
 * SAVED TO SERVE - Exact Official Logo
 * Pure vector representation matching the official organization identity from screen.jpg:
 * - Clean circular badge on white
 * - Three interconnected human figures of hope & restoration:
 *   Left figure in warm earth brown with arm raised
 *   Center figure in warm earth brown standing tall in guidance
 *   Right figure in vibrant green with arm raised
 * - Embracing cradle crescent swoosh at base
 * - Exact uppercase "SAVED TO SERVE" typography
 */
export const SavedToServeLogo: React.FC<SavedToServeLogoProps> = ({
  className = "w-11 h-11",
  size,
  showText = false,
  textClassName = "",
  animated = false,
  useImageTag = false,
}) => {
  return (
    <div
      className={`inline-flex ${showText ? "flex-col items-center" : "items-center justify-center"} ${className}`}
      style={size ? { width: size, height: size } : undefined}
    >
      {useImageTag ? (
        <img
          src="/saved-to-serve-logo.svg"
          alt="SAVED TO SERVE Official Logo"
          className={`w-full h-full object-contain rounded-full transition-transform duration-300 ${
            animated ? "hover:scale-105" : ""
          }`}
          loading="eager"
        />
      ) : (
        <svg
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full rounded-full transition-transform duration-300 select-none ${
            animated ? "hover:scale-105" : ""
          }`}
          aria-label="SAVED TO SERVE Official Logo"
        >
          {/* Clean White Circular Badge with delicate subtle border */}
          <circle cx="250" cy="250" r="244" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />

          <g id="emblem-and-text" transform="translate(0, 5)">
            {/* ==================== BASE CRADLE / SWOOSH ==================== */}
            <path
              d="M 154 278 C 188 316, 312 316, 346 278 C 348 275, 351 277, 349 281 C 313 328, 187 328, 151 281 C 149 277, 152 275, 154 278 Z"
              fill="#5A351B"
            />

            {/* ==================== LEFT FIGURE (BROWN) ==================== */}
            {/* Head */}
            <circle cx="194" cy="208" r="13.5" fill="#5A351B" />
            {/* Upward outer reaching arm */}
            <path
              d="M 144 182 C 148 189, 168 214, 184 230 C 190 236, 196 238, 202 241 C 197 243, 190 241, 182 234 C 166 220, 151 198, 144 182 Z"
              fill="#5A351B"
            />
            {/* Body and inner curve */}
            <path
              d="M 193 226 C 198 226, 205 233, 210 244 C 218 258, 224 282, 226 300 C 223 300, 218 285, 211 270 C 204 254, 195 240, 190 233 C 188 230, 190 226, 193 226 Z"
              fill="#5A351B"
            />
            {/* Left to center linking arm */}
            <path
              d="M 200 233 C 210 227, 226 224, 238 231 C 240 232, 238 235, 235 235 C 225 231, 211 232, 203 238 Z"
              fill="#5A351B"
            />

            {/* ==================== CENTER FIGURE (BROWN) ==================== */}
            {/* Head (Tallest) */}
            <circle cx="250" cy="170" r="16" fill="#5A351B" />
            {/* Central upright torso */}
            <path
              d="M 246 195 C 246 191, 254 191, 254 195 C 255 222, 255 258, 252 304 C 250 306, 248 306, 248 304 C 245 258, 245 222, 246 195 Z"
              fill="#5A351B"
            />
            {/* Arching wings/arms */}
            <path
              d="M 248 206 C 231 197, 212 197, 199 202 C 195 204, 195 199, 199 197 C 214 190, 234 192, 250 201 Z"
              fill="#5A351B"
            />
            <path
              d="M 252 206 C 269 197, 288 197, 301 202 C 305 204, 305 199, 301 197 C 286 190, 266 192, 250 201 Z"
              fill="#5A351B"
            />

            {/* ==================== RIGHT FIGURE (GREEN) ==================== */}
            {/* Head */}
            <circle cx="306" cy="208" r="13.5" fill="#2EB142" />
            {/* Upward outer reaching arm */}
            <path
              d="M 356 182 C 352 189, 332 214, 316 230 C 310 236, 304 238, 298 241 C 303 243, 310 241, 318 234 C 334 220, 349 198, 356 182 Z"
              fill="#2EB142"
            />
            {/* Body and inner curve */}
            <path
              d="M 307 226 C 302 226, 295 233, 290 244 C 282 258, 276 282, 274 300 C 277 300, 282 285, 289 270 C 296 254, 305 240, 310 233 C 312 230, 310 226, 307 226 Z"
              fill="#2EB142"
            />
            {/* Right to center linking arm */}
            <path
              d="M 300 233 C 290 227, 274 224, 262 231 C 260 232, 262 235, 265 235 C 275 231, 289 232, 297 238 Z"
              fill="#2EB142"
            />

            {/* ==================== EXACT TYPOGRAPHY: SAVED TO SERVE ==================== */}
            <text
              x="250"
              y="366"
              textAnchor="middle"
              fill="#5A351B"
              fontFamily="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
              fontSize="29"
              fontWeight="900"
              letterSpacing="0.13em"
            >
              SAVED TO SERVE
            </text>
          </g>
        </svg>
      )}

      {showText && (
        <span
          className={`font-serif font-bold text-sm tracking-tight text-emerald-headings dark:text-ivory mt-1 ${textClassName}`}
        >
          SAVED TO SERVE
        </span>
      )}
    </div>
  );
};

export default SavedToServeLogo;
