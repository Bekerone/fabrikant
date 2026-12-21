#!/bin/bash
# собирает p/ в fabrikant3.html (страница) и itch/index.html
set -e
cd "$(dirname "$0")"
python3 - <<'PY'
import os
js=''.join(open('p/%s.js'%n.strip()).read() for n in open('p/order.txt') if n.strip())
page=open('p/a.html').read()+js+'</script>\n'
open('fabrikant3.html','w').write(page)
open('itch/index.html','w').write(open('p/head.txt').read()+page+'\n</body></html>\n')
s=js; open('/tmp/_chk.js','w').write(s)
PY
node --check /tmp/_chk.js && echo "syntax ok"
