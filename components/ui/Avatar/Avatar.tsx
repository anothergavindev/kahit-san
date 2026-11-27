import { Avatar as AntdAvatar } from "antd";

type AvatarProps =
  | { variant?: "initial"; initial: string; color: string }
  | { variant: "add" };

function Avatar(props: AvatarProps) {
  if (props.variant === "add") {
    return (
      <AntdAvatar
        size={64}
        className="border-4 border-[#E9E3D9] bg-white text-3xl font-light text-[#82766E]"
      >
        +
      </AntdAvatar>
    );
  }

  return (
    <AntdAvatar
      size={64}
      className="border-0 text-2xl font-extrabold text-[#171717]"
      style={{ backgroundColor: props.color }}
    >
      {props.initial}
    </AntdAvatar>
  );
}

export default Avatar;
