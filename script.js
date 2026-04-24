gsap.registerPlugin(MotionPathPlugin);



const SLIDES = [
  {
    path: '#s1-path',
    A: { el: '#s1-A', start: 0,   dur: 3.5, ease: 'power2.inOut' },
    B: { el: '#s1-B', start: 0.5, dur: 6.0, ease: 'sine.inOut'   },
  },
  {
    path: '#s2-path',
    A: { el: '#s2-A', start: 0,   dur: 2.8, ease: 'none'         },
    B: { el: '#s2-B', start: 0.5, dur: 5.6, ease: 'power1.inOut' },
  },
  {
    path: '#s3-path',
    A: { el: '#s3-A', start: 0,   dur: 4.2, ease: 'expo.inOut'   },
    B: { el: '#s3-B', start: 0.5, dur: 7.0, ease: 'sine.in'      },
  },
  {
    path: '#s4-path',
    A: { el: '#s4-A', start: 0,   dur: 4.0, ease: 'power3.inOut' },
    B: { el: '#s4-B', start: 0.5, dur: 6.5, ease: 'power1.inOut' },
  },
];

function makeLoop(shapeEl, pathSel, start, duration, ease) {
  return gsap.to(shapeEl, {
    motionPath: {
      path: pathSel,
      align: pathSel,
      alignOrigin: [0.5, 0.5],  
      autoRotate: true,
      start: start,
      end: start + 1,           
    },
    duration,
    ease,
    repeat: -1,
    paused: true,
  });
}

let pool = [];

function buildAll() {
  pool = SLIDES.map((cfg) => {
    const twA = makeLoop(cfg.A.el, cfg.path, cfg.A.start, cfg.A.dur, cfg.A.ease);
    const twB = makeLoop(cfg.B.el, cfg.path, cfg.B.start, cfg.B.dur, cfg.B.ease);
    return [twA, twB];
  });
}

function activateSlide(index) {
  pool.forEach(([a, b], i) => {
    if (i === index) { a.play(); b.play(); }
    else             { a.pause(); b.pause(); }
  });
}

new Swiper('.swiper', {
  loop: false,
  speed: 700,
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  on: {
    init() {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        buildAll();
        activateSlide(0);
      }));
    },
    slideChangeTransitionStart(sw) {
      activateSlide(sw.activeIndex);
    },
  },
});
