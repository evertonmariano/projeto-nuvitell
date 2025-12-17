const NuvitellLogo = ({ className = "", size = "default" }: { className?: string; size?: "small" | "default" | "large" }) => {
  const sizeMap = {
    small: "h-8",
    default: "h-12",
    large: "h-20 w-56"
  };

  return (
    <div className={`${className} flex items-center select-none`}>
      <img
        src="/nuvitell-logo-final.png"
        alt="Nuvitell Logo"
        className={`${sizeMap[size]} w-auto object-contain`}
      />
    </div>
  );
};

export default NuvitellLogo;
