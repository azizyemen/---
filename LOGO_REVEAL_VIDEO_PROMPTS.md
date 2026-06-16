# Cinematic Logo Reveal — AI Video Prompt Package
### AlKhalifi Trading Company · شركة الخليفي للتجارة
*Automotive spare parts & trading · "رواد قطع غيار السيارات منذ عقود"*

A production-ready prompt pack for generating an ultra-premium cinematic logo reveal
with a text-to-video / image-to-video model (Sora, Google Veo 3, Runway Gen-4,
Kling 2.x, Luma Dream Machine, Pika). Specs: **8–12s · 16:9 · 4K/8K upscale ·
Hollywood corporate brand intro**.

> **Tip:** Most models cap a single generation at ~5–10s. The cleanest path is to
> generate the five scenes below as separate clips, then assemble + add the
> soundtrack in an editor (Premiere / DaVinci Resolve / CapCut). For image-to-video
> models, seed Scene 3–5 with your real logo PNG so the brand mark stays accurate.

---

## 0. Global Style Block (prepend to every prompt)

```
Ultra-realistic CGI, Hollywood-quality cinematic commercial, luxury corporate
branding intro. Photorealistic ray-traced rendering, dramatic volumetric lighting,
cinematic lens flares, shallow depth of field, high-contrast metallic reflections.
Color palette: deep black background with metallic gold (#d9b15a) and brushed
silver (#c9ccd1) accents, subtle royal-blue (#2f7ec8) rim light. Smooth elegant
camera motion on a virtual cinema dolly, anamorphic look, 35mm, 24fps motion blur.
8K, masterpiece, award-winning motion graphics, commercial-grade, no text artifacts.
```

### Universal Negative Prompt
```
low quality, blurry, jpeg artifacts, watermark, signature, distorted logo,
misspelled text, garbled arabic letters, extra letters, warped typography,
cartoon, flat lighting, oversaturated, plastic look, cheap render, flicker,
shaky camera, fast cuts, people, faces, hands, brand logos other than AlKhalifi.
```

---

## Scene 1 — The Beginning (0:00–0:02)
```
Pitch-black atmospheric void. Tiny particles of golden light and fine metallic
dust drift slowly through the air, catching faint reflections on an unseen polished
metal floor. A deep cinematic bass impact ripples the darkness. Thin glowing golden
energy lines ignite and trace intricate mechanical engineering patterns — like
exploded automotive blueprints drawn in light. Slow push-in, extreme shallow depth
of field, volumetric haze, anamorphic lens flares.
```
**Camera:** slow dolly-in from black. **Mood:** mysterious, premium, anticipatory.

---

## Scene 2 — Mechanical Formation (0:02–0:05)
```
Premium automotive components materialize out of the darkness one by one: precision
steel gears, brushed brake discs, engine pistons, polished bearings and intricate
mechanical assemblies. They rotate slowly in cinematic slow motion, suspended in a
dark studio void, lit by dramatic golden volumetric beams and silver rim light.
Macro detail on machined metal surfaces, realistic reflections, floating gold dust,
shallow depth of field. Elegant orbiting camera move.
```
**Camera:** smooth slow orbit + slight crane. **Mood:** engineering precision, luxury.

---

## Scene 3 — Brand Emergence (0:05–0:07)
```
The floating automotive components and golden particles are pulled inward by a
powerful unseen energy force, converging toward the center of frame. Metallic
fragments swirl and fuse. From the core, a logo begins to forge itself out of
brushed metal with illuminated gold accents — a bold stylized double-chevron "K"
emblem inside a sleek square. Sparks of gold energy, molten-metal glow cooling into
solid brushed steel. Prestigious, established, trustworthy. Push-in continues.
```
**Image-to-video:** supply the real AlKhalifi logo PNG as the convergence target /
end frame so the mark resolves accurately. **Camera:** continued push-in.

---

## Scene 4 — Hero Reveal (0:07–0:09.5)
```
The completed AlKhalifi emblem stands prominently centered against a premium dark
background, forged from brushed metal with gold accents. A single cinematic light
sweep glides across the logo surface, revealing fine machined metallic detail and
crisp reflections. The logo holds, hero-lit, with a soft golden glow and floating
dust around it. Volumetric god-rays behind. Static elegant framing with a barely
perceptible push-in.
```
**Typography (add in editor for guaranteed-correct Arabic):**
- Primary (fades in first): **شركة الخليفي للتجارة** — gold gradient, Cairo/Tajawal Bold.
- Tagline (fades in second): **رواد قطع غيار السيارات منذ عقود** — light silver, letter-spaced.

> ⚠️ Don't trust the video model to render Arabic glyphs. Generate the logo + empty
> space, then composite the Arabic text as a clean overlay in your editor.

---

## Scene 5 — Final Impact (0:09.5–0:11)
```
A subtle golden energy pulse radiates outward from the logo in a clean expanding
ring. The camera slowly pushes in for the final lockup as cinematic gold particles
continue drifting around the scene. The emblem glows with quiet authority. End on a
luxurious, powerful, memorable brand lockup, holding steady. Gentle vignette,
anamorphic flare, premium finish.
```
**Camera:** slow final push-in, settle and hold. **Mood:** powerful, conclusive.

---

## Audio Direction (for the editor / music + SFX pass)
| Cue | Timing | Sound |
|-----|--------|-------|
| Sub-bass impact | 0:00 | Deep cinematic boom out of silence |
| Rising tension | 0:02–0:07 | Orchestral swell + metallic assembly clicks, gear whirs, mechanical clinks |
| Whoosh / pull-in | 0:05–0:07 | Energy whoosh as particles converge |
| Logo hit | 0:07 | Powerful brass + percussion "stinger" on logo lock |
| Light sweep | 0:08 | Bright metallic shimmer |
| Final pulse | 0:09.5 | Warm sub-bass pulse + soft tail reverb |

Style: epic corporate / automotive trailer score, brass, taiko-style hits, refined
sound design worthy of a global automotive brand. Recommended royalty-free sources:
Artlist, Epidemic Sound, Soundstripe ("cinematic logo / corporate impact").

---

## Model-Specific Notes
- **Sora / Veo 3:** paste Global Style Block + the scene prompt together; Veo 3 can
  add native SFX — describe the audio inline. Generate per-scene, 16:9, max quality.
- **Runway Gen-4 / Kling 2.x (image-to-video):** upload the AlKhalifi logo as the
  reference/last frame for Scenes 3–5 to lock brand accuracy; keep motion "low–medium".
- **Luma / Pika:** use the keyframe feature — first frame dark/particles, last frame
  the logo — for clean morph reveals.
- **Upscale & finish:** Topaz Video AI to 4K/8K, then grade for gold/teal contrast.

---

## Assembly Checklist
1. Generate Scenes 1–5 (or one continuous 10s clip if your model allows).
2. Trim & crossfade scene boundaries (≈0.2–0.4s dissolves) on a 16:9 timeline.
3. Composite Arabic typography overlays in Scene 4 (Cairo/Tajawal, gold gradient).
4. Add soundtrack + SFX per the audio table; sync the logo hit to Scene 4 lock.
5. Color grade (gold highlights, deep blacks), add subtle film grain + vignette.
6. Export 16:9, 4K/8K, H.264/H.265, ~10–12s.

> A working browser-rendered approximation of this reveal lives in
> [`logo-reveal.html`](./logo-reveal.html) — open it to preview timing, motion and
> typography, or screen-record it as a quick draft.
