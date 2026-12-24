import { useTranslation } from "react-i18next";
import { ChipWrapper } from "./styles";

const FilterChip = ({
  label = "الكل",
  count = 12,
  selected = false,
  showCount = true,
  onClick,
  ...props
}) => {
  const { t } = useTranslation();

  return (
    <ChipWrapper
      $selected={selected}
      onClick={onClick}
      type="button"
      aria-pressed={selected}
      {...props}
    >
      {showCount && <span className="count">{count}</span>}
      <span className="label">{t(label)}</span>
    </ChipWrapper>
  );
};

export default FilterChip;
