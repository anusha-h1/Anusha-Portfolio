from pathlib import Path
from pypdf import PdfReader
import sys,re
src=Path(sys.argv[1]).resolve()
original=PdfReader(str(src))
content=' '.join(p.extract_text() for p in original.pages)
number=re.search(r'(?:\+?91[ -]?)?([6-9](?:[ -]?\d){9})',content)
if not number: raise RuntimeError('Cannot locate phone in original')
digits=re.sub(r'\D','',number.group(1))
location=re.search(r'\|\s*([^|\n]+?)\s*\(Open to relocate\)',content)
assert location
count=0
for f in [p for p in Path('.').iterdir() if p.is_file()]+[p for folder in ['public','scripts','dist','src'] for p in Path(folder).rglob('*')]:
 if {'.local','.git','node_modules'} & set(f.parts) or f.suffix=='.log' or not f.is_file(): continue
 count+=1
 raw=f.read_bytes()
 s=raw.decode('utf-8','ignore')
 if f.suffix=='.pdf':
  assert f.name=='Anusha-Halakeri.pdf'
  reader=PdfReader(str(f))
  s+=' '.join(p.extract_text() for p in reader.pages)+str(reader.metadata)
  for p in reader.pages:
   for a in p.get('/Annots',[]):s+=str(a.get_object())
 assert digits not in re.sub(r'\D','',s),str(f)
 assert src.name not in s and 'tel:' + digits not in s,str(f)
 assert location.group(1) not in s,str(f)
 if f.suffix=='.pdf':assert 'anusha12116@gmail.com' in s
print('PASS - scanned',count,'files including website, build output and public PDF text, annotations and metadata')