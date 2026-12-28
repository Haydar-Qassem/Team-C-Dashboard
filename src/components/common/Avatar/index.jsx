import { AvatarWrapper } from "./styles";

const Avatar = ({ initials, size = "L", ...props }) => (
  <AvatarWrapper $size={size} dir="auto" {...props}>
    {initials}
  </AvatarWrapper>
);

export default Avatar;
