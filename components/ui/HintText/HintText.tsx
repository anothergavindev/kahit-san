import { Typography } from "antd";
import { ReactNode } from "react";

interface HintTextProps {
  text: string;
  icon?: ReactNode;
  align?: "left" | "center";
  tone?: "muted" | "error";
}

function HintText({
  text,
  icon,
  align = "center",
  tone = "muted",
}: HintTextProps) {
  const { Text } = Typography;
  const color = tone === "error" ? "text-[#D94C35]" : "text-[#82766E]";

  return (
    <Text
      className={`flex items-center gap-2 font-inter text-xs ${color} ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      {icon}
      {text}
    </Text>
  );
}

export default HintText;
