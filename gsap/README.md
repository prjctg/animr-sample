# gsap — GSAP animation library

Use GSAP (GreenSock Animation Platform) to tween DOM/SVG properties with easing and timeline control.

---

## Import

```js
import { gsap } from 'https://cdn.jsdelivr.net/npm/gsap@3/+esm';
```

---

## Official docs

- [GSAP documentation](https://gsap.com/docs/v3/)
- [gsap.to / gsap.from](https://gsap.com/docs/v3/GSAP/gsap.to())
- [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/)
- [Easing functions](https://gsap.com/docs/v3/Eases/)

---

## Animr integration notes

- Create a GSAP tween inside a `G.on(LINE)` or `G.on(SYL)` handler — GSAP manages the animation internally, no TICK needed for tweened properties.
- On `G.TYPE.SEEK`, call `gsap.killTweensOf(target)` for all active targets, then reset properties to their ground state.
- On `G.TYPE.UNINIT`, also call `gsap.killAll()` to stop any lingering tweens.
- GSAP timelines pair well with `G.on(LINE)` for per-line entrance/exit choreography: `tl.play()` on LINE start, `tl.reverse()` on `G.off(LINE)`.
- Avoid `gsap.globalTimeline` manipulation — it affects tweens outside your module.

---

## Samples

No working samples yet. See [_placeholder/README.md](_placeholder/README.md) for ideas.
