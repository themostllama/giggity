#!/bin/bash
cd /workspace/dgp-car
C=$(python3 -c "import json,urllib.parse;print('location='+urllib.parse.quote('j:'+json.dumps({'zipCode':'10001','stateCode':'NY','userSet':True},separators=(',',':'))))")
for i in $(seq 1 30); do r=$(ext/ed.sh https://www.edmunds.com/toyota/corolla/2022/cost-to-own/ ext/probe.html "$C"); n=$(grep -c 'True Cost to Own' ext/probe.html); echo "$(date +%T) $r $n"; [ "$n" -gt 0 ] && { echo UNBLOCKED; break; }; sleep 300; done
