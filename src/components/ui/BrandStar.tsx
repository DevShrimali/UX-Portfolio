import { forwardRef } from "react";

const STAR_PATH =
  "M 152 70.059 L 201.539 20.519 L 235.48 54.461 L 185.941 104 L 256 104 L 256 152 L 185.941 152 L 235.48 201.539 L 201.539 235.48 L 152 185.941 L 152 256 L 104 256 L 104 185.941 L 54.46 235.48 L 20.52 201.539 L 70.059 152 L 0 152 L 0 104 L 70.059 104 L 20.519 54.46 L 54.461 20.52 L 104 70.059 L 104 0 L 152 0 Z";

type BrandStarProps = {
  className?: string;
  style?: React.CSSProperties;
  outlined?: boolean;
};

/**
 * Single source of truth for the DevUX 8-point brand asterisk mark.
 */
const BrandStar = forwardRef<SVGSVGElement, BrandStarProps>(function BrandStar(
  { className, style, outlined = false },
  ref
) {
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill={outlined ? "none" : "currentColor"}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d={STAR_PATH}
        fill={outlined ? "none" : "currentColor"}
        stroke={outlined ? "currentColor" : undefined}
        strokeWidth={outlined ? 8 : undefined}
        strokeLinejoin={outlined ? "round" : undefined}
      />
    </svg>
  );
});

export default BrandStar;
