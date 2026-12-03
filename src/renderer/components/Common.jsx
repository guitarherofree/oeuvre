import { initials, tileHue } from '../lib/format.js';
import { artUrl } from '../lib/player.js';

/**
 * Oeuvre's mark, matching the app icon: a ring of waveform bars around a small Œ.
 * Generated from build/icon-concepts.py (concept A), simplified to 40 bars for small sizes.
 */
const WAVE_BARS = [[32.0, 16.78, 32.0, 10.1], [34.38, 16.96, 35.03, 12.89], [36.7, 17.52, 39.54, 8.8], [38.91, 18.44, 43.65, 9.13], [40.95, 19.68, 46.12, 12.56], [42.76, 21.24, 47.94, 16.06], [44.32, 23.05, 49.63, 19.19], [45.56, 25.09, 52.33, 21.64], [46.48, 27.3, 49.48, 26.32], [47.04, 29.62, 53.4, 28.61], [47.22, 32.0, 56.65, 32.0], [47.04, 34.38, 55.76, 35.76], [46.48, 36.7, 54.45, 39.29], [45.56, 38.91, 53.15, 42.78], [44.32, 40.95, 51.23, 45.97], [42.76, 42.76, 45.63, 45.63], [40.95, 44.32, 43.82, 48.27], [38.91, 45.56, 42.93, 53.45], [36.7, 46.48, 39.5, 55.09], [34.38, 47.04, 35.72, 55.49], [32.0, 47.22, 32.0, 56.3], [29.62, 47.04, 28.05, 56.96], [27.3, 46.48, 25.17, 53.03], [25.09, 45.56, 23.29, 49.1], [23.05, 44.32, 19.49, 49.22], [21.24, 42.76, 16.1, 47.9], [19.68, 40.95, 13.34, 45.56], [18.44, 38.91, 11.13, 42.63], [17.52, 36.7, 7.02, 40.12], [16.96, 34.38, 8.17, 35.77], [16.78, 32.0, 11.3, 32.0], [16.96, 29.62, 11.32, 28.72], [17.52, 27.3, 10.96, 25.16], [18.44, 25.09, 12.52, 22.07], [19.68, 23.05, 15.15, 19.76], [21.24, 21.24, 13.84, 13.84], [23.05, 19.68, 16.66, 10.89], [25.09, 18.44, 21.91, 12.19], [27.3, 17.52, 25.41, 11.71], [29.62, 16.96, 28.56, 10.31]];
const MONO_O = 'M26.90,32.00 a3.37,3.37 0 1,0 6.74,0 a3.37,3.37 0 1,0 -6.74,0 Z M28.29,32.00 a1.97,1.97 0 1,1 3.95,0 a1.97,1.97 0 1,1 -3.95,0 Z';
const MONO_E = 'M32.24,28.63 H37.10 V29.83 H33.64 V31.40 H36.33 V32.60 H33.64 V34.17 H37.10 V35.37 H32.24 Z';

export function LogoMark({ size = 28, radius }) {
  const rx = radius === undefined ? 14 : (radius / size) * 64;
  return (
    <svg class="logo-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#10291c" /><stop offset="1" stop-color="#020604" />
        </linearGradient>
        <radialGradient id="lm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="var(--accent)" stop-opacity="0.32" /><stop offset="0.6" stop-color="var(--accent)" stop-opacity="0.06" />
          <stop offset="1" stop-color="var(--accent)" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="lm-bars" gradientUnits="userSpaceOnUse" x1="12" y1="10" x2="48" y2="56">
          <stop offset="0" stop-color="#a6ffd2" /><stop offset="0.45" stop-color="#3ee891" /><stop offset="1" stop-color="#119e58" />
        </linearGradient>
        <radialGradient id="lm-core" cx="42%" cy="35%" r="70%">
          <stop offset="0" stop-color="#1b3326" /><stop offset="1" stop-color="#060c09" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx={rx} fill="url(#lm-bg)" />
      <circle cx="32" cy="32" r="31" fill="url(#lm-glow)" />
      <g stroke="url(#lm-bars)" stroke-width={size < 40 ? 2 : 1.5} stroke-linecap="round">
        {WAVE_BARS.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />)}
      </g>
      <circle cx="32" cy="32" r="13.67" fill="url(#lm-core)" stroke="#3ee891" stroke-opacity="0.35" stroke-width="0.3" />
      {size >= 40 ? (
        <g fill="#3ee891">
          <path fill-rule="evenodd" d={MONO_O} />
          <path d={MONO_E} />
        </g>
      ) : null}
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
