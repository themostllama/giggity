import re,glob,json,os,html as H
def parse_text(t, y):
    trims={}; cash={}
    # breakdown blocks
    for blk in re.split(r'Selected Model:\s*\|',t)[1:]:
        h=blk.split('|',1)[0].strip()
        fu=re.search(r'\|Fuel\|(?:\$[\d,]+\|){5}\$([\d,]+)\|',blk)
        tc=re.search(r'\|True Cost to Own®\|(?:\$[\d,]+\|){5}\$([\d,]+)',blk)
        if h.startswith(str(y)) and fu and tc: trims[h]={'tco':int(tc.group(1).replace(',','')),'fuel':int(fu.group(1).replace(',',''))}
    for m in re.finditer(r'\|([^|]+\([^|]*\))\|True Cost to Own\|(\$[\d,]+|N/A)\|\*\|Total Cash Price\|(\$[\d,]+|N/A)',t):
        cash.setdefault(m.group(1).strip(), m.group(3))
    return trims,cash
def load():
    out={}
    for f in glob.glob('/workspace/dgp-car/ext/ed/*.html'):
        if not os.path.exists(f+'.done'): continue
        st=open(f+'.done').read().strip()
        b=os.path.basename(f)[:-5]; mk,md,y=b.rsplit('_',2)[0],b.rsplit('_',2)[1],int(b.rsplit('_',2)[2])
        key=f'{mk}/{md}|{y}'
        if st!='ok': out[key]={'status':'no TCO page (HTTP %s redirect)'%st,'trims':{},'cash':{}}; continue
        s=open(f,errors='ignore').read()
        t=re.sub(r'<script.*?</script>','',s,flags=re.S); t=re.sub(r'<style.*?</style>','',t,flags=re.S); t=re.sub(r'<[^>]+>','|',t); t=H.unescape(t); t=re.sub(r'\s*\|[\s|]*','|',t)
        trims,cash=parse_text(t,y)
        na='is not available' in t
        out[key]={'status':'ok' if trims else ('N/A on Edmunds' if na or cash else 'page without TCO'),'trims':trims,'cash':cash}
    return out
if __name__=='__main__':
    import sys
    s=open(sys.argv[1],errors='ignore').read()
    t=re.sub(r'<script.*?</script>','',s,flags=re.S); t=re.sub(r'<style.*?</style>','',t,flags=re.S); t=re.sub(r'<[^>]+>','|',t); t=H.unescape(t); t=re.sub(r'\s*\|[\s|]*','|',t)
    tr,c=parse_text(t,int(sys.argv[2])); print(json.dumps(tr,indent=0)[:800]); print(list(c.items())[:5])
