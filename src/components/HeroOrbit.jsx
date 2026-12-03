import { useEffect, useRef, useState } from "react";

const ORBITS = [
  { label: "AI & software", icon: "\u2318", rx: 330, ry: 190, tilt: -25, speed: 0.0002, angle: 2.4, depth: 22 },
  { label: "Security", icon: "\u2733", rx: 340, ry: 170, tilt: 20, speed: -0.00016, angle: 0.2, depth: 14 },
  { label: "Connected systems", icon: "R", rx: 300, ry: 240, tilt: 70, speed: 0.00013, angle: 4.2, depth: 30 },
];

const SVG_NS = "http://www.w3.org/2000/svg";

function getOrbitPosition(orbit, angle) {
  const tilt = orbit.tilt * Math.PI / 180;
  const x = orbit.rx * Math.cos(angle);
  const y = orbit.ry * Math.sin(angle);

  return [
    500 + x * Math.cos(tilt) - y * Math.sin(tilt),
    500 + x * Math.sin(tilt) + y * Math.cos(tilt),
  ];
}

export default function HeroOrbit() {
  const rootRef = useRef(null);
  const ringsRef = useRef(null);
  const logoRef = useRef(null);
  const chipsRef = useRef([]);
  const [ripple, setRipple] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const rings = ringsRef.current;
    const logo = logoRef.current;
    const chipElements = chipsRef.current;
    if (!root || !rings || !logo || chipElements.length !== ORBITS.length) return undefined;

    const makeEllipse = (orbit, className) => {
      const ellipse = document.createElementNS(SVG_NS, "ellipse");
      ellipse.setAttribute("cx", "500");
      ellipse.setAttribute("cy", "500");
      ellipse.setAttribute("rx", String(orbit.rx));
      ellipse.setAttribute("ry", String(orbit.ry));
      if (orbit.tilt) ellipse.setAttribute("transform", `rotate(${orbit.tilt} 500 500)`);
      if (className) ellipse.setAttribute("class", className);
      rings.appendChild(ellipse);
    };

    makeEllipse({ rx: 460, ry: 460 }, "outer");
    ORBITS.forEach((orbit) => makeEllipse(orbit));

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionPreference.matches;
    let visible = true;
    let last = performance.now();
    let frame = 0;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const states = chipElements.map((element, index) => ({
      element,
      orbit: ORBITS[index],
      state: "orbit",
      hover: false,
      rate: 1,
      position: getOrbitPosition(ORBITS[index], ORBITS[index].angle),
    }));

    const onPointerMove = (event) => {
      if (event.target instanceof Element && event.target.closest(".hero-orbit__chip")) return;
      const rect = root.getBoundingClientRect();
      mouse.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    };
    const onMotionPreferenceChange = (event) => {
      reduceMotion = event.matches;
      if (reduceMotion) {
        mouse.x = 0;
        mouse.y = 0;
        states.forEach((state) => {
          state.position = getOrbitPosition(state.orbit, state.orbit.angle);
          state.state = "orbit";
        });
        logo.style.transform = "translate(-50%, -50%)";
        rings.style.transform = "none";
      }
    };

    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", onPointerLeave);
    motionPreference.addEventListener?.("change", onMotionPreferenceChange);

    const chipCleanups = states.map((state) => {
      const { element } = state;
      const onEnter = () => { state.hover = true; };
      const onLeave = () => { state.hover = false; };
      const onPointerDown = (event) => {
        if (event.button !== 0) return;
        state.state = "drag";
        element.classList.add("drag");
        element.setPointerCapture(event.pointerId);
      };
      const onChipPointerMove = (event) => {
        if (state.state !== "drag") return;
        const rect = root.getBoundingClientRect();
        const marginX = Math.min(480, element.offsetWidth / rect.width * 500);
        const marginY = Math.min(480, element.offsetHeight / rect.height * 500);
        const x = (event.clientX - rect.left) / rect.width * 1000;
        const y = (event.clientY - rect.top) / rect.height * 1000;
        state.position = [
          Math.min(1000 - marginX, Math.max(marginX, x)),
          Math.min(1000 - marginY, Math.max(marginY, y)),
        ];
      };
      const drop = () => {
        if (state.state !== "drag") return;
        if (reduceMotion) {
          state.position = getOrbitPosition(state.orbit, state.orbit.angle);
          state.state = "orbit";
        } else {
          state.state = "return";
        }
        element.classList.remove("drag");
      };
      const onKeyDown = (event) => {
        const direction = {
          ArrowLeft: -1,
          ArrowDown: -1,
          ArrowRight: 1,
          ArrowUp: 1,
        }[event.key];
        if (!direction) return;
        event.preventDefault();
        state.orbit.angle += direction * (event.shiftKey ? 0.35 : 0.12);
        state.position = getOrbitPosition(state.orbit, state.orbit.angle);
        state.state = "orbit";
      };

      element.addEventListener("pointerenter", onEnter);
      element.addEventListener("pointerleave", onLeave);
      element.addEventListener("pointerdown", onPointerDown);
      element.addEventListener("pointermove", onChipPointerMove);
      element.addEventListener("pointerup", drop);
      element.addEventListener("pointercancel", drop);
      element.addEventListener("keydown", onKeyDown);

      return () => {
        element.removeEventListener("pointerenter", onEnter);
        element.removeEventListener("pointerleave", onLeave);
        element.removeEventListener("pointerdown", onPointerDown);
        element.removeEventListener("pointermove", onChipPointerMove);
        element.removeEventListener("pointerup", drop);
        element.removeEventListener("pointercancel", drop);
        element.removeEventListener("keydown", onKeyDown);
      };
    });

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; })
      : null;
    observer?.observe(root);

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const delta = Math.min(now - last, 50);
      last = now;
      if (!visible) return;

      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      states.forEach((state) => {
        const { element, orbit } = state;
        const desiredRate = state.hover || state.state === "drag" ? 0.12 : 1;
        state.rate += (desiredRate - state.rate) * 0.08;
        if (!reduceMotion) orbit.angle += orbit.speed * delta * state.rate;

        const target = getOrbitPosition(orbit, orbit.angle);
        if (state.state === "orbit") {
          state.position = target;
        } else if (state.state === "return") {
          state.position = [
            state.position[0] + (target[0] - state.position[0]) * 0.09,
            state.position[1] + (target[1] - state.position[1]) * 0.09,
          ];
          if (Math.hypot(target[0] - state.position[0], target[1] - state.position[1]) < 3) {
            state.state = "orbit";
          }
        }

        const parallaxX = reduceMotion ? 0 : -mouse.x * orbit.depth;
        const parallaxY = reduceMotion ? 0 : -mouse.y * orbit.depth;
        const scale = state.hover || state.state === "drag" ? 1.08 : 1;
        element.style.left = `${state.position[0] / 10}%`;
        element.style.top = `${state.position[1] / 10}%`;
        element.style.transform = `translate(-50%, -50%) translate(${parallaxX}px, ${parallaxY}px) scale(${scale})`;
      });

      if (!reduceMotion) {
        const bob = Math.sin(now / 1100) * 6;
        logo.style.transform = `translate(-50%, -50%) translate(${mouse.x * 10}px, ${mouse.y * 10 + bob}px)`;
        rings.style.transform = `translate(${mouse.x * 8}px, ${mouse.y * 8}px)`;
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      motionPreference.removeEventListener?.("change", onMotionPreferenceChange);
      chipCleanups.forEach((cleanup) => cleanup());
      rings.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="hero-art hero-orbit"
      role="group"
      aria-label="ActivStudios service orbit. Drag a chip or use the arrow keys to move it."
    >
      <svg className="hero-orbit__rings" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" ref={ringsRef} />
      <div className="hero-orbit__glow" aria-hidden="true" />
      <span className="hero-orbit__spark" style={{ left: "70%", top: "15%" }} aria-hidden="true" />
      <span className="hero-orbit__spark hero-orbit__spark--second" style={{ left: "12%", top: "58%" }} aria-hidden="true" />
      <span className="hero-orbit__spark hero-orbit__spark--third" style={{ left: "15%", top: "80%" }} aria-hidden="true" />

      <button
        ref={logoRef}
        className="hero-orbit__logo"
        type="button"
        aria-label="ActivStudios logo; create a ripple"
        onClick={() => setRipple((current) => current + 1)}
      >
        <span className="hero-orbit__mark">A</span>
        <span className="hero-orbit__name">STUDIOS</span>
        {ripple > 0 && <span key={ripple} className="hero-orbit__ripple" onAnimationEnd={() => setRipple((current) => current === ripple ? 0 : current)} />}
      </button>

      {ORBITS.map((orbit, index) => (
        <button
          key={orbit.label}
          ref={(element) => { chipsRef.current[index] = element; }}
          className="hero-orbit__chip"
          type="button"
          aria-label={`Move ${orbit.label} orbit chip with the arrow keys`}
          title="Drag to move or use the arrow keys"
        >
          <span className="hero-orbit__chip-icon" aria-hidden="true">{orbit.icon}</span>
          <span>{orbit.label}</span>
        </button>
      ))}

      <span className="hero-orbit__count" aria-hidden="true">{"01 \u2014 03"}</span>
    </div>
  );
}
