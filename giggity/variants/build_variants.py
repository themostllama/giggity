# Builds the per-year/make/model variant table from fueleconomy.gov vehicles.csv (EPA), matched to the prototype's car catalog.
import csv,re,json,collections,sys
ROOT='/workspace/dgp-car/'
src=open(ROOT+'giggity/app.canvas.tsx').read()
gas=[(int(y),m,mo,float(p)) for y,m,mo,p in re.findall(r'\{ year: (\d+), make: "([^"]+)", model: "([^"]+)", mpg: (\d+)',src)]
ev=[(int(y),m,mo,float(p)) for y,m,mo,p in re.findall(r'\{ year: (\d+), make: "([^"]+)", model: "([^"]+)", kwhPerMile: ([\d.]+)',src)]
rows=list(csv.DictReader(open(ROOT+'vehicles.csv')))
n=lambda s: re.sub(r'[^a-z0-9]','',s.lower())
by=collections.defaultdict(list)
for r in rows: by[(r['make'],r['year'])].append(r)
ALIAS={('Mazda','Mazda3'):['3','mazda3'],('Mazda','Mazda2'):['2','mazda2'],('Mazda','Mazda6'):['6','mazda6'],
 ('Ford','F-150'):['f150pickup2wd','f150pickup4wd','f150'],('Ford','F-150 (hybrid)'):['f150pickup2wd','f150pickup4wd','f150']}
DRV={'Front-Wheel Drive':'FWD','Rear-Wheel Drive':'RWD','All-Wheel Drive':'AWD','4-Wheel Drive':'4WD','Part-time 4-Wheel Drive':'4WD'}
STRIP={'hybrid','hev','phev','awd','fwd','ff','4wd','2wd','rwd','plug-in','electric','ev'}
def trim_of(r,basekey):
    base=r['baseModel'] or ''
    m=r['model']
    t=m[len(base):] if base and m.lower().startswith(base.lower()) else m
    toks=[x for x in re.split(r'\s+',t.strip()) if x and x.lower() not in STRIP]
    return ' '.join(toks)
def pw(r):
    a=r['atvType']
    return {'Hybrid':'Hybrid','Plug-in Hybrid':'Plug-in hybrid','EV':'Electric','Diesel':'Diesel','FFV':'','FCV':'Fuel cell','eFCV':'Fuel cell','Bifuel (CNG)':'CNG'}.get(a,'')
def eng(r):
    if r['atvType']=='EV' or r['atvType']=='FCV': return ''
    d=float(r['displ'] or 0); c=r['cylinders']
    if not d: return ''
    s=f'{d:g}L'
    s+=f' {c}-cyl' if c else ''
    if r['tCharger']=='T': s+=' turbo'
    if r['sCharger']=='S': s+=' supercharged'
    if r['fuelType'].startswith('Premium') and r['atvType']=='' : pass
    return s
def tr(r):
    t=r['trany']
    m=re.match(r'(Automatic|Manual|Auto|Automated Manual)\s*\(?([A-Z]*)(\d*)',t)
    if 'Manual' in t and 'Automated' not in t: k='Manual'
    elif 'CVT' in t or 'AV' in t: k='CVT'
    else: k='Auto'
    sp=re.search(r'-spd|\((?:[A-Z]+)?(\d+)\)',t)
    d=re.search(r'(\d+)-spd|[A-Z](\d+)\)',t)
    num=(d.group(1) or d.group(2)) if d else ''
    return k+(f' {num}-spd' if num and k!='CVT' else '')
def label(r,transmission=False):
    parts=[]
    p=pw(r)
    if p and r['atvType']!='EV': parts.append(p)
    if r['atvType']=='EV': parts.append('Electric')
    t=trim_of(r,None)
    if t: parts.append(t)
    e=eng(r)
    if e: parts.append(e)
    d=DRV.get(r['drive'],'')
    if d: parts.append(d)
    if r['fuelType'] in('Premium','Premium and Electricity','Premium Gas or Electricity','Premium or E85'): parts.append('premium gas')
    if r['fuelType']=='Midgrade': parts.append('midgrade gas')
    if r['atvType']=='FFV': parts.append('flex-fuel')
    if transmission: parts.append(tr(r))
    return ' · '.join(parts)
def cands(make,year,model,sibs):
    base=re.sub(r' \((gas|hybrid|electric)\)$','',model)
    suf=re.search(r'\((gas|hybrid|electric)\)$',model)
    suf=suf.group(1) if suf else None
    keys=[n(base)]+ALIAS.get((make,model),[])
    out=[]
    for r in by[(make,str(year))]:
        if n(r['baseModel']) in keys or n(r['model']) in keys or (len(keys[0])>=2 and n(r['model']).startswith(keys[0]) and n(r['baseModel'])==n(r['model'].split(' ')[0])) :
            a=r['atvType']
            if suf=='electric' and a!='EV': continue
            if suf=='hybrid' and a not in('Hybrid','Plug-in Hybrid'): continue
            if suf=='gas' and a in('Hybrid','Plug-in Hybrid','EV','FCV'): continue
            if suf is None:
                if a=='EV' and not sibs.get('ev'): continue
                if a in('Hybrid','Plug-in Hybrid') and sibs.get('hyb'): continue
            out.append(r)
    return out

def parts(r):
    p=pw(r)
    if r['atvType']=='EV': p='Electric'
    ex=[]
    if r['fuelType'] in('Premium','Premium and Electricity','Premium Gas or Electricity','Premium or E85'): ex.append('premium gas')
    if r['fuelType']=='Midgrade': ex.append('midgrade gas')
    if r['atvType']=='FFV': ex.append('flex-fuel')
    return dict(pw=p,trim=trim_of(r,None),eng=eng(r),drv=DRV.get(r['drive'],''),extra=' '.join(ex),trans=tr(r))
catalog=[(y,m,mo,p,False) for y,m,mo,p in gas]+[(y,m,mo,p,True) for y,m,mo,p in ev]
names=collections.defaultdict(set)
for y,m,mo,p,e in catalog: names[(m,re.sub(r' \((gas|hybrid|electric)\)$','',mo))].add(mo)
res={}; stat=collections.Counter(); bad=[]
def join(d,keys,sep=' '): return sep.join(d[k] for k in keys if d[k])
for y,m,mo,p,isev in catalog:
    base=re.sub(r' \((gas|hybrid|electric)\)$','',mo)
    sibs={'hyb':any(x.endswith('(hybrid)') for x in names[(m,base)]),'ev':isev}
    cs=cands(m,y,mo,sibs)
    if isev: cs=[r for r in cs if r['atvType']=='EV']
    if not cs: stat['nomatch']+=1; continue
    opts=[]
    for r in cs:
        d=parts(r); d.update(c=int(r['city08']),h=int(r['highway08']),m=int(r['comb08']),k=round(float(r['combE'])/100,4) if isev else 0)
        opts.append(d)
    # merge options that are identical in label parts and combined MPG (EPA lists one per engine/transmission option)
    base_keys=['pw','trim','eng','drv','extra']
    merged=collections.OrderedDict()
    for d in opts:
        merged.setdefault((join(d,base_keys,'|'),d['m'],d['k']),d)
    opts=list(merged.values())
    # merge exact label collisions with different mpg by adding transmission
    cnt=collections.Counter(join(d,base_keys,'|') for d in opts)
    for d in opts: d['useT']=cnt[join(d,base_keys,'|')]>1
    # tag: shortest label that is unique among this entry's options
    multi_drv=len(set(d['drv'] for d in opts))>1
    levels=[['pw','trim']+(['drv'] if multi_drv else []),['pw','trim','eng']+(['drv'] if multi_drv else []),['pw','trim','eng','drv'],['pw','trim','eng','drv','extra'],['pw','trim','eng','drv','extra','trans']]
    lv=levels[-1]
    for L in levels:
        if len(set(join(d,L) for d in opts))==len(opts) and all(join(d,L) for d in opts): lv=L; break
    for d in opts:
        d['tag']=join(d,lv) or join(d,['eng','drv']) 
        d['label']=join(d,base_keys+(['trans'] if d['useT'] or 'trans' in lv else []),' · ')
    opts.sort(key=lambda d:(-d['m'],d['label']))
    res[(m,mo,y)]=opts
    stat['match']+=1
    if not isev:
        ms=[d['m'] for d in opts]
        if p in ms: stat['mpg_exact']+=1
        elif any(abs(x-p)<=1 for x in ms): stat['mpg_pm1']+=1
        else: stat['mpg_off']+=1; bad.append((y,m,mo,p,ms)); del res[(m,mo,y)]
    else:
        if any(abs(d['k']-p)<0.0006 for d in opts): stat['kwh_exact']+=1
        else: stat['kwh_off']+=1; bad.append((y,m,mo,p,[d['k'] for d in opts])); del res[(m,mo,y)]
print(stat,len(catalog)); print(bad)
# encode: one shared word table (index 0 = empty); a def is "pw,trim,eng,drv,extra,trans,city,hwy,comb,kWh"
words={'':0}
def w(x): return words.setdefault(x,len(words))
defs={}; lists={}
def did(d):
    k=','.join([str(w(d[f])) for f in ('pw','trim','eng','drv','extra','trans')]+[str(d['c']),str(d['h']),str(d['m']),('%g'%d['k']).lstrip('0') if d['k'] else ''])
    return defs.setdefault(k,len(defs))
idx=collections.defaultdict(dict)
for (m,mo,y),opts in sorted(res.items()):
    key=','.join(str(did(d)) for d in opts)
    lid=lists.setdefault(key,len(lists))
    idx[m+'|'+mo].setdefault(lid,[]).append(y)
out=[]
out.append('// Variant options per make|model|year from EPA fueleconomy.gov vehicles.csv (downloaded 2026-11-20): one option per distinct combined mpg. Built by giggity/variants/build_variants.py.')
out.append('// VARIANT_WORDS: shared text table. VARIANT_DEFS: "powertrain,trim,engine,drive,extra,transmission (word ids),city,hwy,comb,kWh per mile (EVs)". VARIANT_LISTS: comma-separated def ids. VARIANT_INDEX: "make|model" -> "listId:year,year;listId:year".')
J=lambda o: json.dumps(o,ensure_ascii=False,separators=(',',':'))
out.append('const VARIANT_WORDS: string[] = '+J(list(words.keys()))+';')
out.append('const VARIANT_DEFS: string[] = '+J(list(defs.keys()))+';')
out.append('const VARIANT_LISTS: string[] = '+J(list(lists.keys()))+';')
out.append('const VARIANT_INDEX: Record<string, string> = '+J({k:';'.join(f'{l}:'+','.join(map(str,ys)) for l,ys in v.items()) for k,v in sorted(idx.items())})+';')
open('variants_data.ts','w').write('\n'.join(out)+'\n')
print(len(words),len(defs),len(lists),len(res),len('\n'.join(out)))
pickle=__import__('pickle'); pickle.dump(res,open('res.pkl','wb'))
