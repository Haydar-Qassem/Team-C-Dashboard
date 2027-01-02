export default function MaskedIcon({
  src,
  color = "currentColor",
  size = 24,
  width,
  height,
  label,
  className = "",
}) {
  const dimension = typeof size === "number" ? `${size}px` : size;
  const maskUrl = `url("${src}")`;

  const style = {
    display: "inline-block",
    width: width || dimension,
    height: height || dimension,
    flexShrink: 0,
    backgroundColor: color,
    WebkitMaskImage: maskUrl,
    maskImage: maskUrl,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskSize: "contain",
    maskSize: "contain",
  };

  return (
    <span
      role={label ? "img" : undefined}
      //   aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={style}
    />
  );
}
