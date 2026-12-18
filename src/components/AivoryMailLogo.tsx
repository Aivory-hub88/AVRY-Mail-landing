interface AivoryMailLogoProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Official Aivory Mail lockup pairing `/aivory-mail.svg` with the unified
 * vector `/aivory-mail-wordmark.svg` (new V2 AIVORY + exact geometric MAIL).
 */
export function AivoryMailLogo({ size = 'md', tone = 'dark', className = '' }: AivoryMailLogoProps) {
  const iconSize =
    size === 'lg' ? 'h-8 w-8 sm:h-9 sm:w-9' : size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  const wordmarkHeight =
    size === 'lg' ? 'h-[16px] sm:h-[18px]' : size === 'sm' ? 'h-[11px]' : 'h-[13px]';
  const gapClass = size === 'lg' ? 'gap-3' : size === 'sm' ? 'gap-2' : 'gap-2.5';

  return (
    <span className={`inline-flex items-center ${gapClass} ${className}`}>
      <img
        src="/aivory-mail.svg"
        alt=""
        className={`${iconSize} shrink-0 object-contain`}
      />
      <img
        src="/aivory-mail-wordmark.svg"
        alt="Aivory Mail"
        width={342}
        height={30}
        className={`${wordmarkHeight} w-auto shrink-0 object-contain ${tone === 'light' ? 'brightness-0 invert' : ''}`}
      />
    </span>
  );
}
