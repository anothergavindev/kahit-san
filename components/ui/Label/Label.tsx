interface LabelProps {
  htmlFor: string;
  text: string;
}

function Label({ htmlFor, text }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="font-inter text-base text-[#171717]">
      {text}
    </label>
  );
}

export default Label;
