#!/bin/bash
cd /workspace/dgp-car
C=$(python3 -c "import json,urllib.parse;print('location='+urllib.parse.quote('j:'+json.dumps({'zipCode':'10001','stateCode':'NY','userSet':True},separators=(',',':'))))")
for sl in chevrolet/equinox chevrolet/trax chrysler/pacifica honda/accord honda/civic honda/cr-v honda/hr-v honda/odyssey hyundai/elantra hyundai/kona hyundai/sonata hyundai/tucson kia/forte kia/k5 kia/seltos kia/soul mazda/cx-5 mazda/mazda3 nissan/altima nissan/rogue nissan/sentra nissan/versa subaru/crosstrek subaru/impreza toyota/camry toyota/corolla toyota/corolla-cross toyota/highlander toyota/prius toyota/rav4 toyota/sienna volkswagen/jetta; do
 for y in 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025; do
  f=ext/ed/${sl//\//_}_$y.html
  [ -s "$f" ] && grep -q 'True Cost to Own' "$f" && continue
  r=$(ext/ed.sh "https://www.edmunds.com/$sl/$y/cost-to-own/" "$f" "$C")
  echo "$sl $y $r"
  case "$r" in 403*|429*) echo BLOCKED; sleep 60;; esac
  sleep 2
 done
done
echo DONE
