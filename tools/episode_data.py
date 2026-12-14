"""Builds an episode page's data from the files made for its YouTube upload.

    python3 tools/episode_data.py <upload dir> <page dir> <media dir> <name>

Reads transcript.json and proofs-and-pull-requests.en.srt from the upload
folder and writes <page dir>/index.11tydata.json: chapters, and paragraphs
cut at each subtitle cue so the page can follow playback line by line. It
also copies the transcript and subtitles to <media dir> as <name>-transcript.md,
<name>.en.vtt and <name>.en.srt. Rerun it after any correction to those files.
"""
import json, re, sys, difflib, unicodedata, shutil
up, page_dir, media_dir, name = sys.argv[1:5]
out = f'{page_dir}/index.11tydata.json'
d = json.load(open(f'{up}/transcript.json', encoding='utf-8'))
raw = open(f'{up}/proofs-and-pull-requests.en.srt', encoding='utf-8').read()
cues = []
for block in raw.strip().split('\n\n'):
    lines = block.split('\n')
    m = re.match(r'(\d+):(\d+):(\d+),(\d+)', lines[1])
    h, mi, s, ms = map(int, m.groups())
    text = ' '.join(lines[2:])
    if text.startswith('['): continue
    cues.append((h*3600+mi*60+s+ms/1000, [w for w in text.split() if w != '–']))

tw = []  # (para index, word)
for pi, p in enumerate(d['transcript']):
    assert '  ' not in p['text']
    tw += [(pi, w) for w in p['text'].split()]
cw = []  # (cue start, is first word of cue, word)
for t, ws in cues:
    cw += [(t, i == 0, w) for i, w in enumerate(ws)]

# A paragraph's words are cut at each cue start that falls inside it.
cut = {}
sm = difflib.SequenceMatcher(None, [w for _, _, w in cw], [w for _, w in tw], autojunk=False)
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        t, first, _ = cw[a+k]
        if first: cut[b+k] = t

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def clock(t):
    t = int(t); h, m, s = t//3600, t%3600//60, t%60
    return f'{h}:{m:02d}:{s:02d}' if h else f'{m}:{s:02d}'

chapters = []
for i, c in enumerate(d['chapters']):
    end = d['chapters'][i+1]['start'] if i+1 < len(d['chapters']) else d['duration']
    chapters.append({'start': c['start'], 'end': end, 'title': c['title'], 'id': slug(c['title']),
                     'letter': chr(65+i), 'clock': clock(c['start']), 'mins': round((end-c['start'])/60)})

paras, wi, ids = [], 0, set()
for pi, p in enumerate(d['transcript']):
    words = p['text'].split()
    segs = []
    for k, w in enumerate(words):
        g = wi + k
        if k == 0 or g in cut:
            segs.append({'t': round(p['start'] if k == 0 else cut[g], 2), 'w': []})
        segs[-1]['w'].append(w)
    wi += len(words)
    ch = max(i for i, c in enumerate(chapters) if c['start'] <= p['start'])
    pid = f"t{int(p['start'])}"
    while pid in ids: pid += 'b'
    ids.add(pid)
    paras.append({'id': pid, 't': p['start'], 'clock': clock(p['start']), 'speaker': p['speaker'], 'ch': ch,
                  'segs': [{'t': s['t'], 'text': ' '.join(s['w']).replace("'", '\u2019')} for s in segs]})

# Segment times must rise; a cue that starts before its paragraph is clamped.
prev = -1
for p in paras:
    for s in p['segs']:
        if s['t'] < prev: print('non-monotonic', s, prev); s['t'] = prev
        prev = s['t']

for i, c in enumerate(chapters):
    c['hasText'] = any(p['ch'] == i for p in paras)

speakers = []
for p in paras:
    if p['speaker'] not in speakers: speakers.append(p['speaker'])
json.dump({'episode': {'title': d['title'], 'series': d['channel'], 'credit': d['credit'],
           'recorded': d['recorded'], 'duration': d['duration'], 'clock': clock(d['duration']),
           'speakers': speakers, 'chapters': chapters, 'paragraphs': paras}},
          open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(paras), 'paragraphs', sum(len(p['segs']) for p in paras), 'segments', len(cues), 'cues', len(cut), 'cuts')

shutil.copyfile(f'{up}/transcript.md', f'{media_dir}/{name}-transcript.md')
for ext in ('vtt', 'srt'):
    shutil.copyfile(f'{up}/proofs-and-pull-requests.en.{ext}', f'{media_dir}/{name}.en.{ext}')
