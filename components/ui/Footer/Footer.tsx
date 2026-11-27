const STEPS = [
  { number: "01", label: "Create a room" },
  { number: "02", label: "Add your cravings" },
  { number: "03", label: "Spin the wheel" },
] as const;

function Footer() {
  return (
    <footer className="flex items-start justify-between gap-3 bg-[#f8f6f1] px-6 py-8 font-inter">
      {STEPS.map((step, index) => (
        <div key={step.number} className="flex items-start gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[14px] leading-none font-bold text-[#D94C35]">
              {step.number}
            </span>
            <span className="text-[14px] leading-snug text-[#171717]">
              {step.label}
            </span>
          </div>
          {index < STEPS.length - 1 ? (
            <span aria-hidden className="mt-1.5 text-base text-[#666666]">
              →
            </span>
          ) : null}
        </div>
      ))}
    </footer>
  );
}

export default Footer;
