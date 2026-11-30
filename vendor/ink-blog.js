/* Health Class blog · new cat poses for the website, drawn with the app's own engine and parts (vendor/ink.js, the
   copy of www/js/ink.js). Same rules as the app: one even pen line, white body, 6 frames, one small motion per loop.
   Load after ink.js. To add a pose: I.define(name, { w, h, draw(t, K) }) with K.part('head' | 'paw' | 'tail' | 'sit').
   The app can adopt any of these by copying its define() block into www/js/ink.js. */
(function () {
  'use strict';
  var I = window.HCInk;
  if (!I || !I.kit) return;
  var kit = I.kit;

  /* peek: the cat behind a ledge (the curved bar, in rose), chin up, both front paws hanging over the edge.
     Motion: the head bobs 1.4 units, the near ear flicks on frame 3, a blink on frame 5, the tail tip sways behind. */
  I.define('peek', { w: 200, h: 132, draw: function (t, K) {
    var f = Math.round(t * 6) % 6;
    var bob = [0, 0.7, 1.4, 0.9, 0.2, -0.3][f];
    var out = [];
    out = out.concat(K.part('tail', { nodes: [[145, 113, -80, 0, 18], [154, 72, -58, 12, 10], [170, 60, 4, 8, 0]], w: 8, sway: K.wave(t, 7) }));
    out.push(K.line('M12 106C70 115 130 115 188 106', { w: 1.5, c: 'r', boil: 0.5 }));
    out = out.concat(K.part('paw', { x: 80, y: 120 + (f === 3 ? -1.5 : 0), w: 13, l1: 19, l2: 19 }));
    out = out.concat(K.part('paw', { x: 120, y: 120, w: 13, l1: 19, l2: 19 }));
    out = out.concat(K.part('head', { x: 100, y: 68 + bob, s: 1.55, facing: 'f', eyes: kit.blink(t) ? 'closed' : 'open', mouth: 'smile', ears: [f === 2 ? -12 : 0, f === 2 ? 4 : 0], chin: true, whiskers: true }));
    return out;
  } });

  /* reading: the head and paws over the ledge, eyes down on an open letter that rests on it.
     Motion: the eyes move along the line (left to right, then back), one blink. */
  I.define('reading', { w: 200, h: 132, draw: function (t, K) {
    var f = Math.round(t * 6) % 6;
    var dx = [-1.4, -0.6, 0.2, 1, 1.4, 0][f];
    var out = [];
    out.push(K.line('M12 106C70 115 130 115 188 106', { w: 1.5, c: 'r', boil: 0.5 }));
    out = out.concat(K.part('head', { x: 100, y: 62, s: 1.45, facing: 'f', eyes: kit.blink(t) ? 'closed' : 'look', dx: dx, dy: 1.6, mouth: 'small', chin: true }));
    // the letter: a page with 3 lines of writing, held by both paws
    out.push(K.shape('M64 84L136 84L134 118L66 118Z', 'w', { boil: 0.6 }));
    out.push(K.line('M73 94L127 94', { w: 0.8, c: 'p', boil: 0.4 }));
    out.push(K.line('M73 102L121 102', { w: 0.8, c: 'p', boil: 0.4 }));
    out.push(K.line('M73 110L110 110', { w: 0.8, c: 'r', boil: 0.4 }));
    out = out.concat(K.part('paw', { x: 66, y: 122, r: -18, w: 12.5, l1: 10, l2: 10 }));
    out = out.concat(K.part('paw', { x: 134, y: 122, r: 18, w: 12.5, l1: 10, l2: 10 }));
    return out;
  } });
  /* ============================================================================ the Kegel exercises (website)
     Three positions for the Kegel exercise pages, on the brand's curved bar as the mat (rose, like the peek's ledge).
     Each keeps frame 1 as a full picture of the position (it is the still and the reduced-motion frame). */
  var RAD = Math.PI / 180;
  function bell(x, c, w) { var d = (x - c) / w; return Math.exp(-d * d); }

  /* lie-back: on its back on the mat, head on the left resting on the floor, front paws on the chest, knees up and hind
     paws flat (the beginner's Kegel position). Motion: the belly rises and settles 1.6 units (a calm breath through the
     hold), one blink. */
  I.define('lie-back', { w: 220, h: 140, draw: function (t, K) {
    var f = Math.round(t * 6) % 6;
    var br = 0.8 - 0.8 * Math.cos(t * K.TAU);
    function belly(p) { var w = bell(p[0], 112, 26) * (p[1] < 108 ? 1 : 0); return [p[0], p[1] - br * w]; }
    function B(d) { return kit.warp(d, belly); }
    var body = 'M72 92C88 81 104 77 120 78C138 79 152 87 160 100C166 110 166 121 156 124.5C130 126.5 100 126.5 74 124';
    var out = [];
    out.push(K.line('M14 128C80 134 150 134 210 127', { w: 1.5, c: 'r', boil: 0.5 }));
    // the tail, out from under the rump along the mat, its tip turned up
    out = out.concat(K.part('tail', { nodes: [[150, 121, 0, 0, 16], [196, 119, -12, 14, 8], [207, 105, -90, 8, 0]], w: 8.6, sway: f === 3 ? 3 : 0 }));
    // the far leg: knee just behind, its shin down to the mat
    out = out.concat(K.part('leg', { from: [168, 80], to: [182, 124], w: 11, toes: 0, bow: -1 }));
    out = out.concat(K.part('tail', { nodes: [[146, 106, -28, 0, 10], [167, 81, -68, 10, 0]], w: 21 }));
    // the body
    out.push(kit.fill(B(body + 'Z')));
    out.push(K.line(B(body)));
    // the near leg: shin first, then the thigh (the haunch) over its top, the knee a round cap
    out = out.concat(K.part('leg', { from: [176, 76], to: [195, 125], w: 12, toes: 2, bow: -1 }));
    out = out.concat(K.part('tail', { nodes: [[152, 110, -26, 0, 10], [175, 78, -70, 12, 0]], w: 24, stopB: 0.35 }));
    // the head on the floor, crown to the left, tipped back
    out = out.concat(K.part('head', { x: 48, y: 101, s: 1.2, facing: 'f', tilt: -26, eyes: kit.blink(t) ? 'closed' : 'open', mouth: 'smile', chin: true, whiskers: true }));
    // the front paws folded on the belly, pointing to the knees
    out = out.concat(kit.move(K.part('paw', { x: 121, y: 88, r: 262, w: 11, l1: 16, l2: 18, toes: 2, toeSide: 'tip' }), belly));
    out = out.concat(kit.move(K.part('paw', { x: 114, y: 101, r: 266, w: 11, l1: 14, l2: 16, toes: 2 }), belly));
    return out;
  } });

  /* bridge: on its back on the mat, head and shoulders down, hips lifted in a bridge, knees bent over the hind paws,
     front paws folded on the belly, the tail out of sight behind (the bridge with a Kegel). Frame 1 is the top of the bridge.
     Motion: the hips sink 2.4 units and come back up (fading out toward the shoulders and the paws), one blink. */
  I.define('bridge', { w: 220, h: 140, draw: function (t, K) {
    var sink = 1.2 - 1.2 * Math.cos(t * K.TAU);
    function hip(p) { var w = kit.sstep(84, 150, p[0]) * Math.max(0, Math.min(1, (123 - p[1]) / 26)); return [p[0], p[1] + sink * w]; }
    var body = 'M70 96C84 79 118 62 148 60C160 59 168 68 163 80C146 92 116 104 98 119C93 124.5 84 126.5 72 124.5';
    var out = [];
    out.push(K.line('M14 128C80 134 150 134 210 127', { w: 1.5, c: 'r', boil: 0.5 }));
    var cat = [];
    // the far leg: shin, then thigh
    cat = cat.concat(K.part('leg', { from: [170, 73], to: [178, 124], w: 11, toes: 0, bow: -1 }));
    cat = cat.concat(K.part('tail', { nodes: [[140, 80, -18, 0, 10], [169, 72, -6, 10, 0]], w: 21 }));
    // the body
    cat.push(kit.fill(body + 'Z'));
    cat.push(K.line(body));
    // the near leg: shin, then the thigh over its top, in line with the body (the bridge)
    cat = cat.concat(K.part('leg', { from: [181, 72], to: [191, 125], w: 12, toes: 2, bow: -1 }));
    cat = cat.concat(K.part('tail', { nodes: [[146, 80, -16, 0, 10], [180, 70, -4, 12, 0]], w: 24, stopB: 0.3 }));
    // the front paws folded on the belly, pointing to the knees
    cat = cat.concat(K.part('paw', { x: 127, y: 77, r: 248, w: 11, l1: 16, l2: 18, toes: 2 }));
    cat = cat.concat(K.part('paw', { x: 121, y: 90, r: 252, w: 11, l1: 14, l2: 16, toes: 2 }));
    out = out.concat(kit.move(cat, hip));
    out = out.concat(K.part('head', { x: 48, y: 101, s: 1.2, facing: 'f', tilt: -26, eyes: kit.blink(t) ? 'closed' : 'open', mouth: 'smile', chin: true, whiskers: true }));
    return out;
  } });

  /* breathe: sitting tall, eyes closed, the near front paw resting low on the belly (belly breathing, the let-go).
     Motion: the body breathes 2.5% taller and back about the ground, the paw riding out and up with the belly. */
  I.define('breathe', { w: 200, h: 200, draw: function (t, K) {
    var tall = 1.0125 - 0.0125 * Math.cos(t * K.TAU), G = 182;
    var cat = K.part('sit', { y: G, near: false, tall: tall, head: { eyes: 'closed', mouth: 'small', tilt: 4 } });
    // the near foreleg bent at the elbow: the upper arm down the chest, the forearm across the belly, the paw resting on
    // it (the forearm first, so the elbow's round white covers its open end)
    var sh = cat.at.shoulder, k = tall - 1;
    var elbow = [121 + k * 40, G - (G - 141) * tall], paw = [97 + k * 70, G - (G - 140) * tall];
    var fore = K.part('leg', { from: [elbow[0] - 2, elbow[1] - 2], to: paw, w: 11, toes: 2, bow: 1.5 });
    var upper = K.part('tail', { nodes: [[sh[0], sh[1] - 4, 80, 0, 10], [elbow[0], elbow[1], 80, 10, 0]], w: 11.5 });
    return cat.concat(fore, upper);
  } });

})();
