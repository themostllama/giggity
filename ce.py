import re,subprocess,json,sys
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
slugs="honda/accord honda/civic honda/cr-v honda/hr-v honda/odyssey hyundai/elantra hyundai/kona hyundai/sonata hyundai/tucson chevrolet/equinox chevrolet/trax chrysler/pacifica kia/forte kia/k5 kia/seltos kia/soul mazda/cx-5 mazda/mazda3 mazda/3 nissan/altima nissan/rogue nissan/sentra nissan/versa subaru/crosstrek subaru/impreza toyota/camry toyota/corolla toyota/corolla-cross toyota/highlander toyota/prius toyota/rav4 toyota/sienna volkswagen/jetta".split()
out={}
for sl in slugs:
    r=subprocess.run(["curl","-s","-L","-w","\n%{http_code}","-A",UA,f"https://caredge.com/{sl}/maintenance"],capture_output=True,text=True)
    body,code=r.stdout.rsplit("\n",1)
    s=re.sub(r'<script.*?</script>','',body,flags=re.S); s=re.sub(r'<[^>]+>','|',s); s=re.sub(r'\|+','|',s)
    i=s.find('Year-by-Year Detail')
    rows=[]
    if i>0:
        seg=s[i:i+900]
        rows=re.findall(r'\|(\d+)\|[\d.]+\|%\|\$([\d,]+)',seg)
    vals=[int(v.replace(',','')) for _,v in rows[:10]]
    tot=re.search(r'cost about \$([\d,]+) for maintenance',re.sub(r'\|',' ',s))
    out[sl]=vals
    print(sl,code,len(vals),vals)
json.dump(out,open('ce.json','w'))
