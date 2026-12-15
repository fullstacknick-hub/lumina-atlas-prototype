import json
s=open('site/index.src.html').read()
ph=json.load(open('ph.json'));lq=json.load(open('lqip.json'))
for k,v in ph.items():
    if k in lq: v['q']=lq[k]
scr=''.join(open(f).read()+'\n' for f in ['map.js','screens1.js','screens2.js','screens3.js','screens4.js','screens5.js'])
s=s.replace('/*ICONS*/',open('icons.js').read()).replace('/*PHOTOS*/','const PH='+json.dumps(ph,ensure_ascii=False)+';')
s=s.replace('/*SCREENS*/',scr).replace('/*ACTIONS*/',open('actions.js').read())
s=s.replace('/*SCREENSCSS*/',open('screens.css').read())
s=s.replace('/*MOTIONCSS*/',open('motion.css').read()).replace('/*MOTION*/',open('motion.js').read())
open('site/index.html','w').write(s);print(len(s))
