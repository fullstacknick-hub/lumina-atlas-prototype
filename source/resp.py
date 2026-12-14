import json,base64,io,os,glob
from PIL import Image
src='site/photos'; out='site/img'
os.makedirs(out+'/l',exist_ok=True);os.makedirs(out+'/s',exist_ok=True)
lq={}
for f in sorted(glob.glob(src+'/*.jpg')):
    k=os.path.basename(f)[:-4]; im=Image.open(f).convert('RGB')
    for d,w,q in (('l',800,66),('s',400,64)):
        r=im.copy(); r.thumbnail((w,w*2),Image.LANCZOS); r.save(f'{out}/{d}/{k}.webp','WEBP',quality=q,method=6)
    t=im.copy(); t.thumbnail((16,16*2)); b=io.BytesIO(); t.save(b,'WEBP',quality=40); lq[k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
json.dump(lq,open('lqip.json','w'))
