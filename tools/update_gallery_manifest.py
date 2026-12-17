"""Refresh the static manifest from rclone lsf output. Does not alter any remote objects."""
import argparse,collections,json,pathlib,re
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("listing",type=pathlib.Path,help="rclone lsf --recursive --files-only output")
parser.add_argument("--base-url",help="Optional replacement image base URL")
args=parser.parse_args()
out=pathlib.Path(__file__).resolve().parents[1]/"public"/"gallery-data.js"
prefix="window.RADEA_GALLERY_DATA="
data=json.loads(out.read_text(encoding="utf-8").strip().removeprefix(prefix).removesuffix(";"))
new={c:{} for c in data["images"]}
skipped=[]
for line in args.listing.read_text(encoding="utf-8-sig").splitlines():
    line=line.strip()
    if not line:continue
    m=re.fullmatch(r"([A-Z]{2})/(N|O|Q|SP|SK|SX)/([1-9][0-9]*\.(?:webp|png|jpg|jpeg))",line)
    if not m or m[1] not in new:
        skipped.append(line);continue
    c,k,f=m.groups()
    a=new[c].setdefault(k,[])
    if f not in a:a.append(f)
for c,cats in new.items():
    for k,arr in cats.items():arr.sort(key=lambda f:int(f.split('.')[0]))
counts=collections.Counter()
for cats in new.values():
    for k,arr in cats.items():counts[k]+=len(arr)
if not sum(counts.values()):raise SystemExit("No valid images. No changes made.")
if skipped:
    print("Unrecognized paths (not included):",len(skipped))
    for line in skipped[:20]:print(line)
data["images"]=new
if args.base_url:
    if not args.base_url.startswith("https://"):raise SystemExit("Use an HTTPS URL.")
    data["base"]=args.base_url.rstrip("/")
out.write_text(prefix+json.dumps(data,ensure_ascii=False,separators=(",",":"))+";\n",encoding="utf-8")
print("Total:",sum(counts.values()),"Categories:",dict(counts))
