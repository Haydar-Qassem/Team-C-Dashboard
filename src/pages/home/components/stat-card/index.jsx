import {
  MiniBars,
  StatCardWrapper,
  StatMeta,
  StatNumber,
  StatValueRow,
} from "./styles";

function StatCard({
  label,
  value,
  note,
  accent,
  selected = false,
  onClick,
}) {
  const bars = [10, 16, 12, 21, 14, 25, 18];

  return (
    <StatCardWrapper
      type="button"
      $selected={selected}
      aria-pressed={selected}
      onClick={onClick}
    >
      <StatMeta>
        <span className="dot" style={{ background: accent }} />
        <span>{label}</span>
      </StatMeta>

      <StatValueRow>
        <StatNumber>{value}</StatNumber>

        <MiniBars>
          {bars.map((height, index) => (
            <span
              key={index}
              style={{
                height: `${height}px`,
                background: accent,
              }}
            />
          ))}
        </MiniBars>
      </StatValueRow>

      <small>{note}</small>
    </StatCardWrapper>
  );
}

export default StatCard;
