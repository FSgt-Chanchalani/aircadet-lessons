# mkcls.sh ID level optfile : build the class game, adding missing helpers from the old game until it loads
ID=$1;LV=$2;OPT=$3
for n in 1 2 3 4 5 6 7 8 9 10; do
python3 /tmp/wl/clsgame.py $ID $LV "$(cat $OPT)" >/dev/null
E=$(cd /home/claude/aircadet-lessons && python3 - $LV <<'PY'
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://localhost:8765/lessons/'+sys.argv[1]+'/game.html');pg.wait_for_timeout(700);print(errs[0] if errs else '');b.close()
PY
)
echo "try $n: $E"
case "$E" in *" is not defined") NM=${E%% is not defined}; python3 -c "
import json;o=json.load(open('$OPT'));o.setdefault('helpers',[]).append('$NM');json.dump(o,open('$OPT','w'))";;
*" has already been declared") E="$E" OPT="$OPT" python3 -c "
import json,os,re;o=json.load(open(os.environ['OPT']));nm=re.search(r\"Identifier '(\\w+)'\",os.environ['E']).group(1);o.setdefault('dropconst',[]).append(nm);json.dump(o,open(os.environ['OPT'],'w'))";;
"") break;; *) break;; esac
done
