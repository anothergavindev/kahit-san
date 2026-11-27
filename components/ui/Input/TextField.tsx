import { Input } from "antd";
import { ChangeEvent, ReactNode } from "react";

interface InputProps {
  icon?: ReactNode;
  placeholder: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function TextField({ icon, placeholder, value, onChange }: InputProps) {
  return (
    <Input
      className="h-14 gap-2 rounded-2xl border-[#E9E3D9] bg-white px-3.5 font-inter text-base"
      classNames={{
        prefix: "me-0",
        input: "placeholder:text-[#82766E]",
      }}
      placeholder={placeholder}
      aria-label={placeholder}
      value={value}
      onChange={onChange}
      prefix={icon}
    />
  );
}

export default TextField;
