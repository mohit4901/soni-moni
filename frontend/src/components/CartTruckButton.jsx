import { useCallback, useEffect, useId, useRef, useState } from "react"

/* ---- easing ------------------------------------------------------------ */
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by
  const sx = (t) => ((ax * t + bx) * t + cx) * t
  const sy = (t) => ((ay * t + by) * t + cy) * t
  return (x) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let lo = 0, hi = 1, t = x
    for (let i = 0; i < 22; i++) {
      const v = sx(t)
      if (Math.abs(v - x) < 1e-5) break
      if (v < x) lo = t
      else hi = t
      t = (lo + hi) / 2
    }
    return sy(t)
  }
}

const OUT = bezier(0.22, 1, 0.36, 1)
const IN_OUT = bezier(0.45, 0, 0.25, 1)
const LAUNCH = bezier(0.55, 0, 0.8, 0.35)
const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const lerp = (a, b, k) => a + (b - a) * k
const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/* ---- beats (ms) -------------------------------------------------------- */
const T = {
  labelOut: [0, 240],
  square: [60, 520],
  livery: [300, 640],
  cab: [160, 660],
  wheels: [420, 820],
  lamp: [760, 940],
  drive: [1000, 2100],
  slip: 1380,
}

/* ---- geometry (px) ----------------------------------------------------- */
const H = 44
const CAB_W = 50
const CAB_H = 38
const CAB_TUCK = 14
const WHEEL_R = 8.5
const LIFT = 5
const WHEEL_HIDDEN = -13

const CSS = `
.ck-root{
  --ck-lit:color-mix(in srgb, var(--ck-livery), #fff 12%);
  --ck-deep:color-mix(in srgb, var(--ck-livery), #000 45%);
  --ck-cream:#e8c77b; --ck-cream-lo:#d9ccb0; --ck-brass:#d4af37; --ck-brass-lo:#997622;
  --ck-tyre:#181818; --ck-tyre-edge:rgb(232 199 123 / .22); --ck-glass:#1f2424;
  --ck-ease:cubic-bezier(.22,1,.36,1);
  display:flex; flex-direction:column; align-items:flex-start; gap:8px;
  -webkit-font-smoothing:antialiased;
}
.ck-slot{ position:relative; width:min(100%, 212px); height:${H}px; }

.ck-rig{ position:absolute; inset:0; z-index:2; will-change:transform; }
.ck-shadow{
  position:absolute; left:6%; right:-14%; top:calc(100% + ${LIFT + 3}px); height:9px; z-index:0;
  border-radius:50%; background:radial-gradient(closest-side, rgb(10 25 24 / .32), transparent);
  opacity:0;
}

.ck-cab{ position:absolute; z-index:1; left:calc(100% - ${CAB_TUCK}px); top:${H - CAB_H}px; width:${CAB_W}px; height:${CAB_H}px; opacity:0; overflow:visible; }
.ck-wheel{ position:absolute; z-index:2; width:${WHEEL_R * 2}px; height:${WHEEL_R * 2}px; top:${H - WHEEL_R + 3}px; opacity:0; }
.ck-wheel svg{ display:block; width:100%; height:100%; }
.ck-spin{ transform-box:fill-box; transform-origin:center; }

.ck-box{
  position:absolute; inset:0; z-index:3; display:block; width:100%; height:100%;
  padding:0; border:0; border-radius:${H / 2}px; overflow:hidden; cursor:pointer;
  font:inherit; color:var(--ck-cream);
  background:
    linear-gradient(180deg, rgb(255 255 255 / .14), rgb(255 255 255 / 0) 46%),
    linear-gradient(180deg, var(--ck-lit), var(--ck-livery) 52%, var(--ck-deep));
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .28),
    inset 0 -2px 0 rgb(0 0 0 / .16),
    0 0 0 1px color-mix(in srgb, var(--ck-deep), transparent 30%),
    0 12px 20px -14px color-mix(in srgb, var(--ck-deep), #000 35%);
  -webkit-tap-highlight-color:transparent; touch-action:manipulation;
  transition:transform .35s var(--ck-ease), box-shadow .35s var(--ck-ease);
}
@media (hover:hover){
  .ck-root[data-phase="idle"] .ck-box:hover{
    transform:translateY(-1px);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / .34),
      inset 0 -2px 0 rgb(0 0 0 / .16),
      0 0 0 1px color-mix(in srgb, var(--ck-deep), transparent 30%),
      0 16px 24px -14px color-mix(in srgb, var(--ck-deep), #000 35%);
  }
  .ck-root[data-phase="idle"] .ck-box:hover .ck-glyph-lid{ transform:translateY(-1.5px); }
}
.ck-root[data-phase="idle"] .ck-box:active{ transform:translateY(0) scale(.985); transition-duration:.12s; }
.ck-box:focus-visible{ outline:2px solid var(--ck-livery); outline-offset:3px; }
.ck-box[aria-disabled="true"]{ cursor:default; }

.ck-label{
  position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:8px;
  font-size:13px; font-weight:600; letter-spacing:0.015em; white-space:nowrap;
}
.ck-label-main{ display:inline-flex; align-items:center; gap:7px; }
.ck-rule{ width:1px; height:14px; background:rgb(232 199 123 / .4); }
.ck-price{ font-weight:500; font-variant-numeric:tabular-nums; color:rgb(232 199 123 / .92); }
.ck-glyph{ width:15px; height:15px; overflow:visible; }
.ck-glyph-lid{ transition:transform .35s var(--ck-ease); }

.ck-livery{ position:absolute; inset:0; opacity:0; pointer-events:none; }
.ck-door{ position:absolute; top:5px; bottom:7px; width:1px; background:rgb(232 199 123 / .25); box-shadow:1px 0 0 rgb(255 255 255 / .06); }
.ck-stripe{ position:absolute; left:20px; right:20px; bottom:10px; height:2px; border-radius:2px; background:linear-gradient(90deg, var(--ck-brass-lo), var(--ck-brass) 30%, var(--ck-cream)); }
.ck-stripe::after{ content:""; position:absolute; left:0; right:0; top:3.5px; height:1px; background:color-mix(in srgb, var(--ck-brass), transparent 55%); }
.ck-plate{
  position:absolute; left:22px; top:8px; display:flex; align-items:baseline; gap:6px;
  font-size:9px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--ck-cream);
}

.ck-kerb{
  position:absolute; z-index:1; left:-20%; right:-20%; top:calc(100% + ${LIFT + 6}px); height:1px; opacity:0;
  background:linear-gradient(90deg, transparent, #141414 22%, #d4af37 50%, #141414 78%, transparent);
}
.ck-lines{ position:absolute; z-index:0; right:calc(100% + 8px); top:10px; width:48px; height:32px; opacity:0; color:#8b5e67; }
.ck-lines i{ position:absolute; right:0; height:1.5px; border-radius:2px; background:linear-gradient(90deg, transparent, currentColor); }

.ck-slip{
  position:absolute; inset:0; z-index:1; display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:10px;
  padding:0 14px 2px 12px; border-radius:14px; overflow:hidden;
  background:#ffffff; border:1px solid #e7d4ce; color:#1f2937;
  box-shadow:0 8px 20px -12px rgb(107 16 37 / .25);
  opacity:0; visibility:hidden; transform:translateY(6px);
  transition:opacity .45s var(--ck-ease), transform .55s var(--ck-ease), visibility 0s linear .45s;
}
.ck-root[data-phase="done"] .ck-slip, .ck-slip.ck-on{ opacity:1; visibility:visible; transform:none; transition-delay:0s; }
.ck-tick{ width:26px; height:26px; }
.ck-tick circle{ fill:color-mix(in srgb, var(--ck-ok), transparent 88%); stroke:color-mix(in srgb, var(--ck-ok), transparent 55%); stroke-width:1; }
.ck-tick path{ fill:none; stroke:var(--ck-ok); stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:16; stroke-dashoffset:16; transition:stroke-dashoffset .5s var(--ck-ease) .15s; }
.ck-slip.ck-on .ck-tick path{ stroke-dashoffset:0; }
.ck-slip-head{ display:block; font-size:13.5px; font-weight:600; line-height:1.15; color:#111827; }
.ck-slip-sub{ display:block; margin-top:2px; font-size:11px; color:#6b7280; line-height:1.2; }
.ck-slip-no{ font-size:11px; font-weight:600; letter-spacing:.03em; color:#6b1025; }
.ck-route{ position:absolute; left:12px; right:14px; bottom:5px; height:2px; color:#6b1025; }
.ck-route::before{ content:""; position:absolute; inset:0; background:repeating-linear-gradient(90deg, currentColor 0 3px, transparent 3px 7px); opacity:.25; }
.ck-route b{ position:absolute; left:0; top:0; bottom:0; width:0; border-radius:2px; background:var(--ck-livery); transition:width 1.1s var(--ck-ease) .35s; }
.ck-slip.ck-on .ck-route b{ width:28%; }

.ck-row{ display:flex; align-items:center; gap:8px; min-height:28px; }
.ck-link{
  display:inline-flex; align-items:center; gap:6px; height:28px; padding:0 12px; border-radius:999px;
  font:inherit; font-size:12px; font-weight:500; cursor:pointer;
  background:#fff; border:1px solid #e5d5cf; color:#374151;
  transition:background-color .2s var(--ck-ease), color .2s var(--ck-ease), border-color .2s var(--ck-ease);
  animation:ck-return .45s var(--ck-ease);
}
.ck-link:hover{ background:#fff4ee; color:#6b1025; border-color:#6b1025; }
.ck-sr{ position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }
.ck-return{ animation:ck-return .45s var(--ck-ease); }
@keyframes ck-return{ from{ opacity:0; transform:translateY(6px); } to{ opacity:1; transform:none; } }

@media (prefers-reduced-motion: reduce){
  .ck-box, .ck-slip, .ck-glyph-lid, .ck-tick path, .ck-route b{ transition-duration:.01ms !important; transition-delay:0s !important; }
  .ck-return, .ck-link{ animation:none; }
}
`

/* ---- sound: tiny Web Audio effects ------------------------------------- */
function useSfx(enabled) {
  const ctx = useRef(null)
  const on = useRef(enabled)
  on.current = enabled

  const ac = useCallback(() => {
    if (typeof window === "undefined") return null
    if (!ctx.current) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (AC) ctx.current = new AC()
    }
    if (ctx.current?.state === "closed") ctx.current = null
    if (ctx.current?.state === "suspended") void ctx.current.resume()
    return ctx.current
  }, [])

  const tone = useCallback(
    (freq, start, dur, gain, type, glideTo) => {
      if (!on.current) return
      const c = ac()
      if (!c) return
      const osc = c.createOscillator()
      const g = c.createGain()
      osc.type = type
      const t = c.currentTime + start
      osc.frequency.setValueAtTime(freq, t)
      if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur)
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(gain, t + 0.015)
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      osc.connect(g).connect(c.destination)
      osc.start(t)
      osc.stop(t + dur + 0.03)
    },
    [ac],
  )

  useEffect(
    () => () => {
      const c = ctx.current
      ctx.current = null
      if (c && c.state !== "closed") void c.close().catch(() => undefined)
    },
    [],
  )

  return {
    click: () => tone(420, 0, 0.07, 0.07, "triangle"),
    latch: () => {
      tone(210, 0, 0.06, 0.06, "triangle")
      tone(150, 0.36, 0.07, 0.06, "triangle")
    },
    pull: () => {
      tone(62, 0, 0.9, 0.07, "sawtooth", 170)
      tone(124, 0.02, 0.85, 0.03, "sawtooth", 330)
    },
    chime: () => [784, 1175.5].forEach((f, i) => tone(f, i * 0.11, 0.55, 0.07, "sine")),
  }
}

/* ---- art ---------------------------------------------------------------- */
function Cab({ uid }) {
  return (
    <svg viewBox="0 0 66 50" width={CAB_W} height={CAB_H} aria-hidden="true" focusable="false" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={`${uid}cab`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262626" />
          <stop offset=".6" stopColor="#171717" />
          <stop offset="1" stopColor="#0d0d0d" />
        </linearGradient>
        <linearGradient id={`${uid}glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b5350" />
          <stop offset="1" stopColor="var(--ck-glass)" />
        </linearGradient>
        <radialGradient id={`${uid}lamp`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff4cf" />
          <stop offset="1" stopColor="var(--ck-brass)" />
        </radialGradient>
      </defs>
      <path
        d="M0 4 H34 Q39 4 42 8.5 L50.5 22 Q63 23.5 64 31 V44.5 Q64 47 61.5 47 H55.5 A13 13 0 0 0 32.5 47 H0 Z"
        fill={`url(#${uid}cab)`}
        stroke="rgb(60 48 28 / .28)"
        strokeWidth=".8"
      />
      <path d="M1 5 H33.5 Q38 5 40.8 9" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" strokeLinecap="round" />
      <path d="M0 36 H64 V40 H0 Z" fill="var(--ck-livery)" />
      <path d="M0 40 H64 V41 H0 Z" fill="var(--ck-brass)" opacity=".85" />
      <path d="M29 9 H37.5 Q39.8 9 41.2 11 L47.6 21.5 H29 Z" fill={`url(#${uid}glass)`} />
      <path d="M34 9.5 L41 21" stroke="#fff" strokeOpacity=".22" strokeWidth="2.2" />
      <path d="M26 6 V44" stroke="rgb(60 48 28 / .3)" strokeWidth=".8" />
      <path d="M29.5 27 H34" stroke="rgb(60 48 28 / .45)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M47 15.5 L51.5 12.5 V18" fill="none" stroke="var(--ck-glass)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60.5 26.5 V33 M62.3 27 V33" stroke="rgb(60 48 28 / .35)" strokeWidth=".8" />
      <rect x="44" y="44.5" width="21.5" height="4" rx="2" fill="#2a2b2a" />
      <circle className="ck-lamp-glow" cx="63" cy="30.5" r="7" fill="#ffe6a3" opacity="0" />
      <circle cx="61.6" cy="30.5" r="2.3" fill={`url(#${uid}lamp)`} />
      <rect x="0" y="12" width="2" height="5" rx="1" fill="#c8553a" opacity=".85" />
    </svg>
  )
}

function Wheel({ uid }) {
  return (
    <svg viewBox="0 0 22 22" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}rim`} cx=".38" cy=".34" r=".8">
          <stop offset="0" stopColor="#f0dcaa" />
          <stop offset=".55" stopColor="var(--ck-brass)" />
          <stop offset="1" stopColor="var(--ck-brass-lo)" />
        </radialGradient>
      </defs>
      <circle cx="11" cy="11" r="10.6" fill="var(--ck-tyre)" stroke="var(--ck-tyre-edge)" strokeWidth=".8" />
      <circle cx="11" cy="11" r="8.6" fill="none" stroke="#33373a" strokeWidth=".8" />
      <g className="ck-spin">
        <circle cx="11" cy="11" r="6" fill={`url(#${uid}rim)`} />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={11 + 3.6 * Math.cos((a * Math.PI) / 180)} cy={11 + 3.6 * Math.sin((a * Math.PI) / 180)} r=".75" fill="#5d4824" />
        ))}
        <circle cx="11" cy="11" r="1.6" fill="#3a2e18" />
      </g>
    </svg>
  )
}

function Glyph() {
  return (
    <svg className="ck-glyph" viewBox="0 0 18 18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M3 7.5 H15 V15 Q15 16 14 16 H4 Q3 16 3 15 Z" />
      <path d="M9 7.5 V16" strokeOpacity=".55" />
      <g className="ck-glyph-lid">
        <path d="M2 4.5 H16 V7.5 H2 Z" />
        <path d="M9 4.5 Q7.4 1.6 5.6 2.6 Q4.6 3.6 9 4.5 Q13.4 3.6 12.4 2.6 Q10.6 1.6 9 4.5" strokeWidth="1.2" />
      </g>
    </svg>
  )
}

export default function CartTruckButton({
  label = "Add to Cart",
  price = "",
  doneLabel = "Added to Cart",
  eta = "Free Worldwide Shipping",
  badgeText = "MS Royal",
  accent = "#141414",
  success = "#16a34a",
  sound = true,
  resetLabel = "Add again",
  onAdd,
  onViewCart,
  className = "",
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "")
  const [phase, setPhase] = useState("idle")
  const [slipOn, setSlipOn] = useState(false)
  const [returning, setReturning] = useState(false)
  const [live, setLive] = useState("")

  const rigRef = useRef(null)
  const boxRef = useRef(null)
  const kerb = useRef(null)
  const runRef = useRef(0)
  const rafRef = useRef(0)
  const sfx = useSfx(sound)

  const paint = useCallback((t, travel) => {
    const rig = rigRef.current
    if (!rig) return
    const seg = (r, e = OUT) => e(clamp((t - r[0]) / (r[1] - r[0])))
    const labelK = seg(T.labelOut, IN_OUT)
    const squareK = seg(T.square)
    const liveryK = seg(T.livery)
    const cabK = seg(T.cab)
    const wheelK = seg(T.wheels)
    const lampK = seg(T.lamp, IN_OUT)
    const driveK = seg(T.drive, LAUNCH)
    const runX = driveK * travel
    const linesK = clamp((t - T.drive[0]) / 160) * (1 - clamp((t - T.drive[0] - 260) / 360))

    const box = rig.querySelector(".ck-box")
    const lbl = rig.querySelector(".ck-label")
    const liv = rig.querySelector(".ck-livery")
    const cab = rig.querySelector(".ck-cab")
    const glow = rig.querySelector(".ck-lamp-glow")
    const shadow = rig.querySelector(".ck-shadow")
    const lines = rig.querySelector(".ck-lines")

    rig.style.transform = `translate3d(${lerp(0, -(CAB_W - CAB_TUCK) / 2, cabK) + runX}px, ${-LIFT * wheelK}px, 0)`
    if (box) {
      box.style.borderRadius = `${lerp(H / 2, 8, squareK)}px ${lerp(H / 2, 6, squareK)}px ${lerp(H / 2, 6, squareK)}px ${lerp(H / 2, 8, squareK)}px`
    }
    if (lbl) {
      lbl.style.opacity = String(1 - labelK)
      lbl.style.transform = `translateY(${-10 * labelK}px)`
    }
    if (liv) liv.style.opacity = String(liveryK)
    const cabX = lerp(-CAB_W + 6, 0, cabK)
    if (cab) {
      cab.style.opacity = String(clamp(cabK * 3))
      cab.style.transform = `translateX(${cabX}px)`
    }
    if (glow) glow.setAttribute("opacity", String(0.55 * lampK))
    if (shadow) shadow.style.opacity = String(wheelK)
    if (lines) lines.style.opacity = String(0.55 * linesK)

    const spin = ((runX / WHEEL_R) * 180) / Math.PI
    rig.querySelectorAll(".ck-wheel").forEach((w) => {
      const front = w.dataset.front === "1"
      w.style.opacity = String(clamp(wheelK * 4))
      w.style.transform = `translate(${front ? cabX : 0}px, ${lerp(WHEEL_HIDDEN, LIFT, wheelK)}px)`
      const s = w.querySelector(".ck-spin")
      if (s) s.style.transform = `rotate(${spin}deg)`
    })
  }, [])

  const handleClick = async () => {
    if (phase !== "idle") return
    // If onAdd returns false (e.g., redirected to login), don't animate
    const allowed = onAdd ? await Promise.resolve(onAdd()) : true
    if (allowed === false) return

    const run = ++runRef.current
    const alive = () => runRef.current === run
    setReturning(false)
    sfx.click()
    setLive("Adding to cart")

    const finish = () => {
      setPhase("done")
      setSlipOn(true)
      setLive(`${doneLabel}. ${eta}.`)
      sfx.chime()
    }

    if (reducedMotion()) {
      finish()
      return
    }

    setPhase("fitting")
    const rect = rigRef.current?.parentElement?.getBoundingClientRect()
    const travel = rect ? window.innerWidth - rect.left + 60 : 900
    const k = kerb.current
    if (k) {
      k.style.transition = "opacity .6s cubic-bezier(.22,1,.36,1) .4s"
      k.style.opacity = ".22"
    }
    window.setTimeout(() => alive() && sfx.latch(), T.cab[0] + 120)
    window.setTimeout(() => alive() && (setPhase("driving"), sfx.pull()), T.drive[0])

    const start = performance.now()
    let slipShown = false
    await new Promise((resolve) => {
      const frame = (now) => {
        if (!alive()) return resolve()
        const t = now - start
        paint(t, travel)
        if (!slipShown && t >= T.slip) {
          slipShown = true
          setSlipOn(true)
        }
        if (t < T.drive[1]) rafRef.current = requestAnimationFrame(frame)
        else resolve()
      }
      rafRef.current = requestAnimationFrame(frame)
    })
    if (!alive()) return
    if (k) k.style.opacity = "0"
    finish()
  }

  const reset = () => {
    runRef.current++
    cancelAnimationFrame(rafRef.current)
    paint(0, 0)
    if (kerb.current) {
      kerb.current.style.transition = "none"
      kerb.current.style.opacity = "0"
    }
    setSlipOn(false)
    setPhase("idle")
    setReturning(true)
    setLive("")
  }

  useEffect(
    () => () => {
      runRef.current++
      cancelAnimationFrame(rafRef.current)
    },
    [],
  )

  const busy = phase !== "idle"
  const gone = phase === "done"

  return (
    <div
      className={`ck-root ${className}`}
      data-phase={phase}
      style={{ "--ck-livery": accent, "--ck-ok": success }}
    >
      <style>{CSS}</style>

      <div className="ck-slot">
        <div className={`ck-slip ${slipOn ? "ck-on" : ""}`} aria-hidden={!slipOn}>
          <svg className="ck-tick" viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="14" cy="14" r="13" />
            <path d="M9 14.5 L12.4 17.8 L19 10.6" />
          </svg>
          <span>
            <span className="ck-slip-head">{doneLabel}</span>
            {eta && <span className="ck-slip-sub">{eta}</span>}
          </span>
          <span className="ck-slip-no">✓</span>
          <span className="ck-route" aria-hidden="true">
            <b />
          </span>
        </div>

        <span ref={kerb} className="ck-kerb" aria-hidden="true" />

        <div
          ref={rigRef}
          className={`ck-rig ${returning ? "ck-return" : ""}`}
          style={{ visibility: gone ? "hidden" : undefined }}
          onAnimationEnd={() => setReturning(false)}
        >
          <span className="ck-shadow" aria-hidden="true" />
          <span className="ck-lines" aria-hidden="true">
            <i style={{ top: 4, width: 34 }} />
            <i style={{ top: 14, width: 48 }} />
            <i style={{ top: 24, width: 26 }} />
          </span>
          <span className="ck-cab" aria-hidden="true">
            <Cab uid={uid} />
          </span>
          <span className="ck-wheel" style={{ left: 32 - WHEEL_R }} aria-hidden="true">
            <Wheel uid={`${uid}a`} />
          </span>
          <span className="ck-wheel" style={{ left: 53 - WHEEL_R }} aria-hidden="true">
            <Wheel uid={`${uid}b`} />
          </span>
          <span className="ck-wheel" data-front="1" style={{ left: `calc(100% - ${CAB_TUCK}px + ${34 - WHEEL_R}px)` }} aria-hidden="true">
            <Wheel uid={`${uid}c`} />
          </span>

          <button
            ref={boxRef}
            type="button"
            className="ck-box"
            onClick={handleClick}
            aria-disabled={busy}
            aria-label={price ? `${label}, ${price}` : label}
            tabIndex={gone ? -1 : undefined}
          >
            <span className="ck-livery" aria-hidden="true">
              <span className="ck-door" style={{ left: 10 }} />
              <span className="ck-door" style={{ left: 16 }} />
              <span className="ck-plate">{badgeText}</span>
              <span className="ck-stripe" />
            </span>
            <span className="ck-label" aria-hidden="true">
              <span className="ck-label-main">
                <Glyph />
                {label}
              </span>
              {price && (
                <>
                  <span className="ck-rule" />
                  <span className="ck-price">{price}</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>

      {gone && (
        <div className="ck-row">
          <button type="button" className="ck-link" onClick={reset}>
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            {resetLabel}
          </button>
          {onViewCart && (
            <button
              type="button"
              className="ck-link !bg-[#6b1025] !text-white !border-[#6b1025] hover:!bg-[#4e0b1b]"
              onClick={onViewCart}
            >
              View Cart →
            </button>
          )}
        </div>
      )}

      <p className="ck-sr" aria-live="polite">
        {live}
      </p>
    </div>
  )
}
