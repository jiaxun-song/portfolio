# Native home-page Hero

`NativeHeroScene` replaces the hosted Unicorn Studio embed with an original WebGL2 renderer. It has no runtime dependencies beyond React and the browser. `public/images/hero/` contains the two existing portrait PNGs from Jade's scene, downloaded locally so the page does not depend on the scene host.

- `renderer.ts`: image upload, original desktop/mobile crop, pointer brush history, visibility/resize handling, and GPU resource cleanup.
- `shaders.ts`: independent portrait compositing, fading helmet reveal, and procedural glass ornaments. No Unicorn SDK, exported shaders, or scene JSON is shipped.
- `hero.module.css`: local portrait fallback if WebGL is unavailable or its context is lost.

The helmet brush follows the pointer on animation frames with exponential smoothing (response 28/s, no spring bounce). It eases in once per gesture (about 72 ms to 90% strength), holds for 200 ms, then eases out over 1.6 seconds of wall time. Connected segments are sampled at up to 30 Hz with 64 history slots; pointer events only update the target. New segments inherit the brush strength instead of restarting a fade-in. The tip starts fresh on re-entry, so it never draws a bridge across an exit. These timings are named constants at the top of `renderer.ts`. Pointer bounds are cached until scroll/resize.

The wash is rendered to a separate, linearly filtered RGBA framebuffer at half CSS resolution, capped at 640 pixels on its longest side. The portrait and glass retain their original rendering resolution. This limits the expensive stroke loop to the soft mask, instead of repeating it at full device resolution. The smaller initial brush spreads outward with drifting noise and pigment grain. Only the reveal mask changes: helmet lettering stays undistorted. This is a procedural watercolor effect, not a fluid simulation. Both programs and the offscreen resources are released on teardown/context loss.

The portrait artwork and primary framing match the reference. Ornament geometry, glass lighting, and the brush simulation are approximations; they are not a pixel-identical reproduction of Unicorn's proprietary renderer. Coarse pointers show the portrait without a touch interaction, preserving page scrolling. Reduced motion renders a still frame. Offscreen and hidden-tab animation is suspended.

The original integration remains recoverable from Git history. Removing the integration does not change or cancel the user's Unicorn billing subscription.


2026-12-21 verification: TypeScript and targeted ESLint passed. Local Chromium exercised curved pointer movement, departure/fade, and reduced-motion mode; the canvas rendered with no WebGL error. No measured device FPS guarantee or production deployment is included.
