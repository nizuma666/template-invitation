interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}

const Button: React.FC<ButtonProps> = ({ children, onClick, className, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-full border border-bluenara bg-bluenara cursor-pointer px-6 py-2.5 text-subheading2 font-semibold text-white flex items-center justify-center gap-2 transition-colors hover:bg-bluenara-dark ${className ?? ""}`}
    >
      {children}
    </button>
  );
};

export default Button;
