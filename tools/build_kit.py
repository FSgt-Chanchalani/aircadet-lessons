"""Encode tools/kit.src.js and write it into assets/kit.js, assets/deck.js and assets/teamgame.js.
Run after editing kit.src.js:  python3 tools/build_kit.py"""
import base64,re,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
src=(root/'tools/kit.src.js').read_text()
src=re.sub(r'^/\*.*?\*/\s*','',src,flags=re.S)          # drop the header comment
src='\n'.join(l.strip() for l in src.splitlines() if l.strip())
assert src.isascii()
enc=base64.b64encode(src[::-1].encode()).decode()
block='/*KIT*/;(function(){try{Function(atob("'+enc+'").split("").reverse().join(""))()}catch(e){}})();/*KIT*/'
for name in ['deck.js','teamgame.js']:
    p=root/'assets'/name;t=p.read_text()
    if '/*KIT*/' in t: t=re.sub(r'/\*KIT\*/.*?/\*KIT\*/',lambda m:block,t,flags=re.S)
    else: t=t.rstrip()+'\n'+block+'\n'
    p.write_text(t)
(root/'assets/kit.js').write_text(block+'\n')
print('kit written',len(block))
