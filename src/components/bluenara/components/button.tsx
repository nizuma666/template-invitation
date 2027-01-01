interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  variant?: "primary" | "white" | "outline";
  size?: "sm" | "md" | "lg" | "lgSoft";
  icon?: React.ReactNode;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-bluenara-blue text-white hover:bg-bluenara-navy",
  white: "bg-white text-neutral-text5 hover:bg-bluenara-pale/40",
  outline: "border border-bluenara-blue bg-white text-bluenara-blue hover:bg-bluenara-blue/5",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-[38px] gap-2 px-4 py-2 text-[16px] font-semibold leading-[22px]",
  md: "h-[46px] gap-2 px-4 py-3 text-[16px] font-semibold leading-[22px]",
  lg: "h-[54px] gap-2 px-6 py-4 text-[18px] font-bold leading-[22px]",
  lgSoft: "h-[54px] gap-2 px-4 py-4 text-[16px] font-semibold leading-[22px]",
};

export default function Button({
  children,
  onClick,
  className,
  type = "button",
  variant = "primary",
  size = "md",
  icon,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center justify-center rounded-[8px] font-quicksand transition-all duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${sizeClasses[size]} ${className ?? ""}`}
    >
      {icon}
      {children}
    </button>
  );
}
