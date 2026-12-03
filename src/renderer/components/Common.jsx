import { initials, tileHue } from '../lib/format.js';
import { artUrl } from '../lib/player.js';

/** Oeuvre's mark: the Œ monogram on a staff, matching the app icon (drawn as paths, no fonts). */
const MONO_O = 'M12.69,32.00 a12.75,12.75 0 1,0 25.50,0 a12.75,12.75 0 1,0 -25.50,0 Z M17.98,32.00 a7.47,7.47 0 1,1 14.94,0 a7.47,7.47 0 1,1 -14.94,0 Z';
const MONO_E = 'M32.91,19.25 H51.31 V23.80 H38.19 V29.72 H48.39 V34.28 H38.19 V40.20 H51.31 V44.75 H32.91 Z';

export function LogoMark({ size = 28, radius }) {
  const rx = radius === undefined ? 14 : (radius / size) * 64;
  const staff = size >= 40;
  return (
    <svg class="logo-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#12261b" /><stop offset="1" stop-color="#030705" />
        </linearGradient>
        <linearGradient id="lm-mono" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stop-color="#9dffcb" /><stop offset="0.5" stop-color="var(--accent)" /><stop offset="1" stop-color="#139c58" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx={rx} fill="url(#lm-bg)" />
      {staff ? (
        <g stroke="var(--accent)" stroke-opacity="0.22" stroke-width="0.6">
          {[22.3, 27.15, 32, 36.85, 41.7].map((y) => <line key={y} x1="4" y1={y} x2="60" y2={y} />)}
        </g>
      ) : null}
      <g fill="url(#lm-mono)">
        <path fill-rule="evenodd" d={MONO_O} />
        <path d={MONO_E} />
      </g>
      <rect x="0.5" y="0.5" width="63" height="63" rx={Math.max(0, rx - 0.5)} fill="none" stroke="#fff" stroke-opacity="0.08" />
    </svg>
  );
}

export function Logo() {
  return (
    <div class="logo">
      <LogoMark size={30} radius={8} />
      <span class="logo-word">Oeuvre</span>
    </div>
  );
}

/** Square artwork, or a generated tile with the piece's initials. */
export function Artwork({ piece, size = 40, radius = 4, class: cls = '' }) {
  const url = piece?.artKey ? artUrl(piece.artKey) : null;
  const style = { width: `${size}px`, height: `${size}px`, borderRadius: `${radius}px` };
  if (url) return <img class={`artwork ${cls}`} src={url} style={style} alt="" draggable={false} loading="lazy" />;
  const hue = tileHue(piece?.id || piece?.title || '');
  return (
    <div
      class={`artwork artwork-tile ${cls}`}
      style={{
        ...style,
        background: `linear-gradient(135deg, hsl(${hue} 55% 22%), hsl(${hue + 18} 60% 9%))`,
        fontSize: `${Math.max(10, size * 0.32)}px`,
      }}
    >
      <span>{initials(piece?.title)}</span>
    </div>
  );
}

/** Up to four artworks in a 2×2 grid (setlists), or a single glyph tile. */
export function Mosaic({ pieces, size = 200, glyph }) {
  const withArt = pieces.filter((p) => p && !p.missing);
  if (glyph || withArt.length === 0) {
    return (
      <div class="mosaic mosaic-glyph" style={{ width: `${size}px`, height: `${size}px` }}>
        {glyph}
      </div>
    );
  }
  if (withArt.length < 4) return <Artwork piece={withArt[0]} size={size} radius={6} class="mosaic" />;
  const half = size / 2;
  return (
    <div class="mosaic mosaic-grid" style={{ width: `${size}px`, height: `${size}px` }}>
      {withArt.slice(0, 4).map((p) => <Artwork key={p.id} piece={p} size={half} radius={0} />)}
    </div>
  );
}

export function EqualizerBars({ paused }) {
  return (
    <span class={`eq ${paused ? 'eq-paused' : ''}`} aria-label="Now playing">
      <i /><i /><i /><i />
    </span>
  );
}

export function IconButton({ icon: Icon, label, onClick, active, disabled, size = 18, class: cls = '', ...rest }) {
  return (
    <button
      type="button"
      class={`icon-btn ${active ? 'is-active' : ''} ${cls}`}
      title={label}
      aria-label={label}
      aria-pressed={active === undefined ? undefined : !!active}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      <Icon size={size} strokeWidth={2} />
    </button>
  );
}

export function Checkbox({ checked, indeterminate, onChange, label }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : !!checked}
      aria-label={label}
      class={`checkbox ${checked ? 'is-checked' : ''} ${indeterminate ? 'is-mixed' : ''}`}
      onClick={(e) => { e.stopPropagation(); onChange(!checked); }}
      onDblClick={(e) => e.stopPropagation()}
    >
      {checked && !indeterminate ? (
        <svg viewBox="0 0 16 16" width="12" height="12"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      ) : null}
      {indeterminate ? <span class="checkbox-dash" /> : null}
    </button>
  );
}
