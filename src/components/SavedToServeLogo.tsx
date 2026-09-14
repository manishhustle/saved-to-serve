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
 * Exact reproduction of official organization identity:
 * - Three human figures of restoration:
 *   Left figure in warm earth brown (#6B3F21) with arm raised
 *   Center figure with warm earth brown head (#6B3F21) and upward-reaching green wings/arms (#1FB84A)
 *   Right figure in vibrant green (#1FB84A) with arm raised
 * - Embracing cradle elliptical ring at base in earth brown
 * - Dynamic brush lettering "SAVED TO SERVE"
 * - Dynamic double green brush underlines (#1FB84A)
 */
export const SavedToServeLogo: React.FC<SavedToServeLogoProps> = ({
  className = "w-11 h-11",
  size,
  showText = false,
  textClassName = "",
  animated = false,
}) => {
  return (
    <div
      className={`inline-flex ${showText ? "flex-col items-center" : "items-center justify-center"} ${className}`}
      style={size ? { width: size, height: size } : undefined}
    >
      <img
        src="/saved-to-serve-logo.svg"
        alt="SAVED TO SERVE Official Logo"
        className={`w-full h-full object-contain rounded-full transition-transform duration-300 ${
          animated ? "hover:scale-105" : ""
        }`}
        loading="eager"
      />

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
