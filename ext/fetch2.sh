#!/bin/bash
cd /workspace/dgp-car
C=$(python3 -c "import json,urllib.parse;print('location='+urllib.parse.quote('j:'+json.dumps({'zipCode':'10001','stateCode':'NY','userSet':True},separators=(',',':'))))")
SL="chevrolet/equinox chevrolet/trax chrysler/pacifica honda/accord honda/civic honda/cr-v honda/hr-v honda/odyssey hyundai/elantra hyundai/kona hyundai/sonata hyundai/tucson kia/forte kia/k5 kia/seltos kia/soul mazda/cx-5 mazda/mazda3 nissan/altima nissan/rogue nissan/sentra nissan/versa subaru/crosstrek subaru/impreza toyota/camry toyota/corolla toyota/corolla-cross toyota/highlander toyota/prius toyota/rav4 toyota/sienna volkswagen/jetta"
B=0
Q=""
for y in 2020 2021 2022 2023 2024 2019 2018; do for s in $SL; do Q="$Q $s/$y"; done; done
for item in $Q; do
  f=ext/ed/${item//\//_}.html
  [ -s "$f.done" ] && continue
  while true; do
    r=$(ext/ed.sh "https://www.edmunds.com/$item/cost-to-own/" "$f" "$C")
    code=${r%% *}
    if [ "$code" = "200" ] && grep -q 'True Cost to Own' "$f"; then echo ok > "$f.done"; echo "$(date +%T) $item OK"; break; fi
    if [ "$code" = "301" ] || [ "$code" = "302" ] || [ "$code" = "404" ] || [ "$code" = "410" ]; then echo "$code" > "$f.done"; echo "$(date +%T) $item $code"; break; fi
    echo "$(date +%T) $item BLOCK $r"; B=$((B+1)); [ $B -ge 12 ] && { echo GAVE_UP; exit 0; }; sleep 600
  done
  sleep 40
done
echo DONE
