/** The landscape from the app mockup. Everything is placed from the CSS variables
 *  --sx --sy --sw --sh (the phone screen's box inside the hero), so the copy inside the
 *  phone and the full-screen copy line up exactly. */
export const WAVES = [
  {
    color: "#5e9ca6",
    top: 0.33,
    d: "M0 70 C120 20 230 10 350 52 C470 96 560 104 690 58 C820 12 900 18 1010 60 C1090 92 1170 84 1240 44 C1310 6 1390 14 1440 40 V121 H0Z",
  },
  {
    color: "#1f7288",
    top: 0.43,
    d: "M0 40 C140 84 260 92 390 50 C520 10 640 22 760 62 C880 100 980 78 1090 40 C1190 8 1320 30 1440 74 V121 H0Z",
  },
  {
    color: "#124e5e",
    top: 0.52,
    d: "M0 74 C160 34 290 30 430 62 C580 96 700 84 830 46 C950 14 1080 30 1190 60 C1290 86 1370 74 1440 50 V121 H0Z",
  },
];

export function SunriseScene() {
  return (
    <div className="scene" aria-hidden>
      <div className="scene-sun" />
      {WAVES.map((wave, i) => (
        <div
          key={wave.color}
          className={`scene-wave scene-wave-${i}`}
          style={{ top: `calc(var(--sy) + var(--sh) * ${wave.top})`, color: wave.color }}
        >
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d={wave.d} fill="currentColor" />
          </svg>
        </div>
      ))}
    </div>
  );
}
