#!/bin/zsh
# Narração + trilha do motion da Atlas (18/12). Voz: Luciana (voz do macOS), 180 palavras/min.
# Uso: FF=<caminho do ffmpeg> ./narracao.sh   -> 2026-12-18-atlas-carro-quebrou-na-estrada-com-narracao.mp4
# Pra trocar por voz gravada: substitua t1..t5.wav pelas gravações (uma frase por arquivo) e rode a partir da mixagem.
set -e
cd "$(dirname "$0")"; W=$(mktemp -d); FF=${FF:-ffmpeg}
lines=("O carro quebrou na estrada. E agora?" "Seu seguro tem guincho?" "A assistência depende da sua apólice." "A Atlas confere a sua apólice com você." "Vai viajar? Chama a Atlas no direct.")
for i in 1 2 3 4 5; do
  say -v Luciana -r 180 -o $W/t$i.aiff "${lines[$i]}" </dev/null
  $FF -nostdin -y -loglevel error -i $W/t$i.aiff -ar 48000 -ac 1 -af "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse" $W/t$i.wav
done
(cd $W && uv run --offline --no-project --with numpy python -I "$OLDPWD/trilha.py" >/dev/null)
# cada fala entra 0,35 s depois que a tela dela começa (telas em 0,2 · 4,2 · 7,73 · 11,33 · 15,2 s)
$FF -nostdin -y -loglevel error -i $W/t1.wav -i $W/t2.wav -i $W/t3.wav -i $W/t4.wav -i $W/t5.wav -filter_complex "[0]adelay=550:all=1[a];[1]adelay=4550:all=1[b];[2]adelay=8100:all=1[c];[3]adelay=11700:all=1[d];[4]adelay=15550:all=1[e];[a][b][c][d][e]amix=inputs=5:normalize=0,highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,equalizer=f=3000:t=q:w=1:g=3,apad=whole_dur=19,atrim=0:19,aformat=channel_layouts=stereo[v]" -map "[v]" -ar 48000 $W/voz.wav
# música 13 dB abaixo e abaixando mais quando a voz entra (~15 dB sob a fala), volume final -14 LUFS
$FF -nostdin -y -loglevel error -i $W/trilha.wav -i $W/voz.wav -filter_complex "[1]asplit[vs][vm];[0]volume=-13dB[m];[m][vs]sidechaincompress=threshold=0.015:ratio=10:attack=15:release=400[md];[md][vm]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]" -map "[out]" -ar 48000 $W/mix.wav
$FF -nostdin -y -loglevel error -i 2026-12-18-atlas-carro-quebrou-na-estrada.mp4 -i $W/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart 2026-12-18-atlas-carro-quebrou-na-estrada-com-narracao.mp4
echo ok
