import { MAMLAKA_LOGO_ALT, MAMLAKA_LOGO_SRC } from '../brandAssets';

type LogoMarkProps = {
  className?: string;
  size?: number;
};

export function LogoMark({ className = '', size = 42 }: LogoMarkProps) {
  return (
    <span
      className={`brand-mark ${className}`.trim()}
      style={{ width: size, height: size }}
    >
      <img src={MAMLAKA_LOGO_SRC} alt={MAMLAKA_LOGO_ALT} width={size} height={size} decoding="async" />
    </span>
  );
}
