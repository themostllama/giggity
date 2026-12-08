import csv,collections,json
rows=[x for x in csv.DictReader(open('vehicles.csv',encoding='latin-1')) if 2016<=int(x['year'])<=2025 and x['atvType'] not in ('EV','Plug-in Hybrid')]
M={ # key: (make, baseModels, drive, hybrid)
'Chevrolet Equinox':('Chevrolet',['Equinox'],'F',False),
'Chevrolet Trax':('Chevrolet',['Trax'],'F',False),
'Chrysler Pacifica':('Chrysler',['Pacifica'],'F',False),
'Honda Accord':('Honda',['Accord'],'F',False),
'Honda CR-V':('Honda',['CR-V'],'F',False),
'Honda Civic':('Honda',['Civic'],'F',False),
'Honda HR-V':('Honda',['HR-V'],'F',False),
'Honda Odyssey':('Honda',['Odyssey'],'F',False),
'Hyundai Elantra':('Hyundai',['Elantra'],'F',False),
'Hyundai Kona':('Hyundai',['Kona'],'F',False),
'Hyundai Sonata':('Hyundai',['Sonata'],'F',False),
'Hyundai Tucson':('Hyundai',['Tucson'],'F',False),
'Kia Forte':('Kia',['Forte'],'F',False),
'Kia K5':('Kia',['K5'],'F',False),
'Kia Seltos':('Kia',['Seltos'],'F',False),
'Kia Soul':('Kia',['Soul'],'F',False),
'Mazda CX-5':('Mazda',['CX-5'],'4',False),
'Mazda Mazda3':('Mazda',['3'],'F',False),
'Nissan Altima':('Nissan',['Altima'],'F',False),
'Nissan Rogue':('Nissan',['Rogue'],'F',False),
'Nissan Sentra':('Nissan',['Sentra'],'F',False),
'Nissan Versa':('Nissan',['Versa'],'F',False),
'Subaru Crosstrek':('Subaru',['Crosstrek','XV Crosstrek'],'A',False),
'Subaru Impreza':('Subaru',['Impreza'],'A',False),
'Toyota Camry gas':('Toyota',['Camry'],'F',False),
'Toyota Camry hybrid':('Toyota',['Camry'],'F',True),
'Toyota Corolla':('Toyota',['Corolla'],'F',False),
'Toyota Corolla Cross':('Toyota',['Corolla Cross'],'F',False),
'Toyota Highlander':('Toyota',['Highlander'],'F',False),
'Toyota Prius':('Toyota',['Prius'],'F',True),
'Toyota RAV4':('Toyota',['RAV4'],'F',False),
'Toyota Sienna hybrid':('Toyota',['Sienna'],'F',None),
'Volkswagen Jetta':('Volkswagen',['Jetta'],'F',False),
}
def cands(k):
    mk,bms,dr,hy=M[k]
    out=collections.defaultdict(list)
    for x in rows:
        if x['make']!=mk or x['baseModel'] not in bms: continue
        if not x['drive'].startswith({'F':'Front','A':'All','4':'4-Wheel'}[dr]) and not (dr in 'A4' and x['drive'][:3] in('All','4-W')): continue
        ish='Hybrid' in (x['atvType'] or '')
        if hy is not None and ish!=hy: continue
        out[int(x['year'])].append(x)
    return out
if __name__=='__main__':
    import sys
    for k in sys.argv[1:] or M:
        print('==',k)
        c=cands(k)
        for y in range(2016,2026):
            print(' ',y,'; '.join(f"{x['id']}:{x['model']}:{x['displ']}{'T' if x['tCharger'] else ''}:{x['trany'].replace('Automatic','A').replace('variable gear ratios','CVT').replace('Manual','M')}:{x['comb08']}" for x in sorted(c.get(y,[]),key=lambda x:(x['displ'],x['model']))))
