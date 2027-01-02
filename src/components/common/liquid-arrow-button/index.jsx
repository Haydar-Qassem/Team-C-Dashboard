import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { sizes, variants } from "../Button/styles";
import { Wrapper } from "./styles";

// الوحدات الداخلية مبنية على ارتفاع 129
const R = 64.5;
const K = R * 0.5523; // لرسم نصف دائرة بمنحنى Bezier
const REST_GAP = 117.5; // المسافة بين مركزي القوسين دون hover
const SHIFT = 35; // مقدار ابتعاد الدائرة
const WAIST = 48.5; // نصف ارتفاع العنق
const SPLIT = 0.6; // لحظة انقطاع السائل (من 0 إلى 1)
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

  // بعد الانقطاع: ينكمش كل طرف حتى يعود قوساً دائرياً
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

export default function LiquidArrowButton({
  label,
  variant = "primary",
  size = "large",
  disabled = false,
  type = "button",
  ...props
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pillWidth, setPillWidth] = useState(469);
  const progress = useRef(0);
  const textRef = useRef(null);
  const pathRef = useRef(null);
  const arrowRef = useRef(null);

  const look = variants[variant] || variants.primary;
  const dims = sizes[size] || sizes.large;
  const height = parseFloat(dims.height);
  const unit = 129 / height; // وحدة SVG لكل بكسل
  const fontSize = parseFloat(dims.fontSize) * unit;
  const padding = parseFloat(dims.padding.split(" ")[1]) * unit;
  const arrowScale = (parseFloat(dims.iconSize) * 0.7 * unit) / 34;

  // ghost شفاف أصلاً فلا يظهر السائل، لذلك نعطيه خلفية خفيفة
  const fill = variant === "ghost" ? "var(--ink-100)" : look.background;
  const stroke =
    look.border === "none" ? "none" : look.border.split(" solid ")[1];

  const c1 = pillWidth - R;
  const width = pillWidth + REST_GAP + SHIFT;
  const active = !disabled && (hovered || focused);

  const draw = useCallback(() => {
    const e = ease(progress.current);
    pathRef.current.setAttribute("d", shapePath(e, c1));
    arrowRef.current.setAttribute(
      "transform",
      `translate(${c1 + REST_GAP + SHIFT * e} ${R}) rotate(${-45 * (1 - e)})`,
    );
  }, [c1]);

  // عرض الكبسولة يتبع طول النص (عربي أو إنجليزي) والحجم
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
      if (progress.current !== target) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, draw]);

  return (
    <Wrapper
      {...props}
      type={type}
      disabled={disabled}
      $height={dims.height}
      aria-label={label}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) =>
        setFocused(event.currentTarget.matches(":focus-visible"))
      }
      onBlur={() => setFocused(false)}
    >
      <svg
        viewBox={`0 0 ${width} 129`}
        style={{ aspectRatio: `${width} / 129` }}
        aria-hidden="true"
      >
        <g className="mirror" style={{ "--width": `${width}px` }}>
          <path ref={pathRef} className="shape" style={{ fill, stroke }} />
          <g ref={arrowRef}>
            <path
              className="arrow"
              style={{ stroke: look.color }}
              transform={`scale(${arrowScale})`}
              d="M-17 0H17M2 -15L17 0L2 15"
            />
          </g>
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
