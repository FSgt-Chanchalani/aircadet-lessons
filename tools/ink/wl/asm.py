import sys
# asm.py ID "<header comment>" world.js scenes.js mood-name "<moods js>"
ID,hdr,hw,sc,mname,moods=sys.argv[1:7]
s2=open('/tmp/wl/m23202.js').read()
head=s2[:s2.index("/* ---- the world: a maintenance hangar ---- */")].replace("EO M232.02: a maintenance hangar, a light aircraft with its cowling open, and a cutaway engine on its stand",hdr)
tail=s2[s2.index("Object.keys(S).forEach"):].replace("hangar(MOOD[k]);","").replace("S[k].m=MOOD[k]||'bay'",f"S[k].m=MOOD[k]||'{mname}'")
tail=tail.replace("S[k].d=function(){g=W.g;T=W.T;g.save();g.translate(12,8);","S[k].d=function(){g=W.g;T=W.T;g.save();g.beginPath();g.rect(-95,-62,145,118);g.clip();g.translate(12,8);")
i=tail.index("moods:{");j=tail.index("scenes:S",i)
tail=tail[:i]+"moods:"+moods+",\n "+tail[j:]
tail=tail.replace('d0.call(this);g.restore()','try{d0.call(this)}finally{g.restore()}')
open(f'/tmp/wl/m{ID}.js','w').write(head+open(hw).read()+open(sc).read()+tail)


print('assembled')
