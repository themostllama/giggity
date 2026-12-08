import json,re,csv,collections,sys
sys.path.insert(0,'/workspace/dgp-car/ext')
import parse_html
CUR=json.load(open('/workspace/dgp-car/ext/cars_cur.json'))
CE=json.load(open('/workspace/dgp-car/ce.json'))
# model config: id-base, slug, Edmunds page name, EPA make/baseModels, drive, hybrid, sold years, trim patterns (ordered), EPA name filter
CFG=[
 ('chevrolet-equinox','chevrolet/equinox','Chevrolet Equinox',['Equinox'],'F',False,range(2016,2026),[r'LT 4dr SUV \(1\.5L',r'LT 4dr SUV \(',r'LS 4dr SUV \('],None),
 ('chevrolet-trax','chevrolet/trax','Chevrolet Trax',['Trax'],'F',False,[y for y in range(2016,2026) if y!=2023],[r'1RS 4dr SUV \(',r'LS 4dr SUV \(',r'LT 4dr SUV \('],None),
 ('chrysler-pacifica','chrysler/pacifica','Chrysler Pacifica',['Pacifica'],'F',False,range(2017,2026),[r'Select 4dr Minivan \(3\.6',r'Touring 4dr Minivan \(3\.6',r'Touring L 4dr Minivan \(3\.6',r'LX 4dr Minivan \(3\.6',r'L 4dr Minivan \(3\.6'],None),
 ('honda-accord','honda/accord','Honda Accord',['Accord'],'F',False,range(2016,2026),[r'LX 4dr Sedan \(1\.5L',r'LX 4dr Sedan \('],None),
 ('honda-cr-v','honda/cr-v','Honda CR-V',['CR-V'],'F',False,range(2016,2026),[r'LX 4dr SUV \('],None),
 ('honda-civic','honda/civic','Honda Civic',['Civic'],'F',False,range(2016,2026),[r'LX 4dr Sedan \(2\.0L 4cyl CVT\)',r'LX 4dr Sedan \('],'4Dr'),
 ('honda-hr-v','honda/hr-v','Honda HR-V',['HR-V'],'F',False,range(2016,2026),[r'LX 4dr SUV \('],None),
 ('honda-odyssey','honda/odyssey','Honda Odyssey',['Odyssey'],'F',False,range(2016,2026),[r'EX-L 4dr Minivan \('],None),
 ('hyundai-elantra','hyundai/elantra','Hyundai Elantra',['Elantra'],'F',False,range(2016,2026),[r'SE 4dr Sedan \('],None),
 ('hyundai-kona','hyundai/kona','Hyundai Kona',['Kona'],'F',False,range(2018,2026),[r'SE 4dr SUV \('],None),
 ('hyundai-sonata','hyundai/sonata','Hyundai Sonata',['Sonata'],'F',False,range(2016,2026),[r'SE 4dr Sedan \('],None),
 ('hyundai-tucson','hyundai/tucson','Hyundai Tucson',['Tucson'],'F',False,range(2016,2026),[r'SE 4dr SUV \('],None),
 ('kia-forte','kia/forte','Kia Forte',['Forte'],'F',False,range(2016,2025),[r'LX 4dr Sedan \(2\.0L',r'FE 4dr Sedan \(2\.0L'],None),
 ('kia-k5','kia/k5','Kia K5',['K5'],'F',False,range(2021,2026),[r'LXS 4dr Sedan \(',r'LX 4dr Sedan \('],None),
 ('kia-seltos','kia/seltos','Kia Seltos',['Seltos'],'F',False,range(2021,2026),[r'S 4dr SUV \('],None),
 ('kia-soul','kia/soul','Kia Soul',['Soul'],'F',False,range(2016,2026),[r'LX 4dr Wagon \(',r'LX 4dr Hatchback \('],None),
 ('mazda-cx-5','mazda/cx-5','Mazda CX-5',['CX-5'],'4',False,range(2016,2026),[r'2\.5 S 4dr SUV AWD \(',r'Sport 4dr SUV AWD \(2\.5L'],None),
 ('mazda-mazda3','mazda/mazda3','Mazda 3',['3'],'F',False,range(2016,2026),[r'2\.5 S 4dr Sedan \(2\.5L 4cyl 6A\)',r'(?:^|Sedan )4dr Sedan \(2\.5L 4cyl 6A\)'],'4-Door'),
 ('nissan-altima','nissan/altima','Nissan Altima',['Altima'],'F',False,range(2016,2026),[r'2\.5 S 4dr Sedan \('],None),
 ('nissan-rogue','nissan/rogue','Nissan Rogue',['Rogue'],'F',False,range(2016,2026),[r'(?<![A-Z])S 4dr SUV \('],None),
 ('nissan-sentra','nissan/sentra','Nissan Sentra',['Sentra'],'F',False,range(2016,2026),[r'(?<![A-Z])S 4dr Sedan \(\d\.\dL 4cyl CVT\)'],None),
 ('nissan-versa','nissan/versa','Nissan Versa',['Versa'],'F',False,range(2016,2026),[r'(?<![A-Z])S 4dr Sedan \(1\.6L 4cyl CVT\)',r'S Plus 4dr Sedan \(1\.6L 4cyl CVT\)'],None),
 ('subaru-crosstrek','subaru/crosstrek','Subaru Crosstrek',['Crosstrek','XV Crosstrek'],'A',False,range(2016,2026),[r'(?:SUV |^)4dr SUV AWD \(2\.0L 4cyl CVT\)',r'2\.0i 4dr SUV AWD \(2\.0L 4cyl CVT\)'],None),
 ('subaru-impreza','subaru/impreza','Subaru Impreza',['Impreza','Impreza/Outback Sport'],'A',False,range(2016,2026),[r'(?:Hatchback |^)4dr Hatchback AWD \(2\.0L 4cyl CVT\)',r'2\.0i 4dr Hatchback AWD \(2\.0L 4cyl CVT\)'],'5-Door'),
 ('toyota-camry-gas','toyota/camry','Toyota Camry',['Camry'],'F',False,range(2016,2025),[r'(?<![A-Z])LE 4dr Sedan \(2\.5L 4cyl (?:8A|6A)\)'],None),
 ('toyota-camry-hybrid','toyota/camry','Toyota Camry',['Camry'],'F',True,range(2016,2026),[r'(?<![A-Z])(?:Hybrid )?LE 4dr Sedan \(2\.5L 4cyl gas/electric hybrid'],None),
 ('toyota-corolla','toyota/corolla','Toyota Corolla',['Corolla'],'F',False,range(2016,2026),[r'(?<![A-Z])LE 4dr Sedan \('],None),
 ('toyota-corolla-cross','toyota/corolla-cross','Toyota Corolla Cross',['Corolla Cross'],'F',False,range(2022,2026),[r'(?<![A-Z])L 4dr SUV \('],None),
 ('toyota-highlander','toyota/highlander','Toyota Highlander',['Highlander'],'F',False,range(2016,2026),[r'(?<![A-Z])LE 4dr SUV \((?!.*hybrid)'],None),
 ('toyota-prius','toyota/prius','Toyota Prius',['Prius'],'F',True,range(2016,2026),[r'(?<![A-Z])LE 4dr Hatchback \('],None),
 ('toyota-rav4','toyota/rav4','Toyota RAV4',['RAV4'],'F',False,range(2016,2026),[r'(?<![A-Z])LE 4dr SUV \(2\.5L 4cyl \dA\)'],None),
 ('toyota-sienna-hybrid','toyota/sienna','Toyota Sienna',['Sienna'],'F',True,range(2021,2026),[r'(?<![A-Z])LE 8-Passenger 4dr Minivan \(2\.5L'],None),
 ('volkswagen-jetta','volkswagen/jetta','Volkswagen Jetta',['Jetta'],'F',False,range(2016,2026),[r'Sport 4dr Sedan \(1\.5L 4cyl Turbo 8A\)',r'(?<![A-Z])S 4dr Sedan \(1\.[45]L 4cyl Turbo 8A\)'],None),
]
K=313100.0  # Edmunds 5-yr fuel total x MPG is constant (~313,100) in this region; used only to cross-check the EPA match
def edmunds():
    d={}
    for k,v in parse_html.load().items(): d[k]=v
    wf=json.load(open('/workspace/dgp-car/ext/ed_parsed.json'))
    name2slug={c[2]:c[1] for c in CFG}
    for k,v in wf.items():
        nm,y=k.split('|'); sl=name2slug.get(nm)
        if not sl: continue
        kk=f'{sl}|{y}'
        if kk not in d or not d[kk]['trims']: d[kk]={'status':'ok' if v['trims'] else 'N/A on Edmunds','trims':v['trims'],'cash':{}}
    man=json.load(open('/workspace/dgp-car/ext/ed_manual.json'))
    for k,v in man.items():
        if k=='_na':
            for kk,st in v.items():
                nm,y=kk.split('|'); sl=name2slug[nm]; d.setdefault(f'{sl}|{y}',{'status':st,'trims':{},'cash':{}})
            continue
        nm,y=k.split('|'); sl=name2slug[nm]; kk=f'{sl}|{y}'
        if kk not in d or not d[kk]['trims']: d[kk]={'status':'ok','trims':v,'cash':{}}
    return d
REF={}
EPA=[x for x in csv.DictReader(open('/workspace/dgp-car/vehicles.csv',encoding='latin-1')) if 2012<=int(x['year'])<=2026 and x['atvType'] not in ('EV','Plug-in Hybrid')]
EPAID={x['id']:x for x in EPA}
def epa_cands(cfg,y):
    _,_,nm,bms,dr,hy,_,_,body=cfg; mk=nm.split()[0]
    out=[]
    for x in EPA:
        if int(x['year'])!=y or x['make']!=mk or x['baseModel'] not in bms: continue
        d=x['drive']
        if dr=='F' and not d.startswith('Front'): continue
        if dr in 'A4' and not (d.startswith('All') or d.startswith('4-Wheel')): continue
        if ('Hybrid' in (x['atvType'] or ''))!=hy: continue
        if 'e-FCEV' in x['model'] or not x['displ'] or x['model'] in ('Prius c','Prius v'): continue
        out.append(x)
    if body and any(body in x['model'] for x in out): out=[x for x in out if body in x['model']]
    elif body: out=[x for x in out if not re.search(r'4-Door|4Dr|2Dr|Sedan',x['model'])] or out
    return out
def spec(trim):
    m=re.search(r'\((\d\.\d)L (\d+)cyl( Turbo)?(?: gas/electric hybrid)? ?(CVT|EVT|\d+A|\d+M|\d+AM)?\)',trim)
    return m.groups() if m else None
def trans_ok(x,t):
    tr=x['trany']
    if t is None: return True
    if t.endswith('M'): return tr.startswith('Manual')
    if not tr.startswith('Automatic'): return False
    if t in('CVT','EVT'): return 'variable' in tr or 'AV' in tr or 'CVT' in tr
    n=re.match(r'(\d+)',t).group(1)
    return ('AV' not in tr and 'variable' not in tr) and (n in re.findall(r'\d+',tr))
def pick_epa(cfg,y,trim,fuel):
    cs=epa_cands(cfg,y)
    note=[]
    if trim:
        sp=spec(trim)
        if sp:
            dl,cy,tb,t=sp
            c2=[x for x in cs if abs(float(x['displ'] or 0)-float(dl))<0.06 and x['cylinders']==cy and (bool(x['tCharger'])==bool(tb))]
            c3=[x for x in c2 if trans_ok(x,t)]
            cs=c3 or c2 or cs
    else:
        auto=[x for x in cs if x['trany'].startswith('Automatic')] or cs
        r=REF.get('ref')
        same=[x for x in auto if r and abs(float(x['displ'])-float(r['displ']))<0.06 and x['cylinders']==r['cylinders'] and bool(x['tCharger'])==bool(r['tCharger'])] if r else []
        if same:
            cls=lambda t:'cvt' if ('variable' in t or 'AV' in t) else 'step'
            exact=[x for x in same if x['trany']==r['trany']]
            plain=[x for x in same if 'variable gear ratios' in x['trany']] if cls(r['trany'])=='cvt' else []
            cs=exact or plain or [x for x in same if cls(x['trany'])==cls(r['trany'])] or same
            note.append(f"no Edmunds trim for this year; EPA pick uses the same engine as the {r['year']} base trim ({r['displ']}L {r['cylinders']}cyl{' turbo' if r['tCharger'] else ''})")
        elif auto:
            gen=[x for x in auto if not re.sub(r'\b(FWD|2WD|AWD|4WD|4Dr|4-Door|5-Door|5Dr)\b','',re.sub(r'^(%s)\s*'%'|'.join(map(re.escape,cfg[3])),'',x['model'])).strip()] or auto
            gen=[x for x in gen if not x['tCharger']] or gen
            mn=min(float(x['displ']) for x in gen); cs=[x for x in gen if float(x['displ'])==mn]
            note.append('no Edmunds trim for this year and the reference engine was not sold this year; EPA pick = smallest automatic engine (doubtful)')
    if not cs: return None,['no EPA match']
    tok=(trim or '').split(' 4dr')[0].split(' ')[-1] if trim else ''
    def score(x):
        s=0
        if fuel: s+=abs(int(x['comb08'])-K/fuel)*10
        nm=x['model']
        extra=re.sub(r'^(%s)\s*'%'|'.join(map(re.escape,cfg[3])),'',nm)
        extra=re.sub(r'\b(FWD|2WD|AWD|4WD|4Dr|4-Door|5-Door|5Dr|Wagon)\b','',extra).strip()
        if extra:
            if tok and tok in extra.split('/'): s-=2
            else: s+=1
        return (s,0 if 'variable gear ratios' in x['trany'] else 1,len(nm),-int(x['id']))
    cs.sort(key=score)
    best=cs[0]
    mpgs=sorted(set(int(x['comb08']) for x in cs))
    if fuel and abs(int(best['comb08'])-K/fuel)>0.6: note.append(f"EPA {best['comb08']} mpg vs Edmunds fuel implying {K/fuel:.1f}")
    if not fuel and len(mpgs)>1: note.append('EPA lists %s mpg variants for this engine; picked %s'%('/'.join(map(str,mpgs)),best['comb08']))
    return best,note
def edesc(x):
    t=x['trany'].replace('Automatic (variable gear ratios)','CVT').replace('Automatic (AV-S','CVT (AV-S')
    m=re.match(r'Automatic \(S(\d+)\)|Automatic (\d+)-spd|Automatic \(A(\d+)\)|Automatic \(AM-?S?(\d+)\)',x['trany'])
    if m: n=[g for g in m.groups() if g][0]; t=f'{n}-speed auto'
    if x['trany'].startswith('Manual'): t=x['trany'].replace('Manual ','').replace('-spd','-speed manual')
    hy='hybrid' if 'Hybrid' in (x['atvType'] or '') else ''
    tb=' turbo' if x['tCharger'] else ''
    dr={'Front-Wheel Drive':'FWD','All-Wheel Drive':'AWD','4-Wheel Drive':'AWD'}.get(x['drive'],x['drive'])
    return f"{x['displ']}L{tb}{' '+hy if hy else ''}, {t}, {dr}"
if __name__=='__main__':
    ED=edmunds()
    curById={c['id']:c for c in CUR}
    out=[]
    for cfg in CFG:
        base,sl,nm,bms,dr,hy,sold,pats,body=cfg
        cur=[c for c in CUR if c['id'].startswith(base+'-') and re.match(r'.*-\d{4}$',c['id']) and c['id'][:-5]==base]
        tmpl=cur[0]
        for y in range(2016,2026):
            cid=f'{base}-{y}'
            if cid in curById:
                c=dict(curById[cid]); c['dataStatus']='existing entry (kept as is)'; out.append(c); continue
            o={k:tmpl[k] for k in ('make','model')}
            o.update(id=cid,year=y,ce=tmpl['ce'],ceUrl=tmpl['ceUrl'],edmunds=f'https://www.edmunds.com/{sl}/{y}/cost-to-own/')
            if y not in sold:
                o.update(name=f"{tmpl['make']} {tmpl['model']} ({y})",trim=None,mpg=None,epaId=None,epaDesc=None,tco=None,fuel=None,edTrim=None,basis=None,dataStatus='not sold'); out.append(o); continue
            e=ED.get(f'{sl}|{y}')
            trimH=None; tv=None
            if e and e['trims']:
                hs=list(e['trims'])
                for pat in pats:
                    m=[h for h in hs if re.search(pat,h) and ('AWD' not in h or 'AWD' in pat or dr in 'A4')]
                    m=[h for h in m if not re.search(r'\d+M\)',h)] or m
                    if m: trimH=m[0]; tv=e['trims'][trimH]; break
            pre=f"{y} " ; edTrim=None; trimName=None
            if trimH:
                # strip "<year> <Model> <Body> " prefix: the Edmunds style starts at the trim token found by the pattern
                for pat in pats:
                    mm=re.search(pat,trimH)
                    if mm: edTrim=trimH[mm.start():].strip(); break
                edTrim=re.sub(r'^(Sedan|SUV|Hatchback|Wagon|Minivan) ','',edTrim)
                trimName=edTrim.split(' 4dr')[0] or 'Base'
            if not edTrim:
                refs=[o2 for o2 in out if o2['id'].startswith(base+'-') and o2['id'][:-5]==base and o2.get('epaId') and o2['dataStatus'] in ('full','existing entry (kept as is)')]
                refs+= [c for c in CUR if c['id'][:-5]==base]
                refs.sort(key=lambda o2:abs(o2['year']-y))
                REF['ref']=EPAID.get(str(refs[0]['epaId'])) if refs else None
            ep,notes=pick_epa(cfg,y,edTrim,tv['fuel'] if tv else None)
            st=('full' if (tv and ep) else ('MPG only (no Edmunds data)' if ep else 'no data'))
            if not tv:
                es=(e or {}).get('status','not fetched')
                if e and e['trims'] and not trimH: es='Edmunds page has TCO, but not for a matching trim'
                notes=[f'no Edmunds data: {es}']+notes
            trimLabel=trimName
            o.update(name=(f"{tmpl['make']} {tmpl['model']} {trimLabel} ({y})" if trimLabel else f"{tmpl['make']} {tmpl['model']} ({y})"),trim=trimLabel,mpg=int(ep['comb08']) if ep else None,epaId=int(ep['id']) if ep else None,epaDesc=edesc(ep) if ep else None,
                     tco=tv['tco'] if tv else None,fuel=tv['fuel'] if tv else None,edTrim=edTrim,basis=(f"{y} model year; Edmunds prices it as a used car" if tv else None),dataStatus=st)
            if notes: o['notes']='; '.join(notes)
            out.append(o)
    json.dump(out,open('/workspace/dgp-car/cars_all_years.json','w'),indent=1)
    cnt=collections.Counter(o['dataStatus'] for o in out); print(cnt)
