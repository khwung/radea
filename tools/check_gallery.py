#!/usr/bin/env python3
"""일반 이미지 도감의 파일 경로와 WebP 파일 크기 검증."""
from pathlib import Path
import json,hashlib
from collections import Counter
public=Path(__file__).resolve().parent.parent/'public'
raw=(public/'gallery-data.js').read_text(encoding='utf-8-sig').strip()
prefix='window.RADEA_GALLERY_DATA='
assert raw.startswith(prefix) and raw.endswith(';')
d=json.loads(raw[len(prefix):-1])
assert len(d['images'])==115
counts=Counter()
expected=set()
for c,items in d['images'].items():
    for k,files in items.items():
        assert k in ('N','O','Q','SK') and len(set(files))==len(files)
        counts[k]+=len(files)
        expected.update(f'{c}/{k}/{f}' for f in files)
assert counts=={'N':3075,'O':1424,'Q':445,'SK':310},counts
assert hashlib.sha256('\n'.join(sorted(expected)).encode()).hexdigest()=='eb207d953640979284bb80348ca029b8c9269d919d05e566db1a7b856226095e'
root=public/'character'
actual={p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()}
assert actual==expected, (len(expected-actual),len(actual-expected))
for f in expected:
    p=root/f
    with p.open('rb') as stream: h=stream.read(16)
    assert h[:4]==b'RIFF' and h[8:12]==b'WEBP' and h[12:16] in (b'VP8 ',b'VP8L',b'VP8X') and int.from_bytes(h[4:8],'little')+8==p.stat().st_size,f
print('인물 115명, 일반 이미지 5,254장: 경로, 개수 및 WebP 헤더 일치.')
