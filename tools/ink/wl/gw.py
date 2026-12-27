import sys,json
# gw.py NUM level/ID stations-json mandatory-ranges(slide:[i0,i1]) out.js : make a gallery-walk special for gen_world
num,lev,stj,rngj,extra=sys.argv[1:6]
ST=json.loads(stj);R=json.loads(rngj);EX=extra
js="const DEFFIT=[2.0,28,31];const TAGCOL=[31,12,4.2];\nconst lb=(t,x,y,c='#14161c')=>pill(t,x,y,c,'#fff',1.4);\nconst STN="+json.dumps(ST)+";\nconst SX=i=>14+i*11;\n"
js+="function hallAll(lit){hallwall(-40,SX(STN.length)+40);STN.forEach(([k,l],i)=>booth(SX(i),i+1,k,l,lit?lit(i):1))}\n"
js+="const VIEWS={x:()=>{hallAll();return null}};const ROUTE=[];const ORDER=['x'];\nconst FIT={};const S={};\n"
for sid,(i0,i1) in R.items():
  cx=14+((i0+i1)/2)*11
  js+=f"FIT['{sid}']=[2,{cx+6},31];S['{sid}']={{d(){{const st=W.ST;hallAll(i=>i>={i0}&&i<{i0}+st||st===0&&i>={i0}&&i<={i1});walkers({14+i0*11-4})}}}};\n"
js+=EX
open(sys.argv[6] if len(sys.argv)>6 else f'/tmp/wl/sw{num}.js','w').write(js)
