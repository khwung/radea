"""Regenerate the atlas paths after editing the Rhino export. Check path order before rebuilding."""
from pathlib import Path
import xml.etree.ElementTree as ET
import json,re
root=Path(__file__).resolve().parent
svg=ET.parse(root/'123.svg')
x,y,w,h=map(float,svg.getroot().get('viewBox').split())
assert x==y==0 and abs(w/h-1.5)<1e-6
paths=svg.findall('.//{*}path')
# 도르가, 북부 미개척지, 마계, 중립지역, 마판, 카르데온, 루마니아,
# 로베니아, 세리나, 야마토, 현자의 탑, 해동
order='BNIMJCHEDGAF'
assert len(paths)==len(order)
out={}
for key,p in zip(order,paths):
    d=p.get('d').strip()
    assert d.endswith('z') and set(re.findall('[a-zA-Z]',d))==set('MCz')
    # Uniform scaling preserves every cubic Bezier anchor and both control handles.
    out[key]=re.sub(r'-?\d+(?:\.\d+)?',lambda m:format(float(m[0])*1536/w,'.6f').rstrip('0').rstrip('.'),d)
(root.parent.parent/'public'/'borders.js').write_text('const paths='+json.dumps(out,indent=1)+';\n')
