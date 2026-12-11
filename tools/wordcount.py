# Usage: python3 tools/wordcount.py 40  ->  slides with more than 40 words, per lesson
import re,sys,glob,html
from html.parser import HTMLParser
for f in sorted(glob.glob('lessons/level-*/*/slides.html')):
  s=open(f).read()
  secs=re.findall(r'<section class="slide" data-id="([^"]+)"[^>]*>(.*?)</section>',s,re.S)
  out=[]
  for sid,body in secs:
    t=html.unescape(re.sub(r'<[^>]+>',' ',body));n=len(t.split())
    if n>int(sys.argv[1] if len(sys.argv)>1 else 45): out.append(f'{sid}:{n}')
  print(f.split('/')[2],len(secs),' '.join(out))
