let ctx: AudioContext | null = null;
let master: GainNode | null = null;

/** Bunyi logam pendek ala pencon bonang: satu nada dasar + dua parsial tak-harmonis. */
export function strike(freq: number) {
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.26;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    const partials: [number, number, number][] = [
      [1, 1, 1.9],
      [2.74, 0.3, 0.9],
      [5.18, 0.1, 0.35],
    ];
    for (const [mult, gain, dur] of partials) {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq * mult;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(gain, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(env);
      env.connect(master!);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    }
  } catch {
    /* peramban tanpa WebAudio: diam saja */
  }
}
