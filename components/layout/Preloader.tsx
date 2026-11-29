import Image from 'next/image';

const DROP = 'M32 3S6 34 6 52a26 26 0 0 0 52 0C58 34 32 3 32 3z';

/**
 * Short opening animation: an oil drop fills, then the page appears.
 * It is pure CSS (styles/preloader.css), so it always finishes even if scripts are slow.
 */
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <svg className="preloader__drop" viewBox="0 0 64 80">
        <defs>
          <clipPath id="drop">
            <path d={DROP} />
          </clipPath>
        </defs>
        <g clipPath="url(#drop)">
          <rect className="preloader__oil" width="64" height="80" />
        </g>
        <path className="preloader__outline" d={DROP} />
      </svg>
      <Image src="/images/brand/logo.webp" width={538} height={80} alt="" sizes="260px" loading="eager" />
      <span className="preloader__bar" />
    </div>
  );
}
