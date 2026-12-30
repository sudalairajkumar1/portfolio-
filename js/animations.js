(function () {
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Lerped Desktop Cursor
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!isTouch && dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener("mousemove", e => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
  }

  // 2. Magnetic Buttons
  if (!isTouch && !reduced) {
    document.querySelectorAll(".magnetic").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.28;
        const y = (e.clientY - r.top - r.height / 2) * 0.28;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  // 3. Right-side Portrait Mouse 3D Parallax (preserves photo untouched)
  const stage = document.getElementById("portraitStage");
  if (!isTouch && !reduced && stage) {
    stage.addEventListener("mousemove", e => {
      const r = stage.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = `perspective(1100px) rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg) scale3d(1.02,1.02,1.02)`;
    });
    stage.addEventListener("mouseleave", () => { stage.style.transform = ""; });
  }

  // 4. Project Card 3D Tilt
  window.initTilt = function () {
    if (isTouch || reduced) return;
    document.querySelectorAll("[data-tilt]").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(950px) rotateY(${dx * 9}deg) rotateX(${-dy * 9}deg) translate3d(0,-5px,0)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  };
  window.initTilt();

  // 5. GSAP ScrollTrigger + Mouse-Scroll Velocity Skew & Choreography
  if (!reduced && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-anim", {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: "power3.out",
      clearProps: "transform"
    });

    // Velocity skew on scroll-cards (subtle, clamped)
    const skewSetter = gsap.quickSetter(".scroll-card", "skewY", "deg");
    const clamp = gsap.utils.clamp(-4.5, 4.5);
    let currentSkew = 0;

    ScrollTrigger.create({
      onUpdate: self => {
        const v = clamp(self.getVelocity() / -260);
        if (Math.abs(v) > Math.abs(currentSkew)) {
          currentSkew = v;
          gsap.to({ val: currentSkew }, {
            val: 0,
            duration: 0.45,
            ease: "power2.out",
            onUpdate() { skewSetter(this.targets()[0].val); }
          });
        }
      }
    });

    gsap.utils.toArray(".scroll-card").forEach(card => {
      gsap.from(card, {
        y: 38,
        opacity: 0,
        duration: 0.78,
        ease: "power2.out",
        scrollTrigger: { trigger: card, start: "top 88%", once: true }
      });
    });

    // Ambient blobs mouse-scroll depth parallax
    gsap.to(".blob-a", {
      yPercent: 28,
      xPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1.2 }
    });
    gsap.to(".blob-b", {
      yPercent: -30,
      xPercent: -14,
      ease: "none",
      scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1.4 }
    });

    // Right portrait subtle scroll parallax
    if (stage) {
      gsap.to(stage, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 }
      });
    }

    // Pinned Horizontal Storytelling Track
    const track = document.getElementById("horizontalTrack");
    const storySec = document.querySelector(".story-section");
    const meter = document.getElementById("storyMeterFill");
    if (track && storySec) {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 80),
        ease: "none",
        scrollTrigger: {
          trigger: storySec,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
          onUpdate: self => { if (meter) meter.style.width = (self.progress * 100) + "%"; }
        }
      });
    }

    // Education Timeline Scrub
    const tlLine = document.getElementById("timelineProgress");
    const tlSec = document.getElementById("education");
    if (tlLine && tlSec) {
      gsap.to(tlLine, {
        height: "100%",
        ease: "none",
        scrollTrigger: { trigger: tlSec, start: "top 75%", end: "bottom 75%", scrub: true }
      });
    }
  }
})();
