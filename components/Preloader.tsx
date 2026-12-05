import { signature, SIGNATURE_VIEWBOX } from "./signature";
import PreloaderCount from "./PreloaderCount";

/**
 * Plays on every full page load: the signature writes itself stroke by stroke while the
 * counter runs to 100%, then the screen lifts. It is pure CSS, keyed off html.loading,
 * so it finishes and gets out of the way even if no script runs.
 */
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <svg className="signature" viewBox={SIGNATURE_VIEWBOX} fill="none">
        {signature.map((s, i) => (
          <path
            key={i}
            d={s.d}
            pathLength={1}
            style={{ animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }}
          />
        ))}
      </svg>
      <PreloaderCount />
    </div>
  );
}
