import { Typography } from "antd";
import { ReactNode } from "react";

interface HintTextProps {
  text: string;
  icon?: ReactNode;
  align?: "left" | "center";
}

function HintText({ text, icon, align = "center" }: HintTextProps) {
  const { Text } = Typography;

  return (
    <Text
      className={`flex items-center gap-2 font-inter text-xs text-[#82766E] ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      {icon}
      {text}
    </Text>
  );
}

export default HintText;
