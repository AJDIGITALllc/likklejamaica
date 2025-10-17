export default function Button({
  label = "Shop Now",
  onClick,
  className = "",
}: {
  label?: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button onClick={onClick} className={`lj-btn ${className}`}>
      {label}
    </button>
  );
}
