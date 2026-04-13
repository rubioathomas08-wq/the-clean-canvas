interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
}: ButtonProps) {
  const base =
    "inline-block font-medium rounded-lg transition-all duration-300 text-center";
  const variants = {
    primary:
      "bg-primary text-dark-bg px-6 py-3 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20",
    secondary:
      "border border-primary text-primary px-6 py-3 hover:bg-primary hover:text-dark-bg",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
