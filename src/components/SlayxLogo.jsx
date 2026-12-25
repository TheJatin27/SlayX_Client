import slayxLogoImg from "../assets/SlayX Logo.png";

export default function SlayxLogo({
  size = 128,
  animated = false,
  className = "",
}) {
  return (
    <img
      src={slayxLogoImg}
      alt="SLAYX Logo"
      width={size}
      height={size}
      draggable={false}
      className={`sx-logo-img ${animated ? "sx-logo-img--animated" : ""} ${className}`.trim()}
    />
  );
}