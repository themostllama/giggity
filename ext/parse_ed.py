import re,glob,json,os
A='/cursor/stores/user/grok-bot/agents/747f5130-5c72-4635-985c-43f35582d8a7/assets/'
out={}
for f in glob.glob(A+'*.txt'):
    s=open(f,errors='ignore').read()
    m=re.search(r'^(\d{4}) (.+?): True Cost to Own \| Edmunds',s,re.M)
    if not m: continue
    y=int(m.group(1)); name=m.group(2)
    trims={}
    for blk in re.split(r'\n### ',s)[1:]:
        h=blk.split('\n',1)[0].strip()
        if not h.startswith(str(y)): continue
        fu=re.search(r'^\| Fuel \|.*\| \$([\d,]+) \|\s*$',blk,re.M)
        tc=re.search(r'^\| True Cost to Own® \|.*\| \$([\d,]+) \|\s*$',blk,re.M)
        if fu and tc: trims[h]={'fuel':int(fu.group(1).replace(',','')),'tco':int(tc.group(1).replace(',',''))}
    na='is not available' in s
    k=f'{name}|{y}'
    prev=out.get(k)
    if prev and len(prev['trims'])>=len(trims): continue
    out[k]={'name':name,'year':y,'trims':trims,'na':na,'file':os.path.basename(f)}
json.dump(out,open('/workspace/dgp-car/ext/ed_parsed.json','w'),indent=1)
for k,v in sorted(out.items()): print(k,len(v['trims']),'NA' if v['na'] else '',v['file'])
