# Trilha original do motion da Atlas (18/12): gerada aqui, sem licença de terceiros.
# Parte A (0–11,3 s, telas 1 a 3): ré menor, tensa, com o clique do pisca-alerta no ritmo do âmbar da tela 1.
# Parte B (11,3–19 s, telas 4 e 5): resolve em ré maior, quente, com arpejo e bumbo leve ("a Atlas confere com você").
# Uso: uv run --offline --no-project --with numpy python trilha.py  -> trilha.wav
import numpy as np, wave

SR = 48000
DUR = 19.0
N = int(SR * DUR)
t_all = np.arange(N) / SR
BEAT = 28 / 30            # 0,933 s: o mesmo ciclo do pisca-alerta (28 quadros)
B_START = 340 / 30        # tela 4 (11,33 s)
rng = np.random.default_rng(7)

def hz(m): return 440.0 * 2 ** ((m - 69) / 12)

def env_adsr(n, a, r):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na) ** 2
    if nr: e[-nr:] *= np.linspace(1, 0, nr) ** 2
    return e

def pad_note(m, n, bright=8.0):
    t = np.arange(n) / SR
    out = np.zeros(n)
    for det in (-0.06, 0.0, 0.06):      # 3 vozes levemente desafinadas
        f = hz(m + det)
        ph = rng.uniform(0, 2 * np.pi)
        for h in range(1, 14):
            if f * h > 9000: break
            out += np.sin(2 * np.pi * f * h * t + ph * h) / h * np.exp(-h / bright)
    return out / 3

def add(buf, start_s, sig):
    i = int(start_s * SR)
    j = min(N, i + len(sig))
    if j > i: buf[i:j] += sig[: j - i]

mix = np.zeros(N)

# ---------- pads ----------
pads = [  # (início, fim, notas midi, brilho)
    (0.0, 4.15, [50, 53, 57, 62], 5.0),     # Dm
    (4.05, 7.75, [46, 50, 53, 58], 5.0),    # Bb
    (7.65, 9.6, [43, 50, 55, 58], 5.5),     # Gm
    (9.5, 11.45, [45, 52, 57, 61], 6.0),    # A  (tensão que pede resolução)
    (11.33, 13.3, [50, 54, 57, 62, 66], 8.0),  # D maior
    (13.2, 15.25, [47, 54, 59, 62, 66], 8.0),  # Bm
    (15.15, 17.15, [43, 50, 55, 59, 62], 8.0), # G
    (17.05, 19.0, [50, 54, 57, 62, 66], 8.0),  # D (fecho)
]
for a, b, notes, br in pads:
    n = int((b - a) * SR)
    s = sum(pad_note(m, n, br) for m in notes) / len(notes)
    s *= env_adsr(n, 0.35, 0.35)
    add(mix, a, s * 0.32)

# ---------- baixo ----------
def bass_note(m, n, decay):
    t = np.arange(n) / SR
    f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    e = np.exp(-t / decay) * np.minimum(1, t / 0.01)
    return s * e

roots_a = [(0.0, 38), (4.1, 34), (7.7, 31), (9.55, 33)]   # D, Bb, G, A (oitava baixa)
def root_at(tt, table):
    r = table[0][1]
    for s0, m in table:
        if tt >= s0 - 1e-6: r = m
    return r
# parte A: pulso no tempo do pisca-alerta
k = 0
while True:
    tt = 0.16 + k * BEAT
    if tt >= B_START - 0.05: break
    add(mix, tt, bass_note(root_at(tt, roots_a), int(0.9 * SR), 0.28) * 0.42)
    k += 1
# parte B: baixo sustentado por acorde
for s0, m, dur in [(11.33, 38, 1.95), (13.25, 35, 1.95), (15.2, 31, 1.95), (17.1, 38, 1.9)]:
    add(mix, s0, bass_note(m, int(dur * SR), 1.2) * 0.38)

# ---------- clique do pisca-alerta (tela 1) ----------
def click(level, freq):
    n = int(0.03 * SR)
    t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    nz = np.diff(np.concatenate([[0], nz]))            # agudo
    s = nz * np.exp(-t / 0.002) * 0.5 + np.sin(2 * np.pi * freq * t) * np.exp(-t / 0.006)
    return s * level
for k in range(4):
    tt = 0.16 + k * BEAT
    lv = 0.15 * (1 - 0.18 * k)
    add(mix, tt, click(lv, 2600))          # tic
    add(mix, tt + BEAT / 2, click(lv * 0.8, 2100))  # tac

# ---------- swell antes da virada ----------
n = int(1.6 * SR)
t = np.arange(n) / SR
nz = rng.standard_normal(n)
sm = nz
for _ in range(4):                                      # ruído bem escuro (4 passadas de média móvel)
    sm = np.convolve(sm, np.ones(160) / 160, mode="same")
sm /= np.max(np.abs(sm)) + 1e-9
sw = sm * (t / t[-1]) ** 3 * 0.10
add(mix, B_START - 1.6, sw)

# ---------- parte B: arpejo (pluck) ----------
def pluck(m, n):
    t = np.arange(n) / SR
    f = hz(m)
    s = np.zeros(n)
    for h, amp in ((1, 1.0), (2, 0.45), (3, 0.22), (4, 0.12), (5, 0.06)):
        s += amp * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (2.2 + 1.6 * h))
    return s * np.minimum(1, t / 0.004)

arp = {11.33: [62, 66, 69, 74], 13.25: [59, 62, 66, 71], 15.2: [55, 59, 62, 67], 17.1: [62, 66, 69, 74]}
step = BEAT / 2
for s0, notes in arp.items():
    seq = notes + [notes[2], notes[1]]
    for i in range(4):
        tt = s0 + i * step
        if s0 == 17.1 and i > 1: break      # o fecho respira
        add(mix, tt, pluck(seq[i % len(seq)], int(1.2 * SR)) * 0.22)
# nota final sustentada
add(mix, 17.1 + BEAT, pluck(74, int(1.8 * SR)) * 0.12)

# ---------- bumbo leve na parte B ----------
def kick():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 50 + 70 * np.exp(-t / 0.03)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.12)
k = 0
while True:
    tt = B_START + k * BEAT
    if tt > 16.6: break
    add(mix, tt, kick() * 0.35)
    k += 1

# ---------- reverb (convolução com cauda exponencial) ----------
ir_n = int(1.6 * SR)
ir_t = np.arange(ir_n) / SR
ir = rng.standard_normal(ir_n) * np.exp(-ir_t / 0.45)
ir = np.convolve(ir, np.ones(6) / 6, mode="same")
ir /= np.sqrt(np.sum(ir ** 2))
L = 1 << int(np.ceil(np.log2(N + ir_n)))
wet = np.fft.irfft(np.fft.rfft(mix, L) * np.fft.rfft(ir, L), L)[:N]
out = 0.78 * mix + 0.32 * wet

# ---------- fade de entrada e saída, limite ----------
out *= np.minimum(1, t_all / 0.08)
fade = t_all > DUR - 1.4
out[fade] *= np.linspace(1, 0, fade.sum()) ** 1.5
out /= np.max(np.abs(out)) + 1e-9
out = np.tanh(out * 1.1) / np.tanh(1.1) * 0.89

# estéreo simples: leve diferença de atraso dá largura
left = out
right = np.concatenate([np.zeros(int(0.012 * SR)), out[: -int(0.012 * SR)]]) * 0.97 + out * 0.03
st = np.stack([left, right], axis=1)
pcm = (st * 32767).astype(np.int16)
with wave.open("trilha.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("ok trilha.wav", DUR, "s")
