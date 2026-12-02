"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, Landmark, Map as MapIcon, Network, Repeat, Satellite, ShieldCheck, Ticket } from "lucide-react";
import type { Scene3D } from "./scene3d";
import { CHAPTER_COUNT, getChapters, getDone, getNow, getStats, getTags, type Row } from "./storyData";
import { useLang } from "../lib/i18n";
import { asset } from "../lib/asset";
import styles from "./heroStory.module.css";

const STEP_SECONDS = 4.5;
const COUNT = CHAPTER_COUNT;
const STEP_COUNT = 4; // every chapter explains four steps
const ICONS = { network: Network, repeat: Repeat, shield: ShieldCheck, ticket: Ticket, satellite: Satellite, map: MapIcon, bank: Landmark };
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Scroll progress 0..1 mapped to a story position (0 = front page), resting a moment on every chapter. */
const toStory = (p: number) => {
  const v = p * COUNT;
  const i = Math.min(COUNT - 1, Math.floor(v));
  return i + ease(clamp((v - i - 0.08) / 0.84));
};

export default function HeroStory({ goto }: { goto: (id: string) => (e: React.MouseEvent) => void }) {
  const { lang, t } = useLang();
  const chapters = useMemo(() => getChapters(lang), [lang]);
  const now = useMemo(() => getNow(lang), [lang]);
  const done = useMemo(() => getDone(lang), [lang]);
  const stats = useMemo(() => getStats(lang), [lang]);
  const tags = useMemo(() => getTags(lang), [lang]);
  const tabs = [
    { key: "now", label: t("Working on", "Sedang dikerjakan"), rows: now },
    { key: "done", label: t("Completed", "Selesai"), rows: done },
  ] as const;
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const personRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const lightRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hitRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const layerRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // which step is being explained; mirrored in a ref so the animation loop can read it
  const [beat, setBeat] = useState({ chapter: 0, step: 0, held: false, run: 0 });
  const beatRef = useRef({ chapter: 0, step: 0, held: false, start: 0 });

  const choose = (chapter: number, step: number, held: boolean) => {
    beatRef.current = { chapter, step, held, start: performance.now() };
    setBeat((b) => ({ chapter, step, held, run: b.run + 1 }));
  };
  const chooseRef = useRef(choose);
  const [tab, setTab] = useState<"now" | "done">("now");
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current, stage = stageRef.current, canvas = canvasRef.current, person = personRef.current;
    const light = lightRef.current, layer = layerRef.current;
    if (!root || !stage || !canvas || !person || !light || !layer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: Scene3D | null = null;
    let w = 0, h = 0, span = 1, top = 0;
    // measured only on resize: reading the layout on every frame is what makes scrolling stutter
    const measure = () => {
      w = stage.clientWidth; h = stage.clientHeight;
      top = root.getBoundingClientRect().top + window.scrollY;
      span = Math.max(1, root.offsetHeight - window.innerHeight);
      scene?.resize(w, h);
    };
    measure();

    const pointer = { x: 0, y: 0, on: false };
    const soft = { px: 0, py: 0, x: 0, y: 0, glow: 0, s: 0 };
    const onPointer = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
      if (!pointer.on) { soft.x = pointer.x; soft.y = pointer.y; }
      pointer.on = true;
    };
    const onLeave = () => { pointer.on = false; };
    stage.addEventListener("pointermove", onPointer);
    stage.addEventListener("pointerdown", onPointer);
    stage.addEventListener("pointerleave", onLeave);

    // remembered per element: labels are re-created when the chapter changes and must be styled again
    const cache = new WeakMap<HTMLElement, Record<string, string>>();
    const set = (el: HTMLElement, prop: string, value: string) => {
      let seen = cache.get(el);
      if (!seen) cache.set(el, (seen = {}));
      if (seen[prop] === value) return;
      seen[prop] = value;
      el.style.setProperty(prop, value);
    };

    let raf = 0, last = performance.now(), visible = true;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = (rate: number) => 1 - Math.exp(-dt * rate);
      const target = reduce ? 0 : toStory(clamp((window.scrollY - top) / span));
      soft.s += (target - soft.s) * k(6);
      if (Math.abs(target - soft.s) < 0.0008) soft.s = target;
      const s = soft.s;
      const into = ease(clamp(s));
      const narrow = w < 900;

      soft.px += ((pointer.on ? pointer.x / w - 0.5 : 0) - soft.px) * k(4);
      soft.py += ((pointer.on ? pointer.y / h - 0.5 : 0) - soft.py) * k(4);
      soft.x += (pointer.x - soft.x) * k(10);
      soft.y += (pointer.y - soft.y) * k(10);
      soft.glow += ((pointer.on && s < 0.5 ? 1 : 0) - soft.glow) * k(6);

      // only transform and opacity change per frame, which the graphics card can do cheaply
      const personScale = 1 - into * (narrow ? 0.3 : 0.42);
      // on the front page the portrait stands right of the task board
      const moveX = (narrow ? 0 : w * (0.17 + into * 0.23)) + soft.px * 16;
      const moveY = (narrow ? into * h * 0.3 : 0) + soft.py * 6;
      set(person, "transform", `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0) scale(${personScale.toFixed(4)})`);
      set(layer, "opacity", clamp(1 - into * 1.25).toFixed(3)); // the explanation takes the stage
      set(light, "transform", `translate3d(${soft.x.toFixed(0)}px, ${soft.y.toFixed(0)}px, 0)`);
      set(light, "opacity", soft.glow.toFixed(2));

      // colour under the light: position inside the portrait, computed from layout offsets
      if (soft.glow > 0.01) {
        const pw = person.offsetWidth, ph = person.offsetHeight;
        const originX = person.offsetLeft + pw / 2 + moveX, originY = person.offsetTop + ph + moveY;
        set(person, "--mx", `${(pw / 2 + (soft.x - originX) / personScale).toFixed(0)}px`);
        set(person, "--my", `${(ph + (soft.y - originY) / personScale).toFixed(0)}px`);
      }
      set(person, "--glow", soft.glow.toFixed(2));

      if (!reduce) {
        const show = (el: HTMLElement | null, o: number, shift: number) => {
          if (!el) return;
          set(el, "opacity", o.toFixed(3));
          set(el, "visibility", o < 0.02 ? "hidden" : "visible");
          set(el, "--shift", `${shift.toFixed(1)}px`);
        };
        show(introRef.current, clamp(1 - s * 2.2), -s * 90);
        chapterRefs.current.forEach((el, i) => show(el, clamp(1 - Math.abs(s - (i + 1)) * 1.9), (i + 1 - s) * 90));
        const current = Math.round(s);
        dotRefs.current.forEach((el, i) => {
          const v = i === current ? "step" : "false";
          if (el && el.getAttribute("aria-current") !== v) el.setAttribute("aria-current", v);
        });
      }

      // play the steps of the chapter on screen, one after another
      const chapter = Math.round(s);
      let b = beatRef.current;
      if (chapter !== b.chapter) { chooseRef.current(chapter, 0, false); b = beatRef.current; }
      let elapsed = (now - b.start) / 1000;
      // a step picked by the visitor stays a while longer before the tour resumes
      if (chapter > 0 && elapsed > STEP_SECONDS * (b.held ? 3 : 1)) {
        chooseRef.current(chapter, (b.step + 1) % STEP_COUNT, false);
        b = beatRef.current;
        elapsed = 0;
      }
      const pins = scene?.render(reduce ? 4 : now / 1000, s, soft.px, soft.py, { chapter: b.chapter, step: b.step, k: reduce ? 1 : clamp(elapsed / (STEP_SECONDS * 0.85)) }) ?? [];
      const place = (el: HTMLElement | null, q: { x: number; y: number; show: number } | undefined) => {
        if (!el) return;
        set(el, "opacity", q ? clamp(q.show * 1.6 - 0.6).toFixed(2) : "0");
        set(el, "visibility", q && q.show > 0.4 ? "visible" : "hidden");
        if (q) set(el, "transform", `translate3d(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px, 0) translate(-50%, -50%)`);
      };
      pinRefs.current.forEach((el, i) => place(el, b.chapter > 0 ? pins[i] : undefined));
      tagRefs.current.forEach((el, i) => place(el, b.chapter === 0 ? pins[i] : undefined));
      // invisible buttons over the miniatures, so the 3D models themselves can be clicked
      hitRefs.current.forEach((el, i) => {
        if (!el) return;
        const q = b.chapter === 0 ? pins[i] : undefined;
        const on = !!q && q.show > 0.6 && q.cx !== undefined;
        set(el, "visibility", on ? "visible" : "hidden");
        if (!on || !q) return;
        const size = Math.round(q.size ?? 100);
        set(el, "width", `${size}px`);
        set(el, "height", `${Math.round(size * 0.72)}px`);
        set(el, "transform", `translate3d(${q.cx!.toFixed(0)}px, ${q.cy!.toFixed(0)}px, 0) translate(-50%, -50%)`);
      });
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
    });
    io.observe(root);
    const onResize = () => { measure(); start(); };
    window.addEventListener("resize", onResize);
    start();

    // the 3D library is loaded after the page is already usable
    let gone = false;
    import("./scene3d").then(({ createScene }) => {
      if (gone) return;
      scene = createScene(canvas);
      measure();
      canvas.dataset.ready = "";
      start();
    });

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerdown", onPointer);
      stage.removeEventListener("pointerleave", onLeave);
      scene?.dispose();
    };
  }, []);

  useEffect(() => { chooseRef.current = choose; });
  const current = beat.chapter > 0 ? chapters[beat.chapter - 1] : null;
  const rows: readonly Row[] = tabs.find((x) => x.key === tab)!.rows;

  const jump = (i: number) => () => {
    const root = rootRef.current;
    if (!root) return;
    const span = root.offsetHeight - window.innerHeight;
    window.scrollTo({ top: root.offsetTop + (span * i) / COUNT, behavior: "smooth" });
  };

  return (
    <section id="home" ref={rootRef} className={styles.story} style={{ height: `${(COUNT + 1) * 100}vh` }} aria-labelledby="hero-title">
      <div ref={stageRef} className={styles.stage}>
        <h1 id="hero-title" className={styles.srOnly}>{t("Syauqi Akmal Deffansyah, IT Support and Application Engineer", "Syauqi Akmal Deffansyah, IT Support dan Application Engineer")}</h1>

        <div className={styles.halo} aria-hidden="true" />
        <div ref={lightRef} className={styles.light} aria-hidden="true" />

        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

        <div ref={layerRef} className={styles.personLayer}>
          <div ref={personRef} className={styles.person}>
            <div className={styles.rise}>
              <Image src={asset("/syauqi-portrait-bw.webp")} alt="Syauqi Akmal Deffansyah" fill priority unoptimized className={styles.photo} />
              <Image src={asset("/syauqi-portrait.webp")} alt="" aria-hidden="true" fill priority unoptimized className={`${styles.photo} ${styles.color}`} />
            </div>
          </div>
        </div>

        {/* front page: a dashboard of the work that the 3D chapters explain */}
        <div ref={introRef} className={styles.intro}>
          <div className={styles.dash}>
            <header className={styles.dashHead}>
              <p className={styles.name}>Syauqi Akmal Deffansyah</p>
              <p className={styles.role}>{t("IT Support and Application Engineer", "IT Support dan Application Engineer")}</p>
              <dl className={styles.stats}>
                {stats.map((x) => (
                  <div key={x.label}>
                    <dt>{x.label}</dt>
                    <dd>{x.value}</dd>
                  </div>
                ))}
              </dl>
            </header>

            <div className={styles.dashBody}>
              <div className={styles.tabs} role="tablist" aria-label={t("Work status", "Status pekerjaan")} data-tab={tab}>
                {tabs.map((tab2) => (
                  <button key={tab2.key} type="button" role="tab" aria-selected={tab === tab2.key} onClick={() => setTab(tab2.key)}>
                    {tab2.label} <span>{tab2.rows.length}</span>
                  </button>
                ))}
              </div>

              <ul className={styles.rows} key={tab} role="tabpanel" data-native-scroll>
                {rows.map((r, i) => {
                  const Icon = ICONS[r.icon];
                  return (
                    <li key={`${r.title}-${r.note}`} style={{ "--i": i } as React.CSSProperties}>
                      <button type="button" onClick={r.chapter ? jump(r.chapter) : () => window.dispatchEvent(new CustomEvent("open-project", { detail: r.project }))}>
                        <span className={styles.icon}><Icon size={18} aria-hidden="true" /></span>
                        <span className={styles.task}>
                          <strong>{r.title}</strong>
                          <small>{r.note}</small>
                          {r.progress && (
                            <span className={styles.meter} role="img" aria-label={t(`${r.progress.done} of ${r.progress.total} controls done`, `${r.progress.done} dari ${r.progress.total} kontrol selesai`)}>
                              <i style={{ width: `${(r.progress.done / r.progress.total) * 100}%` }} />
                            </span>
                          )}
                        </span>
                        <span className={styles.chip} data-live={r.chip === "Live"}>{r.chip}</span>
                        <ArrowUpRight size={16} className={styles.go} aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className={styles.cta}>
                <a href="#projects" onClick={goto("projects")} className={styles.btnPrimary}>{t("View my work", "Lihat karya saya")}</a>
                <a href={asset("/CV_Syauqi_Akmal_Deffansyah_2026.pdf")} download="CV_Syauqi_Akmal_Deffansyah.pdf" className={styles.btnGhost}>
                  <Download size={16} aria-hidden="true" /> CV
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* click areas over the 3D miniatures */}
        {tags.map((tag, i) => (
          <button key={`hit-${i}`} ref={(el) => { hitRefs.current[i] = el; }} type="button" tabIndex={-1} className={styles.hit} onClick={jump(i + 1)} aria-label={t(`Open ${tag.pin}`, `Buka ${tag.pin}`)} />
        ))}

        {/* status tags under the miniatures */}
        {tags.map((tag, i) => (
          <button key={`tag-${i}`} ref={(el) => { tagRefs.current[i] = el; }} type="button" tabIndex={-1} className={styles.tag} onClick={jump(i + 1)}>
            <span className={tag.current ? styles.live : styles.past} aria-hidden="true" /> <b>{tag.pin}</b> <small>{tag.status}</small>
          </button>
        ))}

        {/* labels pinned to the 3D objects */}
        {current && current.steps.map((st, i) => (
          <button
            key={`${current.nav}-${st.label}`}
            ref={(el) => { pinRefs.current[i] = el; }}
            type="button"
            tabIndex={-1}
            className={styles.pin}
            data-on={beat.step === i}
            onClick={() => choose(beat.chapter, i, true)}
          >
            <b>{i + 1}</b> {st.label}
          </button>
        ))}

        {chapters.map((c, ci) => {
          const active = beat.chapter === ci + 1 ? beat.step : 0;
          return (
            <article key={c.nav} ref={(el) => { chapterRefs.current[ci] = el; }} className={styles.chapter}>
              <h2>{c.title}</h2>
              <p className={styles.roleText}>{c.role}</p>
              <ol className={styles.stepList}>
                {c.steps.map((st, i) => (
                  <li key={st.label} data-on={active === i}>
                    <button type="button" aria-expanded={active === i} onClick={() => choose(ci + 1, i, true)}>
                      <span className={styles.num}>{i + 1}</span>
                      <span className={styles.stepName}>{st.title}</span>
                    </button>
                    <div className={styles.detail}>
                      <p>{st.text}</p>
                      {st.code && <pre>{st.code}</pre>}
                    </div>
                    {active === i && beat.chapter === ci + 1 && (
                      <i key={beat.run} className={styles.timer} style={{ animationDuration: `${STEP_SECONDS * (beat.held ? 3 : 1)}s` }} />
                    )}
                  </li>
                ))}
              </ol>
              <div className={styles.foot}>
                <dl className={styles.facts}>
                  {c.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#projects" onClick={goto("projects")} className={styles.btnGhost}>{t("See all projects", "Lihat semua proyek")}</a>
              </div>
            </article>
          );
        })}

        <nav className={styles.steps} aria-label={t("Introduction chapters", "Bab pengantar")}>
          {["Dashboard", ...chapters.map((c) => c.nav)].map((label, i) => (
            <button key={label} ref={(el) => { dotRefs.current[i] = el; }} type="button" onClick={jump(i)} aria-current={i === 0 ? "step" : "false"}>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
