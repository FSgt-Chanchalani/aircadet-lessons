# Usage: python3 tools/fr/numpdf.py ID   (reads /tmp/fr/p_ID.fr: one line per line of tools/fr/pdfsrc/ID.txt; "~" drops a line, "=" keeps it)
import sys
id_=sys.argv[1]
src=[l for l in open(f'tools/fr/pdfsrc/{id_}.txt',encoding='utf-8').read().split('\n') if l]
fr=[l for l in open(f'/tmp/fr/p_{id_}.fr',encoding='utf-8').read().split('\n') if l.strip()]
if len(src)!=len(fr):
  print('COUNT MISMATCH',len(src),len(fr))
  for a,b in zip(src,fr): print(a[:50],'||',b[:50])
  sys.exit(1)
open(f'tools/fr/pdftr/{id_}.tsv','w',encoding='utf-8').write(''.join(f'{i}\t{t}\n' for i,t in enumerate(fr,1) if t!='~'))
