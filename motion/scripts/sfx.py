"""Generate KOUB sound effects and music beds into public/audio (48 kHz WAV).

All sounds are synthesized here, so there are no licensing questions.
Usage: python3 scripts/sfx.py [seconds_of_music]   (default 60)
"""
import os, sys, wave
import numpy as np

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'audio')
rng = np.random.default_rng(7)


def save(name, x):
    x = np.asarray(x, dtype=float)
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    peak = np.abs(x).max() or 1
    x = x / peak * 0.89
    with wave.open(os.path.join(OUT, name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def lowpass(x, k):
    """One-pole lowpass, k in (0, 1]: smaller is darker."""
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x):
        acc += k * (v - acc); y[i] = acc
    return y


def midi(m): return 440 * 2 ** ((m - 69) / 12)
def secs(d): return np.arange(int(d * SR)) / SR


# ---------------- effects ----------------
def tap():
    x = secs(0.06)
    return np.sin(2 * np.pi * 1500 * x) * np.exp(-x * 120) * 0.6 + rng.uniform(-1, 1, len(x)) * np.exp(-x * 400) * 0.4

def whoosh(d=0.55, lo=0.02, hi=0.25):
    n = int(d * SR); w = rng.uniform(-1, 1, n); k = np.linspace(lo, hi, n)
    y = np.empty(n); a = b = 0.0
    for i in range(n):
        a += k[i] * (w[i] - a); b += k[i] * (a - b); y[i] = a - b * 0.6
    return y * np.sin(np.pi * np.linspace(0, 1, n)) ** 2

def tick(f):
    x = secs(0.025)
    return rng.uniform(-1, 1, len(x)) * np.exp(-x * 600) + np.sin(2 * np.pi * f * x) * np.exp(-x * 500) * 0.4

def pop():
    x = secs(0.16); f = 500 + 900 * x / x[-1]
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 28) * np.minimum(1, x / 0.004)

def bell(f, d=1.6):
    x = secs(d)
    return (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x * 6)
            + 0.2 * np.sin(2 * np.pi * f * 5.4 * x) * np.exp(-x * 10)) * np.exp(-x * 3) * np.minimum(1, x / 0.003)

def mix_at(parts, d):
    out = np.zeros(int(d * SR))
    for t, s, g in parts:
        i = int(t * SR); j = min(len(out), i + len(s)); out[i:j] += s[:j - i] * g
    return out


# ---------------- music ----------------
class Track:
    def __init__(self, d): self.buf = np.zeros((int(d * SR), 2)); self.d = d
    def add(self, t, s, g=1.0, pan=0.0):
        i = int(t * SR)
        if i >= len(self.buf): return
        j = min(len(self.buf), i + len(s)); s = s[:j - i] * g
        self.buf[i:j, 0] += s * (1 - max(0, pan)); self.buf[i:j, 1] += s * (1 + min(0, pan))

def epiano(m, d):
    """Soft electric-piano note: a few harmonics, bell attack, tremolo."""
    x = secs(d); f = midi(m)
    tone = np.sin(2 * np.pi * f * x) + 0.35 * np.sin(2 * np.pi * 2 * f * x) * np.exp(-x * 3) + 0.12 * np.sin(2 * np.pi * 7 * f * x) * np.exp(-x * 25)
    return tone * np.exp(-x * 1.1) * np.minimum(1, x / 0.006) * (1 + 0.12 * np.sin(2 * np.pi * 4.5 * x))

def pluck(m, d=0.7):
    f = midi(m); L = int(SR / f); n = int(d * SR); b = rng.uniform(-1, 1, L); out = np.zeros(n)
    for i in range(n):
        out[i] = b[i % L]; b[i % L] = 0.5 * (b[i % L] + b[(i + 1) % L]) * 0.996
    return out

def kick(depth=90):
    x = secs(0.3); f = 48 + depth * np.exp(-x * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 11)

def noise_hit(d, decay, k):
    x = secs(d); s = rng.uniform(-1, 1, len(x)) * np.exp(-x * decay)
    return lowpass(s, k)

def lofi(d):
    """78 bpm café lo-fi: swung electric piano chords, round bass, brushed drums, vinyl."""
    tr = Track(d); beat = 60 / 78; bar = beat * 4
    prog = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]  # Fmaj7 Em7 Dm7 Cmaj7
    t, c = 0.0, 0
    snare = noise_hit(0.25, 18, 0.25); hat = noise_hit(0.05, 90, 0.9); hat = hat - lowpass(hat, 0.3)
    while t < d:
        ch = prog[c % 4]
        for at, g in ((0, 1.0), (beat * 1.66, 0.6)):
            for k, m in enumerate(ch):
                tr.add(t + at + k * 0.012, epiano(m + 12, bar), 0.07 * g, pan=-0.2 + k * 0.13)
        for at in (0, beat * 2.66):
            x = secs(beat * 1.5)
            tr.add(t + at, np.sin(2 * np.pi * midi(ch[0] - 12) * x) * np.exp(-x * 1.5) * np.minimum(1, x / 0.01), 0.22)
        tr.add(t, kick(70), 0.35); tr.add(t + beat * 2.5, kick(70), 0.25)
        tr.add(t + beat, snare, 0.12); tr.add(t + beat * 3, snare, 0.12)
        for e in range(8):
            tr.add(t + e * beat / 2 + (0.06 if e % 2 else 0), hat, 0.05 if e % 2 else 0.03, pan=0.25)
        t += bar; c += 1
    n = len(tr.buf); crackle = np.zeros(n); idx = rng.integers(0, n, int(d * 9)); crackle[idx] = rng.uniform(-1, 1, len(idx))
    hiss = lowpass(rng.uniform(-1, 1, n), 0.05)
    tr.buf[:, 0] += crackle * 0.05 + hiss * 0.01; tr.buf[:, 1] += np.roll(crackle, 77) * 0.05 + hiss * 0.01
    for ch in range(2): tr.buf[:, ch] = lowpass(tr.buf[:, ch], 0.35)
    return tr.buf

def upbeat(d):
    """112 bpm bright pop: plucked arpeggios, four-on-the-floor, claps, bouncing bass."""
    tr = Track(d); beat = 60 / 112; bar = beat * 4
    prog = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 64], [43, 50, 54, 59, 62], [45, 52, 57, 61, 64]]
    clap = noise_hit(0.18, 30, 0.6); t, c = 0.0, 0
    while t < d:
        ch = prog[c % 4]
        seq = [ch[1], ch[2], ch[3], ch[4], ch[3], ch[2], ch[4], ch[3]]
        for k, m in enumerate(seq):
            tr.add(t + k * beat / 2, pluck(m + 24), 0.06, pan=0.35 if k % 2 else -0.35)
        for b in range(4):
            tr.add(t + b * beat, kick(), 0.3)
            x = secs(beat / 2 * 0.9)
            for h in (0, 1):
                tr.add(t + b * beat + h * beat / 2, np.sin(2 * np.pi * midi(ch[0] - 12 + 12 * h) * x) * np.exp(-x * 5) * np.minimum(1, x / 0.005), 0.16)
        tr.add(t + beat, clap, 0.14); tr.add(t + beat * 3, clap, 0.14)
        t += bar; c += 1
    return tr.buf


def saw(f, x, n=12):
    """Band-limited saw (first n harmonics) so it doesn't alias."""
    y = np.zeros_like(x)
    for h in range(1, n + 1):
        if f * h > SR / 2.2: break
        y += np.sin(2 * np.pi * f * h * x) / h
    return y

def supersaw(m, d, voices=(-0.12, 0.0, 0.11)):
    x = secs(d)
    return sum(saw(midi(m + c), x, 10) for c in voices) / len(voices)

def clap_hit():
    x = secs(0.25); out = np.zeros(len(x))
    for k, off in enumerate((0, 0.008, 0.017)):
        i = int(off * SR); n = len(x) - i
        out[i:] += rng.uniform(-1, 1, n) * np.exp(-secs(n / SR) * (60 if k < 2 else 18))
    return out - lowpass(out, 0.08)

def punch_kick():
    x = secs(0.4); f = 50 + 130 * np.exp(-x * 35)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 8)
    click = rng.uniform(-1, 1, len(x)) * np.exp(-x * 900) * 0.5
    return np.tanh((body + click) * 1.6)

HOWTO_HITS = (2, 5, 8, 11.5, 15, 19, 22, 25.5)  # step changes in the 30 s cut (timeline.ts WARP.real)

def howto(d=30.0):
    """120 bpm bright house-pop for the 30 s how-to-order cut.
    0-2 s: filtered intro and riser; 2 s: drop with the phone; full groove; 25.5 s: outro stab, ring out by 30 s."""
    tr = Track(d); beat = 0.5; bar = 2.0; drop, outro = 2.0, 25.5
    prog = [[57, 60, 64, 67], [53, 57, 60, 64], [55, 60, 64, 67], [55, 59, 62, 67]]  # Am7 F C G
    roots = [45, 41, 48, 43]
    kick, clap = punch_kick(), clap_hit()
    hat = rng.uniform(-1, 1, int(0.09 * SR)) * np.exp(-secs(0.09) * 45); hat = hat - lowpass(hat, 0.5)
    chords = np.zeros((len(tr.buf), 2)); bass = np.zeros(len(tr.buf))
    c = 0; t = 0.0
    while t < d:
        ch, root = prog[c % 4], roots[c % 4]
        groove = drop <= t < outro
        # chords: stabs on the off-beats in the groove, a held pad in the intro
        if t < drop:
            for k, m in enumerate(ch):
                s = supersaw(m, bar + 0.3) * np.minimum(1, secs(bar + 0.3) / 0.6)
                i = int(t * SR); j = min(len(chords), i + len(s)); chords[i:j, k % 2] += s[:j - i] * 0.16
        elif t < outro:
            for st in (0.5, 1.5, 2.5, 3.0) if c % 2 else (0.5, 1.5, 2.5, 3.5):
                for k, m in enumerate(ch):
                    x = secs(0.42); s = supersaw(m, 0.42) * np.exp(-x * 5) * np.minimum(1, x / 0.004)
                    i = int((t + st * beat) * SR); j = min(len(chords), i + len(s)); chords[i:j, k % 2] += s[:j - i] * 0.2
        if groove:
            for b in range(4):
                tr.add(t + b * beat, kick, 0.55)
                tr.add(t + b * beat + beat / 2, hat, 0.09, pan=0.3)
                tr.add(t + b * beat + beat / 4, hat, 0.03, pan=-0.3)
            tr.add(t + beat, clap, 0.28); tr.add(t + 3 * beat, clap, 0.28)
            for e in range(8):  # rolling bass, octave on the off-beat
                x = secs(beat / 2 * 0.9); m = root - 12 + (12 if e % 2 else 0)
                s = (np.sin(2 * np.pi * midi(m) * x) + 0.3 * saw(midi(m), x, 6)) * np.minimum(1, x / 0.004) * np.exp(-x * 4)
                i = int((t + e * beat / 2) * SR); j = min(len(bass), i + len(s)); bass[i:j] += s[:j - i] * 0.33
            # pluck hook on top
            hook = [ch[3] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[2] + 24 - 12, ch[1] + 12, ch[0] + 12]
            for e, m in enumerate(hook):
                if c % 2 == 0 or e < 6:
                    tr.add(t + e * beat / 2, pluck(m, 0.4), 0.1, pan=0.4 if e % 2 else -0.4)
        t += bar; c += 1
    # sidechain pump on chords and bass from the kick grid
    tt = np.arange(len(tr.buf)) / SR; ph = (tt % beat) / beat
    pump = np.where((tt >= drop) & (tt < outro), 0.35 + 0.65 * np.minimum(1, ph / 0.45), 1.0)
    for ch in range(2):
        chords[:, ch] = lowpass(chords[:, ch], 0.22)
    # intro: open the filter as the riser climbs
    n0 = int(drop * SR); sweep = lowpass(chords[:n0, 0] + chords[:n0, 1], 0.05)
    chords[:n0, 0] = chords[:n0, 1] = sweep * np.linspace(0.6, 1.4, n0)
    tr.buf[:, 0] += chords[:, 0] * pump + bass * pump; tr.buf[:, 1] += chords[:, 1] * pump + bass * pump
    # outro: a big chord stab that rings out, then a final small tag
    for k, m in enumerate([57, 60, 64, 67, 72]):
        x = secs(d - outro); s = supersaw(m, d - outro) * np.exp(-x * 0.55) * np.minimum(1, x / 0.004)
        tr.add(outro, lowpass(s, 0.3), 0.11, pan=-0.3 + k * 0.15)
    tr.add(outro, kick, 0.5); tr.add(outro, clap, 0.3)
    for k, m in enumerate((72, 76, 79, 84)):
        tr.add(28.0 + k * 0.08, bell(midi(m), 1.8), 0.07, pan=-0.2 + k * 0.13)
    tr.add(28.0, kick, 0.4)
    return tr.buf


# ---------------- transition effects for the 30 s cut ----------------
def riser(d=2.0):
    x = secs(d); n = len(x); w = rng.uniform(-1, 1, n); k = np.linspace(0.01, 0.5, n)
    y = np.empty(n); a = 0.0
    for i in range(n):
        a += k[i] * (w[i] - a); y[i] = a
    tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * (x / d) ** 2) / SR) * 0.25
    return (y + tone) * (x / d) ** 2

def impact():
    x = secs(1.4); f = 40 + 80 * np.exp(-x * 8)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 3.5)
    air = lowpass(rng.uniform(-1, 1, len(x)), 0.15) * np.exp(-x * 6) * 0.6
    return np.tanh((sub + air) * 1.4)

def swish():
    return whoosh(0.32, 0.08, 0.6)

def sparkle():
    return mix_at([(k * 0.045, bell(midi(m), 0.9), 0.6) for k, m in enumerate((84, 88, 91, 96, 100))], 1.3)


# Paper sounds (Opening reel). Own random stream so the sounds above stay byte-identical.
prng = np.random.default_rng(11)

def tape_rip(d=0.38):
    """Masking tape pulled off the roll and slapped down: crackly band noise, then a soft thump."""
    n = int(d * SR); x = secs(d)
    crackle = (prng.uniform(0, 1, n) < 0.06) * prng.uniform(-1, 1, n)
    band = lowpass(prng.uniform(-1, 1, n), 0.5) - lowpass(prng.uniform(-1, 1, n), 0.05)
    env = np.minimum(1, x / 0.01) * np.exp(-x * 7)
    rip = (crackle * 0.9 + band * 0.5) * env
    th = secs(0.12); thump = np.sin(2 * np.pi * 110 * th) * np.exp(-th * 40) * 0.8
    out = np.zeros(n + len(th)); out[:n] += rip; out[n - 300:n - 300 + len(th)] += thump
    return out

def paper(d=0.6):
    """A sheet of paper being handled: bursts of filtered noise."""
    n = int(d * SR); x = secs(d)
    w = lowpass(prng.uniform(-1, 1, n), 0.35)
    bursts = np.zeros(n)
    for t in prng.uniform(0, d * 0.8, 9):
        i = int(t * SR); m = min(n - i, int(0.07 * SR))
        bursts[i:i + m] += np.hanning(m) * prng.uniform(0.4, 1)
    return w * bursts * np.sin(np.pi * x / d)

def stamp():
    """A rubber stamp hitting paper on a wall."""
    x = secs(0.35)
    body = np.sin(2 * np.pi * np.cumsum(90 + 120 * np.exp(-x * 30)) / SR) * np.exp(-x * 14)
    slap = lowpass(prng.uniform(-1, 1, len(x)), 0.4) * np.exp(-x * 60)
    return np.tanh((body + slap * 0.8) * 1.6)


if __name__ == '__main__' and sys.argv[1:] == ['paper']:
    save('tape.wav', tape_rip()); save('paper.wav', paper()); save('stamp.wav', stamp())
    print('wrote tape.wav paper.wav stamp.wav'); sys.exit(0)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    music_len = float(sys.argv[1]) if len(sys.argv) > 1 else 60
    save('tap.wav', tap())
    save('whoosh.wav', whoosh())
    save('swipe.wav', whoosh(0.35, 0.05, 0.4))
    for i, f in enumerate((3000, 3300, 2800, 3600), 1):
        save(f'tick-{i}.wav', tick(f))
    save('pop.wav', pop())
    save('success.wav', mix_at([(k * 0.09, bell(midi(m)), 1) for k, m in enumerate((74, 78, 81, 86))], 2.2))
    save('notify.wav', mix_at([(0, bell(midi(88), 0.8), 1), (0.13, bell(midi(93), 0.9), 1)], 1.1))
    # New sounds come after the older ones so the shared random stream (and the older files) stay the same.
    for name, fn in (('music-cafe', lofi), ('music-upbeat', upbeat), ('music-howto', lambda d: howto(30.0))):
        wav = os.path.join(OUT, name + '.wav')
        save(name + '.wav', fn(music_len))
        # Music ships as MP3 to keep the repo small; effects stay WAV (tiny, sample-accurate).
        os.system(f'ffmpeg -loglevel error -y -i "{wav}" -c:a libmp3lame -b:a 192k "{os.path.join(OUT, name + ".mp3")}"')
        os.remove(wav)
    save('riser.wav', riser())
    save('impact.wav', impact())
    save('swish.wav', swish())
    save('sparkle.wav', sparkle())
    print('wrote', sorted(os.listdir(OUT)))
