# Usage: python3 tools/fr/num.py ID   (reads /tmp/fr/ID.fr: one French line per line of tools/fr/src/ID.txt, "=" keeps the English)
# number a plain list of French lines (one per source line, in order) into tools/fr/tr/<ID>.tsv
import sys
id_=sys.argv[1]
src=[l for l in open(f'tools/fr/src/{id_}.txt',encoding='utf-8').read().split('\n') if l]
fr=[l for l in open(f'/tmp/fr/{id_}.fr',encoding='utf-8').read().split('\n') if l.strip()]
if len(src)!=len(fr):
  print('COUNT MISMATCH',len(src),len(fr))
  for i,(a,b) in enumerate(zip(src,fr)): print(a[:60],'||',b[:60])
  sys.exit(1)
open(f'tools/fr/tr/{id_}.tsv','w',encoding='utf-8').write(''.join(f'{i}\t{t}\n' for i,t in enumerate(fr,1)))
