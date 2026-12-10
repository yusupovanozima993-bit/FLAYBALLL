#!/usr/bin/env python3
"""Yangilanish chiqarish: www/ ichidagi o'zgargan fayllarni hisoblab, version.json ni yangilaydi.
Ishlatish:  python3 tools/publish.py "Nima o'zgardi" [--version 1.2.0]
So'ng www/ papkani saytga (GitHub Pages) yuklang - hamma telefonlarda "Yangilanish chiqdi" paydo bo'ladi."""
import hashlib,json,os,sys
W=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','www')
FILES=['ui.css','ui.html','game.js','assets.js']
notes=sys.argv[1] if len(sys.argv)>1 and not sys.argv[1].startswith('--') else ''
p=os.path.join(W,'version.json')
old=json.load(open(p)) if os.path.exists(p) else {'build':0,'version':'1.0.0'}
ver=old['version']
if '--version' in sys.argv: ver=sys.argv[sys.argv.index('--version')+1]
files={}
for f in FILES:
    b=open(os.path.join(W,f),'rb').read()
    files[f]={'sha256':hashlib.sha256(b).hexdigest(),'size':len(b)}
changed=[f for f in FILES if f not in old.get('files',{}) or old['files'][f]['sha256']!=files[f]['sha256']]
if not changed and old.get('build'): print('O\'zgarish yo\'q, build oshirilmadi.'); sys.exit(0)
if ver==old['version'] and old.get('build'):
    a=ver.split('.'); a[-1]=str(int(a[-1])+1); ver='.'.join(a)
new={'version':ver,'build':old['build']+1,'notes':notes,'files':files}
json.dump(new,open(p,'w'),ensure_ascii=False,indent=1)
print('Yangi versiya',ver,'build',new['build'],'| o\'zgargan:',', '.join(changed))
