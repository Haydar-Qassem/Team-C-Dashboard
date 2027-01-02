import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import MaskedIcon from "../masked-icon";
import { sizes, variants } from "../Button/styles";
import { Wrapper } from "./styles";

const R = 64.5;
const K = R * 0.5523;
const REST_GAP = 117.5;
const SHIFT = 35;
const WAIST = 48.5;
const SPLIT = 0.6;
const DURATION = 600;

const ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);

const mix = (a, b, t) => a + (b - a) * t;

function shapePath(e, c1) {
  const d = REST_GAP + SHIFT * e;
  const c2 = c1 + d;
  const mid = c1 + d / 2;
  const a = d * 0.24;
  const b = d * 0.136;

  if (e < SPLIT) {
    const h = WAIST * (1 - (e / SPLIT) ** 2);
    const top = R - h;
    const bottom = R + h;

    return `M${R} 0H${c1}
      C${c1 + a} 0 ${mid - b} ${top} ${mid} ${top}
      C${mid + b} ${top} ${c2 - a} 0 ${c2} 0
      A${R} ${R} 0 0 1 ${c2} 129
      C${c2 - a} 129 ${mid + b} ${bottom} ${mid} ${bottom}
      C${mid - b} ${bottom} ${c1 + a} 129 ${c1} 129
      H${R}A${R} ${R} 0 0 1 ${R} 0Z`;
  }

  const s = (e - SPLIT) / (1 - SPLIT);
  const x1 = mix(a, K, s);
  const x2 = mix(d / 2 - b, R, s);
  const y2 = mix(R, R - K, s);
  const x3 = mix(d / 2, R, s);

  const pill = `M${R} 0H${c1}
    C${c1 + x1} 0 ${c1 + x2} ${y2} ${c1 + x3} ${R}
    C${c1 + x2} ${129 - y2} ${c1 + x1} 129 ${c1} 129
    H${R}A${R} ${R} 0 0 1 ${R} 0Z`;

  const circle = `M${c2} 0A${R} ${R} 0 0 1 ${c2} 129
    C${c2 - x1} 129 ${c2 - x2} ${129 - y2} ${c2 - x3} ${R}
    C${c2 - x2} ${y2} ${c2 - x1} 0 ${c2} 0Z`;

  return pill + circle;
}

function DefaultArrow() {
  return (
    <svg viewBox="0 0 34 34" aria-hidden="true">
      <path
        d="M2 17H32M17 2L32 17L17 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LiquidArrowButton({
  label,
  icon,
  variant = "primary",
  size = "large",
  loading = false,
  disabled = false,
  fullWidth = false,
  rotateIconOnHover = false,
  type = "button",
  onClick,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pillWidth, setPillWidth] = useState(469);

  const progress = useRef(0);
  const textRef = useRef(null);
  const pathRef = useRef(null);
  const arrowRef = useRef(null);
  const iconRef = useRef(null);

  const look = variants[variant] || variants.primary;
  const dims = sizes[size] || sizes.large;

  const height = parseFloat(dims.height);
  const unit = 129 / height;

  const fontSize = parseFloat(dims.fontSize) * unit;
  const padding = parseFloat(dims.padding.split(" ")[1]) * unit;
  const iconSize = parseFloat(dims.iconSize) * unit;

  const customIcon = icon !== undefined && icon !== null;

  const fill = variant === "ghost" ? "var(--ink-100)" : look.background;

  const stroke =
    look.border === "none" ? "none" : look.border.split(" solid ")[1];

  const c1 = pillWidth - R;
  const width = pillWidth + REST_GAP + SHIFT;

  const active = hovered || focused || loading;

  const draw = useCallback(() => {
    const e = ease(progress.current);
    const center = c1 + REST_GAP + SHIFT * e;

    pathRef.current?.setAttribute("d", shapePath(e, c1));

    if (!customIcon) {
      arrowRef.current?.setAttribute(
        "transform",
        `translate(${center} ${R}) rotate(${-45 * (1 - e)})`,
      );
    }

    iconRef.current?.setAttribute("x", center - 32);
  }, [c1, customIcon]);

  // Measure label width
  useLayoutEffect(() => {
    let cancelled = false;

    const measure = () => {
      const length = textRef.current?.getComputedTextLength();

      if (length && !cancelled) {
        setPillWidth(Math.max(length + padding * 2, 200));
      }
    };

    measure();
    document.fonts?.ready.then(measure);

    return () => {
      cancelled = true;
    };
  }, [label, fontSize, padding]);

  useLayoutEffect(draw, [draw]);

  // Liquid morph animation
  useEffect(() => {
    const target = active ? 1 : 0;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frame;
    let last = performance.now();

    const tick = (now) => {
      const step = reduced ? 1 : Math.max(now - last, 0) / DURATION;

      last = now;

      progress.current =
        target === 1
          ? Math.min(progress.current + step, 1)
          : Math.max(progress.current - step, 0);

      draw();

      if (progress.current !== target) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [active, draw]);

  return (
    <Wrapper
      {...props}
      type={type}
      disabled={disabled || loading}
      $height={dims.height}
      $fullWidth={fullWidth}
      $rotateIconOnHover={rotateIconOnHover}
      aria-label={label}
      aria-busy={loading}
      onClick={onClick}
      onPointerEnter={(event) => {
        setHovered(true);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        setHovered(false);
        onPointerLeave?.(event);
      }}
      onFocus={(event) => {
        setFocused(event.currentTarget.matches(":focus-visible"));
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
    >
      <svg
        viewBox={`0 0 ${width} 129`}
        style={{ aspectRatio: `${width} / 129` }}
        aria-hidden="true"
      >
        <g className="mirror" style={{ "--width": `${width}px` }}>
          <path ref={pathRef} className="shape" style={{ fill, stroke }} />

          {customIcon ? (
            <foreignObject
              ref={iconRef}
              x={c1 + REST_GAP - 32}
              y={R - 32}
              width="64"
              height="64"
              className="icon-slot"
            >
              <div
                xmlns="http://www.w3.org/1999/xhtml"
                className="icon-content"
                style={{
                  "--icon-size": `${iconSize}px`,
                  color: look.color,
                }}
              >
                <div className={`icon-motion ${loading ? "is-loading" : ""}`}>
                  {typeof icon === "string" ? (
                    <MaskedIcon src={icon} size={iconSize} color={look.color} />
                  ) : (
                    icon
                  )}
                </div>
              </div>
            </foreignObject>
          ) : (
            <g ref={arrowRef}>
              <DefaultArrow />
            </g>
          )}
        </g>

        <text
          ref={textRef}
          className="label"
          style={{
            "--offset": `${width - pillWidth}px`,
            fill: look.color,
            fontSize: `${fontSize}px`,
            fontWeight: dims.fontWeight,
          }}
          x={pillWidth / 2}
          y={R}
          dominantBaseline="central"
          textAnchor="middle"
        >
          {label}
        </text>
      </svg>
    </Wrapper>
  );
}
