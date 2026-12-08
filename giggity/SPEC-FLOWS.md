# Giggity spec flows (internal spec notes, not rendered on the Page)

Removed from the visible Giggity Page on Dec 8, 2026 (the "How the numbers connect" section and the Done-with-gig diagram). Kept here for reference. ★ = promo or discount.

## How the numbers connect: Own or Finance

```mermaid
flowchart TD
  pick["Own or Finance"]
  car["Make, model, year, odometer"]
  m["m"]
  mpg["mpg"]
  gas["$g /gallon"]
  disc["★ Gas discount ¢/gallon"]
  kwh["Electricity ¢/kWh"]
  cons["Consumption kWh/mile"]
  g["g = ($g − discount) ÷ mpg, or ¢/kWh ÷ 100 × kWh/mile"]
  c["c = m + g"]
  payout["Payout $"]
  promo["★ Promo or bonus $"]
  miles["Miles per day"]
  hours["Hours per week"]
  h["h"]
  o["o = (m × miles + g × miles) ÷ h"]
  timing["Job timing"]
  offer["Offer readouts"]
  pick --> car
  car --> m
  car --> mpg
  car --> cons
  gas --> g
  disc --> gas
  mpg --> g
  kwh --> g
  cons --> g
  m --> c
  g --> c
  hours --> h
  c --> o
  miles --> o
  h --> o
  g --> offer
  o --> offer
  timing --> offer
  payout --> offer
  promo --> payout
```

## How the numbers connect: Rent or Lease

```mermaid
flowchart TD
  pick["Rent or Lease"]
  car["Make, model, year, odometer"]
  gas["$g /gallon"]
  disc["★ Gas discount ¢/gallon"]
  mpg["mpg"]
  kwh["Electricity ¢/kWh"]
  cons["Consumption kWh/mile"]
  g["g = ($g − discount) ÷ mpg, or ¢/kWh ÷ 100 × kWh/mile"]
  payout["Payout $"]
  promo["★ Promo or bonus $"]
  cost["Total cost over months, weeks, days"]
  r["r = total ÷ days"]
  hours["Hours per week"]
  h["h"]
  miles["Miles per day"]
  o["o = (r + g × miles) ÷ h"]
  timing["Job timing"]
  offer["Offer readouts"]
  pick --> car
  disc --> gas
  car --> mpg
  car --> cons
  gas --> g
  mpg --> g
  kwh --> g
  cons --> g
  payout --> offer
  promo --> payout
  cost --> r
  hours --> h
  r --> o
  g --> o
  miles --> o
  h --> o
  g --> offer
  o --> offer
  timing --> offer
```

## Done with gig

```mermaid
flowchart TD
  done["Done with gig"]
  count{"How many open gigs match?"}
  none["No open gigs"]
  pick["Pick list"]
  photo["Closing odometer photo"]
  miles["miles = end − start"]
  avg["Rolling average"]
  ads["Ads off for the day"]
  done --> count
  count -->|none| none
  count -->|one| photo
  count -->|more than one| pick
  pick --> photo
  photo --> miles
  miles --> avg
  avg --> ads
```
