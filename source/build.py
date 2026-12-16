import json
s=open('site/index.src.html').read()
ph=json.load(open('ph.json'));lq=json.load(open('lqip.json'))
for k,v in ph.items():
    if k in lq: v['q']=lq[k]
import glob
TX='const TX=['+','.join('`'+open(f,encoding='utf-8').read().strip()+'`' for f in sorted(glob.glob('lang/*.txt')))+'];\n'
scr=TX+''.join(open(f).read()+'\n' for f in ['lang-data.js','lang.js','world-data.js','map.js','data2.js','paper-shaders.js','lumen.js','screens1.js','screens2.js','screens3.js','screens4.js','screens5.js','world.js','routes.js','reports.js','community.js','vault.js','quiet.js','agent.js','island.js','send.js'])
s=s.replace('/*ICONS*/',open('icons.js').read()).replace('/*PHOTOS*/','const PH='+json.dumps(ph,ensure_ascii=False)+';')
s=s.replace('/*SCREENS*/',scr).replace('/*ACTIONS*/',open('actions.js').read())
s=s.replace('/*SCREENSCSS*/',open('screens.css').read()+'\n'+open('features.css').read()+'\n'+open('living.css').read()+'\n'+open('light.css').read())
s=s.replace('/*MOTIONCSS*/',open('motion.css').read()).replace('/*MOTION*/',open('motion.js').read())
open('site/index.html','w').write(s);print(len(s))
