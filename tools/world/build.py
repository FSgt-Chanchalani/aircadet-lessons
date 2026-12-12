import sys,re
# Build a world-engine slides.html for a lesson.
# usage: python3 tools/world/build.py <lesson dir> <scenes.js> "<css variables>" <voice.txt> [extra.css]
#  - the lesson dir must already hold a slides.html with the <title>, the claude:search meta and the <section class="slide"> blocks
#    (write those first; the script keeps them and replaces everything else).
#  - scenes.js starts with the deck.js and world.js <script src> tags and an opening <script>{ ... W.init({...}); (no closing).
#  - css variables: --bg --ink --inkdk --acc --accdk --lab --labdk
import os
HERE=os.path.dirname(os.path.abspath(__file__))
d,js,vars_,voice=sys.argv[1:5]
old=open(d+'/slides.html').read()
title=re.search(r'<title>.*?</title>',old).group(0)
meta=re.search(r'<meta name="claude:search"[^>]*>',old).group(0)
a=old.index('<section class="slide"');b=old.rindex('</section>')+len('</section>')
secs=old[a:b]
css=open(os.path.join(HERE,'slides.css')).read()+(open(sys.argv[5]).read() if len(sys.argv)>5 else '')
out=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
{title}
{meta}
<link rel="stylesheet" href="../../../assets/fonts.css">
<style>
{open(voice).read().strip()}
:root{{{vars_}}}
{css}</style>
</head>
<body>
<canvas id="c" aria-hidden="true"></canvas>

{secs}

<nav id="nav" aria-label="Slides"></nav>
{open(js).read().rstrip()}
{open(os.path.join(HERE,'tail.js')).read().rstrip()}
}}
</script>
<script src="../../../assets/present.js"></script>
<script src="../../../assets/qr.js"></script>
<script src="../../../assets/finale.js"></script>
</body>
</html>
'''
open(d+'/slides.html','w').write(out)
print('ok',len(out))
