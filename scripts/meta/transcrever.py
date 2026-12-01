# Transcreve todos os .mp4 de uma pasta (fala em PT-BR), offline, com o modelo small do faster-whisper em cache.
# Uso: uv run --offline --no-project --with faster-whisper python -I scripts/meta/transcrever.py <pasta>
import sys, glob, os
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.mp4"))):
    segs, info = m.transcribe(f, language="pt")
    txt = "\n".join(f"[{s.start:05.1f}-{s.end:05.1f}] {s.text.strip()}" for s in segs)
    open(f[:-4] + ".txt", "w").write(f"duração {info.duration:.1f}s\n{txt}\n")
    print("=====", os.path.basename(f), f"{info.duration:.1f}s\n" + txt)
