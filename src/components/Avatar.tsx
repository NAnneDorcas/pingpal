import { getInitials } from "../features/profile/profileValidation";

interface AvatarProps {
  displayName?: string | null;
  size?: "small" | "medium" | "large";
  className?: string;
}

const sizeClasses = {
  small: "h-10 w-10 text-sm",
  medium: "h-16 w-16 text-xl",
  large: "h-24 w-24 text-3xl",
};

export default function Avatar({
  displayName,
  size = "medium",
  className = "",
}: AvatarProps) {
  const initials = getInitials(displayName ?? "");
  const normalizedLabel = (displayName ?? "")
    .normalize("NFC")
    .trim()
    .split(/\s+/u)
    .join(" ");

  return (
    <span
      aria-label={normalizedLabel ? `${normalizedLabel} avatar` : "Player avatar"}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white ${sizeClasses[size]} ${className}`}
      role="img"
    >
      {initials || "P"}
    </span>
  );
}
