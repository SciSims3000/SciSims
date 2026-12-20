"""Optional maintainers' utility: fetch licensed originals and encode local MP3s.
Run from a network-enabled machine with Python 3 and ffmpeg:
  python3 prepare_audio.py
The resulting audio/*.mp3 and manifest.json may be committed to SciSims.
No excerpts are made; the original recording is retained in full, with loudness normalisation.
"""
import json
import pathlib
import shutil
import subprocess
import tempfile
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
data = (ROOT / 'sounds.js').read_text()
sounds = json.loads(data[data.index('['):data.rindex(']')+1])
outdir = ROOT / 'audio'
outdir.mkdir(exist_ok=True)
manifest = {}
if not shutil.which('ffmpeg'):
    raise SystemExit('Install ffmpeg before running this utility.')
for s in sounds:
    target = outdir / f"{s['id']:02d}.mp3"
    try:
        if not target.exists():
            with tempfile.TemporaryDirectory() as tmp:
                source = pathlib.Path(tmp) / 'source'
                req = urllib.request.Request(s['ogg'], headers={'User-Agent':'SciSims Mystery Sounds classroom resource (github.com/SciSims3000/SciSims)'})
                with urllib.request.urlopen(req, timeout=45) as r, source.open('wb') as f:
                    shutil.copyfileobj(r, f)
                temp_out = pathlib.Path(tmp) / 'encoded.mp3'
                subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-i',str(source),'-vn','-af','loudnorm=I=-20:TP=-2:LRA=11','-c:a','libmp3lame','-b:a','96k',str(temp_out)],check=True)
                shutil.copyfile(temp_out, target)
        manifest[str(s['id'])] = f"audio/{target.name}"
        print('Prepared:',s['title'])
    except Exception as e:
        print('Skipped:',s['title'],e)
    (outdir / 'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(f'Prepared {len(manifest)} of {len(sounds)} recordings.')
