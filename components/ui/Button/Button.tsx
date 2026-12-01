import { Button as AntdButton, Typography } from "antd";
import { ReactNode } from "react";

interface ButtonProps {
  icon?: ReactNode;
  onClick?: () => void;
  label: string;
  type?: "primary" | "outline";
  loading?: boolean;
  htmlType?: "button" | "submit";
}

function Button({
  icon,
  onClick,
  label,
  type = "primary",
  loading = false,
  htmlType = "button",
}: ButtonProps) {
  const { Text } = Typography;
  const isOutline = type === "outline";

  return (
    <AntdButton
      type={isOutline ? "default" : "primary"}
      variant={isOutline ? "outlined" : undefined}
      className={
        isOutline
          ? "h-14 rounded-2xl border-[#E9E3D9] bg-white"
          : "h-14 rounded-2xl bg-[#D94C35]"
      }
      htmlType={htmlType}
      loading={loading}
      disabled={loading}
      onClick={onClick}
    >
      {icon}
      <Text
        className={
          isOutline
            ? "font-inter text-base font-medium text-[#171717]"
            : "font-inter text-base font-medium text-white"
        }
      >
        {label}
      </Text>
    </AntdButton>
  );
}

export default Button;
