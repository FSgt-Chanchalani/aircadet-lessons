"""simplify.py <num> : rewrite /tmp/gk/orig_<num>.html into plain multiple-choice sections (drops custom drawings and rounds)."""
import re,sys,json
I=sys.argv[1];p=f'/tmp/gk/orig_{I}.html';s=open(p).read()
i=s.index('const sections');body=s[i:]
end=re.search(r'\n\];',body);body=body[:end.end()] if end else body
secs=[]
for m in re.finditer(r"\{name:'((?:[^'\\]|\\.)*)'(.*?)(?=\{name:'|\Z)",body,re.S):
  name,rest=m.group(1),m.group(2);qs=[]
  for q in re.finditer(r"\[\s*'((?:[^'\\]|\\.)*)'\s*,\s*\[('(?:[^'\\]|\\.)*'(?:\s*,\s*'(?:[^'\\]|\\.)*')+)\]\s*,\s*'((?:[^'\\]|\\.)*)'",rest):
    opts=re.findall(r"'((?:[^'\\]|\\.)*)'",q.group(2))
    if len(opts)!=3:continue
    qs.append([q.group(1),opts,q.group(3),0,'k%d'%len(qs)])
  if qs:secs.append({'name':name.replace("\\'","'"),'k':min(4,len(qs)),'questions':qs})
def js(v):return json.dumps(v,ensure_ascii=False).replace("\\\\'","'")
lit='const sections='+json.dumps(secs,ensure_ascii=False)+';\n'
lit=lit.replace("\\\\'","\\'")
open(p,'w').write('<html><script>\n'+lit+'const N=8,STEP=100;\n</script></html>')
print([(x['name'],len(x['questions'])) for x in secs])
