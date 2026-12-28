import { DrawerFieldWrapper } from "./styles";

function DrawerField({
  id,
  label,
  dir,
  value,
  onChange,
  placeholder = "",
  multiline = false,
  rows = 3,
  type = "text",
}) {
  return (
    <DrawerFieldWrapper dir={dir}>
      <label htmlFor={id}>{label}</label>

      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={rows}
          dir="auto"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          dir="auto"
        />
      )}
    </DrawerFieldWrapper>
  );
}

export default DrawerField;
