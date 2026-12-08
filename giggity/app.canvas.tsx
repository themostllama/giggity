import { Page, Section, Text, Button, Input, Select, Grid, Metrics, Table, Callout, Diagram, Segmented, useState, useEffect, useRef, useGrokTheme } from "grok/canvas";

// ==== GIGGITY LOGIC START ====
type SampleCar = { year: number; make: string; model: string; mpg: number; tco5: number | null; fuel5: number | null };
// Car table: EPA combined mpg (fueleconomy.gov) and Edmunds 5-year cost to own with its fuel part. The 43 full-data cars keep their Edmunds numbers;
// cars with tco5 null are "MPG only" (no Edmunds cost to own). Edmunds numbers are kept as data only; m uses the YourMechanic odometer brackets.
const SAMPLE_CARS: SampleCar[] = [
  { year: 2020, make: "Chevrolet", model: "Equinox", mpg: 28, tco5: 38251, fuel5: 11184 },
  { year: 2025, make: "Chevrolet", model: "Equinox", mpg: 27, tco5: 47186, fuel5: 11601 },
  { year: 2020, make: "Chevrolet", model: "Trax", mpg: 28, tco5: 35715, fuel5: 11184 },
  { year: 2025, make: "Chevrolet", model: "Trax", mpg: 30, tco5: 39745, fuel5: 10433 },
  { year: 2020, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: 44337, fuel5: 14230 },
  { year: 2025, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: 59252, fuel5: 14230 },
  { year: 2020, make: "Honda", model: "Accord", mpg: 33, tco5: 37153, fuel5: 9494 },
  { year: 2025, make: "Honda", model: "Accord", mpg: 32, tco5: 36069, fuel5: 9785 },
  { year: 2020, make: "Honda", model: "CR-V", mpg: 30, tco5: 37752, fuel5: 10433 },
  { year: 2025, make: "Honda", model: "CR-V", mpg: 30, tco5: 40433, fuel5: 10433 },
  { year: 2020, make: "Honda", model: "Civic", mpg: 33, tco5: 33813, fuel5: 9494 },
  { year: 2021, make: "Honda", model: "Civic", mpg: 33, tco5: 36913, fuel5: 9494 },
  { year: 2023, make: "Honda", model: "Civic", mpg: 35, tco5: 35412, fuel5: 8952 },
  { year: 2025, make: "Honda", model: "Civic", mpg: 36, tco5: 32871, fuel5: 8701 },
  { year: 2025, make: "Honda", model: "HR-V", mpg: 28, tco5: 37932, fuel5: 11184 },
  { year: 2025, make: "Honda", model: "Odyssey", mpg: 22, tco5: 50364, fuel5: 14230 },
  { year: 2025, make: "Hyundai", model: "Elantra", mpg: 36, tco5: 31135, fuel5: 8701 },
  { year: 2025, make: "Hyundai", model: "Kona", mpg: 31, tco5: 37054, fuel5: 10098 },
  { year: 2025, make: "Hyundai", model: "Sonata", mpg: 32, tco5: 37741, fuel5: 9785 },
  { year: 2025, make: "Hyundai", model: "Tucson", mpg: 28, tco5: 40818, fuel5: 11184 },
  { year: 2024, make: "Kia", model: "Forte", mpg: 34, tco5: 34442, fuel5: 9202 },
  { year: 2025, make: "Kia", model: "K5", mpg: 30, tco5: 41454, fuel5: 10433 },
  { year: 2025, make: "Kia", model: "Seltos", mpg: 31, tco5: 37591, fuel5: 10098 },
  { year: 2025, make: "Kia", model: "Soul", mpg: 30, tco5: 34417, fuel5: 10433 },
  { year: 2025, make: "Mazda", model: "CX-5", mpg: 25, tco5: 42172, fuel5: 12520 },
  { year: 2025, make: "Mazda", model: "Mazda3", mpg: 31, tco5: 34958, fuel5: 10098 },
  { year: 2025, make: "Nissan", model: "Altima", mpg: 31, tco5: 40582, fuel5: 10098 },
  { year: 2025, make: "Nissan", model: "Rogue", mpg: 33, tco5: 42434, fuel5: 9494 },
  { year: 2020, make: "Nissan", model: "Sentra", mpg: 33, tco5: 34704, fuel5: 9494 },
  { year: 2025, make: "Nissan", model: "Sentra", mpg: 34, tco5: 34747, fuel5: 9202 },
  { year: 2025, make: "Nissan", model: "Versa", mpg: 35, tco5: 33015, fuel5: 8952 },
  { year: 2025, make: "Subaru", model: "Crosstrek", mpg: 29, tco5: 37704, fuel5: 10788 },
  { year: 2025, make: "Subaru", model: "Impreza", mpg: 30, tco5: 37186, fuel5: 10433 },
  { year: 2024, make: "Toyota", model: "Camry (gas)", mpg: 32, tco5: 37904, fuel5: 9785 },
  { year: 2025, make: "Toyota", model: "Camry (hybrid)", mpg: 51, tco5: 32111, fuel5: 6104 },
  { year: 2020, make: "Toyota", model: "Corolla", mpg: 33, tco5: 34495, fuel5: 9494 },
  { year: 2025, make: "Toyota", model: "Corolla", mpg: 35, tco5: 33274, fuel5: 8952 },
  { year: 2025, make: "Toyota", model: "Corolla Cross", mpg: 32, tco5: 34505, fuel5: 9785 },
  { year: 2025, make: "Toyota", model: "Highlander", mpg: 25, tco5: 51310, fuel5: 12520 },
  { year: 2025, make: "Toyota", model: "Prius", mpg: 57, tco5: 33007, fuel5: 5488 },
  { year: 2025, make: "Toyota", model: "RAV4", mpg: 30, tco5: 39460, fuel5: 10433 },
  { year: 2025, make: "Toyota", model: "Sienna (hybrid)", mpg: 36, tco5: 40718, fuel5: 8701 },
  { year: 2025, make: "Volkswagen", model: "Jetta", mpg: 33, tco5: 35177, fuel5: 9494 },
  { year: 2026, make: "Acura", model: "ADX", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Acura", model: "ADX", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Acura", model: "ILX", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Acura", model: "ILX", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "ILX", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "ILX", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "ILX", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "ILX", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Acura", model: "ILX", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Acura", model: "Integra", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Acura", model: "Integra", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Acura", model: "Integra", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Acura", model: "Integra", mpg: 33, tco5: null, fuel5: null },
  { year: 2026, make: "Acura", model: "MDX", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Acura", model: "MDX", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Acura", model: "MDX", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Acura", model: "MDX", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Acura", model: "MDX", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "MDX", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "MDX", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "MDX", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "MDX", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Acura", model: "MDX", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "MDX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "MDX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "MDX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "MDX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Acura", model: "NSX (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Acura", model: "NSX (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "NSX (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "NSX (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "NSX (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "NSX (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "RDX", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "RDX", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "RDX", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Acura", model: "RDX", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "RLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "RLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "RLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "RLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Acura", model: "RLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "RLX (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "RLX (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "RLX (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "RLX (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Acura", model: "RLX (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2025, make: "Acura", model: "TLX", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Acura", model: "TLX", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Acura", model: "TLX", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Acura", model: "TLX", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Acura", model: "TLX", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Acura", model: "TLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Acura", model: "TLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Acura", model: "TLX", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Acura", model: "TLX", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Acura", model: "TLX", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Alfa Romeo", model: "4C", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Alfa Romeo", model: "4C", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Alfa Romeo", model: "4C", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Alfa Romeo", model: "4C", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Alfa Romeo", model: "4C", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Alfa Romeo", model: "Giulia", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Alfa Romeo", model: "Stelvio", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Alfa Romeo", model: "Stelvio", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Alfa Romeo", model: "Stelvio", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Alfa Romeo", model: "Stelvio", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Alfa Romeo", model: "Stelvio", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Alfa Romeo", model: "Stelvio", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Alfa Romeo", model: "Stelvio", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Alfa Romeo", model: "Stelvio", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Alfa Romeo", model: "Stelvio", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Alfa Romeo", model: "Tonale", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Alfa Romeo", model: "Tonale", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "A3", mpg: 28, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "A3", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "A3", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "A3", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "A3", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "A3", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "A3", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "A3 (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "A3 (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "A3 (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "A4", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "A4", mpg: 30, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "A4", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "A4", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "A4", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "A4 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "A4 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "A4 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "A4 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "A4 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "A5", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "A5", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "A5", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "A5", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "A5", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "A5", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "A5", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "A5 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "A5 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "A5 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "A5 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "A5 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "A6", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "A6", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "A6", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "A6", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "A6 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "A6 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "A6 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "A6 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "A6 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "A6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "A6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "A6 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "A7", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "A7", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "A7", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "A7 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "A7 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "A7 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "A7 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "A7 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "A7 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "A7 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "A8", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "A8", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "A8", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "A8 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "A8 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "A8 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "A8 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "A8 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "A8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "A8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "A8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "Allroad", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "Allroad", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "Q3", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "Q3", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "Q3", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "Q3", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "Q3", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "Q3", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "Q3", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "Q3", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "Q3", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "Q3", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "Q3", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "Q5", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "Q5", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "Q5", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "Q5", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "Q5", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "Q5", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "Q5", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "Q5 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "Q5 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "Q5 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "Q5 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "Q5 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "Q5 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "Q7", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "Q7", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "Q7", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "Q7", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "Q7", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "Q7", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "Q7", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "Q7", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "Q7", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "Q7", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "Q7 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "Q7 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "Q7 (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "Q7 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "Q7 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "Q7 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "Q7 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "Q8 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "Q8 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "Q8 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "Q8 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "Q8 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "Q8 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "Q8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "Q8 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "R8", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "R8", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "R8", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "R8", mpg: 16, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "R8", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "R8", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "R8 Spyder", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "RS 3", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "RS 3", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "RS 3", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "RS 3", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "RS 3", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "RS 3", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "RS 3", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "RS 3", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "RS 3", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "RS 5", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "RS 5", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "RS 5", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "RS 5", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "RS 5", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "RS 5", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "RS 5", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "RS 6 (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "RS 6 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "RS 6 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "RS 6 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "RS 6 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "RS 6 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "RS 7", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "RS 7", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "RS 7", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "RS 7 (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "RS 7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "RS 7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "RS 7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "RS 7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "RS 7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "RS Q8 (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "RS Q8 (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "RS Q8 (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "RS Q8 (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "RS Q8 (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "RS Q8 (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "RS Q8 (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "S3", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "S3", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "S3", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "S3", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "S3", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "S3", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "S3", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "S3", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "S3", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "S3 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "S4", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "S4", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "S4", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "S4", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "S4", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "S4", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "S4", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "S4", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "S4", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "S5", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "S5", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "S5", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "S5", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "S5", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "S5", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "S5", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "S5", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "S5", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "S5", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "S5", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "S6", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "S6", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "S6", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "S6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "S6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "S6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "S6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "S6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "S6 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "S7", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "S7", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "S7", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "S7 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "S7 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "S7 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "S7 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "S7 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "S7 (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "S8", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "S8", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "S8", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "S8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "S8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "S8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "S8 (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "S8 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "S8 (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "S8 (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "SQ5", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "SQ5", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "SQ5", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "SQ5", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "SQ5", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "SQ5", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "SQ5", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "SQ5", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "SQ5", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "SQ5", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "SQ5", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "SQ7", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "SQ7", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "SQ7", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "SQ7", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "SQ7", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "SQ7", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "SQ7", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Audi", model: "SQ8", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Audi", model: "SQ8", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Audi", model: "SQ8", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "SQ8", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "SQ8", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "SQ8", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "SQ8", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "TT", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "TT", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "TT", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "TT", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "TT", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "TT Coupe", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "TT Coupe", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "TT Coupe", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "TT Roadster", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "TT Roadster", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "TT Roadster", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "TT RS", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "TT RS", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "TT RS", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Audi", model: "TTS", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Audi", model: "TTS", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Audi", model: "TTS Coupe", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Audi", model: "TTS Coupe", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Audi", model: "TTS Coupe", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Audi", model: "TTS Coupe", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Audi", model: "TTS Coupe", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Audi", model: "TTS Coupe", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "2 Series", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "2 Series", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "2 Series", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "2 Series", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "2 Series", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "2 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "2 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "2 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "2 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "2 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "2 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "3 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "3 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "3 Series", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "3 Series", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "3 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "3 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "3 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "3 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "3 Series", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "3 Series (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "3 Series (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "3 Series (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "3 Series (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "3 Series (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "3 Series (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "4 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "4 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "4 Series", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "4 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "4 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "4 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "4 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "4 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "4 Series", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "4 Series (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "4 Series (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "4 Series (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "4 Series (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "4 Series (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "4 Series (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "5 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "5 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "5 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "5 Series", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "5 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "5 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "5 Series", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "5 Series", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "5 Series (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "5 Series (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "5 Series (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "5 Series (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "5 Series (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "5 Series (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "5 Series (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "6 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "6 Series", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "6 Series", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "6 Series", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "7 Series", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "7 Series", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "7 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "7 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "7 Series", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "7 Series", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "7 Series", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "7 Series (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "7 Series (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "7 Series (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "7 Series (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "8 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "8 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "8 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "8 Series", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "8 Series", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "8 Series", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "8 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "8 Series", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "M2", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "M2", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "M2", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "M2", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "M2", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "M2", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "M2", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "M2", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "M2", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "M2", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "M3", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "M3", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "M3", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "M3", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "M3", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "M3", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "M3", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "M3", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "M3", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "M4", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "M4", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "M4", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "M4", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "M4", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "M4", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "M4", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "M4", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "M4", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "M4", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "M4", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "M5", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "M5", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "M5", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "M5", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "M5", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "M5", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "M5", mpg: 16, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "M6", mpg: 16, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "M6", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "M6", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "M6", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "M8", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "M8", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "M8", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "M8", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "M8", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "M8", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "X1", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X1", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X1", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X1", mpg: 28, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X1", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X1", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "X1", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "X1", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "X1", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "X1", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "X1", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "X2", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X2", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X2", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X2", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X2", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X2", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "X2", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "X2", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "X2", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X3", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X3", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X3", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X3", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "X3", mpg: 16, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "X3", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "X3", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "X3", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "X3", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "X3 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X3 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X3 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X3 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X3 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X4", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X4", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X4", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X4", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X4", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "X4", mpg: 16, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "X4", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "X4", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "X4", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "X4", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X4 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X4 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X4 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X4 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X5", mpg: 15, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X5", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X5", mpg: 15, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "X5", mpg: 15, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "X5", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "X5", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "X5", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "X5", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "X5 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X5 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X5 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X5 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X5 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X5 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "X5 M", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "X5 M", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X6", mpg: 15, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X6", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X6", mpg: 15, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "X6", mpg: 15, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "X6", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "BMW", model: "X6", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "X6", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "X6", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "X6 (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X6 (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X6 (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X6 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X6 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X6 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "BMW", model: "X6 M", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "X6 M", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X7", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X7", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "X7", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "X7", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "X7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "X7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "X7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "X7 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "X7 (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "X7 (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "BMW", model: "Z4", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "BMW", model: "Z4", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "BMW", model: "Z4", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "BMW", model: "Z4", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "BMW", model: "Z4", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "BMW", model: "Z4", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "BMW", model: "Z4", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "BMW", model: "Z4", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "BMW", model: "Z4", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Buick", model: "Cascada", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Buick", model: "Cascada", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Buick", model: "Cascada", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "Cascada", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Buick", model: "Enclave", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Buick", model: "Enclave", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Buick", model: "Enclave", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Buick", model: "Enclave", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Buick", model: "Enclave", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Buick", model: "Enclave", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Buick", model: "Enclave", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Buick", model: "Enclave", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Buick", model: "Enclave", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Buick", model: "Enclave", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "Enclave", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Buick", model: "Encore", mpg: 30, tco5: null, fuel5: null },
  { year: 2025, make: "Buick", model: "Encore", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "Buick", model: "Encore", mpg: 30, tco5: null, fuel5: null },
  { year: 2023, make: "Buick", model: "Encore", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Buick", model: "Encore", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Buick", model: "Encore", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Buick", model: "Encore", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Buick", model: "Encore", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Buick", model: "Encore", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Buick", model: "Encore", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "Encore", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Buick", model: "Envision", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Buick", model: "Envision", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Buick", model: "Envision", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Buick", model: "Envision", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Buick", model: "Envision", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Buick", model: "Envision", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Buick", model: "Envision", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Buick", model: "Envision", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Buick", model: "Envision", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Buick", model: "Envision", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "Envision", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Buick", model: "Envista", mpg: 30, tco5: null, fuel5: null },
  { year: 2025, make: "Buick", model: "Envista", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "Buick", model: "Envista", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Buick", model: "LaCrosse", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Buick", model: "LaCrosse", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Buick", model: "LaCrosse", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "LaCrosse", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Buick", model: "LaCrosse (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Buick", model: "LaCrosse (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "LaCrosse (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Buick", model: "Regal", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Buick", model: "Regal", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Buick", model: "Regal", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Buick", model: "Regal", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "Regal", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "Regal (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Buick", model: "Verano", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Buick", model: "Verano", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Cadillac", model: "ATS", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "ATS", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Cadillac", model: "ATS", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Cadillac", model: "ATS", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "ATS-V", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Cadillac", model: "ATS-V", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Cadillac", model: "ATS-V", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Cadillac", model: "CT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Cadillac", model: "CT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Cadillac", model: "CT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Cadillac", model: "CT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Cadillac", model: "CT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Cadillac", model: "CT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Cadillac", model: "CT4", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Cadillac", model: "CT5", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Cadillac", model: "CT5", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Cadillac", model: "CT5", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Cadillac", model: "CT5", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Cadillac", model: "CT5", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Cadillac", model: "CT5", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Cadillac", model: "CT5", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Cadillac", model: "CT6", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Cadillac", model: "CT6", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "CT6", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Cadillac", model: "CT6", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Cadillac", model: "CT6", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Cadillac", model: "CTS", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "CTS", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Cadillac", model: "CTS", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Cadillac", model: "CTS", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "CTS-V", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Cadillac", model: "Escalade", mpg: 13, tco5: null, fuel5: null },
  { year: 2025, make: "Cadillac", model: "Escalade", mpg: 13, tco5: null, fuel5: null },
  { year: 2024, make: "Cadillac", model: "Escalade", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Cadillac", model: "Escalade", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Cadillac", model: "Escalade", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Cadillac", model: "Escalade", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Cadillac", model: "Escalade", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Cadillac", model: "Escalade", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "Escalade", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Cadillac", model: "Escalade", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Cadillac", model: "Escalade", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Cadillac", model: "SRX", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Cadillac", model: "XT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Cadillac", model: "XT4", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Cadillac", model: "XT4", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Cadillac", model: "XT4", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Cadillac", model: "XT4", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Cadillac", model: "XT4", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Cadillac", model: "XT4", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Cadillac", model: "XT5", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Cadillac", model: "XT5", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Cadillac", model: "XT5", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Cadillac", model: "XT5", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Cadillac", model: "XT5", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Cadillac", model: "XT5", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Cadillac", model: "XT5", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Cadillac", model: "XT5", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "XT5", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Cadillac", model: "XT5", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Cadillac", model: "XT6", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Cadillac", model: "XT6", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Cadillac", model: "XT6", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Cadillac", model: "XT6", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Cadillac", model: "XT6", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Cadillac", model: "XT6", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Cadillac", model: "XTS", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Cadillac", model: "XTS", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Cadillac", model: "XTS", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Cadillac", model: "XTS", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Blazer", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Camaro", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Camaro", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Camaro", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Camaro", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Camaro", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Camaro", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Camaro", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Camaro", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Camaro", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "City Express Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "City Express Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "City Express Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Colorado", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Colorado", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Colorado", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Colorado", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Colorado", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Colorado", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Colorado", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Colorado", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Colorado", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Colorado", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Colorado", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Corvette", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Corvette", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Corvette", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Corvette", mpg: 16, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Corvette (hybrid)", mpg: 14, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Corvette (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Corvette (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Cruze", mpg: 32, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Cruze", mpg: 37, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Cruze", mpg: 37, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Cruze", mpg: 32, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Equinox", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Equinox", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Equinox", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Equinox", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Equinox", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Equinox", mpg: 32, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Equinox", mpg: 32, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Equinox", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Equinox", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Express Passenger", mpg: 12, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Express Passenger", mpg: 12, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Impala", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Impala", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Impala", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Impala", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Impala", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Malibu", mpg: 31, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Malibu", mpg: 31, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Malibu", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Malibu", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Malibu", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Malibu", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Malibu", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Malibu", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Malibu", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Malibu", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Malibu (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Malibu (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Malibu (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Malibu (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Silverado", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Silverado", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Silverado", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Silverado", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Silverado (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Silverado (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Silverado (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Sonic", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Sonic", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Sonic", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Sonic", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Sonic", mpg: 28, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Spark", mpg: 33, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Spark", mpg: 33, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Spark", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Spark", mpg: 33, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Spark", mpg: 33, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Spark", mpg: 33, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Spark", mpg: 33, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "SS", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "SS", mpg: 16, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Suburban", mpg: 16, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Suburban", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Suburban", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Suburban", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Tahoe", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Tahoe", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Tahoe", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Tahoe", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Tahoe", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Tahoe", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Tahoe", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Tahoe", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Tahoe", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Tahoe", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Tahoe", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Trailblazer", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Trailblazer", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Trailblazer", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Trailblazer", mpg: 28, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Trailblazer", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Trailblazer", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Traverse", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Chevrolet", model: "Traverse", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Traverse", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Chevrolet", model: "Traverse", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Traverse", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Traverse", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Chevrolet", model: "Traverse", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Traverse", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Traverse", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Traverse", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Traverse", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Chevrolet", model: "Trax", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "Chevrolet", model: "Trax", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Chevrolet", model: "Trax", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Chevrolet", model: "Trax", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Chevrolet", model: "Trax", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Chevrolet", model: "Trax", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Chevrolet", model: "Trax", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Chevrolet", model: "Trax", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Chrysler", model: "200", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Chrysler", model: "200", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Chrysler", model: "300", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Chrysler", model: "300", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Chrysler", model: "300", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Chrysler", model: "300", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Chrysler", model: "300", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Chrysler", model: "300", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Chrysler", model: "300", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Chrysler", model: "300", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Chrysler", model: "Pacifica", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Chrysler", model: "Town and Country", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Chrysler", model: "Voyager", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Chrysler", model: "Voyager", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Chrysler", model: "Voyager", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Chrysler", model: "Voyager", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Chrysler", model: "Voyager", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Chrysler", model: "Voyager", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Chrysler", model: "Voyager", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Dodge", model: "Challenger", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Dodge", model: "Charger", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Dodge", model: "Charger", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Dodge", model: "Charger", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Dodge", model: "Charger", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Dodge", model: "Charger", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Dodge", model: "Charger", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Dodge", model: "Charger", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Dodge", model: "Charger", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Dodge", model: "Charger", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Dodge", model: "Dart", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Dodge", model: "Durango", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Dodge", model: "Durango", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Dodge", model: "Grand Caravan", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Dodge", model: "Grand Caravan", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Dodge", model: "Grand Caravan", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Dodge", model: "Grand Caravan", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Dodge", model: "Grand Caravan", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Dodge", model: "Hornet", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Dodge", model: "Hornet", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Dodge", model: "Hornet", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Dodge", model: "Journey", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Dodge", model: "Journey", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Dodge", model: "Journey", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Dodge", model: "Journey", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Dodge", model: "Journey", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Dodge", model: "Viper", mpg: 14, tco5: null, fuel5: null },
  { year: 2016, make: "Dodge", model: "Viper", mpg: 15, tco5: null, fuel5: null },
  { year: 2020, make: "Fiat", model: "124 Spider", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Fiat", model: "124 Spider", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Fiat", model: "124 Spider", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Fiat", model: "124 Spider", mpg: 29, tco5: null, fuel5: null },
  { year: 2023, make: "Fiat", model: "500", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Fiat", model: "500", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Fiat", model: "500", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Fiat", model: "500", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Fiat", model: "500", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Fiat", model: "500", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Fiat", model: "500", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Fiat", model: "500", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Fiat", model: "500 L", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Fiat", model: "500 L", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Fiat", model: "500 L", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Fiat", model: "500 X", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Fiat", model: "500 X", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Fiat", model: "500 X", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Bronco", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Bronco", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Bronco", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Bronco", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Bronco", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Bronco", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Bronco Sport", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Bronco Sport", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Bronco Sport", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Bronco Sport", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Bronco Sport", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Bronco Sport", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "C-MAX (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "C-MAX (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "C-MAX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "EcoSport", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "EcoSport", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "EcoSport", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "EcoSport", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "EcoSport", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Edge", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Edge", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Edge", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Edge", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Edge", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Edge", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Edge", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Edge", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Edge", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Escape", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Escape", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Escape", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Escape", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Escape", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Escape", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Escape", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Escape", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Escape", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Escape", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Escape", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Escape (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Escape (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Escape (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Escape (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Escape (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Escape (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Escape (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Expedition", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Expedition", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Expedition", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Expedition", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Expedition", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Expedition", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Expedition", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Expedition", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Expedition", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Expedition", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Expedition", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Explorer", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Explorer", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Explorer", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Explorer", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Explorer", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Explorer", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Explorer", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Explorer", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Explorer", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Explorer", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Explorer", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Explorer (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Explorer (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Explorer (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Explorer (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "F-150", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "F-150", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "F-150", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "F-150", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "F-150", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "F-150", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "F-150", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "F-150", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "F-150", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "F-150", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "F-150", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "F-150 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "F-150 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "F-150 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "F-150 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "F-150 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "F-150 (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Fiesta", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Fiesta", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Fiesta", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Fiesta", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Flex", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Flex", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Flex", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Flex", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Focus", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Focus", mpg: 31, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Focus", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Fusion", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Fusion", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Fusion", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Fusion", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Fusion", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Fusion (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Fusion (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Fusion (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Fusion (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Fusion (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "GT", mpg: 14, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "GT", mpg: 14, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "GT", mpg: 14, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "GT", mpg: 14, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "GT", mpg: 14, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "GT", mpg: 14, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Maverick", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Maverick", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Maverick", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Maverick", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Maverick", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Maverick (hybrid)", mpg: 36, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Maverick (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Maverick (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Maverick (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Maverick (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Mustang", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Mustang", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Mustang", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Mustang", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Mustang", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Mustang", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Mustang", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Mustang", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Mustang", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Mustang", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Mustang", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Ford", model: "Ranger", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Ford", model: "Ranger", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Ford", model: "Ranger", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Ranger", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Ranger", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Ranger", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Ranger", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Ranger", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Taurus", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Taurus", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Taurus", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Taurus", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Ford", model: "Transit Connect", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Transit Connect", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Transit Connect", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Transit Connect", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Transit Connect", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Transit Connect", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Transit Connect", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Transit Connect", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Ford", model: "Transit T150 Wagon", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Ford", model: "Transit T150 Wagon", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Ford", model: "Transit T150 Wagon", mpg: 16, tco5: null, fuel5: null },
  { year: 2019, make: "Ford", model: "Transit T150 Wagon", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Ford", model: "Transit T150 Wagon", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "Ford", model: "Transit T150 Wagon", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Ford", model: "Transit T150 Wagon", mpg: 16, tco5: null, fuel5: null },
  { year: 2026, make: "Genesis", model: "G70", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Genesis", model: "G70", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Genesis", model: "G70", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Genesis", model: "G70", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Genesis", model: "G70", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Genesis", model: "G70", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Genesis", model: "G70", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Genesis", model: "G70", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Genesis", model: "G80", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Genesis", model: "G80", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Genesis", model: "G80", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Genesis", model: "G80", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Genesis", model: "G80", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Genesis", model: "G80", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Genesis", model: "G80", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Genesis", model: "G80", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Genesis", model: "G80", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Genesis", model: "G80", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Genesis", model: "G90", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Genesis", model: "G90", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Genesis", model: "G90", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Genesis", model: "G90", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Genesis", model: "G90", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Genesis", model: "G90", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Genesis", model: "G90", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Genesis", model: "G90", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Genesis", model: "G90", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Genesis", model: "G90", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Genesis", model: "G90 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Genesis", model: "G90 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Genesis", model: "G90 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Genesis", model: "G90 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Genesis", model: "GV70", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Genesis", model: "GV70", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Genesis", model: "GV70", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Genesis", model: "GV70", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Genesis", model: "GV70", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Genesis", model: "GV80", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Genesis", model: "GV80", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Genesis", model: "GV80", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Genesis", model: "GV80", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Genesis", model: "GV80", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Genesis", model: "GV80", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Genesis", model: "GV80 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Genesis", model: "GV80 (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "GMC", model: "Acadia", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "GMC", model: "Acadia", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "GMC", model: "Acadia", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "GMC", model: "Acadia", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "GMC", model: "Acadia", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "GMC", model: "Acadia", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "GMC", model: "Acadia", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "GMC", model: "Acadia", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "GMC", model: "Acadia", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "GMC", model: "Acadia", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "GMC", model: "Acadia", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "GMC", model: "Canyon", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "GMC", model: "Canyon", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "GMC", model: "Canyon", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "GMC", model: "Canyon", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "GMC", model: "Canyon", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "GMC", model: "Canyon", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "GMC", model: "Canyon", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "GMC", model: "Canyon", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "GMC", model: "Canyon", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "GMC", model: "Canyon", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "GMC", model: "Canyon", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "GMC", model: "Savana Passenger", mpg: 12, tco5: null, fuel5: null },
  { year: 2016, make: "GMC", model: "Savana Passenger", mpg: 12, tco5: null, fuel5: null },
  { year: 2026, make: "GMC", model: "Sierra", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "GMC", model: "Sierra", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "GMC", model: "Sierra", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "GMC", model: "Sierra", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "GMC", model: "Sierra", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "GMC", model: "Sierra", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "GMC", model: "Sierra", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "GMC", model: "Sierra", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "GMC", model: "Sierra", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "GMC", model: "Sierra", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "GMC", model: "Sierra", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "GMC", model: "Sierra (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "GMC", model: "Sierra (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "GMC", model: "Sierra (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "GMC", model: "Terrain", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "GMC", model: "Terrain", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "GMC", model: "Terrain", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "GMC", model: "Terrain", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "GMC", model: "Terrain", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "GMC", model: "Terrain", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "GMC", model: "Terrain", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "GMC", model: "Terrain", mpg: 32, tco5: null, fuel5: null },
  { year: 2018, make: "GMC", model: "Terrain", mpg: 32, tco5: null, fuel5: null },
  { year: 2017, make: "GMC", model: "Terrain", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "GMC", model: "Terrain", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "GMC", model: "Yukon", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "GMC", model: "Yukon", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "GMC", model: "Yukon", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "GMC", model: "Yukon", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "GMC", model: "Yukon", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "GMC", model: "Yukon", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "GMC", model: "Yukon", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "GMC", model: "Yukon", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "GMC", model: "Yukon", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "GMC", model: "Yukon", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "GMC", model: "Yukon", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Accord", mpg: 32, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "Accord", mpg: 32, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "Accord", mpg: 32, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Accord", mpg: 33, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "Accord", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Accord", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "Accord", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "Accord", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "Accord", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Accord (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2025, make: "Honda", model: "Accord (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "Accord (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "Accord (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Accord (hybrid)", mpg: 43, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "Accord (hybrid)", mpg: 43, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "Accord (hybrid)", mpg: 48, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Accord (hybrid)", mpg: 48, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "Accord (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "Accord (hybrid)", mpg: 48, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Civic", mpg: 34, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "Civic", mpg: 33, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Civic", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Civic", mpg: 32, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "Civic", mpg: 32, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "Civic", mpg: 32, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "Civic", mpg: 34, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Civic (hybrid)", mpg: 48, tco5: null, fuel5: null },
  { year: 2025, make: "Honda", model: "Civic (hybrid)", mpg: 48, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "CR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "CR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "CR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "CR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "CR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "CR-V", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "CR-V", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "CR-V", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "CR-V", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "CR-V (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2025, make: "Honda", model: "CR-V (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "CR-V (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "CR-V (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "CR-V (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "CR-V (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "CR-V (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "CR-Z (hybrid)", mpg: 33, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "Fit", mpg: 31, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Fit", mpg: 31, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "Fit", mpg: 31, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "Fit", mpg: 32, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "Fit", mpg: 32, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "HR-V", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "HR-V", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "HR-V", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "HR-V", mpg: 30, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "HR-V", mpg: 30, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "HR-V", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "HR-V", mpg: 30, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "HR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "HR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "HR-V", mpg: 29, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Insight (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "Insight (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "Insight (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Insight (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "Odyssey", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Passport", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Honda", model: "Passport", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "Passport", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "Passport", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Passport", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "Passport", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "Passport", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Passport", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Pilot", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Honda", model: "Pilot", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "Pilot", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "Pilot", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Pilot", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "Pilot", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "Pilot", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Pilot", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "Pilot", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "Pilot", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Honda", model: "Pilot", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Prelude (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2026, make: "Honda", model: "Ridgeline", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Honda", model: "Ridgeline", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Honda", model: "Ridgeline", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Honda", model: "Ridgeline", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Honda", model: "Ridgeline", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Honda", model: "Ridgeline", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Honda", model: "Ridgeline", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Honda", model: "Ridgeline", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Honda", model: "Ridgeline", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Honda", model: "Ridgeline", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Accent", mpg: 36, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Accent", mpg: 33, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Accent", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Accent", mpg: 31, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Accent", mpg: 31, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Accent", mpg: 30, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Accent", mpg: 30, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Azera", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Azera", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Elantra", mpg: 31, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Elantra", mpg: 31, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Elantra", mpg: 31, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Elantra", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Elantra", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Elantra", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Elantra", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Elantra", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Elantra", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Elantra", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Elantra (hybrid)", mpg: 50, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Elantra (hybrid)", mpg: 50, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Elantra (hybrid)", mpg: 50, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Elantra (hybrid)", mpg: 50, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Elantra (hybrid)", mpg: 50, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Elantra (hybrid)", mpg: 50, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Equus", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Genesis", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Ioniq (hybrid)", mpg: 55, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Ioniq (hybrid)", mpg: 55, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Ioniq (hybrid)", mpg: 55, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Ioniq (hybrid)", mpg: 55, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Ioniq (hybrid)", mpg: 55, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Ioniq (hybrid)", mpg: 55, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Kona", mpg: 28, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Kona", mpg: 28, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Kona", mpg: 32, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Kona", mpg: 32, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Kona", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Kona", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Kona", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Kona", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Palisade", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Palisade", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Palisade", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Palisade", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Palisade", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Palisade", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Palisade", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Palisade (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Santa Cruz", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Santa Cruz", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Santa Cruz", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Santa Cruz", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Santa Cruz", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Santa Fe", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Santa Fe", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Santa Fe", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Santa Fe", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Santa Fe", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Santa Fe", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Santa Fe", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Santa Fe", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Santa Fe", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Santa Fe", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Santa Fe", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Santa Fe (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Santa Fe (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Santa Fe (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Santa Fe (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Santa Fe (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Santa Fe (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Sonata", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Sonata", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Sonata", mpg: 31, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Sonata", mpg: 31, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Sonata", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Sonata", mpg: 31, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Sonata", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Sonata", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Sonata", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Sonata", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Sonata (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Sonata (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Sonata (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Sonata (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Sonata (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Sonata (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Sonata (hybrid)", mpg: 47, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Sonata (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Sonata (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Sonata (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Sonata (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Tucson", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Tucson", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Tucson", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Tucson", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Tucson", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Tucson", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Tucson", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Hyundai", model: "Tucson", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Tucson", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Tucson", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Tucson (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Tucson (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Tucson (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Tucson (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Tucson (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Veloster", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Veloster", mpg: 30, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Veloster", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Hyundai", model: "Veloster", mpg: 30, tco5: null, fuel5: null },
  { year: 2017, make: "Hyundai", model: "Veloster", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Hyundai", model: "Veloster", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Hyundai", model: "Venue", mpg: 31, tco5: null, fuel5: null },
  { year: 2025, make: "Hyundai", model: "Venue", mpg: 31, tco5: null, fuel5: null },
  { year: 2024, make: "Hyundai", model: "Venue", mpg: 31, tco5: null, fuel5: null },
  { year: 2023, make: "Hyundai", model: "Venue", mpg: 31, tco5: null, fuel5: null },
  { year: 2022, make: "Hyundai", model: "Venue", mpg: 31, tco5: null, fuel5: null },
  { year: 2021, make: "Hyundai", model: "Venue", mpg: 31, tco5: null, fuel5: null },
  { year: 2020, make: "Hyundai", model: "Venue", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "Infiniti", model: "Q50", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Infiniti", model: "Q50", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Infiniti", model: "Q50", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Infiniti", model: "Q50", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Infiniti", model: "Q50", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Infiniti", model: "Q50", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "Q50", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "Q50", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "Q50", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "Q50 (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "Q50 (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "Q50 (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2022, make: "Infiniti", model: "Q60", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Infiniti", model: "Q60", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Infiniti", model: "Q60", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Infiniti", model: "Q60", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "Q60", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "Q60", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Infiniti", model: "Q70", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "Q70", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "Q70", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "Q70", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "Q70 (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "Q70 (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "Q70 (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2019, make: "Infiniti", model: "QX30", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "QX30", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "QX30", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Infiniti", model: "QX50", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Infiniti", model: "QX50", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Infiniti", model: "QX50", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Infiniti", model: "QX50", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Infiniti", model: "QX50", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Infiniti", model: "QX50", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Infiniti", model: "QX50", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "QX50", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "QX50", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Infiniti", model: "QX55", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Infiniti", model: "QX55", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Infiniti", model: "QX55", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Infiniti", model: "QX55", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Infiniti", model: "QX60", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Infiniti", model: "QX60", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "QX60", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "QX60 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "QX60 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "QX70", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "QX70", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Infiniti", model: "QX80", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Infiniti", model: "QX80", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2023, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2022, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2020, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2019, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2017, make: "Infiniti", model: "QX80", mpg: 15, tco5: null, fuel5: null },
  { year: 2016, make: "Infiniti", model: "QX80", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Jaguar", model: "E-Pace", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Jaguar", model: "E-Pace", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Jaguar", model: "E-Pace", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Jaguar", model: "E-Pace", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Jaguar", model: "E-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Jaguar", model: "E-Pace", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Jaguar", model: "E-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Jaguar", model: "E-Pace (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Jaguar", model: "E-Pace (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Jaguar", model: "F-Pace", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Jaguar", model: "F-Pace", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Jaguar", model: "F-Pace (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Jaguar", model: "F-Pace (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Jaguar", model: "F-Pace (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Jaguar", model: "F-Pace (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Jaguar", model: "F-Pace (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Jaguar", model: "F-Pace (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Jaguar", model: "F-Type", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Jaguar", model: "XE", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Jaguar", model: "XE", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Jaguar", model: "XE", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Jaguar", model: "XE", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Jaguar", model: "XE", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Jaguar", model: "XF", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Jaguar", model: "XF", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Jaguar", model: "XF", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Jaguar", model: "XF", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Jaguar", model: "XF", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Jaguar", model: "XF", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Jaguar", model: "XF", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Jaguar", model: "XF", mpg: 35, tco5: null, fuel5: null },
  { year: 2016, make: "Jaguar", model: "XF", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Jaguar", model: "XJ", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Jaguar", model: "XJ", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Jaguar", model: "XJ", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Jaguar", model: "XJ", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Jaguar", model: "XJL", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Jaguar", model: "XJL", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Cherokee", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Cherokee", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Jeep", model: "Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Jeep", model: "Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Jeep", model: "Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Jeep", model: "Cherokee", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Jeep", model: "Cherokee", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Jeep", model: "Cherokee", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Jeep", model: "Cherokee (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2026, make: "Jeep", model: "Compass", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Jeep", model: "Compass", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Jeep", model: "Compass", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Compass", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Compass", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Jeep", model: "Compass", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Jeep", model: "Compass", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Jeep", model: "Compass", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Jeep", model: "Compass", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Jeep", model: "Compass", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Jeep", model: "Compass", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Jeep", model: "Gladiator", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Jeep", model: "Gladiator", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Jeep", model: "Gladiator", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Gladiator", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Gladiator", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Jeep", model: "Gladiator", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Jeep", model: "Gladiator Pickup", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Jeep", model: "Grand Cherokee", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Grand Cherokee", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Jeep", model: "Grand Cherokee", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Jeep", model: "Grand Wagoneer", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Jeep", model: "Grand Wagoneer", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Jeep", model: "Grand Wagoneer", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Grand Wagoneer", mpg: 15, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Grand Wagoneer", mpg: 15, tco5: null, fuel5: null },
  { year: 2017, make: "Jeep", model: "Patriot", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Jeep", model: "Patriot", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Renegade", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Renegade", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Jeep", model: "Renegade", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Jeep", model: "Renegade", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Jeep", model: "Renegade", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Jeep", model: "Renegade", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Jeep", model: "Renegade", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Jeep", model: "Renegade", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Jeep", model: "Wagoneer", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Jeep", model: "Wagoneer", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Wagoneer", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Wagoneer (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Wagoneer (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Jeep", model: "Wrangler", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Jeep", model: "Wrangler", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Jeep", model: "Wrangler", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Wrangler", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Wrangler", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Jeep", model: "Wrangler", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Jeep", model: "Wrangler", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Jeep", model: "Wrangler", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Jeep", model: "Wrangler", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Jeep", model: "Wrangler", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Jeep", model: "Wrangler", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Jeep", model: "Wrangler (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Jeep", model: "Wrangler (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Jeep", model: "Wrangler (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Jeep", model: "Wrangler (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Jeep", model: "Wrangler (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Jeep", model: "Wrangler (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Cadenza", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Cadenza", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Cadenza", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Cadenza", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Cadenza", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Carnival", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Carnival", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Carnival", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Carnival", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Carnival", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Carnival (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Carnival (hybrid)", mpg: 33, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Forte", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Forte", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Forte", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Forte", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Forte", mpg: 31, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Forte", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Forte", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Forte", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "K4", mpg: 28, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "K4", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "K5", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "K5", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "K5", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "K5", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "K5", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "K900", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "K900", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "K900", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "K900", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "K900", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Niro (hybrid)", mpg: 49, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Optima", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Optima", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Optima", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Optima", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Optima", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Optima (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Optima (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Optima (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Optima (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Optima (hybrid)", mpg: 36, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Rio", mpg: 36, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Rio", mpg: 36, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Rio", mpg: 36, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Rio", mpg: 36, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Rio", mpg: 32, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Rio", mpg: 32, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Rio", mpg: 30, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Rio", mpg: 30, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Sedona", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Sedona", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Sedona", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Sedona", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Sedona", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Sedona", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Seltos", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Seltos", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Seltos", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Seltos", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Seltos", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Sorento", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Sorento", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Sorento", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Sorento", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Sorento", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Sorento", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Sorento", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Sorento", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Sorento", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Sorento", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Sorento", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Sorento (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Sorento (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Sorento (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Sorento (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Sorento (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Sorento (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Soul", mpg: 30, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Soul", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Soul", mpg: 29, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Soul", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Soul", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Soul", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Soul", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Soul", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Soul", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Sportage", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Sportage", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Sportage", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Sportage", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Sportage", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Sportage", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Sportage", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Sportage", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Sportage", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Kia", model: "Sportage", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Kia", model: "Sportage", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Kia", model: "Sportage (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Sportage (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Sportage (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Sportage (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Stinger", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Stinger", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Stinger", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Stinger", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Kia", model: "Stinger", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Kia", model: "Stinger", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Kia", model: "Telluride", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Kia", model: "Telluride", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Kia", model: "Telluride", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Kia", model: "Telluride", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Kia", model: "Telluride", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Kia", model: "Telluride", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Land Rover", model: "Defender", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Land Rover", model: "Defender", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Land Rover", model: "Defender", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Land Rover", model: "Defender", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Land Rover", model: "Defender", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Defender", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Defender", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Land Rover", model: "Defender (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Land Rover", model: "Defender (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Land Rover", model: "Defender (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Land Rover", model: "Defender (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Land Rover", model: "Defender (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Defender (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Defender (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Land Rover", model: "Discovery", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Land Rover", model: "Discovery", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Land Rover", model: "Discovery", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Land Rover", model: "Discovery", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Land Rover", model: "Discovery", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Discovery", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Discovery", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Land Rover", model: "Discovery", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Land Rover", model: "Discovery", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Land Rover", model: "Discovery", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Land Rover", model: "Discovery", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Land Rover", model: "Discovery (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Land Rover", model: "Discovery (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Land Rover", model: "Discovery (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Land Rover", model: "Discovery (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Land Rover", model: "Discovery (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Discovery (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Discovery (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Discovery Sport", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Evoque", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Evoque", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Evoque (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Land Rover", model: "LR4", mpg: 16, tco5: null, fuel5: null },
  { year: 2026, make: "Land Rover", model: "Range Rover", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Land Rover", model: "Range Rover", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Land Rover", model: "Range Rover", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Land Rover", model: "Range Rover", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Land Rover", model: "Range Rover", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Range Rover", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Range Rover", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Land Rover", model: "Range Rover", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Land Rover", model: "Range Rover", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Land Rover", model: "Range Rover", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Land Rover", model: "Range Rover", mpg: 16, tco5: null, fuel5: null },
  { year: 2026, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Land Rover", model: "Range Rover (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "CT (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "CT (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "ES", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "ES", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "ES", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "ES", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "ES", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "ES", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "ES", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "ES", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "ES", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "ES", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "ES (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "ES (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "ES (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "ES (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "GS", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "GS", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "GS", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "GS", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "GS", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "GS (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "GS (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "GS (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "GX", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "GX", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "GX", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "GX", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "GX", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "GX", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "GX", mpg: 16, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "GX", mpg: 16, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "GX", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "GX", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "GX", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "IS", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "IS", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "IS", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "IS", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "IS", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "IS", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "IS", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "IS", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "IS", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "IS", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "IS", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "LC", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "LC", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "LC", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "LC", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "LC", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "LC", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "LC", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "LC", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "LC", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "LC (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "LC (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "LC (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "LC (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "LC (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "LC (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "LC (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "LC (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "LS", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "LS", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "LS", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "LS (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "LS (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "LS (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "LS (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "LS (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "LS (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "LS (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "LS (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "LS (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "LX", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "LX", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "LX", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "LX", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "LX", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "LX", mpg: 14, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "LX", mpg: 14, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "LX", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "LX", mpg: 15, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "LX", mpg: 15, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "LX", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "LX (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "LX (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "NX", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "NX", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "NX", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "NX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "NX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "NX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "NX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "NX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "NX (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "NX (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "NX (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "NX (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "NX (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "NX (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "RC", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "RC", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "RC", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "RC", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "RC", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "RC", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "RC", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "RC", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "RC", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "RC", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "RC F", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "RC F", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "RX", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "RX", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "RX", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "RX", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "RX", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "RX", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "RX", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "RX", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "RX", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "RX", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "RX", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "RX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "RX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "RX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "RX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "RX (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "RX (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "RX (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "RX (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Lexus", model: "RX (hybrid)", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Lexus", model: "RX (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2016, make: "Lexus", model: "RX (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "TX", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "TX", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "TX", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "TX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "TX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "TX (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "UX", mpg: 32, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "UX", mpg: 32, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "UX", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "UX", mpg: 33, tco5: null, fuel5: null },
  { year: 2026, make: "Lexus", model: "UX (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2025, make: "Lexus", model: "UX (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2024, make: "Lexus", model: "UX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2023, make: "Lexus", model: "UX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2022, make: "Lexus", model: "UX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2021, make: "Lexus", model: "UX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2020, make: "Lexus", model: "UX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2019, make: "Lexus", model: "UX (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2026, make: "Lincoln", model: "Aviator", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Lincoln", model: "Aviator", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Lincoln", model: "Aviator", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Lincoln", model: "Aviator", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Lincoln", model: "Aviator", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Lincoln", model: "Aviator", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Lincoln", model: "Aviator", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Lincoln", model: "Continental", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Lincoln", model: "Continental", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Lincoln", model: "Continental", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Lincoln", model: "Continental", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Lincoln", model: "Corsair", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Lincoln", model: "Corsair", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Lincoln", model: "Corsair", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Lincoln", model: "Corsair", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Lincoln", model: "Corsair", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Lincoln", model: "Corsair", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Lincoln", model: "Corsair", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Lincoln", model: "MKC", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Lincoln", model: "MKC", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Lincoln", model: "MKC", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Lincoln", model: "MKC", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Lincoln", model: "MKS", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Lincoln", model: "MKT", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Lincoln", model: "MKT", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Lincoln", model: "MKT", mpg: 15, tco5: null, fuel5: null },
  { year: 2016, make: "Lincoln", model: "MKT", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Lincoln", model: "MKX", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Lincoln", model: "MKX", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Lincoln", model: "MKX", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Lincoln", model: "MKZ", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Lincoln", model: "MKZ", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Lincoln", model: "MKZ", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Lincoln", model: "MKZ", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Lincoln", model: "MKZ", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Lincoln", model: "MKZ (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2019, make: "Lincoln", model: "MKZ (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2018, make: "Lincoln", model: "MKZ (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2017, make: "Lincoln", model: "MKZ (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2016, make: "Lincoln", model: "MKZ (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2026, make: "Lincoln", model: "Nautilus", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Lincoln", model: "Nautilus", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Lincoln", model: "Nautilus", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Lincoln", model: "Nautilus", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Lincoln", model: "Nautilus", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Lincoln", model: "Nautilus", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Lincoln", model: "Nautilus", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Lincoln", model: "Nautilus", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Lincoln", model: "Nautilus (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2025, make: "Lincoln", model: "Nautilus (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "Lincoln", model: "Nautilus (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2026, make: "Lincoln", model: "Navigator", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Lincoln", model: "Navigator", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Lincoln", model: "Navigator", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Lincoln", model: "Navigator", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Lincoln", model: "Navigator", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Lincoln", model: "Navigator", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Lincoln", model: "Navigator", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Lincoln", model: "Navigator", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Lincoln", model: "Navigator", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Lincoln", model: "Navigator", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Lincoln", model: "Navigator", mpg: 17, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "Ghibli", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Maserati", model: "Ghibli", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Maserati", model: "Ghibli", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Maserati", model: "Ghibli", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Maserati", model: "Ghibli", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Maserati", model: "Ghibli", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Maserati", model: "Ghibli", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Maserati", model: "Ghibli", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Maserati", model: "Ghibli", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Maserati", model: "Grancabrio", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Maserati", model: "Grancabrio", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "Grancabrio", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Maserati", model: "Granturismo", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Maserati", model: "Granturismo", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "GranTurismo", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Maserati", model: "GranTurismo", mpg: 16, tco5: null, fuel5: null },
  { year: 2018, make: "Maserati", model: "GranTurismo", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "Maserati", model: "GranTurismo", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Maserati", model: "GranTurismo", mpg: 16, tco5: null, fuel5: null },
  { year: 2026, make: "Maserati", model: "Grecale", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Maserati", model: "Grecale", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "Grecale", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Maserati", model: "Grecale", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Maserati", model: "Grecale (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Maserati", model: "Grecale (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "Grecale (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Maserati", model: "Grecale (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Maserati", model: "GT2 Stradale", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Maserati", model: "GT2 Stradale", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "Levante", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Maserati", model: "Levante", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Maserati", model: "Levante", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Maserati", model: "Levante", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Maserati", model: "Levante", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Maserati", model: "Levante", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Maserati", model: "Levante", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "Maserati", model: "Levante", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Maserati", model: "MC20", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "MC20", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Maserati", model: "MC20", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Maserati", model: "MC20", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Maserati", model: "MCPURA", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Maserati", model: "Quattroporte", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Maserati", model: "Quattroporte", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Maserati", model: "Quattroporte", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Maserati", model: "Quattroporte", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Maserati", model: "Quattroporte", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Maserati", model: "Quattroporte", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Maserati", model: "Quattroporte", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Maserati", model: "Quattroporte", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Maserati", model: "Quattroporte", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "CX-3", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "CX-3", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Mazda", model: "CX-3", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Mazda", model: "CX-3", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Mazda", model: "CX-3", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Mazda", model: "CX-3", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "CX-30", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mazda", model: "CX-30", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Mazda", model: "CX-30", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Mazda", model: "CX-30", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Mazda", model: "CX-30", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "CX-30", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "CX-30", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "CX-5", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Mazda", model: "CX-5", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Mazda", model: "CX-5", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Mazda", model: "CX-5", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "CX-5", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "CX-5", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Mazda", model: "CX-5", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Mazda", model: "CX-5", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Mazda", model: "CX-5", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Mazda", model: "CX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "CX-50", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mazda", model: "CX-50", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Mazda", model: "CX-50", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Mazda", model: "CX-50", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "CX-50 (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2025, make: "Mazda", model: "CX-50 (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "CX-70 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mazda", model: "CX-70 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Mazda", model: "CX-9", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "CX-90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mazda", model: "CX-90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Mazda", model: "CX-90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "Mazda2", mpg: 34, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "Mazda2", mpg: 34, tco5: null, fuel5: null },
  { year: 2019, make: "Mazda", model: "Mazda2", mpg: 34, tco5: null, fuel5: null },
  { year: 2018, make: "Mazda", model: "Mazda2", mpg: 34, tco5: null, fuel5: null },
  { year: 2017, make: "Mazda", model: "Mazda2", mpg: 34, tco5: null, fuel5: null },
  { year: 2016, make: "Mazda", model: "Mazda2", mpg: 34, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "Mazda3", mpg: 28, tco5: null, fuel5: null },
  { year: 2024, make: "Mazda", model: "Mazda3", mpg: 30, tco5: null, fuel5: null },
  { year: 2023, make: "Mazda", model: "Mazda3", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Mazda", model: "Mazda3", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "Mazda3", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "Mazda3", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Mazda", model: "Mazda3", mpg: 30, tco5: null, fuel5: null },
  { year: 2018, make: "Mazda", model: "Mazda3", mpg: 31, tco5: null, fuel5: null },
  { year: 2017, make: "Mazda", model: "Mazda3", mpg: 31, tco5: null, fuel5: null },
  { year: 2016, make: "Mazda", model: "Mazda3", mpg: 32, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "Mazda6", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "Mazda6", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Mazda", model: "Mazda6", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Mazda", model: "Mazda6", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Mazda", model: "Mazda6", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Mazda", model: "Mazda6", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2025, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2023, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2022, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2021, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Mazda", model: "MX-5", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Mazda", model: "MX-5", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "A-Class", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "A-Class", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "A-Class", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "A-Class", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "AMG GT", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "AMG GT", mpg: 14, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "AMG GT", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "AMG GT", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "AMG GT", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "AMG GT", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "AMG GT", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "AMG GT", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "AMG GT", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "AMG GT", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "AMG GT (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "C-Class", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "C-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "C-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "C-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "C-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "C-Class", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "C-Class", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "C-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "C-Class (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "C-Class (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "C-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "C-Class (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "C-Class (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "CLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "CLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "CLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "CLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "CLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "CLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "CLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "CLA-Class", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "CLA-Class", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "CLA-Class", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "CLA-Class", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "CLA-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "CLA-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "CLA-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "CLE-Class (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "CLE-Class (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "CLE-Class (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "CLS-Class", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "CLS-Class", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "CLS-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "CLS-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "CLS-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "CLS-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "CLS-Class (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "CLS-Class (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "E-Class", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "E-Class", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "E-Class", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "E-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "E-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "E-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "E-Class", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "E-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "E-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "G-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "G-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "G-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "G-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "G-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "G-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "G-Class", mpg: 13, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "G-Class", mpg: 13, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "G-Class", mpg: 13, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "G-Class (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "G-Class (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "GL-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "GLA-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "GLA-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "GLA-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "GLA-Class", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "GLA-Class", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "GLA-Class", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "GLA-Class", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "GLA-Class", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "GLA-Class (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "GLA-Class (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "GLA-Class (hybrid)", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "GLB-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "GLB-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "GLB-Class", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "GLB-Class", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "GLB-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "GLB-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "GLB-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "GLC-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "GLC-Class", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "GLC-Class", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "GLC-Class", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "GLC-Class", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "GLC-Class", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "GLC-Class", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "GLC-Class", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "GLC-Class (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "GLC-Class (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "GLC-Class (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "GLC-Class (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "GLE-Class", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "GLE-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "GLE-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "GLE-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "GLE-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "GLE-Class", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "GLE-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "GLE-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "GLE-Class (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "GLE-Class (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "GLE-Class (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "GLE-Class (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "GLE-Class (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "GLE-Class (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "GLE-Class (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "GLS-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "GLS-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "GLS-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "GLS-Class (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "GLS-Class (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "GLS-Class (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "GLS-Class (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "GLS-Class (hybrid)", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "GLS-Class (hybrid)", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "GLS-Class (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "Maybach", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "Maybach", mpg: 15, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "Metris Cargo", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "Metris Passenger", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "S-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "S-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "S-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "S-Class", mpg: 14, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "S-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "S-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "S-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "S-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "S-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "S-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "S-Class", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "S-Class (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "S-Class (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "S-Class (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "S-Class (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "S-Class (hybrid)", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Mercedes-Benz", model: "S-Class (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "SL-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "SL-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "SL-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "SL-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2022, make: "Mercedes-Benz", model: "SL-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "SL-Class", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "SL-Class", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "SL-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "SL-Class", mpg: 16, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "SL-Class", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Mercedes-Benz", model: "SL-Class (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Mercedes-Benz", model: "SL-Class (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Mercedes-Benz", model: "SL-Class (hybrid)", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Mercedes-Benz", model: "SL-Class (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Mercedes-Benz", model: "SLC-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Mercedes-Benz", model: "SLC-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Mercedes-Benz", model: "SLC-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Mercedes-Benz", model: "SLC-Class", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Mercedes-Benz", model: "SLK-Class", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "MINI", model: "Clubman", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "MINI", model: "Clubman", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "MINI", model: "Clubman", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "MINI", model: "Clubman", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "MINI", model: "Clubman", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "MINI", model: "Clubman", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "MINI", model: "Clubman", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "MINI", model: "Clubman", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "MINI", model: "Clubman", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "MINI", model: "Cooper", mpg: 32, tco5: null, fuel5: null },
  { year: 2025, make: "MINI", model: "Cooper", mpg: 32, tco5: null, fuel5: null },
  { year: 2024, make: "MINI", model: "Cooper", mpg: 31, tco5: null, fuel5: null },
  { year: 2023, make: "MINI", model: "Cooper", mpg: 31, tco5: null, fuel5: null },
  { year: 2022, make: "MINI", model: "Cooper", mpg: 31, tco5: null, fuel5: null },
  { year: 2021, make: "MINI", model: "Cooper", mpg: 30, tco5: null, fuel5: null },
  { year: 2020, make: "MINI", model: "Cooper", mpg: 31, tco5: null, fuel5: null },
  { year: 2019, make: "MINI", model: "Cooper", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "MINI", model: "Cooper", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "MINI", model: "Cooper", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "MINI", model: "Cooper", mpg: 30, tco5: null, fuel5: null },
  { year: 2026, make: "MINI", model: "Countryman", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "MINI", model: "Countryman", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "MINI", model: "Countryman", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "MINI", model: "Countryman", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "MINI", model: "Countryman", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "MINI", model: "Countryman", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "MINI", model: "Countryman", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "MINI", model: "Countryman", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "MINI", model: "Countryman", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "MINI", model: "Countryman", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "MINI", model: "Countryman", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "MINI", model: "John Cooper Works", mpg: 30, tco5: null, fuel5: null },
  { year: 2025, make: "MINI", model: "John Cooper Works", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "MINI", model: "John Cooper Works", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "MINI", model: "John Cooper Works", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "MINI", model: "John Cooper Works", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "MINI", model: "John Cooper Works", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "MINI", model: "John Cooper Works", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "MINI", model: "John Cooper Works", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "MINI", model: "John Cooper Works", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "MINI", model: "John Cooper Works", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "MINI", model: "John Cooper Works", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "MINI", model: "Paceman", mpg: 27, tco5: null, fuel5: null },
  { year: 2026, make: "Mitsubishi", model: "Eclipse Cross", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mitsubishi", model: "Eclipse Cross", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Mitsubishi", model: "Eclipse Cross", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Mitsubishi", model: "Eclipse Cross", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Mitsubishi", model: "Eclipse Cross", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Mitsubishi", model: "Eclipse Cross", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Mitsubishi", model: "Eclipse Cross", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Mitsubishi", model: "Eclipse Cross", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Mitsubishi", model: "Lancer", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Mitsubishi", model: "Lancer", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Mitsubishi", model: "Mirage", mpg: 39, tco5: null, fuel5: null },
  { year: 2023, make: "Mitsubishi", model: "Mirage", mpg: 36, tco5: null, fuel5: null },
  { year: 2022, make: "Mitsubishi", model: "Mirage", mpg: 36, tco5: null, fuel5: null },
  { year: 2021, make: "Mitsubishi", model: "Mirage", mpg: 36, tco5: null, fuel5: null },
  { year: 2020, make: "Mitsubishi", model: "Mirage", mpg: 36, tco5: null, fuel5: null },
  { year: 2019, make: "Mitsubishi", model: "Mirage", mpg: 36, tco5: null, fuel5: null },
  { year: 2018, make: "Mitsubishi", model: "Mirage", mpg: 36, tco5: null, fuel5: null },
  { year: 2017, make: "Mitsubishi", model: "Mirage", mpg: 36, tco5: null, fuel5: null },
  { year: 2026, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Mitsubishi", model: "Outlander", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Mitsubishi", model: "Outlander", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Mitsubishi", model: "Outlander", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Mitsubishi", model: "Outlander (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "370Z", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "370Z", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "370Z", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "370Z", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "370Z", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "370Z", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Altima", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Altima", mpg: 31, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Altima", mpg: 31, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Altima", mpg: 32, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Altima", mpg: 32, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Altima", mpg: 32, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Altima", mpg: 32, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Altima", mpg: 31, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Altima", mpg: 31, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Altima", mpg: 31, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Armada", mpg: 16, tco5: null, fuel5: null },
  { year: 2025, make: "Nissan", model: "Armada", mpg: 16, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Armada", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Frontier", mpg: 18, tco5: null, fuel5: null },
  { year: 2025, make: "Nissan", model: "Frontier", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Frontier", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Frontier", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "GT-R", mpg: 18, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "GT-R", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "GT-R", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "GT-R", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "GT-R", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "GT-R", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "GT-R", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "GT-R", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Juke", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Juke", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Kicks", mpg: 31, tco5: null, fuel5: null },
  { year: 2025, make: "Nissan", model: "Kicks", mpg: 31, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Kicks", mpg: 33, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Kicks", mpg: 33, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Kicks", mpg: 33, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Kicks", mpg: 33, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Kicks", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Kicks", mpg: 33, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Kicks", mpg: 33, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Maxima", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Maxima", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Maxima", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Maxima", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Maxima", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Maxima", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Maxima", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Maxima", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Murano", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Nissan", model: "Murano", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Murano", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Murano", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Murano", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Murano", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Murano", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Murano", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Murano", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Murano", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Murano", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Murano (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "NV200 Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "NV200 Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "NV200 Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "NV200 Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "NV200 Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "NV200 Cargo Van", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "NV200 NYC Taxi", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "NV200 NYC Taxi", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "NV200 NYC Taxi", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "NV200 NYC Taxi", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Pathfinder", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Nissan", model: "Pathfinder", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Pathfinder", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Pathfinder", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Pathfinder", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Pathfinder", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Pathfinder", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Pathfinder", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Pathfinder", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Pathfinder", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Quest", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Quest", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Rogue", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Rogue", mpg: 31, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Rogue", mpg: 31, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Rogue", mpg: 31, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Rogue", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Rogue", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Rogue", mpg: 27, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Rogue", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Rogue", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Rogue", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Rogue (hybrid)", mpg: 33, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Rogue (hybrid)", mpg: 33, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Rogue (hybrid)", mpg: 33, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Rogue Sport", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Rogue Sport", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Rogue Sport", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Rogue Sport", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Sentra", mpg: 33, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Sentra", mpg: 34, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Sentra", mpg: 33, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Sentra", mpg: 33, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Sentra", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Sentra", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Sentra", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Sentra", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Sentra", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Titan", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Titan", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Titan", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Titan", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Titan", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Titan", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Titan", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Titan", mpg: 18, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Versa", mpg: 30, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Versa", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Nissan", model: "Versa", mpg: 30, tco5: null, fuel5: null },
  { year: 2021, make: "Nissan", model: "Versa", mpg: 30, tco5: null, fuel5: null },
  { year: 2020, make: "Nissan", model: "Versa", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Nissan", model: "Versa", mpg: 30, tco5: null, fuel5: null },
  { year: 2018, make: "Nissan", model: "Versa", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Nissan", model: "Versa", mpg: 29, tco5: null, fuel5: null },
  { year: 2016, make: "Nissan", model: "Versa", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Nissan", model: "Z", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Nissan", model: "Z", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Nissan", model: "Z", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Nissan", model: "Z", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Porsche", model: "718", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Porsche", model: "718", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Porsche", model: "718", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Porsche", model: "718", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Porsche", model: "718", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Porsche", model: "718", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Porsche", model: "911", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Porsche", model: "911", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Porsche", model: "911", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Porsche", model: "911", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Porsche", model: "911", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Porsche", model: "911", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Porsche", model: "911", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Porsche", model: "911", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Porsche", model: "911", mpg: 21, tco5: null, fuel5: null },
  { year: 2017, make: "Porsche", model: "911", mpg: 21, tco5: null, fuel5: null },
  { year: 2016, make: "Porsche", model: "911", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Porsche", model: "Boxster", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Porsche", model: "Boxster", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Porsche", model: "Boxster", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Porsche", model: "Boxster", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Porsche", model: "Boxster", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Porsche", model: "Cayenne", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Porsche", model: "Cayenne", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Porsche", model: "Cayenne", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Porsche", model: "Cayenne", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Porsche", model: "Cayenne", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Porsche", model: "Cayenne", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Porsche", model: "Cayenne", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Porsche", model: "Cayenne", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Porsche", model: "Cayenne", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Porsche", model: "Cayenne", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Porsche", model: "Cayenne", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Porsche", model: "Cayman", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Porsche", model: "Cayman", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Porsche", model: "Cayman", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Porsche", model: "Cayman", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Porsche", model: "Cayman", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2020, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Porsche", model: "Macan", mpg: 21, tco5: null, fuel5: null },
  { year: 2018, make: "Porsche", model: "Macan", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Porsche", model: "Macan", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Porsche", model: "Macan", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Porsche", model: "Panamera", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Porsche", model: "Panamera", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Porsche", model: "Panamera", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Porsche", model: "Panamera", mpg: 20, tco5: null, fuel5: null },
  { year: 2022, make: "Porsche", model: "Panamera", mpg: 20, tco5: null, fuel5: null },
  { year: 2021, make: "Porsche", model: "Panamera", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Porsche", model: "Panamera", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Porsche", model: "Panamera", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Porsche", model: "Panamera", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Porsche", model: "Panamera", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Porsche", model: "Panamera", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Ram", model: "1500", mpg: 12, tco5: null, fuel5: null },
  { year: 2025, make: "Ram", model: "1500", mpg: 15, tco5: null, fuel5: null },
  { year: 2024, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2018, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2017, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2016, make: "Ram", model: "1500", mpg: 17, tco5: null, fuel5: null },
  { year: 2026, make: "Ram", model: "1500 (hybrid)", mpg: 17, tco5: null, fuel5: null },
  { year: 2025, make: "Ram", model: "1500 (hybrid)", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Ram", model: "1500 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Ram", model: "1500 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Ram", model: "1500 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Ram", model: "1500 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2020, make: "Ram", model: "1500 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Ram", model: "1500 (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Ram", model: "Promaster City", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Ram", model: "Promaster City", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Ram", model: "Promaster City", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Ram", model: "Promaster City", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Ram", model: "Promaster City", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Ram", model: "Promaster City", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Ram", model: "Promaster City", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Scion", model: "FR-S", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Scion", model: "iA", mpg: 34, tco5: null, fuel5: null },
  { year: 2016, make: "Scion", model: "iM", mpg: 30, tco5: null, fuel5: null },
  { year: 2016, make: "Scion", model: "tC", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "Ascent", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Subaru", model: "Ascent", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "Ascent", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "Ascent", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "Ascent", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Subaru", model: "Ascent", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "Ascent", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "Ascent", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "BRZ", mpg: 22, tco5: null, fuel5: null },
  { year: 2025, make: "Subaru", model: "BRZ", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "BRZ", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "BRZ", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "BRZ", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "BRZ", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "BRZ", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Subaru", model: "BRZ", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Subaru", model: "BRZ", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Subaru", model: "BRZ", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "Crosstrek", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "Crosstrek", mpg: 29, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "Crosstrek", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "Crosstrek", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Subaru", model: "Crosstrek", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "Crosstrek", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "Crosstrek", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Subaru", model: "Crosstrek", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Subaru", model: "Crosstrek", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Subaru", model: "Crosstrek", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "Crosstrek (hybrid)", mpg: 36, tco5: null, fuel5: null },
  { year: 2016, make: "Subaru", model: "Crosstrek (hybrid)", mpg: 31, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "Forester", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Subaru", model: "Forester", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "Forester", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "Forester", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "Forester", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Subaru", model: "Forester", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "Forester", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "Forester", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Subaru", model: "Forester", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Subaru", model: "Forester", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Subaru", model: "Forester", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "Forester (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2025, make: "Subaru", model: "Forester (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "Impreza", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "Impreza", mpg: 29, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "Impreza", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "Impreza", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Subaru", model: "Impreza", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "Impreza", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "Impreza", mpg: 26, tco5: null, fuel5: null },
  { year: 2018, make: "Subaru", model: "Impreza", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Subaru", model: "Impreza/Outback Sport", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Subaru", model: "Impreza/Outback Sport", mpg: 28, tco5: null, fuel5: null },
  { year: 2025, make: "Subaru", model: "Legacy", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "Legacy", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "Legacy", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "Legacy", mpg: 27, tco5: null, fuel5: null },
  { year: 2021, make: "Subaru", model: "Legacy", mpg: 27, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "Legacy", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "Legacy", mpg: 23, tco5: null, fuel5: null },
  { year: 2018, make: "Subaru", model: "Legacy", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Subaru", model: "Legacy/Outback", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Subaru", model: "Legacy/Outback", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "Outback", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Subaru", model: "Outback", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "Outback", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "Outback", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "Outback", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Subaru", model: "Outback", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "Outback", mpg: 26, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "Outback", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Subaru", model: "Outback", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Subaru", model: "WRX", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Subaru", model: "WRX", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Subaru", model: "WRX", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Subaru", model: "WRX", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Subaru", model: "WRX", mpg: 21, tco5: null, fuel5: null },
  { year: 2021, make: "Subaru", model: "WRX", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Subaru", model: "WRX", mpg: 19, tco5: null, fuel5: null },
  { year: 2019, make: "Subaru", model: "WRX", mpg: 19, tco5: null, fuel5: null },
  { year: 2018, make: "Subaru", model: "WRX", mpg: 19, tco5: null, fuel5: null },
  { year: 2017, make: "Subaru", model: "WRX", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Subaru", model: "WRX", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "4Runner", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "4Runner", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "4Runner", mpg: 17, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "4Runner", mpg: 17, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "4Runner", mpg: 17, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "4Runner", mpg: 17, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "4Runner", mpg: 17, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "4Runner", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "4Runner", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "4Runner", mpg: 18, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "4Runner", mpg: 18, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "4Runner (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "4Runner (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "86", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "86", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "86", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "86", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Avalon", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Avalon", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Avalon", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Avalon", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Avalon", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Avalon", mpg: 24, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Avalon", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Avalon (hybrid)", mpg: 43, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Avalon (hybrid)", mpg: 43, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Avalon (hybrid)", mpg: 43, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Avalon (hybrid)", mpg: 43, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Avalon (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Avalon (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Avalon (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "C-HR", mpg: 29, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "C-HR", mpg: 29, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "C-HR", mpg: 29, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "C-HR", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "C-HR", mpg: 29, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Camry", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Camry", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Camry", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Camry", mpg: 34, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Camry", mpg: 34, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Camry", mpg: 34, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Camry", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Camry", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Camry (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Camry (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Camry (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Corolla", mpg: 34, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Corolla", mpg: 34, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Corolla", mpg: 34, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Corolla", mpg: 33, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Corolla", mpg: 33, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Corolla", mpg: 30, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Corolla", mpg: 30, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Corolla", mpg: 30, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Corolla", mpg: 31, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Corolla (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Corolla (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Corolla (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Corolla (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Corolla (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Corolla (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Corolla (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Corolla Cross", mpg: 32, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Corolla Cross", mpg: 32, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Corolla Cross", mpg: 32, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Corolla Cross", mpg: 32, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Corolla Cross (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Corolla Cross (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Corolla Cross (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Corolla Cross (hybrid)", mpg: 42, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Crown (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Crown (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Crown (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Crown (hybrid)", mpg: 30, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Crown Signia (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Crown Signia (hybrid)", mpg: 38, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "GR 86", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "GR 86", mpg: 22, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "GR 86", mpg: 22, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "GR 86", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "GR Supra", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "GR Supra", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "GR Supra", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "GR Supra", mpg: 27, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "GR Supra", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "GR Supra", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "GR Supra", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Grand Highlander", mpg: 24, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Grand Highlander", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Grand Highlander", mpg: 24, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Grand Highlander (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Grand Highlander (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Grand Highlander (hybrid)", mpg: 34, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Highlander", mpg: 24, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Highlander", mpg: 24, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Highlander", mpg: 24, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Highlander", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Highlander", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Highlander", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Highlander", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Highlander", mpg: 22, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Highlander", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Highlander", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Highlander (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Highlander (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Highlander (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Highlander (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Highlander (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Highlander (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Highlander (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Highlander (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Highlander (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Highlander (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Highlander (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Land Cruiser", mpg: 14, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Land Cruiser", mpg: 14, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Land Cruiser", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Land Cruiser", mpg: 15, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Land Cruiser", mpg: 15, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Land Cruiser", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Land Cruiser (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Land Cruiser (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Land Cruiser (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Prius (hybrid)", mpg: 57, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Prius (hybrid)", mpg: 57, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Prius (hybrid)", mpg: 57, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Prius (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Prius (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Prius (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Prius (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Prius (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Prius (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Prius (hybrid)", mpg: 52, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Prius c (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Prius c (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Prius c (hybrid)", mpg: 46, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Prius c (hybrid)", mpg: 50, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Prius v (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Prius v (hybrid)", mpg: 41, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "RAV4", mpg: 30, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "RAV4", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "RAV4", mpg: 30, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "RAV4", mpg: 30, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "RAV4", mpg: 30, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "RAV4", mpg: 30, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "RAV4", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "RAV4", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "RAV4", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "RAV4 (hybrid)", mpg: 43, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "RAV4 (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "RAV4 (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "RAV4 (hybrid)", mpg: 37, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "RAV4 (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "RAV4 (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "RAV4 (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "RAV4 (hybrid)", mpg: 40, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "RAV4 (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "RAV4 (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "RAV4 (hybrid)", mpg: 32, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Sequoia", mpg: 14, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Sequoia", mpg: 14, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Sequoia", mpg: 14, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Sequoia", mpg: 14, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Sequoia", mpg: 14, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Sequoia", mpg: 14, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Sequoia", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Sequoia (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Sequoia (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Sequoia (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Sequoia (hybrid)", mpg: 20, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Sienna", mpg: 20, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Sienna", mpg: 20, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Sienna", mpg: 20, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Sienna", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Sienna", mpg: 19, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Sienna (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Sienna (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Sienna (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Sienna (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Sienna (hybrid)", mpg: 35, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Tacoma", mpg: 21, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Tacoma", mpg: 21, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Tacoma", mpg: 21, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Tacoma", mpg: 18, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Tacoma", mpg: 18, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Tacoma", mpg: 18, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Tacoma", mpg: 18, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Tacoma", mpg: 18, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Tacoma", mpg: 18, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Tacoma", mpg: 20, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Tacoma", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Tacoma (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Tacoma (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Tacoma (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Tundra", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Tundra", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Tundra", mpg: 20, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Tundra", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Tundra", mpg: 19, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Tundra", mpg: 14, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Tundra", mpg: 14, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Tundra", mpg: 15, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Tundra", mpg: 15, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Tundra", mpg: 15, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Tundra", mpg: 15, tco5: null, fuel5: null },
  { year: 2026, make: "Toyota", model: "Tundra (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2025, make: "Toyota", model: "Tundra (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Tundra (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Tundra (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Tundra (hybrid)", mpg: 19, tco5: null, fuel5: null },
  { year: 2024, make: "Toyota", model: "Venza (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2023, make: "Toyota", model: "Venza (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2022, make: "Toyota", model: "Venza (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2021, make: "Toyota", model: "Venza (hybrid)", mpg: 39, tco5: null, fuel5: null },
  { year: 2020, make: "Toyota", model: "Yaris", mpg: 34, tco5: null, fuel5: null },
  { year: 2019, make: "Toyota", model: "Yaris", mpg: 32, tco5: null, fuel5: null },
  { year: 2018, make: "Toyota", model: "Yaris", mpg: 32, tco5: null, fuel5: null },
  { year: 2017, make: "Toyota", model: "Yaris", mpg: 32, tco5: null, fuel5: null },
  { year: 2016, make: "Toyota", model: "Yaris", mpg: 32, tco5: null, fuel5: null },
  { year: 2024, make: "Volkswagen", model: "Arteon", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Volkswagen", model: "Arteon", mpg: 28, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "Arteon", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Volkswagen", model: "Arteon", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Volkswagen", model: "Arteon", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Volkswagen", model: "Arteon", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Volkswagen", model: "Atlas", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Volkswagen", model: "Atlas", mpg: 22, tco5: null, fuel5: null },
  { year: 2024, make: "Volkswagen", model: "Atlas", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Volkswagen", model: "Atlas", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "Atlas", mpg: 23, tco5: null, fuel5: null },
  { year: 2021, make: "Volkswagen", model: "Atlas", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Volkswagen", model: "Atlas", mpg: 22, tco5: null, fuel5: null },
  { year: 2019, make: "Volkswagen", model: "Atlas", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Volkswagen", model: "Atlas", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Volkswagen", model: "Beetle", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Volkswagen", model: "Beetle", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Volkswagen", model: "Beetle", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Beetle", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Volkswagen", model: "CC", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "CC", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Eos", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Volkswagen", model: "GLI", mpg: 29, tco5: null, fuel5: null },
  { year: 2025, make: "Volkswagen", model: "GLI", mpg: 29, tco5: null, fuel5: null },
  { year: 2024, make: "Volkswagen", model: "GLI", mpg: 28, tco5: null, fuel5: null },
  { year: 2023, make: "Volkswagen", model: "GLI", mpg: 30, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "GLI", mpg: 30, tco5: null, fuel5: null },
  { year: 2026, make: "Volkswagen", model: "Golf/GTI", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Volkswagen", model: "Golf/GTI", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Volkswagen", model: "Golf/GTI", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Volkswagen", model: "Golf/GTI", mpg: 23, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "Golf/GTI", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Volkswagen", model: "Golf/GTI", mpg: 26, tco5: null, fuel5: null },
  { year: 2020, make: "Volkswagen", model: "Golf/GTI", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Volkswagen", model: "Golf/GTI", mpg: 24, tco5: null, fuel5: null },
  { year: 2018, make: "Volkswagen", model: "Golf/GTI", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Volkswagen", model: "Golf/GTI", mpg: 25, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Golf/GTI", mpg: 28, tco5: null, fuel5: null },
  { year: 2026, make: "Volkswagen", model: "Jetta", mpg: 34, tco5: null, fuel5: null },
  { year: 2024, make: "Volkswagen", model: "Jetta", mpg: 34, tco5: null, fuel5: null },
  { year: 2023, make: "Volkswagen", model: "Jetta", mpg: 34, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "Jetta", mpg: 34, tco5: null, fuel5: null },
  { year: 2021, make: "Volkswagen", model: "Jetta", mpg: 33, tco5: null, fuel5: null },
  { year: 2020, make: "Volkswagen", model: "Jetta", mpg: 28, tco5: null, fuel5: null },
  { year: 2019, make: "Volkswagen", model: "Jetta", mpg: 34, tco5: null, fuel5: null },
  { year: 2018, make: "Volkswagen", model: "Jetta", mpg: 27, tco5: null, fuel5: null },
  { year: 2017, make: "Volkswagen", model: "Jetta", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Jetta", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Jetta (hybrid)", mpg: 44, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "Passat", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Volkswagen", model: "Passat", mpg: 28, tco5: null, fuel5: null },
  { year: 2020, make: "Volkswagen", model: "Passat", mpg: 27, tco5: null, fuel5: null },
  { year: 2019, make: "Volkswagen", model: "Passat", mpg: 29, tco5: null, fuel5: null },
  { year: 2018, make: "Volkswagen", model: "Passat", mpg: 29, tco5: null, fuel5: null },
  { year: 2017, make: "Volkswagen", model: "Passat", mpg: 27, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Passat", mpg: 29, tco5: null, fuel5: null },
  { year: 2026, make: "Volkswagen", model: "Taos", mpg: 31, tco5: null, fuel5: null },
  { year: 2025, make: "Volkswagen", model: "Taos", mpg: 31, tco5: null, fuel5: null },
  { year: 2024, make: "Volkswagen", model: "Taos", mpg: 31, tco5: null, fuel5: null },
  { year: 2023, make: "Volkswagen", model: "Taos", mpg: 31, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "Taos", mpg: 31, tco5: null, fuel5: null },
  { year: 2026, make: "Volkswagen", model: "Tiguan", mpg: 28, tco5: null, fuel5: null },
  { year: 2025, make: "Volkswagen", model: "Tiguan", mpg: 28, tco5: null, fuel5: null },
  { year: 2024, make: "Volkswagen", model: "Tiguan", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Volkswagen", model: "Tiguan", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Volkswagen", model: "Tiguan", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Volkswagen", model: "Tiguan", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Volkswagen", model: "Tiguan", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Volkswagen", model: "Tiguan", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Volkswagen", model: "Tiguan", mpg: 24, tco5: null, fuel5: null },
  { year: 2017, make: "Volkswagen", model: "Tiguan", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Tiguan", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Volkswagen", model: "Touareg", mpg: 19, tco5: null, fuel5: null },
  { year: 2016, make: "Volkswagen", model: "Touareg", mpg: 19, tco5: null, fuel5: null },
  { year: 2022, make: "Volvo", model: "S60", mpg: 28, tco5: null, fuel5: null },
  { year: 2021, make: "Volvo", model: "S60", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Volvo", model: "S60", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Volvo", model: "S60", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Volvo", model: "S60", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Volvo", model: "S60", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Volvo", model: "S60", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Volvo", model: "S60 (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2024, make: "Volvo", model: "S60 (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2023, make: "Volvo", model: "S60 (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2016, make: "Volvo", model: "S80", mpg: 29, tco5: null, fuel5: null },
  { year: 2022, make: "Volvo", model: "S90", mpg: 26, tco5: null, fuel5: null },
  { year: 2021, make: "Volvo", model: "S90", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Volvo", model: "S90", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Volvo", model: "S90", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Volvo", model: "S90", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Volvo", model: "S90", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Volvo", model: "S90 (hybrid)", mpg: 28, tco5: null, fuel5: null },
  { year: 2025, make: "Volvo", model: "S90 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Volvo", model: "S90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Volvo", model: "S90 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Volvo", model: "V60", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Volvo", model: "V60", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Volvo", model: "V60", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Volvo", model: "V60", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Volvo", model: "V60", mpg: 26, tco5: null, fuel5: null },
  { year: 2017, make: "Volvo", model: "V60", mpg: 26, tco5: null, fuel5: null },
  { year: 2016, make: "Volvo", model: "V60", mpg: 21, tco5: null, fuel5: null },
  { year: 2026, make: "Volvo", model: "V60 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Volvo", model: "V60 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2024, make: "Volvo", model: "V60 (hybrid)", mpg: 27, tco5: null, fuel5: null },
  { year: 2023, make: "Volvo", model: "V60 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Volvo", model: "V90", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Volvo", model: "V90", mpg: 24, tco5: null, fuel5: null },
  { year: 2020, make: "Volvo", model: "V90", mpg: 24, tco5: null, fuel5: null },
  { year: 2019, make: "Volvo", model: "V90", mpg: 25, tco5: null, fuel5: null },
  { year: 2018, make: "Volvo", model: "V90", mpg: 25, tco5: null, fuel5: null },
  { year: 2017, make: "Volvo", model: "V90", mpg: 25, tco5: null, fuel5: null },
  { year: 2026, make: "Volvo", model: "V90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2025, make: "Volvo", model: "V90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2024, make: "Volvo", model: "V90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Volvo", model: "V90 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2022, make: "Volvo", model: "XC40", mpg: 25, tco5: null, fuel5: null },
  { year: 2021, make: "Volvo", model: "XC40", mpg: 25, tco5: null, fuel5: null },
  { year: 2020, make: "Volvo", model: "XC40", mpg: 25, tco5: null, fuel5: null },
  { year: 2019, make: "Volvo", model: "XC40", mpg: 26, tco5: null, fuel5: null },
  { year: 2026, make: "Volvo", model: "XC40 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Volvo", model: "XC40 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Volvo", model: "XC40 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2023, make: "Volvo", model: "XC40 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2022, make: "Volvo", model: "XC60", mpg: 24, tco5: null, fuel5: null },
  { year: 2021, make: "Volvo", model: "XC60", mpg: 23, tco5: null, fuel5: null },
  { year: 2020, make: "Volvo", model: "XC60", mpg: 23, tco5: null, fuel5: null },
  { year: 2019, make: "Volvo", model: "XC60", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Volvo", model: "XC60", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Volvo", model: "XC60", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Volvo", model: "XC60", mpg: 20, tco5: null, fuel5: null },
  { year: 2026, make: "Volvo", model: "XC60 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2025, make: "Volvo", model: "XC60 (hybrid)", mpg: 26, tco5: null, fuel5: null },
  { year: 2024, make: "Volvo", model: "XC60 (hybrid)", mpg: 25, tco5: null, fuel5: null },
  { year: 2023, make: "Volvo", model: "XC60 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2016, make: "Volvo", model: "XC70", mpg: 21, tco5: null, fuel5: null },
  { year: 2022, make: "Volvo", model: "XC90", mpg: 22, tco5: null, fuel5: null },
  { year: 2021, make: "Volvo", model: "XC90", mpg: 22, tco5: null, fuel5: null },
  { year: 2020, make: "Volvo", model: "XC90", mpg: 21, tco5: null, fuel5: null },
  { year: 2019, make: "Volvo", model: "XC90", mpg: 22, tco5: null, fuel5: null },
  { year: 2018, make: "Volvo", model: "XC90", mpg: 23, tco5: null, fuel5: null },
  { year: 2017, make: "Volvo", model: "XC90", mpg: 22, tco5: null, fuel5: null },
  { year: 2016, make: "Volvo", model: "XC90", mpg: 22, tco5: null, fuel5: null },
  { year: 2026, make: "Volvo", model: "XC90 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2025, make: "Volvo", model: "XC90 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2024, make: "Volvo", model: "XC90 (hybrid)", mpg: 23, tco5: null, fuel5: null },
  { year: 2023, make: "Volvo", model: "XC90 (hybrid)", mpg: 22, tco5: null, fuel5: null },
];
// Electric cars: EPA combined kWh per 100 miles (vehicles.csv combE) ÷ 100 = kWh per mile. Battery EVs only (no plug-in hybrids). m is driver-entered.
type EvCar = { year: number; make: string; model: string; kwhPerMile: number };
const EV_CARS: EvCar[] = [
  { year: 2026, make: "Acura", model: "ZDX", kwhPerMile: 0.3686 },
  { year: 2024, make: "Acura", model: "ZDX", kwhPerMile: 0.3744 },
  { year: 2023, make: "Audi", model: "e-tron", kwhPerMile: 0.4289 },
  { year: 2022, make: "Audi", model: "e-tron", kwhPerMile: 0.4341 },
  { year: 2021, make: "Audi", model: "e-tron", kwhPerMile: 0.4341 },
  { year: 2020, make: "Audi", model: "e-tron", kwhPerMile: 0.4398 },
  { year: 2019, make: "Audi", model: "e-tron", kwhPerMile: 0.4557 },
  { year: 2024, make: "Audi", model: "e-tron GT", kwhPerMile: 0.3971 },
  { year: 2023, make: "Audi", model: "e-tron GT", kwhPerMile: 0.4126 },
  { year: 2022, make: "Audi", model: "e-tron GT", kwhPerMile: 0.4126 },
  { year: 2023, make: "Audi", model: "e-tron S", kwhPerMile: 0.4492 },
  { year: 2022, make: "Audi", model: "e-tron S", kwhPerMile: 0.4492 },
  { year: 2026, make: "Audi", model: "Q4 e-tron", kwhPerMile: 0.3463 },
  { year: 2025, make: "Audi", model: "Q4 e-tron", kwhPerMile: 0.3373 },
  { year: 2024, make: "Audi", model: "Q4 e-tron", kwhPerMile: 0.3373 },
  { year: 2023, make: "Audi", model: "Q4 e-tron", kwhPerMile: 0.3269 },
  { year: 2022, make: "Audi", model: "Q4 e-tron", kwhPerMile: 0.3563 },
  { year: 2025, make: "Audi", model: "Q6 e-tron", kwhPerMile: 0.3249 },
  { year: 2025, make: "Audi", model: "Q8 e-tron", kwhPerMile: 0.4318 },
  { year: 2024, make: "Audi", model: "Q8 e-tron", kwhPerMile: 0.3892 },
  { year: 2026, make: "Audi", model: "RS e-tron", kwhPerMile: 0.4018 },
  { year: 2025, make: "Audi", model: "RS e-tron", kwhPerMile: 0.4018 },
  { year: 2024, make: "Audi", model: "RS e-tron GT", kwhPerMile: 0.3971 },
  { year: 2023, make: "Audi", model: "RS e-tron GT", kwhPerMile: 0.4184 },
  { year: 2022, make: "Audi", model: "RS e-tron GT", kwhPerMile: 0.4184 },
  { year: 2026, make: "Audi", model: "S e-tron", kwhPerMile: 0.3765 },
  { year: 2025, make: "Audi", model: "S e-tron", kwhPerMile: 0.3765 },
  { year: 2025, make: "Audi", model: "SQ6 e-tron", kwhPerMile: 0.3781 },
  { year: 2025, make: "Audi", model: "SQ8 e-tron", kwhPerMile: 0.4815 },
  { year: 2024, make: "Audi", model: "SQ8 e-tron", kwhPerMile: 0.4611 },
  { year: 2021, make: "BMW", model: "i3", kwhPerMile: 0.2979 },
  { year: 2020, make: "BMW", model: "i3", kwhPerMile: 0.2979 },
  { year: 2019, make: "BMW", model: "i3", kwhPerMile: 0.2979 },
  { year: 2018, make: "BMW", model: "i3", kwhPerMile: 0.2864 },
  { year: 2017, make: "BMW", model: "i3", kwhPerMile: 0.27 },
  { year: 2016, make: "BMW", model: "i3", kwhPerMile: 0.27 },
  { year: 2026, make: "BMW", model: "i4", kwhPerMile: 0.2853 },
  { year: 2025, make: "BMW", model: "i4", kwhPerMile: 0.2917 },
  { year: 2024, make: "BMW", model: "i4", kwhPerMile: 0.2798 },
  { year: 2023, make: "BMW", model: "i4", kwhPerMile: 0.3391 },
  { year: 2022, make: "BMW", model: "i4", kwhPerMile: 0.3093 },
  { year: 2026, make: "BMW", model: "i5", kwhPerMile: 0.3061 },
  { year: 2025, make: "BMW", model: "i5", kwhPerMile: 0.3221 },
  { year: 2024, make: "BMW", model: "i5", kwhPerMile: 0.3221 },
  { year: 2026, make: "BMW", model: "i7", kwhPerMile: 0.382 },
  { year: 2025, make: "BMW", model: "i7", kwhPerMile: 0.382 },
  { year: 2024, make: "BMW", model: "i7", kwhPerMile: 0.3736 },
  { year: 2023, make: "BMW", model: "i7", kwhPerMile: 0.3775 },
  { year: 2026, make: "BMW", model: "iX", kwhPerMile: 0.3471 },
  { year: 2025, make: "BMW", model: "iX", kwhPerMile: 0.3858 },
  { year: 2024, make: "BMW", model: "iX", kwhPerMile: 0.3932 },
  { year: 2023, make: "BMW", model: "iX", kwhPerMile: 0.3899 },
  { year: 2022, make: "BMW", model: "iX", kwhPerMile: 0.3899 },
  { year: 2026, make: "Cadillac", model: "CELESTIQ", kwhPerMile: 0.417 },
  { year: 2025, make: "Cadillac", model: "CELESTIQ", kwhPerMile: 0.417 },
  { year: 2026, make: "Cadillac", model: "LYRIQ", kwhPerMile: 0.4236 },
  { year: 2025, make: "Cadillac", model: "LYRIQ", kwhPerMile: 0.3601 },
  { year: 2024, make: "Cadillac", model: "LYRIQ", kwhPerMile: 0.3809 },
  { year: 2023, make: "Cadillac", model: "LYRIQ", kwhPerMile: 0.3769 },
  { year: 2026, make: "Cadillac", model: "OPTIQ", kwhPerMile: 0.3208 },
  { year: 2026, make: "Cadillac", model: "VISTIQ", kwhPerMile: 0.3935 },
  { year: 2026, make: "Chevrolet", model: "Blazer (electric)", kwhPerMile: 0.3229 },
  { year: 2025, make: "Chevrolet", model: "Blazer (electric)", kwhPerMile: 0.3229 },
  { year: 2024, make: "Chevrolet", model: "Blazer (electric)", kwhPerMile: 0.3522 },
  { year: 2023, make: "Chevrolet", model: "Bolt EUV", kwhPerMile: 0.294 },
  { year: 2022, make: "Chevrolet", model: "Bolt EUV", kwhPerMile: 0.294 },
  { year: 2023, make: "Chevrolet", model: "Bolt EV", kwhPerMile: 0.2811 },
  { year: 2022, make: "Chevrolet", model: "Bolt EV", kwhPerMile: 0.2811 },
  { year: 2021, make: "Chevrolet", model: "Bolt EV", kwhPerMile: 0.2866 },
  { year: 2020, make: "Chevrolet", model: "Bolt EV", kwhPerMile: 0.2866 },
  { year: 2019, make: "Chevrolet", model: "Bolt EV", kwhPerMile: 0.283 },
  { year: 2018, make: "Chevrolet", model: "Bolt EV", kwhPerMile: 0.283 },
  { year: 2017, make: "Chevrolet", model: "Bolt EV", kwhPerMile: 0.283 },
  { year: 2026, make: "Chevrolet", model: "Equinox (electric)", kwhPerMile: 0.3108 },
  { year: 2025, make: "Chevrolet", model: "Equinox (electric)", kwhPerMile: 0.3124 },
  { year: 2024, make: "Chevrolet", model: "Equinox (electric)", kwhPerMile: 0.311 },
  { year: 2026, make: "Chevrolet", model: "Silverado (electric)", kwhPerMile: 0.4784 },
  { year: 2025, make: "Chevrolet", model: "Silverado (electric)", kwhPerMile: 0.4833 },
  { year: 2024, make: "Chevrolet", model: "Silverado (electric)", kwhPerMile: 0.5053 },
  { year: 2016, make: "Chevrolet", model: "Spark (electric)", kwhPerMile: 0.2834 },
  { year: 2026, make: "Dodge", model: "Charger (electric)", kwhPerMile: 0.3914 },
  { year: 2025, make: "Dodge", model: "Charger (electric)", kwhPerMile: 0.35 },
  { year: 2024, make: "Dodge", model: "Charger (electric)", kwhPerMile: 0.3452 },
  { year: 2026, make: "Fiat", model: "500e", kwhPerMile: 0.2918 },
  { year: 2025, make: "Fiat", model: "500e", kwhPerMile: 0.2918 },
  { year: 2024, make: "Fiat", model: "500e", kwhPerMile: 0.2918 },
  { year: 2019, make: "Fiat", model: "500e", kwhPerMile: 0.2998 },
  { year: 2018, make: "Fiat", model: "500e", kwhPerMile: 0.2998 },
  { year: 2017, make: "Fiat", model: "500e", kwhPerMile: 0.2998 },
  { year: 2016, make: "Fiat", model: "500e", kwhPerMile: 0.2998 },
  { year: 2024, make: "Fisker", model: "Ocean", kwhPerMile: 0.3661 },
  { year: 2023, make: "Fisker", model: "Ocean", kwhPerMile: 0.3682 },
  { year: 2025, make: "Ford", model: "F-150 Lightning", kwhPerMile: 0.4791 },
  { year: 2024, make: "Ford", model: "F-150 Lightning", kwhPerMile: 0.4791 },
  { year: 2023, make: "Ford", model: "F-150 Lightning", kwhPerMile: 0.4791 },
  { year: 2022, make: "Ford", model: "F-150 Lightning", kwhPerMile: 0.4791 },
  { year: 2018, make: "Ford", model: "Focus (electric)", kwhPerMile: 0.3149 },
  { year: 2017, make: "Ford", model: "Focus (electric)", kwhPerMile: 0.31 },
  { year: 2016, make: "Ford", model: "Focus (electric)", kwhPerMile: 0.32 },
  { year: 2026, make: "Ford", model: "Mustang Mach-E", kwhPerMile: 0.3067 },
  { year: 2025, make: "Ford", model: "Mustang Mach-E", kwhPerMile: 0.3067 },
  { year: 2024, make: "Ford", model: "Mustang Mach-E", kwhPerMile: 0.3183 },
  { year: 2023, make: "Ford", model: "Mustang Mach-E", kwhPerMile: 0.3265 },
  { year: 2022, make: "Ford", model: "Mustang Mach-E", kwhPerMile: 0.3263 },
  { year: 2021, make: "Ford", model: "Mustang Mach-E", kwhPerMile: 0.3334 },
  { year: 2026, make: "Genesis", model: "G80 (electric)", kwhPerMile: 0.35 },
  { year: 2025, make: "Genesis", model: "G80 (electric)", kwhPerMile: 0.35 },
  { year: 2024, make: "Genesis", model: "G80 (electric)", kwhPerMile: 0.35 },
  { year: 2023, make: "Genesis", model: "G80 (electric)", kwhPerMile: 0.3351 },
  { year: 2026, make: "Genesis", model: "GV60", kwhPerMile: 0.3057 },
  { year: 2025, make: "Genesis", model: "GV60", kwhPerMile: 0.3 },
  { year: 2024, make: "Genesis", model: "GV60", kwhPerMile: 0.3 },
  { year: 2023, make: "Genesis", model: "GV60", kwhPerMile: 0.355 },
  { year: 2026, make: "Genesis", model: "GV70 (electric)", kwhPerMile: 0.35 },
  { year: 2025, make: "Genesis", model: "GV70 (electric)", kwhPerMile: 0.3716 },
  { year: 2024, make: "Genesis", model: "GV70 (electric)", kwhPerMile: 0.3716 },
  { year: 2025, make: "GMC", model: "Hummer EV", kwhPerMile: 0.6515 },
  { year: 2024, make: "GMC", model: "Hummer EV", kwhPerMile: 0.6303 },
  { year: 2026, make: "GMC", model: "Sierra (electric)", kwhPerMile: 0.4955 },
  { year: 2025, make: "GMC", model: "Sierra (electric)", kwhPerMile: 0.5236 },
  { year: 2019, make: "Honda", model: "Clarity", kwhPerMile: 0.2954 },
  { year: 2018, make: "Honda", model: "Clarity", kwhPerMile: 0.2954 },
  { year: 2017, make: "Honda", model: "Clarity", kwhPerMile: 0.3 },
  { year: 2026, make: "Honda", model: "Prologue", kwhPerMile: 0.3255 },
  { year: 2025, make: "Honda", model: "Prologue", kwhPerMile: 0.3255 },
  { year: 2024, make: "Honda", model: "Prologue", kwhPerMile: 0.3397 },
  { year: 2021, make: "Hyundai", model: "Ioniq", kwhPerMile: 0.2539 },
  { year: 2020, make: "Hyundai", model: "Ioniq", kwhPerMile: 0.2539 },
  { year: 2019, make: "Hyundai", model: "Ioniq", kwhPerMile: 0.25 },
  { year: 2018, make: "Hyundai", model: "Ioniq", kwhPerMile: 0.25 },
  { year: 2017, make: "Hyundai", model: "Ioniq", kwhPerMile: 0.25 },
  { year: 2026, make: "Hyundai", model: "Ioniq 5", kwhPerMile: 0.29 },
  { year: 2025, make: "Hyundai", model: "Ioniq 5", kwhPerMile: 0.29 },
  { year: 2024, make: "Hyundai", model: "Ioniq 5", kwhPerMile: 0.3 },
  { year: 2022, make: "Hyundai", model: "Ioniq 5", kwhPerMile: 0.3 },
  { year: 2025, make: "Hyundai", model: "Ioniq 6", kwhPerMile: 0.25 },
  { year: 2024, make: "Hyundai", model: "Ioniq 6", kwhPerMile: 0.24 },
  { year: 2023, make: "Hyundai", model: "Ioniq 6", kwhPerMile: 0.2357 },
  { year: 2026, make: "Hyundai", model: "Ioniq 9", kwhPerMile: 0.37 },
  { year: 2025, make: "Hyundai", model: "Kona (electric)", kwhPerMile: 0.2853 },
  { year: 2024, make: "Hyundai", model: "Kona (electric)", kwhPerMile: 0.2853 },
  { year: 2023, make: "Hyundai", model: "Kona (electric)", kwhPerMile: 0.2748 },
  { year: 2022, make: "Hyundai", model: "Kona (electric)", kwhPerMile: 0.28 },
  { year: 2021, make: "Hyundai", model: "Kona (electric)", kwhPerMile: 0.27 },
  { year: 2020, make: "Hyundai", model: "Kona (electric)", kwhPerMile: 0.2748 },
  { year: 2019, make: "Hyundai", model: "Kona (electric)", kwhPerMile: 0.28 },
  { year: 2024, make: "Jaguar", model: "I-Pace", kwhPerMile: 0.3945 },
  { year: 2023, make: "Jaguar", model: "I-Pace", kwhPerMile: 0.3945 },
  { year: 2021, make: "Jaguar", model: "I-Pace", kwhPerMile: 0.4431 },
  { year: 2020, make: "Jaguar", model: "I-Pace", kwhPerMile: 0.4431 },
  { year: 2019, make: "Jaguar", model: "I-Pace", kwhPerMile: 0.4427 },
  { year: 2026, make: "Jeep", model: "Recon", kwhPerMile: 0.4756 },
  { year: 2026, make: "Jeep", model: "Wagoneer (electric)", kwhPerMile: 0.362 },
  { year: 2025, make: "Jeep", model: "Wagoneer (electric)", kwhPerMile: 0.362 },
  { year: 2024, make: "Jeep", model: "Wagoneer (electric)", kwhPerMile: 0.3463 },
  { year: 2026, make: "Kia", model: "EV6", kwhPerMile: 0.2922 },
  { year: 2025, make: "Kia", model: "EV6", kwhPerMile: 0.2922 },
  { year: 2024, make: "Kia", model: "EV6", kwhPerMile: 0.29 },
  { year: 2023, make: "Kia", model: "EV6", kwhPerMile: 0.2804 },
  { year: 2022, make: "Kia", model: "EV6", kwhPerMile: 0.29 },
  { year: 2026, make: "Kia", model: "EV9", kwhPerMile: 0.38 },
  { year: 2025, make: "Kia", model: "EV9", kwhPerMile: 0.38 },
  { year: 2024, make: "Kia", model: "EV9", kwhPerMile: 0.38 },
  { year: 2026, make: "Kia", model: "Niro", kwhPerMile: 0.3 },
  { year: 2025, make: "Kia", model: "Niro", kwhPerMile: 0.3 },
  { year: 2024, make: "Kia", model: "Niro", kwhPerMile: 0.29 },
  { year: 2023, make: "Kia", model: "Niro", kwhPerMile: 0.2925 },
  { year: 2022, make: "Kia", model: "Niro", kwhPerMile: 0.3001 },
  { year: 2021, make: "Kia", model: "Niro", kwhPerMile: 0.3001 },
  { year: 2020, make: "Kia", model: "Niro", kwhPerMile: 0.3001 },
  { year: 2019, make: "Kia", model: "Niro", kwhPerMile: 0.3001 },
  { year: 2020, make: "Kia", model: "Soul (electric)", kwhPerMile: 0.2917 },
  { year: 2019, make: "Kia", model: "Soul (electric)", kwhPerMile: 0.3123 },
  { year: 2018, make: "Kia", model: "Soul (electric)", kwhPerMile: 0.3123 },
  { year: 2017, make: "Kia", model: "Soul (electric)", kwhPerMile: 0.3199 },
  { year: 2016, make: "Kia", model: "Soul (electric)", kwhPerMile: 0.3199 },
  { year: 2026, make: "Lexus", model: "ES (electric)", kwhPerMile: 0.3 },
  { year: 2026, make: "Lexus", model: "RZ", kwhPerMile: 0.266 },
  { year: 2025, make: "Lexus", model: "RZ", kwhPerMile: 0.31 },
  { year: 2024, make: "Lexus", model: "RZ", kwhPerMile: 0.27 },
  { year: 2023, make: "Lexus", model: "RZ", kwhPerMile: 0.32 },
  { year: 2023, make: "Lordstown", model: "Endurance", kwhPerMile: 0.7 },
  { year: 2026, make: "Lucid", model: "Air", kwhPerMile: 0.2314 },
  { year: 2025, make: "Lucid", model: "Air", kwhPerMile: 0.2314 },
  { year: 2024, make: "Lucid", model: "Air", kwhPerMile: 0.2458 },
  { year: 2023, make: "Lucid", model: "Air", kwhPerMile: 0.2786 },
  { year: 2022, make: "Lucid", model: "Air", kwhPerMile: 0.2571 },
  { year: 2026, make: "Lucid", model: "Gravity", kwhPerMile: 0.3433 },
  { year: 2025, make: "Lucid", model: "Gravity", kwhPerMile: 0.3433 },
  { year: 2026, make: "Maserati", model: "Grancabrio (electric)", kwhPerMile: 0.4072 },
  { year: 2025, make: "Maserati", model: "Grancabrio (electric)", kwhPerMile: 0.4108 },
  { year: 2024, make: "Maserati", model: "Grancabrio (electric)", kwhPerMile: 0.412 },
  { year: 2026, make: "Maserati", model: "Granturismo (electric)", kwhPerMile: 0.4012 },
  { year: 2025, make: "Maserati", model: "Granturismo (electric)", kwhPerMile: 0.4051 },
  { year: 2024, make: "Maserati", model: "Granturismo (electric)", kwhPerMile: 0.3853 },
  { year: 2026, make: "Maserati", model: "Grecale (electric)", kwhPerMile: 0.4172 },
  { year: 2025, make: "Maserati", model: "Grecale (electric)", kwhPerMile: 0.4491 },
  { year: 2023, make: "Mazda", model: "MX-30", kwhPerMile: 0.3675 },
  { year: 2022, make: "Mazda", model: "MX-30", kwhPerMile: 0.3675 },
  { year: 2017, make: "Mercedes-Benz", model: "B-Class Electric Drive", kwhPerMile: 0.4023 },
  { year: 2016, make: "Mercedes-Benz", model: "B-Class Electric Drive", kwhPerMile: 0.4023 },
  { year: 2026, make: "Mercedes-Benz", model: "CLA-Class (electric)", kwhPerMile: 0.27 },
  { year: 2025, make: "Mercedes-Benz", model: "EQB", kwhPerMile: 0.3147 },
  { year: 2024, make: "Mercedes-Benz", model: "EQB", kwhPerMile: 0.3147 },
  { year: 2022, make: "Mercedes-Benz", model: "EQB", kwhPerMile: 0.3332 },
  { year: 2026, make: "Mercedes-Benz", model: "EQE", kwhPerMile: 0.3563 },
  { year: 2025, make: "Mercedes-Benz", model: "EQE", kwhPerMile: 0.42 },
  { year: 2024, make: "Mercedes-Benz", model: "EQE", kwhPerMile: 0.3465 },
  { year: 2026, make: "Mercedes-Benz", model: "EQS", kwhPerMile: 0.3401 },
  { year: 2025, make: "Mercedes-Benz", model: "EQS", kwhPerMile: 0.34 },
  { year: 2024, make: "Mercedes-Benz", model: "EQS", kwhPerMile: 0.41 },
  { year: 2023, make: "Mercedes-Benz", model: "EQS", kwhPerMile: 0.3103 },
  { year: 2022, make: "Mercedes-Benz", model: "EQS", kwhPerMile: 0.35 },
  { year: 2026, make: "Mercedes-Benz", model: "G-Class (electric)", kwhPerMile: 0.54 },
  { year: 2025, make: "Mercedes-Benz", model: "G-Class (electric)", kwhPerMile: 0.54 },
  { year: 2024, make: "MINI", model: "Cooper (electric)", kwhPerMile: 0.3071 },
  { year: 2023, make: "MINI", model: "Cooper (electric)", kwhPerMile: 0.3071 },
  { year: 2022, make: "MINI", model: "Cooper (electric)", kwhPerMile: 0.3071 },
  { year: 2021, make: "MINI", model: "Cooper (electric)", kwhPerMile: 0.3128 },
  { year: 2020, make: "MINI", model: "Cooper (electric)", kwhPerMile: 0.3128 },
  { year: 2026, make: "MINI", model: "Countryman (electric)", kwhPerMile: 0.3499 },
  { year: 2025, make: "MINI", model: "Countryman (electric)", kwhPerMile: 0.3499 },
  { year: 2017, make: "Mitsubishi", model: "i-MiEV", kwhPerMile: 0.3 },
  { year: 2016, make: "Mitsubishi", model: "i-MiEV", kwhPerMile: 0.3 },
  { year: 2026, make: "Nissan", model: "ARIYA", kwhPerMile: 0.3326 },
  { year: 2025, make: "Nissan", model: "ARIYA", kwhPerMile: 0.3326 },
  { year: 2024, make: "Nissan", model: "ARIYA", kwhPerMile: 0.3271 },
  { year: 2023, make: "Nissan", model: "ARIYA", kwhPerMile: 0.3271 },
  { year: 2026, make: "Nissan", model: "Leaf", kwhPerMile: 0.2782 },
  { year: 2025, make: "Nissan", model: "Leaf", kwhPerMile: 0.3043 },
  { year: 2024, make: "Nissan", model: "Leaf", kwhPerMile: 0.3043 },
  { year: 2023, make: "Nissan", model: "Leaf", kwhPerMile: 0.3043 },
  { year: 2022, make: "Nissan", model: "Leaf", kwhPerMile: 0.3043 },
  { year: 2021, make: "Nissan", model: "Leaf", kwhPerMile: 0.3043 },
  { year: 2020, make: "Nissan", model: "Leaf", kwhPerMile: 0.3043 },
  { year: 2019, make: "Nissan", model: "Leaf", kwhPerMile: 0.3018 },
  { year: 2018, make: "Nissan", model: "Leaf", kwhPerMile: 0.3 },
  { year: 2017, make: "Nissan", model: "Leaf", kwhPerMile: 0.2999 },
  { year: 2016, make: "Nissan", model: "Leaf", kwhPerMile: 0.2965 },
  { year: 2025, make: "Polestar", model: "2", kwhPerMile: 0.2964 },
  { year: 2024, make: "Polestar", model: "2", kwhPerMile: 0.2922 },
  { year: 2023, make: "Polestar", model: "2", kwhPerMile: 0.336 },
  { year: 2022, make: "Polestar", model: "2", kwhPerMile: 0.315 },
  { year: 2021, make: "Polestar", model: "2", kwhPerMile: 0.3667 },
  { year: 2026, make: "Polestar", model: "3", kwhPerMile: 0.4155 },
  { year: 2025, make: "Polestar", model: "3", kwhPerMile: 0.353 },
  { year: 2026, make: "Polestar", model: "4", kwhPerMile: 0.35 },
  { year: 2025, make: "Polestar", model: "4", kwhPerMile: 0.37 },
  { year: 2026, make: "Porsche", model: "Cayenne (electric)", kwhPerMile: 0.3497 },
  { year: 2026, make: "Porsche", model: "Macan (electric)", kwhPerMile: 0.321 },
  { year: 2025, make: "Porsche", model: "Macan (electric)", kwhPerMile: 0.3405 },
  { year: 2024, make: "Porsche", model: "Macan (electric)", kwhPerMile: 0.3446 },
  { year: 2026, make: "Porsche", model: "Taycan", kwhPerMile: 0.3624 },
  { year: 2025, make: "Porsche", model: "Taycan", kwhPerMile: 0.3619 },
  { year: 2024, make: "Porsche", model: "Taycan", kwhPerMile: 0.4452 },
  { year: 2023, make: "Porsche", model: "Taycan", kwhPerMile: 0.4452 },
  { year: 2022, make: "Porsche", model: "Taycan", kwhPerMile: 0.4069 },
  { year: 2021, make: "Porsche", model: "Taycan", kwhPerMile: 0.45 },
  { year: 2020, make: "Porsche", model: "Taycan", kwhPerMile: 0.4868 },
  { year: 2026, make: "Rivian", model: "R1S", kwhPerMile: 0.3947 },
  { year: 2025, make: "Rivian", model: "R1S", kwhPerMile: 0.3947 },
  { year: 2024, make: "Rivian", model: "R1S", kwhPerMile: 0.4087 },
  { year: 2023, make: "Rivian", model: "R1S", kwhPerMile: 0.4323 },
  { year: 2022, make: "Rivian", model: "R1S", kwhPerMile: 0.4861 },
  { year: 2026, make: "Rivian", model: "R1T", kwhPerMile: 0.3884 },
  { year: 2025, make: "Rivian", model: "R1T", kwhPerMile: 0.3884 },
  { year: 2024, make: "Rivian", model: "R1T", kwhPerMile: 0.3994 },
  { year: 2023, make: "Rivian", model: "R1T", kwhPerMile: 0.4323 },
  { year: 2022, make: "Rivian", model: "R1T", kwhPerMile: 0.4808 },
  { year: 2026, make: "Rolls-Royce", model: "Spectre", kwhPerMile: 0.4365 },
  { year: 2025, make: "Rolls-Royce", model: "Spectre", kwhPerMile: 0.4365 },
  { year: 2024, make: "Rolls-Royce", model: "Spectre", kwhPerMile: 0.4148 },
  { year: 2019, make: "smart", model: "fortwo", kwhPerMile: 0.31 },
  { year: 2018, make: "smart", model: "fortwo", kwhPerMile: 0.31 },
  { year: 2017, make: "smart", model: "fortwo", kwhPerMile: 0.31 },
  { year: 2016, make: "smart", model: "fortwo", kwhPerMile: 0.315 },
  { year: 2026, make: "Subaru", model: "Solterra", kwhPerMile: 0.2796 },
  { year: 2025, make: "Subaru", model: "Solterra", kwhPerMile: 0.32 },
  { year: 2024, make: "Subaru", model: "Solterra", kwhPerMile: 0.32 },
  { year: 2023, make: "Subaru", model: "Solterra", kwhPerMile: 0.3093 },
  { year: 2026, make: "Subaru", model: "Trailseeker", kwhPerMile: 0.29 },
  { year: 2026, make: "Subaru", model: "Uncharted", kwhPerMile: 0.2566 },
  { year: 2026, make: "Tesla", model: "Cybertruck", kwhPerMile: 0.4291 },
  { year: 2025, make: "Tesla", model: "Cybertruck", kwhPerMile: 0.4087 },
  { year: 2026, make: "Tesla", model: "Model 3", kwhPerMile: 0.243 },
  { year: 2025, make: "Tesla", model: "Model 3", kwhPerMile: 0.2464 },
  { year: 2024, make: "Tesla", model: "Model 3", kwhPerMile: 0.2464 },
  { year: 2023, make: "Tesla", model: "Model 3", kwhPerMile: 0.2549 },
  { year: 2022, make: "Tesla", model: "Model 3", kwhPerMile: 0.2549 },
  { year: 2021, make: "Tesla", model: "Model 3", kwhPerMile: 0.2374 },
  { year: 2020, make: "Tesla", model: "Model 3", kwhPerMile: 0.2398 },
  { year: 2019, make: "Tesla", model: "Model 3", kwhPerMile: 0.2895 },
  { year: 2018, make: "Tesla", model: "Model 3", kwhPerMile: 0.2895 },
  { year: 2017, make: "Tesla", model: "Model 3", kwhPerMile: 0.2683 },
  { year: 2026, make: "Tesla", model: "Model S", kwhPerMile: 0.2713 },
  { year: 2025, make: "Tesla", model: "Model S", kwhPerMile: 0.2713 },
  { year: 2024, make: "Tesla", model: "Model S", kwhPerMile: 0.277 },
  { year: 2023, make: "Tesla", model: "Model S", kwhPerMile: 0.2818 },
  { year: 2022, make: "Tesla", model: "Model S", kwhPerMile: 0.2818 },
  { year: 2021, make: "Tesla", model: "Model S", kwhPerMile: 0.2818 },
  { year: 2020, make: "Tesla", model: "Model S", kwhPerMile: 0.289 },
  { year: 2019, make: "Tesla", model: "Model S", kwhPerMile: 0.3027 },
  { year: 2018, make: "Tesla", model: "Model S", kwhPerMile: 0.3262 },
  { year: 2017, make: "Tesla", model: "Model S", kwhPerMile: 0.32 },
  { year: 2016, make: "Tesla", model: "Model S", kwhPerMile: 0.33 },
  { year: 2026, make: "Tesla", model: "Model X", kwhPerMile: 0.322 },
  { year: 2025, make: "Tesla", model: "Model X", kwhPerMile: 0.3425 },
  { year: 2024, make: "Tesla", model: "Model X", kwhPerMile: 0.3361 },
  { year: 2023, make: "Tesla", model: "Model X", kwhPerMile: 0.3308 },
  { year: 2022, make: "Tesla", model: "Model X", kwhPerMile: 0.3308 },
  { year: 2021, make: "Tesla", model: "Model X", kwhPerMile: 0.32 },
  { year: 2020, make: "Tesla", model: "Model X", kwhPerMile: 0.3216 },
  { year: 2019, make: "Tesla", model: "Model X", kwhPerMile: 0.3503 },
  { year: 2018, make: "Tesla", model: "Model X", kwhPerMile: 0.3623 },
  { year: 2017, make: "Tesla", model: "Model X", kwhPerMile: 0.36 },
  { year: 2016, make: "Tesla", model: "Model X", kwhPerMile: 0.36 },
  { year: 2026, make: "Tesla", model: "Model Y", kwhPerMile: 0.2435 },
  { year: 2025, make: "Tesla", model: "Model Y", kwhPerMile: 0.2686 },
  { year: 2024, make: "Tesla", model: "Model Y", kwhPerMile: 0.2801 },
  { year: 2023, make: "Tesla", model: "Model Y", kwhPerMile: 0.2751 },
  { year: 2022, make: "Tesla", model: "Model Y", kwhPerMile: 0.2603 },
  { year: 2021, make: "Tesla", model: "Model Y", kwhPerMile: 0.2603 },
  { year: 2020, make: "Tesla", model: "Model Y", kwhPerMile: 0.2786 },
  { year: 2026, make: "Toyota", model: "bZ", kwhPerMile: 0.255 },
  { year: 2025, make: "Toyota", model: "bZ4X", kwhPerMile: 0.2832 },
  { year: 2024, make: "Toyota", model: "bZ4X", kwhPerMile: 0.2832 },
  { year: 2023, make: "Toyota", model: "bZ4X", kwhPerMile: 0.2832 },
  { year: 2026, make: "Toyota", model: "C-HR (electric)", kwhPerMile: 0.29 },
  { year: 2025, make: "Vinfast", model: "VF 6", kwhPerMile: 0.3958 },
  { year: 2025, make: "Vinfast", model: "VF 7", kwhPerMile: 0.4437 },
  { year: 2025, make: "Vinfast", model: "VF 8", kwhPerMile: 0.4429 },
  { year: 2023, make: "Vinfast", model: "VF 8", kwhPerMile: 0.3862 },
  { year: 2025, make: "Vinfast", model: "VF 9", kwhPerMile: 0.4978 },
  { year: 2024, make: "Vinfast", model: "VF 9", kwhPerMile: 0.4489 },
  { year: 2019, make: "Volkswagen", model: "Golf/GTI (electric)", kwhPerMile: 0.2842 },
  { year: 2018, make: "Volkswagen", model: "Golf/GTI (electric)", kwhPerMile: 0.2842 },
  { year: 2017, make: "Volkswagen", model: "Golf/GTI (electric)", kwhPerMile: 0.2842 },
  { year: 2016, make: "Volkswagen", model: "Golf/GTI (electric)", kwhPerMile: 0.2918 },
  { year: 2025, make: "Volkswagen", model: "ID. Buzz", kwhPerMile: 0.4077 },
  { year: 2026, make: "Volkswagen", model: "ID.4", kwhPerMile: 0.2978 },
  { year: 2025, make: "Volkswagen", model: "ID.4", kwhPerMile: 0.316 },
  { year: 2024, make: "Volkswagen", model: "ID.4", kwhPerMile: 0.3156 },
  { year: 2023, make: "Volkswagen", model: "ID.4", kwhPerMile: 0.3148 },
  { year: 2022, make: "Volkswagen", model: "ID.4", kwhPerMile: 0.32 },
  { year: 2021, make: "Volkswagen", model: "ID.4", kwhPerMile: 0.35 },
  { year: 2024, make: "Volvo", model: "C40", kwhPerMile: 0.315 },
  { year: 2023, make: "Volvo", model: "C40", kwhPerMile: 0.3852 },
  { year: 2022, make: "Volvo", model: "C40", kwhPerMile: 0.3852 },
  { year: 2026, make: "Volvo", model: "EC40", kwhPerMile: 0.3168 },
  { year: 2025, make: "Volvo", model: "EC40", kwhPerMile: 0.3168 },
  { year: 2026, make: "Volvo", model: "EX30", kwhPerMile: 0.2917 },
  { year: 2025, make: "Volvo", model: "EX30", kwhPerMile: 0.2917 },
  { year: 2026, make: "Volvo", model: "EX40", kwhPerMile: 0.317 },
  { year: 2025, make: "Volvo", model: "EX40", kwhPerMile: 0.317 },
  { year: 2026, make: "Volvo", model: "EX90", kwhPerMile: 0.3681 },
  { year: 2025, make: "Volvo", model: "EX90", kwhPerMile: 0.4003 },
  { year: 2024, make: "Volvo", model: "XC40 (electric)", kwhPerMile: 0.3169 },
  { year: 2023, make: "Volvo", model: "XC40 (electric)", kwhPerMile: 0.3944 },
  { year: 2022, make: "Volvo", model: "XC40 (electric)", kwhPerMile: 0.3944 },
  { year: 2021, make: "Volvo", model: "XC40 (electric)", kwhPerMile: 0.4281 },
];
const MONTH_DAYS = 30;
const WEEK_DAYS = 7;

function parseNum(s: string): number {
  const t = String(s ?? "").trim().replace(/[$,\s]/g, "").replace(/\/?(gallons?|gal)$/i, "");
  if (!/^\d*\.?\d+$/.test(t)) return 0;
  const n = parseFloat(t);
  return isFinite(n) && n > 0 ? n : 0;
}
function findCar(year: number, make: string, model: string): SampleCar | null {
  const k = (s: string) => s.trim().toLowerCase();
  return SAMPLE_CARS.find((c: SampleCar) => c.year === year && k(c.make) === k(make) && k(c.model) === k(model)) ?? null;
}
// m: maintenance per mile from YourMechanic odometer brackets, used as-is with no scaling (decided by Thomas, Dec 8, 2026).
// Source: YourMechanic, "How Much Do Car Maintenance Costs Increase with Mileage?" (Maddy Martin, 2016), cost per 25,000-mile band:
//   https://www.yourmechanic.com/article/how-much-do-maintenance-costs-increase-by-mileage-by-maddy-martin
//   0–25k $1,400, 25–50k $2,200 → 0–50k $3,600 ÷ 50,000 = 7.2¢/mi
//   50–75k $3,000, 75–100k $3,900 → 50–100k $6,900 ÷ 50,000 = 13.8¢/mi
//   100–125k $4,100, 125–150k $4,400 → 100–150k $8,500 ÷ 50,000 = 17.0¢/mi
//   150–175k $4,800, 175–200k $5,000 → 150k+ $9,800 ÷ 50,000 = 19.6¢/mi
// Plain steps, no interpolation. A bracket boundary belongs to the lower bracket (exactly 50,000 → 7.2¢).
// The odometer reading is required for own/finance cars: no reading (0 or invalid) gives no bracket and m stays 0, with no fallback to 0–50k. No Edmunds total cost to own, no age curve and no annual-mileage assumption.
const MAINT_BRACKETS: { upTo: number; perMile: number; label: string }[] = [
  { upTo: 50000, perMile: 0.072, label: "0–50k mi" },
  { upTo: 100000, perMile: 0.138, label: "50–100k mi" },
  { upTo: 150000, perMile: 0.17, label: "100–150k mi" },
  { upTo: Infinity, perMile: 0.196, label: "150k+ mi" },
];
function maintBracket(odometer: number): { upTo: number; perMile: number; label: string } | null {
  if (!(odometer > 0)) return null;
  return MAINT_BRACKETS.find((b) => odometer <= b.upTo) ?? MAINT_BRACKETS[MAINT_BRACKETS.length - 1];
}
function maintPerMile(odometer: number): number {
  const b = maintBracket(odometer);
  return b ? b.perMile : 0;
}
// Electric: g ($/mile) = (¢/kWh ÷ 100) × kWh/mile
function electricPerMile(centsPerKwh: number, kwhPerMile: number): number {
  return centsPerKwh > 0 && kwhPerMile > 0 ? (centsPerKwh / 100) * kwhPerMile : 0;
}
// Promotions (optional, default 0). Effective $g = $g − gas discount (cents per gallon ÷ 100), never below 0.
function effectiveGasPrice(gasPrice: number, discountCents: number): number {
  return gasPrice > 0 ? Math.max(gasPrice - discountCents / 100, 0) : 0;
}
// Promo or bonus in dollars (peak pay, quest, promo-code credit) adds to the offer payout for both readouts.
function payoutWithPromo(payout: number, promo: number): number {
  return payout + promo;
}
function gasPerMile(gasPrice: number, mpg: number): number {
  return gasPrice > 0 && mpg > 0 ? gasPrice / mpg : 0;
}
function costPerMile(m: number, g: number): number {
  return m + g;
}
function rentalDays(months: number, weeks: number, days: number): number {
  return months * MONTH_DAYS + weeks * WEEK_DAYS + days;
}
function rentPerDay(total: number, days: number): number {
  return total > 0 && days > 0 ? total / days : 0;
}
function weeklyHours(hrsPerDay: number, daysPerWeek: number): number {
  return hrsPerDay * daysPerWeek;
}
// h: hours per day. Typed w with no days entered is spread over 7 days.
function hoursPerDay(hrsPerDay: number, daysPerWeek: number, weeklyTyped: number): number {
  if (hrsPerDay > 0) return hrsPerDay;
  if (weeklyTyped > 0) return weeklyTyped / (daysPerWeek > 0 ? daysPerWeek : WEEK_DAYS);
  return 0;
}
// Vehicle cost per day: r for rent; m × miles per day for own or finance.
function vehicleCostPerDay(branch: "own" | "rent", r: number, m: number, milesPerDay: number): number {
  return branch === "rent" ? r : m * milesPerDay;
}
function dailyOverhead(vehicleDay: number, g: number, milesPerDay: number): number {
  return vehicleDay + g * milesPerDay;
}
// o = (vehicle cost per day + g × miles per day) ÷ h
function overheadPerHour(vehicleDay: number, g: number, milesPerDay: number, h: number): number {
  return h > 0 ? dailyOverhead(vehicleDay, g, milesPerDay) / h : 0;
}
function overheadPerHourWeekly(weeklyVehicleCost: number, g: number, weeklyMiles: number, w: number): number {
  return w > 0 ? (weeklyVehicleCost + g * weeklyMiles) / w : 0;
}
// Per-mile pay = payout ÷ miles − g (gas only; shares nothing with the per-hour readout except g)
function perMilePay(payout: number, miles: number, g: number): number | null {
  return payout > 0 && miles > 0 ? payout / miles - g : null;
}
// Per-hour pay = payout ÷ job hours − o
function perHourPay(payout: number, minutes: number, o: number): number | null {
  return payout > 0 && minutes > 0 ? payout / (minutes / 60) - o : null;
}

// Per job type: average minutes over `runs` completed runs, and average miles over `mileRuns` runs that have odometer miles.
type RunAvg = { type: string; runs: number; avgMin: number; mileRuns: number; avgMiles: number };
// EXAMPLE DATA: rolling averages per job type (no odometer miles yet).
const SAMPLE_RUNS: RunAvg[] = [
  { type: "Roadie", runs: 12, avgMin: 48, mileRuns: 0, avgMiles: 0 },
  { type: "DoorDash", runs: 30, avgMin: 26, mileRuns: 0, avgMiles: 0 },
  { type: "Favor", runs: 18, avgMin: 41, mileRuns: 0, avgMiles: 0 },
  { type: "Amazon Flex", runs: 5, avgMin: 210, mileRuns: 0, avgMiles: 0 },
];
function addRun(list: RunAvg[], type: string, minutes: number, gigMiles: number | null = null): RunAvg[] {
  const hasMiles = gigMiles !== null && gigMiles >= 0;
  if (!(minutes > 0)) return list;
  const hit = list.find((r: RunAvg) => r.type === type);
  if (!hit) return [...list, { type, runs: 1, avgMin: minutes, mileRuns: hasMiles ? 1 : 0, avgMiles: hasMiles ? (gigMiles as number) : 0 }];
  return list.map((r: RunAvg) => {
    if (r.type !== type) return r;
    const mileRuns = r.mileRuns + (hasMiles ? 1 : 0);
    const avgMiles = hasMiles ? (r.avgMiles * r.mileRuns + (gigMiles as number)) / mileRuns : r.avgMiles;
    return { type, runs: r.runs + 1, avgMin: (r.avgMin * r.runs + minutes) / (r.runs + 1), mileRuns, avgMiles };
  });
}
function avgMinutesFor(list: RunAvg[], type: string): number {
  const hit = list.find((r: RunAvg) => r.type === type);
  return hit ? hit.avgMin : 0;
}

type Timer = { id: number; gig: string; type: string; startedAt: number; startOdo: number | null; metAtPickup: boolean; status: "open" | "closed" | "stale"; closedAt: number | null; endOdo: number | null; miles: number | null };
type Loop = { timers: Timer[]; nextId: number; pickId: number | null; adFreeUntil: number | null; closeError: string | null };
type LoopAction =
  | { kind: "activate"; gig: string; type: string; now: number; odo: number | null }
  | { kind: "met"; id: number }
  | { kind: "pick"; id: number }
  | { kind: "cancelPick" }
  | { kind: "closePhoto"; now: number; odo: number | null }
  | { kind: "nextGig"; gig: string; type: string; now: number };
const LOOP_START: Loop = { timers: [], nextId: 1, pickId: null, adFreeUntil: null, closeError: null };

// A completed odometer start/end pair removes ads until the end of that calendar day (local midnight, exclusive).
function endOfDay(now: number): number {
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0).getTime();
}
function isAdFree(until: number | null, now: number): boolean {
  return until !== null && now < until;
}
const ACTIVATE_NOTICE = "Snap your odometer at the start and end of a gig to remove ads for the day. You only need to do it once per day. Doing it more often improves the accuracy of your numbers over time.";
// Done list: open timers where the driver met up at the pickup spot (read from the screenshot).
function doneList(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "open" && t.metAtPickup);
}
// Gig miles = closing odometer − starting odometer; null when either reading is missing or the closing reading is lower.
function gigMilesFromOdo(start: number | null, end: number | null): number | null {
  if (start === null || end === null || end < start) return null;
  return end - start;
}
function photoPairs(s: Loop): Timer[] {
  return s.timers.filter((t: Timer) => t.status === "closed" && t.miles !== null);
}
function newTimer(s: Loop, gig: string, type: string, now: number, odo: number | null): Timer {
  return { id: s.nextId, gig, type, startedAt: now, startOdo: odo, metAtPickup: false, status: "open", closedAt: null, endOdo: null, miles: null };
}
function loopReduce(s: Loop, a: LoopAction): Loop {
  if (a.kind === "activate") {
    // A start reading alone doesn't earn ad-free; the pair has to be completed at close-out.
    return { ...s, timers: [...s.timers, newTimer(s, a.gig, a.type, a.now, a.odo)], nextId: s.nextId + 1, closeError: null };
  }
  if (a.kind === "met") {
    return { ...s, timers: s.timers.map((t: Timer) => (t.id === a.id ? { ...t, metAtPickup: true } : t)) };
  }
  if (a.kind === "pick") {
    return doneList(s).some((t: Timer) => t.id === a.id) ? { ...s, pickId: a.id } : s;
  }
  if (a.kind === "cancelPick") return { ...s, pickId: null, closeError: null };
  if (a.kind === "closePhoto") {
    if (s.pickId === null) return s;
    const id = s.pickId;
    const t0 = s.timers.find((t: Timer) => t.id === id)!;
    if (a.odo === null) return { ...s, closeError: "Enter the closing odometer reading." };
    if (t0.startOdo !== null && a.odo < t0.startOdo) return { ...s, closeError: `Closing odometer ${a.odo} is lower than the starting ${t0.startOdo}. Check the photo.` };
    const miles = gigMilesFromOdo(t0.startOdo, a.odo);
    return { ...s, pickId: null, closeError: null, adFreeUntil: miles !== null ? endOfDay(a.now) : s.adFreeUntil, timers: s.timers.map((t: Timer) => (t.id === id ? { ...t, status: "closed", closedAt: a.now, endOdo: a.odo, miles } : t)) };
  }
  // nextGig: open timers whose Done tap was skipped go stale (no closing odometer photo, left out of the miles data); the next gig's timer starts on its own.
  const aged: Timer[] = s.timers.map((t: Timer) => (t.status === "open" ? { ...t, status: "stale" } : t));
  return { ...s, pickId: null, closeError: null, timers: [...aged, newTimer(s, a.gig, a.type, a.now, null)], nextId: s.nextId + 1 };
}

const DISCLAIMER_INTRO = "These apply only to the per-hour cost estimate, which becomes overhead in the main equation.";
const DISCLAIMER_LINES: string[] = [
  "Assumes a full-time job",
  "No maintenance costs",
  "Personal use of the car not counted",
  "Gig and delivery driving use",
  "Working exactly the hours entered (more hours = lower overhead per hour)",
];
const DISCLAIMER_FOOTER = "This hourly rate undersells by an amount that can't be measured, since upkeep is covered in the daily rental number.";

type FlowNode = { id: string; label: string; role: "pick" | "input" | "derived" | "promo" };
type FlowEdge = { from: string; to: string };
const FLOW: { own: { nodes: FlowNode[]; edges: FlowEdge[] }; rent: { nodes: FlowNode[]; edges: FlowEdge[] } } = {
  own: {
    nodes: [
      { id: "pick", label: "Own or Finance", role: "pick" },
      { id: "car", label: "Make, model, year, odometer", role: "input" },
      { id: "m", label: "m", role: "derived" },
      { id: "mpg", label: "mpg", role: "derived" },
      { id: "gas", label: "$g /gallon", role: "input" },
      { id: "disc", label: "Gas discount ¢/gallon", role: "promo" },
      { id: "kwh", label: "Electricity ¢/kWh", role: "input" },
      { id: "cons", label: "Consumption kWh/mile", role: "derived" },
      { id: "g", label: "g = ($g − discount) ÷ mpg, or ¢/kWh ÷ 100 × kWh/mile", role: "derived" },
      { id: "c", label: "c = m + g", role: "derived" },
      { id: "payout", label: "Payout $", role: "input" },
      { id: "promo", label: "Promo or bonus $", role: "promo" },
      { id: "miles", label: "Miles per day", role: "input" },
      { id: "hours", label: "Hours per week", role: "input" },
      { id: "h", label: "h", role: "derived" },
      { id: "o", label: "o = (m × miles + g × miles) ÷ h", role: "derived" },
      { id: "timing", label: "Job timing", role: "input" },
      { id: "offer", label: "Offer readouts", role: "derived" },
    ],
    edges: [
      { from: "pick", to: "car" }, { from: "car", to: "m" }, { from: "car", to: "mpg" }, { from: "car", to: "cons" },
      { from: "gas", to: "g" }, { from: "disc", to: "gas" }, { from: "mpg", to: "g" }, { from: "kwh", to: "g" }, { from: "cons", to: "g" }, { from: "m", to: "c" }, { from: "g", to: "c" },
      { from: "hours", to: "h" }, { from: "c", to: "o" }, { from: "miles", to: "o" }, { from: "h", to: "o" },
      { from: "g", to: "offer" }, { from: "o", to: "offer" }, { from: "timing", to: "offer" },
      { from: "payout", to: "offer" }, { from: "promo", to: "payout" },
    ],
  },
  rent: {
    nodes: [
      { id: "pick", label: "Rent or Lease", role: "pick" },
      { id: "car", label: "Make, model, year, odometer", role: "input" },
      { id: "gas", label: "$g /gallon", role: "input" },
      { id: "disc", label: "Gas discount ¢/gallon", role: "promo" },
      { id: "mpg", label: "mpg", role: "derived" },
      { id: "kwh", label: "Electricity ¢/kWh", role: "input" },
      { id: "cons", label: "Consumption kWh/mile", role: "derived" },
      { id: "g", label: "g = ($g − discount) ÷ mpg, or ¢/kWh ÷ 100 × kWh/mile", role: "derived" },
      { id: "payout", label: "Payout $", role: "input" },
      { id: "promo", label: "Promo or bonus $", role: "promo" },
      { id: "cost", label: "Total cost over months, weeks, days", role: "input" },
      { id: "r", label: "r = total ÷ days", role: "derived" },
      { id: "hours", label: "Hours per week", role: "input" },
      { id: "h", label: "h", role: "derived" },
      { id: "miles", label: "Miles per day", role: "input" },
      { id: "o", label: "o = (r + g × miles) ÷ h", role: "derived" },
      { id: "timing", label: "Job timing", role: "input" },
      { id: "offer", label: "Offer readouts", role: "derived" },
    ],
    edges: [
      { from: "pick", to: "car" }, { from: "disc", to: "gas" }, { from: "car", to: "mpg" }, { from: "car", to: "cons" }, { from: "gas", to: "g" }, { from: "mpg", to: "g" }, { from: "kwh", to: "g" }, { from: "cons", to: "g" },
      { from: "payout", to: "offer" }, { from: "promo", to: "payout" },
      { from: "cost", to: "r" }, { from: "hours", to: "h" },
      { from: "r", to: "o" }, { from: "g", to: "o" }, { from: "miles", to: "o" }, { from: "h", to: "o" },
      { from: "g", to: "offer" }, { from: "o", to: "offer" }, { from: "timing", to: "offer" },
    ],
  },
};
// Car picker cascade: one list of every car, gas (SAMPLE_CARS) and electric (EV_CARS) together.
// Step 1 Make (type-in auto-suggest or dropdown), step 2 Model (that make only), step 3 Year (only years with data) + Odometer (optional, six digits).
type CatalogCar = { year: number; make: string; model: string; electric: boolean; mpg: number | null; tco5: number | null; fuel5: number | null; kwhPerMile: number | null };
const CAR_CATALOG: CatalogCar[] = [
  ...SAMPLE_CARS.map((c: SampleCar) => ({ year: c.year, make: c.make, model: c.model, electric: false, mpg: c.mpg, tco5: c.tco5, fuel5: c.fuel5, kwhPerMile: null })),
  ...EV_CARS.map((c: EvCar) => ({ year: c.year, make: c.make, model: c.model, electric: true, mpg: null, tco5: null, fuel5: null, kwhPerMile: c.kwhPerMile })),
];
const normKey = (s: string) => s.trim().toLowerCase();
function carMakes(): string[] {
  return Array.from(new Set(CAR_CATALOG.map((c: CatalogCar) => c.make))).sort();
}
function carModels(make: string): string[] {
  return Array.from(new Set(CAR_CATALOG.filter((c: CatalogCar) => normKey(c.make) === normKey(make)).map((c: CatalogCar) => c.model))).sort();
}
function carYears(make: string, model: string): string[] {
  return Array.from(new Set(CAR_CATALOG.filter((c: CatalogCar) => normKey(c.make) === normKey(make) && normKey(c.model) === normKey(model)).map((c: CatalogCar) => String(c.year)))).sort().reverse();
}
// Typed text only counts once it matches a listed option (case-insensitive); returns the listed spelling, or "" if no match.
function matchOption(typed: string, options: string[]): string {
  const hit = options.find((o: string) => normKey(o) === normKey(typed));
  return hit ?? "";
}
function findCatalogCar(year: number, make: string, model: string): CatalogCar | null {
  return CAR_CATALOG.find((c: CatalogCar) => c.year === year && normKey(c.make) === normKey(make) && normKey(c.model) === normKey(model)) ?? null;
}
// Variant options per make|model|year from EPA fueleconomy.gov vehicles.csv (downloaded 2026-11-20): one option per distinct combined mpg. Built by giggity/variants/build_variants.py.
// VARIANT_WORDS: shared text table. VARIANT_DEFS: "powertrain,trim,engine,drive,extra,transmission (word ids),city,hwy,comb,kWh per mile (EVs)". VARIANT_LISTS: comma-separated def ids. VARIANT_INDEX: "make|model" -> "listId:year,year;listId:year".
const VARIANT_WORDS: string[] = ["","1.5L 4-cyl turbo","FWD","premium gas","CVT","AWD","2.4L 4-cyl","Auto 8-spd","A-Spec","Manual 6-spd","2L 4-cyl turbo","3.5L 6-cyl","Auto 9-spd","A-SPEC","Auto 10-spd","Type-S","3L 6-cyl turbo","Hybrid","3L 6-cyl","Auto 7-spd","3.5L 6-cyl turbo","Auto 6-spd","4WD","Type-S Perf Tire","Electric","RWD","Auto 1-spd","Type S","1.8L 4-cyl turbo","2.9L 6-cyl turbo","Cabriolet","quattro","Cabriolet quattro","premium gas flex-fuel","Ultra","allroad quattro","S line quattro","S-Line quattro","Sportback quattro","Sportback S line quattro","Coupe quattro","Sportback S-Line quattro","Diesel","3L 6-cyl supercharged","Sedan","Allroad","Allroad quattro","Plug-in hybrid","TFSI e quattro","L","4L 8-cyl turbo","6.3L 12-cyl","L quattro","S-line quattro","S-Line","Sportback","Q4 40 e-tron","Q4 55 e-tron quattro","Q4 Sportback 55 e-tron quattro","Q4 Sportback 50 e-tron quattro","Q4 50 e-tron quattro","Q4 45 e-tron","Sportback TFSI quattro","TFSI quattro","Sportback S-line quattro","ultra","Q6 Sportback e-tron quattro (19 inch wheels)","(19 inch wheels)","quattro (19 inch wheels)","Q6 Sportback e-tron quattro (20 inch wheels)","(20 inch wheels)","quattro (20 inch wheels)","Q8 Sportback e-tron quattro","Auto 2-spd","Q8 Sportback e-tron ultra quattro","Q8 Sportback e-tron quattro (20 inch wheels)","Q8 Sportback e-tron quattro (21 inch wheels)","quattro (21 inch wheels)","5.2L 10-cyl","Spyder","Coupe","GT","Spyder quattro","2.5L 5-cyl turbo","3","5","5 Sportback","5 Coupe","6 Avant","7","Performance","GT Performance","GT (20 inch wheels)","GT (21 inch wheels)","Sport Sedan","2.9L 6-cyl","SQ6 Sportback e-tron","SQ8 Sportback e-tron (20 inch wheels)","(21/22 inch wheels)","SQ8 Sportback e-tron (21/22 inch wheels)","Roadster quattro","RS","Roadster","Sportback (20 inch wheels)","(20in wheels)","Sportback (21/22 inch wheels)","228i Convertible","228i xDrive","228i","228i xDrive Convertible","M235i Convertible","M235i","M235i xDrive Convertible","M235i xDrive","230i Coupe","230i Convertible","230i xDrive Coupe","230i xDrive Convertible","M240i Convertible","M240i Coupe","M240i xDrive Convertible","M240i xDrive Coupe","228i xDrive Gran Coupe","228i Gran Coupe","M235i xDrive Gran Coupe","228 xDrive Gran Coupe","M235 xDrive Gran Coupe","228 Gran Coupe","328d","328d xDrive Sports Wagon","328d xDrive","320i","320i xDrive","328i","328i xDrive Gran Turismo","328i xDrive Sports Wagon","328i xDrive","340i xDrive","340i","335i xDrive Gran Turismo","330i","330i xDrive Gran Turismo","330i xDrive Sports Wagon","330i xDrive","340i xDrive Gran Turismo","330i Sedan","330i xDrive Sedan","330e","330e xDrive","330e Sedan","M340i Sedan","M340i xDrive Sedan","330e xDrive Sedan","3L 4-cyl turbo","428i Convertible","428i Coupe","428i Gran Coupe","428i xDrive Coupe","428i xDrive Gran Coupe","428i xDrive Convertible","435i Coupe","435i Gran Coupe","435i Convertible","435i xDrive Convertible","435i xDrive Coupe","435i xDrive Gran Coupe","430i Convertible","430i Coupe","430i Gran Coupe","430i xDrive Convertible","430i xDrive Coupe","430i xDrive Gran Coupe","440i Coupe","440i Gran Coupe","440i xDrive Coupe","440i xDrive Gran Coupe","440i Convertible","440i xDrive Convertible","M440i Convertible","M440i Coupe","M440i xDrive Convertible","M440i xDrive Coupe","M440i xDrive Gran Coupe","M440i Gran Coupe","535d xDrive","535d","528i","528i xDrive","535i xDrive","535i","535i Gran Turismo","535i xDrive Gran Turismo","550i","4.4L 8-cyl turbo","550i xDrive","530i xDrive","530i","540i","540i xDrive","550i xDrive Gran Turismo","540d xDrive","530i Sedan","530i xDrive Sedan","M550i xDrive Sedan","ActiveHybrid 5","530e","530e xDrive","540i Sedan","530e Sedan","540i xDrive Sedan","530e xDrive Sedan","550e xDrive Sedan","640i Coupe","640i Convertible","640i Gran Coupe","640i xDrive Convertible","640i xDrive Coupe","640i xDrive Gran Coupe","650i Convertible","650i Coupe","650i Gran Coupe","650i xDrive Coupe","650i xDrive Convertible","650i xDrive Gran Coupe","Alpina B6 Gran Coupe xDrive","Alpina B6 xDrive Gran Coupe","640i xDrive Gran Turismo","740i","750i","750i xDrive","740i xDrive","Alpina B7 xDrive","M760i xDrive","6.6L 12-cyl turbo","Alpina B7","740i Sedan","740i xDrive Sedan","750i xDrive Sedan","M760i xDrive Sedan","760i xDrive Sedan","750e xDrive Sedan","M850i xDrive Convertible","M850i xDrive Coupe","840i Convertible","840i Coupe","840i Gran Coupe","840i xDrive Convertible","840i xDrive Coupe","840i xDrive Gran Coupe","Alpina B8 Gran Coupe","M850i xDrive Gran Coupe","2","xDrive28i","sDrive28i","M35i","xDrive28d","sDrive 28i","xDrive35i","xDrive30i","M40i","sDrive30i","M Competition","M","M50i xDrive","xDrive30","M50","xDrive35d","sDrive35i","xDrive50i","xDrive 35d","xDrive40i","sDrive40i","M50i","xDrive45e","M60i xDrive","xDrive50e","X5 M","X6 M","Alpina XB7","sDrive35is","BEV","BEV (60 Amp-hour battery)","BEV (94 Amp-hour battery)","(94Ah)","s (94Ah)","s","eDrive40 Gran Coupe (18 inch wheels)","eDrive40 Gran Coupe (19 inch wheels)","M50 Gran Coupe (19 inch wheels)","M50 Gran Coupe (20 inch wheels)","eDrive35 Gran Coupe (18 inch Wheels)","eDrive35 Gran Coupe (19 inch Wheels)","eDrive40 Gran Coupe (19 inch Wheels)","eDrive40 Gran Coupe (18 inch Wheels)","xDrive40 Gran Coupe (18 inch Wheels)","xDrive40 Gran Coupe (19 inch Wheels)","M60 xDrive Gran Coupe (19 inch Wheels)","M60 xDrive Gran Coupe (20 inch Wheels)","eDrive40 Sedan (19 inch Wheels)","eDrive40 Sedan (20 inch Wheels)","eDrive40 Sedan (21 inch Wheels)","M60 xDrive Sedan (19 inch Wheels)","M60 xDrive Sedan (20 inch Wheels)","M60 xDrive Sedan (21 inch Wheels)","xDrive40 Sedan (19 inch Wheels)","xDrive40 Sedan (20 inch Wheels)","xDrive40 Sedan (21 inch Wheels)","xDrive60 Sedan (19 inch wheels)","xDrive60 Sedan (21 inch wheels)","xDrive60 Sedan (20 inch wheels)","eDrive50 Sedan (19 inch Wheels)","eDrive50 Sedan (21 inch Wheels)","eDrive50 Sedan (20 inch Wheels)","M70 xDrive Sedan (21 inch Wheels)","M70 xDrive Sedan (20 inch Wheels)","xDrive60 Sedan (21inch wheels)","xDrive60 Sedan (19 inch Wheels)","xDrive60 Sedan (21 inch Wheels)","xDrive60 Sedan (20 inch Wheels)","xDrive50 (20 inch wheels)","xDrive50 (22 inch wheels)","xDrive50 (21 inch wheels)","M60 (22 inch wheels)","M60 (21 inch wheels)","xDrive40 (20 inch Wheels)","xDrive40 (21 inch Wheels)","xDrive40 (22 inch Wheels)","M60 (21 inch Wheels)","M60 (22 inch Wheels)","xDrive60 (20 inch Wheels)","xDrive45 (20 inch Wheels)","xDrive60 (21 inch Wheels)","xDrive45 (21 inch Wheels)","xDrive60 (22 inch Wheels)","xDrive45 (23 inch Wheels)","xDrive60 (23 inch Wheels)","xDrive45 (22 inch Wheels)","M70 (21 inch Wheels)","M70 (22 inch Wheels)","M70 (23 inch Wheels)","1.6L 4-cyl turbo","3.6L 6-cyl","2.5L 4-cyl turbo","1.4L 4-cyl turbo","GX","1.3L 3-cyl turbo","Auto","1.2L 3-cyl turbo","flex-fuel","GX FFV","2.5L 4-cyl","FFV","eAssist","TourX","3.6L 6-cyl turbo","-V","2.7L 4-cyl turbo","V","6.2L 8-cyl supercharged","4.2L 8-cyl turbo","6.2L 8-cyl","(11 kW Charger)","(19 kW Charger)","PAWD","PAWD V SERIES (11 kW Charger)","PAWD V SERIES (19 kW Charger)","V SERIES 11 kW Charger","V SERIES 19 kW charger","Hearse","Limo","22 inch tire","SS","2L 4-cyl","2.8L 4-cyl turbo","Cab Chassis","ZR2","Mud Terrain Tires","ZR2 Bison","Manual 7-spd","Z06","ZR1","5.5L 8-cyl","Z06 Carbon Aero","5.5L 8-cyl turbo","E-RAY","E-Ray","ZR1X","Premier","Limited Eco","Limited","1.8L 4-cyl","Hatchback","Premier Hatchback","Express 2500 Passenger","6L 8-cyl","Express 3500 Passenger","CNG","Bi-Fuel (CNG)","C15","4.3L 6-cyl","5.3L 8-cyl","K15","C15 Cab Chassis","K15 Cab Chassis","C10","K10","C10 XFE","C10 Cab Chassis","K10 TrailBoss","LD C15","LD K15","K10 Cab Chassis","TrailBoss","(with Sport Mode)","Mud Terrain Tires (Sport/off road)","ZR2 (Sport/Off Road)","4M","(with Sport Mode) M6","(Flex Fuel)","Mud Terrain Tires (with Sport Mode)","Mud Terrain Tires 4M","Mud Terrain Tires FFV","Mud Terrain Tires (Sport Mode)","5WT (11 kW Charger)","5WT (19 kW Charger)","8WT","2WT","Ext Range WT","Ext Range (11kW Charger)","Max Range WT (19kW Charger)","Std Range WT (11kW Charger)","Std Range (11kW Charger)","Ext Range (19kW Charger)","15","Manual 5-spd","5 RS","1.4L 4-cyl","ACTIV","C1500","K1500","5.7L 8-cyl","midgrade gas","6.4L 8-cyl","SRT8","SRT","Widebody","SRT Widebody","SRT Demon 170","R/T","Scat Pack","2-Dr Daytona R/T 20in Nexen","2-Dr Daytona R/T 18in","2-Dr Daytona R/T 20in Goodyear","2-Dr Daytona Scat Pack Track Pack A/S","2-Dr Daytona Scat Pack Track Pack","Daytona R/T 255/45R20","Daytona R/T 305/35ZR20","Daytona Scat Pack 305/35ZR20","Daytona R/T 245/55ZR18","Daytona R/T 275/40R20","Daytona Scat Pack 325/35ZR20 Rear A/S","Daytona Scat Pack 325/35ZR20 Rear","Aero","1.3L 4-cyl turbo","Auto 4-spd","8.4L 10-cyl","Abarth","X","All Season","Extreme One","Sport 20in","Sport 22in","2.3L 4-cyl turbo","2.7L 6-cyl turbo","Black Diamond","Sasquatch","Badlands","Raptor","Outer Banks","1.5L 3-cyl turbo","Energi","1L 3-cyl turbo","EL","MAX","Timberline","3.3L 6-cyl","Tremor","Platinum","2.7L GVWR>6649 LBS PAYLOAD PACKAGE","Pickup","Pickup FFV","2.7L GVWR>6799 LBS PAYLOAD PACKAGE","3.5L GVWR>7599 LBS PAYLOAD PACKAGE","5L 8-cyl","5.0L FFV GVWR>7599 LBS PAYLOAD PACKAGE","2.7L GVWR>6649 LBS","BASE PAYLOAD LT TIRE","2.7L GVWR>6799 LBS","3.5L GVWR>7599 LBS","FFV BASE PAYLOAD LT TIRE","5.0L FFV GVWR>7599 LBS","RAPTOR","Pickup XL/XLT","FFV BASE PAYLOAD LT","5.0L GVWR>7599 LBS","Pickup Limited","Pickup Tremor","RAPTOR 37","Pickup Tremor FFV","RAPTOR R","5.2L 8-cyl supercharged","Extended Range","PRO Extended Range","ER2","ER1","PRO ER1","SR","SFE","1.6L 4-cyl","ST","Special Service Vehicle","Taxi","Special Service","Lobo","Lariat","Convertible","3.7L 6-cyl","Shelby GT350 Mustang","5.2L 8-cyl","Performance Package","Bullitt","HO Convertible","HO Coupe","Shelby GT500 Mustang","Mach 1","Dark Horse","GTD","Dark Horse SC","California Route 1","Extended","CAL RT 1 ER","LFP","Rally","Incomplete","Van","Wagon","Van FFV","Wagon FFV","Wagon LWB FFV","Wagon LWB","USPS","AT4X","AT4X AEV","SUV","Pickup 2M20","SUV 2M20","Pickup MT Tires","SUV MT Tires","Pickup MT Tires 2M20","SUV MT Tires 2M20","Pickup 2X","SUV 2X","Pickup 3X","SUV 3X","Pickup MT Tires 3X","SUV MT Tires 3X","Pickup MT Tires 2X","SUV MT Tires 2X","Savana 2500 (Passenger)","Savana 3500 (Passenger)","K10 AT4","LTD C15","LTD K15","AT4","with Sport Mode","Mud Terrain Tires with Sport Mode","AT4X with Sport Mode","(Municipal)","Mud Terrain Tires (Municipal)","Denali/AT4","C1500 XL","K1500 XL","XL","3.3L 6-cyl turbo","3.8L 6-cyl","Electrified G80","MHEV","3.5L 6-cyl turbo supercharged","ADVANCE","PERFORMANCE","Standard","Advanced (19 inch Wheels)","Advanced (20 inch Wheels)","(19 inch Wheels)","(4 Mode)","(5 Mode)","Electrified GV70","Electrified GV70 (19 inch Wheels)","Electrified GV70 (20 inch Wheels)","2.0T Sport/Touring","Sport/Touring","SE","Fuel cell","e-FCEV","TrailSport","1.5L 4-cyl","2Dr","4Dr","5Dr","5Dr Sport","Si 2Dr","Si 4Dr","5Dr - Type R","Touring","Trailsport","Touring/Elite/Black","Elite","N","w/Stop-Start","non-ISG","Blue","(Long Range)","(Standard Range)","Long range","Standard range","(20 inch Wheels)","XRT","Robo taxi","(19inch Wheels)","(20inch Wheels)","Long range (18 inch Wheels)","Standard Range","Long range (20 inch Wheels)","(18 inch Wheels)","SX2 1.6T 8AT","Long Range","(17 inch Wheels)","XRT Pro","NX4 OB 2.5 8AT","NX4 OB 2.5T 8AT","Sport","Sport Ultimate","Ultimate","XL Ultimate","Sport Limited","Fuel Cell","Eco","S","S Red Sport","Red Sport","5.6L 8-cyl","2.5L 4-cyl supercharged","(296 Hp)","P250","P300","5L 8-cyl supercharged","30t","SVR","P340 MHEV","P400 MHEV","3L 6-cyl turbo supercharged","S Convertible","S Coupe","R Convertible","R Coupe","SVR Convertible GEN2","SVR Coupe GEN2","SVR Convertible","SVR Coupe","P450 Convertible","P450 Coupe","P450 R-Dynamic Convertible","P450 R-Dynamic Coupe","EV400","EV400 (20 inch tires)","EV400 (22 inch tires)","Sportbrake","3.2L 6-cyl","Active Drive II","Trailhawk","New Compass","EcoDiesel","Rubicon EcoDiesel","Rubic EcoDiesel","TrackHawk","Trackhawk","4xe","WK","MOAB","S (Falken tire)","S (Pirelli tire)","Auto 5-spd","Unlimited","New Wrangler Unlimited","New Wrangler","4dr EcoDiesel","2dr","Rubic 4dr EcoDiesel","4dr","Rubicon 2dr","Rubicon 4dr","4dr 4xe","Long Range (19 inch tires)","Long Range (20 inch tires)","Long Range (19 inch Wheels)","Long Range (20 inch Wheels)","Long Range GT-Line","Koup","FE","4DR w/ DMS","without DMS","EX","SX","SXL","ECO dynamics","Eco dynamics","X-pro","90","110","130","110 MHEV","90 MHEV","130 P300 MHEV","130 P400 MHEV","130 Outbound","110 Trophy MHEV","Sport (286 Hp)","Sport Si4","Sport MHEV","Sport TDV6","TDV6","Evoque","Evoque Convertible","LWB","Velar","Evoque (286 Hp)","SVA","Sport SVR","LWB SVA","Evoque 237HP","Evoque 286HP","Evoque Cabriolet","SV Coupe","Velar P300","Velar P380","New Range Rover LWB","New Range Rover","New Range Rover Sport","Velar P340 MHEV","Velar P400 MHEV","Evoque MHEV","New Range Rover P360 LWB MHEV","New Range Rover P360 MHEV","New Range Rover P400 LWB MHEV","New Range Rover P400 MHEV","Sport P360 MHEV","Sport P400 MHEV","P360 MHEV","New Range Rover Sport P360 MHEV","New Range Rover Sport P400 MHEV","New Range Rover P440","New Range Rover Sport P440","P360 LWB MHEV","P400 LWB MHEV","LWB MHEV","SV LWB MHEV","SV MHEV","Sport SVR MHEV","P550","Sport P460","200h","350","350 F Sport","250","350e (19 inch Wheels)","350e (21 inch Wheels)","500e (19 inch Wheels)","500e (21 inch Wheels)","300h","350h","200t","200t F Sport","F","300","300 F Sport","450h","460","4.6L 8-cyl","550","3.4L 6-cyl turbo","500","500 Convertible","500h","460 L","600h L","570","600","700h","2.4L 4-cyl turbo","450h Plus","350 L","450h L","450e (18 inch Wheels)","450e (20 inch Wheels)","300e (18 inch wheels)","450e (18 inch wheels)","300e (20 inch wheels)","450e (20 inch wheels)","350e (18 inch wheels)","350e (20 inch wheels)","450e (20 inch wheels - 235/50R20)","450e (20 inch wheels - 235/50R20,255/45R20)","550e","550h Plus","200","250h","Coach","Livery","G Touring w/19 inch wheels","Dream R w/19 inch wheels","G Touring w/21 inch wheels","Dream P w/19 inch wheels","Dream R w/21 inch wheels","Dream P w/21 inch wheels","Pure with 19 inch wheels","Touring with 19 inch wheels","G Touring XR with 19 inch wheels","G Touring XR with 20 inch wheels","G Touring XR with 21 inch wheels","Pure with 20 inch wheels","Touring with 20 inch wheels","Touring with 21 inch wheels","GT P with 21 inch wheels","G Touring XR with19 inch wheels","Touring with 21inch wheels","Sapphire","GT w/20F21R wheels (2R)","GT w/20F21R wheels (3R)","GT w/21F22R wheels (2R)","GT w/22F23R wheels (2R)","GT w/21F22R wheels (3R)","GT w/22F23R wheels (3R)","Touring w/20F21R wheels","Dream w/20F21R wheels (3R)","Dream w/21F22R wheels (3R)","Dream w/22F23R wheels (3R)","Cooper Clubman","Cooper S Clubman","Cooper Clubman All4","Cooper S Clubman All4","John Cooper Works Clubman All4","Hardtop 2 door","Hardtop 4 door","S Hardtop 2 door","S Hardtop 4 door","C 2 Door","S 2 Door","S 4 Door","C Convertible","SE Hardtop 2 door","Cooper Countryman","Cooper S Countryman","Cooper S Countryman All4","JCW Countryman All4","Cooper Countryman All4","Cooper SE Countryman All4","S All4","JCW Countryman ALL4","SE ALL4 (18 inch Wheels)","SE ALL4 (19 inch Wheels)","Hardtop","Clubman All4","GP","JCW Convertible","JCW Hardtop 2 Door","JCW 2 Door","Cooper Paceman","Cooper S Paceman","Cooper S Paceman All4","JCW Paceman All4","V6 SQ4","V6","SQ4","Trofeo","3.8L 8-cyl turbo","Modena","4.7L 8-cyl","Folgore","Modena V6","Folgore (20 inch Wheels)","Folgore (21 inch Wheels)","Folgore (19 inch wheels)","Folgore (21 inch wheels)","GTS","Modena V8","SQ4 V6","V8","2.2L 4-cyl turbo","SC","Boost High Power","Boost Low Power","4-Door","5-Door","A220 4matic","A220","AMG A35 4matic","C Coupe","C Roadster","63 4matic Plus","63 S 4matic Plus","R Roadster","Black Series","55 4matic Plus (coupe)","63 4matic Plus (coupe)","63 PRO 4matic Plus (coupe)","53 4matic Plus","43 4matic Plus","43 (coupe)","63 S E Performance (coupe)","63 S E Performance","B250e","C300","C300 4matic","C450 AMG","AMG C63 S","AMG C63","C300 Convertible","C300 Coupe","C300 4matic Convertible","C300 4matic Coupe","AMG C43 4matic Coupe","AMG C43 4matic","AMG C43 4matic Convertible","AMG C63 Convertible","AMG C63 Coupe","AMG C63 S Convertible","AMG C63 S Coupe","AMG C63 S E Performance","CLA250","CLA250 4matic","AMG CLA45 4matic","AMG CLA35 4matic","AMG CLA45 S 4matic","CLA250 Plus with EQ Tech (R22)","CLA350 4matic with EQ Tech","CLA250 Plus with EQ Tech","CLE300 4matic (Coupe)","CLE300 4matic (Convertible)","CLE450 4matic (Convertible)","CLE450 4matic (Coupe)","AMG CLE53 4matic Plus (coupe)","AMG CLE53 4matic Plus (convertible)","CLS400","CLS400 4matic","CLS550 4matic","4.7L 8-cyl turbo","CLS550","AMG CLS63 S 4matic","CLS450 4matic","CLS450","AMG CLS53 4matic Plus","E350 4matic","E350","E400 4matic Coupe","E400 Convertible","E400 Coupe","E400","E350 4matic (wagon)","E400 4matic","E550 4matic","E550 Coupe","E550 Convertible","AMG E63 4matic","AMG E63 S 4matic (wagon)","AMG E63 S 4matic","E300","E300 4matic","AMG E43 4matic","E400 4matic (station wagon)","E400 4matic Convertible","E450 4matic","E450 Convertible","E450 Coupe","E450 4matic (station wagon)","E450 4matic Convertible","E450 4matic Coupe","AMG E63 S 4matic Plus (wagon)","AMG E63 S 4matic Plus","AMG E63 S 4matic Plus (SW)","AMG E53 4matic Plus","AMG E53 4matic Plus Convertible","AMG E53 4matic Plus Coupe","E450 4matic All-Terrain (wagon)","AMG E53 4matic Plus (station wagon)","300 4matic","350 4matic","250 Plus","350 Plus","500 4matic","350 Plus (SUV)","500 4matic (SUV)","350 4matic (SUV)","AMG EQE 4matic Plus (SUV)","AMG EQE 4matic Plus","320 Plus","320 Plus (SUV)","320 4matic","320 4matic (SUV)","450 Plus","580 4matic","AMG EQS 4matic Plus","450 4matic","450 Plus (SUV)","450 4matic (SUV)","580 4matic (SUV)","680 4matic Maybach (SUV)","550 4matic (SUV)","400 4matic (SUV)","AMG G63","G550","AMG G65","6L 12-cyl turbo","G550 4x4 (Special Off-Road Model)","G550 4x4","AMG G 63 4x4 Squared","AMG G63 4x4 Squared","G 580 with EQ Technology","GL450 4matic","GL550 4matic","AMG GL63","GLA250","GLA250 4matic","AMG GLA45 4matic","AMG GLA35 4matic","GLB250 4matic","GLB250","AMG GLB35 4matic","GLC300 4matic","GLC300","GLC300 4matic Coupe","AMG GLC43 4matic Coupe","AMG GLC43 4matic","AMG GLC63 4matic Coupe","AMG GLC63 4matic","AMG GLC63 S 4matic Coupe","AMG GLC63 4matic Plus Coupe","AMG GLC63 4matic Plus","AMG GLC63 S 4matic Plus Coupe","GLC350e 4matic with EQ Tech","AMG GLC63 S E Performance (coupe)","AMG GLC63 S E Performance","GLC300 4matic (coupe)","GLE350 d 4matic","GLE300 d 4matic","2.1L 4-cyl turbo","GLE350","GLE400 4matic","GLE450 AMG Coupe","GLE350 4matic","AMG GLE63 S Coupe","AMG GLE63 S","AMG GLE63","AMG GLE43 4matic Coupe","AMG GLE43 4matic","GLE450 4matic","GLE580 4matic","AMG GLE53 4matic Plus Coupe","AMG GLE53 4matic Plus","AMG GLE63 S 4matic Plus Coupe","AMG GLE63 S 4matic Plus","GLE450e 4matic","GLE450 4matic (coupe)","GLS450 4matic","GLS550 4matic","AMG GLS63","GLS580 4matic","AMG GLS63 4matic Plus","GLS600 4matic Maybach","S 600","S550 4matic","S600","S650 Convertible","Metris (Cargo Van)","Metris (Cargo Van, LWB)","Metris (Passenger Van)","Metris (US Postal Long)","Metris (US Postal)","S550","S550 4matic Coupe","AMG S63 4matic Coupe","AMG S63 4matic","AMG S65 Coupe","AMG S65","S550 Convertible","AMG S63 4matic Convertible","S65 AMG Convertible","S65 AMG Coupe","S450 4matic","S450","S560 4matic Coupe","S560 4matic","S560","S560 Convertible","Maybach S560 4matic","AMG S65 Convertible","Maybach S650","AMG S63 4matic Plus Coupe","AMG S63 4matic Plus","S560 4matic Maybach","AMG S63 4matic Plus Convertible","Maybach S680 4matic","S500 4matic","S580 4matic","S580 4matic Maybach","S580e 4matic","AMG S63 E Performance","SL400","AMG SL63","SL550","AMG SL65","SL450","AMG SL55 4matic Plus","AMG SL63 4matic Plus","SL680 Maybach","AMG SL43","AMG SL63 S E Performance","SLC300","AMG SLC43","SLK300","SLK350","AMG SLK55","ES","1.2L 3-cyl","G4","VENTURE Plus 87kWh","ENGAGE 63kWh","EVO Plus/EMP Plus/PRM 87kWh","ENGAGE e-4ORCE 63kWh","ENG Plus/EVO Plus e-4ORCE 87kWh","PLAT Plus e-4ORCE 87kWh 19","PLAT Plus e-4ORCE 87kWh 20","EVOLVE+/EMPOWER+ 87kWh","ENGAGE+/EVOLVE+ e-4ORCE 87kWh","PLATINUM+ e-4ORCE 87kWh 19in. Wheels","PLATINUM+ e-4ORCE 87kWh 20in. Wheels","63kWh","EVOLVE+ 87kWh","e-4ORCE 63kWh","87kWh","e-4ORCE 87kWh","SR/Platinum","SV/SL","SL/SR","PRO-4X","4L 6-cyl","PRO4X","3.8L 6-cyl turbo","Nismo RS","Play","(24 kW-hr battery pack)","(30 kW-hr battery pack)","(40 kW-hr battery pack)","(62 kW-hr battery pack)","SV/SL (62 kW-hr battery pack)","SV","75kWh (18 inch steel Wheels)","75kWh (18 inch alloy Wheels)","75kWh (19 inch Wheels)","SL/Platinum","Rock Creek","SV/SL/Platinum","Nismo","(2-mode)","(3-mode)","NISMO","Single Motor","Dual Motor","Dual Motor Perf Pack","BST edition","Single Motor (19 Inch Wheels)","Single Motor (20 Inch Wheels)","Dual Motor (19 Inch Wheels)","Dual Motor (20 Inch Wheels)","Dual Motor Performance Pack","Long Range Single Motor (21 Inch Wheels)","Long Range Single Motor (20 Inch Wheels)","Long Range Single Motor (22 Inch Wheels)","Long Range Dual Motor (21 Inch Wheels)","Long Range Dual Motor (20 Inch Wheels)","Long Range Dual Motor (22 Inch Wheels)","Long Range Dual Motor Performance Pack","Long Range Single Motor","Long Range Dual Motor","Long Range Dual Motor Performance","Cayman GT4","Boxster","Cayman","Boxster T","Cayman T","Boxster S","Cayman S","Boxster GTS","Cayman GTS","4L 6-cyl turbo","GT4 RS","Spyder RS","Carrera 4","3.4L 6-cyl","Carrera Cabriolet","Carrera","Carrera 4 Cabriolet","Carrera 4S","Carrera S Cabriolet","Carrera S","Targa 4","Carrera 4 GTS Cabriolet","Carrera 4 GTS","Carrera 4S Cabriolet","Carrera GTS Cabriolet","Carrera GTS","Targa 4 GTS","Targa 4S","Turbo Cabriolet","Turbo S Cabriolet","Turbo S","Turbo","GT3 RS","GT3","R","Carrera T","Turbo S Exclusive","GT2 RS","GT3 Touring","Turbo S Exclusive Cabriolet","Speedster","3.7L 6-cyl turbo","Dakar","Sport Classic","S/T","Carrera T Cabriolet","2.7L 6-cyl","T","S e-Hybrid","4.8L 8-cyl turbo","e-Hybrid","e-Hybrid Coupe","Turbo S e-Hybrid Coupe","Turbo S e-Hybrid","Turbo Coupe","GTS Coupe","/Coupe E-Hybrid","/ Cayenne Coupe","Turbo S/Coupe E-Hybrid","Turbo GT Coupe","Turbo GT","S E-Hybrid Coupe","S E-Hybrid","Turbo E-Hybrid Coupe","Turbo E-Hybrid","Coupe Range Setup","S Coupe Range Setup","Range Setup","S Range Setup","Turbo Coupe w/21in All-Season Tires","Turbo w/21in All-Season Tires","GT4","Turbo Kit","4","4S","20in Wheels","4 20in Wheels","4S Executive","4.8L 8-cyl","Turbo Executive","Turbo S Executive","4 Executive","4 ST","4S ST","4 e-Hybrid Executive","4 e-Hybrid ST","4 e-Hybrid","Turbo S e-Hybrid Executive","Turbo S e-Hybrid ST","Turbo ST","GTS ST","Turbo Exec","4S e-Hybrid Executive","4S e-Hybrid ST","4S e-Hybrid","Turbo S ST","4 E-Hybrid/Exec/ST","4S E-Hybrid/Exec/ST","Turbo S E-Hybrid/Exec/ST","Turbo S/Exec/ST","4S E-Hybrid","2.9L 8-cyl turbo","4S Perf Battery Plus","4S Perf Battery","Perf Battery","4 Cross Turismo","4S Cross Turismo","Perf Battery Plus","Turbo S Cross Turismo","Turbo Cross Turismo","Performance Battery","4S Performance Battery","GTS Sport Turismo","Performance Battery Plus","4S Performance Battery Plus","4S Perf Battery Plus 19 inch Wheels","Turbo 21in Aero-Design wheel (285/35)","Turbo S 21in Aero-Design wheel (285/35)","4 Perf Battery Plus","Turbo GT with Weissach Package","4 Perf Battery Plus 19in All-Season (M+S)","4S Perf Battery Plus 19in All-Season (M+S)","4 Performance Battery","HFE","Classic","TRX","HO","RHO","Warlock","21 inch Dual Large","21 inch Performance Dual Large","22 inch Dual Large","22 inch Performance Dual Large","(21 inch wheels)","(22 inch wheels)","20 inch All-Terrain Dual Large","20 inch All-Terrain Performance Dual Large","20 inch All-Terrain","Dual Max (21in)","Performance Dual Max (21in)","Dual Large (21in)","Dual Max (22in)","Performance Dual Large (21in)","Performance Dual Max (22in)","Dual Standard Plus (21in)","Performance Dual Standard Plus (21in)","Dual Large (22in)","Dual Standard (21in)","Performance Dual Large (22in)","All-Terrain Dual Max (20in)","All-Terrain Performance Dual Max (20in)","Dual Standard Plus (22in)","Performance Dual Standard (22in)","Quad Large (21in)","Dual Standard (22in)","All-Terrain Dual Large (20in)","All-Terrain Performance Dual Large (20in)","Quad Large (22in)","AT Performance Dual Standard Plus (20in)","All-Terrain Dual Standard Plus (20in)","Quad Large (20in)","All-Terrain Quad Large (20 inch)","Dual Large Plus (22in)","Performance Dual Large Plus (22in)","Dual Max (20in)","Performance Dual Max (20in)","Dual Large (20in)","Dual Standard (20in)","Performance Dual Large (20in)","Dual Large Plus (20in)","Performance Dual Large Plus (20in)","Tri Max (22in)","All-Terrain Dual Large Plus (20in)","All-Terrain Performance Dual Large Plus (20in)","All-Terrain Tri Max (20in)","Quad Max (22in)","Quad Max (22in UHP)","Quad Max (20in AT)","Performance Dual Standard Plus (22in)","All-Terrain Quad Large (20in)","Black Badge (22 inch wheels)","(23 inch wheels)","Black Badge (23 inch wheels)","(23 inch Wheels)","(22 inch Wheels)","Black Badge (22 inch Wheels)","Black Badge (23 inch Wheels)","Limited/Touring","Limited/Touring/Onyx","tS","XV Crosstrek","Wilderness","Sport 4-Door","Sport 5-Door","Impreza Wagon","Impreza","Impreza Sport","Impreza 4-Door","Impreza 5-Door","Impreza Sport 4-Door","Impreza Sport 5-Door","Legacy","Outback","20","20 inch","STI Type RA","Long Range (20in Cyber wheels)","Mid Range","Long Range Performance","Standard Range Plus","Long Range Performance (18in)","Long Range Performance (19in)","Long Range Performance (20in)","Long Range AWD-E","Long Range RWD-I (19in wheels)","Premium","- 60D","- 75D","- 90D","- 70D","- 85D","(60 kW-hr battery pack)","(75 kW-hr battery pack)","- P100D","- P90D","- P85D","(70 kW-hr battery pack)","(85 kW-hr battery pack)","(90 kW-hr battery pack)","- 100D","75D","100D","75kWh","P100D","Performance (19in Wheels)","Performance (21in Wheels)","Long Range Plus","Plaid (21inch wheels)","Plaid (19 inch wheels)","Plaid (21 inch wheels)","Plaid (19in wheels)","Plaid (21in wheels)","Plaid","Performance (22in Wheels)","Performance (20in Wheels)","Plaid (20 inch wheels)","Plaid (22 inch wheels)","Plaid (20in wheels)","Plaid (22in wheels)","Long Range AWD-I","Standard (18in Wheels)","Standard (19in Wheels)","XLE","TRD","18inch","20inch","LE/SE","XLE/XSE","XSE","LE","XLE/SE","SE/XLE/XSE","SE/XLE","LE Eco","iM","Hatchback XSE","APEX","GR Corolla","1.6L 3-cyl turbo","FX","(1-mode TM)","(3-mode TM)","Hatchback FX","(Normal/Eco Modes)","(Sport/Normal/Eco Modes)","LE/XLE","Limited/Platinum","2.7L 4-cyl","LE/XLE/SE/LTD","LE Plus","LTD/PLAT","c","XLE/LTD","Limited AWD/SE","TRD OFFROAD","Woodland Edition","SE & LE","Limited & XSE","Double Cab","Double Cab Off-Road","TRD PRO","D-CAB MT TRD-ORP/PRO","SR5/Sport/PreRunner","SR5/Sport/Off-Road/Limited","MT","TRD Perf","PRO","TRD Per","PRO TRD Perf","iA","(energy capacity 191 Ah)","(energy capacity 200 Ah)","LIMITED (energy capacity 191 Ah)","LIMITED (energy capacity 200 Ah)","LIMITED","Woodland 235/60R18","Woodland 235/65R18","(18inch Wheels)","Plus","4motion","Cross Sport","Cross Sport 4motion","SE 4motion","SEL 4motion","4motion Peak Edition","Dune Convertible","Dune","Golf SportWagen","Golf","GTI","Golf R","Golf Alltrack","Golf SportWagen 4motion","Golf-R","e-Golf","Pro","1st","Pro S","GLI","SE/SEL","Sport/SE/SEL","Limited 4motion","R-Line 4motion","SEL 4Motion","Recharge twin","Recharge","Twin","Single Motor extended range (19/20 Inch Wheels)","Single Motor extended range (18 Inch Wheels)","Twin Performance (19 Inch Wheels)","Twin Performance (20 Inch Wheels)","Single motor extended range","Twin Performance","Cross Country (19 Inch Wheels)","Cross Country (18 Inch Wheels)","Twin Motor (21 Inch Wheels)","Twin Motor Performance (21 Inch Wheels)","Twin Motor (20 and 22 Inch Wheels)","Twin Motor Performance (20 and 22 Inch Wheels)","(21 Inch Wheels)","Twin Motor Performance","Twin Motor","Inscription","2L 4-cyl turbo supercharged","CC","PoleStar","Polestar","B5","T8 Recharge","T8","B6","T8 Recharge ext. Range","CC T5","CC B5","CC B6","T4","T5","B4","T6","drive convertible","drive coupe","EQ fortwo (coupe)","EQ fortwo (convertible)"];
const VARIANT_DEFS: string[] = ["0,0,1,2,3,4,26,31,28,","0,0,1,5,3,4,25,30,27,","0,0,6,2,3,7,25,35,29,","0,0,6,2,3,7,24,34,28,","0,0,1,2,3,4,30,37,33,","0,8,1,2,3,4,29,36,32,","0,8,1,2,3,9,26,36,30,","0,0,10,2,3,9,21,28,24,","0,0,1,2,3,4,29,37,32,","0,8,1,2,3,4,29,37,32,","0,0,11,2,3,12,20,27,23,","0,0,11,5,3,12,19,26,22,","0,0,11,2,3,12,19,27,22,","0,0,11,5,3,12,18,26,21,","0,13,11,5,3,12,19,25,21,","0,0,11,2,3,14,19,26,22,","0,0,11,5,3,14,19,25,21,","0,15,16,5,3,14,17,21,19,","17,0,18,5,3,19,26,27,27,","17,0,20,5,3,12,21,22,21,","0,0,11,2,3,21,20,28,23,","0,0,11,5,3,21,19,27,22,","0,0,10,2,3,14,22,28,24,","0,13,10,2,3,14,22,27,24,","0,0,10,22,3,14,21,27,23,","0,13,10,22,3,14,21,26,23,","0,0,10,5,3,14,21,27,23,","0,13,10,5,3,14,21,26,23,","0,0,11,2,3,21,20,30,23,","0,0,11,2,3,14,20,29,23,","17,0,11,5,3,19,28,31,30,","17,0,11,5,3,19,29,30,29,","17,0,11,5,3,19,28,29,28,","0,0,6,2,3,7,24,35,28,","0,0,11,5,3,12,21,31,25,","0,0,11,2,3,12,21,34,25,","0,0,6,2,3,7,23,33,27,","0,0,11,5,3,12,21,30,24,","0,0,11,2,3,12,20,32,24,","0,13,11,5,3,12,20,29,23,","0,13,11,2,3,12,20,30,23,","0,13,6,2,3,7,23,32,26,","0,0,11,2,3,12,20,31,24,","0,0,11,5,3,12,20,29,23,","0,0,10,2,3,14,22,31,25,","0,13,10,2,3,14,22,30,25,","0,0,10,5,3,14,21,29,24,","0,13,10,5,3,14,21,29,24,","0,23,16,5,3,14,19,24,21,","0,15,16,5,3,14,19,25,21,","24,0,0,25,0,26,96,83,90,.3744","24,0,0,5,0,26,94,80,87,.3862","24,27,0,5,0,26,83,74,78,.4302","24,0,0,25,0,26,100,83,91,.3686","24,0,0,5,0,26,98,81,89,.377","24,27,0,5,0,26,90,76,83,.4057","0,0,28,25,3,21,24,34,28,","0,0,10,25,3,7,24,33,27,","0,0,10,5,3,7,23,31,26,","0,0,29,25,3,7,17,24,20,","0,0,29,25,3,7,17,25,20,","0,0,10,5,3,7,22,28,24,","0,0,29,5,3,7,17,23,19,","0,0,10,25,3,7,22,29,25,","0,0,10,5,0,12,21,29,24,","0,30,28,2,0,21,24,35,28,","0,0,28,2,0,21,23,33,27,","0,31,10,5,0,21,24,33,27,","0,32,10,5,0,21,23,32,26,","0,0,10,2,0,19,26,35,29,","0,30,10,2,0,19,25,34,28,","0,31,10,5,0,21,24,31,27,","0,32,10,5,0,21,22,30,25,","0,30,10,2,0,19,25,33,28,","0,30,10,2,0,19,26,35,29,","0,32,10,5,0,19,22,30,25,","0,31,10,5,0,19,22,30,25,","0,0,10,2,0,19,27,36,30,","0,31,10,5,3,19,24,34,28,","17,0,10,2,0,19,29,38,32,","17,31,10,5,0,19,28,36,31,","17,0,10,2,0,19,28,38,32,","17,31,10,5,0,19,27,35,30,","17,0,10,2,0,19,29,37,32,","17,31,10,22,0,19,27,34,30,","0,0,10,2,3,4,24,31,27,","0,31,10,5,3,9,22,32,26,","0,31,10,5,33,7,21,30,24,","0,34,10,2,3,19,27,37,31,","0,0,10,2,3,19,25,33,28,","0,31,10,5,3,19,24,31,27,","0,35,10,5,3,19,23,28,25,","0,31,10,5,3,19,24,34,27,","0,0,10,2,3,19,27,34,30,","0,31,10,5,3,19,23,34,27,","0,35,10,5,3,19,22,29,25,","0,0,10,2,3,19,27,35,30,","0,31,10,5,3,19,24,32,27,","0,35,10,5,3,19,23,31,26,","17,31,10,5,3,19,25,34,28,","17,36,10,5,3,19,24,31,27,","17,35,10,5,3,19,24,30,26,","17,31,10,5,3,19,26,34,29,","17,31,10,5,3,19,24,33,28,","17,37,10,5,3,19,24,32,27,","17,35,10,5,3,19,23,30,26,","17,31,10,5,3,19,26,35,30,","17,36,10,5,3,19,24,32,27,","17,31,10,5,3,19,26,36,29,","17,36,10,5,3,19,23,32,26,","0,32,10,5,33,7,21,29,24,","0,31,10,5,3,9,23,32,26,","0,32,10,5,3,19,24,34,27,","0,38,10,5,3,19,24,34,27,","0,31,10,5,3,9,24,33,27,","0,32,10,5,3,19,23,34,27,","0,38,10,5,3,19,23,34,27,","0,38,10,5,3,19,24,32,27,","0,32,10,5,3,19,23,31,26,","0,31,10,5,3,19,22,31,26,","0,31,10,5,3,19,22,32,26,","17,38,10,5,3,19,25,34,28,","17,39,10,5,3,19,24,31,27,","17,31,10,5,3,19,24,31,27,","17,32,10,5,3,19,23,31,26,","17,38,10,5,3,19,26,34,29,","17,40,10,5,3,19,24,31,27,","17,38,10,5,3,19,24,33,28,","17,40,10,5,3,19,24,32,27,","17,41,10,5,3,19,24,32,27,","17,32,10,5,3,19,24,31,26,","17,38,10,5,3,19,26,35,30,","17,32,10,5,3,19,24,33,27,","17,39,10,5,3,19,24,32,27,","17,38,10,5,3,19,26,36,29,","17,39,10,5,3,19,23,32,26,","42,31,16,5,0,7,25,38,30,","0,0,10,2,3,19,24,34,28,","0,31,10,5,3,7,22,32,25,","0,31,43,5,3,7,20,29,24,","0,31,10,5,3,7,22,31,25,","0,31,43,5,3,7,21,29,24,","0,0,10,2,3,19,25,34,28,","0,31,10,5,3,7,22,31,26,","0,31,43,5,3,7,20,29,23,","0,44,16,5,3,19,20,29,23,","17,31,10,5,3,19,24,32,27,","17,31,16,5,3,19,22,29,25,","17,31,16,5,3,19,22,29,24,","17,45,16,5,3,19,20,26,22,","17,31,10,5,3,19,23,31,26,","17,31,10,5,3,19,23,32,26,","17,31,16,22,3,19,21,30,24,","17,46,16,22,3,19,21,28,23,","17,45,16,5,3,19,21,30,24,","17,31,16,5,3,19,21,30,24,","17,31,10,5,3,19,23,33,26,","17,46,16,5,3,19,22,30,25,","17,31,16,5,3,19,22,30,25,","17,31,10,5,3,19,24,31,26,","17,46,16,5,3,19,21,30,24,","47,31,10,5,3,19,26,34,29,","47,48,10,5,3,19,25,31,27,","17,0,16,5,3,19,21,30,24,","42,49,16,5,0,7,24,36,28,","0,49,43,5,3,7,19,29,22,","0,49,50,5,3,7,18,29,22,","0,49,51,5,3,7,13,22,16,","0,49,50,5,3,7,16,26,19,","17,49,16,5,3,7,19,27,22,","17,49,50,5,3,7,15,23,18,","47,49,16,5,3,7,21,27,23,","17,49,16,5,3,7,17,26,21,","47,49,16,5,3,7,21,26,23,","17,52,16,22,3,7,19,28,22,","17,49,16,5,3,7,19,28,22,","17,31,16,5,3,7,19,28,22,","17,31,16,5,3,7,20,26,22,","17,31,16,5,3,7,19,27,22,","0,31,10,5,33,7,21,28,24,","0,31,10,5,3,19,22,30,25,","0,0,10,2,3,7,20,28,23,","0,31,10,5,3,7,20,28,23,","0,0,10,2,3,21,20,28,23,","0,31,10,5,3,21,20,28,23,","0,31,10,5,0,7,19,27,22,","0,31,10,5,0,7,22,30,25,","0,53,10,5,0,7,20,28,23,","0,31,10,5,0,7,23,30,26,","0,36,10,5,0,7,21,28,24,","0,0,10,5,0,7,22,29,25,","0,54,10,5,0,7,21,28,24,","0,31,10,5,0,7,22,29,25,","0,36,10,5,0,7,20,28,23,","0,0,10,5,3,7,22,29,25,","0,37,10,5,3,7,20,28,23,","0,0,10,5,0,19,22,29,25,","24,38,0,5,0,26,100,89,95,.3563","24,31,0,5,0,26,100,89,95,.3563","24,0,0,25,0,26,112,94,103,.3269","24,55,0,5,0,26,100,89,95,.3555","24,31,0,5,0,26,97,87,93,.364","24,56,0,25,0,26,112,94,103,.3269","24,57,0,5,0,26,107,92,100,.3373","24,58,0,5,0,26,107,92,100,.3373","24,59,0,5,0,26,100,89,95,.3555","24,60,0,5,0,26,97,87,93,.364","24,61,0,25,0,26,125,104,115,.294","24,57,0,5,0,26,105,89,97,.3463","24,58,0,5,0,26,105,89,97,.3463","42,0,16,5,0,7,23,30,26,","0,0,10,5,33,7,20,27,22,","0,0,43,5,3,7,18,26,21,","0,0,10,5,3,19,23,27,25,","0,0,10,5,3,19,22,27,24,","0,0,10,5,3,19,22,28,24,","0,62,10,5,3,19,22,30,25,","0,63,10,5,3,19,22,30,25,","0,62,10,5,3,19,21,29,24,","0,63,10,5,3,19,21,29,24,","17,0,10,5,3,7,24,30,26,","47,0,10,5,3,19,25,29,27,","17,0,10,5,3,19,23,28,25,","17,55,10,5,3,19,23,28,25,","47,48,10,5,3,19,25,27,26,","17,36,10,5,3,19,23,28,25,","17,39,10,5,3,19,23,28,25,","17,31,10,5,3,19,23,29,25,","17,37,10,5,3,19,22,29,25,","17,64,10,5,3,19,22,29,25,","17,31,10,5,3,19,23,29,26,","17,36,10,5,3,19,22,28,24,","17,39,10,5,3,19,22,28,24,","47,31,10,5,3,19,25,27,26,","24,65,0,25,0,26,112,96,104,.3249","24,66,0,5,0,26,109,97,103,.327","24,67,0,25,0,26,106,93,100,.3375","24,68,0,5,0,26,105,93,99,.3404","24,69,0,5,0,26,104,92,98,.3428","24,70,0,25,0,26,103,88,96,.3521","24,71,0,5,0,26,102,89,95,.353","0,0,10,5,3,7,20,25,22,","0,0,43,5,3,7,19,25,21,","0,0,10,5,3,7,19,25,21,","0,0,10,5,3,7,19,23,21,","0,31,10,5,3,7,20,25,22,","0,31,10,5,3,7,19,25,21,","0,0,10,5,3,7,20,26,22,","17,0,16,5,3,7,17,21,18,","17,0,16,5,3,7,18,23,20,","17,31,16,5,3,7,18,23,20,","17,0,16,5,3,7,18,22,20,","17,31,16,5,3,7,19,24,21,","17,0,16,5,3,7,17,22,19,","17,31,16,5,3,7,17,23,19,","24,72,0,5,0,73,84,90,87,.3892","24,74,0,5,0,73,84,89,86,.3919","24,31,0,5,0,73,80,83,81,.4138","24,75,0,5,0,26,77,80,78,.4318","24,71,0,5,0,26,77,80,78,.4318","24,76,0,5,0,26,73,75,74,.4554","24,77,0,5,0,26,73,75,74,.4554","0,0,78,5,3,19,14,22,17,","0,0,78,25,3,19,14,25,18,","0,79,78,25,3,19,14,25,18,","0,79,78,5,3,19,14,22,17,","0,0,78,5,3,19,13,20,16,","0,79,78,5,3,19,13,20,16,","0,0,78,25,3,19,14,23,17,","0,79,78,25,3,19,14,23,17,","0,80,78,25,3,19,14,23,17,","0,80,78,5,3,19,13,19,15,","0,79,78,5,3,19,13,19,15,","0,81,78,25,3,19,14,21,17,","0,40,78,5,3,19,13,18,15,","0,82,78,5,3,19,13,18,15,","0,0,83,5,3,19,19,28,22,","0,84,83,5,3,19,19,28,22,","0,84,83,5,3,19,19,28,23,","0,84,83,5,3,19,20,29,23,","0,84,83,5,3,19,19,29,23,","0,0,29,5,3,7,18,26,21,","0,85,29,5,3,7,18,27,21,","0,86,29,5,3,7,17,26,20,","0,86,29,5,3,7,18,25,21,","0,85,29,5,3,7,18,25,20,","0,87,29,22,3,7,18,25,21,","0,86,29,22,3,7,18,25,21,","0,87,29,22,3,7,18,26,21,","0,87,29,5,3,7,18,25,21,","0,86,29,5,3,7,18,25,20,","17,88,50,5,3,7,15,22,17,","17,88,50,5,3,7,14,21,17,","17,88,50,5,3,7,14,22,17,","17,88,50,5,3,7,14,21,16,","0,0,50,5,3,7,14,25,18,","0,0,50,5,3,7,15,25,18,","0,0,50,5,3,7,14,24,17,","17,89,50,5,3,7,15,22,17,","17,89,50,5,3,7,14,21,17,","17,89,50,5,3,7,14,22,17,","17,89,50,5,3,7,14,21,16,","17,0,50,5,3,7,13,19,15,","17,0,50,5,3,7,13,20,16,","17,90,50,5,3,7,14,20,16,","24,91,0,5,0,26,85,82,84,.4018","24,0,0,5,0,73,79,82,81,.4184","24,0,0,5,0,73,85,85,85,.3971","24,92,0,5,0,26,91,88,90,.3765","24,93,0,5,0,26,89,85,88,.385","0,0,10,5,3,21,23,31,26,","0,0,10,5,3,21,21,28,24,","0,0,10,5,3,19,22,28,25,","0,0,10,5,3,19,22,29,25,","0,0,10,5,3,19,23,32,27,","0,0,10,5,3,19,23,32,26,","0,0,10,5,3,19,23,31,26,","17,0,10,5,3,19,23,32,26,","0,0,43,5,3,19,18,28,21,","0,0,43,5,3,9,17,26,20,","0,0,16,5,3,7,21,30,24,","0,0,16,5,3,7,20,27,23,","0,0,16,5,3,7,20,28,23,","0,0,16,22,3,7,21,30,24,","0,0,16,5,3,7,21,29,24,","0,0,16,5,3,7,20,29,24,","0,30,43,5,3,19,18,26,21,","0,55,16,5,3,7,21,30,24,","0,30,16,5,3,7,20,29,23,","0,30,16,5,3,7,21,29,24,","0,55,16,5,3,7,20,27,23,","0,30,16,5,3,7,19,26,22,","0,55,16,5,3,7,20,28,23,","0,30,16,5,3,7,20,26,22,","0,80,16,22,3,7,21,30,24,","0,55,16,22,3,7,21,30,24,","0,30,16,22,3,7,21,28,23,","0,80,16,5,3,7,21,29,24,","0,55,16,5,3,7,20,29,23,","0,30,16,5,3,7,20,27,22,","0,0,16,5,3,19,19,28,22,","0,94,16,5,3,19,20,29,23,","0,0,50,5,3,19,18,27,21,","0,0,50,5,3,19,16,24,18,","17,0,29,5,3,7,18,28,22,","17,0,29,22,3,7,18,28,22,","17,0,29,5,3,7,19,26,22,","17,0,95,5,3,7,19,26,22,","17,0,95,5,3,7,19,27,22,","0,0,50,5,3,19,17,27,21,","0,0,50,5,3,7,15,24,18,","0,0,50,5,3,7,14,24,18,","17,0,50,5,3,7,13,22,16,","17,0,50,5,3,7,14,23,17,","17,0,50,5,3,7,15,23,18,","17,0,50,5,3,7,15,24,18,","0,0,43,5,3,7,17,24,19,","0,0,16,5,3,7,19,24,21,","0,0,16,5,3,7,18,23,20,","0,0,16,5,3,7,18,24,20,","0,55,16,5,3,7,18,24,20,","0,0,16,22,3,7,19,24,21,","0,55,16,22,3,7,19,24,21,","0,55,16,5,3,7,19,24,21,","0,0,16,5,3,19,19,26,22,","0,55,16,5,3,19,19,26,22,","0,0,16,5,3,19,21,28,23,","0,55,16,5,3,19,21,28,23,","24,96,0,5,0,26,97,85,91,.3687","24,0,0,5,0,26,96,82,89,.3781","0,0,50,5,3,7,15,21,17,","0,0,50,5,3,7,14,20,17,","0,0,50,22,3,7,15,21,17,","0,0,50,5,3,7,14,20,16,","24,70,0,5,0,73,72,75,73,.4611","24,97,0,5,0,73,72,75,73,.4611","24,98,0,5,0,73,62,63,63,.5386","24,99,0,5,0,73,62,63,63,.5386","24,70,0,5,0,26,68,72,70,.4815","24,97,0,5,0,26,68,72,70,.4815","24,98,0,5,0,26,59,60,60,.5626","24,99,0,5,0,26,59,60,60,.5626","0,40,10,5,0,19,23,31,26,","0,100,10,5,0,19,23,31,26,","0,80,10,5,3,19,23,29,25,","0,101,83,5,3,19,19,29,23,","0,101,83,5,3,19,20,30,24,","0,40,10,5,0,19,23,30,26,","0,100,10,5,0,19,23,30,26,","0,80,10,5,0,19,23,30,25,","0,102,10,5,0,19,23,30,25,","0,31,10,5,0,21,23,30,26,","0,0,83,5,3,19,19,29,22,","0,0,83,5,3,19,20,28,23,","0,80,83,5,3,19,20,29,23,","0,0,10,5,3,21,23,27,25,","0,0,10,5,3,19,23,29,25,","0,31,10,5,3,19,23,31,26,","24,0,0,5,0,26,74,73,74,.4557","24,55,0,5,0,26,76,78,77,.4398","24,0,0,5,0,26,78,77,78,.4341","24,31,0,5,0,26,78,77,78,.4341","24,38,0,5,0,26,76,78,77,.4398","24,31,0,5,0,73,78,79,79,.4289","24,38,0,5,0,73,77,80,78,.4317","24,0,0,5,0,73,81,83,82,.4126","24,103,0,5,0,26,73,78,75,.4492","24,104,0,5,0,26,72,75,73,.4589","24,105,0,5,0,26,64,66,65,.5208","24,98,0,5,0,26,62,64,63,.5331","24,70,0,5,0,26,72,75,73,.4589","0,106,10,25,3,7,23,34,27,","0,107,10,5,3,7,23,34,27,","0,108,10,25,3,7,23,35,27,","0,109,10,5,3,7,22,33,26,","0,108,10,25,3,9,22,33,26,","0,110,16,25,3,7,20,30,24,","0,111,16,25,3,7,20,30,24,","0,112,16,5,3,7,20,30,23,","0,113,16,5,3,7,20,30,23,","0,110,16,25,3,9,19,26,22,","0,111,16,25,3,9,19,27,22,","0,114,10,25,3,7,24,35,28,","0,115,10,25,3,7,23,34,27,","0,116,10,5,3,7,24,33,27,","0,117,10,5,3,7,23,33,26,","0,114,10,25,3,9,21,32,25,","0,118,16,25,3,7,21,32,25,","0,119,16,25,3,7,21,32,25,","0,120,16,5,3,7,21,31,25,","0,121,16,5,3,7,21,31,25,","0,118,16,25,3,9,19,29,23,","0,119,16,25,3,9,19,28,22,","0,115,10,25,3,7,24,34,27,","0,117,10,5,3,7,23,33,27,","0,118,16,25,3,7,21,30,24,","0,119,16,25,3,7,21,30,24,","0,120,16,5,3,7,21,30,24,","0,121,16,5,3,7,21,30,24,","0,118,16,25,3,9,18,27,22,","0,115,10,25,3,7,23,33,27,","0,122,10,5,3,7,23,33,27,","0,114,10,25,3,7,24,32,27,","0,113,10,5,3,7,23,32,26,","0,117,10,5,3,7,21,31,24,","0,116,10,5,3,7,21,31,24,","0,123,10,2,3,7,24,33,28,","0,114,10,25,3,7,25,32,28,","0,117,10,5,3,7,21,30,24,","0,116,10,5,3,7,21,30,24,","0,114,10,25,3,7,26,35,29,","0,123,10,2,3,7,24,34,28,","0,124,10,5,3,7,23,32,26,","0,121,16,5,3,7,23,32,26,","0,116,10,5,3,7,24,34,28,","0,124,10,5,3,7,24,33,27,","0,119,16,25,3,7,22,32,26,","0,114,10,25,3,7,26,35,30,","0,116,10,5,3,7,25,33,28,","0,125,10,5,3,19,26,38,30,","0,126,10,5,3,19,24,33,27,","0,119,16,25,3,7,23,32,26,","0,127,10,2,3,19,27,39,31,","42,128,10,25,0,7,31,42,35,","42,129,10,5,0,7,30,40,34,","42,130,10,5,0,7,30,40,34,","0,131,10,25,3,7,23,35,28,","0,132,10,5,3,7,23,34,27,","0,131,10,25,3,9,23,35,27,","0,133,10,25,3,7,23,35,27,","0,134,10,5,3,7,22,33,26,","0,135,10,5,3,7,22,33,26,","0,136,10,5,3,7,22,33,26,","0,133,10,25,3,9,22,33,26,","0,137,16,5,3,7,22,32,25,","0,138,16,25,3,7,22,32,25,","0,139,16,5,3,7,20,30,23,","0,137,16,5,3,9,20,28,23,","0,138,16,25,3,9,20,29,23,","42,128,10,25,0,7,31,43,36,","0,140,10,25,3,7,23,34,27,","0,141,10,5,3,7,23,33,26,","0,142,10,5,3,7,23,33,26,","0,143,10,5,3,7,23,33,26,","0,140,10,25,3,9,21,32,25,","0,137,16,5,3,7,21,31,25,","0,138,16,25,3,7,21,32,25,","0,144,16,5,3,7,20,30,24,","0,137,16,5,3,9,19,29,23,","0,138,16,25,3,9,19,29,23,","0,131,10,25,3,7,24,35,28,","0,141,10,5,3,7,23,33,27,","0,142,10,5,3,7,23,33,27,","0,143,10,5,3,7,23,33,27,","0,140,10,25,3,7,24,34,27,","0,144,16,5,3,7,20,29,23,","0,140,10,25,3,7,26,36,30,","0,143,10,5,3,7,25,34,28,","0,145,10,25,3,7,26,36,30,","0,146,10,5,3,7,25,34,28,","0,145,10,25,3,7,25,34,29,","0,146,10,5,3,7,24,33,27,","47,147,10,25,3,7,25,33,28,","47,148,10,5,3,7,22,30,25,","47,149,10,25,3,7,25,33,28,","17,150,16,25,3,7,23,32,26,","17,151,16,5,3,7,23,32,26,","47,152,10,5,3,7,22,30,25,","47,149,10,25,3,7,24,32,27,","17,150,16,25,3,7,23,31,26,","47,152,10,5,3,7,22,32,26,","17,151,16,5,3,7,23,31,26,","17,145,10,25,3,7,28,35,31,","17,146,10,5,3,7,26,34,29,","17,150,153,25,3,7,27,33,29,","17,151,153,5,3,7,26,33,29,","17,150,16,25,3,7,27,33,29,","17,151,16,5,3,7,26,33,29,","0,154,10,25,3,7,23,34,27,","0,155,10,25,3,7,23,35,27,","0,156,10,25,3,7,23,34,27,","0,155,10,25,3,9,22,33,26,","0,157,10,5,3,7,22,33,26,","0,158,10,5,3,7,22,33,26,","0,159,10,5,3,7,21,32,25,","0,160,16,25,3,7,20,30,24,","0,161,16,25,3,7,20,30,24,","0,162,16,25,3,7,20,30,23,","0,160,16,25,3,9,20,29,23,","0,163,16,5,3,7,20,29,23,","0,164,16,5,3,7,20,30,23,","0,165,16,5,3,7,20,30,23,","0,164,16,5,3,9,19,28,22,","0,166,10,25,3,7,23,34,27,","0,167,10,25,3,7,23,34,27,","0,168,10,25,3,7,23,34,27,","0,169,10,5,3,7,22,32,26,","0,170,10,5,3,7,23,33,26,","0,171,10,5,3,7,23,33,26,","0,167,10,25,3,9,21,33,25,","0,172,16,25,3,7,21,32,25,","0,173,16,25,3,7,21,32,25,","0,174,16,5,3,7,21,31,25,","0,175,16,5,3,7,21,31,25,","0,176,16,25,3,7,21,29,24,","0,177,16,5,3,7,20,30,24,","0,172,16,25,3,9,19,29,23,","0,174,16,5,3,9,19,29,23,","0,166,10,25,3,7,24,34,27,","0,167,10,25,3,7,24,34,27,","0,168,10,25,3,7,24,34,27,","0,170,10,5,3,7,23,33,27,","0,171,10,5,3,7,23,33,27,","0,177,16,5,3,7,20,29,23,","0,174,16,5,3,7,21,31,24,","0,175,16,5,3,7,21,31,24,","0,172,16,25,3,9,18,28,22,","0,174,16,5,3,9,18,28,21,","0,172,16,25,3,7,22,30,25,","0,173,16,25,3,7,22,30,25,","0,174,16,5,3,7,22,30,25,","0,175,16,5,3,7,22,30,25,","0,170,10,5,3,7,21,31,24,","0,171,10,5,3,7,21,31,24,","0,176,16,25,3,7,22,29,24,","0,177,16,5,3,7,20,28,23,","0,172,16,25,3,9,19,27,22,","0,167,10,25,3,7,26,34,29,","0,166,10,25,3,7,24,33,27,","0,170,10,5,3,7,24,33,27,","0,166,10,25,3,7,25,34,28,","0,167,10,25,3,7,25,34,28,","0,168,10,25,3,7,25,34,28,","0,169,10,5,3,7,23,33,27,","17,178,16,25,3,7,23,31,26,","17,179,16,25,3,7,25,34,28,","17,180,16,5,3,7,23,31,26,","17,181,16,5,3,7,23,32,26,","17,182,16,5,3,7,22,29,25,","17,179,16,25,3,7,24,32,27,","17,183,16,25,3,7,24,32,27,","17,180,16,5,3,7,22,31,25,","17,181,16,5,3,7,22,31,25,","17,182,16,5,3,7,22,31,25,","17,180,16,5,3,7,22,30,25,","17,182,16,5,3,7,22,30,25,","17,167,10,25,3,7,28,36,31,","17,166,10,25,3,7,27,35,30,","17,168,10,25,3,7,27,35,30,","17,170,10,5,3,7,27,34,30,","17,179,153,25,3,7,27,34,30,","17,171,10,5,3,7,25,34,29,","17,178,153,25,3,7,27,33,29,","17,181,153,5,3,7,26,33,29,","17,169,10,5,3,7,24,33,28,","17,183,153,25,3,7,26,32,28,","17,180,153,5,3,7,25,32,28,","17,182,153,5,3,7,25,31,27,","17,179,16,25,3,7,27,34,30,","17,178,16,25,3,7,27,33,29,","17,181,16,5,3,7,26,33,29,","17,183,16,25,3,7,26,32,28,","17,180,16,5,3,7,25,32,28,","17,182,16,5,3,7,25,31,27,","42,184,16,5,0,7,26,37,30,","42,185,16,25,0,7,26,38,30,","0,186,10,25,3,7,23,34,27,","0,187,10,5,3,7,22,33,26,","0,188,16,5,3,7,20,29,23,","0,189,16,25,3,7,20,30,23,","0,190,16,25,3,7,19,27,22,","0,191,16,5,3,7,18,26,21,","0,192,193,25,3,7,17,25,20,","0,194,193,5,3,7,16,24,19,","0,195,10,5,3,7,23,33,27,","0,196,10,25,3,7,24,34,27,","0,197,16,25,3,7,20,30,24,","0,198,16,5,3,7,20,29,23,","0,199,193,5,3,7,15,24,18,","42,200,16,5,0,7,26,36,30,","0,197,16,25,3,7,21,30,24,","0,198,16,5,3,7,21,29,24,","0,197,16,25,3,7,21,29,24,","0,196,10,25,3,7,25,33,28,","0,195,10,5,3,7,24,31,27,","0,198,16,5,3,7,22,29,25,","0,197,16,25,3,7,22,30,25,","0,201,10,25,3,7,25,33,28,","0,202,10,5,3,7,23,32,26,","0,203,193,5,3,7,17,25,20,","17,204,16,25,3,7,23,30,26,","17,195,10,5,3,7,23,32,27,","17,197,16,25,3,7,25,32,27,","47,205,10,25,3,7,24,29,26,","47,206,10,5,3,7,22,28,25,","17,207,16,25,3,7,25,32,27,","47,208,10,25,3,7,24,29,26,","17,209,16,5,3,7,22,29,25,","47,210,10,5,3,7,22,28,25,","17,201,10,25,3,7,27,35,30,","17,202,10,5,3,7,27,35,30,","17,209,16,5,3,7,26,33,28,","17,201,10,25,3,7,28,35,31,","47,211,16,5,3,7,23,26,24,","17,209,16,5,3,7,26,32,28,","47,211,16,5,3,7,22,28,25,","0,212,16,25,3,7,20,30,24,","0,213,16,25,3,7,20,30,23,","0,214,16,25,3,7,20,30,23,","0,215,16,5,3,7,20,29,23,","0,216,16,5,3,7,20,29,23,","0,217,16,5,3,7,20,29,23,","0,218,193,25,3,7,17,25,20,","0,219,193,25,3,7,17,25,20,","0,220,193,25,3,7,17,25,20,","0,221,193,5,3,7,16,24,19,","0,222,193,5,3,7,15,24,18,","0,223,193,5,3,7,15,24,18,","0,224,193,5,3,7,15,24,18,","0,212,16,25,3,7,21,30,24,","0,213,16,25,3,7,20,29,23,","0,214,16,25,3,7,20,29,23,","0,215,16,5,3,7,19,28,22,","0,216,16,5,3,7,19,28,22,","0,217,16,5,3,7,19,28,22,","0,218,193,25,3,7,17,24,19,","0,219,193,25,3,7,17,24,19,","0,220,193,25,3,7,17,24,19,","0,225,193,5,3,7,15,24,18,","0,226,16,5,3,7,20,28,23,","0,222,193,5,3,7,16,25,19,","0,223,193,5,3,7,16,25,19,","0,225,193,5,3,7,16,25,19,","0,220,193,25,3,7,18,26,21,","0,223,193,5,3,7,17,25,20,","0,225,193,5,3,7,17,25,20,","0,227,16,25,3,7,21,29,24,","0,228,193,25,3,7,17,25,20,","0,229,193,5,3,7,16,24,19,","0,230,16,5,3,7,19,28,22,","0,228,193,25,3,7,17,26,20,","0,229,193,5,3,7,16,25,19,","0,231,193,5,3,7,16,24,18,","0,232,233,5,3,7,13,20,16,","0,230,16,5,3,7,20,29,23,","0,231,193,5,3,7,16,25,19,","0,228,193,25,3,7,18,26,21,","0,229,193,5,3,7,17,25,20,","0,231,193,5,3,7,17,25,20,","0,227,16,25,3,7,22,29,24,","0,230,16,5,3,7,20,28,23,","0,234,193,5,3,7,17,25,20,","0,227,16,25,3,7,22,29,25,","0,230,16,5,3,7,20,27,23,","0,229,193,5,3,7,17,24,19,","0,234,193,5,3,7,17,24,19,","0,235,16,25,3,7,22,29,25,","0,236,16,5,3,7,20,27,23,","0,237,193,5,3,7,17,24,19,","0,231,193,5,3,7,17,24,19,","0,238,233,5,3,7,13,20,16,","17,235,16,25,3,7,25,31,27,","17,239,193,5,3,7,18,26,21,","17,235,16,25,3,7,25,31,28,","17,236,16,5,3,7,24,31,27,","17,239,193,5,3,7,18,25,20,","47,240,16,5,3,7,24,27,25,","47,240,16,5,3,7,23,26,24,","0,241,193,5,3,7,17,26,20,","0,242,193,5,3,7,18,25,20,","0,243,16,25,3,7,22,29,25,","0,244,16,25,3,7,23,30,25,","0,245,16,25,3,7,22,29,25,","0,246,16,5,3,7,20,27,23,","0,247,16,5,3,7,20,27,23,","0,248,16,5,3,7,20,27,23,","0,242,193,5,3,7,17,25,20,","0,249,193,5,3,7,17,24,19,","0,241,193,5,3,7,17,24,19,","0,250,193,5,3,7,17,24,19,","0,243,16,25,3,7,21,29,24,","0,244,16,25,3,7,21,29,24,","0,245,16,25,3,7,21,29,24,","0,246,16,5,3,7,21,29,24,","0,247,16,5,3,7,21,29,24,","0,248,16,5,3,7,21,29,24,","0,242,193,5,3,7,17,24,19,","0,251,16,25,3,19,20,26,22,","0,251,16,25,3,9,18,26,21,","0,84,16,25,3,9,17,26,20,","0,84,16,25,3,19,17,24,19,","0,84,16,25,3,9,17,25,20,","0,84,16,25,3,9,16,23,19,","0,85,193,25,3,9,15,22,17,","0,85,193,25,3,19,14,20,16,","0,85,193,5,3,7,15,21,17,","0,252,10,5,3,7,22,31,25,","0,253,10,2,3,7,23,32,26,","0,253,10,2,3,7,24,33,27,","0,252,10,5,3,7,23,31,26,","0,252,10,5,3,19,25,34,28,","0,254,10,5,3,19,23,31,26,","0,252,10,5,3,19,24,33,28,","0,254,10,5,3,19,24,32,27,","0,252,10,5,3,7,21,31,25,","0,254,10,5,3,7,23,29,25,","0,253,10,2,3,7,24,32,27,","0,252,10,5,3,7,24,31,27,","0,254,10,5,3,7,23,30,26,","0,254,10,5,3,7,24,31,27,","0,254,10,5,3,19,23,32,26,","0,252,10,5,3,19,24,34,28,","42,255,10,5,0,7,27,33,30,","0,256,10,25,3,7,21,28,24,","0,252,10,5,3,7,21,28,24,","0,257,16,5,3,7,19,26,21,","0,253,10,25,3,7,21,28,24,","0,258,10,5,3,7,22,29,25,","0,259,16,5,3,7,20,27,23,","0,260,10,25,3,7,23,30,26,","0,260,10,25,3,7,25,29,27,","0,258,10,5,3,7,24,29,26,","0,259,16,5,3,7,21,27,23,","0,261,16,5,3,7,14,19,16,","0,262,16,5,3,7,14,19,16,","0,258,10,5,3,7,23,29,25,","0,260,10,25,3,7,23,29,25,","0,258,10,5,3,7,21,28,24,","0,261,16,5,3,7,15,20,17,","0,262,16,5,3,7,15,20,17,","17,259,16,5,3,7,21,26,23,","17,258,10,5,3,7,27,33,29,","17,263,153,5,3,7,25,30,27,","17,264,10,5,3,7,27,33,29,","17,265,16,5,3,7,25,30,27,","0,252,10,5,3,7,20,27,23,","0,259,16,5,3,7,18,25,21,","0,259,16,5,3,7,19,26,21,","0,252,10,5,3,7,20,28,23,","0,258,10,5,3,7,23,28,25,","0,258,10,5,3,7,21,27,24,","17,259,16,5,3,7,22,26,23,","42,266,16,5,0,7,23,29,25,","0,267,16,25,3,7,18,25,21,","0,257,16,5,3,7,18,24,20,","0,268,193,5,3,7,15,21,17,","42,269,16,5,0,7,23,29,25,","0,262,193,5,3,7,14,19,16,","0,270,16,5,3,7,20,26,22,","0,268,193,5,3,7,17,22,19,","0,271,16,25,3,7,21,26,23,","0,272,193,5,3,7,16,22,18,","0,268,193,5,3,7,16,22,18,","0,261,193,5,3,7,13,18,15,","0,262,193,5,3,7,13,18,15,","17,271,16,25,3,7,21,26,23,","17,270,16,5,3,7,21,25,23,","47,273,16,5,3,7,19,22,20,","17,271,16,25,3,7,23,27,25,","17,270,16,5,3,7,23,27,25,","17,274,193,5,3,7,17,22,19,","17,261,193,5,3,7,13,18,15,","47,275,16,5,3,7,22,23,22,","47,275,16,5,3,7,21,23,22,","0,276,193,5,3,7,14,19,16,","0,267,16,25,3,7,18,24,20,","17,270,16,5,3,7,23,26,24,","17,270,16,5,3,7,22,26,23,","0,277,193,5,3,7,14,19,16,","0,270,16,5,3,7,20,25,22,","0,272,193,5,3,7,15,21,17,","0,278,193,5,3,7,15,21,17,","17,270,16,5,3,7,19,24,21,","17,270,16,5,3,7,21,25,22,","17,274,193,5,3,7,16,21,18,","17,278,193,5,3,7,16,20,17,","17,270,16,5,3,7,20,24,22,","17,274,193,5,3,7,16,20,18,","0,253,10,25,3,7,22,32,26,","0,267,16,25,3,19,17,23,19,","0,279,16,25,3,19,17,23,19,","0,260,10,25,3,7,25,32,28,","0,260,10,25,3,7,24,32,27,","0,259,16,25,3,7,24,31,26,","0,259,16,25,3,7,22,30,25,","0,259,16,25,3,7,22,29,25,","0,260,10,25,3,7,25,33,28,","0,259,16,25,3,7,23,31,26,","0,259,16,25,3,7,23,29,25,","0,259,16,25,3,9,19,26,22,","24,280,0,25,0,26,137,111,124,.27","24,281,0,25,0,26,137,111,124,.27","24,282,0,25,0,26,129,106,118,.29","24,283,0,25,0,26,129,106,118,.2864","24,284,0,25,0,26,126,99,112,.2997","24,0,0,25,0,26,124,102,113,.2979","24,285,0,25,0,26,124,102,113,.2979","24,286,0,25,0,26,109,108,109,.3093","24,287,0,25,0,26,100,98,99,.3395","24,288,0,5,0,26,94,98,96,.3524","24,289,0,5,0,26,79,80,80,.4231","24,290,0,25,0,26,115,111,113,.2983","24,286,0,25,0,26,109,108,109,.3391","24,291,0,25,0,26,107,102,105,.3222","24,292,0,25,0,26,100,98,99,.3391","24,288,0,5,0,26,94,98,96,.3522","24,290,0,25,0,26,122,119,120,.2798","24,291,0,25,0,26,111,107,110,.3077","24,293,0,25,0,26,109,108,109,.3093","24,294,0,22,0,26,107,111,109,.3097","24,292,0,25,0,26,100,99,100,.3386","24,295,0,22,0,26,98,100,99,.3414","24,288,0,22,0,26,94,98,95,.3536","24,289,0,22,0,26,79,80,80,.4231","24,290,0,25,0,26,117,114,116,.2917","24,286,0,25,0,26,113,111,112,.3016","24,291,0,25,0,26,108,104,106,.3173","24,292,0,25,0,26,106,103,104,.3231","24,294,0,5,0,26,99,103,101,.3341","24,288,0,5,0,26,93,96,94,.3587","24,295,0,5,0,26,93,95,94,.3599","24,289,0,5,0,26,80,80,80,.4216","24,286,0,25,0,26,121,115,118,.2853","24,291,0,25,0,26,113,105,109,.3083","24,292,0,25,0,26,112,105,108,.311","24,296,0,5,0,26,99,96,98,.344","24,297,0,5,0,26,82,80,81,.4144","24,298,0,25,0,26,104,105,105,.3221","24,299,0,25,0,26,99,98,99,.3421","24,300,0,25,0,26,97,94,96,.3527","24,301,0,22,0,26,90,93,91,.3704","24,302,0,22,0,26,89,90,89,.3774","24,303,0,22,0,26,85,86,85,.396","24,304,0,5,0,26,92,95,93,.3614","24,305,0,5,0,26,92,94,93,.363","24,301,0,5,0,26,89,91,90,.3753","24,302,0,5,0,26,88,88,88,.3824","24,306,0,5,0,26,86,87,87,.3882","24,303,0,5,0,26,83,85,84,.4012","24,298,0,25,0,26,114,106,110,.3061","24,299,0,25,0,26,110,102,106,.3174","24,301,0,5,0,26,100,98,99,.3414","24,300,0,25,0,26,102,93,98,.3448","24,304,0,5,0,26,99,97,98,.3438","24,305,0,5,0,26,97,94,96,.3522","24,302,0,5,0,26,96,92,94,.3582","24,303,0,5,0,26,92,89,91,.3713","24,306,0,5,0,26,92,88,91,.372","24,307,0,5,0,26,87,92,89,.3775","24,308,0,5,0,26,85,89,87,.3876","24,309,0,5,0,26,81,85,83,.4063","24,310,0,25,0,26,87,95,90,.3736","24,307,0,22,0,26,87,93,90,.3765","24,311,0,25,0,26,86,92,88,.3809","24,308,0,22,0,26,86,91,88,.3825","24,312,0,25,0,26,83,90,86,.39","24,309,0,22,0,26,82,87,84,.4021","24,313,0,5,0,26,79,85,81,.4153","24,314,0,5,0,26,74,80,77,.4402","24,310,0,25,0,26,85,93,88,.382","24,307,0,5,0,26,85,91,88,.3841","24,311,0,25,0,26,84,90,87,.3895","24,315,0,5,0,26,85,89,87,.3877","24,312,0,25,0,26,82,88,85,.3987","24,309,0,5,0,26,81,85,83,.4075","24,313,0,5,0,26,77,83,79,.4245","24,314,0,5,0,26,72,79,75,.4496","24,316,0,5,0,26,85,91,88,.3841","24,317,0,5,0,26,85,89,87,.3877","24,318,0,5,0,26,81,85,83,.4075","24,314,0,5,0,26,72,78,75,.4506","24,319,0,5,0,26,86,87,86,.3899","24,320,0,5,0,26,86,85,86,.3927","24,321,0,5,0,26,82,84,83,.4068","24,322,0,5,0,26,77,80,78,.4299","24,323,0,5,0,26,76,80,77,.435","24,324,0,5,0,26,87,85,86,.3932","24,325,0,5,0,26,87,85,86,.3932","24,326,0,5,0,26,87,85,86,.3932","24,319,0,5,0,26,83,82,83,.4083","24,321,0,5,0,26,83,82,83,.4083","24,320,0,5,0,26,83,82,83,.4083","24,327,0,5,0,26,78,82,80,.4229","24,328,0,5,0,26,78,82,80,.4229","24,326,0,5,0,26,89,85,87,.3858","24,324,0,5,0,26,87,85,86,.3925","24,325,0,5,0,26,84,81,83,.4064","24,319,0,5,0,26,82,84,83,.4059","24,321,0,5,0,26,82,81,81,.4144","24,320,0,5,0,26,82,81,81,.4149","24,328,0,5,0,26,75,79,77,.4374","24,327,0,5,0,26,75,77,76,.444","24,329,0,5,0,26,99,94,97,.3471","24,330,0,5,0,26,94,93,94,.3599","24,331,0,5,0,26,92,89,91,.3722","24,332,0,5,0,26,91,88,89,.3772","24,333,0,5,0,26,90,85,88,.3852","24,334,0,5,0,26,89,85,87,.3865","24,335,0,5,0,26,87,83,85,.3956","24,336,0,5,0,26,85,82,84,.4027","24,337,0,5,0,26,79,82,80,.4199","24,338,0,5,0,26,74,78,76,.4448","24,339,0,5,0,26,74,76,75,.4481","0,0,340,2,0,21,20,27,23,","0,0,340,25,3,21,20,27,23,","0,0,340,2,3,21,21,29,24,","0,0,340,25,3,21,21,29,24,","0,0,341,2,0,21,15,22,18,","0,0,341,5,0,21,15,22,17,","0,0,341,2,0,12,18,26,21,","0,0,341,5,0,12,17,25,20,","0,0,342,2,0,7,20,27,23,","0,0,342,5,0,7,19,24,21,","0,0,342,2,0,7,20,25,22,","0,0,342,5,0,7,20,24,21,","0,0,343,2,0,21,27,33,30,","0,0,343,5,0,21,26,31,28,","0,0,343,2,0,21,25,33,28,","0,0,343,5,0,21,23,30,26,","0,0,343,5,0,21,24,30,27,","0,0,343,2,0,21,26,31,28,","0,0,343,5,0,21,25,30,27,","0,0,343,2,0,21,25,30,27,","0,0,343,5,0,21,24,29,26,","0,344,345,2,0,346,30,32,31,","0,344,347,2,0,346,26,30,28,","0,344,345,5,0,12,26,29,28,","0,344,347,2,0,346,28,31,29,","0,344,347,2,0,346,29,31,30,","0,344,345,2,0,346,29,32,30,","0,0,343,2,0,21,24,32,27,","0,344,345,5,0,12,26,29,27,","0,344,347,2,0,346,30,31,30,","0,344,345,2,0,346,29,31,30,","0,344,345,5,0,12,26,28,27,","0,344,347,2,348,346,30,31,30,","0,349,347,2,348,346,30,31,30,","0,0,10,5,3,21,20,26,22,","0,0,350,2,0,21,22,29,25,","0,0,350,5,0,21,21,28,24,","0,0,350,5,0,21,21,27,24,","0,0,10,5,3,12,20,25,22,","0,0,10,2,0,12,24,31,26,","0,0,10,5,0,12,22,29,25,","0,0,10,2,0,12,23,31,26,","0,0,10,5,0,12,22,28,24,","0,0,10,5,0,12,22,28,25,","0,0,347,2,0,21,28,32,30,","0,0,347,2,348,21,28,32,30,","0,351,347,2,348,21,28,32,30,","0,0,341,2,0,21,18,28,21,","0,0,341,2,348,21,18,28,21,","0,0,341,5,348,21,17,26,20,","0,0,341,2,0,7,21,31,25,","0,0,341,5,0,7,20,29,23,","0,0,341,2,0,12,21,30,24,","0,0,341,5,0,12,20,29,23,","0,0,341,2,0,12,20,30,24,","17,352,6,2,0,21,24,35,28,","17,352,350,2,0,21,25,35,29,","0,0,10,2,0,21,21,29,24,","0,0,6,2,0,21,19,30,23,","0,0,10,5,0,21,19,27,22,","0,0,10,2,3,21,21,29,24,","0,0,10,5,3,21,19,27,22,","0,0,10,2,3,12,22,32,26,","0,0,10,5,3,7,21,29,24,","0,353,10,5,3,7,21,29,24,","0,0,341,5,0,12,19,27,22,","0,0,6,2,0,21,21,31,24,","0,0,350,25,0,7,22,32,26,","0,0,10,5,3,7,22,30,25,","0,0,10,25,3,7,22,31,25,","0,0,341,25,0,7,20,29,24,","0,0,10,25,3,9,20,28,23,","0,0,341,5,0,7,19,27,22,","0,0,354,25,3,9,17,23,19,","0,0,341,25,0,7,20,30,24,","0,0,10,25,3,9,20,29,23,","0,0,354,25,3,7,17,25,20,","0,0,354,25,3,9,16,23,19,","0,0,10,25,3,7,22,30,25,","0,0,341,25,0,7,19,29,23,","0,0,341,5,0,7,18,26,21,","0,355,354,25,3,7,17,25,20,","0,355,354,25,3,9,16,23,19,","24,0,0,5,0,26,84,77,81,.417","0,0,10,25,3,7,23,34,27,","0,0,10,5,3,7,23,32,26,","0,0,356,25,3,14,20,30,24,","0,0,356,5,3,14,20,28,23,","0,357,356,5,3,14,20,28,23,","0,357,356,25,3,14,20,29,23,","0,0,356,25,3,14,21,31,25,","0,0,356,5,3,14,21,29,24,","0,0,10,5,3,7,22,31,26,","0,357,354,25,3,14,16,24,19,","0,357,354,25,3,9,15,23,18,","0,0,10,25,3,7,22,32,26,","0,0,10,5,3,7,21,31,25,","0,0,10,25,3,14,23,32,26,","0,0,10,5,3,14,21,31,25,","0,0,16,5,3,14,18,25,21,","0,0,16,25,3,14,19,26,21,","0,357,16,25,3,14,18,26,21,","0,357,16,5,3,14,17,25,20,","0,0,16,25,3,14,19,28,22,","0,0,16,5,3,14,18,26,21,","0,357,16,5,3,14,18,26,21,","0,357,16,25,3,14,18,27,21,","0,0,10,25,3,14,23,33,27,","0,0,10,5,3,14,22,30,25,","0,0,16,25,3,14,19,27,22,","0,357,358,25,3,14,13,22,16,","0,357,358,25,3,9,13,21,15,","0,357,358,25,3,14,13,21,16,","0,0,10,5,3,14,21,30,25,","0,357,16,5,3,14,17,26,20,","0,357,358,25,3,14,13,20,15,","0,0,10,25,3,14,22,31,26,","0,0,10,5,3,14,21,30,24,","0,0,16,5,3,14,18,27,21,","0,0,10,25,0,7,22,30,25,","0,0,341,5,0,7,18,27,21,","0,0,16,5,3,7,18,26,21,","47,0,10,25,3,346,23,29,26,","47,0,10,25,3,346,23,29,25,","0,0,10,25,3,14,24,34,28,","0,0,341,5,0,14,18,27,21,","0,0,359,5,3,14,14,25,17,","0,44,10,25,3,7,21,30,25,","0,44,10,5,3,7,21,29,24,","0,44,341,25,0,7,20,29,24,","0,44,341,5,0,7,19,27,22,","0,44,354,25,3,7,16,24,19,","0,355,358,25,3,7,14,21,17,","0,0,354,25,3,7,16,24,18,","0,0,354,25,3,7,16,24,19,","0,0,358,25,3,7,14,21,17,","0,355,358,25,3,7,14,21,16,","0,0,360,22,0,7,15,21,17,","0,0,360,25,0,7,15,22,17,","0,0,360,22,0,7,15,20,17,","0,0,360,22,3,14,14,21,17,","0,0,360,25,3,14,14,23,17,","42,0,16,25,0,14,21,27,23,","42,0,16,22,0,14,20,26,22,","0,0,360,25,3,14,15,20,17,","0,0,360,22,3,14,14,19,16,","0,0,360,25,3,14,14,20,16,","0,0,360,25,3,14,14,19,16,","0,0,360,22,3,14,14,18,16,","0,357,358,22,3,14,11,16,13,","0,0,360,25,3,14,15,19,17,","0,357,358,22,3,14,11,17,13,","24,0,0,5,0,26,96,81,89,.3798","24,0,0,25,0,26,97,82,89,.3769","24,0,0,25,0,26,95,82,88,.3809","24,0,0,25,0,26,100,83,92,.3601","24,361,0,5,0,26,98,80,89,.3761","24,362,0,5,0,26,93,77,86,.3976","24,361,0,25,0,26,100,83,92,.3682","24,362,0,25,0,26,100,83,91,.3684","24,363,0,5,0,26,98,80,89,.3798","24,0,0,5,0,26,93,77,85,.3971","24,364,0,5,0,26,87,72,80,.4236","24,365,0,5,0,26,87,72,80,.4236","24,361,0,25,0,26,117,93,105,.3208","24,362,0,25,0,26,117,93,105,.3208","24,361,0,5,0,26,110,88,99,.3402","24,362,0,5,0,26,110,88,99,.3402","24,366,0,5,0,26,103,81,92,.3666","24,367,0,5,0,26,92,74,83,.41","0,0,341,2,0,21,17,24,19,","0,0,341,5,0,21,16,23,18,","24,361,0,5,0,26,93,78,86,.3935","24,362,0,5,0,26,93,78,86,.3935","0,0,10,2,3,12,24,30,26,","0,0,10,5,3,12,22,29,24,","0,0,10,2,3,12,23,30,26,","0,0,10,2,3,12,24,29,26,","0,0,10,5,3,12,23,28,25,","0,0,341,2,0,7,19,27,22,","0,0,341,2,0,7,19,26,22,","0,0,341,5,0,7,18,25,21,","0,0,10,2,3,12,21,28,24,","0,0,10,5,3,12,21,26,23,","0,0,341,5,0,12,18,25,20,","0,0,10,2,3,12,22,29,24,","0,0,10,5,3,12,21,27,23,","0,0,341,5,0,12,18,26,21,","0,0,341,2,0,12,19,26,21,","0,368,10,5,3,12,20,23,21,","0,368,10,2,3,12,20,23,21,","0,369,10,5,3,12,20,23,21,","0,369,10,2,3,12,20,23,21,","0,0,341,5,0,12,18,25,21,","0,0,341,5,0,12,17,24,20,","0,0,341,2,0,12,18,25,20,","0,0,10,2,3,12,21,27,23,","0,0,341,5,0,21,17,26,20,","0,0,354,5,3,21,16,23,18,","0,0,341,2,0,21,18,28,22,","0,0,354,5,0,21,16,23,18,","0,0,341,2,0,21,19,28,22,","0,0,350,2,0,12,22,27,24,","0,0,341,2,0,12,20,26,22,","0,0,10,2,0,12,21,28,24,","0,0,350,2,0,12,21,27,23,","0,0,10,5,0,12,21,27,23,","0,0,10,2,0,12,22,29,25,","0,0,10,5,0,12,22,27,24,","0,0,341,2,0,12,20,27,22,","0,0,341,5,0,12,19,26,21,","0,0,341,2,0,12,19,27,22,","0,0,341,2,0,12,19,26,22,","24,0,0,5,0,26,103,88,96,.3522","24,0,0,25,0,26,99,84,92,.3663","24,0,0,2,0,26,114,95,104,.3229","24,370,0,2,0,26,103,86,95,.3564","24,0,0,5,0,26,102,87,95,.3564","24,0,0,25,0,26,106,85,95,.3534","24,371,0,5,0,26,92,77,85,.3967","24,0,0,5,0,26,102,86,94,.3574","24,0,0,2,0,346,125,104,115,.294","24,0,0,2,0,26,125,104,115,.294","24,0,0,2,0,26,128,110,119,.283","24,0,0,2,0,346,127,108,118,.2866","24,0,0,2,0,346,131,109,120,.2811","24,0,0,2,0,26,131,109,120,.2811","0,0,10,25,3,9,21,29,24,","0,0,341,25,0,7,19,28,22,","0,0,341,25,0,9,18,27,21,","0,0,360,25,3,7,17,28,20,","0,0,360,25,3,9,16,25,19,","0,0,10,25,3,9,20,30,23,","0,0,341,25,0,9,16,28,20,","0,0,360,25,3,7,17,27,20,","0,0,358,25,3,9,14,20,16,","0,0,358,25,3,14,12,20,15,","0,0,358,25,3,14,13,21,15,","0,0,341,25,0,7,19,29,22,","0,0,341,25,0,9,16,27,20,","0,0,360,25,3,14,16,27,20,","0,0,360,25,3,9,16,24,19,","0,0,341,25,0,14,19,29,22,","0,0,341,25,0,9,16,26,20,","0,0,358,25,3,14,13,21,16,","0,0,10,25,3,9,19,29,22,","0,0,341,25,0,14,18,29,22,","0,0,360,25,3,14,16,26,20,","0,0,10,25,3,9,19,28,22,","0,0,372,2,0,346,24,26,25,","42,0,373,25,0,21,22,30,25,","42,0,373,22,0,21,20,28,23,","0,0,350,25,0,9,19,26,22,","0,0,350,22,0,21,19,24,21,","0,0,341,25,0,21,18,25,21,","0,0,341,22,0,21,17,24,20,","0,374,341,25,0,21,15,17,16,","0,0,341,25,0,7,18,25,20,","42,375,373,22,0,21,19,22,20,","0,0,341,22,0,7,17,24,19,","0,375,341,22,0,7,16,18,17,","0,374,341,25,0,7,15,15,15,","0,0,350,25,0,21,20,26,22,","42,0,373,25,0,21,20,30,23,","42,0,373,22,0,21,19,28,22,","42,375,373,22,0,21,18,22,19,","0,0,350,25,0,21,19,25,22,","0,0,341,25,0,7,18,25,21,","0,0,356,25,0,7,20,25,22,","0,0,356,22,0,7,19,23,21,","0,0,356,25,0,7,18,23,20,","0,0,356,22,0,7,17,21,19,","0,376,356,22,0,7,17,19,18,","0,375,356,22,0,7,16,16,16,","0,0,356,25,0,7,20,24,22,","0,0,356,25,0,7,19,24,21,","0,0,356,22,0,7,18,22,20,","0,376,356,22,0,7,17,20,18,","0,375,356,22,0,7,17,17,17,","0,377,356,22,0,7,16,16,16,","0,0,356,25,0,7,19,23,20,","0,0,356,22,0,7,17,22,19,","0,0,360,25,3,378,17,28,21,","0,0,360,25,3,7,16,29,20,","0,0,358,25,3,378,15,22,18,","0,0,358,25,3,7,13,23,16,","0,0,360,25,3,7,15,26,19,","0,0,360,25,3,378,16,25,19,","0,0,360,25,3,7,15,25,18,","0,379,358,25,3,7,14,23,17,","0,380,358,25,3,378,13,19,15,","0,0,360,25,3,7,15,27,19,","0,0,360,25,3,7,16,24,19,","0,0,360,25,0,7,16,24,19,","0,379,381,25,3,7,12,21,15,","0,382,381,25,3,7,12,19,14,","0,0,360,25,3,7,16,25,19,","0,379,381,25,3,7,12,20,14,","0,380,383,25,3,7,12,18,14,","17,384,360,5,3,7,16,24,19,","17,385,360,5,3,7,16,24,19,","17,386,383,5,3,7,12,19,14,","0,0,343,2,0,21,30,40,34,","0,387,343,2,0,21,30,40,34,","0,388,343,2,0,9,28,40,33,","0,0,343,2,0,9,28,39,32,","0,388,343,2,0,21,26,37,30,","0,389,343,2,0,21,26,36,30,","0,389,390,2,0,9,25,35,29,","0,389,390,2,0,21,22,34,26,","42,0,340,2,0,12,31,47,37,","0,387,343,2,0,21,29,39,33,","0,391,343,2,0,21,29,38,32,","0,391,343,2,0,9,28,37,31,","0,392,343,2,0,21,28,37,31,","42,391,340,2,0,12,30,45,35,","0,0,343,2,0,21,29,40,33,","0,0,343,2,0,9,27,40,32,","0,391,343,2,0,9,27,38,31,","42,0,340,2,0,12,31,48,37,","0,0,343,2,0,346,30,38,33,","0,0,343,2,0,21,28,38,32,","0,391,343,2,0,21,28,38,32,","0,387,343,2,0,21,28,38,32,","0,0,6,2,0,21,22,31,26,","0,0,6,2,348,21,22,31,26,","0,0,6,5,0,21,20,28,23,","0,0,6,5,348,21,20,28,23,","0,0,341,2,0,21,17,24,20,","0,0,6,2,0,21,21,31,25,","0,0,6,2,348,21,21,31,25,","42,0,340,5,0,21,28,38,32,","42,0,340,2,0,21,28,39,32,","0,0,1,2,0,21,26,32,28,","0,0,1,5,0,21,24,30,26,","0,0,10,2,3,12,22,29,25,","0,0,10,5,3,12,22,28,24,","0,0,1,5,0,21,25,30,27,","0,0,1,2,0,21,26,31,28,","0,0,1,2,0,346,26,28,27,","0,0,1,5,0,7,24,29,26,","0,0,1,2,0,346,26,29,27,","0,0,1,5,0,7,25,29,26,","24,0,0,2,0,26,117,99,108,.311","24,0,0,5,0,26,101,90,96,.3512","24,0,0,2,0,26,117,100,109,.3124","24,361,0,5,0,26,112,95,103,.3262","24,362,0,5,0,26,103,88,96,.3517","24,0,0,2,0,26,117,100,108,.3108","24,362,0,5,0,26,103,88,96,.3511","0,393,394,25,0,21,11,16,13,","0,395,394,25,0,21,11,16,12,","0,0,350,2,0,21,22,31,25,","0,0,341,2,348,21,19,28,22,","0,389,341,2,348,21,18,29,22,","396,397,341,2,0,21,17,25,20,","0,0,350,2,0,21,22,30,25,","0,0,341,2,348,21,18,28,22,","0,0,1,2,0,21,27,36,30,","0,389,350,2,0,21,23,33,27,","0,0,10,2,0,7,22,32,26,","0,0,10,2,3,12,22,33,26,","0,0,1,2,0,346,29,36,32,","0,0,10,2,0,12,22,33,26,","0,0,1,2,0,346,27,35,30,","0,0,1,2,0,346,28,36,31,","17,0,390,2,0,346,47,46,46,","17,0,390,2,0,346,49,43,46,","0,0,360,25,0,9,14,22,17,","0,0,360,25,3,21,14,20,16,","0,0,360,25,3,9,14,22,17,","0,0,360,25,3,21,14,22,16,","0,398,399,25,348,21,18,23,20,","0,398,400,25,0,21,16,23,19,","0,398,400,25,348,21,16,23,19,","0,401,399,22,348,21,17,22,19,","0,398,400,25,0,7,16,22,18,","0,401,400,22,0,21,16,22,18,","0,401,400,22,348,21,16,22,18,","0,402,400,25,0,21,15,20,17,","0,398,360,25,0,7,15,21,17,","0,403,400,22,0,21,15,19,17,","0,401,400,22,0,7,15,21,17,","0,401,360,22,0,7,15,21,17,","0,398,399,25,348,21,18,24,20,","0,401,400,22,0,7,15,20,17,","0,401,360,22,0,7,15,20,17,","0,398,360,25,3,7,15,21,17,","0,401,360,22,3,7,15,20,17,","0,404,356,25,0,7,20,23,21,","0,404,356,25,0,7,19,22,20,","0,405,356,22,0,7,19,22,20,","0,406,400,25,0,7,17,24,19,","0,404,400,25,0,7,17,23,19,","0,405,356,22,0,7,18,21,19,","0,405,400,22,0,7,16,22,18,","0,407,399,25,0,21,15,19,17,","0,404,399,25,0,21,16,21,17,","0,404,400,25,0,21,15,21,17,","0,404,400,25,348,21,15,20,17,","0,408,400,22,0,7,15,20,17,","0,405,399,22,0,21,15,20,17,","0,405,400,22,0,21,15,20,17,","0,405,360,22,3,14,16,20,17,","0,409,400,25,0,21,15,22,17,","0,410,400,22,0,21,15,21,17,","0,407,400,25,0,21,14,19,16,","0,408,399,22,0,21,14,18,16,","0,408,400,22,0,21,14,18,16,","0,405,400,22,348,21,15,19,16,","0,411,399,22,0,21,14,17,15,","0,411,400,22,0,21,14,17,15,","42,0,16,25,0,14,23,33,27,","42,0,16,22,0,14,23,29,25,","0,0,356,25,0,7,20,23,21,","0,0,356,22,0,7,19,22,20,","0,0,356,25,0,7,19,22,20,","0,0,400,25,0,7,17,24,20,","0,0,400,22,0,14,16,22,19,","0,0,400,25,0,7,17,23,19,","0,0,400,22,0,7,16,22,18,","0,412,400,22,0,7,16,21,18,","0,0,399,22,0,21,15,20,17,","0,0,399,25,0,21,16,21,17,","0,0,400,22,0,21,15,20,17,","0,0,400,25,0,21,15,21,17,","0,0,360,22,3,14,16,20,17,","0,374,399,25,0,21,15,19,17,","0,412,360,22,3,14,15,19,17,","0,0,400,22,348,21,14,18,16,","0,0,400,25,348,21,15,19,16,","0,412,399,22,0,21,14,18,16,","0,412,400,22,0,21,14,18,16,","0,374,399,22,0,21,14,16,15,","0,374,400,22,0,21,14,17,15,","0,374,400,25,0,21,14,18,15,","0,412,360,22,3,14,14,18,15,","42,0,16,22,0,14,22,26,24,","0,0,360,22,3,14,16,21,18,","0,412,400,22,0,14,16,21,18,","0,0,360,22,3,14,15,20,17,","0,412,400,22,0,14,15,21,17,","0,0,400,22,0,7,14,21,16,","0,0,400,25,0,21,14,21,16,","0,412,360,22,3,14,14,19,16,","0,412,400,22,0,21,13,18,15,","0,374,400,22,0,21,13,17,14,","0,374,400,25,0,21,13,18,14,","42,0,16,25,0,14,23,31,26,","42,0,16,22,0,14,22,26,23,","42,376,16,22,0,14,20,23,21,","0,0,356,22,0,7,17,20,18,","0,0,400,22,0,14,16,20,18,","0,0,400,25,0,7,16,21,18,","0,0,400,22,0,7,15,20,17,","0,374,400,25,0,14,15,18,17,","0,376,356,22,0,7,16,18,17,","0,0,400,22,0,14,15,19,16,","0,374,400,22,0,14,15,17,16,","0,376,360,22,3,14,14,18,16,","0,374,400,22,0,7,14,17,15,","0,374,400,25,0,7,14,17,15,","0,376,400,22,0,14,14,17,15,","0,376,400,22,348,21,14,16,15,","0,375,360,22,3,14,14,17,15,","0,376,360,22,3,14,13,17,14,","42,0,16,25,0,14,24,29,26,","42,0,16,22,0,14,22,27,24,","42,376,16,22,0,14,21,23,22,","0,0,356,22,0,7,18,21,19,","0,0,400,25,0,14,17,21,19,","0,0,400,25,0,14,16,20,18,","0,0,400,25,348,14,16,20,18,","0,0,400,22,0,14,16,20,17,","0,0,400,22,348,14,15,19,17,","0,376,356,22,0,7,17,18,17,","0,376,400,22,348,14,15,19,17,","0,374,400,25,0,14,15,18,16,","0,376,400,22,0,14,15,18,16,","42,0,16,25,0,14,23,29,26,","42,0,16,22,0,14,23,27,24,","42,0,16,22,0,14,21,24,23,","42,375,16,22,0,14,20,22,21,","0,0,356,25,0,7,18,22,20,","0,0,356,25,0,7,17,21,19,","0,0,356,22,0,7,17,19,18,","0,0,400,25,0,14,16,21,18,","0,0,400,22,0,14,15,19,17,","0,376,356,22,0,7,16,17,17,","0,0,400,25,0,14,15,19,16,","0,376,356,22,0,7,16,17,16,","0,376,400,22,0,14,15,19,16,","0,374,400,22,0,14,14,17,15,","0,376,360,22,3,14,14,17,15,","42,0,16,22,0,14,22,25,23,","42,376,16,22,0,14,21,24,23,","42,376,16,22,0,14,21,24,22,","42,375,16,22,0,14,20,23,21,","0,0,400,22,0,14,16,19,17,","0,374,400,22,0,14,14,16,15,","42,0,16,25,0,14,23,28,25,","42,413,16,22,0,14,22,26,24,","42,414,16,22,0,14,21,24,23,","42,415,16,22,0,14,20,23,21,","0,0,356,25,0,7,18,21,20,","0,413,356,25,0,7,17,21,19,","0,416,356,22,0,7,17,21,19,","0,417,356,22,0,7,17,20,18,","0,413,400,25,0,14,16,21,18,","0,418,400,22,348,14,15,19,17,","0,413,400,22,0,14,16,20,17,","0,0,400,25,0,14,16,20,17,","0,419,356,22,0,7,16,17,17,","0,420,356,22,0,7,16,17,17,","0,421,400,22,348,14,15,19,17,","0,422,400,22,0,14,15,18,16,","24,0,0,5,0,26,72,62,67,.5053","24,0,0,5,0,26,67,59,63,.5338","24,423,0,22,0,26,77,63,70,.4833","24,424,0,22,0,26,77,63,70,.4833","24,361,0,22,0,26,74,61,68,.4991","24,425,0,22,0,26,74,61,68,.4988","24,426,0,22,0,26,73,60,66,.5078","24,362,0,22,0,26,70,59,64,.5236","24,427,0,22,0,26,78,63,70,.4784","24,428,0,22,0,26,75,61,68,.4955","24,429,0,22,0,26,75,61,68,.4948","24,430,0,22,0,26,75,61,68,.4955","24,431,0,22,0,26,74,60,67,.5028","24,432,0,22,0,26,69,59,64,.5242","17,433,400,25,0,7,18,24,20,","17,433,400,22,0,7,16,21,18,","0,0,343,2,0,9,28,38,32,","0,85,343,2,0,9,28,38,32,","0,0,343,2,0,21,27,36,30,","0,85,343,2,0,21,27,36,30,","0,0,390,2,0,434,26,34,29,","0,435,343,2,0,9,26,33,29,","0,85,390,2,0,434,26,34,29,","0,101,343,2,0,9,26,33,29,","0,0,390,2,0,21,24,34,28,","0,435,343,2,0,21,25,33,28,","0,85,390,2,0,21,24,34,28,","0,101,343,2,0,21,25,33,28,","0,0,343,2,0,9,28,37,32,","0,85,343,2,0,9,28,37,32,","0,0,343,2,0,21,27,35,30,","0,85,343,2,0,21,27,35,30,","0,0,390,2,0,434,26,35,29,","0,85,390,2,0,434,26,35,29,","0,0,390,2,0,21,25,34,28,","0,85,390,2,0,21,25,34,28,","0,0,343,2,0,9,27,38,31,","0,0,343,2,0,21,26,34,29,","0,85,343,2,0,21,26,34,29,","0,0,436,2,0,346,31,40,34,","0,0,436,2,0,434,30,39,33,","0,0,436,2,0,346,30,38,33,","0,437,436,2,0,346,30,37,33,","0,437,436,2,0,434,29,37,32,","0,437,436,2,0,434,29,38,32,","0,0,436,2,0,434,29,38,33,","24,0,0,2,0,26,128,109,119,.2834","0,438,400,25,0,21,16,23,19,","0,438,400,25,348,21,16,23,18,","0,439,400,22,0,21,15,22,18,","0,439,400,22,348,21,15,22,18,","0,438,400,25,348,21,16,23,19,","0,438,400,25,0,21,15,22,18,","0,438,400,25,348,21,15,22,18,","0,438,360,25,3,14,14,23,17,","0,439,400,22,0,21,14,21,16,","0,439,400,22,348,21,14,21,16,","0,439,360,22,3,14,14,20,16,","0,0,400,25,0,14,15,20,17,","0,0,400,22,0,14,14,19,16,","0,0,400,22,0,14,15,18,16,","42,0,16,25,0,14,21,26,23,","0,0,360,25,3,14,15,19,16,","42,0,16,22,0,14,20,24,22,","0,439,400,22,0,21,16,22,18,","0,439,400,22,348,21,16,22,18,","0,439,360,22,3,14,14,22,17,","0,439,400,22,0,21,15,21,17,","0,439,400,22,348,21,15,21,17,","42,0,16,25,0,14,21,28,24,","0,0,400,22,0,14,15,20,17,","0,0,400,22,0,14,14,18,16,","42,0,16,25,0,14,22,26,24,","0,0,345,2,0,346,29,33,31,","0,0,347,2,0,346,28,31,29,","0,0,345,5,0,12,26,30,28,","0,0,347,2,0,346,29,31,30,","0,0,345,5,0,12,26,29,27,","0,0,347,2,348,346,30,31,30,","0,351,347,2,348,346,30,31,30,","0,0,10,2,3,12,20,26,22,","0,0,341,2,0,12,18,27,21,","0,389,341,2,0,12,18,26,21,","0,389,341,5,0,12,17,25,20,","0,0,342,2,0,7,20,26,22,","0,0,343,5,0,21,24,31,27,","0,0,347,2,0,21,28,31,29,","0,0,6,2,0,12,23,36,27,","0,0,6,2,348,12,23,36,27,","0,0,341,2,348,12,19,31,23,","0,0,341,5,348,12,18,28,22,","0,0,341,25,0,7,19,30,23,","0,0,341,25,348,7,19,30,23,","0,0,341,5,348,7,18,27,21,","0,0,440,25,441,7,16,25,19,","0,0,442,25,3,7,15,24,18,","47,0,341,2,0,346,32,33,32,","0,0,341,2,0,12,18,28,22,","0,0,341,2,0,12,19,28,22,","47,0,341,2,0,346,29,30,30,","0,0,341,2,0,21,17,25,20,","0,0,341,2,348,21,17,25,20,","0,0,440,25,3,9,15,23,18,","0,0,442,25,3,7,15,25,18,","0,443,442,25,3,7,15,25,18,","0,0,442,25,3,9,14,23,17,","0,443,442,25,3,9,14,23,17,","0,443,358,25,3,7,13,22,16,","0,81,341,5,0,7,18,27,21,","0,444,442,25,3,7,15,25,18,","0,444,442,25,3,9,14,23,17,","0,444,358,25,3,7,13,22,16,","0,445,442,25,3,7,15,24,18,","0,445,442,25,3,9,14,23,17,","0,446,358,25,3,9,13,21,16,","0,446,358,25,3,7,13,21,15,","0,447,358,25,33,7,10,17,13,","0,446,358,25,3,7,12,21,15,","0,448,16,5,0,7,17,26,20,","0,449,16,5,3,7,16,23,19,","24,450,0,5,0,26,104,91,98,.3452","24,451,0,5,0,26,92,81,87,.39","24,452,0,5,0,26,90,79,85,.4","24,453,0,5,0,26,82,73,78,.4337","24,454,0,5,0,26,74,66,70,.48","24,455,0,5,0,26,104,91,98,.3452","24,456,0,5,0,26,94,82,88,.35","24,457,0,5,0,26,94,82,88,.38","24,458,0,5,0,26,92,81,87,.35","24,459,0,5,0,26,90,79,85,.35","24,460,0,5,0,26,82,73,78,.4337","24,461,0,5,0,26,74,66,70,.43","24,455,0,5,0,26,100,89,95,.3558","24,456,0,5,0,26,93,79,86,.3914","24,457,0,5,0,26,93,79,86,.3914","24,458,0,5,0,26,91,78,85,.4","24,459,0,5,0,26,89,76,83,.41","24,461,0,5,0,26,77,68,72,.4659","0,462,343,2,3,21,28,38,32,","0,0,343,2,3,9,27,38,31,","0,0,343,2,3,21,27,36,30,","0,0,372,2,0,9,25,35,29,","0,0,6,2,0,21,23,34,27,","0,0,372,2,348,21,24,33,27,","0,81,6,2,0,9,23,33,26,","0,81,6,2,0,21,22,31,25,","0,0,341,22,0,7,18,25,21,","0,0,341,25,0,7,19,26,21,","0,0,440,5,441,7,14,22,17,","0,0,440,25,441,7,14,22,17,","0,444,442,5,3,7,13,19,15,","0,444,358,5,3,7,12,17,13,","0,0,341,5,0,7,17,24,20,","0,0,440,5,441,7,14,21,16,","0,0,442,5,3,7,13,19,15,","0,0,358,5,3,7,12,17,13,","47,0,463,5,0,21,29,29,29,","0,0,6,2,0,464,19,25,21,","0,0,341,5,0,21,16,24,19,","0,0,341,2,348,21,17,25,19,","0,444,465,25,3,9,12,21,15,","0,0,465,25,3,9,12,19,14,","0,0,343,25,3,9,26,35,30,","0,0,343,25,3,21,25,36,29,","0,0,436,2,3,434,31,38,34,","0,0,343,2,3,434,28,33,30,","0,466,343,2,3,434,28,33,30,","0,0,436,2,3,21,27,33,29,","0,0,343,2,3,21,24,32,27,","0,466,343,2,3,21,24,32,27,","0,467,463,5,0,12,24,30,26,","0,49,343,2,3,21,22,30,25,","0,0,343,2,3,9,25,32,28,","0,0,343,2,3,21,22,30,25,","0,0,343,2,3,9,25,33,28,","0,0,6,2,0,12,22,30,25,","0,0,6,5,0,12,21,29,24,","24,0,0,2,0,26,121,103,112,.2998","24,0,0,2,0,26,127,104,116,.2918","24,468,0,2,0,26,121,100,110,.3053","24,469,0,22,0,26,99,84,92,.3682","24,470,0,2,0,26,104,81,92,.3661","24,471,0,2,0,26,82,75,79,.4273","0,0,472,22,0,14,20,22,21,","0,0,473,22,0,14,18,20,19,","0,474,472,22,0,378,17,19,18,","0,475,472,22,0,14,18,18,18,","0,476,472,22,0,378,16,18,17,","0,476,473,22,0,14,17,18,17,","0,475,473,22,0,14,17,17,17,","0,0,472,22,0,378,20,21,20,","0,0,473,22,0,14,19,20,19,","0,475,472,22,0,14,18,17,18,","0,476,472,22,0,378,16,17,17,","0,476,473,22,0,14,17,17,17,","0,477,16,22,0,14,15,16,15,","0,0,472,22,0,14,20,21,20,","0,0,473,22,0,14,19,21,20,","0,474,472,22,0,14,18,18,18,","0,474,473,22,0,14,18,18,18,","0,476,472,22,0,14,17,17,17,","0,474,472,22,0,378,16,18,17,","0,475,472,22,0,378,16,18,17,","0,0,472,22,0,14,18,22,20,","0,478,473,22,0,14,19,21,20,","0,0,472,22,0,378,18,21,19,","0,0,473,22,0,14,17,18,18,","0,476,472,22,0,14,17,19,18,","0,475,472,22,0,14,17,19,18,","0,476,472,22,0,378,17,18,17,","0,0,473,22,0,14,17,17,17,","0,0,479,5,0,7,25,28,26,","0,0,10,22,0,7,21,26,23,","0,0,479,5,0,7,25,29,26,","0,0,479,22,0,7,25,30,27,","0,475,479,22,0,7,23,26,24,","0,0,10,22,0,7,21,27,23,","17,0,372,2,0,346,41,36,39,","47,480,372,2,0,346,40,36,38,","17,0,372,2,0,346,42,38,40,","47,480,372,2,0,346,41,38,39,","0,0,481,2,0,21,27,29,28,","0,0,372,5,0,21,23,29,25,","0,0,10,2,0,21,20,30,24,","0,0,10,5,0,21,20,28,23,","0,0,11,2,0,21,18,26,21,","0,0,473,5,0,21,17,24,20,","0,0,11,5,0,21,17,24,20,","0,0,10,2,0,21,20,29,24,","0,0,10,5,0,21,20,27,23,","0,0,11,2,0,21,17,26,20,","0,0,11,5,0,21,17,24,19,","0,0,11,5,0,21,17,23,19,","0,0,10,2,0,7,22,29,25,","0,0,10,5,0,7,21,28,23,","0,0,473,5,0,7,19,26,21,","0,0,10,2,0,7,21,29,24,","0,0,473,5,0,7,19,25,21,","0,0,340,2,0,21,23,31,26,","0,0,340,5,0,21,22,29,25,","0,0,10,5,0,21,21,28,23,","0,0,1,2,0,21,23,30,26,","0,0,10,2,0,21,22,29,25,","0,0,1,5,0,21,22,28,24,","0,0,350,2,0,21,21,29,24,","0,351,350,2,348,21,21,29,24,","0,0,10,2,0,21,21,28,24,","0,0,10,5,0,21,21,27,23,","0,0,479,2,0,7,27,33,30,","0,0,479,5,0,7,26,31,28,","0,0,10,5,0,7,23,31,26,","0,0,479,2,0,7,28,34,30,","0,0,10,5,0,7,22,31,26,","0,0,479,2,0,7,27,34,30,","0,0,479,5,0,7,26,32,28,","17,0,350,2,0,346,44,37,41,","47,0,350,2,0,346,43,38,41,","17,0,350,22,0,346,43,37,40,","47,0,350,2,0,346,43,38,40,","47,0,350,2,0,346,42,37,40,","17,0,350,22,0,346,42,36,39,","17,0,350,2,0,346,42,36,39,","0,0,20,25,0,21,16,22,18,","0,0,20,22,0,21,15,20,17,","0,482,20,25,0,21,15,21,17,","0,482,20,22,0,21,14,20,16,","0,0,20,25,0,21,15,21,18,","0,482,20,25,0,21,15,20,17,","0,482,20,22,0,21,15,19,16,","0,0,20,25,0,14,17,24,20,","0,0,20,22,0,14,17,22,19,","0,483,20,25,0,14,17,23,19,","0,483,20,22,0,14,16,21,18,","0,0,20,25,0,14,17,23,19,","0,0,20,22,0,14,16,22,18,","0,484,20,22,0,14,15,19,17,","0,484,20,22,0,14,16,19,17,","0,0,20,25,0,14,16,24,19,","0,0,20,22,0,14,15,22,18,","0,0,472,2,0,21,19,27,22,","0,0,472,5,0,21,18,26,21,","0,0,11,2,0,21,17,24,20,","0,351,11,2,348,21,17,24,20,","0,0,11,5,0,21,16,23,19,","0,351,11,5,348,21,16,23,19,","0,0,20,5,0,21,16,22,18,","0,0,472,5,0,21,18,25,21,","0,0,11,5,0,21,16,22,19,","0,351,11,5,348,21,16,22,18,","0,0,472,25,0,14,21,28,24,","0,0,472,22,0,14,20,27,23,","0,0,16,22,0,14,18,24,20,","0,351,485,22,348,14,16,23,19,","0,0,16,25,0,14,18,26,21,","0,484,472,22,0,14,19,23,21,","0,0,472,25,0,14,20,28,23,","0,0,472,22,0,14,20,26,22,","0,484,472,22,0,14,19,22,21,","0,0,16,25,0,14,18,25,20,","0,484,472,22,0,14,19,21,20,","0,351,485,22,348,14,16,24,19,","0,351,485,22,348,14,17,25,20,","0,351,485,22,348,14,17,24,20,","0,0,472,25,0,14,20,29,24,","0,0,16,22,0,14,18,25,21,","0,0,16,25,0,14,18,25,21,","0,0,16,22,0,14,18,25,20,","0,486,472,22,0,14,19,23,21,","0,486,16,22,0,14,17,22,19,","17,0,485,25,0,14,27,29,28,","17,0,485,22,0,14,23,26,25,","17,0,485,25,0,14,27,28,27,","17,487,485,25,0,14,25,26,26,","17,487,485,22,0,14,23,24,23,","0,488,473,25,0,21,18,24,21,","0,489,473,25,0,21,19,25,21,","0,490,11,25,348,21,18,24,20,","0,489,473,22,0,21,18,23,20,","0,489,20,25,0,21,17,24,20,","0,491,473,22,0,21,18,22,19,","0,490,11,22,348,21,17,22,19,","0,492,20,25,0,21,16,22,18,","0,490,493,25,348,21,15,22,18,","0,489,20,22,0,21,16,22,18,","0,492,20,22,0,21,15,20,17,","0,490,493,22,348,21,15,21,17,","0,494,493,22,348,21,14,19,16,","0,494,493,25,348,21,14,20,16,","0,489,473,25,0,21,19,26,22,","0,495,473,25,0,21,18,24,21,","0,496,473,25,0,21,19,24,21,","0,489,20,25,0,14,18,25,21,","0,496,20,25,0,14,18,23,20,","0,489,20,22,0,14,17,23,20,","0,497,473,22,0,21,18,22,19,","0,498,20,22,0,14,17,21,19,","0,498,20,25,0,14,17,22,19,","0,496,473,22,0,21,17,21,19,","0,496,20,22,0,14,17,22,19,","0,490,11,22,348,21,17,23,19,","0,499,493,22,348,21,15,20,17,","0,500,493,22,348,21,14,19,16,","0,500,493,25,348,21,14,20,16,","0,501,20,22,0,14,15,18,16,","42,489,16,25,0,14,22,30,25,","42,496,16,25,0,14,22,28,24,","42,502,16,22,0,14,21,28,24,","0,496,473,25,0,14,20,25,22,","42,496,16,22,0,14,20,25,22,","42,489,16,22,0,14,20,25,22,","0,490,485,25,348,21,20,25,22,","0,489,473,25,0,14,20,26,22,","0,489,485,25,0,21,19,25,22,","0,495,473,25,0,14,19,25,21,","0,497,473,22,0,14,19,24,21,","0,496,485,25,0,21,19,24,21,","0,499,485,25,348,21,19,24,21,","0,489,473,22,0,14,19,24,21,","0,496,473,22,0,14,18,23,20,","0,490,485,22,348,21,18,23,20,","0,489,485,22,0,21,18,23,20,","0,498,20,25,0,14,17,21,19,","0,496,485,22,0,21,17,22,19,","0,496,20,25,0,14,17,22,19,","0,499,485,22,348,21,17,22,19,","0,490,493,25,348,14,17,23,19,","0,489,20,22,0,14,17,23,19,","0,489,493,25,0,14,17,23,19,","0,498,20,22,0,14,16,21,18,","0,496,493,25,0,14,16,21,18,","0,503,493,25,348,14,16,21,18,","0,490,493,22,348,14,16,22,18,","0,489,493,22,0,14,16,22,18,","0,500,493,22,348,14,15,19,17,","0,500,493,25,348,14,16,20,17,","0,504,493,22,0,14,15,19,17,","0,504,493,25,0,14,16,20,17,","0,496,493,22,0,14,16,20,17,","0,503,493,22,348,14,16,20,17,","0,490,485,25,348,21,19,25,22,","0,496,473,25,0,14,19,25,21,","0,503,485,25,348,21,19,24,21,","0,497,473,22,0,14,18,23,20,","0,503,485,22,348,21,17,22,19,","0,505,20,22,0,14,17,21,19,","0,505,20,25,0,14,17,22,19,","0,496,20,22,0,14,16,22,18,","0,500,493,25,348,14,15,20,17,","0,503,493,22,348,14,15,20,17,","0,500,493,22,348,14,14,19,16,","42,496,16,25,0,14,21,28,24,","42,489,16,25,0,14,21,29,24,","0,489,473,22,0,14,18,23,20,","0,489,20,25,0,14,17,23,19,","0,490,493,22,348,14,15,21,18,","0,489,20,22,0,14,16,22,18,","42,489,16,22,0,14,20,27,23,","0,490,485,25,348,14,20,24,21,","0,490,485,22,348,14,19,22,20,","0,490,493,25,348,14,17,24,20,","0,489,473,22,0,14,18,24,20,","0,489,20,22,0,14,18,23,20,","0,489,20,25,0,14,18,24,20,","0,490,493,22,348,14,16,22,19,","0,490,493,25,348,14,17,24,19,","0,506,20,22,0,14,16,20,18,","0,507,20,22,0,14,15,16,15,","0,501,20,22,0,14,14,18,15,","0,490,485,25,348,14,19,24,21,","0,489,473,22,0,14,17,23,20,","0,489,473,25,0,14,18,25,21,","0,489,20,25,0,14,18,24,21,","0,490,485,25,348,14,19,23,20,","0,490,493,25,348,14,17,25,20,","0,490,493,22,348,14,17,22,19,","0,508,493,22,348,14,15,20,17,","0,507,20,22,0,14,14,16,15,","0,509,510,22,0,14,10,15,12,","0,489,473,25,0,14,19,25,21,","0,489,20,25,0,14,17,25,20,","0,489,20,22,0,14,16,24,19,","0,489,493,22,0,14,16,24,19,","0,489,493,25,0,14,16,24,19,","0,506,20,22,0,14,16,21,18,","0,506,493,22,0,14,15,20,17,","0,501,20,22,0,14,14,18,16,","0,509,510,22,3,14,10,15,12,","17,489,20,25,0,14,25,26,25,","17,489,20,22,0,14,24,24,24,","17,489,20,25,0,14,25,25,25,","17,489,20,22,0,14,23,23,23,","17,489,20,22,0,14,22,24,23,","17,489,20,25,0,14,23,25,24,","24,511,0,5,0,26,78,63,70,.4791","24,0,0,5,0,26,76,61,68,.4936","24,487,0,5,0,26,73,60,66,.5071","24,512,0,5,0,26,78,63,70,.4791","24,513,0,22,0,26,79,65,72,.4697","24,514,0,5,0,26,78,63,70,.4791","24,515,0,5,0,26,78,63,70,.4791","24,516,0,5,0,26,76,61,68,.4936","0,517,481,2,0,434,31,41,35,","0,0,518,2,0,21,27,36,30,","0,519,340,2,0,9,26,32,29,","0,0,518,2,0,21,27,37,31,","0,0,518,2,0,434,27,35,30,","0,519,340,2,0,9,26,33,29,","0,519,340,2,0,9,25,32,28,","0,0,11,2,0,21,16,23,19,","0,0,11,5,0,21,16,22,18,","0,0,20,5,0,21,15,21,17,","0,0,481,2,0,9,30,41,34,","0,0,481,2,0,21,28,39,32,","0,0,372,2,0,21,27,39,31,","0,351,372,2,348,21,27,39,31,","0,0,372,2,0,21,26,37,30,","0,351,372,2,348,21,26,37,30,","0,0,372,2,0,434,26,36,29,","0,351,372,2,348,434,26,36,29,","0,519,10,2,0,9,22,30,25,","0,101,472,5,3,9,19,25,22,","0,0,481,2,0,9,30,40,34,","0,0,481,2,0,21,27,38,31,","0,0,372,2,0,21,26,38,31,","0,351,372,2,348,21,26,38,31,","0,0,372,2,0,21,26,36,29,","0,351,372,2,348,21,26,36,29,","0,0,372,2,0,434,25,34,28,","0,351,372,2,348,434,25,34,28,","0,0,372,2,0,21,24,34,28,","0,101,472,5,3,9,19,26,22,","24,0,0,2,0,26,110,99,105,.32","24,0,0,2,0,26,118,96,107,.31","24,0,0,2,0,26,118,96,107,.3149","0,0,1,2,0,21,25,36,29,","0,0,1,2,0,21,24,36,28,","0,0,350,2,0,21,22,33,26,","0,0,10,2,0,21,22,33,26,","0,0,10,5,0,21,22,31,25,","0,0,1,2,0,21,23,34,27,","0,0,350,2,0,21,21,32,25,","0,0,10,2,0,21,21,31,25,","0,0,10,5,0,21,20,29,23,","0,0,473,5,0,21,17,26,20,","0,0,350,2,0,21,21,31,25,","0,0,350,2,0,21,21,31,24,","17,0,372,2,0,346,43,39,41,","17,0,372,2,0,346,43,41,42,","47,480,372,2,0,346,43,41,42,","47,480,372,2,0,346,43,40,42,","47,520,372,2,0,346,43,40,42,","17,521,372,2,0,346,43,40,41,","47,522,372,2,0,346,43,40,42,","0,0,20,25,3,19,11,18,14,","0,0,20,25,3,19,12,18,14,","0,0,10,2,0,7,23,30,26,","0,0,10,2,0,7,23,30,25,","0,0,10,5,0,7,22,28,24,","0,486,10,5,0,7,20,24,21,","0,0,10,22,0,7,22,30,25,","0,523,10,22,0,7,21,30,24,","0,486,10,22,0,7,21,27,23,","0,0,10,2,0,7,23,32,26,","17,0,350,2,0,346,42,33,37,","17,0,350,2,0,346,40,33,37,","17,0,350,2,0,346,42,35,38,","17,0,350,22,0,346,40,34,37,","17,524,350,22,0,346,39,32,36,","0,0,472,25,0,9,22,31,25,","0,525,472,25,0,21,20,29,23,","0,0,526,25,0,21,19,27,22,","0,0,526,25,0,9,17,28,21,","0,0,493,25,0,21,16,25,19,","0,525,493,25,0,21,15,23,18,","0,527,528,25,3,9,14,21,16,","0,0,472,25,0,9,21,30,24,","0,529,472,25,0,9,21,28,24,","0,525,472,25,0,21,20,28,23,","0,529,472,25,0,21,20,28,23,","0,0,526,25,0,21,18,27,21,","0,0,493,25,0,9,15,25,18,","0,525,493,25,0,9,14,23,17,","0,529,493,25,0,9,14,23,17,","0,0,472,25,0,9,21,31,25,","0,525,472,25,0,9,20,28,23,","0,529,472,25,0,9,20,28,23,","0,0,493,25,0,14,16,25,19,","0,525,493,25,0,14,15,24,18,","0,529,472,25,0,9,20,27,23,","0,0,493,25,0,9,15,24,18,","0,530,493,25,0,9,15,24,18,","0,0,472,25,0,14,21,32,25,","0,531,472,25,0,14,20,27,23,","0,532,472,25,0,14,20,28,23,","0,531,472,25,0,9,19,26,22,","0,530,493,25,0,9,14,23,17,","0,533,510,25,3,19,12,18,14,","0,0,472,25,0,9,21,29,24,","0,525,472,25,0,9,20,27,23,","0,532,472,25,0,14,20,27,23,","0,531,472,25,0,14,19,26,22,","0,532,472,25,0,9,20,27,22,","0,531,472,25,0,9,19,25,21,","0,0,493,25,0,14,15,24,19,","0,525,493,25,0,14,15,23,18,","0,534,493,25,0,14,15,23,18,","0,534,493,25,0,9,14,22,17,","0,0,472,25,0,14,22,32,25,","0,525,472,25,0,14,20,28,23,","0,0,472,25,0,14,22,33,26,","0,529,472,25,0,14,21,29,24,","0,0,493,25,0,14,16,24,19,","0,0,493,25,0,14,15,24,18,","0,0,493,25,0,9,14,23,17,","0,535,493,25,0,9,14,22,17,","0,0,493,25,0,9,15,23,18,","0,535,493,25,0,14,14,22,17,","0,536,510,25,0,7,10,17,12,","0,529,472,25,0,14,21,30,25,","0,537,510,25,3,19,12,18,14,","0,536,510,25,3,7,10,17,12,","24,538,0,25,0,26,108,94,101,.3334","24,0,0,25,0,26,105,93,100,.3386","24,539,0,25,0,26,104,90,97,.3461","24,0,0,5,0,26,100,86,93,.3636","24,539,0,5,0,26,96,84,90,.3727","24,81,0,5,0,26,90,77,84,.4018","24,91,0,5,0,26,88,75,82,.4119","24,0,0,25,0,26,110,96,103,.3263","24,540,0,25,0,26,108,94,101,.3334","24,540,0,5,0,26,105,91,98,.3434","24,0,0,5,0,26,99,86,93,.3631","24,539,0,5,0,26,97,84,91,.3709","24,81,0,5,0,26,90,77,84,.4019","24,91,0,5,0,26,88,75,82,.4118","24,0,0,25,0,26,110,96,103,.3265","24,541,0,25,0,26,107,95,101,.3331","24,539,0,25,0,26,105,92,99,.3401","24,0,0,5,0,26,99,86,93,.3632","24,539,0,5,0,26,97,85,92,.368","24,91,0,5,0,26,90,77,82,.41","24,539,0,25,0,26,111,100,106,.3183","24,0,0,25,0,26,106,98,102,.3294","24,539,0,5,0,26,103,94,99,.3419","24,0,0,5,0,26,95,88,91,.3692","24,81,0,5,0,26,95,85,90,.3736","24,542,0,5,0,26,90,81,86,.3936","24,539,0,25,0,26,115,104,110,.3067","24,0,0,25,0,26,111,103,107,.3144","24,539,0,5,0,26,110,98,104,.3226","24,0,0,5,0,26,104,96,100,.3364","24,81,0,5,0,26,95,85,90,.3739","24,542,0,5,0,26,90,81,86,.3938","24,542,0,5,0,26,89,78,84,.4015","0,0,472,25,0,14,21,26,23,","0,0,472,22,0,14,20,24,22,","0,543,472,25,0,14,19,18,18,","0,486,472,22,0,14,19,19,19,","0,0,472,25,0,14,20,26,22,","0,0,472,22,0,14,19,24,21,","0,0,472,25,0,14,21,25,22,","0,0,473,22,0,14,19,23,20,","0,501,16,22,0,14,16,18,17,","0,0,472,22,0,14,19,26,22,","0,0,472,25,0,14,21,25,23,","0,0,473,22,0,14,18,23,20,","0,0,10,2,0,21,20,29,23,","0,0,11,2,0,21,18,27,21,","0,351,11,2,348,21,18,27,21,","0,0,20,5,0,21,16,24,19,","0,351,11,5,348,21,17,24,19,","0,351,11,2,348,21,18,26,21,","0,544,340,2,0,21,22,29,25,","0,545,340,2,0,21,22,29,24,","0,546,350,2,348,21,20,27,23,","0,544,350,2,0,21,20,27,23,","0,547,350,2,348,21,19,27,22,","0,548,350,2,348,21,19,27,22,","0,549,350,2,0,21,19,27,22,","0,545,350,2,0,21,19,27,22,","0,548,372,2,348,7,24,29,26,","0,549,372,2,0,7,24,29,26,","0,546,372,2,348,7,24,27,25,","0,544,372,2,0,7,24,27,25,","0,550,350,2,0,21,20,27,22,","0,544,350,2,0,21,20,27,22,","0,549,350,2,0,21,20,26,22,","0,548,372,2,348,7,24,28,26,","0,549,372,2,0,7,24,28,26,","0,544,350,2,0,21,20,26,22,","0,544,372,2,0,7,24,26,25,","0,0,20,25,0,21,15,19,16,","0,351,526,25,348,21,14,18,16,","0,0,20,25,0,21,15,18,16,","0,0,526,25,0,21,14,18,16,","0,0,526,25,0,21,14,18,15,","0,351,526,25,348,21,14,18,15,","0,351,11,25,348,14,15,19,17,","0,351,11,5,348,14,14,19,16,","0,351,11,5,348,14,14,18,16,","0,351,11,25,348,14,15,19,16,","0,0,350,5,0,21,21,25,23,","0,0,350,2,0,21,21,26,23,","0,0,341,2,0,21,18,25,21,","0,0,341,5,0,21,18,25,20,","0,389,341,2,0,21,15,22,18,","0,389,341,5,0,21,15,22,17,","0,0,341,5,0,21,17,25,20,","0,0,350,5,0,21,21,25,22,","0,0,342,5,0,7,20,23,21,","0,0,341,22,0,7,16,22,18,","0,551,356,22,0,7,16,16,16,","0,0,356,22,0,7,18,22,19,","0,551,356,22,0,7,17,17,17,","0,552,356,22,0,7,16,16,16,","24,489,0,5,0,26,59,48,53,.6341","24,553,0,5,0,26,59,48,53,.6341","24,554,0,5,0,26,58,46,52,.65","24,555,0,5,0,26,56,46,51,.6598","24,556,0,5,0,26,55,45,50,.6303","24,557,0,5,0,26,55,45,50,.6303","24,558,0,5,0,26,51,43,47,.7175","24,559,0,5,0,26,51,43,47,.7175","24,560,0,5,0,26,59,47,53,.639","24,561,0,5,0,26,59,46,53,.6393","24,562,0,5,0,26,58,46,52,.6515","24,563,0,5,0,26,58,46,52,.6515","24,564,0,5,0,26,53,43,48,.7028","24,565,0,5,0,26,53,43,48,.7028","24,566,0,5,0,26,52,42,47,.7171","24,567,0,5,0,26,52,42,47,.7171","0,568,394,25,0,21,11,16,13,","0,569,394,25,0,21,11,16,12,","0,405,356,22,0,7,18,20,19,","0,570,400,22,0,7,15,20,17,","0,570,360,22,3,14,15,19,17,","0,405,400,22,0,7,15,21,17,","0,405,360,22,3,14,15,20,17,","0,571,400,25,0,21,15,22,17,","0,572,400,22,0,21,15,21,17,","42,0,16,25,0,14,23,30,26,","42,573,16,22,0,14,22,26,24,","0,573,400,22,0,7,16,21,18,","0,573,360,22,3,14,15,19,17,","0,0,400,22,348,21,14,19,16,","0,573,400,22,0,21,14,18,16,","0,0,400,22,0,7,16,21,18,","0,573,400,22,0,14,16,21,18,","0,573,400,22,0,14,15,21,17,","0,0,400,22,0,21,14,20,16,","0,0,360,22,3,14,15,20,16,","0,573,360,22,3,14,14,19,16,","0,376,400,22,0,7,14,18,15,","0,0,356,22,0,7,18,20,19,","0,0,360,22,3,14,15,19,17,","0,551,360,22,3,14,14,17,15,","42,0,16,25,0,14,23,29,25,","42,551,16,22,0,14,19,20,19,","0,0,356,22,0,7,17,18,17,","0,0,360,22,3,14,15,19,16,","0,551,360,22,3,14,14,16,15,","0,374,400,25,0,14,14,17,15,","0,0,356,25,0,7,18,21,19,","42,574,16,22,0,14,22,26,24,","42,575,16,22,0,14,21,24,23,","42,576,16,22,0,14,19,20,19,","0,574,356,25,0,7,17,21,19,","0,574,400,25,0,14,16,21,18,","0,351,400,22,348,14,15,19,17,","0,574,356,22,0,7,17,18,17,","0,574,400,22,0,14,15,19,17,","0,577,400,22,0,14,15,19,16,","0,578,400,22,0,14,15,19,16,","0,376,400,22,0,14,14,17,16,","24,0,0,22,0,26,70,59,64,.5236","0,0,1,2,0,12,26,30,28,","0,0,1,5,0,12,24,28,26,","0,0,10,2,3,12,22,28,24,","0,0,1,2,0,12,26,30,27,","0,0,1,5,0,12,25,28,26,","0,0,1,2,0,12,25,30,27,","0,0,1,2,0,12,24,29,26,","0,0,1,5,0,12,23,28,25,","0,0,1,5,0,7,24,28,25,","0,579,1,5,0,7,24,26,25,","0,580,400,25,0,21,16,23,19,","0,580,400,25,348,21,16,23,18,","0,581,400,22,0,21,15,22,18,","0,581,400,22,348,21,15,22,18,","0,580,360,25,0,7,15,22,17,","0,438,360,25,0,7,15,22,17,","0,581,360,22,0,7,14,20,17,","0,439,360,22,0,7,15,21,17,","0,580,400,25,348,21,16,23,19,","0,439,360,22,0,7,15,20,17,","0,581,360,22,0,7,14,20,16,","0,580,360,25,3,14,14,23,17,","0,581,360,22,3,14,14,21,16,","0,580,400,25,0,21,15,22,18,","0,580,400,25,348,21,15,22,18,","0,581,400,22,0,21,14,21,16,","0,581,400,22,348,21,14,21,16,","0,581,360,22,3,14,14,20,16,","42,582,16,25,0,14,21,27,23,","42,582,16,22,0,14,20,26,22,","0,582,400,25,0,14,16,20,18,","0,582,400,22,0,14,15,19,17,","0,582,400,25,0,14,15,20,17,","0,582,400,22,0,14,15,19,16,","0,582,360,22,3,14,14,19,16,","0,582,360,25,3,14,14,20,16,","0,582,400,22,0,14,14,19,16,","0,582,360,25,3,14,14,19,16,","0,582,360,22,3,14,14,18,16,","0,582,400,22,0,14,15,18,16,","42,582,16,25,0,14,21,26,23,","0,582,360,25,3,14,15,19,16,","42,582,16,22,0,14,20,24,22,","0,0,10,5,3,7,21,28,23,","0,0,10,25,3,9,18,28,22,","0,0,583,5,3,7,17,25,20,","0,0,583,25,3,7,17,26,20,","0,0,10,5,3,7,20,27,23,","0,0,10,25,3,7,21,31,24,","0,0,10,5,3,7,20,28,23,","0,0,583,25,3,7,18,27,21,","0,0,10,25,3,7,21,31,25,","0,0,583,5,3,7,17,26,20,","0,0,342,25,3,7,21,29,24,","0,0,342,5,3,7,20,28,23,","0,0,583,25,3,7,17,25,20,","0,0,583,5,3,7,17,23,19,","0,0,584,25,0,7,18,28,22,","0,0,584,5,0,7,16,25,19,","0,0,493,25,3,7,15,23,18,","0,0,584,25,0,7,19,27,22,","0,0,583,5,3,7,17,24,20,","0,0,584,5,0,7,18,25,20,","0,0,493,25,3,7,16,24,19,","0,0,493,5,3,7,15,23,18,","0,0,584,25,0,7,18,26,21,","0,0,584,5,0,7,18,24,20,","0,0,342,25,3,7,23,32,26,","0,0,342,5,3,7,22,30,25,","0,0,20,25,3,7,19,27,22,","0,0,20,5,3,7,18,26,21,","0,0,20,5,3,7,17,26,20,","0,0,342,25,3,7,22,32,26,","0,0,20,5,3,7,16,25,19,","0,0,20,5,3,7,17,25,19,","0,0,342,5,3,7,20,29,24,","0,0,20,5,3,7,16,24,19,","0,0,342,5,3,7,20,29,23,","0,0,20,5,3,7,15,24,18,","24,585,0,5,0,26,105,89,97,.3351","24,585,0,5,0,26,105,89,97,.35","24,585,0,5,0,26,99,93,96,.35","0,0,583,25,3,7,17,24,20,","0,0,583,25,3,7,17,24,19,","0,0,493,5,3,7,16,23,18,","17,586,587,5,3,7,17,24,20,","24,588,0,5,0,26,103,86,95,.355","24,589,0,5,0,26,97,82,90,.3683","24,590,0,25,0,26,125,99,112,.3","24,591,0,5,0,26,110,90,100,.34","24,592,0,5,0,26,103,86,95,.355","24,589,0,5,0,26,97,82,90,.37","24,0,0,25,0,26,125,99,112,.3","24,593,0,5,0,26,110,90,100,.34","24,90,0,5,0,26,97,82,90,.3683","24,0,0,25,0,26,119,101,110,.3057","24,593,0,5,0,26,107,93,100,.3359","24,592,0,5,0,26,102,89,96,.3517","24,90,0,5,0,26,97,83,90,.3703","0,0,342,5,3,7,22,28,24,","0,0,342,5,3,7,19,26,22,","0,0,20,5,3,7,19,25,21,","0,0,20,5,3,7,19,24,21,","0,0,20,5,3,7,18,24,20,","0,594,342,5,3,7,20,28,23,","0,595,342,5,3,7,20,26,22,","0,0,20,5,3,7,18,25,21,","24,596,0,5,0,26,98,83,91,.3716","24,597,0,5,0,26,103,88,96,.35","24,598,0,5,0,26,96,80,88,.38","0,0,342,25,3,7,21,25,23,","0,0,342,5,3,7,21,25,22,","0,0,20,5,3,7,18,23,20,","0,0,342,5,3,7,20,24,22,","0,0,342,5,3,7,19,24,21,","0,0,20,5,3,7,16,22,19,","0,0,342,25,3,7,20,26,22,","17,586,587,5,3,7,18,22,20,","17,586,587,5,3,7,17,22,19,","0,0,6,2,0,346,27,36,30,","0,0,6,2,0,4,26,34,29,","0,0,6,2,0,9,23,33,27,","0,0,11,2,0,21,21,33,25,","0,0,11,2,0,21,21,32,24,","0,0,11,2,0,9,18,28,21,","0,0,6,2,0,9,23,32,26,","0,0,1,2,0,346,30,38,33,","0,0,1,2,0,4,29,35,31,","0,0,1,2,0,9,26,35,30,","0,0,10,2,0,14,23,34,27,","0,599,10,2,0,14,22,32,26,","0,0,10,2,0,9,22,32,26,","0,600,1,2,0,4,29,35,32,","0,600,10,2,0,14,22,32,26,","0,0,1,2,0,346,29,37,32,","0,601,1,2,0,346,28,36,31,","17,0,372,2,0,346,49,47,48,","17,0,372,2,0,346,47,47,47,","17,0,372,2,0,346,48,48,48,","17,0,372,2,0,346,48,47,48,","17,600,372,2,0,346,44,41,43,","17,0,372,2,0,346,48,47,47,","17,0,372,2,0,346,51,44,48,","17,600,372,2,0,346,46,41,44,","0,0,6,2,0,346,26,32,29,","0,0,6,5,0,346,25,31,27,","0,0,1,2,0,346,28,34,30,","0,0,1,5,0,346,27,33,29,","0,0,6,2,0,346,26,32,28,","0,0,1,5,0,346,27,32,29,","602,603,0,2,0,26,36,43,39,","0,0,1,5,0,346,26,31,28,","0,0,1,2,0,346,28,33,30,","0,0,1,5,0,346,27,31,29,","17,0,372,5,0,346,40,35,38,","17,0,372,2,0,346,43,36,40,","17,0,372,5,0,346,40,34,37,","17,604,372,5,0,346,38,33,35,","17,0,605,2,0,4,35,38,36,","17,0,605,2,0,9,31,37,33,","0,606,1,2,0,346,31,41,35,","0,607,1,2,0,346,31,42,35,","0,606,372,2,0,346,30,39,34,","0,607,372,2,0,346,30,40,34,","0,607,372,2,0,9,27,38,31,","0,606,372,2,0,9,26,37,30,","0,607,1,2,0,346,32,42,36,","0,606,1,2,0,9,30,41,35,","0,607,1,2,0,9,31,42,35,","0,607,372,2,0,346,31,40,34,","0,608,1,2,0,346,31,40,34,","0,609,1,2,3,9,30,39,33,","0,608,1,2,0,9,30,39,33,","0,606,372,2,0,9,28,39,32,","0,607,372,2,0,9,28,40,32,","0,609,1,2,3,4,30,36,32,","0,610,1,2,3,9,28,38,32,","0,611,1,2,3,9,28,38,32,","0,612,10,2,3,9,22,28,25,","0,609,1,2,3,9,29,38,33,","0,608,1,2,0,9,29,38,33,","0,606,1,2,0,346,31,40,35,","0,606,1,2,0,4,30,37,33,","0,606,372,2,0,346,30,38,33,","0,607,1,2,0,4,30,38,33,","0,607,372,2,0,346,30,38,33,","0,608,1,2,3,9,29,38,33,","0,606,1,2,3,9,28,38,32,","0,606,372,2,0,4,29,36,32,","0,607,1,2,3,9,28,38,32,","0,607,372,2,0,4,29,37,32,","0,608,1,2,3,4,30,36,32,","0,606,372,2,0,9,25,35,29,","0,607,372,2,0,9,25,36,29,","0,608,10,2,3,9,22,28,25,","0,608,1,2,3,9,29,37,32,","0,606,1,2,3,9,26,36,30,","0,607,1,2,3,9,26,36,30,","0,607,1,2,0,346,33,42,36,","0,607,372,2,0,346,31,40,35,","0,608,1,2,0,346,31,39,35,","0,607,1,2,0,4,31,38,34,","0,607,372,2,0,4,30,37,33,","0,608,1,2,0,4,30,37,33,","0,608,372,2,0,346,30,38,33,","0,608,372,2,0,4,29,37,32,","0,607,1,2,3,9,27,37,31,","0,608,1,2,0,9,28,37,31,","0,608,372,2,0,9,26,36,29,","0,608,10,2,3,9,22,28,24,","0,607,372,2,0,346,32,41,36,","0,607,372,2,0,4,31,39,34,","0,608,372,2,0,4,30,38,34,","17,607,372,2,0,346,50,47,49,","17,608,372,2,0,346,50,45,48,","24,0,0,2,0,26,126,103,114,.3","24,0,0,2,0,26,126,103,114,.2954","0,0,605,2,0,346,33,40,36,","0,0,605,2,0,4,32,37,34,","0,0,605,2,0,9,29,36,32,","0,0,605,2,0,19,31,36,33,","0,0,605,2,0,9,29,36,31,","0,0,605,2,0,4,31,36,33,","0,0,390,2,0,346,28,34,31,","0,0,390,5,0,346,27,32,29,","0,0,390,2,0,9,25,33,28,","0,0,390,5,0,346,27,31,29,","0,0,390,2,0,346,28,34,30,","0,0,390,22,0,346,27,31,29,","0,0,390,22,0,4,26,31,28,","0,0,390,5,0,4,26,31,28,","0,0,372,2,0,346,26,32,28,","0,0,372,5,0,346,25,30,27,","17,0,605,2,0,346,55,49,52,","17,613,605,2,0,346,51,45,48,","0,0,11,2,0,21,19,27,22,","0,0,11,2,0,12,19,28,22,","0,0,11,2,0,14,19,28,22,","0,0,11,2,0,12,20,25,22,","0,0,11,5,0,12,19,24,21,","0,0,11,5,0,14,19,25,21,","0,614,11,5,0,14,18,23,20,","0,0,11,2,0,12,20,27,23,","0,0,11,5,0,12,19,26,22,","0,0,11,5,0,21,18,25,21,","0,0,11,5,0,21,18,26,21,","0,604,11,5,0,12,19,25,21,","0,0,11,2,0,14,19,27,22,","0,615,11,5,0,14,19,25,21,","0,604,11,5,0,14,18,23,20,","17,0,372,2,0,346,46,41,44,","24,0,0,2,0,26,107,91,99,.3397","24,613,0,5,0,26,101,88,95,.3553","24,616,0,5,0,26,99,84,92,.3676","24,0,0,2,0,26,113,94,104,.3255","24,613,0,5,0,26,108,90,99,.3378","24,616,0,5,0,26,104,87,95,.353","24,613,0,5,0,26,108,90,99,.3407","0,0,11,2,0,21,19,26,22,","0,0,11,2,0,12,19,26,22,","0,0,11,5,0,12,18,24,21,","0,604,11,5,0,12,18,23,20,","0,0,518,2,0,9,27,37,31,","0,0,518,2,0,21,26,36,30,","0,0,518,2,0,21,28,38,32,","0,0,518,2,0,9,28,37,31,","0,0,518,2,0,346,33,41,36,","0,0,518,2,0,9,29,39,33,","0,0,518,2,0,4,33,41,36,","0,0,485,2,0,21,20,28,23,","0,389,485,2,0,21,19,28,22,","0,0,390,2,0,21,28,37,31,","0,0,390,2,0,9,27,36,30,","0,389,390,2,0,21,27,36,30,","0,0,372,2,0,21,24,35,28,","0,81,372,2,0,9,24,32,27,","0,0,343,2,0,19,32,40,35,","0,601,372,2,0,21,29,38,33,","0,0,372,2,0,21,28,37,32,","0,0,340,2,0,19,26,33,29,","0,0,372,2,0,9,26,36,29,","0,0,340,2,0,9,22,30,25,","0,81,340,2,0,19,26,32,28,","0,81,372,2,0,21,24,32,27,","0,81,372,2,0,9,23,31,26,","0,81,340,2,0,9,22,29,25,","0,81,340,2,0,19,25,32,28,","0,81,372,2,0,21,25,32,27,","0,81,340,2,0,9,23,30,26,","0,0,343,2,0,19,33,41,36,","0,601,372,2,0,346,31,41,35,","0,0,372,2,0,346,30,40,34,","0,0,372,2,0,9,26,37,30,","0,0,372,2,0,4,33,43,37,","0,0,372,2,0,4,31,41,35,","0,0,340,2,0,19,28,36,31,","0,0,340,2,0,9,25,34,28,","0,617,10,2,3,9,22,31,25,","0,617,10,2,3,7,20,30,23,","0,0,372,2,0,4,33,42,37,","0,0,372,2,0,4,30,40,34,","0,0,372,2,0,4,32,41,36,","0,0,372,2,0,4,31,40,34,","0,0,340,2,0,19,28,35,31,","0,617,10,2,3,9,21,29,24,","0,617,10,2,3,7,20,27,23,","0,0,372,2,0,4,30,39,34,","0,618,372,2,0,4,31,40,35,","0,619,372,2,0,4,30,40,34,","17,620,518,2,0,21,53,56,54,","17,0,518,2,0,21,49,52,50,","17,620,518,2,0,21,51,58,54,","0,80,584,25,3,7,16,25,19,","24,0,0,2,0,26,150,122,136,.25","24,0,0,2,0,26,145,121,133,.2539","17,620,518,2,0,21,57,59,58,","17,0,518,2,0,21,55,54,55,","47,0,518,2,0,21,53,52,52,","17,620,518,2,0,21,58,60,59,","17,0,518,2,0,21,54,56,55,","47,0,518,2,0,21,52,51,52,","17,0,518,2,0,21,54,57,55,","24,621,0,25,0,26,132,98,114,.3","24,622,0,25,0,26,127,94,110,.31","24,621,0,5,0,26,110,87,98,.3433","24,623,0,25,0,26,132,98,114,.3","24,624,0,25,0,26,127,94,110,.31","24,623,0,5,0,26,110,88,99,.3402","24,624,0,25,0,26,131,100,115,.29","24,0,0,25,0,26,129,100,114,.3","24,593,0,5,0,26,116,96,106,.3167","24,625,0,5,0,26,108,88,98,.345","24,626,0,5,0,26,103,85,94,.3576","24,617,0,5,0,26,84,72,78,.43","24,627,0,25,0,26,73,69,71,.4753","24,628,0,5,0,26,116,96,106,.3167","24,629,0,5,0,26,108,88,98,.345","24,630,0,25,0,26,153,127,140,.2357","24,631,0,25,0,26,151,120,135,.25","24,630,0,5,0,26,130,111,121,.28","24,632,0,25,0,26,129,105,117,.29","24,632,0,5,0,26,111,94,103,.3252","24,630,0,25,0,26,153,127,140,.24","24,630,0,5,0,26,130,111,121,.2723","24,632,0,5,0,26,111,94,103,.33","24,633,0,25,0,26,144,120,132,.26","24,633,0,5,0,26,130,111,121,.28","24,625,0,25,0,26,123,100,111,.2977","24,625,0,5,0,26,111,94,103,.3252","24,0,0,25,0,26,103,81,92,.37","24,0,0,5,0,26,98,78,88,.38","24,90,0,5,0,26,91,79,85,.4","0,0,340,2,0,19,28,32,30,","0,0,372,2,0,21,27,33,30,","0,0,340,5,0,19,26,29,27,","0,0,372,5,0,21,25,30,27,","0,0,372,5,0,21,26,30,28,","0,0,340,2,0,19,29,35,32,","0,0,372,2,0,4,30,35,32,","0,0,372,5,0,4,28,33,30,","0,0,340,5,0,19,27,32,29,","0,0,372,2,0,4,28,35,31,","0,0,340,2,0,7,26,32,28,","0,0,372,5,0,4,27,29,28,","0,0,372,5,0,4,26,29,27,","0,0,340,5,0,7,24,29,26,","0,618,372,2,0,4,29,34,31,","0,634,340,2,0,7,26,31,28,","0,618,372,5,0,4,27,29,28,","0,634,340,5,0,7,25,28,26,","24,0,0,2,0,26,132,108,120,.28","24,0,0,2,0,26,132,108,120,.2748","24,0,0,2,0,26,132,108,120,.27","24,0,0,2,0,26,134,106,120,.2748","24,631,0,2,0,26,131,105,118,.2853","24,635,0,2,0,26,129,103,116,.2908","24,636,0,2,0,26,129,103,116,.2908","24,593,0,2,0,26,113,93,103,.31","0,0,584,2,0,7,19,26,22,","0,0,584,5,0,7,19,24,21,","0,0,584,2,0,7,19,27,22,","0,0,584,5,0,7,19,25,21,","0,0,11,2,0,7,19,25,21,","0,0,11,5,0,7,18,24,20,","0,637,11,5,0,7,16,22,19,","17,620,342,2,0,21,33,35,34,","17,0,342,2,0,21,31,32,31,","17,0,342,5,0,21,29,30,29,","0,0,350,5,0,7,21,27,23,","0,0,350,2,0,7,21,26,23,","0,0,342,5,0,7,19,27,22,","0,0,350,5,0,7,21,25,23,","0,0,350,2,0,7,22,26,23,","0,0,350,2,0,7,22,30,25,","0,0,350,5,0,7,21,29,24,","0,626,342,5,0,7,18,26,21,","0,638,350,5,0,7,21,29,24,","0,639,342,5,0,7,18,25,20,","0,626,342,5,0,7,18,25,20,","0,640,6,2,0,21,20,27,23,","0,641,10,2,0,21,19,26,22,","0,640,10,2,0,21,19,26,22,","0,0,485,2,0,21,18,25,21,","0,640,6,5,0,21,19,25,21,","0,0,485,5,0,21,18,24,20,","0,640,10,5,0,21,18,24,20,","0,642,485,2,0,21,17,23,20,","0,642,485,5,0,21,17,22,19,","0,640,6,2,0,21,21,27,24,","0,641,10,2,0,21,20,27,23,","0,640,10,2,0,21,20,28,23,","0,640,6,5,0,21,20,26,22,","0,640,10,5,0,21,19,26,22,","0,641,10,5,0,21,19,24,21,","0,0,6,2,0,7,22,29,25,","0,0,6,5,0,7,21,27,23,","0,0,10,2,0,7,20,25,22,","0,0,10,5,0,7,19,24,21,","0,582,485,2,0,21,18,25,21,","0,643,485,2,0,21,18,23,20,","0,582,485,5,0,21,18,24,20,","0,643,485,5,0,21,17,22,19,","0,0,6,5,0,7,21,27,24,","0,0,10,2,0,7,20,27,23,","0,0,10,5,0,7,20,26,22,","0,0,350,2,0,7,25,28,26,","0,0,342,2,0,7,22,28,25,","0,0,342,5,0,7,21,28,24,","0,0,350,5,0,7,22,25,24,","0,0,342,2,0,7,20,29,24,","0,0,342,5,0,7,20,28,23,","0,626,342,5,0,7,19,26,22,","0,626,342,5,0,7,19,25,21,","17,620,340,5,0,21,36,31,34,","17,0,340,5,0,21,33,30,32,","47,0,340,5,0,21,33,32,33,","17,0,340,2,0,21,36,35,36,","17,0,340,5,0,21,35,34,34,","17,0,340,2,0,21,37,36,36,","0,0,6,2,0,21,25,36,29,","0,644,6,2,0,21,25,35,28,","0,0,10,2,0,21,22,31,26,","0,389,10,2,0,21,21,30,24,","0,0,340,2,0,19,28,37,31,","0,601,6,2,0,21,25,36,29,","0,0,6,2,0,21,25,35,28,","0,601,6,2,0,21,26,35,29,","0,0,6,2,0,21,25,33,28,","0,0,350,2,0,7,28,38,32,","0,0,340,2,0,7,27,36,31,","0,0,350,2,0,7,27,37,31,","0,0,340,2,0,7,27,37,30,","0,0,342,2,0,7,23,33,27,","0,0,340,2,0,7,27,37,31,","0,0,350,2,0,7,25,36,29,","0,0,350,5,0,7,25,34,28,","0,0,342,2,0,7,23,32,27,","0,618,350,2,0,7,28,38,32,","0,0,350,5,0,7,24,33,27,","17,601,372,2,0,21,39,42,41,","17,0,372,2,0,21,38,41,40,","47,0,372,2,0,21,38,41,40,","17,601,372,2,0,21,39,45,42,","17,0,372,2,0,21,38,43,40,","47,0,372,2,0,21,38,40,39,","17,601,372,2,0,21,40,46,42,","17,0,372,2,0,21,39,44,41,","47,0,372,2,0,21,37,42,39,","17,620,372,2,0,21,50,54,52,","17,0,372,2,0,21,45,51,47,","17,0,372,2,0,21,44,51,47,","17,620,372,2,0,21,47,56,51,","602,645,0,2,0,26,49,51,50,","0,646,340,2,0,19,26,32,28,","0,0,340,2,0,19,25,30,27,","0,646,340,5,0,19,25,30,27,","0,0,372,2,0,21,23,30,26,","0,0,340,5,0,19,24,28,25,","0,0,372,5,0,21,21,26,23,","0,0,6,2,0,21,21,28,24,","0,0,6,5,0,21,21,25,22,","0,0,6,2,0,21,22,28,25,","0,0,6,5,0,21,21,26,23,","0,0,372,5,0,21,22,25,23,","0,0,372,2,0,21,23,28,25,","0,0,350,2,0,7,26,33,29,","0,0,350,5,0,7,24,29,26,","0,0,350,2,0,7,25,32,28,","0,0,350,5,0,7,23,28,25,","0,0,350,5,0,7,23,29,25,","0,0,350,2,0,7,25,33,28,","0,0,350,5,0,7,24,30,26,","17,620,340,5,0,21,38,38,38,","17,0,340,5,0,21,37,36,37,","47,0,340,5,0,21,35,35,35,","17,0,340,5,0,21,35,35,35,","17,0,340,2,0,21,40,35,38,","17,0,340,5,0,21,36,37,36,","0,0,518,2,0,21,28,35,31,","0,0,518,2,0,9,27,34,30,","0,0,340,2,0,21,26,32,29,","0,0,340,2,0,9,25,33,28,","0,0,340,2,0,19,26,32,29,","0,0,340,2,0,19,28,34,30,","0,0,372,2,0,21,27,34,30,","0,0,340,2,0,9,26,33,29,","0,0,372,2,0,9,25,33,28,","0,617,10,2,3,9,22,28,25,","0,617,10,2,3,9,22,29,25,","0,617,10,2,3,7,20,27,22,","0,0,518,2,0,346,30,34,32,","0,0,518,2,0,9,27,35,30,","0,0,518,2,0,4,30,33,31,","0,0,518,2,0,4,29,33,31,","0,0,518,2,0,4,29,32,31,","0,0,10,25,3,19,23,31,26,","0,0,16,25,3,19,19,28,23,","0,647,16,25,3,19,19,28,23,","0,0,16,5,3,19,19,27,22,","0,648,16,5,3,19,19,26,22,","0,648,16,25,3,19,20,26,22,","0,647,16,5,3,19,18,26,21,","0,0,16,25,3,19,20,29,23,","0,0,10,25,3,19,23,30,25,","0,649,16,5,3,19,19,26,22,","0,649,16,25,3,19,20,26,22,","17,0,11,25,3,19,28,33,30,","17,0,11,5,3,19,27,30,28,","17,0,11,25,3,19,27,32,29,","17,0,11,5,3,19,26,30,28,","0,0,10,25,3,19,22,30,25,","0,0,10,5,3,19,21,28,24,","0,0,16,25,3,19,19,28,22,","0,648,16,25,3,19,20,27,22,","0,648,16,5,3,19,19,26,21,","0,649,16,25,3,19,20,27,22,","0,649,16,5,3,19,19,26,21,","0,0,526,25,3,19,18,25,21,","0,0,526,5,3,19,18,24,20,","0,0,650,25,3,19,16,24,19,","0,0,650,5,3,19,16,23,18,","17,0,11,25,3,19,29,33,31,","0,0,10,2,3,19,24,33,27,","0,0,10,5,3,19,21,30,25,","0,0,10,25,3,19,24,33,27,","0,0,526,5,3,19,17,24,20,","0,0,526,25,3,19,17,24,20,","0,0,10,5,3,4,24,30,26,","0,0,10,2,3,4,23,29,26,","0,0,10,5,3,4,22,28,25,","0,0,11,2,3,4,21,27,23,","0,0,11,5,3,4,19,26,22,","0,0,11,2,3,4,20,27,22,","0,0,11,2,3,12,21,26,23,","0,0,11,5,3,12,20,25,22,","0,0,10,5,3,12,22,27,24,","17,0,651,5,0,4,25,28,26,","17,0,651,2,0,4,26,28,26,","17,0,651,5,0,4,25,27,26,","17,0,651,2,0,4,25,27,26,","0,0,526,25,3,19,17,24,19,","0,0,526,5,3,19,16,22,18,","0,0,650,22,3,19,14,19,16,","0,0,650,25,3,19,14,20,16,","0,0,650,22,3,19,13,19,15,","0,0,20,25,3,12,16,20,18,","0,0,20,22,3,12,16,19,17,","0,0,10,5,3,12,21,28,24,","0,652,10,5,3,12,21,27,23,","0,653,10,5,3,12,21,28,24,","0,654,10,5,3,12,21,27,23,","0,0,10,5,3,12,20,26,23,","17,586,10,5,3,12,21,26,23,","42,0,10,5,0,7,26,33,29,","0,0,43,5,3,7,18,23,20,","0,652,10,5,3,7,22,27,24,","0,0,10,5,3,7,22,27,24,","0,0,655,5,3,7,16,21,18,","0,656,10,5,3,7,22,27,24,","0,657,655,5,3,7,15,22,18,","0,657,655,5,3,7,15,21,17,","17,658,16,22,3,7,20,27,22,","17,659,16,22,3,7,20,26,22,","17,658,660,22,3,7,20,27,22,","17,659,660,22,3,7,19,26,22,","17,659,660,22,3,7,19,25,21,","17,586,660,22,3,7,19,25,21,","0,525,43,25,3,7,19,27,22,","0,80,43,25,3,7,19,27,22,","0,661,43,25,3,7,19,27,22,","0,662,43,25,3,7,19,27,22,","0,661,43,5,3,7,18,26,21,","0,662,43,5,3,7,18,26,21,","0,525,43,25,3,9,16,24,19,","0,80,43,25,3,9,16,24,19,","0,663,655,5,3,7,15,23,18,","0,663,655,25,3,7,16,23,18,","0,664,655,5,3,7,15,23,18,","0,661,43,25,3,9,15,24,18,","0,662,43,25,3,9,15,24,18,","0,525,43,25,3,7,20,28,23,","0,80,43,25,3,7,20,28,23,","0,525,10,25,3,7,23,30,26,","0,80,10,25,3,7,23,30,26,","0,665,655,5,3,7,16,24,18,","0,666,655,5,3,7,16,24,18,","0,525,655,5,3,7,16,24,18,","0,80,655,5,3,7,16,24,18,","0,667,655,5,3,7,16,24,18,","0,668,655,5,3,7,16,24,18,","0,663,655,5,3,7,16,24,18,","0,664,655,5,3,7,16,24,18,","0,669,655,25,3,7,17,24,19,","0,670,655,25,3,7,17,24,19,","0,671,655,5,3,7,16,24,18,","0,672,655,5,3,7,16,24,18,","24,0,0,22,0,26,80,72,76,.4427","24,0,0,22,0,26,80,72,76,.4431","24,673,0,22,0,26,80,72,76,.4431","24,674,0,22,0,26,89,82,85,.3945","24,675,0,22,0,26,79,72,76,.4464","42,0,10,25,0,7,32,42,36,","42,0,10,5,0,7,30,40,34,","0,0,10,25,3,7,21,30,24,","0,0,43,25,3,7,21,30,24,","0,0,43,5,3,7,20,29,23,","0,0,10,5,3,7,24,34,28,","0,0,10,25,3,7,25,34,28,","0,652,10,25,3,7,24,32,27,","0,652,10,5,3,7,22,30,25,","0,0,655,5,3,7,16,22,18,","0,656,10,25,3,7,24,32,27,","0,656,10,5,3,7,22,30,25,","0,653,10,5,3,7,24,34,28,","0,653,10,25,3,7,25,34,28,","0,654,10,5,3,7,22,30,25,","0,0,43,5,3,7,20,28,23,","0,0,43,25,3,7,20,29,23,","42,0,10,25,0,7,31,42,35,","0,0,10,5,3,7,23,33,27,","0,652,10,25,3,7,23,31,26,","0,652,10,5,3,7,22,31,25,","0,676,43,5,3,7,18,25,21,","0,656,10,25,3,7,23,31,26,","0,656,10,5,3,7,22,31,25,","0,676,10,5,3,7,21,28,24,","0,653,10,25,3,7,25,33,28,","0,653,10,5,3,7,23,32,26,","0,653,10,25,3,7,23,30,26,","0,654,10,5,3,7,21,28,24,","0,0,43,25,3,7,18,27,21,","0,0,43,5,3,7,17,26,20,","0,0,655,25,3,7,15,23,18,","0,49,43,25,3,7,18,27,21,","0,49,43,5,3,7,17,25,20,","0,49,655,25,3,7,15,23,18,","0,0,43,5,3,7,17,25,20,","0,0,6,2,0,12,21,30,25,","0,0,6,2,348,12,21,30,25,","0,0,677,2,0,12,21,29,24,","0,0,6,5,0,12,21,28,23,","0,0,6,5,348,12,21,28,23,","0,0,677,5,0,12,20,27,23,","0,678,6,22,0,12,21,27,23,","0,678,677,22,0,12,19,26,22,","0,679,6,22,0,12,19,25,22,","0,679,677,22,0,12,19,26,22,","0,0,677,2,441,12,21,29,24,","0,0,677,5,441,12,20,27,23,","0,678,677,22,441,12,18,26,21,","0,679,677,22,441,12,18,24,21,","0,0,6,2,0,12,22,31,25,","0,0,677,2,0,12,20,29,23,","0,678,10,22,0,12,20,27,23,","0,0,677,5,0,12,19,27,22,","0,679,10,22,0,12,20,26,22,","0,678,677,22,0,12,18,26,21,","0,679,677,22,0,12,18,24,21,","0,678,10,5,0,12,20,27,23,","0,679,10,5,0,12,20,26,22,","0,678,677,5,0,12,18,26,21,","0,679,677,5,0,12,18,24,21,","17,0,340,5,0,346,39,35,37,","0,0,6,2,0,434,23,28,25,","0,0,372,2,0,434,23,30,25,","0,0,6,22,0,434,22,27,24,","0,0,372,2,0,346,22,26,24,","0,0,6,2,0,21,21,27,23,","0,0,6,22,0,21,20,25,22,","0,0,6,22,0,346,20,23,21,","0,680,6,2,0,9,23,32,26,","0,680,6,5,0,12,22,30,25,","0,680,6,2,0,21,22,31,25,","0,0,6,5,0,434,22,27,24,","0,0,6,5,0,12,22,30,25,","0,0,6,2,0,21,22,31,25,","0,0,6,5,0,9,22,31,25,","0,0,10,5,0,7,24,32,27,","42,681,16,22,0,7,22,28,24,","42,682,16,22,0,7,21,27,24,","0,0,341,22,0,7,17,22,19,","42,683,16,22,0,7,21,27,24,","0,0,341,22,0,9,16,23,19,","0,0,341,22,0,9,16,21,18,","42,0,16,25,0,7,22,30,25,","42,0,16,22,0,7,21,28,24,","0,443,442,5,3,7,13,19,15,","42,0,16,5,0,7,21,28,24,","0,684,358,5,3,7,11,17,13,","0,685,358,5,3,7,11,17,13,","0,49,341,5,0,7,18,25,21,","0,49,341,25,0,7,19,26,21,","0,49,440,5,441,7,14,22,17,","47,686,10,22,0,7,23,24,23,","0,0,341,22,0,7,19,26,22,","0,0,341,25,0,7,19,26,22,","0,49,341,22,0,7,18,25,21,","0,687,341,5,0,7,18,25,21,","0,687,341,25,0,7,19,26,21,","0,0,341,5,0,7,19,26,22,","0,0,10,25,0,7,21,27,23,","0,49,10,25,0,7,21,26,23,","0,0,10,22,0,7,20,25,22,","0,49,10,22,0,7,20,25,22,","0,0,16,5,3,7,14,20,17,","0,0,16,25,3,7,15,21,17,","0,0,442,5,3,7,13,18,15,","0,0,442,25,3,7,13,19,15,","0,49,16,5,3,7,14,19,16,","0,49,16,5,3,7,14,20,17,","0,0,16,5,0,7,17,23,19,","0,0,16,25,0,7,17,24,19,","0,49,16,25,0,7,17,24,19,","0,49,16,5,0,7,16,22,18,","24,688,0,5,0,26,80,62,71,.4756","0,0,343,5,3,9,24,31,27,","0,0,343,2,3,9,24,31,26,","0,0,6,2,348,12,22,30,25,","0,0,343,5,3,9,24,31,26,","0,0,463,2,0,12,24,32,27,","0,0,463,5,0,12,23,29,26,","0,679,463,5,0,12,22,27,24,","0,0,16,25,0,7,17,24,20,","0,49,16,25,0,7,17,24,20,","0,0,16,5,0,7,16,23,19,","0,49,16,5,0,7,16,23,19,","24,689,0,5,0,26,104,90,97,.3463","24,690,0,5,0,26,93,81,87,.39","24,689,0,5,0,26,100,85,93,.362","24,690,0,5,0,26,90,76,83,.41","24,690,0,5,0,26,90,82,86,.3911","17,0,440,25,441,7,16,22,18,","17,0,440,5,441,7,15,20,17,","0,0,341,22,0,691,17,21,18,","0,692,341,22,0,691,16,20,18,","0,693,341,22,0,7,18,23,20,","0,694,341,22,0,9,17,25,20,","0,693,341,22,0,9,17,23,19,","0,0,341,22,0,7,18,23,20,","0,692,341,22,0,7,18,23,20,","0,692,341,22,0,9,17,23,19,","42,692,16,22,0,7,22,29,25,","0,0,10,22,0,7,22,24,23,","0,692,10,22,0,7,21,22,21,","0,692,341,22,0,7,18,22,20,","42,695,16,22,0,7,22,29,25,","0,696,10,22,0,7,22,24,23,","42,697,16,22,0,7,21,26,23,","0,698,10,22,0,7,21,24,22,","0,696,341,22,0,9,17,25,20,","0,698,341,22,0,7,18,22,20,","0,698,341,22,0,9,17,23,19,","0,698,442,22,3,7,13,17,14,","0,696,341,22,0,7,18,23,20,","0,698,341,22,0,7,18,23,20,","0,696,10,22,0,7,20,23,21,","0,698,10,22,0,7,20,22,21,","0,696,341,22,0,7,18,24,20,","0,696,341,22,0,9,17,23,19,","0,698,341,22,0,9,16,22,19,","0,699,341,22,0,7,16,20,18,","0,700,341,22,0,7,16,19,17,","0,698,442,22,3,7,13,16,14,","17,694,10,22,3,7,23,25,24,","17,693,10,22,3,7,22,24,22,","17,0,10,22,0,7,23,25,24,","17,692,10,22,0,7,22,24,22,","17,0,10,22,0,7,21,22,21,","17,692,10,22,0,7,21,22,21,","17,692,341,22,0,7,19,22,20,","17,696,341,22,0,7,20,24,21,","17,698,341,22,0,7,19,24,21,","47,701,10,22,0,7,20,20,20,","0,0,485,2,0,21,19,28,22,","0,0,485,2,0,7,20,28,23,","0,0,485,2,0,7,20,27,23,","0,0,11,2,0,7,19,26,22,","0,0,11,2,0,7,18,26,21,","0,0,11,2,0,7,18,25,21,","17,0,340,2,0,21,34,31,33,","17,0,340,2,0,21,34,31,32,","24,621,0,25,0,26,134,101,117,.29","24,622,0,25,0,26,136,100,117,.29","24,621,0,5,0,26,116,94,105,.3172","24,635,0,25,0,26,134,101,117,.2804","24,631,0,25,0,26,136,100,117,.2831","24,702,0,5,0,26,120,98,109,.3106","24,703,0,5,0,26,106,86,96,.3425","24,81,0,5,0,26,85,74,79,.4244","24,635,0,25,0,26,134,101,117,.29","24,631,0,25,0,26,136,100,117,.29","24,704,0,5,0,26,120,98,109,.3106","24,705,0,5,0,26,106,86,96,.35","24,81,0,5,0,26,88,77,83,.41","24,631,0,25,0,26,128,103,115,.2922","24,635,0,25,0,26,128,101,114,.2958","24,704,0,5,0,26,117,95,106,.32","24,705,0,5,0,26,106,89,97,.3459","24,81,0,5,0,26,87,79,83,.4","24,704,0,5,0,26,117,95,106,.3158","24,81,0,5,0,26,87,79,83,.41","24,635,0,25,0,26,100,78,89,.38","24,631,0,25,0,26,99,77,88,.38","24,635,0,5,0,26,91,75,83,.41","24,706,0,5,0,26,88,72,80,.42","24,631,0,25,0,26,101,76,88,.38","24,635,0,5,0,26,94,75,84,.4","24,706,0,5,0,26,92,72,82,.41","24,81,0,5,0,26,83,72,78,.43","0,0,390,2,0,21,26,37,30,","0,0,390,2,0,9,25,36,29,","0,85,372,2,0,21,25,33,28,","0,707,372,2,0,21,25,34,28,","0,707,372,2,0,9,24,33,27,","0,707,340,2,0,21,22,29,25,","0,85,340,2,0,21,21,29,24,","0,707,340,2,0,9,22,29,24,","0,0,372,2,0,21,29,38,32,","0,0,372,2,0,21,25,33,28,","0,85,372,2,0,21,25,34,28,","0,707,372,2,0,21,25,33,28,","0,85,340,2,0,19,25,30,27,","0,707,340,2,0,19,25,32,27,","0,707,340,2,0,9,23,30,26,","0,85,340,2,0,9,23,29,25,","0,0,372,2,0,21,29,37,32,","0,0,372,2,0,9,25,34,28,","0,708,372,2,0,346,31,41,35,","0,0,372,2,0,9,27,37,31,","0,0,372,2,0,346,29,40,33,","0,0,340,2,0,19,27,35,30,","0,0,340,2,0,9,25,32,28,","0,0,372,2,0,346,29,39,33,","0,0,340,2,0,9,22,31,26,","0,708,372,2,0,346,30,41,34,","0,0,372,2,0,346,28,39,32,","0,0,372,2,0,4,29,39,33,","0,0,340,2,0,7,26,36,29,","0,709,372,2,0,4,29,39,33,","0,710,372,2,0,4,29,39,33,","0,391,372,2,0,4,28,34,30,","0,0,340,2,0,7,26,33,28,","0,391,340,2,0,7,26,33,28,","0,0,340,2,0,7,29,38,32,","0,0,340,5,0,7,26,34,29,","0,0,342,2,0,7,24,32,27,","0,0,340,5,0,7,25,33,28,","0,0,350,2,0,7,26,37,30,","0,618,350,2,0,7,26,37,30,","0,0,584,25,0,7,17,25,20,","0,0,493,25,0,7,15,22,18,","0,0,583,5,3,7,18,25,21,","24,0,0,2,0,26,123,102,112,.3001","24,0,0,2,0,26,126,101,113,.2925","24,0,0,2,0,26,126,101,113,.29","24,0,0,2,0,26,126,101,113,.3","17,708,518,2,0,21,52,49,50,","17,0,518,2,0,21,51,46,49,","17,613,518,2,0,21,46,40,43,","47,0,518,2,0,21,48,44,46,","17,708,518,2,0,21,53,48,50,","17,708,518,2,0,21,53,54,53,","17,0,518,2,0,21,53,45,49,","47,0,518,2,0,21,49,47,48,","0,708,6,2,0,21,25,36,29,","0,0,6,2,0,21,24,34,28,","0,0,10,2,0,21,22,31,25,","0,708,10,2,0,21,22,31,25,","0,647,6,2,0,21,23,32,26,","0,0,340,2,0,19,27,37,31,","0,708,6,2,0,21,25,35,29,","0,0,6,2,0,21,24,33,27,","0,0,10,2,0,21,21,30,24,","0,0,6,2,0,21,24,32,27,","17,0,6,2,0,21,35,38,37,","17,711,6,2,0,21,35,38,36,","17,0,372,2,0,21,39,46,42,","47,0,372,2,0,21,38,43,40,","17,0,372,2,0,21,39,45,41,","17,0,372,2,0,21,40,45,42,","47,0,372,2,0,21,39,44,41,","0,0,518,2,0,9,27,36,31,","0,646,518,2,0,21,27,36,31,","0,0,518,2,0,21,28,37,32,","0,0,518,2,0,4,32,41,36,","0,712,485,2,0,21,18,25,21,","0,0,485,2,0,21,18,24,20,","0,713,485,2,0,21,17,22,19,","0,0,485,2,0,7,18,24,21,","0,0,372,2,0,4,29,34,31,","0,0,372,5,0,4,27,31,29,","0,0,340,5,0,19,25,30,27,","0,0,372,2,0,4,29,35,31,","0,0,372,2,0,4,28,34,31,","0,0,340,5,0,7,25,27,26,","0,0,340,5,0,7,24,27,25,","0,0,10,2,0,21,20,27,23,","0,0,10,5,0,21,19,25,21,","0,708,485,5,0,21,18,25,21,","0,0,485,2,0,21,18,25,20,","0,0,485,5,0,21,17,23,19,","0,0,10,5,0,21,19,25,22,","0,0,6,2,0,21,22,29,25,","0,0,485,2,0,7,19,26,22,","0,0,485,5,0,7,19,24,21,","0,0,485,5,0,7,18,24,20,","0,0,350,2,0,7,24,29,26,","0,0,342,2,0,7,22,29,25,","0,0,350,5,0,7,23,25,24,","0,0,342,5,0,7,22,27,24,","0,0,350,2,0,7,23,31,26,","0,0,342,5,0,7,20,27,23,","0,0,342,2,0,7,20,29,23,","17,0,340,2,0,21,39,35,37,","17,0,340,5,0,21,36,33,35,","47,0,340,5,0,21,35,33,34,","17,0,340,5,0,21,36,33,34,","17,0,340,2,0,21,36,36,36,","17,0,340,5,0,21,34,34,34,","47,0,340,5,0,21,33,34,33,","17,0,340,2,0,21,37,36,37,","17,0,340,5,0,21,32,35,34,","0,0,372,2,0,21,24,31,27,","0,0,518,2,0,21,24,30,26,","0,714,372,2,0,21,24,30,26,","0,0,340,2,0,19,26,31,28,","0,0,518,2,0,21,25,30,27,","0,0,372,2,0,21,25,30,27,","0,0,518,2,0,21,26,31,28,","0,0,518,2,0,9,24,30,27,","0,715,372,2,0,346,29,35,31,","0,0,372,2,0,346,27,33,30,","0,0,340,2,0,19,27,32,29,","0,0,372,2,0,9,25,31,27,","0,0,372,2,0,346,28,33,30,","24,0,0,2,0,26,120,92,105,.3199","24,0,0,2,0,26,124,93,108,.3123","24,0,0,2,0,26,127,101,114,.2917","0,0,6,2,0,21,21,28,23,","0,0,6,5,0,21,19,26,22,","0,712,10,2,0,21,20,26,22,","0,712,10,5,0,21,19,25,21,","0,708,6,2,0,21,23,30,26,","0,0,6,5,0,21,21,25,23,","0,0,10,2,0,21,21,26,23,","0,708,6,5,0,21,21,25,22,","0,0,10,5,0,21,20,23,21,","0,708,6,2,0,21,23,30,25,","0,0,6,2,0,21,23,30,26,","0,0,6,5,0,21,22,26,23,","0,0,10,2,0,21,20,28,23,","0,0,10,5,0,21,19,24,21,","0,716,350,5,0,7,23,30,26,","0,0,350,5,0,7,23,26,25,","0,0,350,5,0,7,23,27,25,","0,716,350,5,0,7,23,26,24,","17,0,340,2,0,21,42,44,43,","17,0,340,5,0,21,38,38,38,","47,0,340,5,0,21,36,35,35,","17,0,340,2,0,21,41,44,42,","47,0,340,5,0,21,35,36,36,","17,0,340,5,0,21,35,36,35,","0,0,342,25,3,7,22,32,25,","0,0,342,5,3,7,21,29,24,","0,0,583,25,3,7,18,25,20,","0,0,584,2,0,7,20,26,23,","0,0,584,5,0,7,18,24,21,","0,0,584,2,0,7,20,26,22,","0,0,584,5,0,7,18,23,20,","0,717,10,22,3,7,18,21,19,","0,718,10,22,3,7,17,20,18,","0,718,655,22,3,7,14,19,16,","0,717,655,22,3,7,15,19,16,","0,718,10,22,3,7,18,20,19,","0,718,655,22,3,7,14,18,16,","0,719,655,22,3,7,14,19,16,","0,718,10,22,3,7,18,22,20,","17,720,16,22,3,7,17,22,19,","17,721,16,22,3,7,17,22,19,","17,720,660,22,3,7,17,22,19,","17,721,660,22,3,7,17,22,19,","17,720,660,22,3,7,18,23,20,","17,721,660,22,3,7,18,23,20,","17,722,660,22,3,7,17,21,19,","17,723,660,22,3,7,17,21,19,","17,721,660,22,3,7,18,22,20,","17,720,660,22,3,7,17,20,18,","17,722,660,22,3,7,17,20,18,","17,723,660,22,3,7,17,20,18,","17,724,660,22,3,7,16,18,17,","17,720,660,22,3,7,18,20,19,","17,723,660,22,3,7,18,20,19,","17,721,660,22,3,7,18,21,19,","17,724,660,22,3,7,16,19,18,","17,720,193,22,3,7,15,19,17,","17,720,660,22,3,7,18,22,20,","17,724,660,22,3,7,17,19,18,","17,723,660,22,3,7,16,20,18,","17,725,660,22,3,7,17,18,17,","0,640,10,22,3,12,20,26,22,","42,0,16,22,0,7,21,26,23,","0,640,10,22,3,12,20,25,22,","0,0,43,22,3,7,16,21,18,","0,726,10,5,3,12,20,25,22,","0,640,10,5,3,12,21,25,22,","0,727,10,5,3,12,20,25,22,","0,640,10,5,3,12,19,24,21,","0,0,10,22,3,7,19,22,21,","0,640,10,5,3,12,19,23,20,","0,0,10,22,3,7,19,24,21,","17,728,10,5,3,12,19,24,21,","17,586,16,22,3,7,18,24,21,","17,586,18,22,3,7,18,24,21,","17,586,660,22,3,7,19,25,22,","17,586,660,22,3,7,17,23,19,","0,0,10,5,3,12,19,23,20,","0,0,10,5,3,12,20,27,23,","0,0,10,5,3,12,20,27,22,","0,0,43,22,3,7,15,19,16,","42,729,16,22,0,7,22,28,24,","42,730,16,22,0,7,22,28,24,","0,731,10,22,3,12,21,29,24,","0,732,10,22,3,12,20,28,23,","0,0,43,22,3,7,17,23,19,","0,733,43,22,3,7,17,23,19,","0,640,43,22,3,7,17,23,19,","0,0,655,22,3,7,14,19,16,","0,733,655,22,3,7,14,19,16,","0,640,655,22,3,7,14,19,16,","42,0,16,22,0,7,22,28,24,","42,640,16,22,0,7,22,28,24,","42,734,10,5,0,7,26,30,28,","0,731,10,5,3,12,22,29,25,","0,735,10,5,3,12,21,29,24,","0,732,10,5,3,12,21,29,24,","0,734,10,5,3,7,21,27,23,","0,734,43,5,3,7,18,24,20,","0,640,655,22,3,7,17,22,19,","0,0,655,22,3,7,16,21,18,","0,733,655,22,3,7,16,21,18,","0,736,655,22,3,7,14,19,16,","0,737,655,22,3,7,15,20,16,","0,738,655,22,3,7,13,19,15,","0,739,10,5,3,12,22,29,25,","42,736,16,22,0,7,22,28,24,","0,740,10,5,3,12,21,29,24,","0,741,10,5,3,12,21,29,24,","0,736,43,22,3,7,17,23,19,","0,742,655,22,3,7,14,19,16,","0,743,10,5,3,7,20,26,22,","0,744,43,5,3,7,18,24,20,","0,734,655,5,3,7,15,20,17,","0,734,10,5,3,7,20,26,23,","0,731,10,5,3,12,20,27,22,","0,745,193,22,3,7,16,21,18,","0,746,193,22,3,7,16,21,18,","0,747,193,22,3,7,16,21,18,","0,734,10,5,3,7,22,26,23,","17,728,16,22,3,7,19,25,21,","47,0,10,22,3,7,18,21,19,","47,640,10,22,3,7,18,21,19,","17,586,16,22,3,7,19,24,21,","17,728,16,22,3,7,19,24,21,","17,748,16,22,3,7,20,26,22,","17,749,16,22,3,7,19,25,21,","17,586,16,22,3,7,18,23,20,","17,750,10,5,3,12,21,26,23,","17,748,660,22,3,7,20,26,22,","17,751,660,22,3,7,18,26,21,","17,752,660,22,3,7,18,26,21,","17,753,660,22,3,7,18,26,21,","17,754,660,22,3,7,18,26,21,","17,755,660,22,3,7,19,24,21,","17,756,660,22,3,7,19,24,21,","17,749,660,22,3,7,19,25,21,","17,757,660,22,3,7,18,23,20,","17,659,660,22,3,7,18,23,20,","17,758,660,22,3,7,19,26,22,","17,759,660,22,3,7,18,26,21,","47,760,16,22,3,7,19,24,21,","47,761,16,22,3,7,19,24,21,","17,748,660,22,3,7,19,26,22,","17,755,660,22,3,7,18,24,21,","17,756,660,22,3,7,19,25,21,","17,762,660,22,3,7,17,24,20,","17,757,660,22,3,7,17,24,20,","17,763,660,22,3,7,18,24,20,","17,659,660,22,3,7,18,24,20,","17,586,193,22,3,7,16,23,19,","17,728,193,22,3,7,16,23,19,","17,764,193,22,3,7,16,22,18,","17,765,193,22,3,7,16,22,18,","17,766,193,22,3,7,16,22,18,","17,767,193,22,3,7,16,22,18,","17,755,660,22,3,7,20,25,22,","17,756,660,22,3,7,20,25,22,","17,763,660,22,3,7,19,24,21,","17,659,660,22,3,7,19,24,21,","47,768,16,22,3,7,21,22,21,","47,769,16,22,3,7,21,22,21,","17,766,193,22,3,7,16,23,18,","17,770,390,2,0,346,43,40,42,","0,771,11,2,0,21,21,31,24,","0,771,11,2,0,21,21,30,24,","0,771,11,2,0,7,22,33,26,","0,772,11,2,0,7,22,31,25,","0,771,11,2,0,7,22,32,26,","0,773,350,5,0,7,25,34,28,","0,773,350,5,0,7,24,33,28,","0,771,11,2,0,7,22,32,25,","24,774,0,2,0,26,135,118,127,.27","24,775,0,2,0,26,129,112,121,.2752","24,776,0,5,0,26,119,108,114,.3","24,777,0,5,0,26,118,105,112,.3","17,778,350,2,0,4,40,39,40,","17,778,350,2,0,4,43,45,44,","17,778,350,2,0,4,43,44,44,","17,779,350,2,3,4,48,44,46,","17,779,350,5,3,4,47,42,44,","0,780,10,25,3,7,22,32,26,","0,781,10,25,3,7,21,30,24,","0,771,11,25,3,7,20,28,23,","0,772,11,25,3,7,19,27,22,","0,771,11,5,3,21,19,26,22,","0,782,493,25,3,7,16,24,19,","0,783,10,25,3,7,22,32,26,","0,784,10,25,3,7,21,30,24,","0,771,11,5,3,21,19,26,21,","17,785,11,25,3,4,29,34,31,","0,786,787,22,3,21,15,20,17,","0,786,787,22,3,21,15,18,16,","0,786,787,22,3,21,15,19,16,","0,788,789,22,3,14,15,21,17,","0,771,11,25,3,7,19,28,22,","0,783,11,5,3,21,19,26,21,","0,783,11,5,3,21,19,26,22,","0,783,10,25,3,7,21,30,24,","0,783,11,5,3,21,18,24,21,","0,783,10,25,3,7,21,31,25,","0,790,493,25,3,7,17,25,20,","0,771,11,25,3,7,19,27,22,","0,790,493,25,3,14,16,26,19,","0,790,493,25,3,14,16,25,19,","0,791,493,25,3,14,15,25,18,","0,790,493,25,3,14,16,24,18,","17,792,11,25,3,4,26,35,30,","17,792,11,25,3,4,27,35,30,","17,792,11,25,3,4,26,34,29,","17,792,11,25,3,4,26,33,29,","0,793,787,25,3,7,16,24,19,","0,786,787,25,3,7,16,24,19,","0,793,787,5,3,7,16,23,18,","0,786,787,5,3,7,16,23,18,","0,790,789,25,3,14,19,30,23,","0,790,789,5,3,14,18,27,21,","0,790,789,25,3,14,18,29,22,","0,790,789,5,3,14,17,27,21,","17,794,493,5,3,4,19,23,20,","17,792,11,25,3,4,25,33,28,","17,792,11,5,3,4,23,31,26,","17,792,11,5,3,4,23,29,26,","17,792,11,5,3,4,22,29,25,","17,792,11,25,3,4,22,29,25,","0,795,440,22,3,7,13,18,15,","0,795,440,22,3,7,12,16,14,","0,796,789,5,3,14,17,22,19,","17,797,789,5,3,14,19,22,20,","0,780,10,2,3,21,22,28,25,","0,781,10,5,3,21,22,27,24,","0,780,10,5,3,21,22,28,24,","0,783,10,2,3,21,22,28,25,","0,784,10,5,3,21,22,27,24,","0,783,10,5,3,21,22,28,24,","0,773,350,5,0,7,25,32,28,","0,773,350,2,0,7,26,33,28,","0,771,798,5,3,7,22,29,25,","0,772,798,5,3,7,21,28,24,","0,771,798,5,3,7,21,28,24,","17,778,350,2,0,4,34,30,32,","17,778,350,5,0,4,33,30,31,","17,779,350,5,3,4,41,37,39,","47,799,350,5,3,4,38,33,36,","17,779,350,2,3,4,42,38,40,","0,771,11,5,3,21,18,24,21,","0,782,493,25,3,7,16,25,19,","0,0,493,25,3,7,16,25,19,","0,771,11,2,0,7,20,27,23,","0,771,11,5,0,7,19,26,22,","0,800,11,2,0,7,19,26,22,","0,800,11,5,0,7,18,25,21,","0,771,798,2,3,7,22,29,25,","17,785,11,5,3,4,30,28,30,","17,785,11,2,3,4,31,30,30,","17,785,11,5,3,4,31,28,30,","17,801,11,5,3,4,29,28,29,","17,779,350,5,3,4,37,34,36,","17,792,798,5,3,4,27,28,27,","47,799,350,5,3,4,36,33,35,","17,792,798,5,3,21,27,28,27,","24,802,0,5,0,26,115,98,107,.32","24,803,0,5,0,26,102,87,95,.36","24,804,0,2,0,26,137,112,125,.27","24,805,0,5,0,26,115,98,107,.3114","24,806,0,2,0,26,114,96,105,.3149","24,807,0,5,0,26,102,87,95,.36","24,804,0,2,0,26,137,112,125,.2676","24,805,0,5,0,26,115,98,107,.31","24,806,0,2,0,26,114,96,105,.31","24,807,0,5,0,26,102,87,95,.35","24,808,0,2,0,26,136,115,126,.266","24,809,0,2,0,26,129,110,120,.2813","24,805,0,5,0,26,120,100,110,.3053","24,810,0,5,0,26,117,99,108,.3117","24,811,0,5,0,26,102,87,95,.3523","24,812,0,5,0,26,102,88,95,.3531","0,771,798,5,3,7,20,26,23,","0,771,798,2,3,7,21,27,23,","47,813,11,5,3,4,29,28,29,","0,814,372,2,0,4,29,37,33,","0,814,372,2,0,4,29,37,32,","17,815,372,2,0,4,43,41,42,","17,815,372,5,0,4,41,38,39,","17,778,372,2,0,4,45,41,43,","17,778,372,5,0,4,44,40,42,","17,778,372,2,0,346,45,41,43,","17,778,372,5,0,346,44,40,42,","47,0,16,22,0,14,22,25,23,","0,0,16,22,0,14,17,24,20,","0,0,16,22,0,14,16,24,19,","0,0,16,22,0,14,17,25,20,","0,0,473,2,0,21,18,27,21,","0,0,473,5,0,21,17,25,20,","0,0,526,2,0,21,17,26,20,","0,0,526,5,0,21,16,24,19,","0,0,16,5,0,21,16,24,19,","0,816,16,5,0,21,16,24,19,","0,0,472,5,0,7,21,28,24,","0,0,10,5,0,7,21,29,24,","47,0,350,22,0,346,34,32,33,","0,0,10,2,0,7,22,30,25,","0,0,10,5,0,7,21,28,24,","0,0,10,5,0,21,19,26,22,","0,0,10,2,0,21,21,28,23,","0,0,472,5,0,21,18,25,20,","0,0,526,2,0,21,17,25,20,","0,0,526,5,0,21,17,24,19,","0,817,10,2,0,21,18,25,21,","0,0,526,2,0,21,16,24,19,","0,817,526,5,0,21,16,23,18,","0,368,20,5,0,21,14,19,16,","0,369,20,5,0,21,14,19,15,","0,368,20,5,0,21,14,21,17,","0,369,20,5,0,21,14,21,16,","0,0,473,2,0,21,18,26,20,","0,0,473,5,0,21,17,24,19,","0,0,526,5,0,21,16,23,19,","0,0,473,2,0,21,18,25,20,","0,0,526,2,0,21,18,27,21,","0,0,526,5,0,21,17,24,20,","0,0,10,2,0,21,21,31,24,","0,0,16,2,0,21,18,27,21,","0,0,16,5,0,21,17,26,20,","0,0,10,2,0,21,20,31,24,","17,0,372,2,0,346,41,39,40,","17,0,372,2,0,346,41,38,40,","17,0,372,2,0,346,42,39,41,","0,0,10,2,0,7,21,26,23,","0,0,473,2,0,7,20,27,22,","0,0,10,5,0,7,20,25,22,","17,0,10,22,0,346,30,31,30,","17,0,10,22,0,346,29,31,30,","0,49,20,25,0,21,15,20,17,","0,49,20,22,0,21,15,19,16,","0,0,20,25,0,21,15,21,17,","0,0,20,25,0,14,16,23,19,","0,0,20,22,0,14,16,21,18,","0,49,20,25,0,14,16,22,18,","0,0,20,25,0,14,16,22,19,","0,49,20,25,0,14,16,21,18,","0,0,20,25,0,14,16,22,18,","0,0,20,22,0,14,16,20,17,","0,0,20,22,0,14,15,21,17,","0,0,20,22,0,14,15,22,17,","24,0,0,22,0,26,49,46,48,.7","24,818,0,5,0,26,130,132,131,.2571","24,819,0,5,0,26,126,125,125,.2687","24,820,0,5,0,26,121,122,121,.2779","24,821,0,5,0,26,117,114,116,.2917","24,822,0,5,0,26,115,117,116,.2917","24,823,0,5,0,26,110,111,111,.3047","24,824,0,5,0,26,141,140,140,.2406","24,825,0,5,0,26,141,140,140,.2406","24,826,0,5,0,26,130,132,131,.2571","24,827,0,5,0,26,121,122,121,.2779","24,828,0,5,0,26,121,122,121,.2779","24,829,0,5,0,26,121,120,121,.2786","24,830,0,5,0,26,121,120,121,.2786","24,831,0,5,0,26,121,120,121,.2786","24,832,0,5,0,26,110,111,111,.3047","24,824,0,25,0,26,140,134,137,.2458","24,825,0,5,0,26,135,131,133,.253","24,829,0,25,0,26,134,126,130,.2593","24,833,0,5,0,26,130,128,129,.2614","24,830,0,5,0,26,125,120,123,.2745","24,827,0,5,0,26,123,119,121,.2785","24,834,0,5,0,26,121,114,118,.2862","24,828,0,5,0,26,115,111,113,.2979","24,835,0,5,0,26,108,101,105,.3213","24,824,0,25,0,26,149,142,146,.2314","24,825,0,5,0,26,133,130,132,.2558","24,829,0,25,0,26,132,125,129,.261","24,826,0,5,0,26,129,126,128,.2643","24,830,0,5,0,26,124,119,121,.2775","24,827,0,5,0,26,122,117,120,.2816","24,831,0,5,0,26,119,113,116,.2894","24,828,0,5,0,26,114,109,112,.3013","24,825,0,5,0,26,136,132,134,.2519","24,833,0,5,0,26,129,126,128,.2643","24,830,0,5,0,26,126,121,123,.2731","24,836,0,5,0,26,113,103,108,.3108","24,837,0,5,0,26,108,100,104,.3243","24,838,0,5,0,26,102,94,98,.3433","24,839,0,5,0,26,102,94,98,.3433","24,840,0,5,0,26,96,89,92,.3645","24,841,0,5,0,26,96,89,92,.3645","24,842,0,5,0,26,115,106,111,.3034","24,836,0,5,0,26,113,103,108,.3109","24,843,0,5,0,26,101,98,99,.3388","24,844,0,5,0,26,91,87,90,.3764","24,845,0,5,0,26,91,87,90,.3764","0,846,479,2,3,21,25,33,28,","0,847,10,2,3,7,23,33,27,","0,847,10,2,3,9,22,31,25,","0,848,479,5,3,9,22,32,26,","0,849,10,5,3,7,22,31,26,","0,850,10,5,3,7,23,31,26,","0,848,479,5,3,7,22,29,25,","0,849,10,5,3,9,21,30,24,","0,850,10,5,3,9,21,31,24,","0,846,479,2,3,9,24,34,28,","0,846,479,2,3,21,24,32,27,","0,847,10,2,3,7,23,32,27,","0,846,479,2,3,9,24,33,28,","0,848,479,5,3,7,23,31,26,","0,849,10,5,3,7,23,31,26,","0,847,10,2,3,19,26,34,29,","0,849,10,5,3,7,23,32,26,","0,847,10,2,3,19,25,35,29,","0,847,10,2,3,9,22,32,26,","0,847,10,2,3,9,23,33,26,","0,849,10,5,3,7,23,32,27,","0,847,10,2,3,9,22,32,25,","0,851,479,2,3,9,28,38,32,","0,852,479,2,3,9,28,38,32,","0,525,479,2,3,21,27,36,30,","0,851,479,2,3,21,27,36,30,","0,852,479,2,3,21,27,36,30,","0,661,10,2,3,21,25,33,28,","0,853,10,2,3,21,25,33,28,","0,854,10,2,3,21,25,33,28,","0,853,10,2,3,9,23,33,27,","0,854,10,2,3,9,23,33,27,","0,661,10,2,3,9,23,32,26,","0,525,479,2,3,9,28,37,32,","0,852,479,2,3,9,28,37,32,","0,853,10,2,3,21,25,32,28,","0,854,10,2,3,21,25,32,28,","0,853,10,2,3,9,23,32,26,","0,854,10,2,3,9,23,32,26,","0,525,479,2,3,21,27,35,30,","0,851,479,2,3,21,27,35,30,","0,852,479,2,3,21,27,35,30,","0,525,479,2,3,9,28,37,31,","0,852,479,2,3,9,28,37,31,","0,525,479,2,3,19,28,36,31,","0,851,479,2,3,19,28,36,31,","0,852,479,2,3,19,28,36,31,","0,853,10,2,3,19,26,35,30,","0,854,10,2,3,19,26,35,30,","0,661,10,2,3,19,26,34,29,","0,525,479,2,3,19,28,37,31,","0,851,479,2,3,19,28,37,31,","0,852,479,2,3,19,28,37,31,","0,525,479,2,3,9,26,37,30,","0,851,479,2,3,9,26,37,30,","0,852,479,2,3,9,26,37,30,","0,525,479,2,3,19,29,38,32,","0,851,479,2,3,19,29,38,32,","0,852,479,2,3,19,29,38,32,","0,525,479,2,3,9,27,37,31,","0,851,479,2,3,9,27,37,31,","0,852,479,2,3,9,27,37,31,","0,853,10,2,3,19,28,38,31,","0,854,10,2,3,19,28,38,31,","0,661,10,2,3,19,27,36,30,","0,661,10,2,3,9,23,33,26,","0,661,10,2,3,9,23,33,27,","0,525,479,2,3,9,27,38,31,","0,851,479,2,3,9,27,38,31,","0,852,479,2,3,9,27,38,31,","0,851,10,2,3,19,28,39,32,","0,852,10,2,3,19,28,39,32,","0,853,10,2,3,19,28,39,32,","0,854,10,2,3,19,28,39,32,","0,525,10,2,3,19,27,37,30,","0,661,10,2,3,19,26,36,30,","0,855,10,2,3,19,27,39,32,","0,856,10,2,3,19,28,39,32,","0,857,10,2,3,19,28,39,32,","0,858,10,2,3,19,27,37,30,","24,859,0,2,0,26,115,100,108,.3128","24,859,0,2,0,26,119,100,110,.3071","0,860,518,2,3,9,26,32,29,","0,861,340,2,3,21,25,31,28,","0,860,518,2,3,21,25,29,27,","0,862,340,5,3,9,25,30,27,","0,863,340,5,3,9,25,30,27,","0,862,340,5,3,21,23,30,26,","0,863,340,5,3,21,23,30,26,","0,860,479,2,3,21,25,33,28,","0,861,10,2,3,7,23,32,27,","0,864,479,5,3,9,22,32,26,","0,862,10,5,3,7,22,31,26,","0,864,479,5,3,7,23,30,25,","0,862,10,5,3,9,21,31,24,","0,860,479,2,3,9,24,34,28,","0,860,479,2,3,21,24,32,27,","47,865,479,5,3,21,28,27,27,","0,863,10,5,3,7,22,30,25,","0,863,10,5,3,9,20,29,24,","0,860,479,2,3,9,24,33,28,","0,862,10,5,3,9,21,30,24,","0,860,479,2,3,19,26,33,29,","47,865,479,5,3,21,29,30,29,","0,861,10,2,3,19,24,33,28,","0,864,479,5,3,7,24,33,27,","0,862,10,5,3,7,23,31,26,","0,864,479,5,3,7,23,32,27,","0,864,479,5,3,7,23,30,26,","0,860,479,2,3,19,26,32,28,","0,864,479,5,3,7,23,31,26,","0,866,10,5,3,19,24,32,27,","0,867,10,5,3,19,23,30,25,","24,868,0,5,0,26,99,94,96,.3499","24,869,0,5,0,26,94,88,91,.3686","0,870,10,2,3,21,25,31,27,","0,870,10,2,3,9,23,30,25,","0,870,10,2,3,21,25,32,28,","0,525,10,2,3,21,24,32,27,","0,870,10,2,3,9,23,32,26,","0,525,10,2,3,9,22,31,25,","0,525,10,2,3,21,25,33,28,","0,871,10,5,3,7,23,31,26,","0,871,10,5,3,9,21,31,24,","0,871,10,5,3,9,21,30,24,","0,863,10,5,3,9,21,30,24,","0,870,10,2,3,7,26,34,29,","0,525,10,2,3,7,25,33,28,","0,863,10,5,3,7,23,30,26,","0,870,10,2,3,9,23,33,27,","0,872,10,2,3,7,24,30,26,","0,851,10,2,3,7,25,34,29,","0,525,10,2,3,7,24,33,28,","0,851,10,2,3,9,22,31,25,","0,525,10,2,3,7,24,33,27,","0,863,10,5,3,7,24,30,26,","0,851,10,2,3,7,26,35,29,","0,851,10,2,3,9,22,32,26,","0,873,10,2,3,19,26,35,30,","0,874,10,2,3,19,27,37,30,","0,863,10,5,3,19,23,30,26,","0,875,10,2,3,19,27,37,30,","0,876,518,2,3,9,26,32,29,","0,877,340,2,3,21,25,31,28,","0,876,518,2,3,21,25,29,27,","0,878,340,5,3,9,25,30,27,","0,879,340,5,3,9,25,30,27,","0,878,340,5,3,21,23,30,26,","0,879,340,5,3,21,23,30,26,","0,0,16,25,3,7,15,25,18,","0,647,16,25,3,7,16,23,19,","0,880,16,5,3,7,16,24,19,","0,881,16,25,3,7,17,24,19,","0,647,16,25,3,7,16,24,19,","0,0,16,25,3,7,17,24,19,","0,647,16,25,3,7,17,24,19,","0,882,16,5,3,7,16,24,19,","0,0,16,25,3,7,17,25,20,","0,647,16,25,3,7,17,25,20,","0,883,884,25,3,7,13,20,16,","0,81,16,25,3,7,18,25,20,","0,885,16,25,3,7,18,25,20,","0,885,16,5,3,7,16,24,19,","0,885,16,5,3,7,17,25,20,","0,0,886,25,3,21,13,21,16,","0,525,886,25,3,21,13,20,15,","0,525,886,25,3,21,13,20,16,","0,885,16,5,3,7,18,27,21,","0,883,16,5,3,7,18,27,21,","0,883,16,5,3,7,17,26,20,","0,0,16,5,3,7,17,26,20,","0,885,16,5,3,7,17,26,20,","24,887,0,5,0,26,84,80,82,.412","24,887,0,5,0,26,83,81,82,.4108","24,887,0,5,0,26,84,82,83,.4072","0,0,16,5,3,7,18,27,21,","24,887,0,5,0,26,90,85,87,.3853","24,887,0,5,0,26,85,81,83,.4051","24,887,0,5,0,26,86,82,84,.4012","0,883,16,5,3,7,18,25,20,","0,888,16,5,3,7,18,25,20,","24,889,0,5,0,26,80,70,75,.4491","24,890,0,5,0,26,65,59,62,.5403","24,891,0,5,0,26,83,78,81,.4172","24,889,0,5,0,26,83,78,81,.4172","24,892,0,5,0,26,75,69,72,.4666","17,81,10,5,3,7,22,29,25,","17,885,10,5,3,7,22,29,25,","17,0,10,5,3,7,22,28,24,","17,885,10,5,3,7,22,28,24,","0,0,16,5,3,7,14,20,16,","0,647,16,5,3,7,14,19,16,","0,0,16,5,3,7,15,21,17,","0,647,16,5,3,7,15,21,17,","0,893,884,5,3,7,14,18,15,","0,883,884,5,3,7,14,18,15,","0,0,16,5,3,7,16,22,18,","0,647,16,5,3,7,16,22,18,","0,893,884,5,3,7,13,20,16,","0,883,884,5,3,7,13,20,16,","0,81,16,5,3,7,16,22,18,","0,885,16,5,3,7,16,22,18,","0,894,884,5,3,7,13,20,16,","0,79,16,25,3,7,15,25,18,","0,647,16,25,3,7,16,23,18,","0,895,16,5,3,7,16,23,18,","0,893,884,25,3,7,15,22,17,","0,896,884,25,3,7,15,22,17,","0,882,16,5,3,7,16,23,18,","0,81,16,25,3,7,16,25,19,","0,885,16,25,3,7,16,25,19,","0,0,372,2,0,21,29,35,31,","0,0,372,22,0,21,27,32,29,","0,0,372,2,0,21,29,34,31,","0,0,350,2,0,21,25,33,28,","0,0,350,22,0,21,25,32,27,","0,0,350,22,0,21,24,31,26,","0,0,342,22,0,21,22,30,25,","0,0,350,22,0,21,26,33,29,","0,0,350,22,0,21,24,31,27,","0,0,350,2,0,21,26,33,29,","0,0,372,2,0,9,26,34,29,","0,0,350,22,0,21,24,29,26,","0,0,350,2,0,21,24,31,27,","0,0,350,22,0,21,23,29,26,","42,0,897,2,0,21,28,31,29,","0,0,350,2,0,21,25,31,28,","42,0,897,22,0,21,27,30,28,","0,0,350,22,0,21,24,30,26,","0,0,342,2,0,21,23,28,25,","0,0,342,22,0,21,22,27,24,","0,0,350,22,0,21,24,30,27,","0,0,342,22,0,21,23,29,25,","0,0,350,22,0,21,26,31,28,","0,0,350,22,0,21,23,29,25,","17,0,350,22,0,346,39,37,38,","0,0,350,22,0,21,25,31,28,","17,0,583,22,0,7,24,28,25,","17,0,583,22,3,7,23,28,25,","47,0,350,22,3,7,24,27,25,","47,898,350,22,3,7,25,28,26,","17,899,583,22,3,7,23,28,25,","17,900,583,22,0,7,24,28,25,","0,0,342,2,0,21,22,28,24,","0,0,342,22,0,21,21,26,23,","0,0,342,22,0,21,20,26,23,","47,0,350,22,3,7,24,28,26,","17,0,583,22,0,7,23,28,25,","24,0,0,2,0,26,98,85,92,.3675","0,0,372,25,3,9,27,34,30,","0,0,372,25,3,9,26,33,29,","0,0,372,25,3,21,26,35,30,","0,0,372,25,3,9,26,34,29,","0,0,605,2,0,21,33,41,36,","0,0,605,2,0,9,31,40,34,","0,0,605,2,0,21,32,40,35,","0,0,605,2,0,9,30,39,34,","0,901,372,2,0,9,29,39,33,","0,902,372,2,0,21,29,39,33,","0,901,350,2,0,21,29,38,32,","0,902,350,2,0,21,28,38,32,","0,902,372,2,0,9,29,39,32,","0,901,350,2,0,21,28,38,31,","0,902,350,2,0,21,27,36,30,","0,901,350,2,0,9,25,36,29,","0,902,350,2,0,9,25,34,29,","0,901,372,2,0,21,28,37,32,","0,901,350,2,0,21,28,37,31,","0,901,372,2,0,9,27,37,31,","0,902,372,2,0,9,27,37,31,","0,901,350,2,0,21,27,36,30,","0,902,350,2,0,21,26,35,30,","0,901,350,2,0,9,25,34,29,","0,902,350,2,0,9,25,33,28,","0,902,372,2,0,21,28,37,32,","0,901,372,2,0,9,28,38,31,","0,901,350,2,0,21,26,35,30,","0,902,350,2,0,9,25,35,29,","0,901,350,22,0,21,25,33,28,","0,902,350,22,0,21,24,32,27,","0,901,372,2,0,21,28,36,31,","0,902,350,2,0,21,26,34,29,","0,901,342,22,0,21,23,32,27,","0,902,350,22,0,21,25,31,27,","0,902,350,2,0,9,24,33,27,","0,902,342,22,0,21,23,31,26,","0,901,350,22,0,21,26,35,30,","0,902,350,2,0,9,26,36,30,","0,902,350,22,0,21,26,33,29,","0,901,350,2,0,21,27,37,31,","0,901,350,22,0,21,26,34,29,","0,902,350,22,0,21,25,34,28,","0,902,350,2,0,9,25,34,28,","0,0,350,2,0,21,28,38,32,","0,0,350,2,0,21,26,37,30,","0,0,350,2,0,9,25,36,29,","0,0,350,2,0,21,27,35,30,","0,0,350,2,0,21,26,35,29,","0,0,350,2,0,9,24,34,28,","0,0,350,2,0,9,24,33,27,","0,0,342,2,0,21,23,31,26,","0,903,10,22,3,19,24,34,28,","0,904,10,2,3,19,24,35,28,","0,905,10,22,3,19,24,31,27,","0,904,10,2,3,19,25,36,29,","0,903,10,22,3,19,25,34,28,","0,905,10,22,3,19,22,29,25,","0,903,10,5,3,19,25,35,28,","0,905,10,5,3,19,22,30,25,","0,647,50,25,3,19,16,22,18,","0,0,50,25,3,19,16,22,18,","0,80,50,25,3,19,16,22,18,","0,102,50,25,3,19,16,21,18,","0,662,50,25,3,19,16,22,18,","0,906,50,25,3,19,15,20,17,","0,907,50,25,3,19,15,20,17,","0,664,50,25,3,19,15,20,17,","0,102,50,25,3,19,16,22,18,","0,908,50,22,3,12,15,20,17,","0,909,50,22,3,12,15,20,17,","0,906,50,25,3,19,15,21,17,","0,907,50,25,3,19,15,21,17,","0,910,50,25,3,19,15,20,17,","0,908,50,22,3,12,16,21,18,","0,909,50,22,3,12,16,21,18,","0,911,50,25,3,19,15,20,17,","0,906,50,25,3,19,15,19,17,","0,80,50,25,3,19,15,20,17,","0,102,50,25,3,19,15,20,17,","0,664,50,25,3,19,14,20,16,","0,908,50,5,3,12,15,21,17,","0,909,50,5,3,12,15,21,17,","0,912,50,5,3,12,13,20,16,","0,913,50,5,3,12,13,20,16,","0,912,50,5,3,12,12,19,14,","0,913,50,5,3,12,12,19,14,","0,914,50,5,3,12,12,19,14,","0,912,50,5,3,12,14,20,16,","0,913,50,5,3,12,14,20,16,","0,914,50,5,3,12,14,20,16,","17,915,18,22,3,12,19,24,21,","17,916,18,22,3,12,20,25,22,","17,915,18,22,3,12,20,25,22,","17,916,18,22,3,12,19,25,21,","17,915,18,22,3,12,19,25,21,","17,916,18,5,3,12,19,24,21,","17,915,18,5,3,12,19,24,21,","17,917,10,25,3,12,19,27,22,","47,918,50,5,3,12,16,22,19,","47,919,50,5,3,12,16,19,18,","24,920,0,2,0,26,85,82,84,.4023","0,921,10,25,3,19,25,34,28,","0,922,10,22,3,19,24,31,27,","0,923,16,22,3,19,21,28,24,","0,924,50,25,3,19,18,25,20,","0,925,50,25,3,19,18,25,20,","0,921,10,25,3,19,24,34,28,","0,926,10,25,3,12,23,31,26,","0,927,10,25,3,19,23,30,26,","0,928,10,22,3,12,22,29,25,","0,929,10,22,3,19,23,29,25,","0,930,16,22,3,12,20,28,23,","0,931,16,22,3,12,20,28,23,","0,932,16,22,3,12,19,26,22,","0,925,50,25,3,19,18,25,21,","0,924,50,25,3,19,18,24,20,","0,933,50,25,3,19,17,22,19,","0,934,50,25,3,19,17,23,19,","0,935,50,25,3,19,17,22,19,","0,936,50,25,3,19,17,23,19,","0,921,10,25,3,12,24,33,27,","0,922,10,22,3,12,23,32,26,","0,929,10,22,3,12,22,30,25,","0,926,10,25,3,12,22,29,25,","0,927,10,25,3,12,22,30,25,","0,931,16,22,3,12,20,27,23,","0,930,16,22,3,12,20,27,22,","0,925,50,25,3,19,18,24,20,","0,921,10,25,3,12,23,34,27,","0,922,10,22,3,12,22,33,26,","0,929,10,22,3,12,22,31,25,","0,927,10,25,3,12,22,31,25,","0,928,10,22,3,12,21,29,24,","0,926,10,25,3,12,21,29,24,","0,930,16,22,3,12,19,27,22,","0,931,16,22,3,12,19,27,22,","0,932,16,22,3,12,18,25,21,","0,924,50,25,3,12,18,27,21,","0,925,50,25,3,12,18,27,21,","0,933,50,25,3,12,17,24,20,","0,934,50,25,3,12,17,26,20,","0,935,50,25,3,12,17,24,20,","0,936,50,25,3,12,17,26,20,","0,921,10,25,3,12,24,35,28,","0,922,10,22,3,12,23,33,26,","0,929,10,22,3,12,21,30,25,","0,922,10,22,3,12,23,33,27,","0,927,10,25,3,12,24,33,27,","0,921,10,25,3,12,23,35,27,","0,929,10,22,3,12,23,32,26,","0,928,10,22,3,12,22,30,25,","0,932,16,22,3,12,19,27,22,","0,931,16,22,3,12,18,27,21,","0,924,50,25,3,12,17,26,21,","0,925,50,25,3,12,17,26,21,","0,933,50,25,3,12,17,25,20,","0,935,50,25,3,12,17,25,20,","0,929,10,5,3,12,22,31,25,","0,928,10,5,3,12,21,30,24,","0,926,10,25,3,12,21,28,24,","0,932,16,5,3,12,19,28,22,","0,930,16,5,3,12,19,28,22,","0,928,10,5,3,12,21,30,25,","0,932,16,5,3,12,18,28,22,","0,930,16,5,3,12,18,27,21,","0,935,50,25,3,12,16,24,19,","0,936,50,25,3,12,16,24,19,","17,921,10,25,3,12,25,35,29,","17,922,10,5,3,12,23,33,27,","17,921,10,25,3,12,25,36,29,","17,922,10,5,3,12,24,33,27,","17,931,10,5,3,12,19,26,22,","17,921,10,25,3,12,26,36,30,","17,931,10,5,3,12,20,28,23,","17,931,10,5,3,12,19,27,22,","47,937,10,5,3,12,19,22,20,","0,938,10,2,3,19,26,37,30,","0,939,10,22,3,19,24,32,27,","0,939,10,22,33,19,24,32,27,","0,940,10,22,3,19,23,30,26,","0,938,10,2,3,19,24,36,29,","0,939,10,22,3,19,23,32,27,","0,939,10,22,33,19,23,32,27,","0,938,10,2,3,19,24,37,29,","0,938,10,2,3,19,25,35,28,","0,939,10,22,3,19,23,33,27,","0,941,10,22,3,19,23,29,25,","0,940,10,22,3,7,20,29,23,","0,938,10,2,3,19,25,35,29,","0,939,10,22,3,19,24,33,27,","0,941,10,22,3,19,22,29,25,","0,938,10,2,3,19,25,36,29,","0,939,10,5,3,19,24,33,27,","0,941,10,5,3,19,21,29,24,","0,940,10,5,3,7,20,28,23,","0,942,10,5,3,7,20,28,23,","24,943,0,25,0,26,127,124,126,.27","24,944,0,5,0,73,120,115,118,.29","24,945,0,25,0,26,112,105,109,.31","17,938,10,2,3,7,26,36,30,","17,939,10,5,3,7,25,35,28,","17,941,10,5,3,7,22,29,25,","17,939,10,5,3,7,25,34,29,","17,946,10,5,3,12,24,34,28,","17,947,10,5,3,12,23,32,26,","17,948,660,5,3,12,23,32,26,","17,949,660,5,3,12,23,33,26,","17,950,660,5,3,12,20,27,23,","17,946,10,5,3,12,24,33,27,","17,951,660,5,3,12,19,26,22,","0,952,16,25,3,19,20,30,24,","0,953,16,22,3,19,19,26,22,","0,954,955,22,3,12,17,25,20,","0,956,955,25,3,12,18,26,20,","0,957,383,22,3,19,16,22,18,","0,956,955,25,3,12,18,26,21,","17,958,16,22,3,12,23,30,26,","17,959,16,25,3,12,24,31,26,","17,960,18,22,3,12,21,27,23,","17,959,16,25,3,12,23,30,26,","17,958,16,22,3,12,22,29,25,","17,960,18,22,3,12,21,26,23,","17,958,16,22,3,12,22,30,25,","17,958,16,5,3,12,22,30,25,","0,961,11,22,3,19,20,27,23,","0,961,11,22,33,19,20,27,23,","0,962,11,25,3,19,20,28,23,","0,962,11,25,33,19,20,29,23,","0,963,16,22,3,19,20,28,23,","0,964,16,25,3,19,20,29,23,","0,965,16,25,3,19,20,29,23,","0,966,16,25,3,19,20,29,23,","0,967,11,22,3,19,20,26,22,","0,968,16,22,3,19,20,27,22,","0,969,955,22,3,19,18,24,21,","0,970,955,25,3,19,18,26,21,","0,971,955,25,3,19,17,25,20,","0,972,383,22,3,19,16,23,19,","0,973,383,22,3,19,16,21,18,","0,974,383,22,3,19,15,22,18,","0,975,10,25,3,12,22,30,25,","0,976,10,22,3,12,22,29,24,","0,977,16,22,3,12,18,25,21,","0,978,16,22,3,12,19,25,21,","0,976,10,22,3,12,21,29,24,","0,968,16,22,3,12,20,27,23,","0,979,16,22,3,12,20,25,22,","0,963,16,22,3,12,20,26,22,","0,964,16,25,3,12,20,26,22,","0,965,16,25,3,12,20,26,22,","0,977,16,22,3,12,19,25,21,","0,973,50,22,3,12,16,22,18,","0,974,50,22,3,12,15,22,18,","0,975,10,25,3,12,21,30,25,","0,980,16,22,3,12,20,28,23,","0,981,16,25,3,12,20,27,23,","0,982,16,25,3,12,20,28,23,","0,983,16,22,3,12,19,26,22,","0,984,16,22,3,12,19,26,22,","0,985,16,22,3,12,19,26,22,","0,973,50,22,3,12,16,23,19,","0,974,50,22,3,12,15,23,18,","0,962,10,25,3,12,23,32,26,","0,961,10,22,3,12,22,30,25,","0,986,50,22,3,12,16,23,19,","0,987,50,22,3,12,15,23,18,","0,962,10,25,3,12,22,31,25,","0,988,50,22,3,12,16,23,18,","0,987,50,22,3,12,16,23,18,","0,962,10,25,3,12,23,31,26,","0,961,10,5,3,12,21,29,24,","0,961,10,5,3,12,21,30,24,","0,988,50,5,3,12,16,24,19,","0,987,50,5,3,12,16,24,19,","17,989,18,22,3,12,21,28,24,","17,990,18,22,3,12,20,26,23,","17,991,18,22,3,12,21,28,23,","17,980,16,22,3,12,23,30,26,","17,982,16,25,3,12,23,31,26,","17,989,18,22,3,12,22,29,25,","17,984,16,22,3,12,23,29,25,","17,985,16,22,3,12,23,30,25,","17,981,16,25,3,12,23,30,25,","17,991,18,22,3,12,21,28,24,","17,992,16,22,3,12,22,28,24,","17,990,18,22,3,12,21,27,23,","17,980,16,22,3,12,23,30,25,","17,981,16,25,3,12,22,29,25,","17,982,16,25,3,12,22,29,25,","17,989,18,22,3,12,21,29,24,","17,992,16,22,3,12,21,28,24,","17,984,16,22,3,12,22,29,24,","17,985,16,22,3,12,21,30,24,","17,991,18,22,3,12,20,28,23,","17,990,18,22,3,12,20,27,22,","17,980,16,5,3,12,23,31,26,","17,982,16,25,3,12,23,30,25,","17,989,18,5,3,12,21,29,24,","17,992,16,5,3,12,21,28,24,","17,984,16,5,3,12,22,29,24,","17,985,16,5,3,12,21,30,24,","17,990,18,5,3,12,20,27,23,","17,991,18,5,3,12,20,28,23,","17,961,10,5,3,12,24,33,27,","17,992,660,5,3,12,22,31,25,","17,980,660,5,3,12,22,31,25,","17,962,10,25,3,12,25,33,28,","47,989,16,5,3,12,21,26,23,","47,989,16,5,3,12,22,27,24,","47,993,16,5,3,12,21,25,22,","24,994,0,5,0,26,104,98,101,.3332","24,995,0,5,0,26,98,93,96,.35","24,996,0,2,0,26,114,100,107,.3147","24,994,0,5,0,26,89,85,87,.3868","24,995,0,5,0,26,89,85,87,.3878","24,997,0,25,0,26,98,94,96,.3465","24,998,0,5,0,26,98,94,96,.3465","24,999,0,25,0,26,99,88,94,.3572","24,995,0,5,0,26,86,96,90,.37","24,1000,0,5,0,26,88,83,86,.3857","24,1001,0,5,0,26,88,82,85,.4","24,1002,0,5,0,26,77,71,74,.46","24,1003,0,5,0,26,73,74,73,.46","24,997,0,25,0,26,94,94,94,.36","24,999,0,25,0,26,98,87,93,.3608","24,995,0,5,0,26,87,85,86,.39","24,998,0,5,0,26,85,84,85,.4","24,1001,0,5,0,26,84,78,81,.42","24,1000,0,5,0,26,83,78,81,.42","24,1002,0,5,0,26,76,72,74,.4553","24,1003,0,5,0,26,69,71,70,.48","24,1004,0,25,0,26,94,94,94,.3563","24,1005,0,25,0,26,98,87,93,.3608","24,1006,0,5,0,26,87,85,86,.39","24,1007,0,5,0,26,84,78,81,.42","24,1008,0,25,0,26,97,97,97,.35","24,1009,0,5,0,26,92,99,95,.3552","24,1010,0,5,0,26,76,78,77,.4398","24,1011,0,5,0,26,101,105,103,.3103","24,1012,0,25,0,26,87,83,85,.3912","24,1013,0,5,0,26,79,77,78,.4261","24,1014,0,5,0,26,79,74,77,.4206","24,1008,0,25,0,26,95,98,96,.35","24,1009,0,5,0,26,95,98,96,.349","24,1011,0,5,0,26,93,98,95,.3513","24,1012,0,25,0,26,88,83,86,.3856","24,1013,0,5,0,26,84,82,83,.41","24,1014,0,5,0,26,85,81,83,.41","24,1010,0,5,0,26,79,85,82,.41","24,1015,0,5,0,26,81,81,81,.42","24,1015,0,5,0,26,75,77,76,.44","24,1008,0,25,0,26,98,98,98,.34","24,1009,0,5,0,26,93,93,93,.36","24,1011,0,5,0,26,91,93,92,.37","24,1012,0,25,0,26,84,79,82,.41","24,1014,0,5,0,26,82,78,80,.42","24,1013,0,5,0,26,80,78,79,.43","24,1010,0,5,0,26,76,81,78,.4285","24,1015,0,5,0,26,76,76,76,.4356","24,1008,0,25,0,26,98,98,98,.3401","24,1009,0,5,0,26,93,93,93,.3562","24,1015,0,5,0,26,84,84,84,.3982","24,1016,0,5,0,26,82,78,80,.42","24,1017,0,5,0,26,80,78,79,.43","0,1018,383,22,3,19,12,14,13,","0,1019,50,22,3,19,13,14,13,","0,1020,1021,22,3,19,11,13,12,","0,1022,50,22,3,19,11,11,11,","0,1018,383,22,3,19,12,15,13,","0,1023,50,22,3,19,11,11,11,","0,1018,50,22,3,12,13,15,14,","0,1019,50,22,3,12,13,17,14,","0,1019,50,22,3,12,17,19,18,","0,1018,50,22,3,12,13,16,14,","0,1019,50,22,3,12,14,17,16,","0,1019,50,22,3,12,13,16,14,","0,1024,50,22,3,12,10,12,11,","0,1025,50,22,3,12,10,12,11,","24,1026,0,22,0,73,68,56,62,.54","17,1019,660,22,3,12,17,19,18,","17,1018,50,22,3,12,14,16,15,","0,1027,16,22,3,19,17,21,19,","0,1028,955,22,3,19,13,18,15,","0,1029,383,22,3,19,13,17,14,","0,1030,10,2,3,19,25,34,28,","0,1031,10,22,3,19,24,31,27,","0,1031,10,22,33,19,24,31,27,","0,1032,10,22,3,19,22,28,25,","0,1030,10,2,3,19,24,33,27,","0,1031,10,22,3,19,23,31,26,","0,1031,10,22,33,19,23,31,26,","0,1030,10,2,3,19,24,34,28,","0,1031,10,22,3,19,22,30,25,","0,1030,10,2,3,7,25,34,28,","0,1031,10,22,3,7,24,33,27,","0,1033,10,22,3,7,23,29,25,","0,1032,10,22,3,7,20,27,23,","0,1030,10,2,3,7,24,34,28,","0,1031,10,5,3,7,23,32,26,","0,1033,10,5,3,7,22,30,25,","0,1032,10,5,3,7,19,25,22,","0,1033,10,5,3,7,22,29,25,","0,1032,10,5,3,7,20,25,22,","17,1030,10,2,3,7,25,34,28,","17,1031,10,5,3,7,24,32,27,","17,1033,10,5,3,7,22,28,24,","17,1030,10,2,3,7,26,34,29,","17,1031,10,5,3,7,25,33,28,","17,1033,10,5,3,7,22,30,25,","0,1034,10,22,3,7,23,31,26,","0,1035,10,2,3,7,23,30,26,","0,1034,10,22,3,7,23,30,26,","0,1035,10,2,3,7,23,31,26,","0,1036,10,22,3,7,21,26,23,","0,1035,10,2,3,7,24,32,27,","0,1034,10,5,3,7,22,30,25,","0,1036,10,5,3,7,20,27,22,","0,1036,10,5,3,7,21,27,23,","17,1035,10,2,3,7,25,33,28,","17,1034,10,5,3,7,24,32,27,","17,1036,10,5,3,7,21,26,23,","17,1034,10,5,3,7,24,33,27,","17,1036,10,5,3,7,21,27,23,","0,1037,10,22,3,12,21,28,24,","0,1038,10,2,3,12,22,28,24,","0,1039,10,22,3,12,22,27,24,","0,1038,10,25,3,12,22,28,24,","0,1040,16,22,3,12,18,24,20,","0,1041,16,22,3,12,18,24,20,","0,1042,50,22,3,12,15,22,18,","0,1043,50,22,3,12,16,22,18,","0,1044,50,22,3,12,15,22,18,","0,1037,10,22,3,12,22,27,24,","0,1038,10,25,3,12,22,27,24,","0,1039,10,22,3,12,21,27,23,","0,1040,16,22,3,12,19,24,21,","0,1041,16,22,3,12,19,25,21,","0,1042,50,22,3,12,16,22,18,","0,1044,50,22,3,12,16,22,18,","0,1039,10,22,3,12,21,28,24,","0,1038,10,25,3,12,22,29,24,","0,1040,16,22,3,12,18,24,21,","0,1041,16,22,3,12,18,24,21,","0,1045,50,22,3,12,16,22,18,","0,1046,50,22,3,12,16,22,18,","0,1047,50,22,3,12,16,22,18,","0,1038,10,25,3,12,22,29,25,","0,1039,10,22,3,12,22,28,24,","0,1037,10,22,3,12,21,28,23,","0,1040,16,22,3,12,17,24,20,","0,1045,50,22,3,12,15,22,17,","0,1046,50,22,3,12,15,22,17,","0,1047,50,22,3,12,15,22,17,","0,1037,10,5,3,12,21,28,24,","0,1039,10,5,3,12,21,27,23,","0,1041,16,5,3,12,18,25,21,","0,1040,16,5,3,12,16,24,19,","0,1039,10,5,3,12,20,26,22,","0,1040,16,5,3,12,17,24,20,","17,1038,10,25,3,12,25,32,28,","17,1037,10,5,3,12,23,31,26,","17,1038,10,25,3,12,26,33,29,","17,1037,10,5,3,12,24,32,27,","17,1039,10,5,3,12,24,30,26,","17,1040,10,5,3,12,18,24,21,","17,1041,10,5,3,12,19,25,21,","17,1038,10,25,3,12,24,32,27,","17,1039,10,5,3,12,23,31,26,","47,1048,10,5,3,12,23,28,25,","47,1049,10,5,3,12,19,21,20,","47,1050,10,5,3,12,19,21,20,","17,1051,10,5,3,12,23,31,26,","17,1040,10,5,3,12,19,25,22,","17,1041,10,5,3,12,19,26,22,","42,1052,16,22,0,12,23,29,25,","42,1053,1054,22,0,19,22,29,24,","0,1055,11,25,3,19,18,23,20,","0,1056,16,22,3,19,18,22,20,","0,1057,16,22,3,12,17,23,20,","0,1058,11,22,3,19,18,22,19,","0,1058,11,22,33,19,18,22,19,","0,1059,383,22,3,19,14,18,15,","0,1060,383,22,3,19,13,17,15,","0,1061,383,22,3,19,13,17,15,","0,1062,16,22,3,12,17,23,20,","0,1063,16,22,3,12,17,23,20,","0,1056,16,22,3,12,18,23,20,","0,1062,16,22,3,12,17,22,19,","0,1063,16,22,3,12,17,23,19,","0,1060,383,22,3,19,14,18,15,","0,1061,383,22,3,19,14,18,15,","0,1056,16,22,3,12,17,23,20,","0,1063,16,22,3,12,17,22,19,","0,1061,383,22,3,19,12,18,14,","0,1058,10,22,3,12,19,26,22,","0,1055,10,25,3,12,20,27,22,","0,1055,10,25,3,12,19,26,22,","0,1055,10,25,3,12,19,27,22,","0,1055,10,25,3,12,20,25,22,","0,1058,10,5,3,12,20,24,21,","17,1064,16,22,3,12,19,24,21,","17,1065,50,22,3,12,17,21,19,","17,1064,16,22,3,12,21,26,23,","17,1066,18,22,3,12,18,23,20,","17,1067,18,22,3,12,18,22,19,","17,1065,50,22,3,12,17,22,19,","17,1068,50,22,3,12,15,19,17,","17,1069,50,22,3,12,15,19,16,","17,1064,16,5,3,12,20,25,22,","17,1066,18,22,3,12,17,21,19,","17,1065,50,5,3,12,16,21,18,","17,1068,50,5,3,12,15,19,16,","17,1069,50,5,3,12,15,19,16,","17,1066,18,5,3,12,17,21,19,","17,1067,18,5,3,12,18,22,19,","17,1068,50,5,3,12,15,19,17,","17,1069,50,5,3,12,15,20,17,","17,1055,10,25,3,12,21,28,24,","17,1058,10,5,3,12,20,27,23,","17,1064,16,5,3,12,19,26,22,","17,1066,660,5,3,12,18,22,20,","17,1067,660,5,3,12,18,23,20,","17,1065,50,5,3,12,15,20,17,","17,1055,10,25,3,12,21,28,23,","47,1070,10,5,3,12,21,26,23,","17,1058,10,5,3,12,19,26,22,","17,1071,660,5,3,12,19,25,21,","17,1064,660,5,3,12,19,25,21,","17,1068,50,5,3,12,14,19,16,","17,1069,50,5,3,12,14,19,16,","17,1065,50,5,3,12,15,21,18,","17,1068,50,5,3,12,15,21,17,","0,1072,16,22,3,12,17,22,19,","0,1073,955,22,3,12,14,18,16,","0,1074,383,22,3,19,13,17,14,","0,1073,955,22,3,12,14,19,16,","0,1074,383,22,3,19,13,18,15,","0,1072,16,22,3,12,16,22,18,","17,1072,16,22,3,12,19,23,21,","17,1075,50,22,3,12,16,21,18,","17,1072,16,22,3,12,20,24,21,","17,1076,50,22,3,12,14,18,16,","17,1077,50,22,3,12,15,19,16,","17,1072,16,22,3,12,18,24,20,","17,1075,50,5,3,12,16,21,18,","17,1077,50,5,3,12,14,20,17,","17,1076,50,5,3,12,14,18,15,","17,1072,16,5,3,12,18,23,20,","17,1077,50,5,3,12,15,20,17,","17,1076,50,5,3,12,14,19,16,","17,1072,16,5,3,12,19,24,21,","17,1076,50,5,3,12,14,18,16,","17,1075,50,5,3,12,14,20,16,","17,1077,50,5,3,12,14,19,16,","17,1072,660,5,3,12,19,24,21,","17,1075,50,5,3,12,14,19,16,","17,1077,50,5,3,12,13,18,15,","17,1076,50,5,3,12,15,20,17,","0,1078,1021,25,3,19,13,20,15,","0,1079,955,22,3,12,16,24,19,","0,1080,1021,25,3,19,13,21,16,","0,1081,1021,25,3,19,13,21,16,","0,1082,10,25,3,19,21,24,22,","0,1083,10,25,3,19,21,24,22,","0,1084,10,25,3,19,20,24,21,","0,1082,10,25,3,12,19,23,21,","0,1083,10,25,3,12,19,23,21,","0,1085,10,25,3,12,20,25,22,","0,1086,10,25,3,12,20,25,22,","0,1085,10,25,3,12,19,25,21,","0,1086,10,25,3,12,19,25,21,","0,1082,10,25,3,12,19,23,20,","0,1083,10,25,3,12,19,23,20,","0,1084,10,25,3,19,20,23,22,","0,1084,10,25,3,19,19,23,21,","0,1084,10,25,3,12,18,22,19,","0,1087,955,25,3,19,17,26,20,","0,1088,955,22,3,19,16,24,19,","0,1079,955,22,3,19,16,26,19,","0,1089,383,22,3,19,15,23,18,","0,1090,383,22,3,19,15,23,18,","0,1080,1021,25,3,19,14,21,16,","0,1091,1021,25,3,19,13,20,15,","0,1092,1021,25,3,19,13,20,15,","0,1087,955,25,3,12,18,26,21,","0,1088,955,22,3,12,17,25,20,","0,1079,955,22,3,12,16,25,20,","0,1093,955,25,3,12,17,25,20,","0,1094,383,22,3,19,14,22,17,","0,1092,1021,25,3,19,13,22,16,","0,1080,1021,25,3,19,13,22,16,","0,1095,1021,25,3,19,14,21,16,","0,1096,1021,25,3,19,13,21,16,","0,1097,16,22,3,12,18,28,22,","0,1098,16,25,3,12,19,28,22,","0,1099,50,22,3,12,17,27,21,","0,1100,50,22,3,12,17,27,21,","0,1101,50,2,3,12,17,27,21,","0,1089,50,22,3,12,17,27,20,","0,1090,50,22,3,12,17,26,20,","0,1102,50,2,3,12,17,26,20,","0,1103,50,22,3,12,16,25,19,","0,1094,50,22,3,12,15,24,18,","0,1104,1021,25,3,19,14,21,16,","0,1091,1021,25,3,19,13,21,16,","0,1105,1021,25,3,19,13,21,16,","0,1099,50,22,3,12,17,26,20,","0,1101,50,25,3,12,17,27,21,","0,1106,50,22,3,12,17,27,20,","0,1107,50,22,3,12,17,26,20,","0,1102,50,25,3,12,17,26,20,","0,1108,50,22,3,12,16,25,19,","0,1109,50,22,3,12,15,24,18,","0,1099,50,22,3,12,16,26,20,","0,1102,50,25,3,12,16,26,20,","0,1106,50,22,3,12,16,26,19,","0,1109,50,22,3,12,14,24,17,","0,1110,1021,5,3,12,12,21,15,","0,1110,1021,5,3,12,12,20,14,","0,1110,1021,5,3,12,12,20,15,","17,1111,18,22,3,12,20,29,24,","17,1112,50,22,3,12,17,25,20,","17,1113,50,22,3,12,16,24,19,","17,1111,18,5,3,12,21,30,24,","17,1112,50,5,3,12,16,25,19,","17,1113,50,5,3,12,15,24,18,","17,1111,18,5,3,12,20,28,23,","47,1114,16,5,3,12,20,29,23,","17,1113,50,5,3,12,15,25,18,","17,1111,660,5,3,12,21,31,24,","17,1113,50,5,3,12,18,26,21,","17,1112,50,5,3,12,18,27,21,","17,1113,50,5,3,12,16,27,20,","17,1112,50,5,3,12,17,25,20,","47,1115,50,5,3,12,15,23,18,","17,1111,660,5,3,12,20,29,23,","17,1112,50,5,3,12,17,27,20,","0,1116,16,25,3,19,20,27,23,","0,1117,383,25,3,19,16,25,19,","0,1118,955,25,3,19,16,24,19,","0,1119,1021,25,3,19,14,21,17,","0,1120,16,25,3,12,20,28,23,","0,1118,955,25,3,12,17,25,20,","0,1119,1021,25,3,19,13,22,16,","0,1117,383,25,3,19,15,23,18,","0,1120,16,25,3,12,20,28,22,","0,1121,50,5,3,12,14,21,16,","0,1122,50,5,3,12,14,21,16,","0,1121,50,5,3,12,13,21,16,","0,1122,50,5,3,12,14,22,16,","0,1122,50,5,3,12,13,21,16,","0,1123,50,5,3,12,13,20,16,","17,1124,10,25,3,12,21,27,23,","17,1124,10,25,3,12,20,27,22,","17,1124,10,25,3,12,19,27,22,","47,1125,50,5,3,12,16,22,18,","0,1126,10,25,3,12,25,32,27,","0,1127,16,25,3,12,20,29,23,","0,1126,10,25,3,12,23,32,27,","0,1128,10,25,3,12,24,32,27,","0,1129,11,25,3,19,21,29,24,","0,1130,381,25,3,19,19,28,22,","0,1131,1,2,0,4,26,29,27,","0,0,1,2,0,4,25,28,26,","0,1131,1,22,0,4,25,28,26,","0,0,1,22,0,4,25,26,25,","0,0,372,2,0,4,27,34,30,","0,0,372,2,0,434,24,33,28,","0,0,6,5,0,4,23,30,26,","0,0,6,2,0,4,24,31,26,","0,0,6,2,0,434,22,30,25,","0,0,1132,2,0,346,37,43,39,","0,1133,1132,2,0,346,35,42,37,","0,0,1132,2,0,434,33,41,36,","0,1133,1132,2,0,434,33,40,35,","0,1133,1132,2,0,346,35,41,37,","0,0,1132,2,0,346,36,43,39,","0,0,6,2,0,4,25,30,27,","0,640,372,2,0,4,24,30,27,","0,0,6,22,0,4,24,29,26,","0,640,372,22,0,4,23,29,26,","0,640,6,2,0,4,23,28,25,","0,640,372,2,0,434,23,29,25,","0,640,6,22,0,4,22,27,24,","0,0,18,22,3,21,20,27,22,","0,0,18,22,3,21,20,27,23,","0,640,6,22,0,4,23,28,25,","0,640,6,2,0,4,23,29,25,","0,0,350,2,0,4,24,31,27,","0,0,350,22,0,4,24,30,26,","17,0,1,2,0,4,26,31,28,","17,0,1,22,0,4,26,30,27,","47,0,6,5,0,26,27,27,27,","24,0,0,25,0,26,126,99,112,.3","24,0,0,25,0,26,121,102,112,.3","0,0,526,25,3,19,19,26,21,","0,102,526,25,3,19,18,25,21,","0,102,526,25,3,9,17,24,20,","0,0,526,25,3,19,19,26,22,","0,0,526,25,3,9,18,26,21,","0,0,526,25,3,9,17,26,20,","24,1134,0,2,0,26,111,95,103,.3271","24,1135,0,2,0,26,109,94,101,.3326","24,1136,0,2,0,26,105,91,98,.3437","24,1137,0,5,0,26,101,89,95,.3529","24,1138,0,5,0,26,97,86,92,.3664","24,1139,0,5,0,26,93,87,90,.374","24,1140,0,5,0,26,89,84,87,.3884","24,1141,0,2,0,26,105,91,98,.3437","24,1142,0,5,0,26,97,86,92,.3664","24,1143,0,5,0,26,93,87,90,.374","24,1144,0,5,0,26,89,84,87,.3884","24,1145,0,2,0,26,109,94,101,.3326","24,1146,0,2,0,26,105,91,98,.3437","24,1147,0,5,0,26,101,89,95,.3529","24,1148,0,2,0,26,105,91,98,.3437","24,1149,0,5,0,26,97,86,92,.3664","0,0,350,2,0,346,27,39,31,","0,516,350,2,0,4,26,37,30,","0,0,11,2,0,4,22,31,26,","0,0,11,2,0,4,22,32,26,","0,0,350,2,0,346,27,38,31,","0,0,350,2,0,346,28,39,32,","0,1150,350,2,0,346,27,37,31,","0,0,350,5,0,346,26,35,30,","0,1150,350,5,0,346,26,34,29,","0,1150,10,2,0,346,25,34,29,","0,516,350,2,0,346,27,37,31,","0,1151,350,2,0,346,27,37,31,","0,0,350,5,0,346,26,35,29,","0,1150,350,5,0,346,25,34,29,","0,516,10,2,0,4,25,34,29,","0,1152,350,2,0,346,27,36,30,","0,0,350,5,0,346,26,34,29,","0,0,350,5,0,346,25,34,28,","0,0,350,2,0,346,26,36,30,","0,0,350,5,0,346,25,33,28,","0,0,650,25,0,19,14,19,16,","0,0,650,22,0,19,13,18,15,","0,0,650,25,3,19,14,19,16,","0,0,650,22,3,19,13,18,15,","0,1153,20,22,3,12,15,18,16,","0,0,350,25,0,434,19,23,21,","0,0,350,25,0,691,17,22,19,","0,0,1154,25,0,9,17,22,19,","0,0,1154,22,0,9,16,21,18,","0,0,1154,25,0,691,16,22,18,","0,0,1154,22,0,691,15,21,17,","0,0,1154,25,0,691,16,23,19,","0,351,1154,25,348,691,16,22,18,","0,351,1154,22,348,691,15,21,17,","0,0,584,25,0,12,18,24,20,","0,0,584,22,0,12,17,23,19,","0,0,584,22,0,12,17,21,19,","0,0,584,25,0,12,18,24,21,","0,0,584,22,0,12,18,22,20,","0,1155,584,22,0,12,17,21,19,","0,1155,584,22,0,12,16,21,18,","0,1155,584,22,0,12,18,21,19,","0,0,584,25,0,12,19,24,21,","0,1155,584,22,0,12,16,20,18,","0,0,1156,5,3,21,16,22,19,","0,0,1156,5,3,21,16,22,18,","0,0,340,2,3,9,27,33,30,","0,0,340,2,3,4,28,32,29,","0,0,340,5,3,4,26,31,28,","0,1157,340,2,3,9,25,31,27,","0,1157,340,5,3,4,25,29,26,","0,0,340,5,3,4,26,30,28,","0,1157,340,2,3,9,26,31,28,","0,0,518,2,0,346,31,36,33,","0,1158,518,2,0,346,31,36,33,","0,0,372,2,0,346,28,35,31,","0,0,372,5,0,346,27,34,30,","24,1159,0,2,0,26,126,101,114,.2965","24,1160,0,2,0,26,124,101,112,.2998","24,0,0,2,0,26,124,101,112,.2999","24,0,0,2,0,26,125,100,112,.3","24,1161,0,2,0,26,124,99,112,.3018","24,1162,0,2,0,26,118,97,108,.31","24,1163,0,2,0,26,114,94,104,.3228","24,1161,0,2,0,26,123,99,111,.3043","24,1162,0,2,0,26,118,97,108,.313","24,0,0,2,0,26,123,99,111,.3043","24,1164,0,2,0,26,121,98,109,.3078","24,1165,0,2,0,26,131,111,121,.2782","24,1166,0,2,0,26,122,105,114,.3","24,1167,0,2,0,26,110,96,103,.3273","0,0,11,2,3,4,22,30,25,","0,0,11,2,3,4,21,30,25,","0,0,11,2,3,4,20,30,24,","0,0,11,5,0,4,21,28,24,","0,0,11,2,0,4,21,28,24,","0,0,11,5,0,4,20,28,23,","0,0,11,2,0,4,20,28,23,","0,0,11,5,0,4,20,27,22,","0,0,11,5,0,4,19,27,22,","0,0,10,2,0,12,21,27,23,","17,0,651,2,0,4,27,30,29,","17,0,651,5,0,4,26,29,27,","0,0,372,2,0,346,23,26,24,","0,0,11,2,0,346,20,27,23,","0,0,11,22,0,346,19,26,22,","0,487,11,22,0,346,19,26,21,","0,0,11,22,0,346,20,27,22,","0,0,11,22,0,12,21,27,23,","0,0,11,2,0,12,21,26,23,","0,487,11,22,0,12,20,25,22,","0,1168,11,22,0,12,20,25,22,","0,1169,11,22,3,12,20,23,21,","0,0,11,22,0,12,21,26,23,","0,0,11,2,0,12,21,27,23,","0,0,11,2,0,346,20,27,22,","0,0,350,2,0,346,26,32,28,","0,0,350,5,0,346,25,31,27,","0,0,350,2,0,346,26,33,29,","0,640,372,2,0,4,26,31,28,","0,0,350,5,0,346,25,32,27,","0,640,372,5,0,4,26,30,27,","0,0,479,5,0,4,30,36,33,","0,0,479,2,0,4,30,37,33,","0,1168,479,5,0,4,29,35,32,","0,1168,479,2,0,4,30,36,32,","0,0,350,2,0,4,27,34,30,","0,0,350,5,0,4,26,33,29,","0,1170,350,2,0,4,26,33,29,","0,1170,350,5,0,4,25,32,28,","0,1168,479,2,0,4,29,36,32,","0,0,479,5,0,4,28,35,31,","0,1168,479,5,0,4,28,34,31,","0,1169,479,5,0,4,27,32,29,","0,0,479,2,0,4,29,36,32,","17,0,372,2,0,4,33,35,34,","17,0,372,5,0,4,31,34,33,","0,0,372,2,0,4,27,31,28,","0,0,372,5,0,4,25,30,27,","0,0,372,2,0,4,26,30,28,","0,0,372,5,0,4,26,30,27,","0,0,372,2,0,4,26,31,28,","0,708,390,2,0,346,30,38,33,","0,0,390,2,0,346,29,37,32,","0,0,390,2,0,9,27,35,30,","0,0,340,2,3,4,27,33,29,","0,0,340,2,3,9,26,32,28,","0,1171,340,2,3,9,25,31,27,","0,516,372,2,0,346,28,37,32,","0,516,372,2,0,346,30,38,33,","0,1172,372,2,0,346,30,38,33,","0,1173,372,2,0,346,30,38,33,","0,1152,372,2,0,346,29,36,32,","0,0,650,22,0,19,15,21,18,","0,0,650,25,0,19,15,21,18,","0,1155,650,22,0,19,15,20,17,","0,0,650,22,3,12,15,21,18,","0,0,650,25,3,12,16,22,18,","0,1155,650,22,3,12,15,21,17,","0,0,650,25,3,12,16,21,18,","0,1153,650,22,3,12,15,20,17,","0,1155,650,22,3,12,15,20,17,","0,0,650,22,3,12,15,21,17,","0,0,650,25,3,12,15,21,17,","0,1155,650,22,3,12,14,20,16,","0,0,518,2,0,346,31,39,34,","0,0,518,2,0,434,27,36,30,","0,0,518,2,0,464,26,35,29,","0,0,518,2,0,346,32,40,35,","0,0,16,25,3,12,19,28,22,","0,0,16,25,3,9,18,24,20,","0,1174,16,25,3,12,17,24,19,","24,0,0,5,0,26,96,88,92,.3667","24,1175,0,2,0,26,113,100,107,.315","24,1176,0,5,0,26,94,84,89,.3781","24,1177,0,5,0,26,105,96,100,.336","24,1176,0,5,0,26,105,96,100,.336","24,1178,0,5,0,26,98,91,95,.3558","24,1179,0,25,0,26,124,106,115,.2922","24,1180,0,25,0,26,119,102,111,.3","24,1181,0,5,0,26,112,100,106,.3172","24,1182,0,5,0,26,108,96,102,.33","24,1183,0,5,0,26,100,90,95,.35","24,1179,0,25,0,26,123,104,114,.2964","24,1180,0,25,0,26,117,101,109,.3083","24,1181,0,5,0,26,105,95,101,.3352","24,1182,0,5,0,26,101,92,97,.35","24,1183,0,5,0,26,95,87,91,.3688","24,1184,0,25,0,26,105,86,95,.353","24,1185,0,25,0,26,103,84,94,.3601","24,1186,0,25,0,26,100,82,91,.3695","24,1187,0,5,0,26,92,84,88,.3836","24,1188,0,5,0,26,91,82,87,.39","24,1189,0,5,0,26,84,76,80,.42","24,1190,0,5,0,26,81,73,77,.4374","24,1184,0,25,0,26,105,89,97,.3473","24,1185,0,25,0,26,102,88,95,.355","24,1187,0,5,0,26,95,84,90,.3753","24,1189,0,5,0,26,85,76,81,.4155","24,1190,0,5,0,26,85,76,81,.4155","24,1191,0,25,0,26,93,87,90,.37","24,1192,0,5,0,26,86,80,83,.41","24,1191,0,25,0,26,100,90,95,.35","24,1192,0,5,0,26,90,80,85,.4","24,1193,0,5,0,26,80,74,77,.44","0,1194,1154,25,3,9,16,23,19,","0,79,1154,25,3,9,16,23,19,","0,1195,10,25,3,19,21,27,24,","0,1196,10,25,3,19,21,27,24,","0,1197,10,25,3,19,21,27,23,","0,1198,10,25,3,19,21,27,23,","0,1199,342,25,3,19,19,25,22,","0,1197,10,25,3,9,20,26,22,","0,1195,10,25,3,9,20,26,22,","0,1200,342,25,3,19,19,25,22,","0,1198,10,25,3,9,20,26,22,","0,1196,10,25,3,9,20,26,22,","0,1201,1154,25,3,19,19,24,21,","0,1199,342,25,3,9,19,24,21,","0,1202,1154,25,3,19,19,24,21,","0,1200,342,25,3,9,19,24,21,","0,1194,1154,25,3,19,18,24,20,","0,79,1154,25,3,19,18,24,20,","0,1201,1154,25,3,9,17,24,19,","0,1194,1154,25,3,9,17,23,19,","0,1202,1154,25,3,9,17,24,19,","0,79,1154,25,3,9,17,23,19,","0,1195,10,25,3,9,20,25,22,","0,1196,10,25,3,9,20,25,22,","0,1201,1203,25,3,19,19,24,21,","0,1202,1203,25,3,19,19,24,21,","0,1194,1203,25,3,19,18,24,20,","0,79,1203,25,3,19,18,24,20,","0,1201,1203,25,3,9,17,24,19,","0,1194,1203,25,3,9,17,23,19,","0,1202,1203,25,3,9,17,24,19,","0,79,1203,25,3,9,17,23,19,","0,1204,1154,25,3,19,15,19,16,","0,1205,1154,25,3,19,14,19,16,","0,1206,1207,22,3,19,20,27,23,","0,1208,1207,25,3,19,21,28,23,","0,1209,1207,25,3,19,20,28,23,","0,1210,1207,22,3,19,20,27,22,","0,1206,1207,22,3,378,19,27,22,","0,1211,584,22,3,19,19,26,22,","0,1208,1207,25,3,378,19,27,22,","0,1212,584,25,3,378,19,26,22,","0,1213,584,25,3,378,19,27,22,","0,1209,1207,25,3,378,19,27,22,","0,1214,1207,22,3,19,19,26,22,","0,1210,1207,22,3,378,19,26,21,","0,1215,584,22,3,19,18,25,21,","0,1216,584,22,3,378,18,25,21,","0,1217,584,22,3,378,18,25,21,","0,1211,584,22,3,378,19,26,21,","0,1218,584,25,3,19,19,25,21,","0,1219,584,25,3,378,18,26,21,","0,1220,584,22,3,378,18,25,21,","0,1214,1207,22,3,378,18,26,21,","0,1221,584,22,3,378,18,25,21,","0,1215,584,22,3,378,18,25,20,","0,1218,584,25,3,378,18,25,20,","0,1222,1156,22,3,19,17,24,20,","0,1223,1156,22,3,19,17,24,20,","0,1224,1156,22,3,19,17,24,20,","0,1225,1156,22,3,19,17,24,20,","0,1226,1154,25,3,19,15,20,17,","0,1227,584,25,3,19,15,20,17,","0,1228,1154,25,3,9,14,20,16,","0,1209,16,25,3,19,22,30,25,","0,1210,16,22,3,19,21,28,24,","0,1206,16,22,3,19,22,28,24,","0,1217,16,22,3,19,21,28,24,","0,1211,16,22,3,19,21,28,24,","0,1208,16,25,3,19,22,28,24,","0,1212,16,25,3,19,22,28,24,","0,1213,16,25,3,19,22,28,24,","0,1214,16,22,3,19,22,28,24,","0,1221,16,22,3,19,21,27,24,","0,1206,16,22,3,378,20,28,23,","0,1211,16,22,3,378,20,28,23,","0,1208,16,25,3,378,20,29,23,","0,1219,16,25,3,19,20,26,23,","0,1212,16,25,3,378,20,28,23,","0,1213,16,25,3,378,20,29,23,","0,1209,16,25,3,378,20,29,23,","0,1210,16,22,3,378,19,28,22,","0,1215,16,22,3,19,20,25,22,","0,1216,16,22,3,19,20,26,22,","0,1217,16,22,3,378,19,28,22,","0,1218,16,25,3,19,20,26,22,","0,1220,16,22,3,19,20,26,22,","0,1214,16,22,3,378,19,28,22,","0,1221,16,22,3,378,19,28,22,","0,1215,16,22,3,378,18,26,21,","0,1216,16,22,3,378,18,26,21,","0,1218,16,25,3,378,18,26,21,","0,1219,16,25,3,378,18,26,21,","0,1220,16,22,3,378,18,26,21,","0,1222,1156,5,3,19,19,24,21,","0,1223,1156,5,3,19,19,24,21,","0,1224,1156,5,3,19,19,24,21,","0,1225,1156,5,3,19,19,24,21,","0,1229,16,25,3,19,20,26,22,","0,1229,16,25,3,378,16,25,19,","0,1230,1156,5,3,19,17,23,19,","0,1231,1156,25,3,19,15,21,17,","0,1232,1154,25,3,9,14,21,17,","0,1227,1154,25,3,19,15,20,17,","0,1227,1154,25,3,9,13,21,16,","0,1233,1156,5,3,19,16,22,18,","0,1226,1154,25,3,19,15,19,16,","0,1234,1154,25,3,9,14,19,16,","0,1210,16,5,3,7,18,24,20,","0,1206,16,5,3,7,18,24,20,","0,1217,16,5,3,7,18,23,20,","0,1211,16,5,3,7,18,23,20,","0,1208,16,25,3,7,17,24,20,","0,1212,16,25,3,7,18,23,20,","0,1213,16,25,3,7,18,24,20,","0,1209,16,25,3,7,18,24,20,","0,1213,16,25,3,378,18,25,21,","0,1217,16,5,3,378,17,24,20,","0,1211,16,5,3,378,17,25,20,","0,1208,16,25,3,7,18,24,20,","0,1212,16,25,3,378,17,25,20,","0,1213,16,25,3,7,18,23,20,","0,1214,16,5,3,7,18,24,20,","0,1221,16,5,3,378,17,24,20,","0,1222,1235,5,3,7,15,20,17,","0,1223,1235,5,3,7,15,20,17,","0,1224,1235,5,3,7,15,20,17,","0,1225,1235,5,3,7,15,20,17,","0,1218,16,25,3,378,17,24,20,","0,1219,16,25,3,378,17,24,20,","0,1221,16,5,3,7,18,23,20,","0,1215,16,5,3,7,17,22,19,","0,1216,16,5,3,7,17,23,19,","0,1218,16,25,3,7,17,23,19,","0,1219,16,25,3,7,17,23,19,","0,1220,16,5,3,7,17,22,19,","0,1232,1154,25,3,19,15,18,16,","0,1227,1154,25,3,19,15,18,16,","0,1229,16,25,3,378,17,25,20,","0,1236,16,5,3,7,16,24,19,","0,1237,1235,25,3,378,15,21,17,","0,1226,1154,25,3,19,14,18,16,","0,1225,1235,5,3,7,14,21,17,","0,1232,1154,25,3,19,14,18,16,","0,1227,1154,25,3,19,14,18,16,","0,1222,1235,5,3,7,14,20,16,","0,1223,1235,5,3,7,14,20,16,","0,1224,1235,5,3,7,14,20,16,","0,1232,1154,25,3,9,13,19,15,","0,1227,1154,25,3,9,13,19,15,","0,1238,1154,25,3,9,13,19,15,","0,1208,16,25,3,7,18,25,21,","0,1209,16,25,3,7,18,25,21,","0,1219,354,25,3,7,17,24,20,","0,1212,16,25,3,7,17,24,20,","0,1213,16,25,3,7,17,24,20,","0,1229,16,25,3,9,17,25,20,","0,1215,354,5,3,7,17,23,19,","0,1216,354,5,3,7,17,23,19,","0,1218,354,25,3,7,17,23,19,","0,1239,16,25,3,9,17,25,19,","0,1220,354,5,3,7,17,23,19,","0,1217,16,5,3,7,17,24,20,","0,1211,16,5,3,7,17,24,20,","0,1221,16,5,3,7,17,24,20,","0,1223,354,5,3,7,15,22,18,","0,1224,354,5,3,7,15,22,18,","0,1232,1154,25,3,19,14,18,15,","0,1227,1154,25,3,19,14,17,15,","0,0,1240,25,3,19,22,31,25,","0,893,1207,25,3,19,21,30,25,","0,0,1240,25,3,9,20,29,24,","0,647,1207,25,3,19,21,29,24,","0,893,1207,25,3,9,19,26,22,","0,647,1207,25,3,9,20,27,22,","0,79,584,25,3,9,18,24,20,","0,0,10,25,3,19,22,29,25,","0,0,10,25,3,9,21,28,24,","0,647,342,25,3,19,21,28,24,","0,647,342,25,3,9,20,26,22,","0,893,342,25,3,19,20,26,22,","0,893,342,25,3,9,19,25,21,","0,0,10,25,3,19,21,27,24,","0,1241,10,25,3,19,21,27,23,","0,0,10,25,3,9,20,26,22,","0,647,342,25,3,19,19,25,22,","0,1241,10,25,3,9,20,26,22,","0,647,342,25,3,9,19,24,21,","42,42,16,5,0,7,21,28,24,","47,1242,43,5,3,7,21,24,22,","0,0,341,5,3,7,17,24,20,","0,647,354,5,3,7,16,24,19,","0,893,354,5,3,7,16,23,18,","0,1225,1243,5,3,7,14,21,17,","0,1224,1243,5,3,7,14,21,16,","0,0,341,5,3,7,18,24,20,","0,647,354,5,3,7,17,24,20,","0,893,354,5,3,7,16,23,19,","0,487,341,5,3,7,17,23,19,","0,1224,1243,5,3,7,14,21,17,","0,0,16,5,3,7,19,23,21,","47,1244,16,5,3,7,20,22,21,","0,647,29,5,3,7,18,23,20,","0,1225,50,5,3,7,15,19,17,","47,1245,16,5,3,7,20,22,21,","0,0,16,5,3,7,19,23,20,","0,80,16,5,3,7,19,23,20,","0,647,29,5,3,7,18,22,20,","0,662,29,5,3,7,18,22,19,","47,1246,50,5,3,7,16,20,18,","47,1247,50,5,3,7,16,20,18,","0,1248,50,5,3,7,15,19,17,","47,1246,50,5,3,7,17,20,18,","47,1247,50,5,3,7,17,20,18,","0,1249,50,5,3,7,15,19,17,","0,893,50,5,3,7,15,19,17,","47,1250,16,5,3,7,20,22,21,","0,1251,16,5,3,7,17,22,19,","0,0,16,5,3,7,17,22,19,","47,1252,50,5,3,7,17,20,18,","0,662,29,5,3,7,16,21,18,","0,647,29,5,3,7,16,22,18,","0,1248,50,5,3,7,15,20,17,","0,1253,50,5,3,7,14,19,16,","0,1225,50,5,3,7,14,19,16,","0,80,16,5,3,7,17,22,19,","0,1254,50,5,3,7,14,19,16,","0,0,16,5,3,7,17,23,19,","0,80,16,5,3,7,17,23,19,","0,662,50,5,3,7,15,21,17,","0,647,50,5,3,7,15,21,17,","47,1255,16,5,3,7,21,23,22,","47,1256,16,5,3,7,21,23,22,","47,1257,50,5,3,7,21,23,22,","47,1258,50,5,3,7,21,23,22,","47,1245,16,5,3,7,21,23,22,","47,1244,16,5,3,7,21,23,22,","0,1249,50,5,3,7,16,22,18,","0,893,50,5,3,7,15,22,18,","0,662,50,5,3,7,16,21,18,","0,647,50,5,3,7,16,21,18,","0,1254,50,5,3,7,15,20,17,","24,1259,0,5,0,26,100,92,96,.3497","24,1260,0,5,0,26,100,92,96,.3499","24,1261,0,5,0,26,99,88,94,.3591","24,1262,0,5,0,26,98,88,93,.3625","24,80,0,5,0,26,98,87,92,.3646","24,662,0,5,0,26,97,86,92,.3678","24,0,0,5,0,26,96,84,90,.3739","24,1263,0,5,0,26,94,81,88,.3841","24,647,0,5,0,26,91,81,86,.3921","24,1248,0,5,0,26,92,80,86,.3913","24,1264,0,5,0,26,93,80,86,.39","24,1225,0,5,0,26,91,78,85,.3972","0,1265,584,25,3,9,18,23,20,","0,647,16,5,3,19,17,23,19,","0,1225,354,5,3,19,17,23,19,","0,0,10,5,3,19,20,25,22,","0,893,16,5,3,19,17,23,19,","0,1266,354,5,3,19,17,23,19,","0,0,10,5,3,19,19,23,21,","0,647,16,5,3,19,18,23,20,","0,893,29,5,3,19,17,22,19,","0,1225,29,5,3,19,17,22,19,","0,647,16,5,3,19,18,24,20,","0,1225,29,5,3,19,17,21,19,","0,0,10,5,3,19,19,25,21,","0,647,29,5,3,19,17,23,19,","0,1241,10,5,3,19,19,25,21,","24,1267,0,5,0,26,107,89,98,.3446","24,1225,0,5,0,26,99,84,91,.3691","24,0,0,25,0,26,108,90,99,.3405","24,1268,0,5,0,26,98,83,91,.3717","24,1269,0,25,0,26,114,96,105,.321","24,1270,0,5,0,26,111,93,102,.3305","24,0,0,25,0,26,106,89,97,.3459","24,1267,0,5,0,26,104,87,95,.3531","24,1268,0,5,0,26,99,84,92,.3679","24,893,0,5,0,26,99,84,92,.3671","24,1225,0,5,0,26,99,84,91,.3685","47,1256,43,25,3,7,23,29,25,","0,0,341,25,3,19,18,28,22,","0,1267,341,5,3,19,18,27,21,","0,1268,16,5,3,19,18,26,21,","0,647,16,25,3,19,18,26,21,","0,1271,16,5,3,19,17,26,20,","0,893,1272,5,3,19,16,24,19,","0,1273,1243,5,3,19,15,24,18,","0,1274,1243,5,3,19,15,24,18,","0,1224,1243,5,3,19,15,24,18,","0,1225,1243,5,3,19,15,24,18,","0,0,16,25,3,7,21,28,24,","0,1275,16,22,3,7,21,27,23,","0,1267,16,22,3,7,21,27,23,","0,1271,29,22,3,7,21,28,23,","0,1268,29,22,3,7,21,28,23,","0,1273,50,5,3,7,18,25,21,","0,1225,50,5,3,7,18,25,21,","0,1276,16,22,3,7,20,26,23,","0,1277,29,22,3,7,20,26,22,","47,1278,29,5,3,7,20,25,22,","47,1279,29,5,3,7,20,25,22,","47,1280,29,5,3,7,20,25,22,","47,1281,50,5,3,7,19,23,21,","47,1282,50,5,3,7,19,23,21,","47,1247,50,5,3,7,19,23,21,","0,1283,50,5,3,7,18,23,20,","47,1278,29,5,3,7,21,24,23,","47,1279,29,5,3,7,21,24,23,","47,1280,29,5,3,7,21,24,23,","0,0,16,25,3,7,19,27,22,","0,1275,16,22,3,7,19,26,22,","0,1276,16,22,3,7,19,26,22,","0,1267,16,22,3,7,19,26,22,","0,1271,29,22,3,7,18,26,21,","0,1268,29,22,3,7,18,26,21,","0,1277,29,22,3,7,18,24,20,","47,1281,50,5,3,7,19,22,20,","47,1282,50,5,3,7,19,22,20,","47,1247,50,5,3,7,19,22,20,","0,893,50,5,3,7,16,23,19,","0,1284,50,5,3,7,15,22,18,","0,1285,50,5,3,7,18,25,21,","47,1278,29,5,3,7,21,24,22,","47,1279,29,5,3,7,21,24,22,","47,1280,29,5,3,7,21,24,22,","47,1286,29,5,3,7,21,23,22,","47,1287,29,5,3,7,21,23,22,","47,1288,29,5,3,7,21,23,22,","0,0,29,25,3,7,18,24,20,","0,1276,29,5,3,7,18,23,20,","0,1267,29,5,3,7,18,24,20,","0,1268,29,5,3,7,18,24,20,","0,1275,29,5,3,7,17,23,19,","0,1271,29,5,3,7,17,23,19,","0,1277,29,5,3,7,17,23,19,","47,1281,50,5,3,7,18,22,19,","47,1282,50,5,3,7,18,22,19,","47,1247,50,5,3,7,18,22,19,","0,1284,50,5,3,7,15,20,17,","0,893,50,5,3,7,15,21,17,","0,1274,50,5,3,7,15,21,17,","0,1289,50,5,3,7,15,21,17,","0,1224,50,5,3,7,15,21,17,","47,1290,29,5,3,7,21,24,22,","47,1291,29,5,3,7,21,23,22,","47,1292,50,5,3,7,18,22,19,","0,1293,50,5,3,7,15,21,17,","47,1294,29,5,3,7,21,23,22,","0,0,29,25,3,7,18,25,21,","0,1267,29,5,3,7,18,25,21,","47,1280,1295,5,3,7,21,24,21,","47,1294,1295,5,3,7,20,23,21,","0,893,50,5,3,7,16,24,18,","24,1296,0,5,0,73,68,71,69,.4881","24,1225,0,5,0,73,68,71,69,.4868","24,1224,0,5,0,73,67,68,68,.499","24,1297,0,5,0,73,79,80,79,.4245","24,1298,0,25,0,73,76,84,79,.41","24,1296,0,5,0,73,75,81,77,.4349","24,1299,0,5,0,73,76,77,76,.441","24,1300,0,5,0,73,75,75,75,.45","24,1301,0,25,0,73,71,80,75,.4495","24,1302,0,5,0,73,74,73,73,.4604","24,1225,0,5,0,73,71,75,73,.45","24,1303,0,5,0,73,72,72,72,.4688","24,1224,0,5,0,73,69,71,70,.481","24,893,0,5,0,73,83,82,83,.4069","24,1284,0,5,0,73,80,80,80,.421","24,1298,0,25,0,73,76,84,79,.42","24,1225,0,5,0,73,71,75,73,.46","24,1304,0,25,0,73,79,88,83,.4067","24,1305,0,5,0,73,82,82,82,.405","24,1301,0,25,0,73,78,88,82,.4119","24,1225,0,5,0,73,81,80,81,.4181","24,1299,0,5,0,73,80,80,80,.4201","24,1296,0,5,0,73,79,81,80,.4228","24,1306,0,5,0,73,80,80,80,.421","24,1303,0,5,0,73,80,78,79,.4163","24,1300,0,5,0,73,78,78,78,.4279","24,1302,0,5,0,73,76,74,75,.4452","24,1224,0,5,0,73,76,74,75,.4452","24,1305,0,5,0,73,82,82,82,.41","24,1307,0,25,0,73,78,88,82,.4119","24,1308,0,5,0,73,79,81,80,.4228","24,1303,0,5,0,73,80,78,79,.43","24,1309,0,5,0,73,94,92,93,.3624","24,1310,0,5,0,73,94,92,93,.3619","24,1301,0,25,0,73,94,90,92,.366","24,1304,0,25,0,73,94,88,91,.3707","24,1311,0,5,0,73,90,90,90,.3755","24,1305,0,5,0,73,90,85,88,.3845","24,1312,0,5,0,73,89,85,87,.3873","24,1296,0,5,0,73,89,85,87,.3854","24,893,0,5,0,73,88,85,86,.3898","24,1225,0,5,0,73,88,83,86,.3934","24,1306,0,5,0,73,84,80,82,.4105","24,1254,0,5,0,73,86,78,82,.4088","24,1299,0,5,0,73,84,79,81,.4151","24,1313,0,5,0,73,85,76,81,.4175","24,1300,0,5,0,73,82,77,80,.4224","24,1224,0,5,0,73,80,78,79,.4277","24,1303,0,5,0,73,80,76,78,.4295","24,1302,0,5,0,73,79,75,77,.4361","24,1314,0,5,0,73,94,92,93,.3624","24,1315,0,5,0,73,94,92,93,.3624","24,1311,0,5,0,73,89,89,89,.3785","24,1316,0,5,0,73,90,84,87,.3857","42,1317,16,25,0,7,21,29,24,","42,0,16,25,0,7,20,27,23,","42,0,16,22,0,7,19,26,22,","0,1317,341,25,0,7,18,25,21,","0,0,341,25,348,7,17,25,20,","0,0,341,22,348,7,16,23,19,","0,0,440,22,441,7,15,21,17,","0,0,440,25,441,7,15,22,17,","0,0,440,25,441,21,14,20,16,","0,0,440,22,441,21,13,19,15,","42,0,16,22,0,7,19,27,22,","0,0,440,22,441,21,13,18,14,","42,1318,16,25,0,7,20,27,23,","42,1318,16,22,0,7,19,27,22,","0,1318,341,25,348,7,17,25,20,","0,1318,341,22,348,7,16,23,19,","0,1318,440,22,441,7,15,21,17,","0,1318,440,25,441,7,15,22,17,","42,0,16,25,0,7,22,32,26,","42,0,16,22,0,7,21,29,24,","0,1318,341,25,0,7,17,25,20,","0,1318,341,22,0,7,16,23,19,","42,1317,16,25,0,7,23,33,26,","0,1319,358,22,3,7,10,14,12,","0,1318,440,25,441,7,15,21,17,","0,1318,440,22,441,7,15,20,17,","0,0,16,25,0,7,18,25,21,","0,0,16,22,0,7,17,24,19,","0,1320,16,22,3,7,15,21,17,","0,1321,16,22,3,7,14,16,15,","0,0,16,22,0,7,18,24,20,","0,0,358,5,3,7,10,14,12,","17,1317,341,25,0,7,20,26,23,","17,0,341,25,0,7,20,25,22,","17,0,341,22,0,7,19,24,21,","17,0,440,22,441,7,17,22,19,","17,0,440,25,441,7,17,23,19,","17,0,440,25,441,7,18,23,20,","17,0,440,22,441,7,18,22,19,","17,0,440,25,441,7,17,22,19,","17,0,440,22,441,7,16,20,18,","17,1322,341,22,0,7,17,18,17,","0,0,6,2,0,12,21,28,24,","24,0,0,22,0,26,73,65,69,.4861","24,1323,0,22,0,26,82,74,78,.4323","24,1324,0,22,0,26,82,74,78,.4323","24,1325,0,22,0,26,80,71,75,.4474","24,1326,0,22,0,26,80,71,75,.4474","24,1327,0,5,0,26,75,66,71,.474","24,1328,0,5,0,26,73,63,68,.4936","24,1329,0,22,0,26,72,64,68,.4924","24,1330,0,22,0,26,72,64,68,.4924","24,70,0,5,0,26,69,60,64,.5238","24,1331,0,5,0,26,65,60,63,.537","24,1332,0,22,0,26,89,76,82,.4087","24,1333,0,22,0,26,89,76,82,.4087","24,1334,0,22,0,26,82,74,78,.4323","24,1335,0,22,0,26,84,72,78,.4331","24,1336,0,22,0,26,82,74,78,.4323","24,1337,0,22,0,26,84,72,78,.4331","24,1338,0,22,0,26,80,74,77,.4381","24,1339,0,22,0,26,80,74,77,.4381","24,1340,0,22,0,26,80,71,75,.4474","24,1341,0,22,0,26,78,71,75,.452","24,1342,0,22,0,26,80,71,75,.4474","24,1343,0,22,0,26,78,67,73,.4612","24,1344,0,22,0,26,78,67,73,.4612","24,1345,0,22,0,26,76,68,72,.4674","24,1346,0,22,0,26,76,68,72,.4674","24,1347,0,5,0,26,75,66,71,.474","24,1348,0,22,0,26,74,66,70,.4803","24,1349,0,22,0,26,72,64,68,.4924","24,1350,0,22,0,26,72,64,68,.4924","24,1351,0,5,0,26,73,63,68,.4936","24,1352,0,22,0,26,68,62,65,.5165","24,1353,0,22,0,26,68,62,65,.5165","24,1354,0,5,0,26,69,60,64,.5238","24,1355,0,5,0,26,65,60,63,.537","24,1340,0,22,0,26,94,77,85,.3947","24,1348,0,22,0,26,92,77,85,.3989","24,1342,0,22,0,26,94,77,85,.3947","24,1335,0,22,0,26,91,77,84,.3994","24,1337,0,22,0,26,91,77,84,.3994","24,1356,0,22,0,26,89,75,82,.409","24,1357,0,22,0,26,89,75,82,.409","24,1358,0,22,0,26,86,74,80,.4197","24,1359,0,22,0,26,86,74,80,.4197","24,1360,0,22,0,26,85,72,79,.4287","24,1361,0,22,0,26,85,72,79,.4287","24,1362,0,22,0,26,85,72,79,.4287","24,1343,0,22,0,26,82,73,78,.4322","24,1344,0,22,0,26,82,73,78,.4322","24,1363,0,22,0,26,85,72,78,.4312","24,1364,0,22,0,26,85,72,78,.4312","24,1349,0,22,0,26,82,70,76,.4436","24,1350,0,22,0,26,82,70,76,.4436","24,1365,0,22,0,26,81,70,76,.4457","24,1366,0,22,0,26,76,67,72,.4689","24,1367,0,22,0,26,76,67,72,.4689","24,1368,0,22,0,26,72,63,68,.4983","24,1369,0,22,0,26,80,71,76,.4437","24,1370,0,22,0,26,75,67,71,.4735","24,1371,0,22,0,26,71,63,67,.501","24,0,0,22,0,26,74,66,70,.4808","24,1325,0,22,0,26,80,71,76,.4448","24,1326,0,22,0,26,80,71,76,.4448","24,1327,0,5,0,26,76,69,73,.4614","24,1332,0,22,0,26,91,77,84,.3994","24,1333,0,22,0,26,91,77,84,.3994","24,1340,0,22,0,26,80,71,76,.4448","24,1342,0,22,0,26,80,71,76,.4448","24,1347,0,5,0,26,76,69,73,.4614","24,1372,0,22,0,26,76,68,72,.4674","24,1373,0,5,0,26,65,60,63,.537","24,1335,0,22,0,26,93,80,87,.3884","24,1337,0,22,0,26,93,80,87,.3884","24,1328,0,5,0,26,77,86,81,.4148","24,1374,0,5,0,26,74,84,78,.4317","24,1375,0,5,0,26,71,79,74,.4546","24,1376,0,5,0,26,71,77,73,.4588","24,1328,0,5,0,26,74,82,77,.4365","24,1374,0,5,0,26,70,80,74,.4543","24,1377,0,5,0,26,67,75,70,.4784","24,1376,0,5,0,26,67,74,70,.4828","24,1378,0,5,0,26,74,82,77,.4365","24,1379,0,5,0,26,70,80,74,.4543","24,1380,0,5,0,26,67,74,70,.4828","0,0,372,25,3,21,24,33,28,","0,0,372,25,3,9,21,29,24,","0,0,605,2,0,21,32,41,36,","0,0,390,2,0,4,28,36,31,","0,0,350,2,0,9,23,30,26,","0,0,798,5,0,4,21,27,23,","0,1381,798,5,0,4,20,26,22,","0,1382,798,5,0,4,20,26,22,","0,0,798,5,0,4,20,26,22,","0,1382,798,5,0,4,19,25,21,","0,0,798,5,0,4,19,26,22,","0,0,372,25,3,21,24,33,27,","0,1383,372,25,3,9,20,27,23,","0,0,6,25,3,21,21,30,25,","0,0,6,25,3,9,20,27,22,","0,1384,372,5,0,4,26,33,29,","0,1384,372,5,0,434,23,30,26,","0,0,372,5,0,4,26,33,29,","0,0,372,5,0,434,23,30,26,","0,0,372,5,0,4,27,33,29,","0,0,372,5,0,9,23,29,25,","0,0,372,5,0,4,27,33,30,","0,0,372,5,0,9,22,29,25,","0,0,350,5,0,4,27,34,29,","0,0,372,5,0,4,27,34,29,","0,1385,350,5,0,4,25,29,27,","0,0,350,5,0,4,27,33,29,","0,1385,350,5,0,4,24,29,26,","17,1384,372,5,0,4,29,33,31,","17,0,350,5,0,4,36,36,36,","0,0,350,5,0,346,24,31,27,","0,0,350,5,0,9,22,28,25,","0,0,10,5,3,4,23,27,25,","0,0,350,5,0,346,26,32,28,","0,0,350,5,0,9,22,28,24,","0,0,350,5,0,4,26,32,28,","0,1385,350,5,0,4,25,28,26,","0,600,350,5,0,4,25,32,28,","0,1385,350,5,0,4,24,28,26,","17,0,350,5,0,4,35,34,35,","0,901,372,5,0,4,28,38,32,","0,902,372,5,0,4,28,37,31,","0,1386,372,5,0,4,27,36,30,","0,1387,372,5,0,4,27,35,30,","0,901,372,5,0,434,24,32,27,","0,902,372,5,0,434,24,31,26,","0,1386,372,5,0,434,23,31,26,","0,1387,372,5,0,434,22,30,25,","0,902,372,5,0,4,28,36,31,","0,901,372,5,0,4,28,36,31,","0,901,372,5,0,434,23,31,26,","0,901,372,5,0,4,28,36,32,","0,0,372,5,0,4,27,34,30,","0,1388,372,5,0,4,28,36,31,","0,1389,372,5,0,4,28,36,31,","0,1390,372,5,0,4,27,35,30,","0,1388,372,5,0,434,25,33,28,","0,1389,372,5,0,434,25,33,28,","0,1390,372,5,0,434,24,33,27,","0,1391,372,5,0,4,28,38,32,","0,1392,372,5,0,4,28,37,31,","0,1393,372,5,0,4,27,36,30,","0,1394,372,5,0,4,27,35,30,","0,1391,372,5,0,434,24,32,27,","0,1392,372,5,0,434,24,31,26,","0,1393,372,5,0,434,23,31,26,","0,1394,372,5,0,434,22,30,25,","0,0,350,5,0,4,25,34,29,","0,0,341,5,0,4,20,28,23,","0,0,350,5,0,4,27,35,30,","0,0,798,5,0,4,24,32,27,","0,0,798,5,0,4,23,31,26,","0,1395,350,5,0,4,26,35,29,","0,1396,350,5,0,4,25,32,28,","0,1395,341,5,0,4,20,28,23,","0,1396,341,5,0,4,20,27,22,","0,1395,350,5,0,4,25,34,29,","0,0,350,5,0,4,25,32,28,","0,0,341,5,0,4,20,27,22,","0,0,798,5,0,4,23,30,26,","0,1385,798,5,0,4,22,26,24,","0,0,798,5,0,4,22,29,25,","0,1385,798,5,0,4,21,26,23,","0,0,350,5,0,4,25,31,27,","0,0,798,5,0,4,21,29,24,","0,1385,798,5,0,4,21,27,23,","24,0,0,5,0,26,114,94,104,.3093","24,1381,0,5,0,26,111,93,102,.3213","24,0,0,5,0,26,114,94,104,.32","24,1381,0,5,0,26,111,93,102,.33","24,0,0,5,0,26,131,109,120,.2796","24,1397,0,5,0,26,128,105,117,.2892","24,0,0,5,0,26,126,107,117,.29","24,1398,0,5,0,26,125,103,114,.3","24,0,0,2,0,26,140,118,129,.2566","24,0,0,5,0,26,127,106,117,.29","24,1398,0,5,0,26,123,101,112,.295","0,0,10,5,3,9,20,27,23,","0,0,10,5,3,4,18,24,21,","0,0,342,5,3,9,17,23,19,","0,0,10,5,3,9,21,27,23,","0,0,342,5,3,9,17,22,19,","0,1399,342,5,3,9,16,22,18,","0,0,342,5,3,9,16,22,19,","0,0,342,5,3,9,16,22,18,","0,0,798,5,3,9,19,26,22,","0,0,798,5,3,4,19,25,21,","0,0,798,5,3,4,18,25,21,","24,635,0,25,0,26,93,72,82,.4087","24,0,0,5,0,26,85,72,79,.4291","24,1400,0,25,0,26,89,67,78,.4336","24,1176,0,5,0,26,87,70,78,.4295","24,635,0,25,0,26,131,120,126,.2683","24,635,0,25,0,26,136,123,130,.2588","24,1401,0,25,0,26,128,117,123,.2749","24,1402,0,5,0,26,120,112,116,.2895","24,635,0,5,0,26,120,112,116,.2895","24,1403,0,25,0,26,140,124,133,.2539","24,631,0,25,0,26,138,124,131,.2569","24,1403,0,25,0,26,148,132,141,.2398","24,1404,0,5,0,26,124,116,121,.28","24,635,0,5,0,26,124,116,121,.2796","24,1405,0,5,0,26,119,112,116,.2913","24,1406,0,5,0,26,118,107,113,.2988","24,1403,0,25,0,26,150,133,142,.2374","24,635,0,5,0,26,141,127,134,.2511","24,90,0,5,0,26,118,107,113,.2996","24,0,0,25,0,26,138,126,132,.2549","24,635,0,5,0,26,134,126,131,.2582","24,635,0,25,0,26,145,128,137,.2464","24,0,0,25,0,26,140,125,132,.2545","24,635,0,5,0,26,137,124,130,.2584","24,1407,0,5,0,26,133,122,128,.2638","24,90,0,5,0,26,117,107,112,.301","24,1408,0,25,0,26,140,123,131,.2565","24,635,0,5,0,26,133,122,128,.2638","24,90,0,5,0,26,113,104,109,.3092","24,590,0,25,0,26,147,130,139,.243","24,1409,0,25,0,26,145,128,137,.2464","24,1409,0,5,0,26,133,122,128,.2638","24,90,0,5,0,26,120,107,114,.2959","24,90,0,5,0,26,117,106,111,.3025","24,1410,0,5,0,26,101,107,104,.32","24,1411,0,5,0,26,102,105,103,.33","24,1412,0,5,0,26,101,107,103,.33","24,1413,0,5,0,26,101,102,101,.33","24,1414,0,5,0,26,95,106,100,.34","24,1415,0,25,0,26,98,101,99,.34","24,1416,0,25,0,26,97,100,98,.34","24,1417,0,5,0,26,92,105,98,.35","24,1418,0,5,0,26,91,100,95,.35","24,1419,0,5,0,26,89,98,93,.36","24,1420,0,25,0,26,88,90,89,.38","24,1421,0,25,0,26,88,90,89,.38","24,1422,0,25,0,26,88,90,89,.38","24,1412,0,5,0,26,102,107,104,.32","24,1423,0,5,0,26,101,102,102,.33","24,1418,0,5,0,26,92,100,95,.35","24,1424,0,5,0,26,102,105,103,.3262","24,1425,0,5,0,26,101,102,102,.332","24,1426,0,25,0,26,97,100,98,.3425","24,1427,0,5,0,26,92,105,98,.3456","24,635,0,5,0,26,115,107,111,.3027","24,631,0,5,0,26,113,105,109,.3082","24,1428,0,5,0,26,104,104,104,.3243","24,1429,0,5,0,26,98,96,97,.3473","24,1430,0,5,0,26,121,112,117,.289","24,635,0,5,0,26,124,115,120,.2818","24,1428,0,5,0,26,114,106,110,.3057","24,1431,0,5,0,26,102,99,101,.3345","24,1429,0,5,0,26,98,93,96,.3525","24,0,0,5,0,26,124,115,120,.2818","24,1432,0,5,0,26,119,112,116,.2915","24,1433,0,5,0,26,102,99,101,.3345","24,0,0,5,0,26,127,116,122,.277","24,1434,0,5,0,26,111,103,107,.3147","24,1435,0,5,0,26,100,91,96,.3524","24,0,0,5,0,26,132,116,124,.2713","24,1434,0,5,0,26,108,99,104,.3249","24,1435,0,5,0,26,97,89,93,.3614","24,1436,0,5,0,26,114,105,110,.3059","24,1435,0,5,0,26,97,89,93,.3621","24,1410,0,5,0,26,91,94,93,.36","24,1411,0,5,0,26,91,95,93,.36","24,1412,0,5,0,26,90,94,92,.37","24,1418,0,5,0,26,89,90,89,.38","24,1417,0,5,0,26,81,92,86,.39","24,1423,0,5,0,26,86,89,87,.3867","24,1424,0,5,0,26,91,95,93,.3623","24,1425,0,5,0,26,86,89,87,.3867","24,1427,0,5,0,26,83,89,85,.3954","24,635,0,5,0,26,99,93,96,.3503","24,1437,0,5,0,26,80,77,79,.4281","24,1430,0,5,0,26,108,101,105,.3216","24,631,0,5,0,26,105,98,101,.3326","24,1438,0,5,0,26,90,89,90,.3757","24,1430,0,5,0,26,109,101,105,.32","24,1438,0,5,0,26,100,95,97,.346","24,1437,0,5,0,26,89,83,86,.3928","24,0,0,5,0,26,107,97,102,.3308","24,1439,0,5,0,26,103,93,98,.3436","24,1440,0,5,0,26,94,88,91,.3692","24,0,0,5,0,26,104,96,100,.3361","24,1441,0,5,0,26,102,92,98,.3453","24,1442,0,5,0,26,94,86,90,.3726","24,0,0,5,0,26,103,94,98,.3425","24,1441,0,5,0,26,98,89,94,.3587","24,1442,0,5,0,26,92,84,88,.3812","24,0,0,5,0,26,110,99,105,.322","24,1436,0,5,0,26,105,94,100,.3369","24,635,0,5,0,26,127,114,121,.2786","24,90,0,5,0,26,129,112,121,.2797","24,1429,0,5,0,26,116,106,111,.3035","24,631,0,25,0,26,140,119,129,.2603","24,635,0,5,0,26,131,117,125,.2705","24,90,0,5,0,26,115,106,111,.3049","24,0,0,25,0,26,140,119,129,.2603","24,0,0,5,0,26,129,116,123,.2751","24,635,0,5,0,26,127,117,122,.2763","24,635,0,25,0,26,128,112,120,.2806","24,0,0,25,0,26,128,112,120,.2801","24,1443,0,5,0,26,123,112,118,.2864","24,635,0,5,0,26,122,112,117,.287","24,90,0,5,0,26,111,98,105,.3221","24,635,0,25,0,26,134,117,125,.2686","24,635,0,5,0,26,123,111,117,.2879","24,90,0,5,0,26,110,97,104,.3241","24,1444,0,25,0,26,148,129,138,.2435","24,635,0,25,0,26,144,123,134,.2523","24,1445,0,25,0,26,142,120,131,.2569","24,590,0,5,0,26,133,120,127,.265","24,635,0,5,0,26,130,115,123,.275","24,90,0,5,0,26,111,100,105,.3198","0,0,1154,25,0,691,17,22,19,","0,0,1154,22,0,691,17,21,18,","0,0,1154,5,0,691,17,21,18,","0,0,1154,22,0,691,17,20,18,","0,0,1154,5,0,691,17,20,18,","0,0,1154,25,0,691,17,21,18,","0,0,1154,22,0,691,16,19,17,","0,0,1154,5,0,691,16,19,17,","0,0,1154,25,0,691,16,19,17,","0,0,798,25,0,7,20,26,22,","0,0,798,22,0,7,19,25,21,","17,0,798,22,0,7,23,24,23,","0,0,372,25,3,21,24,32,27,","0,0,372,25,3,9,21,28,24,","0,0,11,2,0,21,21,30,24,","0,1446,11,2,0,7,22,32,26,","0,0,11,2,0,7,22,31,25,","0,1447,11,2,0,7,21,30,25,","17,0,350,2,0,4,40,39,40,","17,1446,350,2,0,4,43,44,44,","17,0,350,2,0,4,43,43,43,","0,0,372,2,0,4,27,31,29,","24,1448,0,5,0,26,127,107,117,.29","24,1449,0,5,0,26,122,102,112,.2958","0,0,350,2,0,21,25,34,28,","0,0,11,2,0,21,21,30,25,","0,0,350,2,0,21,24,33,27,","0,0,350,2,0,7,29,41,34,","0,1450,350,2,0,7,28,39,32,","0,1451,350,2,0,7,28,39,32,","0,0,11,2,0,7,22,33,26,","0,1452,11,2,0,7,22,32,26,","0,1451,350,2,0,7,27,38,31,","0,1450,350,5,0,7,25,34,29,","0,1451,350,5,0,7,25,34,28,","0,1447,11,2,0,7,22,31,25,","17,1453,350,2,0,346,42,38,40,","17,1454,350,2,0,346,40,37,39,","17,1454,350,2,0,346,40,37,38,","17,1453,350,2,0,4,51,53,52,","17,1454,350,2,0,4,44,47,46,","17,1455,350,2,0,4,44,47,46,","17,1453,350,2,0,4,53,50,51,","17,1453,350,5,0,4,51,49,50,","17,1455,350,2,0,4,48,47,47,","17,1456,350,5,0,4,46,46,46,","17,1452,350,5,0,4,44,43,44,","17,1453,350,2,0,4,52,49,51,","17,1453,350,5,0,4,50,49,50,","17,1455,350,2,0,4,47,45,46,","17,1452,350,5,0,4,43,43,43,","0,1457,390,2,0,346,30,40,34,","0,1457,390,2,0,346,30,38,33,","0,0,390,2,0,464,27,35,30,","0,1457,390,2,0,346,29,38,33,","0,0,390,2,0,346,28,36,32,","0,0,390,2,0,4,28,35,31,","0,1458,390,2,0,4,28,36,31,","0,1458,390,2,0,9,27,35,30,","0,391,372,2,0,4,32,42,36,","0,1459,372,2,0,4,30,38,33,","0,391,372,2,0,9,28,37,31,","0,391,372,2,0,4,32,41,35,","0,1452,372,2,0,4,31,38,34,","0,0,390,2,0,346,30,38,33,","0,0,372,2,0,9,29,36,32,","0,1446,390,2,0,346,29,37,32,","0,391,372,2,0,14,32,41,35,","0,1460,372,2,0,4,31,38,34,","0,1459,372,2,0,14,30,38,33,","0,1460,372,2,0,9,28,36,31,","0,391,372,2,0,9,28,36,31,","0,0,372,2,0,4,32,41,35,","0,1461,1462,5,3,9,21,28,24,","0,0,372,2,0,346,32,41,35,","0,0,372,2,0,346,31,40,34,","0,1463,372,2,0,346,31,39,34,","0,1461,1462,5,3,7,19,27,22,","0,1464,372,2,0,346,32,41,35,","0,1465,372,2,0,346,31,40,34,","0,0,372,2,0,4,31,38,34,","0,1466,372,2,0,4,30,38,33,","17,0,390,2,0,346,53,52,52,","17,0,390,2,0,346,53,46,50,","17,0,390,5,0,346,51,44,48,","17,0,390,2,0,346,50,43,47,","17,0,390,5,0,346,47,41,44,","17,1467,390,2,0,346,53,46,50,","17,1467,390,5,0,346,51,44,48,","17,1468,390,2,0,346,50,43,47,","17,1468,390,5,0,346,47,41,44,","17,601,390,2,0,346,50,43,47,","17,601,390,5,0,346,47,41,44,","0,0,372,2,0,4,31,33,32,","0,0,372,5,0,4,29,32,30,","0,0,372,5,0,4,29,31,30,","17,0,372,5,0,4,45,38,42,","17,0,372,5,0,4,46,39,42,","17,0,350,5,0,346,42,41,41,","17,0,798,5,0,4,29,32,30,","17,0,350,5,0,4,39,37,38,","0,0,6,25,3,21,21,31,25,","0,0,6,25,3,21,21,30,24,","0,0,6,25,3,9,20,26,22,","0,0,16,25,3,7,24,31,26,","0,0,10,25,3,7,25,32,28,","0,0,16,25,3,7,22,30,25,","0,0,10,25,3,7,25,31,27,","0,0,16,25,3,7,23,31,26,","0,0,16,25,3,9,19,27,21,","0,0,16,25,3,7,22,29,25,","0,0,16,25,3,9,19,26,21,","0,1469,798,2,0,7,21,28,24,","0,389,798,2,0,7,21,28,24,","0,1469,798,5,0,7,21,27,23,","0,1470,798,5,0,7,20,26,22,","17,0,350,2,0,4,37,34,36,","17,0,350,5,0,4,36,32,34,","17,389,350,2,0,4,36,32,34,","17,0,798,5,0,21,26,27,27,","0,0,1471,2,0,21,20,25,22,","0,0,11,2,0,21,19,25,21,","0,0,11,5,0,21,18,24,20,","0,0,11,2,0,7,20,27,23,","0,1453,11,5,0,7,20,27,23,","0,1472,11,2,0,7,21,27,23,","0,0,1471,2,0,21,20,24,22,","0,0,11,5,0,7,20,26,22,","0,0,11,5,0,7,19,26,22,","0,0,11,2,0,7,21,29,24,","0,0,11,5,0,7,20,27,23,","0,0,11,2,0,7,20,28,23,","0,0,798,2,0,7,22,29,25,","0,0,798,5,0,7,21,28,24,","0,0,798,2,0,7,21,28,24,","17,0,11,5,0,4,27,28,28,","17,1473,11,5,0,4,28,28,28,","17,1473,11,5,0,4,30,28,29,","17,0,11,5,0,4,29,27,28,","17,0,350,2,0,4,36,35,36,","17,0,350,5,0,4,35,35,35,","17,1474,350,5,0,4,35,34,35,","0,545,440,22,0,7,13,18,15,","0,545,440,22,0,7,13,17,14,","17,0,798,22,3,7,22,25,23,","17,646,390,2,0,346,58,53,56,","17,0,390,2,0,346,54,50,52,","17,0,390,22,0,346,52,48,50,","17,1475,605,2,0,346,48,43,46,","17,0,390,22,0,346,51,47,49,","17,0,372,2,0,346,57,56,57,","17,0,372,22,0,346,53,54,54,","17,1476,372,2,0,346,52,52,52,","17,1476,372,22,0,346,49,50,49,","17,0,372,5,0,346,53,54,54,","17,1476,372,5,0,346,49,50,49,","17,0,605,2,0,346,53,46,50,","17,0,605,2,0,346,48,43,46,","17,0,390,2,0,346,43,39,41,","0,1469,350,2,0,21,23,30,26,","0,0,350,5,0,21,22,28,25,","0,0,350,2,0,21,23,29,25,","0,1477,350,5,0,21,22,28,24,","0,0,350,5,0,7,27,34,30,","0,0,350,2,0,7,26,35,30,","0,0,350,5,0,7,25,33,28,","0,0,350,2,0,7,27,35,30,","0,1453,350,5,0,7,27,34,30,","0,0,350,5,0,7,27,33,29,","0,1478,350,5,0,7,25,32,27,","0,1478,350,5,0,7,25,32,28,","17,0,350,5,0,4,34,30,32,","17,0,350,5,0,4,41,38,40,","17,1479,350,5,0,4,38,35,37,","17,0,350,5,0,4,41,38,39,","47,0,350,5,0,4,40,36,38,","17,0,350,2,0,4,47,40,43,","17,1480,350,5,0,4,46,39,42,","17,1481,350,5,0,346,43,37,41,","17,1446,350,5,0,4,45,38,41,","17,1479,350,5,0,4,41,35,38,","0,0,440,25,0,21,13,17,15,","0,351,440,22,348,21,13,17,15,","0,0,440,22,0,21,13,17,14,","0,351,440,22,348,21,13,17,14,","17,0,789,25,0,14,21,24,22,","17,0,789,22,0,14,19,22,20,","17,0,789,25,3,14,21,24,22,","17,0,789,22,3,14,19,22,20,","0,0,11,2,0,21,18,25,21,","0,0,11,2,0,7,19,27,22,","0,0,11,2,0,7,19,26,21,","17,0,350,2,0,4,36,36,36,","17,0,350,5,0,4,35,36,35,","17,0,350,5,0,4,34,36,35,","0,0,1471,25,0,21,19,23,21,","0,0,11,25,0,21,19,24,21,","0,0,1471,22,0,21,19,22,20,","0,0,11,22,0,21,18,23,20,","0,0,11,22,0,9,17,21,19,","0,1482,11,22,0,9,17,20,18,","0,0,1471,22,0,434,19,21,20,","0,0,11,22,0,9,17,21,18,","0,1483,11,22,0,9,17,20,18,","0,0,1471,25,0,21,20,23,21,","0,0,11,22,0,21,18,22,20,","0,1484,11,22,0,21,18,22,20,","0,1484,11,22,0,9,17,20,18,","0,1485,11,22,0,9,17,20,18,","0,0,798,25,0,7,20,26,23,","0,1486,798,25,0,7,21,26,23,","0,1486,798,25,0,7,20,24,22,","0,0,798,22,0,7,19,24,21,","0,1487,798,22,0,7,19,23,21,","0,1488,798,22,0,9,18,23,20,","17,0,798,22,0,7,23,24,24,","17,0,798,22,0,7,22,24,23,","0,0,787,25,0,21,15,19,17,","0,0,787,22,0,21,14,18,16,","0,0,440,22,0,21,13,17,15,","0,0,440,25,0,21,13,18,15,","0,351,440,25,348,21,13,18,15,","0,0,787,25,0,21,15,19,16,","0,0,789,25,0,14,18,23,20,","0,0,789,22,0,14,17,22,19,","0,0,789,25,0,14,18,24,20,","0,0,789,22,0,14,17,23,19,","0,0,789,25,3,14,18,23,20,","0,0,789,22,3,14,17,23,19,","0,1489,789,25,3,14,18,23,20,","0,1489,789,22,3,14,17,22,19,","17,0,789,25,0,14,20,24,22,","17,1490,789,22,0,14,18,20,19,","17,0,789,25,3,14,20,24,22,","17,1490,789,22,3,14,18,20,19,","17,1489,789,25,3,14,20,24,22,","17,1491,789,22,3,14,19,22,20,","17,1492,789,22,3,14,18,20,19,","17,0,350,5,0,4,40,37,39,","0,0,605,2,0,434,30,36,33,","0,0,605,2,0,464,30,35,32,","0,1493,605,2,0,21,32,40,35,","0,1493,605,2,0,9,30,39,34,","24,1494,0,2,0,26,143,119,131,.255","24,1495,0,2,0,26,144,117,130,.2584","24,1496,0,2,0,26,138,113,125,.2686","24,1497,0,2,0,26,134,111,123,.2749","24,0,0,5,0,26,131,109,120,.28","24,1498,0,5,0,26,128,105,117,.2892","24,1499,0,5,0,26,127,107,117,.29","24,1500,0,5,0,26,117,100,109,.3058","24,0,0,2,0,26,131,107,119,.2832","24,1498,0,2,0,26,125,103,114,.3","24,1498,0,5,0,26,112,92,102,.33","24,389,0,2,0,26,121,102,112,.3014","24,389,0,5,0,26,112,92,102,.33","24,1498,0,2,0,26,121,102,112,.3014","24,1501,0,5,0,26,114,94,104,.31","24,629,0,5,0,26,112,92,102,.32","24,1498,0,5,0,26,112,92,102,.32","24,1502,0,2,0,26,88,82,85,.3958","24,1502,0,5,0,26,80,71,76,.4437","24,646,0,5,0,26,89,85,87,.3862","24,1502,0,5,0,26,82,78,80,.4202","24,1502,0,5,0,26,73,80,76,.4429","24,646,0,5,0,26,77,69,73,.4625","24,646,0,5,0,26,79,71,75,.4489","24,1502,0,5,0,26,71,66,69,.4908","24,1502,0,5,0,26,70,65,68,.4978","0,0,10,2,3,7,22,31,25,","0,1503,10,5,3,7,20,27,23,","0,0,10,2,3,7,22,29,25,","0,1503,10,5,3,7,20,29,23,","0,0,10,2,3,7,22,32,25,","0,1503,10,5,3,7,20,31,24,","0,1503,10,5,3,19,22,30,25,","0,1503,10,5,3,19,22,31,25,","0,0,10,2,0,7,22,26,24,","0,0,341,2,0,7,18,25,20,","0,1503,341,5,0,7,17,23,19,","0,0,10,2,0,7,20,26,22,","0,0,341,2,0,7,17,24,19,","0,0,10,2,0,7,20,24,22,","0,1504,10,2,0,7,21,24,22,","0,1505,10,5,0,7,18,23,20,","0,0,341,2,0,7,17,23,19,","0,1503,341,5,0,7,16,22,19,","0,1505,341,5,0,7,16,22,19,","0,1504,341,2,0,7,17,23,19,","0,0,10,2,0,7,21,24,22,","0,1503,10,5,0,7,20,24,22,","0,1505,10,5,0,7,20,24,22,","0,1504,341,2,0,7,18,23,20,","0,1505,341,5,0,7,17,23,19,","0,1503,341,5,0,7,16,22,18,","0,0,10,2,0,7,21,25,23,","0,1504,10,2,0,7,21,25,23,","0,0,341,2,0,7,18,24,20,","0,1505,341,5,0,7,18,24,20,","0,1504,341,2,0,7,18,24,20,","0,1503,341,5,0,7,18,23,20,","0,1504,10,2,0,7,20,27,23,","0,1505,10,5,0,7,19,26,22,","0,1506,10,5,0,7,19,26,22,","0,1507,10,5,0,7,19,25,21,","0,1508,10,5,0,7,18,24,20,","0,1504,10,2,0,7,20,26,23,","0,1505,10,5,0,7,19,26,21,","0,1506,10,5,0,7,19,26,21,","0,1507,10,5,0,7,18,25,21,","0,1508,10,5,0,7,18,25,20,","0,1505,10,5,0,7,20,26,22,","0,1506,10,5,0,7,20,26,22,","0,1508,10,5,0,7,19,25,21,","0,0,28,2,0,21,24,33,28,","0,525,28,2,0,21,24,33,28,","0,1509,28,2,0,21,24,31,27,","0,1510,28,2,0,21,24,31,27,","0,0,10,2,0,9,23,31,26,","0,525,10,2,0,9,23,31,26,","0,0,10,2,0,21,23,29,26,","0,0,10,2,0,21,26,33,29,","0,525,10,2,0,21,26,33,29,","0,1509,10,2,0,21,26,34,29,","0,1510,10,2,0,21,26,34,29,","0,0,10,2,3,21,22,31,25,","0,1503,341,5,0,21,17,25,20,","0,0,10,2,3,21,22,30,25,","0,0,10,2,0,19,26,36,30,","0,0,10,2,0,9,26,37,30,","0,0,10,2,0,9,24,35,28,","0,0,10,2,0,9,26,36,30,","0,0,10,2,0,19,25,35,29,","0,1511,28,2,0,21,25,34,29,","0,1512,28,2,0,21,25,35,29,","0,1513,10,2,0,21,25,33,28,","0,1511,28,2,0,434,25,35,28,","0,1514,10,5,3,21,23,30,25,","0,1513,10,2,0,9,24,34,28,","0,1513,10,2,0,21,24,32,27,","0,1515,28,5,0,9,22,32,26,","0,1516,28,5,0,9,22,32,26,","0,1515,28,5,0,21,22,30,25,","0,1516,28,5,0,21,22,30,25,","0,1511,28,2,0,434,25,34,29,","0,1512,28,2,0,434,25,34,29,","0,1513,10,2,0,9,25,33,28,","0,1511,28,2,0,21,24,33,28,","0,1512,28,2,0,21,24,33,28,","0,1514,10,5,3,19,22,29,25,","0,1516,28,5,0,9,22,31,25,","0,1515,28,5,0,9,21,30,24,","0,1514,10,5,3,9,21,29,24,","0,1516,28,5,0,21,22,29,24,","0,1511,343,2,0,9,29,37,32,","0,1512,343,2,0,7,29,37,32,","0,1511,343,2,0,7,27,36,31,","0,1513,10,2,0,9,24,32,27,","0,1514,10,5,3,19,23,30,26,","0,1512,343,2,0,7,29,35,32,","0,1512,343,2,0,9,28,36,31,","0,1512,343,2,0,9,29,39,33,","0,1512,343,2,0,7,29,36,32,","0,1513,10,2,0,19,24,32,27,","0,1513,10,2,0,9,23,30,26,","0,1517,10,5,3,19,23,30,26,","0,1517,10,5,3,9,20,28,23,","0,1513,10,2,0,19,24,34,28,","0,1513,10,2,0,9,23,32,27,","0,1513,10,2,0,19,24,33,27,","0,1514,10,5,3,19,22,31,25,","0,1514,10,5,3,9,20,28,23,","24,1518,0,2,0,26,126,105,116,.2918","24,1518,0,2,0,26,126,111,119,.2842","24,0,0,25,0,26,90,75,83,.4077","24,1503,0,5,0,26,87,74,80,.4197","24,1519,0,25,0,26,107,91,99,.34","24,1520,0,25,0,26,104,89,97,.35","24,1521,0,25,0,26,104,89,97,.35","24,1519,0,5,0,26,102,90,97,.3491","24,1521,0,5,0,26,98,88,93,.3628","24,1519,0,25,0,26,116,98,107,.32","24,1521,0,25,0,26,110,93,102,.33","24,1519,0,5,0,26,106,96,101,.3337","24,1521,0,5,0,26,100,90,95,.3547","24,1521,0,25,0,26,115,98,107,.3153","24,1519,0,25,0,26,115,98,107,.3153","24,0,0,25,0,26,115,99,107,.3148","24,647,0,25,0,26,115,99,107,.3148","24,1521,0,5,0,26,104,93,99,.3418","24,1519,0,5,0,26,104,93,99,.3418","24,1521,0,25,0,26,122,104,113,.2978","24,1519,0,25,0,26,122,104,113,.2978","24,0,0,25,0,26,115,98,107,.3156","24,647,0,25,0,26,115,98,107,.3156","24,1521,0,5,0,26,108,96,102,.3297","24,1519,0,5,0,26,108,96,102,.3297","24,0,0,25,0,26,115,98,107,.316","24,647,0,25,0,26,115,98,107,.316","24,0,0,25,0,26,122,104,113,.2978","24,0,0,5,0,26,108,96,102,.3297","0,0,343,2,0,434,28,40,33,","0,0,343,2,0,21,28,39,32,","0,0,28,2,0,21,25,35,29,","0,0,10,2,0,21,24,33,27,","0,0,343,2,0,7,30,40,34,","0,1522,10,2,0,9,25,32,28,","0,0,10,2,0,9,25,33,28,","0,0,343,2,0,9,30,41,34,","0,0,343,2,0,7,29,39,33,","0,1522,10,2,0,19,24,35,28,","0,0,1,2,0,7,31,41,35,","0,0,1,2,0,9,29,43,34,","0,1523,1,2,0,7,29,40,33,","0,0,1,2,0,9,29,42,34,","0,1524,1,2,0,7,29,40,33,","0,0,1,2,0,7,29,39,33,","0,0,1,2,0,7,29,40,34,","17,0,343,2,3,19,42,48,44,","0,0,28,2,0,21,25,36,29,","0,0,341,2,0,21,20,28,23,","0,0,28,2,0,21,23,34,27,","0,0,10,2,0,21,25,36,29,","0,0,10,2,0,21,23,34,27,","0,0,10,2,0,21,24,36,28,","0,0,1,2,0,7,28,36,31,","0,1503,1,5,0,19,25,32,28,","0,1503,1,5,0,19,24,32,27,","0,1503,1,5,0,7,25,33,28,","0,1503,1,22,0,7,25,33,28,","0,0,10,2,3,21,21,26,23,","0,1503,10,5,3,21,20,26,22,","0,0,10,2,3,21,20,24,22,","0,1503,10,5,3,21,20,23,21,","0,0,10,2,0,7,22,27,24,","0,1503,10,5,0,7,21,27,23,","0,389,10,2,3,21,20,26,23,","0,1525,10,5,3,21,19,25,22,","0,1503,10,5,0,7,21,29,24,","0,1503,10,5,0,7,20,27,23,","0,0,10,2,0,7,23,29,25,","0,1503,10,5,0,7,21,27,24,","0,1503,10,5,0,7,22,29,25,","0,1526,10,5,0,7,21,28,24,","0,647,10,2,0,7,24,31,27,","0,1526,10,5,0,7,22,29,24,","0,647,10,2,0,7,26,34,29,","0,0,10,2,0,7,25,32,28,","0,1503,10,5,0,7,22,30,25,","0,1527,10,5,0,7,22,29,25,","0,0,341,5,0,7,17,23,19,","24,1528,0,5,0,26,94,80,87,.3852","24,1529,0,25,0,26,118,96,107,.315","24,1528,0,5,0,26,106,91,99,.3417","24,0,0,25,0,26,118,95,106,.3168","24,1530,0,5,0,26,105,88,97,.3484","24,1531,0,25,0,26,127,104,116,.2917","24,1532,0,25,0,26,124,103,114,.2968","24,1533,0,5,0,26,116,100,109,.3106","24,1534,0,5,0,26,118,99,109,.3104","24,1535,0,25,0,26,127,104,116,.2917","24,1536,0,5,0,26,116,100,109,.3106","24,1537,0,5,0,26,106,92,99,.3409","24,1538,0,5,0,26,95,83,89,.3781","24,0,0,25,0,26,118,94,106,.317","24,1530,0,5,0,26,103,85,94,.3598","24,1539,0,5,0,26,86,82,84,.4003","24,1540,0,5,0,26,86,82,84,.4003","24,1541,0,5,0,26,83,78,81,.42","24,1542,0,5,0,26,83,78,81,.42","24,1543,0,25,0,26,104,91,98,.3446","24,0,0,25,0,26,97,86,92,.3681","24,1539,0,5,0,26,92,84,88,.3832","24,1540,0,5,0,26,92,84,88,.3832","24,1544,0,5,0,26,90,82,86,.3916","24,1545,0,5,0,26,90,82,86,.3916","0,0,10,2,0,7,26,37,30,","0,1546,10,2,0,7,25,37,29,","0,0,1547,2,3,7,23,32,27,","0,0,1547,5,3,7,22,31,25,","0,0,83,5,0,21,20,28,23,","0,1548,83,5,0,21,20,28,23,","0,1546,83,5,0,21,20,28,23,","0,0,16,5,0,21,18,27,21,","0,1549,16,5,0,21,18,27,21,","0,0,10,2,0,7,25,36,29,","0,1546,10,2,0,7,25,36,29,","0,0,1547,5,3,7,22,32,26,","0,1546,10,5,0,7,23,31,26,","0,1548,10,5,0,7,22,30,25,","0,1550,1547,5,3,7,20,27,23,","0,0,10,5,0,7,22,33,26,","0,1546,10,5,0,7,22,33,26,","0,1550,1547,5,3,7,20,27,22,","0,0,10,2,3,7,24,36,28,","0,0,1547,5,3,7,21,32,25,","0,0,10,2,3,7,23,34,27,","0,0,10,5,3,7,22,33,26,","0,1551,10,2,3,7,26,35,30,","0,1551,10,5,3,7,25,33,28,","47,1552,10,5,3,7,30,33,31,","17,1551,10,2,3,7,26,35,30,","17,1551,10,5,3,7,25,33,28,","47,1553,10,5,3,7,30,33,31,","17,1551,10,2,3,7,27,36,30,","17,1551,10,5,3,7,25,34,28,","0,0,10,2,0,7,25,37,29,","0,0,10,2,3,7,24,34,27,","0,0,10,2,3,7,23,35,27,","0,0,1547,5,3,7,21,31,25,","0,1554,1547,5,3,7,23,31,26,","47,1555,1547,5,3,7,28,33,30,","17,1554,1547,5,3,7,23,32,26,","17,1554,1547,5,3,7,22,31,25,","47,1553,10,5,3,7,28,31,29,","17,1554,1547,5,3,7,23,31,26,","17,1551,10,2,3,7,24,34,28,","0,1548,10,5,3,7,22,31,25,","0,1556,10,5,3,7,22,31,25,","47,1555,10,5,3,7,30,33,31,","17,1557,10,5,3,7,23,30,26,","17,1557,10,5,3,7,24,31,27,","17,1557,10,5,3,7,23,31,26,","0,1548,372,5,3,7,22,30,25,","0,1548,10,5,3,7,23,31,26,","0,1548,1547,5,3,7,22,29,25,","0,1548,1547,5,3,7,20,30,24,","0,0,10,2,3,7,22,33,26,","0,1558,1547,5,3,7,22,29,25,","17,1558,1547,5,3,7,22,29,25,","0,0,10,2,0,7,23,33,27,","0,1559,10,2,0,7,23,32,26,","0,1560,10,5,3,7,22,30,25,","24,280,0,5,0,26,85,72,79,.4281","24,1528,0,5,0,26,92,79,85,.3944","24,1529,0,25,0,26,118,95,106,.3169","24,1528,0,5,0,26,106,90,98,.3448","17,1561,10,2,3,7,24,32,27,","17,1551,10,5,3,7,23,30,26,","17,1551,10,5,3,7,24,30,26,","17,1561,10,2,3,7,25,32,27,","0,0,1547,2,3,7,22,29,24,","0,0,1547,5,3,7,19,27,22,","0,0,83,5,0,21,19,26,21,","0,0,16,5,0,21,17,23,20,","0,0,10,5,0,7,20,29,23,","0,0,1547,5,3,7,20,27,22,","0,0,1547,5,3,7,21,27,23,","0,0,10,2,3,7,22,29,24,","0,0,1547,5,3,7,20,27,23,","0,0,10,5,3,7,21,28,24,","0,1551,10,2,3,7,23,30,26,","0,1551,10,5,3,7,22,28,24,","0,1554,1547,5,3,7,21,27,24,","47,1552,10,5,3,7,28,28,28,","17,1551,10,2,3,7,23,30,26,","17,1551,10,5,3,7,23,29,25,","17,1554,1547,5,3,7,21,27,23,","17,1551,10,5,3,7,22,28,25,","47,1553,10,5,3,7,28,28,28,","0,0,10,2,3,7,22,26,24,","0,0,10,5,3,7,22,25,23,","0,0,1547,5,3,7,20,25,22,","0,0,10,2,3,7,21,29,24,","0,0,1547,5,3,7,19,26,22,","0,0,10,2,3,7,21,30,25,","0,0,1547,5,3,7,18,26,21,","0,0,1547,5,3,7,19,28,22,","0,1560,10,2,3,7,21,30,25,","0,1560,10,5,3,7,20,28,23,","0,1562,1547,5,3,7,19,27,22,","47,1552,10,5,3,7,26,27,27,","17,1554,1547,5,3,7,20,26,22,","17,1551,10,5,3,7,22,27,24,","17,1554,1547,5,3,7,20,26,23,","47,1553,10,5,3,7,26,27,27,","24,1563,0,25,0,26,122,93,107,.315","24,1564,0,25,0,26,122,93,107,.315","24,1564,0,25,0,26,124,94,108,.31","24,1563,0,25,0,26,112,91,102,.33","24,1565,0,25,0,26,124,94,108,.31","24,1566,0,25,0,26,112,91,102,.33"];
const VARIANT_LISTS: string[] = ["0,1","2","3","4,5,6","4,5,6,7","8,9,6,7","10,11,12,13","10,11,14","15,16,17","18","19","20,21","22,23,24,25","22,23,26,27","26,27","28","29","30","31","32","33,34,35","36,37,38,39,40","36,41,42,43,39,40","44,45,46,47,48,49","44,47,49","50,51,52","53,54,55","56","57,58,59","57,58,60","57,58","61,62","63,61,62","61","64","65,66,67,68","69,70,71,72","69,73,71,72","69,74,75,76","77,75,76","78","79,80","81,82","83,84","85,86,87","88,89,90,91","88,92","93,94,95","96,97,98","99,100,101","102,100,101","103,104,105","106,107,105","108,109,105","86,110,87","111,110,87","112,113,114","115,116,94","117,97,118","119","120","121,122,123,124","125,126,122,124","127,128,129,130","131,132,128,133","134,135","136,137,138,139","137,140,141","142,143,144","145","146,147","146,148,149","150,148,149","151,152,153","123,154,155","156,157,158","159,157,158","160","136,139","141","144","147","148","161,148","162,152","163","158","164,165,166,167","165,166","165,168","169,170","171,172,170","173,172,170","174","175","176","177","178","179","180","181,182","183,184","185","186,187","188,189","190,191","192,193","194,195","196","197,198","199,200,201","202,203,204,205,206","207,203,204","207,208,209","210,211,212","211,212","213","214","215","216,217","218,219","220","221,222,223","224,225,226,227","224,228,229,227","230,231,232","230,233,225,226","234,235,236,237,238,239,240","241,242","243,242","244","245","243","246","247","248","249","250","251","252","253","254","255,256,257","258,259,260,261","262","263,264,262,265","266,267","268,269,266,267","270,269,271,272","270,273,269,274,275","276","277","278","279","280","281","282,283","284,285","286,287","288,287","289,290","290","291","292","293","294","295","296","297","298","299","300","301","302","303","304","305","306","307","308,309","310","311","312","313","314","315","316","317","318,319","320","321","322","323","324","325","318,326,319","320,327,328","320,329,327","321,330,331","322,332,333","334,335,336","337,338,339","338,340","341","342","343","344","345","346","347","348","349","350","351","352","353","354","355","356","357","358","359,360","361,362","357,363","364,365,357,363","366,367","368,369","370","371","372","373","374,375,376,377","378,379,380,381","382,383","382,383,384,385","382,383,384,386","387,388","389,390","391","392","393","394","384","395","396","397","398","399","400,399","401,402","403,404","405","402,406,407,408,409","404,406,410,408,409","411,412,413,414,415,416,417,418,419,420,421","422,423,424,425,426,427,428,429,430,431,432","422,433,434,424,426,435,436,437,438,439,432","422,440,434,424,426","441,423,442,443,426,444,445","446,447,441,440,426,448,449","450,451,441,452,453","450,451,454,441,455,456,453","457,451,458,441,455,456,453","459,457,458,460,461,453","462,459,457,458,460,461,453","463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478","479,464,465,466,467,468,480,481,482,483,484,485,486,487,488,489","479,464,465,490,467,468,491,492,493,494,484,485,486,495,488,489","496,497,491,492,495","496,497","498,499","500,501","502,503","504,505,506,507","508,509,506,510","508,509,511,510","512,513,514,515","512,513,516,517","518,519,520,521,522,523,524,525,526,527,528,529,530,531,532","533,534,535,536,537,538,539,540,541,542,543,544,545,546,547","548,549,550,551,552,536,539,540,541,542,543,544,546,553,547","548,549,550,551,552,536,539,540,541,544,554,555,553,556,557","533,534,535,536,539,558,559,560,561,562,563,564,565,566,557","567,568,569","570,571,572,573,551","570,571,572,573,551,552","574","575,574,576,577,578","579,580,574,581,582,583","579,580,574,584,582,585","586,587,588,589,590,591,592,593,594,595,596,597","586,587,588,589,598,591,599,600,594,601,602,603","604,605,606,607,608,609,610,611,612,613","614,615,616,617,610,611,618","619,614,615,620,617","614,615,621,622","623,624,625,626","627,628,629","630","631,632,633,634","635,636,637,638","639,640,641","642,640,641,643","642,640,644,645","646,647,648,649,650,651,652,653,654,655,656,657,658","659,660,661,662,663,664,665,666,667,655,656,657,668","660,661,669,662,664,652,654,670,671,672","661,669,664,673,674,675","676,677,678","676,679,680,681,682,683","676,684,677,681,685,683","676,684,686,687,688,683","689,690,687,691","692,693,694,695","696,697,698,699,700","701,702","703,704,705","703,704,706,705","703,704,707,705","708,709","710,711,712,713,714,715,716","710,711,712,713,714,715,716,717,718,719","720,721,722,723,724,725,717,718,726,719","720,721,722,723,724,725,718,726,719","727,728","729,730","731","732","733,734","735","736","737,736","738,739","740","740,741","742,741","740,743","737,744","737,745,744","746,747,748","749,746,747","742,750","751,741","752,753,754,755","756,754,755","757,758","759,757,758","760,761,762,763,764","760,765,762,763,764","766,767,768,769","770","771,772","773,774","775,776,755","775,777","778,776","779,762,763,764","765,762,763,764","767,768,769","780,768,769","781","782,783,784,785","786,783,784,785","786,783,784,785,787","788,789","790,788,791,792,793,794","791,793,794","795,796,797","798,799,800,801","798,799,802,800,801","798,799,803,800,801","804","783,784,785","783,784,785,787","805,784,789,787","790,788,791,793,794","795,796","796","806,800,801","807,800,801","808","809,785","809,810,785","811,810","812","813,814,815","816,817,815","796,817,815","818,819,820","821","822,823","821,824","821,825","826,827","826,828,829","830","831,832","833,834","835,836","837,838,839,840","841,842,843,844,845,840","846,847,848,849,850,851,852,853","854,855,856,857,858,859,860,861","862,863,864,858,865,860,866","867,868,869,870,871,872","867,868,869,873,874,875,876,877,878","879,880,881,882,883,884,885,886,887","888,889,890","891,892,893,894,895,896,897,898","899,900,901,902,903,904,905,906","899,907,901,908,903,909,905,910","911,912,913","911,912,913,914,915","916,917,918,919,920,921,922,923","924,925,926,927,928,929,930,931","932,933,934,935,936,937,938,939,940,941,942","943","944","945","946","947,948","949,950","951,952","953,954","955,956,957,958","955,956,957,959","960,961,962,963","964,965,966,962,963","964,967,966,962,963","968,969,970,971,958","968,969,971","972,973,974","975,973,974","976,973,974","977","978,979,977","978,980,977","978,980,981","982,983","984,983","985","986","987","987,988","987,989","990,991,992","993,994","995,996","997,996","998","999","1000,1001,1002","1003,1001,1004","1005,1006,1007,1008","1009,1000","1009","1010,1011,1012,1013,1014,1015,1016","1010,1011,1012,1017,1018,1015,1019,1020","1011,1012,1017,1018,1015,1019,1020","1021,1006,1022,1023,1024,1025","1016","1019,1020","1026","1027,1028,1029,1030,1031,1032","1027,1028,1033,1034,1031,1032","1027,1035,1033,1034,1031,1032,1036,1037","1038,1033,1039,1034,1031,1032,1036,1037","1040,1041,1042,1043,1044,1045","1040,1041,1046,1047,1048,1049","1050,1051,1052,1047,1048,1049,1053,1054","1050,1051,1052,1047,1048,1049,1055,1054","1040,1056,1046,1047,1049,1057,1058","1059,1060,1046,1061,1049,1057,1058","1062,1063,1064","1065,1021,1063,1064","1021,1066,1063,1064","1067,1068,1047,1069","1068,1069","1070,1071,1072,1073,1074,1075","1021,1006,1017,1015,1076,1075","1021,1006,1017,1015,1077,1078","1021,1006,1022,1023,1077,1079","1078","1080,1081","1082,1081","1083,1084","1085,1086,1087,1088,1089","1085,1086,1088,1090","1085,1086,1091,1090,1092","1093,1091,1094","1095,1096","1095,1097","1098,1099,1100","1101,1102,1103,1104,1105,1106","1107,1108,1109,1110,1111,1112","1113,1114","1115,1116","1117,1118","1119,1118","1120,1121","1122,1023","1123,1124","1125,1126,949,1127","1128,1129,1130,1131,1132,1133,1134,1135","1128,1129,1136,1131,1132,1133,1134,1135","1128,1129,1130,1131","1137,1138","1126,1139,1136,1131","1126,1139,1131,1127","990,1140,1141","1142,1140,1143","1144,1140,1141","1145,1146,1136","1147,1148,1149,1136,1131","1150,1151,1148,1152,1153","1150,1151,1154,1153","1150,1151,1155,1130","1150,1151,1155,1136","1156,1157","1158,1159,1160,1161,1162","1158,1159,1163,1162","1164","1165","1166","1167","1168","1169","1012,1170,1171,1172,1173,1174","1012,1175,1171,1176,1177,1174,1178,1179","1012,1175,1022,1176,1177,1174,1178,1180","1012,1175,1181,1182,1183,1184,1178","1012,1175,1185,1186,1183,1184,1187","1021,1188,1189,1186,1190,1184,1178","1021,1188,1189,1186,1190,1184,1187","1021,1191,1189,1186,1190,1184,1178","1189,1186,1190,1184,1187","1192","1193,1194,1195,1196,1197,1198,1199","1193,1194,1195,1196,1200,1201,1202,1203,1204","1193,1194,1205,1196,1200,1201,1202,1203,1204","1206,1205,1207,1196,1200,1202,1208,1203,1204","1206,1205,1207,1196,1200,1202,1208,1203","1206,1209,1207,1196,1210,1202,1208,1203","1211,1212,1213,1214,1215,1216","1217,1218,1219,1220,1221,1222","1223,1214,1220,1221,1222","1218,1224,1220,1221,1222","1225,1226,1227,1228","1229,1227,1228","1230,1227,1231,1228","1230,1231,1232,1233","1234","1235","1236,1237,1238","1239,1237,1238","1239,1238,1240,1241","1239,1237,1238,1241","1242","1243","1243,1244","1245,1246,1247,1248,1249,1250,1251,1252","1253,1245,1254,1248,1255,1256,1257","1253,1258,1259,1254,1260,1255,1261,1257","1262,1258,1263,1264,1265,1266,1257","1267,1268,1269,1270,1271,1114","1272,1273,1269,1270,1271,1114","1274,1275,1276,1277,1278,1279","1274,1275,1276,1280,1278,1279","1281,1280,1278,1279","1281,1280","1281,1277","1282,1283","1284,1285","1286,1287","1288,1289,1290","1291,1289,1292","1293,1294","1295,1296,1297,990,1298","1299,1142,1296","1299,1144,1300","978,1144,1300","1144,1300","1301,1302,1303","1301,1304","1301,1005","1305,1005","1305,1306","1305,1304","1307","1308","1309","1310","1311,1312","1313,1314","1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326","1327,1316,1317,1318,1319,1320,1321,1322,1323,1324,1328,1329","1327,1316,1317,1318,1319,1320,1321,1322,1330,1324,1328,1331","1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354","1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379","1355,1380,1357,1358,1361,1362,1363,1381,1382,1365,1366,1367,1368,1383,1370,1384,1371,1385,1372,1386,1373,1374,1375,1387,1376,1377,1378,1388,1389,1390","1391,1380,1392,1393,1359,1394,1395,1396,1397,1383,1398,1399,1400,1372,1373,1088,1401,1402,1403,1404,1405,1406,1407,1408","1409,1410,1411,1359,1412,1413,1414,1415,1416,1417,1369,1418,1419,1401,1420,1421,1402,1407","1422,1423,1424,1411,1425,1426,1412,1427,1428,1429,1415,1430,1417,1383,1431,1419,1400,1432,1420,1433,1434,1435,1436,1407","1422,1380,1437,1438,1439,1440,1427,1394,1429,1441,1417,1383,1419,1400,1420,1433,1434,1442,1436,1407","1443,1444,1437,1445,1438,1446,1447,1448,1449,1450,1451,1452,1453,1430,1454,1383,1455,1456,1457,1420,1458,1421,1442,1436,1407","1459,1460","1461,1462,1463,1464,1465,1466","1467,1468,1469,1470,1471,1472","1473,1474","1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486","1475,1476,1477,1478,1483,1485","1487,1488,1489,1490,1491,1492,1493,1494","1495,1496,1497","1496,1497","1498,1499","1500,1501,1502","1500,1501,1503","1504,1501,1502","1505","1506,1507,1508,1509","1506,1510,1508,1509","1511,1512,1513,1514,1515,1516","1085,1086,1414,1430,1517,1087,1400,1088,1089","1085,1086,1517,1518,1088,1089","1085,1086,1517,1400,1091,1089","1085,1086,1517,1519,1091,1089","1520,1086,1517,1518,1091,1521","1520,1522,1517,1518,1091,1521","1506,1507,1523,1524","1506,1510,1523,1524","1506,1510,1523,1524,1513,1525","1511,1512,1513,1526,1527,1525","1528,1086,1395,1414,1529,1517,1087,1088,1089","1528,1086,1529,1517,1518,1088,1089","1528,1086,1529,1517,1530,1091,1089","1531,1086,1430,1517,1087,1530,1091","1531,1522,1430,1517,1087,1091","1532,1533,1534","1532,1535,1534","1532,1536","1532,1537,1536","1532,1538,1536","1539,1540,950","1540,950","951,952,1541,1542","1543,954","1496,1544","957,959","960,963","960,970,963","970,958","988,1545","989,1545","1546,1547,1548,1549","1550,1551,1063,1552,1553","1550,1063,1553","1550,1063,1553,1554","1555,1556","1555,1557","1558,1556","1558,1557,950","1559,1560","1557","1550,1553,1561,1562,1563,1564,1565,1566","1550,1567,1553,1561,1562,1568,1564,1569,1570","1550,1567,1553,1561,1554,1564,1570","1550,1063,1553,1561,1554,1571,1564,1572,1573,1570,1574","1550,1063,1553,1561,1554,1571,1564,1572,1573,1570,1574,1575","1550,1551,1063,1552,1553,1562,1563,1566","1550,1551,1063,1552,1553,1562,1568,1570","1550,1551,1063,1553,1554,1570","1550,1063,1553,1554,1571,1576","1577,1578","1579,1580,1581,1582,1583","1584,1585,1586,1587,1588,1589,1590","1591,1592,1593,1594,1595,1589,1596","1597,1598,1599,1600,1601,1602,1603,1604","1605,1606,1607,1608","1124,1606,1607,1608,1609","1124,1606,1607,1608,1609,1610","1611,1200,1607,1608,1610","1611,1200,1612,1613,1614","1559","1615,64","1616,1617,1618","1616","1619","1620","1621,1622","1623,1624,1625,1626,1627,1628","1624,1625,1627,1628","1624,1625,1627,1628,1629,1630","1629,1630","1629","1631,1632","1632","1633,1634,1635","1636","1637,1638","1639","1640,1641","1642,1643,1644,1645,1646,1647,1648","1649,1650,1644,1651,1652,1653,1648,1654","1655,1656,1657,1658,1651,1659,1653,1660,1661,1648,1654","1649,1656,1657,1658,1651,1646,1653,1660,1661,1648,1654","1662,1663,1664,1665,1666,1667,1668,1654","1662,1663,1664,1666,1667,1669,1668,1654","1670,1671","1672,1671","1673,1674,1675","1676,1677","1678,1679","1678","1680,1681","1681","1682,1683,1684,1685,1686","1687,1688,1685,1689,1690","1687,1688,1685,1689,1691","1692,1693,1694","1695,1693,1694","1695,1693,1696","1693,1696","1697,1698,1299,1000,1699","1700,1701,1702,1703,1704,1688","1700,1702,1703,1705,1704,1688","1700,1701,1702,1703,1704,1706","1707,1708,1709","1710,1708,1709","1710,1708,1711","1712,1713,1709","1714,1715,1716","1714,1716,1717","1718,1719,1720","1719,1720","1718,1719","1721,1722,1723,1724","1725,1722,1726,1727","1728,1729,1730,1731","1729,1732,1730,1731","1732,1733,1734","1732,1733,1735","1736,1737","1738,1739,1740,1741,1742,1743,1744","1738,1745,1740,1741,1742,1743,1744","1738,1745,1740,1741,1746,1744,1747","1748,1749,1750,1751","1748,1749,1752,1753,1750,1751","1748,1749,1754,1755,1752,1756,1750,1757,1758,1759","1748,1749,1754,1755,1752,1756,1750,1757,1760,1758","1748,1749,1752,1756,1750,1757,1761","1762,1749,1763,1764,1765","1762,1749,1764,1766,1765,1767","1768,1769","1770,1769","1770,1771,1769,1772","1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786","1787,1788,1789,1790,1791,1775,1776,1792,1793,1794,1795,1796,1797,1798,1781,1799,1784,1800,1801,1802","1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1790,1817,1818,1819,1820,1821,1797,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1802","1803,1804,1805,1807,1808,1838,1810,1812,1839,1840,1816,1790,1841,1817,1818,1820,1822,1842,1824,1843,1844,1825,1827,1845,1829,1830,1846,1847,1848,1802","1849,1805,1850,1808,1838,1810,1818,1851,1824,1843,1844,1852,1829,1853,1854,1846,1802","1855,1810,1856,1816,1857,1858,1859,1860,1861,1862,1863,1825,1830,1864,1802,1865,1866","1810,1867,1816,1857,1858,1868,1860,1861,1862,1863,1825,1830,1864,1802,1865,1866","1810,1867,1869,1870,1857,1871,1872,1868,1860,1873,1863,1825,1830,1864,1874,1802,1875,1866,1876","1877,1851,1878,1879,1880,1881,1882,1883,1884,1876","1877,1851,1878,1879,1880,1881,1882,1883,1884,1885","1877,1851,1878,1825,1880,1881,1882,1883,1884,1885","1886,1887","1888,1889","1890","1891,1890","1892,1893,1894","1892,1895,1893,1894","1896,1897,1898,1899,1894","1900,1901,1902","1900,1903,1904,1905","1903,1904,1905","1903,1904,1906","1907,1908,1909","1910,1911,1912,1913,1914,1915,1916,1917,1918,1919","1920,1921,1922,1923,1924,1925,1926,1927,1918,1919","1920,1921,1922,1928,1918,1929","1930","1931","1932","1933,1934,1935,1936,1937","1938,1939,1940,1941,1942","1938,1943,1940,1941,1942","1938,1940,1944,1941","1945,1677","1946,1947","1946,1948,1949,1950","1946,1948,1951,1950","1952","1953","1954,190","1955,1956,1957","1954,190,1957","1958,1959,1960","1961,1958,1959,1960","1962","1963","1964,1965","1964,1965,1966","1967,1968,1969,1970,1971,1972,1973","1974,1975,1976,1977,1978,1979,1972,1980,1981,1973","1982,1983,1984,1985,1979,1986,1973","1982,1983,1987,1985,1988,1989,1986,1973","1990,1974,1983,1991,1992,1993,1985,1988,1986,1994,1973,1995","1990,1996,1997,1998,1999,2000,2001,2002,1988,2003,2004,2005,1995","2006,1996,2007,1998,1999,2000,2001,2002,1988,2003,2004,2005,1995","2006,1996,2007,1998,1999,2000,2001,2002,1988,2003,2004,2005","2008,2009,2010,2011,2012,2013","2008,2010,2014,2015,2016","2008,2017,2010,2014,2015,2018,2019","2020,2021,2022,2023,2024,2025,2026","2027,2028,2029,2022,2030,2031,2032,2033","2034,2035,2036,2029,2037,2038,2025,2039","2040,2041,2042,2043,2044,2045","2046,2047,2048,2049,2050,2051","2046,2047,2048,2049,2050,2052","2053,2054,2055","2053,2054,2056,2055","2053,2054,2057,2058,2056","2054,2059,2060,2061","2053,2062,2060,2061","2063,2058,2064,2061","2065,2066,2067,2068,1690,2069","2066,2067,2068,1690,2069","1684,2070,2068,1690,2069","2071,2072,2073,2074,2075,2076,2077,2078","2073,2074,2075,2076,2077,2078","2079,2080,2081,2082,2083,2084,2085","2086,2087,2081,2082,2083,2088,2085","2087,2089","2090,2091","2092,2093,2091","2090,2094,2095","2096,2097","2098,2099","2096,2098","2100,2101,2102,2103,2104,2105","2100,2101,2102,2106","2101,2107,2102,2106","1147,1148,1149,1154,1136","1150,1151,1148,1154,1153","1543,2108","1193,1194,1195,1196,1200,1202,1204","1193,1194,1205,1196,1200,1202,1204","1206,1205,1207,1196,1200,1202,1204","1206,1205,1207,1196,1200,1202","1206,1209,1207,1196,1210,2109","1206,1209,1207,1196,1210,1202","1213,1214,1220,2110","1223,2111,1220,2112,2113","1223,1214,2112,2113","1223,1224,1220,2112,2113","2114,2115,2116,2117,2118,2119,2120,2121","2122,2123,2124,2125,2126,2127,2128,2129","2130,2131","1332,1333,1334,1335,1336,2132,1339,1340,1341,1342,2133,2134,1344,2135,2136,2137,2138,1349,1352,1353,1354","2139,1380,2140,1357,1358,1359,1360,1361,1362,1363,2141,1365,1366,1367,1368,1383,2142,1370,2143,1373,2144,1376,1377,1378","2139,1380,2140,1357,1412,1361,1362,2145,2146,1365,1366,1367,1368,1369,2147,2142,1370,2148,1372,1386,1373,2149,2144,2150,1376,1377,1378,1389,1390","2139,1380,1393,1359,1394,1396,1397,1383,1398,1399,1400,1372,1373,1088,1401,1402,1403,1404,2151,1406,1408","1409,1410,1411,1359,2152,1429,1415,1416,1417,2153,1418,1419,1401,1420,1421,2154,1436","2155,1423,1411,1426,1427,2156,1394,1414,1415,2157,1430,1417,1419,1400,1432,2158,1433,1434,2159,1435,2160,1436","1422,1380,1438,2161,2156,1428,1429,2157,1430,1417,1454,1419,1400,2158,1420,1433,1434,2159,1442,1436","1443,2162,2163,1447,2164,2165,1394,2166,1454,2167,1457,1431,2168,2169,2170,1519,2158,1420,2171,1458,2172,2159,1442,1436","2173","1468,1471,1472","1267,1268,1269,1271,1114","1272,1273,1269,1271,1114","1274,1275,2174,2175,2176,1126","2177,2178,2176,1126","2179,2178","2175,2180","2180,2181","1282,2182","1282,2182,2183","2184,1506,2185,1507,2186,2187,1523,1524,2188,2189,2190,2191","2184,2192,1506,1510,2186,2187,1523,1524,2188,2189,2193,2194","2184,2192,1506,1510,2186,2187,1523,1524,2195,1513,1525,2196","2197,2198,1511,1512,2195,1513,1526,1527,1525,2199,2200,2201","1085,2202,1086,2203,1395,1414,2204,1529,1517,1087,2205,2206,1088,1089,2207,2208,2209","1085,2202,1086,2203,1529,1517,2206,1518,1088,1089,2210,2208,2211","1085,2202,1086,2203,1529,1517,2206,1091,1089,2207,2212,2211","1085,2202,1086,2203,1529,1517,2206,1091,1089,2213,2212,2211","1520,2214,1086,2203,1430,1517,1087,2206,1091,2210,2212,2215","1520,2214,1522,2216,1430,1517,1087,2206,1091,2210,2212,2215","1021,2217,2218,2219,2220","1021,2221,2218,2219,2220","2222,2223,2224,2219","2225,2223,2224,2226","2227,2228","2227,2228,2229,2230","2231,2232,2233","2234,2235,2229,2236,2237,2238","2239,2235,2229,2240,2237,2238","2241,2242,2243,2244","2241,2242,2245","2246,2242,2247","2242,2248","2249,2250","2251,2252","2253","2254","2255","2235,2256,2237,2238","2219,2229,2237,2238","2235,2257,2237,2258","2244","2259","2260,2261","2262,2263,2264,2265","2266,2267,2264,2268","2269,2270,2271,2272","2273,2274,2275","2273,2274,2276","2273,2274,2277","2278,2279,2280","2281","2282,2283","2284,2285,2286","2287,2286","2288,2289","2290,2288,2289","2291","2292","2293,2294,2295,2296,2297,2298","2293,2294,2299,2296,2297,2298","2300,2301,2302,2303,2304,2305","2300,2306,2307","2308","2308,2309","2310","2311","2312","2313","2312,2314","2315,2314","2316,2317","2318,2319","2320,2321,2322,2319","2320,2323","2324,2320,2325","2324,2326,2327","2328","2329,2330","2329,2330,2331","2332,2333","2334,2335,2336,2337,2338,2339","2340,2341,2342,2336,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352","2340,2341,2342,2336,2343,2344,2353,2354,2347,2348,2349,2350,2351,2352","2340,2355,2344,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368","2340,2355,2344,2356,2357,2358,2359,2362,2364,2369,2370,2371,2366,2367,2368","2340,2344,2358,2359,2364,2369,2368","2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382","2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383","2384,2385,2386,2380,2383","2387,2388","2389","2390","2391,2392,2393","2391,2394,2395","2391,2396,2395","2397,2398,2399","2397,2400,2399","2401,2402,2403","2401,2400,2404","2405,2406","2407,2408","2409","2410","2411","2412,2413","2413","2414,2415","2416,2417,2409,2418","2416,2417,2409,2419","2416,2417","2416,2417,2420","2421,2414,2422,2423","2424","2425,2426,2427","2428,2429,2430","2428,2431,2430","2432,2418","2433,2413","2434","2434,2435","2436,2437","2438,2439","2440,2441","2442,2441","2442","2443,2444","2445,2446,2447,2448,2449","2450,2451,2452,2453,2454,2449,2455","2450,2451,2452,2453,2454,2456,2457,2458,2455,2459","2450,2451,2452,2453,2454,2460,2461,2462,2455","2463,2464,2465,2466,2453,2460,2461,2462","2467,2468,2469,2470","2467,2468,2469,2470,2471,2472","2473,2474,2469,2471,2472","2475,2476,2477,2478,2479","2475,2480,2477,2478,2479","2481,2482,2477,2478,2479","2483,2484","2485,2484","2233","2231,2232,2486,2233","2487","2488","2489,2490","2489,2490,2491","2492,2493,2494","2492,2495,2494","2496,2497,2498","2499,2500,2501","2502,2503,2504,2505,2506,2507,2508","2502,2503,2509,2510,2506,2507,2508","2511,2512,2513,2514,2515","2516,2512,2517,2514,2518","2512,2519,2520,2521,2522","2523,2524,2525","2526,2527,2528,2529","2526,2527,2530,2528","2531,2532,2533,2534,2479","2535,2536,2537,2538,2539","2535,2540,2541,2542,2538,2543","2544","2545","2546","2547","2548,2549","2548,2550,2551","2552,2553","2554,2555","2556,2557,2558","2559,2560,2561","2562,2563,2564","2565,2566,2564","2567,2568,2564,2569","2567,2570,2571,2572","2573,2574,2575,2576,2577,2578,2579,2580,2581","2582,2583,2584,2585,2586,2576,2587,2578,2580,2581","2588,2589,2590,2591,2592,2593,2594,2595","2588,2596,2597,2598","2599,2600,2601,2602","2603,2604,2605","2603,2604,2606","2607,2608","2607,2609,2608","2610,2611","2612,2611","2469,2613,2614,2615,2616","2617,2618,2619,1961","2617,2620,2621,1961","2622,2623,2624","2622,2624,2625,2626","2622,2627,2624,2626","2628,2629,2630","2622,2628,2629,2630","2631,2628,2630,2632","2633,2634,2635","2636,2637,2638","2639,2640,2641","2642,2643","2644","2645,2644","2646,2647,2648,2649,2650,2651,2652","2648,2650,2651,2653,2652,2654","2650,2655,2656,2657","2655,2658,2656,2657","2659,2660","2661,2662","2661,2663","2664,2665","2666,2667,2668","2666,2669,2668","2670,2666,2671,2668","2672,2673,2674,2675","2672,2673,2676,2675","2677,2678,2679,2680,2681","2677,2678,2679,2680,2682","2677,2678,2679,2680,2681,2683","2681,2683","2684,2685","2686","2687","2688","2689,215,2690,2691,2692,2693,2694,2695","2689,215,2696,2692,2693,2694","2697,215,2696,2692,2698,2699","2696,2692,2698,2699","2700,2701","2702,2703","2704,2705,2692,2706,2707,2708","2704,2705,2692,2706,2709,2710","2692,2706,2709,2710","2711,2712,2713,2714","2715","2700","2716,2717","2718,2717","2719,2720","85,2721","2722,2723","2723","2724,2725","2725,2726","2727,2728","2729,2176","2730,2731","2732,2733","2734,2735","2736,2737","2737,2738","2739,2740","2741,2742","2743,2744","2741,2744","2745","2746","2747,2748","2747,2749,2750,2748","2747,2750,2748,2751","2750,2752,2748,2751","2750,2753","2750,2754","2755,2756","2757,2758","2759","2760","2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773","2774,2775,2763,2764,2765,2766,2767,2768,2769,2771,2772,2773","2776,2777,2774,2775,2763,2764,2765,2766,2767,2768,2769,2771,2772,2773","2776,2777,2774,2775,2763,2764,2765,2766,2767,2768,2769,2771,2772,2773,2778,2779","2776,2777,2774,2775,2763,2764,2765,2766,2780,2781,2782,2783","2776,2777,2763,2764,2765,2766,2784,2785","2786,2787,2788,2789,2784,2785","2790","2791","2792","2793,2794","2795,2796,2797,2798,2799","2795,2796,2800,2801,2802,2803,2798,2799","2795,2796,2800,2801,2798,2799,2804","2800,2801,2805,2806","2807,2808,2809","2810,2811","2812,2796,2810,2811","2812,2796,2801,2813,2814,2815,2810,2811,2816","2812,2796,2801,2813,2810,2811,2816","2801,2813,2817,2818,2819,2810,2816","2820,2821,2809","2822,2823","2824,2825,2826","2824,2827,2825,2828,2826,2829","2824,2830,2826","2831,2832,2833,2834,2835,2836,2837,2838,2839,2840","2831,2832,2841,2834,2835,2842,2837,2839,2843,2844","984,2845,1635,64,2846,2847,2848,2849,2850,2851","984,2845,1635,64,2846,2852,2848,2853,2854,2855","984,2845,1635,64,2846,2852,2848,2854,2855","984,2845,1635,64,2846,2848,2855","1635,2853","2856","2857,2858,2859,2860,2861,2862,2863","2864,2857,2858,2865,2866,2867,2860,2861,2862,2863","2299,2868,2869","2299,2870,2869","2868,2869","2871","1709","2872,2873,2874","2872,2875,2876","2872,2875,2874","2874,2877","2874","2878,2879,1605,1606,1607,2880","1605,1606,1607,1609","2878,2881,1124,1606,1607,1609,2882","2881,1124,1606,1607,1609,2883","1124,1606,1607,1609,2883","1124,1606,2884,2885,1607,2886,1609,2883","2887,2888,2889,2890,2885,2891,2892,1607,2886","2887,2893,2889,2884,2885,1607,2886","2887,2893,2889,2884,2885,2886","2887,2888,2889,2890,2885","2894,2895,2887,2896,2893,2889,2897,2884,2885","2898,2899,2900,2901","2898,2902,2900","2898,2903,2900","2898,2903","2904,2905,2906,2907","2857,2858,2867,2860,2861,2862,2863","2908","2909,2910,2911,1635","2912,2910,2911,1635","2912,2910,1634,2911,1635","2913,2914,1634,1635,2915","2913,2914,2915","2914,2915","2916,2917,2918,2919","2920,2921","2922,2923","2922,2924","2925,2926","2927,2928","2929,2930,2931,2927,2928","2932,2933,2934","2935,2936,2937,2932,2938,2934","2939,2940,2941,2942,2943,2944,2945,2946","2939,2940,2941,2942,2947,2948,2945,2946","2939,2940,2941,2942,2943,2948,2945,2946","2949,2950,2951,2948,2952,2953,2954,2955,2956","2949,2950,2948,2952,2953,2956","2957,2958","2959,2960","2961,2962,2963","2964,2965,2966","2967","2968","2969","2970","2971","2972","2973","2974","2975,2976,2977","2978,2979,2980,2981,2982","2983,2984,2985,2986,2987","2988,2989,2990,2991,2992","2988,2989,2993,2991,2994","2995,2996,2997,2998","2995,2999,3000,3001,3002","3003,3004,2448,3005,3006,3007,3008,3009,3010","3011,3012,3013,3014,3015,3016,3017,3018","3019,3020,3013,3015,3018","3021,2465,3022","3021,3023,3022,3024,3025","3021,3026,3024,3027","3028,3029,3024,3027","2474,3030,3031","3032,3033,3034,3035,3036","3037,2627,3038,3039","3037,2627,3040,3039","2627,3040,3039","3041,2628,2626,2632","3042,2628,2626,2632","3043,3044","3043,2233","3045","3046","3047","3048","3049","3050,3051,3052","3050,3051,3053,3052","3054,3051,3053,3052","3055,3056,3057","3055,3056","2617,3058,3059,3060,3061","2617,3058,3059,3060","2617,3058,3059,3062,3060","3063,3064,3065,3066","3063,3064,3067,3066","3068,3069","3070,3071","3072,3071","3073,3074","3075,3076,1901","3077","2440","3078","3079,3080,3081","3082","3083,3084,3085","3086,3084,3085","3087,3084,3088","3087,3084,3089","3084,3089","2653,3090,2654,3091,3092,3093,3094","2653,3090,2654,3095,3092,3093,3094","3096,2656,3097,3098","3096,2656,3097,3099","3100,3101,2601,3102","3100,3101,3103,3102","3104,2662,3105,3106","3107","3107,3108,3109","3107,3110,3109","3111,3112,3113","3114,3115,3113","3116,3117,3118","3119,3120,3121","3119,3122,3123,3121","3124,3125,3126,3127","3124,3128,3126,3127","3124,3128,3126","3124,3128","3124,3125","3129","3130","3131","3132,3133,3134,3135","3136,3096,3137,3138,3139,3140","3096,3141,3137,3138,3139,3140","3142,3143,3144,3145","3142,3137,3144,3145","2664,3146,3147","2661,3146,3148","2664,2665,3149","3150,3151,3152","3153,3154,3155","63,1006,2219,2229","3156,3157,2235,3158","3159,2553","3159,3160","3161,2240","3161,3162","3163,3164","3163,3164,3165,3166","3167,3163,3165,3166","3167,3163,3168,3169,3166","3170,3163,3168,3169,3166","3171,3172","3173,3174","3175,3176,3177,3178","3179,3180,3181,3182,3183","3184,3185,3186,3187,3181,3188","3189,3176,3177,3190,3191,3188,3192","3193","3194,3195,3196","3194,3197,3198,3196","3194,3199,3198,3196","3194,3200,3196","3201","3201,3202","3203,3202","3204","3205","3206","3207","3208","3209","3210","3211","3212","3213,3214,3215,3216,3217,3218,3219,3220,3221,3222","3223,3224,3215,3216,3217,3219,3220,3221,3222","3225,3226,3223,3224,3227,3228,3229,3230,3217,3219,3231,3232,3233,3234,3235,3236","3225,3237,3238,3224,3239,3240,3229,3230,3241,3219,3231,3232,3233,3242,3234,3235,3236","3223,3224,3229,3243,3244,3230,3231,3232,3233,3245,3234,3235,3236","3223,3224,3246,3231,3232,3233,3245,3234,3235,3236","3246,3247,3231,3232,3233,3248,3249,3234,3235,3236","3246,3247,3248,3250,3249","3251,3247","3252,3253,3254","3255,3256,3253,3254","3257,3256,3258,3259,3253,3254","3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3254","3260,3271,3261,3262,3263,3264,3265,3272,3268,3273,3274","3275,3276,3277,3268,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287","3288,3289,3275,3290,3291,3268,3292,3293,3282,3283,3284,3285,3286,3287","3288,3289,3275,3290,3291,3268,3282,3283,3284,3285,3294,3287","3295","3296","3297","3298,3299","3300,3299","3301,3300,3299","3302,3299,3303","3304,3305,3306,3307","3308","3309","3310","3311,3312","3313,3314,3315,3316,3317,3318","3319,3320,3315,3316,3317,3318","3319,3320,3315,3316,3321,3318","3315,3316,3321,3318","3322","3323","3324","3325","3326","3313,3327,3328,3321","3319,3315,3329,3317","3330,3315,3328,3321","3330,3315,3331,3321","3332,3315,3329,3317","3332,3315,3329,3317,3333","3317,3334","3335","3336","3336,3337","3337,3338","3339","3340","3341","3342","3343,3344,3345,3346","3347,3348","3349,3350","3350","3351","3352,3353","3352,3354","3355","3355,3356","3357","3358","3359","3360","3361,3362,3363","3364,3365,3366","3367,3368,3369","3367,3368,3370,3371","3370,3371","3372,3373","3373","3374,3375","3376,3374","3319,3315,3331,3377,3378","3330,3315,3331,3377,3378","3330,3315,3331,3321,3318","3332,3315,3329,3317,3318","3379","3380,3381","3380,3382,3381,3383","3384,3371","3385,3386","3387","3387,3388","3389,3390","3389,3391,3392","3389,3392","3393,3394","3395,3396,3397,3398","3399,3400,3401,3402","3403,3404,3405,3406,3407,3408","3409,3410","3392","3411,3392","3412","3413","3414,3415","3416,3417","3418,3419","3420,1752,3421","3420,1752,3421,3422","1752,3421","1764,3423","3424,3425,3426,3427,3428","3424,3425,3426,3427,3428,3429","1692,3430,3431","3432,1692,3430,3431","3432,3433,3434","3433,3434","2065,3435,1739","3436,3095,1745,3091","3436,3095,3091,3437","3090,3095,3091,3437","3438,2068,3439","3440,3441,3442,1909","3441,3442,1909,3443,3444","3441,3442,1909,3445,3446","3447,3438,3448,3449","3450,3438,3448,3449","1936,1937,3451,3452","3453,1683,3454,3455","3456,1941,3454,3455","3457","3458","3459","3460,3461,3462,1694","3460,3462,1694","3460,3462,1696","3431","3463","3464","1721,1722,3465,3466","1722,3467,3465,3466","3468,3469,3470","3471,3469,3472","3473,3472,3474","1732,1733","1732,1733,3475","1733","3476","3477","3478,3479,3480,3481,3482,3483","3484,3485,3486,3487,3488,3489,3490,3491,3492","3493,3494,3495,3496,3497,3498,3499,3500,3501","3502,3503,3504,3505,3506,3507,3508,3509,3501","3502,3510,3504,3511,3512,3507,3509,3501","3513,3514,3515,3516,3517,3518","3519,3520,3514,3521,3515,3516,3517,3518,3522,3523","3524,3525,3526","3524,3525,3527,3528,3529,3530,3526,3531,3532","3533,3534,3535,3527,3528,3526,3531","3536,3534,3535,3537,3538,3526,3531","3539,3540","3541,3540,3542","3541,3540,3543","3541,3544,3545","3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556","3557,3546,3558,3548,3549,3550,3551,3559,3560,3556,3561,3562","3557,3546,3558,3563,3564,3565,3551,3559,3560,3556,3561,3562","3546,3566,3567,3563,3564,3565,3551,3559,3560,3556,3561,3562","3568,3569,3570,3571,3572,3573","3574,3575,3576,3577,3578,3579,3571,3572,3573,3554,3555,3556","3580,3581,3582,3583,3584,3585,3586,3587,3588,3554,3555,3589","3580,3581,3582,3583,3584,3585,3586,3587,3588,3590,3554,3555","3580,3581,3582,3591,3592,3593,3586,3587,3588,3590,3554,3555","3594,3595,3596,3597,3598,3599","3600,3601,3602,3603,3599","3604","3605","3606,3607,3608,3609,3610,3611,3612","3613,3614,3615,3616,3617,3618","3619,3620,3614,3621,3615,3616,3617,3622,3618,3623","3624,3620,3614,3621,3615,3616,3617,3625","3626,3627,3628,3629,3630","3626,3627,3628,3631,3630","3626,3627,3628,3632,3630","3627,3633,3628,3634,3630","3633,3628,3634,3630","3635","3635,3636","3637,3638","3639,3640","3641,3642,3643,3644","3645,3641,3646,3643,3644,3647","3645,3641,3646,3643,3644,3622,3648,3649","3650,3651,3646,3652","3650,3651,3653,3646,3654,3652","3655,3656,3646,3652,3657","3655,3658,3646,3659,3657","3660,3651,3646,3661,3659","3662,3663,3664","3665,3662","3666,3667,3668,3669,3670,3671,3672","3673","3674,3675,3676","3677,3675,3676","3678,3679,3680","3681,3682,3680,3683","3684,3685,3686,3683","3684,3687,3685,3683","3688,3689","3690","3691,3692","3693","3694,3695,3693","3694,3693","3696","3697","3698","3699,3691,3692","3699,3692","3700","3701","3702","3703","3704,3703","3705,3706","3707,3708,3709","3710,3711","3712,3713","3713","3714,3715","3716,3717,3718,3719","3720,3721,3722,3723","3724,3725,3726,3723","3673,3727","3728,3729,3730","3728,3729,3731","3679,3732,3730","3677,3680,3683","3733,3686,3734,3683","3687,3733,3734,3683","3735,3736","3737,3736","3737,3736,3738,3739,3740","3737,3736,3738,3740,3741","3738,3739,3740","3738,3740,3741","3740,3741","3742,3741","3743,3741","3744,3745,3746","3747,3748","3749,3750,3751,3752","3749,3750,3751,3752,3753,3754","3750,3752,3754","3750,3752,3753,3754","3752,3754","3755,3752,3756,3754","3757,3755,3756,3758,3754","3759,3760,3756,3758,3754","3759,3752,3756","3755,3756","3760,3756","3752,3756","3759","3761,3762,3763","3764,3765,3766","3767,3768","3767,3769","3769","3770,3771,3762","3772","3773","3774","3775,3776","3776","3777,3778","3779,3780","3781,3782,3783,3784,3785,3786,3787,3788,3789","3790,3791,3792,3793,3794,3795,3796,3797","3798,3799,3793,3794,3795,3796,3797","3800,3795,3801,3802,3803","3804,3800,3805,3802,3806,3807,3808,3809","3791,3804,3810,3811,3812,3806,3809","3813,3810,3811,3812,3806,3809","3794,3814,3805,3815,3816,3806,3809","3817,3818,3819","3820,3821,3822","3821,3823,3824","3821,3824","3825,3826","3825,3826,3827","3828,3829,3830","3831,3826,3832","3833","3834,3833","3835,3836,3837,3838,3839,3840","3835,3841,3837,3842,3843,3844,3845,3840","3835,3841,3842,3843,3844,3839,3840,3846","3847,3848,3849,3850,3839,3851,3852,3853","3854,3855","3854,3856,3857","3854,3858,3859,3860","3854,3861,3862,3863","3864","3865,3866","3867,3868","3869,3870","3871,3869,3870,3872,3873","3871,3869,3870","3874","3875,3876,3877,3878,3879","3880,3876,3881,3882,3883,3884,3885,3886,3887,3888,3889,3890,3891,3892,3893","3894,3895,3883,3896,3897,3898,3899,3887,3900,3889,3901,3890,3891,3892,3893","3902,3903,3904,3905,3906,3907,3908,3909,3910,3911,3912,3913,3914,3915,3916","3917,3918,3919,3905,3906,3907,3908,3909,3910,3911,3912,3913,3914,3915,3916","3920,3921,3922,3923,3881,3924,3925,3908,3926,3927,3928,3929,3914,3930,3916","3931,3905,3932,3933,3934,3935","3936,3931,3905,3907,3937,3938,3939,3940","3941,3942","3943,3944,3945","3946,3942,3947","3941,3944,3948,3949","3941,3944,3948","3950,3951,3952,3953","3954,3955,3956,3953","3957,3951,3952,3953","3958,3959,3960,3961","3962,3963,3964,3961","3965,3966,3967,3968","3969","3970,3971,3972","3973,3974,3975","3973,3976,3975","3977,3978,3979,3980,3981","3982,3978,3979,3980,3981,3983","3984,3985,3986,3987,3988","3989,3986,3988","3990,3991,3992","3993,3994,3995","3996","3997","3998,3999,4000,4001,4002,4003,4004,4005,4006,4007,4008,4009,4010,4011,4012,4013","4014,4015,4002,4003,4004,4016,4017,4009,4010","4014,4018,4019,4020,4021,4022,4023,4024,4017,4025,4026","4027,4018,4028,4029,4030,4031,4032,4033,4034,4035","4036,4037,4028,4029,4030,4031,4032,4033,4038,4039","4037,4040,4041,4042","4043,4044","4043,4045,4046,4047","4048,4049,4050","4051,4052,4053,4054,4055,4056,4057,4058,4059","4060,4061,4062,4063,4064,4065,4066,4067,4068","4069,4061,4070,4071,4072,4073,4074,4075,4076","4077,4078,4079","4080,4077,4078,4079,4081","4080,4077,4078,4079,4082,4083","4084,4085","4086,4087,4088","4089,4090,4091,4092,4093,4094,4095,4096","4097,4098,4099,4100,4101,4102,4103,4104","4105,4106,4107,4108,4103,4104","4109,4110,4111","4112,4113,4114,4115","4116,4117,4118,4119,4120,4121,4122,4123,4124","4125,4126,4127,4128,4129,4130,4131,4132","4133,4134,4127,4135,4136,4137","4138,4139,4140","4138,4139,4140,4141","4142,4139,4140,4143","4144,4145","4146,4147","4148,4147","4147,4149,4150","4147,4149,4151","4152","4153,4154","4155,4156,4157","4158,4159,4160,4161","4162,4163,4164,4161","4165,4166","4167,4168,4169,4170","4171,4172,4173,4174","4171,4172,4175,4176","4177,4178,4179","4180,4181,4179","4180,4181,4182","4183,4184","4185,4186,4187","4188,4189,4190","4188,4189,4191","4192,4193,4194","4192,4195,4194","4192,4195,4196","4197,4198","4199,4197,4200,4201,4202","4199,4197,4200,4201,4202,4203,4204,4205","4206,4207,4208,4209,4210,4211,4204,4212","4213,4197,4214,4215,4216,4217,4218,4219","4220,4221,4222,4223,4202,4224,4225,4226","4227,4207,4228,4229,4230","4231,4232","4233,4234","4235,4236,4237,4238,4239","4240,4241,4234,4242,4238,4239,4243,4244","4240,4245,4234,4246,4247","4248,4249,4250,4251,4252,4253,4254,4255,4256,4257","4258,4259,4250,4260,4253,4254,4255,4256,4257","4250,4261,4262,4253,4254,4255,4263,4264","4265,4261,4266,4255,4263,4267","4268,4269","4268,4270","4268,4271","4272,4273","4274,4275","4276,4277,4278,4279,4280,4281","4282,4283,4278,4284,4285,4286","4282,4287,4288,4284,4289,4290","4291,4292,4293,4294,4295,4296,4285,4286","4297,4298,4299,4300,4301,4294,4295,4296,4302,4303","4297,4299,4300,4301,4294,4295,4304,4305,4290","4306,4307,4308","4306,4309,4310","4311,4309,4310","4312,4313","4314,4313,4315,4316","4317,4318,4319,4320","4321,4318,4322,4323","4324,4325,4326,4327","4328,4329,4320,4330","4328,4331,4326,4330","4332","4333,4334,4335","4336","4336,4337","4336,4337,4338","4339,4340","4341,4342,4339,4340","4343,4344,4345,4346","4347","4348","4349","4350,4351,4352,4353,4354,4355,4356,4357","4358,4359,4360,4361,4353,4354,4362,4363,4364,4365,4366","4367,4368,4369,4370,4371,4372,4373,4374,4375,4376,4377,4378,4363,4379","4367,4368,4370,4371,4372,4373,4380,4374,4375,4376,4377,4378,4363,4379","4367,4368,4370,4381,4382,4383,4380,4384,4385,4386,4363,4379","4387,4388,4389,4390","4391","4392","4393","4394,4395,4396","4397,4398,4399","4400,4401,4398,4402","4403,4404,4405","4403,4401,4406,4407,4408","4409,4406,4410","4411,4412,4413,4414","4415,4416,4412,4417","4415,4416,4418","4419,4416","4420,4421","4422,4423","4422,4424","4420,4421,4425","4426","4427","4428,4429","4428","4430,4431","4432,4431","4433,4434,4435","4436,4437,4438,4439","4437,4438,4439","4438,4439","4440,4441,4442,4443,4444","4440,4441,4442","4445,4446,4447,4448","4445,4449,4447,4448","4450,4449,4447,4448","4450,4449","4451,4452,4453,4454,4455,4456,4457,4458","4451,4452,4453,4454,4455,4456,4457,4459","4451,4452,4453,4454,4460,4461,4456,4458","4451,4452,4453,4454,4460,4461,4458","4452,4454,4460,4461","4462,4452,4463,4454,4460,4461","4462,4452,4463,4454,4460","4462,4463,4454,4460","4454,4460","4464,4465,4466","4467","4468","4469,4470,4471","4472,4473,4470,4471","4472,4470,4474","4474","4475,4476,4477,4478,4479,4480,4481","4475,4476,4482,4478,4483,4484,4485","4486,4487,4488,4483,4484,4485","4486,4489,4488,4490,4484","4491,4492,4493","4491,4492,4494","4495,4492,4494","4496,4497,4498,4499,4500","4496,4501,4502,4503,4504,4500","4496,4501,4502,4498,4505,4499","4495,4506,4507,4505","4495,4506,4508","4509,4510","4511,4512","4513,4514","2739,2740,4515","4516,4517,4518,4519,4520,4521","4516,4517,4522,4519,4523,4521,4524","4525,4526","4525,4527","4528,4529,4525,4527,4530,4531","4528,4529,4532","4533,4527,4534","4535","4536","4537,4538,4539,4540,4541","4538,4542,4543,4541","4544","4545,4546,4547","4546,4547","4548,4549","4550","4551","4552,4553,4554","4555,4556,4554","4557,4558","4559,4560,4561","4562","4563","4564","4565,4566","4567,4568","4568,4569","4568,4570","1149,4571","1149","4572,4573","4574","4575,4576,4577","4575,4578,4577","4579,4580,4581","4579,2416,4582,4583","4579,2416,4581,4583","4584,4585,4581,4583","4586","4587,4588","4589,4590,4591,4592","4589,4588","4593,4594,4595,4596,4597,4598,4599,4600","4594,4601,4602,4603","4594,4601,4602,4603,4604","4605,4602,4604","4606,4607","4608,4609","4610,4611","4612,4611","4608,4611","4613,4614,4615","4614,4615,4616,4617,4618","4614,4615,4616,4618","3026,4619","2465,4620","4621,4622,4623","4624,4625,4626","4627,4628,4629","4627,4630,4631","4627,4630,4632","4633,4634,4635","4636,4637,4638","4636,4637","4639,1904","4640,4641","4640,4641,4642","4643","4644,4645","4644,4646,4647,4648","4649,4650,4651,4652,4653","4654,4655,4656,4657,4658","4659,4660,4661,4662,4663,4664,4665","4666,4667,4668,4669,4670","4671,4672","4673,4674,4675","4676,4677","4678,4679,4680,4681,4682,4683,4684,4685,4686,4687,4688,4689,4690,4691,4692,4693,4694,4695,4696,4697","4678,4679,4680,4681,4682,4683,4698,4685,4686,4699,4700,4689,4701,4691,4702,4703,4704,4705,4706,4707,4708","4678,4679,4682,4698,4685,4699,4688,4689,4690,4691,4694,4696,4708,4709","4710,4711,4712,4713,4714,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,4725,4726,4727,4728,4729,4730,4731,4732,4733,4734,4735,4736,4737,4738,4739","4740,4741,4742,4743,4744,4745,4746,4747,4748,4749,4750,4751,4752,4753,4754,4755,4756,4757,4758,4759,4760,4761,4762,4763,4764,4765,4766,4767,4768,4769,4770,4771,4772,4773","4740,4741,4742,4743,4744,4745,4746,4747,4748,4749,4750,4751,4752,4753,4754,4755,4756,4757,4758,4759,4760,4761,4774,4762,4763,4764,4765,4766,4767,4768,4769,4770,4771,4772,4773,4775,4776,4777,4778,4779,4780","4740,4741,4742,4743,4744,4745,4746,4747,4748,4749,4750,4751,4752,4753,4754,4755,4756,4757,4758,4759,4760,4761,4774,4762,4763,4764,4765,4766,4767,4768,4769,4770,4771,4772,4773,4775,4781,4777,4778,4779,4782,4780,4783","4784,4785,4786,4787,4788,4789,4790,4791","4792,4784,4785,4793,4794,4795,4796,4797,4791,4798,4799,4800,4801,4802,4803","4792,4784,4785,4793,4794,4795,4804,4805,4796,4797,4791,4798,4806,4807,4808,4809,4810,4811,4800,4801,4802,4803,4812,4813","4792,4784,4785,4793,4794,4795,4804,4805,4796,4797,4814,4791,4798,4806,4807,4808,4809,4810,4815,4811,4816,4800,4801,4802,4803,4817,4812,4813","4792,4784,4785,4793,4794,4795,4804,4805,4796,4797,4814,4791,4798,4806,4807,4808,4809,4810,4815,4811,4818,4817,4819,4820,4821,4822,4823,4824,4825,4826","4827,4828,4829,4830,4831,4832,4833,4834,4835,4836,4837,4818,4821,4822,4823","4827,4828,4838,4839,4829,4830,4831,4832,4840,4833,4834,4835,4836,4837,4841,4842,4843,4844","4845,4846,4847,4848,4849,4850,4851","4852,4853,4854,4855","4852,4853,4854,4856,4855,4857","4858,4859,4860,4861,4862,4863","4864,4865,4866,4867,4868,4869,4870","4865,4871,4872,4873,4874,4875,4869","4876,4877,4878,4879","4880,4877,4881,4882,4883,4884,4885,4886,4887,4879","4880,4877,4881,4882,4883,4884,4888,4889,4890,4891,4887,4879","4892,4893,4894,4895,4896,4897,4890,4891,4898,4899,4900","4894,4901,4888,4889,4896,4897,4890,4891,4898,4902,4900","4903,4904,4905,4906","4907,4908,4909,4910,4911,4912,4903,4904,4913,4914,4915,4916,4917","4903,4904,4913,4914,4915,4916,4917","4918,4919,4920,4921,4922,4923,4924,4925,4926,4927,4928,4929","4845,4846,4847,4848,4849,4850,4930","4931,4932","4933,4934,4931,4935,4932","4936,4937","4936,4937,4938,4939","4936,4940,4938,4941","4942,4938,4943","4942,4944,4938,4943","4945,4946","4947,4945,4948,4946","4949,4950,4951,4952,4953,4954,4955","4956,4957,4958,4959,4960,4961,4962,4963,4964,4965,4966","4967,4968,4969,4970,4971,4972,4973","4967,4968,4974,4969,4970,4971,4975,4976,4977,4978,4979,4980,4981,4972,4973,4982","4983,4984,4985,4986,4987,4988,4989,4990,4991,4972,4973,4992,4993,4994,4995,4982,4996,4997","4983,4984,4985,4986,4987,4988,4989,4990,4991,4998,4973,4992,4993,4994,4995,4982,4996,4997","4999,5000,5001,5002,5003,5004,5005,5006,5007,5008,5009,5010,5011,5012,5013,5014,5015,5016,5017,5018,5019","5020,5021,5005,5006,5007,5008,5009,5010,5011,5022,5015,5016,5023","5001,5024,5005,5006,5007,5008,5009,5010,5011,5014,5015,5016,5017,5018,5019","5025,5026","5025,5026,5027,5028,5029","5030,5031,5032","5033,5034,5035,5036,5037,5038,5039,5040,5041,5042","5043,5044,5033,5045,5035,5036,5037,5038,5039,5046,5041,5042","5043,5047,5048,5049,5050,5051,5052,5053,5054,5055,5056,5057","5043,5047,5058,5059,5050,5051,5060,5053,5061,5055,5056,5057","5062,5063,5064,5065,5066,5067,5068,5069,5070,5071,5072,5073,5074,5075,5076,5077,5078,5079","5080,5081,5065,5082,5067,5068,5083,5069,5070,5071,5072,5073,5074,5075,5076,5077,5078,5079","5084,5085,5086,5087,5088,5089,5090,5091,5092,5093","5085,5094,5088,5089,5090,5091,5093","5085,5094,5088,5089,5090,5091,5095","5096,5097,5098,5099,5090,5091,5100,5101","5102,5103,5104,5105,5090,5091,5100,5101","5102,5106,5103,5104,5105,5090,5091,5100,5101,5107","5102,5106,5103,5104,5105,5090,5091,5100,5108,5107","5103,5104,5105,5090,5091,5109,5108,5107","5104,5105,5109,5108,5107","5110,5111,5112,5113","5110,5114,5112,5113,5115","5116,5117,5118,5119,5120","5116,5117,5118,5121,5122","5116,5117,5118,5121,5119","5116,5117,5118","5117,5118,5123,5124,5125","5126","5127","5128,5129,5130,5131,5132,5133,5134,5135,5136,5137","5138,5139,5140,5141,5142,5143,5144,5145,5146,5147,5148,5149,5150,5151,5152,5153,5154,5155,5156,5157,5158,5159,5160,5161","5162,5163,5164,5165,5166,5167,5168,5169,5170,5171,5172,5173,5174,5175,5176,5177,5178,5179,5180,5181,5182,5183","5162,5163,5164,5165,5166,5167,5168,5169,5170,5171,5172,5173,5174,5175,5176,5177,5178,5179,5184,5180,5181,5182,5185,5183,5186","5187","5128,5129,5188,5189,5190,5133,5136","5191,5192,5140,5141,5142,5143,5144,5145,5193,5194,5147,5149,5150,5195,5151,5196,5154,5155,5156,5157,5158,5159,5160,5197","5198,5199,5162,5163,5164,5167,5168,5169,5170,5171,5172,5173,5174,5175,5176,5177,5178,5179,5180,5181,5182,5183","5198,5199,5162,5163,5164,5167,5168,5169,5170,5171,5172,5173,5174,5175,5176,5177,5178,5179,5184,5180,5181,5182,5185,5183,5186","5200,5201,5202,5203","5204,5205,5206,5207","5208,5209,5206,5210","5211,5212","5213,3778","5214,4615","5215","5216,5217","5216,5218","5219,5220","5221,5220","5222,5212","5222,5212,5223","5224,5225","5226,5227","5228,5229","5230,5231","5232,5233","2533,5234,5233","4598,5235,5236","5237,5235,5236","4598,5238","5239","5240","5241,5242,5243","5244,5243,5245","5246,5243,5245","4598","4598,5247","4598,5248,5247","4598,5248,5249","5250","5251,5252,5253,5254,5255,5256,5257,5258","5251,5259,5253,5254,5255,5256,5257,5258","5260,5259,5253,5254,5261,5256,5257,5258","5262,5259,5253,5254,5261,5256,5258","5263,4598","4598,5230","5264,5265,5266,5267,5268,5269","5270,5271,5272,5273,5274,5275,5276,5277","5278,5279","5280,5281","5280,5282","5283,5284,5285,5286","5287,5284,5285,5286","5288,5289","4598,5290","4598,5290,5291","5246,5292,5293","5294,5295,5296","5297,5298","5299,5300","5301,5302","5303,5304","5305,5306,5307","5308,5309,5310","5311,5309,5312,5313","5311,5309,5312","5311,5309,5314","5308,5309,5315","5316,5317","5316,5318","5319,5320,5321","5320,5322,5321","5323","5324,5325,5326,5327","5328,5329,5324,5325,5326,5327","5330,5329,5324,5325,5331,5332,5333,5334","5335,5336,5337","5338,5339,5337","5340,5341,5342,5343,5344","5340,5345,5346,5347","5348,5349,5350,5351,5352","5353,5354,5355,5356,5357,5358,5359,5360,5361,5362,5363,5364,5365","5353,5366,5354,5367,5358,5359,5360,5368","5369,5370,5371,5372","5373,5374,5375,5369,5370,5372,5376","5377,5373,5374,5375,5376","5378,5379,5380,5381","5382,5383,5384","5382","5385,5386,5387","5388,5389,5390","5388,5391,5392","5393,5394,5395,5396,5397","5393,5394,5395,5396,5398,5397","5399,5400,5401","5402,5399,5400,5401,5403","5404,5405,5402,5406,5403","5407,5408,5409","5410,5411,5412","5413,5414,5415","5416,5417,5418","5419,5420","5421,5422,5423","5424,5425,5426","5427,5428,5429,5426","5428,5429,5426","5430,5431,5432,5433,5434","5435,5436,5437","5438,5439,5440,5441,5442,5443","5444,5445,5446","5447,5448,5449","5450,5451,5452","5453,5454","5455","5456,5457","5458","5459,5460","2629,5459,5460,5461","5462","5463,5464","5465","5466,5467","5468,5469","5470,5458","5471,5472,5473,5474,5475","5471,5472,5476,5477,5478,5474,5475,5479","5472,5476,5477,5478,5474,5475,5479","5480,5481","5480,5482","5483,5484","5483,5485","5486,5487,5488,5489,5490","5491,5492,5489,5493,5494","5495,5496,4614,5214,5497","5495,5498,5499,5500,5501,4615,5502","5503,5495,5504,5498,5499,5500,5505,4615","5506,2476,5507,5508,5504,5509,5510,5505","5511,2476,5512,5507,5508,5513,5509,5510,5514,5505","5506,2476,5512,5507,5508,5504,5509,5510,5514,5515","5516,5506,2476,5504,5517","5518,5506,5519,5520,5504,5517,5521","5522,5506,5523,5524,5525,5504,5517,5521","5526","5527,5528,5529,5530","5531,5532,5533,5534","5527,5528,5535,5536","5537,5538","5537,5539","5540","5541","5542,5543","5544","5545,5225","5546,5547","5548","5549,5550","5551,5552,5553","5551,5554,5555","5556,5557,5558,5559","5560,5561,5562,5563","5560,5561,5563","5564,5565,5566","5567,5568,5569,5570,5571","5567,5568,5569,5570,5572","5573,5574,5575","5576,5577,5578","5577","5579,5580","5581,5582","5583,5584,5585","5584,5585","5586","5587","5588","5589,5590","5589,5590,5591","5589,5590,5591,5592","5589,5590,5593","5594,5595,5596,5597","5594,5598,5596,5599","5600","5601","5602","5603,5604,5605,5606","5607,5608,5609","5610,5611,5612,5609,5613","5610,5611,5612,5609,5614","5610,5611,5612,5609","5615","5616","5616,5617","5618,5617","5618,5619,5617","5620,5621,5622,5623,5624","5625,5626,5627","5625,5627,5628","5625,5627","5629,5630","5629,5631,5630,5632","5633,1742","5634,2557","5635,2557","5636,5637","5636,5638","5639,5640,5641,5642,5643,5644","5639,5640,5645,5642,5646,5647","5648,5640,5641,5649,5646,5647","5648,5640,5641,5649,5650,5646,5647,5651","5648,5640,5641,5649,5646,5652","5653,5654,5655,5656,5657,5658","5659,5660","5660","5661,5662,5663,5664,5626,5665","5662,5666,5663,5664,5626,5665","5662,5666,5664,5626,5627","5664,5627","5667,5668","5669,5670","5667,5671,5670,5672","5667,5673,5668,5674","5675,5630,5676","5675,5677,5630,5632,5676,5678","5675,5679,5630,5680,5681,5676","5682","5683,5684","5685,5686,5683,5684","3779,3780,5684","5687,5688,5689,5690,5691,5692,5693,5694","5695,5696,5299,5697","5695,5698,5299,5699","5695,5700,5701,5702,5703","5704","5705","5706,5707","5708,5709","5710,5711","5712","5713,5714","5715,5716","5717,5718","137,5719","89,5720","5719","5721,5722,5723","5724,5725,5723","5726,5727,5728,5729,5730,5731,5732","5733,5734,5735,5727,5736,5729,5737,5738","5739,5740,5734,5735,5741,5742,5743,5723","5739,5740,5734,5735,5741,5744,5742,5743","2597,5745,5746,5747,5748,5749","5750,5724,5751,5752,5753,5754","2597,5745,5755,5756,5757,5748","5758,5759,5760,5761,5762,5763","5758,5759,5760,5761,5764","5765,5766,5767,5768","5765,5766","5769,5770","5771","5772","5773","5772,5774","5775,5776","69","5777,5778,5779,5780,5781","5777,5778,5782,5780,5783,5784,5785,5786,5781,5787","5788,5789,5790,5791,5792,5783,5786,5793,5794,5795,5796,5797","5798,5799,5800,5801,5802,5786,5794,5795,5796,5797","5803,5804,5801","5805,5806,5807,5808","5782,5809,5810","5811,5812,5809,5810","5813,5814,5815","5807,5814","5816","5817","5818,5819","5820,5821,5822,5823,5824","5825,5826,5827,5828","5829,5830,5831,5832,5833,5834","5835,5836,5837,5838,5839,5840","5835,5836,5841,5842,5839,5840","5843,5844","5845,5846,5847,5848","5845,1264,5847,5848","5845,1264,5758,5848","5849,5850","5849,5851","5852,5853,5854","5855,5856,5857","5855,5858,5859","5858,5859","5860,5859","5861,5859","5862","5863,5864","5865,5864","5866,1144","5866","5867","5868","5869,5870","5869,5871","5869,5872","5869,5873","5874,5875","5876,5877","5878,5879,5880,5881","1692,5882","1692,5883","5884,5885","1954,5886,5887","5888,1954,5886,5887","5888,1954,5886,5889","5890,5891,5892","5890,5891,5892,5893","2881,5894","5894","5895","5896,5897","5898,5899","5900,5901,5902,5903","5904,5905,5906,5907","5908,5909","5910,5911,5912,5913","5914,5915,5916,5917,5918,5919","5920,5921,5922,5923,5924,5925,5926,5927,5928","5929,5930,5931,1709,5932,5933,5934","5929,5930,5931,5935,5936,5933,5937","5938,5939","5940,5939","5940,5941,5939","5942,5943","5944,5945,5946","5947,5948,5949","5950","5940,5923","5951,1028,5923","5952,1035,5953","5953","5939","5954","5955,5956","5957","5958,5959","5960","5950,5923,5924,5925,5927,5928","5929,5931,1709,5933,5934","5929,5931,5935,5933,5937","5938,5953,5961","5940,5961","5962","5963,5964","5965","5947,5965","5966","5967","5951,5968,5923,5969","5952,5953,5961,5970","5971,5953,5970","5971,5939,5970","5972","5973","5974,58","5974,1011","1961,1011","5975,5976","5977","5978","5979,5980","5981,5982","5983","5982","5984,5982","1954,5985,5986,5987,5988","1954,5989,5990","61,5991","5992,2221,5986","5992,5993,2221","5715,5994,5993","5995,5996,5997","5998,5999,6000,6001","5998,6002","6003,5982","1954,5987","6004,6005,6006","5715,61,5993","6007,2221,6008","6009,2221,6010","6009,2223,6011","6012,6013,6014","6015,6002,6016","6015,6017,6018","6019,5982,6018","6019,6017,6018","6020,6021","6022,6023","6024,6025"];
const VARIANT_INDEX: Record<string, string> = {"Acura|ADX":"0:2025,2026","Acura|ILX":"1:2016,2017,2018;2:2019,2020,2021,2022","Acura|Integra":"3:2023;4:2024,2025;5:2026","Acura|MDX":"6:2016,2017,2018;7:2019,2020;8:2022,2023,2024,2025,2026","Acura|MDX (hybrid)":"9:2017,2018,2019,2020","Acura|NSX (hybrid)":"10:2017,2018,2019,2020,2021,2022","Acura|RDX":"11:2016,2017,2018;12:2019;13:2020,2021,2022,2023;14:2024,2025,2026","Acura|RLX":"15:2016,2017;16:2018,2019,2020","Acura|RLX (hybrid)":"17:2016;18:2017;19:2018,2019,2020","Acura|TLX":"20:2016,2017;21:2018;22:2019,2020;23:2021,2022,2023;24:2024,2025","Acura|ZDX":"25:2024;26:2026","Alfa Romeo|4C":"27:2016,2017,2018,2019,2020","Alfa Romeo|Giulia":"28:2017,2018,2019;29:2020,2021,2022,2023,2024;30:2025,2026","Alfa Romeo|Stelvio":"31:2018;32:2019,2020,2021,2022,2023,2024;33:2025,2026","Alfa Romeo|Tonale":"34:2025,2026","Audi|A3":"35:2016;36:2017;37:2018;38:2019;39:2020;40:2025,2026","Audi|A3 (hybrid)":"41:2022;42:2023;43:2024","Audi|A4":"44:2016;45:2017;46:2018;47:2019;48:2020","Audi|A4 (hybrid)":"49:2021;50:2022;51:2023;52:2024;53:2025","Audi|A5":"54:2016;55:2017;56:2018;57:2019;58:2020;59:2025;60:2026","Audi|A5 (hybrid)":"61:2021;62:2022;63:2023;64:2024;65:2025","Audi|A6":"66:2016;67:2017;68:2018;69:2026","Audi|A6 (hybrid)":"70:2019;71:2020;72:2021;73:2022;74:2023;75:2024;76:2025;77:2026","Audi|A7":"78:2016;79:2017;80:2018","Audi|A7 (hybrid)":"81:2019;82:2020;83:2021;84:2022;85:2023;86:2024,2025","Audi|A8":"87:2016;88:2017;89:2018","Audi|A8 (hybrid)":"90:2019;91:2020;92:2021;93:2022;94:2023;95:2024;96:2025;97:2026","Audi|Allroad":"98:2016;99:2018","Audi|Q3":"100:2016;101:2017,2018;102:2019,2020;103:2021;104:2022;105:2023;106:2024;107:2025;108:2026","Audi|Q4 e-tron":"109:2022;110:2023;111:2024;112:2025;113:2026","Audi|Q5":"114:2016;115:2017;116:2018;117:2019;118:2020;119:2025;120:2026","Audi|Q5 (hybrid)":"121:2016;122:2021;123:2022;124:2023;125:2024;126:2025","Audi|Q6 e-tron":"127:2025","Audi|Q7":"128:2017;129:2018,2019;130:2020,2021;131:2022;132:2023;133:2024;134:2025,2026","Audi|Q7 (hybrid)":"135:2020;136:2021,2025;137:2022,2026;138:2023;139:2024","Audi|Q8 (hybrid)":"140:2019;135:2020;136:2021,2023;137:2022;141:2024,2025,2026","Audi|Q8 e-tron":"142:2024;143:2025","Audi|R8":"144:2017;145:2018;146:2020;147:2021;148:2022;149:2023","Audi|R8 Spyder":"144:2017","Audi|RS 3":"150:2017,2018;151:2019;152:2020;153:2022,2023,2025,2026;154:2024","Audi|RS 5":"155:2018;156:2019;157:2021;158:2022;159:2023;160:2024;161:2025","Audi|RS 6 (hybrid)":"162:2021,2022;163:2023,2025;164:2024;165:2026","Audi|RS 7":"166:2016;167:2017;168:2018","Audi|RS 7 (hybrid)":"169:2021,2022;170:2023,2025;171:2024;172:2026","Audi|RS Q8 (hybrid)":"173:2020,2021,2022,2024;174:2023;175:2025,2026","Audi|RS e-tron":"176:2025,2026","Audi|RS e-tron GT":"177:2022,2023;178:2024","Audi|S e-tron":"179:2025,2026","Audi|S3":"180:2016;181:2017;182:2018;183:2019,2020;184:2022;185:2023;186:2025,2026","Audi|S3 (hybrid)":"187:2024","Audi|S4":"188:2016;189:2018,2019;190:2020;191:2021;192:2022,2023;193:2024;194:2025","Audi|S5":"195:2016,2017;196:2018;197:2019;198:2020;199:2021;200:2022,2023;201:2024;202:2025;203:2026","Audi|S6":"204:2016,2017;205:2018","Audi|S6 (hybrid)":"206:2020,2021;207:2022;208:2023;209:2024;210:2025","Audi|S7":"211:2016,2017;205:2018","Audi|S7 (hybrid)":"206:2020,2021;207:2022;208:2023;209:2024;210:2025","Audi|S8":"167:2016;212:2017;213:2018","Audi|S8 (hybrid)":"214:2020,2021;215:2022;216:2023;217:2024,2025,2026","Audi|SQ5":"218:2016,2017;219:2018,2019;220:2020;221:2021;222:2022,2023;223:2024;224:2025;225:2026","Audi|SQ6 e-tron":"226:2025","Audi|SQ7":"227:2020,2021,2022,2025;228:2023;229:2024;230:2026","Audi|SQ8":"227:2020,2021,2022,2024,2025;228:2023;230:2026","Audi|SQ8 e-tron":"231:2024;232:2025","Audi|TT":"233:2019;234:2020;235:2021;236:2022;237:2023","Audi|TT Coupe":"238:2016,2017,2018","Audi|TT RS":"239:2018;240:2019;241:2022","Audi|TT Roadster":"238:2016,2017,2018","Audi|TTS":"242:2020,2021","Audi|TTS Coupe":"243:2016,2017,2018;244:2019;245:2022;186:2023","Audi|e-tron":"246:2019;247:2020;248:2021;249:2022;250:2023","Audi|e-tron GT":"251:2022,2023;178:2024","Audi|e-tron S":"252:2022;253:2023","BMW|2 Series":"254:2016;255:2017;256:2018;257:2019;258:2020;259:2021;260:2022;261:2023;262:2024;263:2025;264:2026","BMW|3 Series":"265:2016;266:2017;267:2018;268:2019;269:2021;270:2022;271:2023,2024","BMW|3 Series (hybrid)":"272:2021;273:2022;274:2023;275:2024;276:2025;277:2026","BMW|4 Series":"278:2016;279:2017;280:2018;281:2019;282:2020;283:2021;284:2022;285:2023,2024","BMW|4 Series (hybrid)":"286:2021;287:2022;288:2023;289:2024;290:2025;291:2026","BMW|5 Series":"292:2016;293:2017;294:2018;295:2019;296:2020;297:2022,2023","BMW|5 Series (hybrid)":"298:2016;299:2021;300:2022,2023;301:2024;302:2025;303:2026","BMW|6 Series":"304:2016;305:2017;306:2018;307:2019","BMW|7 Series":"308:2016;309:2017;310:2018;311:2019;312:2020;313:2021;314:2022","BMW|7 Series (hybrid)":"315:2023;316:2024;317:2025;318:2026","BMW|8 Series":"319:2019;320:2021;321:2022;322:2023,2024,2025;323:2026","BMW|M2":"324:2016,2017,2018","BMW|M3":"325:2016,2017;326:2018;327:2021","BMW|M5":"328:2016;329:2018,2019,2020,2021","BMW|X1":"330:2016;331:2017,2018,2019;332:2020,2021,2022;333:2023;334:2024;335:2025;336:2026","BMW|X2":"337:2018;338:2019;339:2020,2021,2022;340:2023;341:2024,2025;342:2026","BMW|X3":"343:2016;344:2017;345:2018;346:2019;347:2020;348:2021;349:2022,2023,2024","BMW|X3 (hybrid)":"350:2022,2023,2024;351:2025;352:2026","BMW|X4":"353:2016;354:2017;355:2018;345:2019;356:2020;357:2021;358:2022,2023,2024;359:2025","BMW|X4 (hybrid)":"350:2022,2023,2024;360:2025","BMW|X5":"361:2016;362:2017;363:2018;364:2019;365:2020;366:2021,2022,2023","BMW|X5 (hybrid)":"367:2021,2022,2023;368:2024;369:2025;370:2026","BMW|X5 M":"371:2016,2017","BMW|X6":"372:2016,2017;373:2018;374:2019;375:2020;366:2021,2022,2023","BMW|X6 (hybrid)":"376:2021;377:2022,2023;378:2024,2025;379:2026","BMW|X6 M":"380:2016,2017","BMW|X7":"381:2019;382:2020;383:2021,2022","BMW|X7 (hybrid)":"384:2021,2022;385:2023,2024;386:2025;387:2026","BMW|Z4":"388:2016;389:2019;390:2020;391:2021;392:2022;393:2023,2024;394:2025,2026","BMW|i3":"395:2016;396:2017;397:2018;398:2019,2020,2021","BMW|i4":"399:2022;400:2023;401:2024;402:2025;403:2026","BMW|i5":"404:2024;405:2025;406:2026","BMW|i7":"407:2023;408:2024;409:2025;410:2026","BMW|iX":"411:2022;412:2023;413:2024;414:2025;415:2026","Buick|Cascada":"416:2016;417:2017;418:2018;419:2019","Buick|Enclave":"420:2016,2017;421:2018,2019,2020,2021,2022,2023,2024;422:2025;423:2026","Buick|Encore":"424:2016;425:2017,2018;426:2019;427:2020;428:2021;429:2022;430:2023;431:2024;432:2025;433:2026","Buick|Envision":"434:2016;435:2017;436:2018;437:2019,2020;438:2021,2022;439:2023;440:2024,2025;441:2026","Buick|Envista":"442:2024;443:2025;444:2026","Buick|LaCrosse":"445:2016;446:2017;447:2018;448:2019","Buick|LaCrosse (hybrid)":"449:2016;450:2018,2019","Buick|Regal":"451:2016;452:2017;453:2018,2019,2020","Buick|Regal (hybrid)":"449:2016","Buick|Verano":"454:2016;455:2017","Cadillac|ATS":"456:2016;457:2017;458:2018;459:2019","Cadillac|ATS-V":"460:2016;461:2017,2018","Cadillac|CELESTIQ":"462:2025,2026","Cadillac|CT4":"463:2020;464:2021;465:2022,2023;466:2024,2025,2026","Cadillac|CT5":"467:2020;468:2021;469:2022;470:2023,2024;471:2025;472:2026","Cadillac|CT6":"473:2016;474:2017;475:2018;476:2019;477:2020","Cadillac|CTS":"478:2016;479:2017;480:2018;481:2019","Cadillac|CTS-V":"482:2018","Cadillac|Escalade":"483:2016;484:2017;485:2018,2019,2020;486:2021;487:2022;488:2023,2024;489:2025,2026","Cadillac|LYRIQ":"490:2023;491:2024;492:2025;493:2026","Cadillac|OPTIQ":"494:2026","Cadillac|SRX":"495:2016","Cadillac|VISTIQ":"496:2026","Cadillac|XT4":"497:2019,2020,2021,2022;498:2023;499:2024,2025","Cadillac|XT5":"500:2017;501:2018,2019;502:2020;503:2021,2022,2024;504:2023;505:2025,2026","Cadillac|XT6":"506:2020;507:2021,2022,2023,2024;508:2025","Cadillac|XTS":"509:2016;510:2017;511:2018,2019","Chevrolet|Blazer":"512:2019;513:2020;514:2021;515:2022,2023;516:2024,2025;517:2026","Chevrolet|Blazer (electric)":"518:2024;519:2025;520:2026","Chevrolet|Bolt EUV":"521:2022;522:2023","Chevrolet|Bolt EV":"523:2017,2018,2019;524:2020,2021;525:2022;526:2023","Chevrolet|Camaro":"527:2016;528:2017;529:2018;530:2019;531:2020;532:2021;533:2022;534:2023;535:2024","Chevrolet|City Express Cargo Van":"536:2016,2017,2018","Chevrolet|Colorado":"537:2016;538:2017;539:2018;540:2019;541:2020;542:2021,2022;543:2023;544:2024;545:2025;546:2026","Chevrolet|Corvette":"547:2016;548:2017;549:2018;550:2019;551:2020,2021;552:2022;553:2023;554:2024;555:2025;556:2026","Chevrolet|Corvette (hybrid)":"557:2024;558:2025;559:2026","Chevrolet|Cruze":"560:2016;561:2017;562:2018;563:2019","Chevrolet|Equinox":"564:2016;565:2017;566:2018;567:2019;568:2020;569:2021,2022;570:2023,2024;571:2025;572:2026","Chevrolet|Equinox (electric)":"573:2024;574:2025;575:2026","Chevrolet|Express Passenger":"576:2016,2017","Chevrolet|Impala":"577:2016;578:2017;579:2018;580:2019;581:2020","Chevrolet|Malibu":"582:2016;583:2017;584:2018;585:2019,2020;586:2021;587:2022;588:2023;589:2024,2025","Chevrolet|Malibu (hybrid)":"590:2016;591:2017,2018,2019","Chevrolet|SS":"592:2016;593:2017","Chevrolet|Silverado":"594:2016;595:2017;596:2018;597:2019;598:2020;599:2021;600:2022;601:2023;602:2024;603:2025;604:2026","Chevrolet|Silverado (electric)":"605:2024;606:2025;607:2026","Chevrolet|Silverado (hybrid)":"608:2016,2017,2018","Chevrolet|Sonic":"609:2016;610:2017;611:2018;612:2019;613:2020","Chevrolet|Spark":"614:2016;615:2017,2019,2020,2022;616:2018;617:2021","Chevrolet|Spark (electric)":"618:2016","Chevrolet|Suburban":"619:2016;620:2017,2018;621:2019,2020;622:2021;623:2022;624:2023;625:2024;626:2025;627:2026","Chevrolet|Tahoe":"628:2016;629:2017;630:2018;631:2019,2020;632:2021;633:2022;634:2023,2024;635:2025;636:2026","Chevrolet|Trailblazer":"637:2021;638:2022,2023;639:2024;640:2025;641:2026","Chevrolet|Traverse":"420:2016,2017;642:2018,2019;643:2020,2021,2022,2023;644:2024;422:2025;645:2026","Chevrolet|Trax":"646:2016;647:2017,2018;648:2019,2020;649:2021;650:2022;442:2024;651:2025;652:2026","Chrysler|200":"653:2016,2017","Chrysler|300":"654:2016,2017,2018,2019;655:2020,2021,2022;656:2023","Chrysler|Pacifica":"657:2017;658:2018;659:2019;660:2020,2021,2022,2023,2024,2025,2026","Chrysler|Town and Country":"661:2016","Chrysler|Voyager":"662:2020,2021,2022,2023,2024,2025,2026","Dodge|Challenger":"663:2016;664:2017,2018;665:2019;666:2020,2021,2022;667:2023","Dodge|Charger":"668:2016;669:2017,2018;670:2019;671:2020,2021,2022,2023;672:2026","Dodge|Charger (electric)":"673:2024;674:2025;675:2026","Dodge|Dart":"676:2016","Dodge|Durango":"677:2016,2017;678:2018,2019,2020,2022;679:2021,2023,2024;680:2025;681:2026","Dodge|Grand Caravan":"661:2016,2017,2018,2019;682:2020","Dodge|Hornet":"34:2023;683:2024,2025","Dodge|Journey":"684:2016,2017,2018,2019;685:2020","Dodge|Viper":"686:2016;687:2017","Fiat|124 Spider":"688:2017,2018,2019,2020","Fiat|500":"689:2016,2017;690:2018;691:2019;692:2020;693:2021,2022,2023","Fiat|500 L":"694:2016;695:2017,2018","Fiat|500 X":"696:2016,2017,2018","Fiat|500e":"697:2016,2017,2018,2019;698:2024,2025,2026","Fisker|Ocean":"699:2023;700:2024","Ford|Bronco":"701:2021;702:2022;703:2023;704:2024;705:2025;706:2026","Ford|Bronco Sport":"707:2021,2022,2023;708:2024;709:2025,2026","Ford|C-MAX (hybrid)":"710:2016;711:2017;712:2018","Ford|EcoSport":"713:2018,2019,2020,2021;714:2022","Ford|Edge":"715:2016;716:2017;717:2018;718:2019;719:2020;720:2021;721:2022,2023,2024","Ford|Escape":"722:2016;723:2017;724:2018;725:2019;726:2020;727:2021;728:2022;729:2023,2024,2025,2026","Ford|Escape (hybrid)":"730:2020;731:2021,2022;732:2023,2025;733:2024;734:2026","Ford|Expedition":"735:2016;736:2017;737:2018,2019;738:2020,2021;739:2022;740:2023,2024;741:2025,2026","Ford|Explorer":"742:2016;743:2017;744:2018,2019;745:2020;746:2021;747:2022;748:2023;749:2024;750:2025;751:2026","Ford|Explorer (hybrid)":"752:2020;753:2021;754:2022,2023","Ford|F-150":"755:2016;756:2017;757:2018;758:2019;759:2020;760:2021;761:2022;762:2023;763:2024;764:2025;765:2026","Ford|F-150 (hybrid)":"766:2021;767:2022,2023;768:2024,2025;769:2026","Ford|F-150 Lightning":"770:2022,2023;771:2024;772:2025","Ford|Fiesta":"773:2016;774:2017;775:2018;776:2019","Ford|Flex":"777:2016,2017,2018,2019","Ford|Focus":"778:2016;779:2017;780:2018","Ford|Focus (electric)":"781:2016;782:2017;783:2018","Ford|Fusion":"784:2016;785:2017,2018;786:2019;787:2020","Ford|Fusion (hybrid)":"788:2016;789:2017,2018;790:2019;791:2020","Ford|GT":"792:2017,2018,2019;793:2020,2021,2022","Ford|Maverick":"794:2022;795:2023;796:2024;797:2025;798:2026","Ford|Maverick (hybrid)":"799:2022,2024;800:2023;801:2025;802:2026","Ford|Mustang":"803:2016;804:2017;805:2018;806:2019;807:2020;808:2021;809:2022;810:2023;811:2024;812:2025;813:2026","Ford|Mustang Mach-E":"814:2021;815:2022;816:2023;817:2024;818:2025;819:2026","Ford|Ranger":"820:2019,2020;821:2021;822:2022,2023;823:2024;824:2025;825:2026","Ford|Taurus":"826:2016,2017;827:2018;828:2019","Ford|Transit Connect":"829:2016;830:2017,2018;831:2019,2020,2021;832:2022;833:2023","Ford|Transit T150 Wagon":"834:2016,2017;835:2018;836:2019;837:2020;838:2021;839:2022","GMC|Acadia":"420:2016;840:2017;841:2018;842:2019;843:2020;844:2021;515:2022,2023;422:2024,2025;845:2026","GMC|Canyon":"537:2016;846:2017;847:2018;848:2019;849:2020;850:2021;851:2022;852:2023;853:2024;854:2025;855:2026","GMC|Hummer EV":"856:2024;857:2025","GMC|Savana Passenger":"858:2016,2017","GMC|Sierra":"594:2016;595:2017;596:2018;859:2019;860:2020;861:2021;862:2022;863:2023;864:2024;865:2025;866:2026","GMC|Sierra (electric)":"867:2025;868:2026","GMC|Sierra (hybrid)":"608:2016,2017,2018","GMC|Terrain":"869:2016;870:2017;871:2018,2019;872:2020;873:2021,2022;874:2023;875:2024;876:2025;877:2026","GMC|Yukon":"878:2016;879:2017;880:2018;881:2019,2020;882:2021;883:2022;884:2023;885:2024;886:2025;887:2026","Genesis|G70":"888:2019;889:2020,2021;890:2022;891:2023;892:2024;893:2025,2026","Genesis|G80":"894:2017;895:2018;896:2019,2020;897:2021;898:2022;899:2023;900:2024;901:2025;902:2026","Genesis|G80 (electric)":"903:2023;904:2024,2025;905:2026","Genesis|G90":"906:2017,2018,2019;907:2020;908:2021,2022;909:2023,2024,2025,2026","Genesis|G90 (hybrid)":"910:2023,2024,2025,2026","Genesis|GV60":"911:2023;912:2024;913:2025;914:2026","Genesis|GV70":"915:2022;916:2023;917:2024,2025;918:2026","Genesis|GV70 (electric)":"919:2024,2025;920:2026","Genesis|GV80":"921:2021,2022;922:2023,2024;923:2025;924:2026","Genesis|GV80 (hybrid)":"925:2025;926:2026","Honda|Accord":"927:2016;928:2017;929:2018,2019,2020;930:2021,2022;931:2023,2024,2025;932:2026","Honda|Accord (hybrid)":"933:2017;934:2018;935:2019;936:2020;937:2021;938:2022;939:2023,2024,2025,2026","Honda|CR-V":"940:2016;941:2017,2018,2019;942:2020,2021,2022,2023,2024;943:2025;944:2026","Honda|CR-V (hybrid)":"945:2020,2021,2022;946:2023,2024,2025;947:2026","Honda|CR-Z (hybrid)":"948:2016","Honda|Civic":"949:2016;950:2017;951:2018;952:2019;953:2020;954:2021;955:2022;956:2023,2024;957:2025,2026","Honda|Civic (hybrid)":"958:2025,2026","Honda|Clarity":"959:2017;960:2018,2019","Honda|Fit":"961:2016,2017;962:2018;963:2019,2020","Honda|HR-V":"964:2016;965:2017,2018;966:2019,2020;967:2021,2022;968:2023,2024,2025,2026","Honda|Insight (hybrid)":"969:2019,2020,2021,2022","Honda|Odyssey":"970:2016,2017;971:2018;972:2019,2020,2021,2022,2023,2024,2025,2026","Honda|Passport":"973:2019,2020,2021,2022;974:2023,2024,2025;975:2026","Honda|Pilot":"976:2016;977:2017,2018,2019,2020;978:2021;979:2022;980:2023,2024,2025,2026","Honda|Prelude (hybrid)":"981:2026","Honda|Prologue":"982:2024;983:2025;984:2026","Honda|Ridgeline":"985:2017,2018,2019;986:2020;987:2021,2022,2023;988:2024,2025,2026","Hyundai|Accent":"989:2016,2017;990:2018,2019;991:2020;992:2021;993:2022","Hyundai|Azera":"994:2016,2017","Hyundai|Elantra":"995:2016;996:2017;997:2018;998:2019;999:2020;1000:2021;1001:2022;1002:2023;1003:2024;1004:2025;1005:2026","Hyundai|Elantra (hybrid)":"1006:2021,2022,2023;1007:2024,2025,2026","Hyundai|Equus":"1008:2016","Hyundai|Genesis":"1009:2016","Hyundai|Ioniq":"1010:2017,2018,2019;1011:2020,2021","Hyundai|Ioniq (hybrid)":"1012:2017;1013:2018,2019,2020;1014:2021;1015:2022","Hyundai|Ioniq 5":"1016:2022;1017:2024;1018:2025;1019:2026","Hyundai|Ioniq 6":"1020:2023;1021:2024;1022:2025","Hyundai|Ioniq 9":"1023:2026","Hyundai|Kona":"1024:2018,2019,2021;1025:2020;1026:2022,2023;1027:2024,2025;1028:2026","Hyundai|Kona (electric)":"1029:2019,2022;1030:2020;1031:2021;1032:2023;1033:2024;1034:2025","Hyundai|Palisade":"1035:2020,2021,2022,2024,2025;1036:2023;1037:2026","Hyundai|Palisade (hybrid)":"1038:2026","Hyundai|Santa Cruz":"1039:2022;1040:2023,2024;1041:2025;1042:2026","Hyundai|Santa Fe":"1043:2016;1044:2017,2018;1045:2019;1046:2020;1047:2021,2022,2023;1048:2024,2025;1049:2026","Hyundai|Santa Fe (hybrid)":"1050:2021;1051:2022,2023;1052:2024,2025;1053:2026","Hyundai|Sonata":"1054:2016,2017;1055:2018;1056:2019;1057:2020;1058:2021;1059:2022,2023;1060:2024;1061:2025;1062:2026","Hyundai|Sonata (hybrid)":"1063:2016;1064:2017;1065:2018,2019;1066:2020,2021,2022,2023;1067:2024,2025;1068:2026","Hyundai|Tucson":"1069:2016,2017;1070:2018;1071:2019;1072:2020,2021;1073:2022;1074:2023;1075:2024;1076:2025,2026","Hyundai|Tucson (hybrid)":"1077:2022,2023,2024;1078:2025;1079:2026","Hyundai|Veloster":"1080:2016;1081:2017;1082:2019;1083:2020;1084:2021;1085:2022","Hyundai|Venue":"1086:2020;1087:2021;1088:2022,2023,2024,2026;1089:2025","Infiniti|Q50":"1090:2016;1091:2017;1092:2018,2019;1093:2020,2021,2022,2023,2024","Infiniti|Q50 (hybrid)":"1094:2016;1095:2017,2018","Infiniti|Q60":"1096:2017;1097:2018,2019;1098:2020,2021,2022","Infiniti|Q70":"1099:2016,2017,2018,2019","Infiniti|Q70 (hybrid)":"1100:2016;1101:2017,2018","Infiniti|QX30":"1102:2017,2019;1103:2018","Infiniti|QX50":"1104:2016,2017;1105:2019;1106:2020,2021,2022,2023,2024,2025","Infiniti|QX55":"1107:2022,2023,2024,2025","Infiniti|QX60":"1108:2016;1109:2017,2018,2019,2020;1110:2022,2023,2024;1111:2025,2026","Infiniti|QX60 (hybrid)":"1112:2016;1113:2017","Infiniti|QX70":"1114:2016,2017","Infiniti|QX80":"1115:2016;1116:2017,2018,2019,2020,2021,2022,2023,2024;1117:2025,2026","Jaguar|E-Pace":"1118:2018;1119:2019;1120:2020;1121:2021,2022,2023,2024","Jaguar|E-Pace (hybrid)":"1122:2021,2022","Jaguar|F-Pace":"1123:2017;1124:2018;1125:2019;1126:2020;1127:2021;1128:2022,2023,2024,2025,2026","Jaguar|F-Pace (hybrid)":"1129:2021;1130:2022,2023;1131:2024;1132:2025,2026","Jaguar|F-Type":"1133:2016;1134:2017;1135:2018;1136:2019;1137:2020;1138:2021;1139:2022,2023,2024","Jaguar|I-Pace":"1140:2019;1141:2020;1142:2021;1143:2023,2024","Jaguar|XE":"1144:2017;1145:2018;1146:2019;1147:2020;1148:2021","Jaguar|XF":"1149:2016;1150:2017;1151:2018;1152:2019;1153:2020;1154:2021,2022,2023;1155:2024","Jaguar|XJ":"1156:2016,2017;1157:2018,2019","Jaguar|XJL":"1158:2016,2017","Jeep|Cherokee":"1159:2016;1160:2017,2018;1161:2019;1162:2020;1163:2021;1164:2022;1165:2023","Jeep|Cherokee (hybrid)":"1166:2026","Jeep|Compass":"1167:2016;1168:2017;1169:2018,2020;1170:2019;1171:2021,2022;1172:2023,2024,2025;1173:2026","Jeep|Gladiator":"1174:2021;1175:2022;1176:2023;1177:2024;1178:2025,2026","Jeep|Gladiator Pickup":"1178:2020","Jeep|Grand Cherokee":"1179:2016;1180:2017;1181:2018;1182:2019;1183:2020;1184:2021;1185:2022;1186:2023;1187:2024;1188:2025;1189:2026","Jeep|Grand Wagoneer":"1190:2022;1191:2023;1192:2024;1193:2025;1194:2026","Jeep|Patriot":"1167:2016;1195:2017","Jeep|Recon":"1196:2026","Jeep|Renegade":"1197:2016;1198:2017;1199:2018;1200:2019,2020,2021;1201:2022;1202:2023","Jeep|Wagoneer":"1203:2023,2024,2025","Jeep|Wagoneer (electric)":"1204:2024;1205:2025;1206:2026","Jeep|Wagoneer (hybrid)":"1207:2022,2023","Jeep|Wrangler":"1208:2016,2017;1209:2018;1210:2019;1211:2020;1212:2021;1213:2022;1214:2023;1215:2024;1216:2025,2026","Jeep|Wrangler (hybrid)":"1217:2018;1218:2019;1219:2020;1220:2021,2022,2023","Kia|Cadenza":"1221:2016;1222:2017,2018,2020;1223:2019","Kia|Carnival":"1224:2022,2023,2024;1225:2025;1226:2026","Kia|Carnival (hybrid)":"1227:2025;1228:2026","Kia|EV6":"1229:2022;1230:2023;1231:2024;1232:2025;1233:2026","Kia|EV9":"1234:2024,2025;1235:2026","Kia|Forte":"1236:2016;1237:2017;1238:2018;1239:2019;1240:2020,2021;1241:2022;1242:2023,2024","Kia|K4":"1243:2025;1244:2026","Kia|K5":"1245:2021;1246:2022;1247:2023,2024;1248:2025;1249:2026","Kia|K900":"1250:2016;1251:2017,2018;1252:2019,2020","Kia|Niro":"1253:2019,2020,2021,2022;1254:2023;1255:2024;1256:2025,2026","Kia|Niro (hybrid)":"1257:2017;1258:2018,2019,2020;1259:2021,2022;1260:2023,2025,2026;1261:2024","Kia|Optima":"1262:2016;1263:2017;1264:2018;1265:2019;1266:2020","Kia|Optima (hybrid)":"1267:2016;1268:2017,2018;1269:2019;1270:2020","Kia|Rio":"1271:2016,2017;1272:2018,2019;1273:2020;993:2021,2022;1274:2023","Kia|Sedona":"1275:2016,2017,2018;1276:2019,2020,2021","Kia|Seltos":"1277:2021;1278:2022,2023;1279:2024;1280:2025;1281:2026","Kia|Sorento":"1282:2016;1283:2017,2018;1284:2019;1285:2020;1286:2021;1287:2022,2023;1288:2024,2025,2026","Kia|Sorento (hybrid)":"1289:2021;1290:2022;1291:2023,2024;1292:2025;1293:2026","Kia|Soul":"1294:2016;1295:2017,2018;1296:2019;1297:2020;1298:2021;1299:2022;1300:2023;1301:2024,2025","Kia|Soul (electric)":"1302:2016,2017;1303:2018,2019;1304:2020","Kia|Sportage":"1305:2016;1306:2017,2018;1307:2019;1308:2020,2022;1309:2021;1074:2023;1310:2024;1311:2025;1312:2026","Kia|Sportage (hybrid)":"1313:2023,2024,2025;1314:2026","Kia|Stinger":"1315:2018,2019,2020,2021;1316:2022,2023","Kia|Telluride":"1317:2020,2021,2022;1318:2023;1319:2024;1320:2025","Land Rover|Defender":"1321:2020,2021;1322:2022,2023;1323:2024;1324:2025;1325:2026","Land Rover|Defender (hybrid)":"1326:2020,2021;1327:2022;1328:2023;1329:2024;1330:2025;1331:2026","Land Rover|Discovery":"1332:2016;1333:2017;1334:2018;1335:2019;1336:2020;1337:2021;1338:2022,2023;1339:2024,2025,2026","Land Rover|Discovery (hybrid)":"1340:2020;1341:2021;1342:2022;1343:2023;1344:2024,2025,2026","Land Rover|Discovery Sport":"1345:2021","Land Rover|Evoque":"1346:2020;1347:2021","Land Rover|Evoque (hybrid)":"1122:2020","Land Rover|LR4":"1348:2016","Land Rover|Range Rover":"1349:2016;1350:2017;1351:2018;1352:2019;1353:2020;1354:2021;1355:2022;1356:2023;1357:2024,2025,2026","Land Rover|Range Rover (hybrid)":"1358:2019;1359:2020;1360:2021;1361:2022;1362:2023;1363:2024;1364:2025;1365:2026","Lexus|CT (hybrid)":"1366:2016,2017","Lexus|ES":"1367:2016;1368:2017,2018;1369:2019;1370:2020;1371:2021,2022,2023,2024;1372:2025","Lexus|ES (electric)":"1373:2026","Lexus|ES (hybrid)":"1374:2016,2017,2018;1375:2019;1376:2020,2021,2022,2023,2024,2025;1377:2026","Lexus|GS":"1378:2016,2017;1379:2018;1380:2019;1381:2020","Lexus|GS (hybrid)":"1382:2016,2017,2018","Lexus|GX":"1383:2016;1384:2017,2018,2019;1385:2020,2021,2022,2023;1386:2024,2025,2026","Lexus|IS":"1387:2016,2017;1388:2018;1389:2019;1390:2020;1391:2021;1392:2022,2023,2024,2025;1393:2026","Lexus|LC":"1394:2018;1395:2019,2020;1396:2021,2022,2023;1397:2024,2025,2026","Lexus|LC (hybrid)":"1398:2018;1399:2019,2020;1400:2021,2022;1401:2023,2024,2025","Lexus|LS":"1402:2016,2017;1403:2018,2019,2020;1404:2021,2022,2023,2024,2025;1405:2026","Lexus|LS (hybrid)":"1406:2016;1407:2018,2019,2020;1408:2021;1409:2022,2024,2025;1410:2023","Lexus|LX":"1411:2016,2017,2018,2019;1412:2020,2021;1413:2022,2023,2024,2025,2026","Lexus|LX (hybrid)":"1414:2025,2026","Lexus|NX":"1415:2016,2017;1416:2018,2019,2020,2021;1417:2022,2023;1418:2024,2025;1419:2026","Lexus|NX (hybrid)":"1420:2016;1421:2017,2018,2019,2020,2021;1422:2022,2023,2024,2025;1423:2026","Lexus|RC":"1387:2016,2017;1424:2018;1425:2019;1426:2020;1427:2021,2022,2023,2024,2025","Lexus|RC F":"1428:2016,2017","Lexus|RX":"1429:2016,2017;1430:2018,2019,2020,2021,2022;1431:2023,2024,2025,2026","Lexus|RX (hybrid)":"1432:2016;1433:2017;1434:2018,2019,2020,2021,2022;1435:2023,2024;1436:2025;1437:2026","Lexus|RZ":"1438:2023;1439:2024;1440:2025;1441:2026","Lexus|TX":"1442:2024,2025,2026","Lexus|TX (hybrid)":"1443:2024,2026;1444:2025","Lexus|UX":"1445:2019,2020;1446:2021,2022","Lexus|UX (hybrid)":"1447:2019,2020,2021,2022,2023,2024;1448:2025;1449:2026","Lincoln|Aviator":"1450:2020,2021,2022;1451:2023;1452:2024;1453:2025,2026","Lincoln|Continental":"1454:2017,2018;1455:2019,2020","Lincoln|Corsair":"1456:2020;1457:2021,2022;1458:2023,2025,2026;1459:2024","Lincoln|MKC":"1460:2016;1461:2017;1462:2018;1463:2019","Lincoln|MKS":"1464:2016","Lincoln|MKT":"1465:2016;1466:2017,2019;1467:2018","Lincoln|MKX":"1468:2016;1469:2017,2018","Lincoln|MKZ":"1470:2016;1471:2017,2018;1472:2019,2020","Lincoln|MKZ (hybrid)":"1473:2016;1474:2017,2018;1475:2019,2020","Lincoln|Nautilus":"1476:2019;1477:2020;1478:2021,2022,2023;1479:2024,2025,2026","Lincoln|Nautilus (hybrid)":"1480:2024,2025;1481:2026","Lincoln|Navigator":"1482:2016;1483:2017;1484:2018,2019;1485:2020;1486:2021;1487:2022;1488:2023;1489:2024;1490:2025,2026","Lordstown|Endurance":"1491:2023","Lucid|Air":"1492:2022;1493:2023;1494:2024;1495:2025;1496:2026","Lucid|Gravity":"1497:2025;1498:2026","MINI|Clubman":"1499:2016;1500:2017;1501:2018;1502:2019;1503:2020;1504:2021;1505:2022;1506:2023,2024","MINI|Cooper":"1507:2016;1508:2017;1509:2018;1510:2019;1511:2020;1512:2021;1513:2022;1514:2023;1515:2024;1516:2025;1517:2026","MINI|Cooper (electric)":"1518:2020,2021;1519:2022,2023,2024","MINI|Countryman":"1520:2016;1521:2017;1522:2018;1523:2019;1524:2020;1525:2021;1526:2022;1527:2023;1528:2024;1529:2025;1530:2026","MINI|Countryman (electric)":"1531:2025,2026","MINI|John Cooper Works":"1532:2016;1533:2017;1534:2018;1535:2019;1536:2020;1537:2021;1538:2022;1539:2023;1540:2024;1541:2025;1542:2026","MINI|Paceman":"1543:2016","Maserati|GT2 Stradale":"1544:2025,2026","Maserati|Ghibli":"1545:2016;1546:2017,2018,2019;1547:2020;1548:2021;1549:2022;1550:2023,2024","Maserati|GranTurismo":"1551:2016,2017,2018;1552:2019;1553:2024","Maserati|Grancabrio":"1554:2024;1555:2025;1556:2026","Maserati|Grancabrio (electric)":"1557:2024;1558:2025;1559:2026","Maserati|Granturismo":"1560:2025;1561:2026","Maserati|Granturismo (electric)":"1562:2024;1563:2025;1564:2026","Maserati|Grecale":"1565:2023,2024,2025;1566:2026","Maserati|Grecale (electric)":"1567:2025;1568:2026","Maserati|Grecale (hybrid)":"1569:2023,2024;1570:2025;1571:2026","Maserati|Levante":"1572:2017,2018;1573:2019,2020;1574:2021;1575:2022,2023,2024","Maserati|MC20":"1544:2022;1576:2023,2024,2025","Maserati|MCPURA":"1576:2026","Maserati|Quattroporte":"1577:2016,2017;1578:2018,2019;1579:2020;1580:2021;1581:2022;1582:2023,2024","Mazda|CX-3":"1583:2016;1584:2017,2018,2019;1585:2020;1586:2021","Mazda|CX-30":"1587:2020;1588:2021;1589:2022;1590:2023,2024,2025;1591:2026","Mazda|CX-5":"1592:2016;1593:2017;1594:2018;1595:2019;1596:2020;1597:2021;1598:2022;1599:2023;1600:2024;1601:2025;1602:2026","Mazda|CX-50":"1603:2023,2024;1604:2025;1605:2026","Mazda|CX-50 (hybrid)":"1606:2025,2026","Mazda|CX-70 (hybrid)":"1607:2025;1608:2026","Mazda|CX-9":"1609:2016;1610:2017,2018,2019,2020,2021;1611:2022,2023","Mazda|CX-90 (hybrid)":"1607:2024,2025;1612:2026","Mazda|MX-30":"1613:2022,2023","Mazda|MX-5":"1614:2016;1615:2017,2018;1616:2019,2020,2021,2022,2023;1617:2024,2025,2026","Mazda|Mazda2":"1618:2016;1619:2017,2018,2019,2020,2021","Mazda|Mazda3":"1620:2016;1621:2017;1622:2018;1623:2019,2020;1624:2021,2022;1625:2023;1626:2024,2025;1627:2026","Mazda|Mazda6":"1628:2016;1629:2017;1630:2018,2019;1631:2020,2021","Mercedes-Benz|A-Class":"1632:2019;1633:2020;1634:2021;1635:2022","Mercedes-Benz|AMG GT":"1636:2016;1637:2017;1638:2018;1639:2019;1640:2020;1641:2021;1642:2023;1643:2024;1644:2025;1645:2026","Mercedes-Benz|AMG GT (hybrid)":"1646:2019,2020;1647:2021;1648:2022;1649:2023,2024;1650:2025;1651:2026","Mercedes-Benz|B-Class Electric Drive":"1652:2016,2017","Mercedes-Benz|C-Class":"1653:2016;1654:2017;1655:2018;1656:2019;1657:2020;1658:2021;1659:2022;1660:2023","Mercedes-Benz|C-Class (hybrid)":"1661:2022;1662:2023;1663:2024;1664:2025;1665:2026","Mercedes-Benz|CLA-Class":"1666:2016;1667:2017;1668:2018,2019;1669:2020;1670:2021;1671:2022,2023;1672:2024,2025,2026","Mercedes-Benz|CLA-Class (electric)":"1673:2026","Mercedes-Benz|CLA-Class (hybrid)":"1674:2024;1675:2025,2026","Mercedes-Benz|CLE-Class (hybrid)":"1676:2024;1677:2025,2026","Mercedes-Benz|CLS-Class":"1678:2016;1679:2017,2018","Mercedes-Benz|CLS-Class (hybrid)":"1680:2019,2020;1681:2021;1682:2022;1683:2023","Mercedes-Benz|E-Class":"1684:2016;1685:2017;1686:2018;1687:2019;1688:2020;1689:2021;1690:2022;1691:2023","Mercedes-Benz|E-Class (hybrid)":"1692:2019,2020;1693:2021;1694:2022;1695:2023;1696:2024;1697:2025;1698:2026","Mercedes-Benz|EQB":"1699:2022;1700:2024,2025","Mercedes-Benz|EQE":"1701:2024;1702:2025;1703:2026","Mercedes-Benz|EQS":"1704:2022;1705:2023;1706:2024;1707:2025;1708:2026","Mercedes-Benz|G-Class":"1709:2016;1710:2017;1711:2018;1712:2019,2020;1713:2021;1714:2022;1715:2023;1716:2024","Mercedes-Benz|G-Class (electric)":"1717:2025,2026","Mercedes-Benz|G-Class (hybrid)":"1718:2025,2026","Mercedes-Benz|GL-Class":"1719:2016","Mercedes-Benz|GLA-Class":"1720:2016;1721:2017,2018,2019;1722:2020;1723:2021;1724:2022;1725:2023","Mercedes-Benz|GLA-Class (hybrid)":"1726:2024;1727:2025;1728:2026","Mercedes-Benz|GLB-Class":"1729:2020;1730:2021;1731:2022;1732:2023","Mercedes-Benz|GLB-Class (hybrid)":"1733:2024;1734:2025;1735:2026","Mercedes-Benz|GLC-Class":"1736:2016;1737:2017;1738:2018;1739:2019;1740:2020;1741:2021;1742:2022;1743:2023","Mercedes-Benz|GLC-Class (hybrid)":"1744:2023;1745:2024;1746:2025;1747:2026","Mercedes-Benz|GLE-Class":"1748:2016;1749:2017;1750:2018;1751:2019;1752:2020;1753:2021;1754:2022;1755:2023","Mercedes-Benz|GLE-Class (hybrid)":"1756:2020;1757:2021;1758:2022;1759:2023;1760:2024;1761:2025;1762:2026","Mercedes-Benz|GLS-Class":"1763:2017;1764:2018;1765:2019","Mercedes-Benz|GLS-Class (hybrid)":"1766:2020;1767:2021;1768:2022;1769:2023;1770:2024;1771:2025;1772:2026","Mercedes-Benz|Maybach":"1773:2016;1774:2017","Mercedes-Benz|Metris Cargo":"1775:2016,2017;1776:2018,2019;1777:2020;1778:2021;1779:2022;1780:2023","Mercedes-Benz|Metris Passenger":"1781:2016,2017;1782:2018,2019,2020;1783:2021,2022,2023","Mercedes-Benz|S-Class":"1784:2016;1785:2017;1786:2018;1787:2019;1788:2020;1789:2021;1790:2022;1791:2023;1792:2024,2025,2026","Mercedes-Benz|S-Class (hybrid)":"1793:2021;1794:2022;1795:2023;1796:2024;1797:2025;1798:2026","Mercedes-Benz|SL-Class":"1799:2016;1800:2017,2018;1801:2019;1802:2020;1803:2022,2024;1804:2023;1805:2025;1806:2026","Mercedes-Benz|SL-Class (hybrid)":"1807:2023;1808:2024;1809:2025;1810:2026","Mercedes-Benz|SLC-Class":"1811:2017,2018;1812:2019,2020","Mercedes-Benz|SLK-Class":"1813:2016","Mitsubishi|Eclipse Cross":"1814:2018,2019,2020,2022,2023;1815:2024,2025;1816:2026","Mitsubishi|Lancer":"1817:2016;1818:2017","Mitsubishi|Mirage":"1819:2017;1820:2018;1821:2019,2020,2021,2022,2023;1822:2024","Mitsubishi|Outlander":"1823:2016;1824:2017;1825:2018,2019;1826:2020;1827:2021;1828:2022,2023;1829:2024;1830:2025;1831:2026","Mitsubishi|Outlander (hybrid)":"1832:2026","Mitsubishi|i-MiEV":"1833:2016;1834:2017","Nissan|370Z":"1835:2016;1836:2017,2018;1837:2019,2020;1838:2021","Nissan|ARIYA":"1839:2023;1840:2024;1841:2025;1842:2026","Nissan|Altima":"1843:2016;1844:2017;1845:2018;1846:2019,2020;1847:2021;1848:2022;1849:2023,2024;1850:2025;1851:2026","Nissan|Armada":"1852:2017,2018,2019,2020;1853:2021,2022,2023,2024;1854:2025,2026","Nissan|Frontier":"1855:2016;1856:2017,2018,2019;1857:2020,2021;1858:2022;1859:2023;1860:2024;1861:2025,2026","Nissan|GT-R":"1862:2016;1863:2017,2018,2019,2020,2021,2023,2024","Nissan|Juke":"1864:2016;1865:2017","Nissan|Kicks":"1866:2018,2019,2020,2021,2022,2023,2024;1867:2025;1868:2026","Nissan|Leaf":"1869:2016;1870:2017;1871:2018;1872:2019;1873:2020,2021,2022;1874:2023,2024,2025;1875:2026","Nissan|Maxima":"1876:2016;1877:2017,2018;1878:2019,2020,2021,2022,2023","Nissan|Murano":"1879:2016,2017,2018;1880:2019,2020;1881:2021;1882:2022,2023,2024;1883:2025;1884:2026","Nissan|Murano (hybrid)":"1885:2016","Nissan|NV200 Cargo Van":"536:2016,2017,2018,2019,2020,2021","Nissan|NV200 NYC Taxi":"1886:2016,2017,2018,2019","Nissan|Pathfinder":"1887:2016,2017,2018,2019;1888:2020;1889:2022;1890:2023;1891:2024,2025;1892:2026","Nissan|Quest":"1893:2016,2017","Nissan|Rogue":"1894:2016;1895:2017,2018;1896:2019,2020;1897:2021;1898:2022,2023,2024;1899:2025;1900:2026","Nissan|Rogue (hybrid)":"1901:2017,2018,2019","Nissan|Rogue Sport":"1902:2019;1903:2020;1904:2021;1905:2022","Nissan|Sentra":"1906:2016;1907:2017,2018;1908:2019;1909:2020,2021,2022,2023;1910:2024,2025;1911:2026","Nissan|Titan":"1912:2017,2018,2019;1913:2020;1914:2021;1915:2022,2023;1916:2024","Nissan|Versa":"1917:2016,2017,2018;1918:2019;1919:2020,2021,2022,2023,2024,2025","Nissan|Z":"1920:2023;1921:2024,2025,2026","Polestar|2":"1922:2021;1923:2022;1924:2023;1925:2024;1926:2025","Polestar|3":"1927:2025;1928:2026","Polestar|4":"1929:2025;1930:2026","Porsche|718":"1931:2020;1932:2021,2022;1933:2023;1934:2024,2025","Porsche|911":"1935:2016;1936:2017;1937:2018;1938:2019;1939:2020;1940:2021;1941:2022;1942:2023;1943:2024;1944:2025;1945:2026","Porsche|Boxster":"1946:2016;1947:2017;1948:2018,2019;1949:2020","Porsche|Cayenne":"1950:2016;1951:2017,2018;1952:2019;1953:2020;1954:2021;1955:2022;1956:2023;1957:2024;1958:2025;1959:2026","Porsche|Cayenne (electric)":"1960:2026","Porsche|Cayman":"1961:2016;1947:2017;1948:2018,2019;1949:2020","Porsche|Macan":"1962:2016;1963:2017,2018;1964:2019;1965:2020;1966:2021;1967:2022;1968:2023,2024,2025,2026","Porsche|Macan (electric)":"1969:2024;1970:2025;1971:2026","Porsche|Panamera":"1972:2016;1973:2017;1974:2018;1975:2019;1976:2020;1977:2021;1978:2022;1979:2023;1980:2024,2026;1981:2025","Porsche|Taycan":"1982:2020;1983:2021;1984:2022;1985:2023;1986:2024;1987:2025;1988:2026","Ram|1500":"1989:2016;1990:2017;1991:2018;1992:2019;1993:2020;1994:2021;1995:2022;1996:2023;1997:2024;1998:2025;1999:2026","Ram|1500 (hybrid)":"2000:2019,2020,2021;2001:2022,2024;2002:2023;2003:2025;2004:2026","Ram|Promaster City":"2005:2016,2017,2018,2019,2020,2021,2022","Rivian|R1S":"2006:2022;2007:2023;2008:2024;2009:2025;2010:2026","Rivian|R1T":"2011:2022;2012:2023;2013:2024;2014:2025;2015:2026","Rolls-Royce|Spectre":"2016:2024;2017:2025;2018:2026","Scion|FR-S":"2019:2016","Scion|iA":"2020:2016","Scion|iM":"2021:2016","Scion|tC":"2022:2016","Subaru|Ascent":"2023:2019,2020,2021;2024:2022;2025:2023,2024,2025;2026:2026","Subaru|BRZ":"2019:2016;2027:2017,2019;2028:2018,2020;2029:2022,2023,2024,2025,2026","Subaru|Crosstrek":"2030:2016;2031:2017;2032:2018,2019;2033:2020;2034:2021,2022,2023;2035:2024;2036:2025;2037:2026","Subaru|Crosstrek (hybrid)":"2038:2016;2039:2026","Subaru|Forester":"2040:2016;2041:2017;2042:2018;2043:2019,2020,2021;2044:2022,2023,2024;2045:2025;2046:2026","Subaru|Forester (hybrid)":"2047:2025,2026","Subaru|Impreza":"2048:2018;2049:2019;2050:2020;2051:2021,2022,2023;2052:2024,2025;2053:2026","Subaru|Impreza/Outback Sport":"2054:2016;2055:2017","Subaru|Legacy":"2056:2018,2019;2057:2020,2021,2022;2058:2023,2024,2025","Subaru|Legacy/Outback":"2059:2016;2060:2017","Subaru|Outback":"2061:2018,2019;2062:2020,2021;2063:2022;2064:2023,2024,2025;2065:2026","Subaru|Solterra":"2066:2023;2067:2024,2025;2068:2026","Subaru|Trailseeker":"2069:2026","Subaru|Uncharted":"2070:2026","Subaru|WRX":"2071:2016,2017;2072:2018;2073:2019;2074:2020;2075:2021;2076:2022,2023;2077:2024,2025,2026","Tesla|Cybertruck":"2078:2025;2079:2026","Tesla|Model 3":"2080:2017;2081:2018;2082:2019;2083:2020;2084:2021;2085:2022,2023;2086:2024;2087:2025;2088:2026","Tesla|Model S":"2089:2016;2090:2017;2091:2018;2092:2019;2093:2020;2094:2021;2095:2022;2096:2023;2097:2024;2098:2025;2099:2026","Tesla|Model X":"2100:2016;2101:2017;2102:2018;2103:2019;2104:2020;2105:2021;2106:2022,2023;2107:2024;2108:2025;2109:2026","Tesla|Model Y":"2110:2020;2111:2021;2112:2022;2113:2023;2114:2024;2115:2025;2116:2026","Toyota|4Runner":"2117:2016;2118:2017,2018,2019;2119:2020,2021,2022,2023,2024;2120:2025,2026","Toyota|4Runner (hybrid)":"2121:2025,2026","Toyota|86":"2122:2017,2018,2019,2020","Toyota|Avalon":"2123:2016,2017,2018;2124:2019,2020,2022;2125:2021","Toyota|Avalon (hybrid)":"2126:2016,2017,2018;2127:2019,2020,2021,2022","Toyota|C-HR":"2128:2018,2019,2020,2021,2022","Toyota|C-HR (electric)":"2129:2026","Toyota|Camry":"2130:2016;2131:2017;2132:2018,2019;2133:2020;2134:2021,2022,2023","Toyota|Camry (gas)":"2134:2024","Toyota|Camry (hybrid)":"2135:2016;2136:2017;2137:2018,2019,2020;2138:2021,2022,2023,2024;2139:2025;2140:2026","Toyota|Corolla":"2141:2016;2142:2017,2018;2143:2019;2144:2020;2145:2021;2146:2022;2147:2023,2024;2148:2025;2149:2026","Toyota|Corolla (hybrid)":"2150:2020,2021,2022;2151:2023;2152:2024,2025;2153:2026","Toyota|Corolla Cross":"2154:2022,2023;2155:2024,2025,2026","Toyota|Corolla Cross (hybrid)":"2156:2023,2024,2025;2157:2026","Toyota|Crown (hybrid)":"2158:2023,2024,2025,2026","Toyota|Crown Signia (hybrid)":"2159:2025,2026","Toyota|GR 86":"2160:2022,2023;2161:2024,2025","Toyota|GR Supra":"2162:2020;2163:2021,2022;2164:2023,2024,2025;2165:2026","Toyota|Grand Highlander":"2166:2024,2025,2026","Toyota|Grand Highlander (hybrid)":"2167:2024;2168:2025,2026","Toyota|Highlander":"2169:2016;2170:2017;2171:2018,2019;2172:2020,2021,2022;2173:2023,2024,2025;2174:2026","Toyota|Highlander (hybrid)":"2175:2016;2176:2017,2018,2019;2177:2020,2021,2022,2023,2024;2178:2025,2026","Toyota|Land Cruiser":"2179:2016,2017,2018,2019;2180:2020,2021","Toyota|Land Cruiser (hybrid)":"2181:2024,2025,2026","Toyota|Prius (hybrid)":"2182:2016,2017,2018;2183:2019;2184:2020;2185:2021,2022;2186:2023,2024;2187:2026","Toyota|Prius c (hybrid)":"2188:2016;2189:2017,2018,2019","Toyota|Prius v (hybrid)":"2190:2016,2017","Toyota|RAV4":"2191:2016,2017,2018;2192:2019;2193:2020;2194:2021,2022,2023,2024;2195:2025","Toyota|RAV4 (hybrid)":"2196:2016,2017,2018;2197:2019,2020,2021,2022;2198:2023;2199:2024;2200:2025;2201:2026","Toyota|Sequoia":"2202:2016;2203:2017,2018;2204:2019,2020,2021,2022","Toyota|Sequoia (hybrid)":"2205:2023,2024,2025;2206:2026","Toyota|Sienna":"2207:2016;2208:2017,2018,2019;2209:2020","Toyota|Sienna (hybrid)":"2210:2021,2022,2023,2024,2026;2211:2025","Toyota|Tacoma":"2212:2016;2213:2017;2214:2018;2215:2019;2216:2020,2021,2022,2023;2217:2024,2025,2026","Toyota|Tacoma (hybrid)":"2218:2024;2219:2025,2026","Toyota|Tundra":"2220:2016;2221:2017;2222:2018,2019;2223:2020;2204:2021;2224:2022,2025;2225:2023;2226:2024;2227:2026","Toyota|Tundra (hybrid)":"2228:2022,2023,2025;2229:2024;2230:2026","Toyota|Venza (hybrid)":"2231:2021,2022,2023,2024","Toyota|Yaris":"2232:2016;2233:2017,2018;2234:2019;1619:2020","Toyota|bZ":"2235:2026","Toyota|bZ4X":"2236:2023;2237:2024;2238:2025","Vinfast|VF 6":"2239:2025","Vinfast|VF 7":"2240:2025","Vinfast|VF 8":"2241:2023;2242:2025","Vinfast|VF 9":"2243:2024;2244:2025","Volkswagen|Arteon":"2245:2019;2246:2020;2247:2021;2248:2022;2249:2023;2250:2024","Volkswagen|Atlas":"2251:2018;2252:2019;2253:2020;2254:2021;2255:2022;2256:2023;2257:2024;2258:2025;2259:2026","Volkswagen|Beetle":"2260:2016;2261:2017;2262:2018;2263:2019","Volkswagen|CC":"2264:2016,2017","Volkswagen|Eos":"2265:2016","Volkswagen|GLI":"2266:2022;2267:2023;2268:2024;2269:2025;2270:2026","Volkswagen|Golf/GTI":"2271:2016;2272:2017;2273:2018;2274:2019;2275:2020;2276:2021;2277:2022;2278:2023;2279:2024;2280:2025,2026","Volkswagen|Golf/GTI (electric)":"2281:2016;2282:2017,2018,2019","Volkswagen|ID. Buzz":"2283:2025","Volkswagen|ID.4":"2284:2021;2285:2022;2286:2023;2287:2024;2288:2025;2289:2026","Volkswagen|Jetta":"2290:2016;2291:2017;2292:2018;2293:2019;2294:2020;2295:2021;2296:2022;2297:2023;2298:2024;2299:2025;2300:2026","Volkswagen|Jetta (hybrid)":"2301:2016","Volkswagen|Passat":"2302:2016;2303:2017;2304:2018;2305:2019;2306:2020;2307:2021,2022","Volkswagen|Taos":"2308:2022,2023;2309:2024;2310:2025;2311:2026","Volkswagen|Tiguan":"2312:2016;2313:2017;2314:2018;2315:2019;2316:2020;2317:2021;2318:2022;2319:2023;2320:2024;2321:2025;2322:2026","Volkswagen|Touareg":"2323:2016;2324:2017","Volvo|C40":"2325:2022,2023;2326:2024","Volvo|EC40":"2327:2025,2026","Volvo|EX30":"2328:2025;2329:2026","Volvo|EX40":"2330:2025,2026","Volvo|EX90":"2331:2025;2332:2026","Volvo|S60":"2333:2016;2334:2017;2335:2018;2336:2019;2337:2020;2338:2021;2339:2022","Volvo|S60 (hybrid)":"2340:2023,2024;2341:2025","Volvo|S80":"2342:2016","Volvo|S90":"2343:2017;2344:2018;2345:2019;2346:2020;2347:2021;2348:2022","Volvo|S90 (hybrid)":"2349:2023;2350:2024;2351:2025;2352:2026","Volvo|V60":"2353:2016;2354:2017;2355:2018;2356:2019;2357:2020,2021;2358:2022","Volvo|V60 (hybrid)":"2359:2023;2360:2024;2361:2025;2362:2026","Volvo|V90":"2363:2017;2364:2018;2365:2019;2366:2020;2367:2021;2368:2022","Volvo|V90 (hybrid)":"2369:2023,2024,2025,2026","Volvo|XC40":"2370:2019;2371:2020;2372:2021;2373:2022","Volvo|XC40 (electric)":"2374:2021;2375:2022,2023;2376:2024","Volvo|XC40 (hybrid)":"2377:2023;2378:2024;2379:2025;2380:2026","Volvo|XC60":"2381:2016;2382:2017;2383:2018;2384:2019;2385:2020;2386:2021;2387:2022","Volvo|XC60 (hybrid)":"2388:2023;2389:2024;2390:2025,2026","Volvo|XC70":"2391:2016","Volvo|XC90":"2392:2016,2017;2393:2018;2394:2019;2395:2020;2396:2021;2397:2022","Volvo|XC90 (hybrid)":"2398:2023;2399:2024;2400:2025;2401:2026","smart|fortwo":"2402:2016;2403:2017,2018;2404:2019"};
// Variant picker (after year): options that differ in gas mileage, e.g. hybrid vs gas, engine, drivetrain, trim group. Source: EPA fueleconomy.gov.
// Maintenance does not vary by variant: m comes only from the odometer bracket, so no per-variant maintenance data exists.
type CarVariant = { tag: string; label: string; city: number; hwy: number; comb: number; kwh: number };
function carVariants(make: string, model: string, year: number): CarVariant[] {
  const idx = VARIANT_INDEX[make + "|" + model];
  if (!idx) return [];
  let listId = -1;
  for (const part of idx.split(";")) {
    const [l, ys] = part.split(":");
    if (ys.split(",").includes(String(year))) { listId = parseInt(l, 10); break; }
  }
  if (listId < 0) return [];
  type Raw = { pw: string; trim: string; eng: string; drv: string; extra: string; trans: string; city: number; hwy: number; comb: number; kwh: number };
  const raw: Raw[] = VARIANT_LISTS[listId].split(",").map((id: string) => {
    const f = VARIANT_DEFS[parseInt(id, 10)].split(",");
    const wd = (i: number) => VARIANT_WORDS[parseInt(f[i], 10)];
    return { pw: wd(0), trim: wd(1), eng: wd(2), drv: wd(3), extra: wd(4), trans: wd(5), city: parseInt(f[6], 10), hwy: parseInt(f[7], 10), comb: parseInt(f[8], 10), kwh: f[9] ? parseFloat(f[9]) : 0 };
  });
  const join = (d: Raw, keys: (keyof Raw)[], sep: string) => keys.map((k: keyof Raw) => String(d[k])).filter((x: string) => x !== "").join(sep);
  const baseKeys: (keyof Raw)[] = ["pw", "trim", "eng", "drv", "extra"];
  const count: Record<string, number> = {};
  for (const d of raw) { const k = join(d, baseKeys, "|"); count[k] = (count[k] ?? 0) + 1; }
  const multiDrive = new Set(raw.map((d: Raw) => d.drv)).size > 1;
  const drv: (keyof Raw)[] = multiDrive ? ["drv"] : [];
  const levels: (keyof Raw)[][] = [["pw", "trim", ...drv], ["pw", "trim", "eng", ...drv], ["pw", "trim", "eng", "drv"], ["pw", "trim", "eng", "drv", "extra"], ["pw", "trim", "eng", "drv", "extra", "trans"]];
  let lv = levels[levels.length - 1];
  for (const L of levels) {
    if (new Set(raw.map((d: Raw) => join(d, L, " "))).size === raw.length && raw.every((d: Raw) => join(d, L, " ") !== "")) { lv = L; break; }
  }
  return raw.map((d: Raw) => ({
    tag: join(d, lv, " ") || join(d, ["eng", "drv"], " "),
    label: join(d, count[join(d, baseKeys, "|")] > 1 || lv.includes("trans") ? [...baseKeys, "trans"] : baseKeys, " · "),
    city: d.city, hwy: d.hwy, comb: d.comb, kwh: d.kwh,
  }));
}
// The picked variant tags the model name: "Camry (hybrid)" + "Hybrid AWD" -> "Camry Hybrid AWD".
function carDisplayName(model: string, v: CarVariant | null): string {
  if (!v) return model;
  return model.replace(/ \((gas|hybrid|electric)\)$/, "") + " " + v.tag;
}
function carDataLabel(c: CatalogCar): "electric" | "full data" | "MPG only" {
  return c.electric ? "electric" : c.tco5 !== null && c.fuel5 !== null ? "full data" : "MPG only";
}
// Odometer: six one-digit boxes. The reading counts only when all six are filled (037218 = 37,218). All empty = optional, skipped.
// Anything partial is ignored for the math (age only).
function odometerFromDigits(digits: string[]): { value: number; state: "empty" | "partial" | "full" } {
  const filled = digits.filter((d: string) => /^\d$/.test(d)).length;
  if (filled === 0) return { value: 0, state: "empty" };
  if (filled < 6 || digits.length !== 6) return { value: 0, state: "partial" };
  return { value: parseInt(digits.join(""), 10), state: "full" };
}
// Odometer photo check (own or finance). The reading is read-only: it only fills from the photo, and a bad reading means a retake. No typed correction.
// No AI and no API calls in the app: matching the dashboard to the car belongs to a back-end referral audit, not built here.
// Rules that run for real here: blur (Laplacian variance of the photo), digits/number format, lower than the last saved odometer, and outliers against the car's age.
// ODO_MAX_MI_PER_CAR_YEAR is a prototype heuristic for gig-driver wear, not a published figure.
const ODO_MAX_DIGITS = 6;
const ODO_BLUR_MIN = 40; // Laplacian variance of a 160px grayscale copy; sharp samples score far above, blurred ones far below
const ODO_MAX_MI_PER_CAR_YEAR = 40000;
type OdoCheckInput = { raw: string; blur: number | null; lastSaved: number | null; carYear: number; thisYear: number };
type OdoCheck = { ok: boolean; value: number; reasons: string[] };
function laplacianVariance(gray: ArrayLike<number>, w: number, h: number): number {
  let n = 0, sum = 0, sumSq = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const l = gray[i - 1] + gray[i + 1] + gray[i - w] + gray[i + w] - 4 * gray[i];
      sum += l; sumSq += l * l; n++;
    }
  }
  if (n === 0) return 0;
  const mean = sum / n;
  return sumSq / n - mean * mean;
}
function checkOdometerReading(i: OdoCheckInput): OdoCheck {
  const reasons: string[] = [];
  if (i.blur !== null && i.blur < ODO_BLUR_MIN) reasons.push("The photo is too blurry to read. Retake it with the odometer in focus.");
  const raw = i.raw.replace(/[,\s]/g, "");
  let value = 0;
  if (raw === "") reasons.push("No number was found in the photo.");
  else if (!/^\d+$/.test(raw)) reasons.push(`The reading isn't a number: “${i.raw.trim()}”.`);
  else if (raw.replace(/^0+(?=\d)/, "").length > ODO_MAX_DIGITS) reasons.push(`The reading has ${raw.length} digits; an odometer shows at most ${ODO_MAX_DIGITS}.`);
  else {
    value = parseInt(raw, 10);
    if (value <= 0) reasons.push("The reading is 0 miles.");
    if (i.lastSaved !== null && value < i.lastSaved) reasons.push(`${value.toLocaleString()} mi is lower than your last saved odometer, ${i.lastSaved.toLocaleString()} mi.`);
    const maxMiles = ODO_MAX_MI_PER_CAR_YEAR * (Math.max(i.thisYear - i.carYear, 0) + 1);
    if (value > maxMiles) reasons.push(`${value.toLocaleString()} mi is too high for a ${i.carYear} (more than ${maxMiles.toLocaleString()} mi).`);
  }
  return { ok: reasons.length === 0, value: reasons.length === 0 ? value : 0, reasons };
}
// Job time for per-hour, priority: 1) the app's stated time ("App says __ min"), 2) the rolling average minutes
// for that job type from completed runs, 3) an educated guess ("estimate").
const GUESS_AVG_SPEED_MPH = 25; // assumed local average speed
const GUESS_HANDLING_MIN: Record<string, number> = { Delivery: 8, "Shop & deliver": 25, Roadie: 15 };
const GUESS_HANDLING_DEFAULT_MIN = 10; // job types not listed above
// Job types in the app mapped to the guess categories above.
const JOB_TYPE_GUESS_CATEGORY: Record<string, string> = { DoorDash: "Delivery", Uber: "Delivery", Grubhub: "Delivery", "Walmart Spark": "Delivery", "Amazon Flex": "Delivery", Favor: "Shop & deliver", Instacart: "Shop & deliver", Roadie: "Roadie" };
type TimeSource = "app time" | "your average" | "estimate";
// Shop & deliver estimate: handling = items × min per item + drop-offs × min per drop-off.
// Min per item starts at 2 and min per drop-off at 5; both are adjustable; the driver's own tracked averages replace them later.
// Minutes per item (shop-and-deliver) is a single combined average: it covers shopping, checkout (getting items on the belt,
// bagging, payment) and everything else in the store. It is not a separate checkout line item. It starts at 2 minutes and
// narrows to the driver's real average as trips are logged.
// Drop-off count defaults to 1. With no item count, the old flat handling (25 min) is used.
const SHOP_MIN_PER_ITEM_START = 2;
const SHOP_MIN_PER_DROP_START = 5;
const SHOP_DROP_COUNT_DEFAULT = 1;
function isShopAndDeliver(jobType: string): boolean {
  return (JOB_TYPE_GUESS_CATEGORY[jobType] ?? jobType) === "Shop & deliver";
}
// Drive time (miles ÷ 25 mph) covers the drive to the pickup and between stops; the return drive is excluded. Handling is added on top.
function guessMinutes(miles: number, jobType: string, itemCount = 0, minPerItem = SHOP_MIN_PER_ITEM_START, dropCount = SHOP_DROP_COUNT_DEFAULT, minPerDrop = SHOP_MIN_PER_DROP_START): number {
  let handling = GUESS_HANDLING_MIN[JOB_TYPE_GUESS_CATEGORY[jobType] ?? jobType] ?? GUESS_HANDLING_DEFAULT_MIN;
  if (isShopAndDeliver(jobType) && itemCount > 0) {
    handling = itemCount * (minPerItem > 0 ? minPerItem : SHOP_MIN_PER_ITEM_START) + dropCount * (minPerDrop > 0 ? minPerDrop : SHOP_MIN_PER_DROP_START);
  }
  return (miles > 0 ? (miles / GUESS_AVG_SPEED_MPH) * 60 : 0) + handling;
}
function chooseJobMinutes(appMin: number, avgMin: number, miles: number, jobType: string, itemCount = 0, minPerItem = SHOP_MIN_PER_ITEM_START, dropCount = SHOP_DROP_COUNT_DEFAULT, minPerDrop = SHOP_MIN_PER_DROP_START): { minutes: number; source: TimeSource } {
  if (appMin > 0) return { minutes: appMin, source: "app time" };
  if (avgMin > 0) return { minutes: avgMin, source: "your average" };
  return { minutes: guessMinutes(miles, jobType, itemCount, minPerItem, dropCount, minPerDrop), source: "estimate" };
}
// Done with gig flow: decision on how many open gigs match (open and met at pickup).
const DONE_FLOW: { nodes: { id: string; label: string; kind?: "box" | "decision" | "terminal" }[]; edges: { from: string; to: string; label?: string }[] } = {
  nodes: [
    { id: "done", label: "Done with gig", kind: "terminal" },
    { id: "count", label: "How many open gigs match?", kind: "decision" },
    { id: "none", label: "No open gigs" },
    { id: "pick", label: "Pick list" },
    { id: "photo", label: "Closing odometer photo" },
    { id: "miles", label: "miles = end − start" },
    { id: "avg", label: "Rolling average" },
    { id: "ads", label: "Ads off for the day", kind: "terminal" },
  ],
  edges: [
    { from: "done", to: "count" },
    { from: "count", to: "none", label: "none" },
    { from: "count", to: "photo", label: "one" },
    { from: "count", to: "pick", label: "more than one" },
    { from: "pick", to: "photo" },
    { from: "photo", to: "miles" },
    { from: "miles", to: "avg" },
    { from: "avg", to: "ads" },
  ],
};
// ==== GIGGITY LOGIC END ====

const MOCK_GIGS = [
  { gig: "Sample Roadie gig", type: "Roadie", minutes: 52 },
  { gig: "Sample DoorDash order", type: "DoorDash", minutes: 24 },
  { gig: "Sample Favor run", type: "Favor", minutes: 38 },
];
const money = (v: number) => (v < 0 ? "−$" : "$") + Math.abs(v).toFixed(2);
const cents = (v: number) => (v < 0 ? "−" : "") + (Math.round(Math.abs(v) * 1000) / 10).toFixed(1) + "¢";
const clock = (ms: number) => { const s = Math.max(Math.floor(ms / 1000), 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

// Saved car profile: Accept on the odometer reading saves it; Restore puts these values back.
type SavedCar = { make: string; model: string; year: string; variant: string; odo: string[]; photo: string };
const variantKey = (v: CarVariant) => `${v.label}|${v.comb}`;
export default function App() {
  const theme = useGrokTheme();
  const [branch, setBranch] = useState<"" | "own" | "rent">("");
  const [year, setYear] = useState<string>("");
  const [make, setMake] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [variant, setVariant] = useState<string>("");
  const [odoPhoto, setOdoPhoto] = useState<string>("");
  const [accepted, setAccepted] = useState<boolean>(false);
  const [odoRun, setOdoRun] = useState<number>(0);
  type OdoState = { status: "idle" | "checking" | "ok" | "retake" | "noocr"; reasons: string[]; sim: boolean };
  const [odoCheck, setOdoCheck] = useState<OdoState>({ status: "idle", reasons: [], sim: false });
  const [saved, setSaved] = useState<SavedCar | null>(null);
  const [odoDigits, setOdoDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const odoRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [kwhPrice, setKwhPrice] = useState<string>("");
  const [consEdit, setConsEdit] = useState<string | null>(null);
  const [mEdit, setMEdit] = useState<string | null>(null);
  const [mpgEdit, setMpgEdit] = useState<string | null>(null);
  const [gas, setGas] = useState<string>("");
  const [gasDisc, setGasDisc] = useState<string>("");
  const [promo, setPromo] = useState<string>("");
  const [rentTotal, setRentTotal] = useState<string>("");
  const [months, setMonths] = useState<string>("");
  const [weeks, setWeeks] = useState<string>("");
  const [days, setDays] = useState<string>("");
  const [hrsDay, setHrsDay] = useState<string>("");
  const [daysWk, setDaysWk] = useState<string>("");
  const [wTyped, setWTyped] = useState<string>("");
  const [mpd, setMpd] = useState<string>("");
  const [info, setInfo] = useState<boolean>(false);
  const [ack, setAck] = useState<boolean>(false);
  const [payout, setPayout] = useState<string>("");
  const [miles, setMiles] = useState<string>("");
  const [minutes, setMinutes] = useState<string | null>(null);
  const [itemCount, setItemCount] = useState<string>("");
  const [minPerItem, setMinPerItem] = useState<string>(String(SHOP_MIN_PER_ITEM_START));
  const [dropCount, setDropCount] = useState<string>(String(SHOP_DROP_COUNT_DEFAULT));
  const [minPerDrop, setMinPerDrop] = useState<string>(String(SHOP_MIN_PER_DROP_START));
  const [jobType, setJobType] = useState<string>("Roadie");
  const [runs, setRuns] = useState<RunAvg[]>(SAMPLE_RUNS);
  const [loop, setLoop] = useState<Loop>(LOOP_START);
  const [camera, setCamera] = useState<"" | "start" | "close">("");
  const [gigIdx, setGigIdx] = useState<number>(0);
  const [doneOpen, setDoneOpen] = useState<boolean>(false);
  const [startOdo, setStartOdo] = useState<string>("");
  const [endOdo, setEndOdo] = useState<string>("");
  const [flowView, setFlowView] = useState<"own" | "rent">("own");
  const [now, setNow] = useState<number>(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const makes = carMakes();
  const makeOk = matchOption(make, makes);
  const models = makeOk ? carModels(makeOk) : [];
  const modelOk = makeOk ? matchOption(model, models) : "";
  const years = makeOk && modelOk ? carYears(makeOk, modelOk) : [];
  const yearOk = modelOk && years.includes(year) ? year : "";
  const pickedCar = makeOk && modelOk && yearOk ? findCatalogCar(parseInt(yearOk, 10), makeOk, modelOk) : null;
  // The variant list is always for the current year's make and model.
  const variants: CarVariant[] = pickedCar ? carVariants(pickedCar.make, pickedCar.model, pickedCar.year) : [];
  const pickedVar: CarVariant | null = variants.find((v: CarVariant) => variantKey(v) === variant) ?? null;
  const electric = pickedCar !== null && pickedCar.electric;
  const car: SampleCar | null = pickedCar && !pickedCar.electric ? { year: pickedCar.year, make: pickedCar.make, model: pickedCar.model, mpg: pickedVar ? pickedVar.comb : (pickedCar.mpg as number), tco5: pickedCar.tco5, fuel5: pickedCar.fuel5 } : null;
  const odoRead = odometerFromDigits(odoDigits);
  // Own or finance: the odometer reading is required and must be accepted before anything after the car step shows. Rentals hide maintenance.
  const odoOk = branch !== "own" || (odoRead.state === "full" && accepted);
  const mAuto = pickedCar && odoRead.state === "full" ? maintPerMile(odoRead.value) : 0;
  const m = mEdit !== null ? parseNum(mEdit) : mAuto;
  const mpg = mpgEdit !== null ? parseNum(mpgEdit) : car ? car.mpg : 0;
  const effGas = effectiveGasPrice(parseNum(gas), parseNum(gasDisc));
  const cons = consEdit !== null ? parseNum(consEdit) : pickedCar && pickedCar.electric ? (pickedVar && pickedVar.kwh > 0 ? pickedVar.kwh : (pickedCar.kwhPerMile as number)) : 0;
  const g = electric ? electricPerMile(parseNum(kwhPrice), cons) : gasPerMile(effGas, mpg);
  const c = costPerMile(m, g);
  const rDays = rentalDays(parseNum(months), parseNum(weeks), parseNum(days));
  const r = rentPerDay(parseNum(rentTotal), rDays);
  const hd = parseNum(hrsDay);
  const dw = parseNum(daysWk);
  const wt = parseNum(wTyped);
  const w = hd > 0 && dw > 0 ? weeklyHours(hd, dw) : wt;
  const h = hoursPerDay(hd, dw, wt);
  const milesDay = parseNum(mpd);
  const vDay = vehicleCostPerDay(branch === "rent" ? "rent" : "own", r, m, milesDay);
  const o = overheadPerHour(vDay, g, milesDay, h);
  const avgMin = avgMinutesFor(runs, jobType);
  const appMinStr = minutes ?? "";
  // An emptied drop-off count means the default of 1.
  const jobTime = chooseJobMinutes(parseNum(appMinStr), avgMin, parseNum(miles), jobType, parseNum(itemCount), parseNum(minPerItem), dropCount.trim() === "" ? SHOP_DROP_COUNT_DEFAULT : parseNum(dropCount), parseNum(minPerDrop));
  const minutesStr = jobTime.minutes > 0 ? String(Math.round(jobTime.minutes * 10) / 10) : "";
  const payTotal = payoutWithPromo(parseNum(payout), parseNum(promo));
  const pm = perMilePay(payTotal, parseNum(miles), g);
  const ph = perHourPay(payTotal, parseNum(minutesStr), o);
  const adFree = isAdFree(loop.adFreeUntil, now);
  const open = loop.timers.filter((t: Timer) => t.status === "open");
  const eligible = doneList(loop);
  const picked = loop.timers.find((t: Timer) => t.id === loop.pickId) ?? null;

  const small = { fontSize: theme.font.label.fontSize, color: theme.text.secondary, margin: "8px 0 0" };
  const stack = { display: "flex", flexDirection: "column" as const, gap: 12 };
  const row = { display: "flex", flexWrap: "wrap" as const, gap: 10, alignItems: "flex-end" as const };
  const resetCar = () => { setMEdit(null); setMpgEdit(null); setConsEdit(null); setVariant(""); };
  const blankOdo = ["", "", "", "", "", ""];
  const clearOdo = () => { setOdoDigits(blankOdo); setOdoPhoto(""); setAccepted(false); setOdoCheck({ status: "idle", reasons: [], sim: false }); };
  // Editing make or model clears everything after it: year, variant, odometer photo and reading, gas price.
  const clearAfterEdit = () => { resetCar(); clearOdo(); if (branch === "own") { setGas(""); setGasDisc(""); setKwhPrice(""); } };
  const dirty = saved !== null && (saved.make !== make || saved.model !== model || saved.year !== year || saved.variant !== variant || saved.odo.join("") !== odoDigits.join("") || saved.photo !== odoPhoto || !accepted);
  const acceptCar = () => { setSaved({ make, model, year, variant, odo: [...odoDigits], photo: odoPhoto }); setAccepted(true); };
  const restoreCar = () => { if (!saved) return; setMake(saved.make); setModel(saved.model); setYear(saved.year); resetCar(); setVariant(saved.variant); setOdoDigits([...saved.odo]); setOdoPhoto(saved.photo); setAccepted(true); };
  // Own or finance odometer: photo in, reading out. Blur and value checks run on-device; a flagged reading forces a retake. No AI, no API calls.
  const lastSavedOdo = saved && saved.make === make && saved.model === model && odometerFromDigits(saved.odo).state === "full" ? odometerFromDigits(saved.odo).value : null;
  const loadImg = (url: string) => new Promise<any>((res: (v: any) => void) => { const img = new Image(); img.onload = () => res(img); img.onerror = () => res(null); img.src = url; });
  const measureBlur = async (url: string): Promise<number | null> => {
    try {
      const img = await loadImg(url); if (!img) return null;
      const w = 160, h = Math.max(8, Math.round((img.height * w) / img.width));
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const cx: any = cv.getContext("2d"); cx.drawImage(img, 0, 0, w, h);
      const d = cx.getImageData(0, 0, w, h).data; const gray: number[] = [];
      for (let k = 0; k < w * h; k++) gray.push(0.299 * d[k * 4] + 0.587 * d[k * 4 + 1] + 0.114 * d[k * 4 + 2]);
      return laplacianVariance(gray, w, h);
    } catch { return null; }
  };
  // Real on-device OCR only where the browser has the TextDetector API; otherwise null (no reading is invented).
  const readOcr = async (url: string): Promise<string | null> => {
    const TD = (window as any).TextDetector; if (!TD) return null;
    try {
      const img = await loadImg(url); if (!img) return null;
      const found: any[] = await new TD().detect(img);
      const runs = found.map((f: any) => String(f.rawValue)).join(" ").match(/\d[\d,\s]*\d|\d/g) ?? [];
      return runs.sort((a: string, b: string) => b.length - a.length)[0] ?? "";
    } catch { return null; }
  };
  const processPhoto = async (url: string, simRaw: string | null) => {
    try { await processPhotoInner(url, simRaw); } finally { setOdoRun((n: number) => n + 1); }
  };
  const processPhotoInner = async (url: string, simRaw: string | null) => {
    setOdoPhoto(url); setAccepted(false); setOdoDigits(blankOdo);
    setOdoCheck({ status: "checking", reasons: [], sim: simRaw !== null });
    const blur = await measureBlur(url);
    const raw = simRaw !== null ? simRaw : await readOcr(url);
    const yr = new Date(now).getFullYear();
    if (raw === null) {
      const blurry = blur !== null && blur < ODO_BLUR_MIN;
      setOdoCheck({ status: "noocr", reasons: blurry ? ["The photo is too blurry to read. Retake it with the odometer in focus."] : [], sim: false });
      return;
    }
    const r = checkOdometerReading({ raw, blur, lastSaved: lastSavedOdo, carYear: pickedCar ? pickedCar.year : yr, thisYear: yr });
    if (r.ok) { setOdoDigits(String(r.value).padStart(6, "0").split("")); setOdoCheck({ status: "ok", reasons: [], sim: simRaw !== null }); }
    else setOdoCheck({ status: "retake", reasons: r.reasons, sim: simRaw !== null });
  };
  // Sample photo drawn in the page (for the prototype only): a dark dash with the digits; "blurry" is the same picture shrunk and stretched back.
  const samplePhoto = (digits: string, blurry: boolean) => {
    const cv = document.createElement("canvas"); cv.width = 320; cv.height = 200;
    const cx: any = cv.getContext("2d");
    cx.fillStyle = "#1f2226"; cx.fillRect(0, 0, 320, 200);
    cx.strokeStyle = "#6b7280"; cx.lineWidth = 4; cx.beginPath(); cx.arc(70, 100, 52, 0, Math.PI * 2); cx.stroke(); cx.beginPath(); cx.arc(250, 100, 52, 0, Math.PI * 2); cx.stroke();
    cx.fillStyle = "#101214"; cx.fillRect(100, 78, 120, 44);
    cx.fillStyle = "#e8e8e8"; cx.font = "bold 30px monospace"; cx.textAlign = "center"; cx.fillText(digits, 160, 112);
    cx.font = "12px monospace"; cx.fillStyle = "#9ca3af"; cx.fillText("ODO  mi", 160, 138);
    if (!blurry) return cv.toDataURL("image/png");
    const sm = document.createElement("canvas"); sm.width = 20; sm.height = 12;
    (sm.getContext("2d") as any).drawImage(cv, 0, 0, 20, 12);
    const out = document.createElement("canvas"); out.width = 320; out.height = 200;
    const ox: any = out.getContext("2d"); ox.imageSmoothingEnabled = true; ox.drawImage(sm, 0, 0, 320, 200);
    return out.toDataURL("image/png");
  };
  const simulate = (kind: string) => {
    const spec: Record<string, [string, boolean]> = { clear: ["075412", false], blur: ["075412", true], lower: ["061030", false], junk: ["9999999", false], old: ["199999", false] };
    const [digits, blurry] = spec[kind];
    processPhoto(samplePhoto(digits, blurry), digits);
  };

  const chip = (name: string, value: string, formula: string) => (
    <div key={name} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minWidth: 108, padding: "12px 16px", borderRadius: 999, border: `2px solid ${theme.border.focus}`, background: theme.fill.accentSubtle, boxSizing: "border-box" }}>
      <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{name}</div>
      <div style={{ fontSize: theme.font.heading3.fontSize, fontWeight: 600, color: theme.text.primary }}>{value}</div>
      <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.tertiary }}>{formula}</div>
    </div>
  );
  const chips = (items: ReturnType<typeof chip>[]) => <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>{items}</div>;
  const tile = (value: "own" | "rent", title: string, sub: string) => {
    const on = branch === value;
    return (
      <div role="button" tabIndex={0} onClick={() => setBranch(value)}
        style={{ flex: "1 1 140px", minHeight: 84, padding: 16, boxSizing: "border-box", cursor: "pointer", borderRadius: 16, border: `2px solid ${on ? theme.border.focus : theme.border.default}`, background: on ? theme.fill.accentSubtle : "transparent" }}>
        <div style={{ fontSize: theme.font.heading3.fontSize, fontWeight: 600, color: theme.text.primary }}>{title}</div>
        <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{sub}</div>
      </div>
    );
  };
  const box = (children: ReturnType<typeof chip>, dashed: boolean) => (
    <div style={{ border: `${dashed ? "2px dashed" : "1px solid"} ${theme.border.default}`, borderRadius: 12, padding: 16, marginTop: 12 }}>{children}</div>
  );

  const carFields = (withM: boolean) => {
    const tab = withM ? "own" : "rent";
    const boxStyle = { width: 34, height: 42, textAlign: "center" as const, fontSize: 18, borderRadius: 8, border: `1px solid ${theme.border.default}`, background: theme.bg.base, color: theme.text.primary };
    const suggestBox = { display: "flex", flexWrap: "wrap" as const, gap: 6 };
    const suggestBtn = { padding: "6px 10px", borderRadius: 999, border: `1px solid ${theme.border.default}`, background: theme.bg.base, color: theme.text.primary, cursor: "pointer", fontSize: theme.font.label.fontSize };
    const comboStyle = { width: "100%", boxSizing: "border-box" as const, height: 42, padding: "0 12px", borderRadius: 8, border: `1px solid ${theme.border.default}`, background: theme.bg.base, color: theme.text.primary, fontSize: 16 };
    const onOdoKey = (i: number, e: any) => {
      const key: string = e.key;
      if (key === "Backspace") {
        e.preventDefault();
        const next = [...odoDigits]; setAccepted(false);
        if (next[i]) { next[i] = ""; setOdoDigits(next); }
        else if (i > 0) { next[i - 1] = ""; setOdoDigits(next); odoRefs.current[i - 1]?.focus(); }
        return;
      }
      if (key === "ArrowLeft") { e.preventDefault(); odoRefs.current[i - 1]?.focus(); return; }
      if (key === "ArrowRight") { e.preventDefault(); odoRefs.current[i + 1]?.focus(); return; }
      if (key.length === 1 && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        if (!/^\d$/.test(key)) return; // letters and symbols: nothing entered, cursor stays
        const next = [...odoDigits]; next[i] = key; setOdoDigits(next); setAccepted(false);
        if (i < 5) odoRefs.current[i + 1]?.focus();
      }
    };
    const odoBoxes = (
            <div data-odometer-boxes="">
              <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{withM ? "Odometer reading (6 digits, required)" : "Odometer (optional)"}</div>
              <div style={{ display: "flex", gap: 6 }}>
                {odoDigits.map((d: string, i: number) => (
                  <input key={i} ref={(el: HTMLInputElement | null) => { odoRefs.current[i] = el; }} data-odo-digit={i} aria-label={`Odometer digit ${i + 1}`}
                    inputMode="numeric" pattern="[0-9]*" maxLength={1} value={d} autoComplete="off" readOnly={withM}
                    onKeyDown={(e: any) => { if (!withM) onOdoKey(i, e); }}
                    onChange={(e: any) => { if (withM) return; const v = String(e.target.value).replace(/\D/g, "").slice(-1); const next = [...odoDigits]; next[i] = v; setOdoDigits(next); setAccepted(false); if (v && i < 5) odoRefs.current[i + 1]?.focus(); }}
                    style={boxStyle} />
                ))}
              </div>
              {odoRead.state === "partial" && <div data-odo-msg="" style={{ fontSize: theme.font.label.fontSize, color: theme.text.danger }}>enter all 6 digits</div>}
              {odoRead.state === "full" && <div data-odo-msg="" style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{`${odoRead.value.toLocaleString()} miles`}</div>}
            </div>
    );
    return (
    <div style={stack}>
      <div data-vehicle-entry={tab} style={stack}>
        <input data-cascade="make" aria-label="make" placeholder="make" value={make} autoComplete="off"
          onChange={(e: any) => { setMake(e.target.value); setModel(""); setYear(""); clearAfterEdit(); }} style={comboStyle} list="giggity-makes" />
        <datalist id="giggity-makes">{makes.map((x: string) => <option key={x} value={x} />)}</datalist>
        {!makeOk && (
          <div data-suggest="make" style={suggestBox}>
            {makes.filter((x: string) => make.trim() !== "" && normKey(x).includes(normKey(make))).map((x: string) => (
              <button key={x} type="button" data-suggest-option={x} onClick={() => { setMake(x); setModel(""); setYear(""); clearAfterEdit(); }} style={suggestBtn}>{x}</button>
            ))}
          </div>
        )}
        {makeOk && (
          <div data-cascade-step="model">
            <input data-cascade="model" aria-label="model" placeholder="model" value={model} autoComplete="off"
              onChange={(e: any) => { setModel(e.target.value); setYear(""); clearAfterEdit(); }} style={comboStyle} list="giggity-models" />
            <datalist id="giggity-models">{models.map((x: string) => <option key={x} value={x} />)}</datalist>
            {!modelOk && <div data-suggest="model" style={{ ...suggestBox, marginTop: 6 }}>
              {models.filter((x: string) => !model || normKey(x).includes(normKey(model))).map((x: string) => (
                <button key={x} type="button" data-suggest-option={x} onClick={() => { setModel(x); setYear(""); clearAfterEdit(); }} style={suggestBtn}>{x}</button>
              ))}
            </div>}
          </div>
        )}
        {modelOk && (
          <div data-cascade-step="year" style={row}>
            <div>
              <Select label="Year" placeholder="Pick a year" options={years} value={year} onChange={(v: string) => { setYear(v); resetCar(); if (branch === "own") clearOdo(); }} />
            </div>
            {!withM && odoBoxes}
          </div>
        )}
        {pickedCar && (
          <div data-car-display="" style={{ fontSize: theme.font.heading3.fontSize, fontWeight: 600, color: theme.text.primary }}>{`${pickedCar.year} ${pickedCar.make} ${carDisplayName(pickedCar.model, pickedVar)}`}</div>
        )}
        {pickedCar && (
          <div data-cascade-step="variant" style={stack}>
            <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{variants.length > 0 ? "Variant (optional): pick the one that matches your car" : "Trim (optional)"}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {variants.map((v: CarVariant, i: number) => {
                const on = pickedVar !== null && variantKey(pickedVar) === variantKey(v);
                return (
                  <button key={variantKey(v)} type="button" data-variant-option={i} aria-pressed={on} onClick={() => { setVariant(variantKey(v)); setMpgEdit(null); setConsEdit(null); }}
                    style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2, padding: "8px 12px", borderRadius: 12, textAlign: "left", cursor: "pointer", border: `2px solid ${on ? theme.border.focus : theme.border.default}`, background: on ? theme.fill.accentSubtle : theme.bg.base, color: theme.text.primary }}>
                    <span style={{ fontSize: theme.font.label.fontSize }}>{v.label || v.tag}</span>
                    <span style={{ fontSize: theme.font.label.fontSize, fontWeight: 600 }}>{v.kwh > 0 ? `${v.comb} MPGe · ${(v.kwh * 100).toFixed(0)} kWh/100 mi` : `${v.comb} mpg`}</span>
                  </button>
                );
              })}
              <button type="button" data-variant-skip="" aria-pressed={pickedVar === null} onClick={() => { setVariant(""); setMpgEdit(null); setConsEdit(null); }}
                style={{ padding: "8px 12px", borderRadius: 12, cursor: "pointer", border: `2px solid ${pickedVar === null ? theme.border.focus : theme.border.default}`, background: pickedVar === null ? theme.fill.accentSubtle : theme.bg.base, color: theme.text.primary, fontSize: theme.font.label.fontSize }}>Not listed / skip</button>
            </div>
            {pickedVar && (
              <div data-variant-info="" style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>
                {`EPA city / highway / combined: ${pickedVar.city} / ${pickedVar.hwy} / ${pickedVar.comb}${pickedVar.kwh > 0 ? " MPGe" : " mpg"}.`}
                {!electric && effGas > 0 ? ` Gas cost at ${money(effGas)}/gal: ${cents(gasPerMile(effGas, pickedVar.hwy))} (highway) to ${cents(gasPerMile(effGas, pickedVar.city))} (city) per mile.` : ""}
              </div>
            )}
            {variants.length > 0 && <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.tertiary }}>Maintenance: same odometer bracket for every option.</div>}
          </div>
        )}
        {withM && pickedCar && (
          <div data-cascade-step="odometer" data-odo-run={odoRun} style={stack}>
            <div style={{ fontSize: theme.font.heading3.fontSize, fontWeight: 600, color: theme.text.primary }}>Snap a photo of your odometer</div>
            <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>The reading fills in from the photo and can't be typed. If it's wrong or flagged, retake the photo. Your photo may be reviewed if you use it to earn referral points.</div>
            <label style={{ ...suggestBtn, alignSelf: "flex-start", display: "inline-block" }}>
              {odoPhoto ? "Retake photo" : "Take photo"}
              <input type="file" accept="image/*" capture="environment" data-odo-photo="" style={{ display: "none" }}
                onChange={(e: any) => { const f = e.target.files && e.target.files[0]; if (f) { processPhoto(URL.createObjectURL(f), null); e.target.value = ""; } }} />
            </label>
            {odoPhoto && <img src={odoPhoto} alt="Odometer photo" data-odo-image="" style={{ maxWidth: "100%", maxHeight: 200, borderRadius: 12, objectFit: "contain", alignSelf: "flex-start" }} />}
            {odoCheck.status === "checking" && <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>Checking the photo…</div>}
            {odoCheck.status === "retake" && (
              <div data-odo-flag="" style={{ border: `2px solid ${theme.text.danger}`, borderRadius: 12, padding: 12 }}>
                <div style={{ fontWeight: 600, color: theme.text.danger }}>Retake required: this reading was thrown out</div>
                {odoCheck.reasons.map((r2: string) => <div key={r2} style={{ fontSize: theme.font.label.fontSize, color: theme.text.primary, marginTop: 4 }}>{`• ${r2}`}</div>)}
              </div>
            )}
            {odoCheck.status === "noocr" && (
              <div data-odo-noocr="" style={{ fontSize: theme.font.label.fontSize, color: theme.text.danger }}>
                {odoCheck.reasons.length > 0 ? odoCheck.reasons.join(" ") + " " : ""}This browser has no on-device text reader, so the reading can't fill in from this photo. Use a simulated photo below to try the flow.
              </div>
            )}
            {odoBoxes}
            {odoCheck.status === "ok" && !accepted && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                <span data-odo-ask="">{`We read: ${odoRead.value.toLocaleString()} mi. Is that right?`}</span>
                <Button label="Accept" variant="primary" onClick={acceptCar} />
              </div>
            )}
            {odoCheck.status === "ok" && !accepted && <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>Not right? Retake the photo.</div>}
            {odoRead.state === "full" && accepted && (
              <div data-odo-accepted="" style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{dirty ? "Changes not saved yet." : `Saved: ${odoRead.value.toLocaleString()} mi. Every field above is editable.`}</div>
            )}
            {odoRead.state === "full" && accepted && dirty && <div><Button label="Accept" variant="primary" onClick={acceptCar} /></div>}
            {!odoOk && <div data-odo-required="" style={{ fontSize: theme.font.label.fontSize, color: theme.text.danger }}>Required: a photo reading that passes the checks, then tap Accept to continue.</div>}
            {saved && <div><Button label="Restore" onClick={restoreCar} /></div>}
            <div data-odo-sim="" style={{ borderTop: `1px dashed ${theme.border.default}`, paddingTop: 8 }}>
              <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.tertiary }}>Sample data · prototype: simulated photos (this build has no on-device OCR; the blur and value checks run for real)</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                {[["clear", "Clear photo · 75,412"], ["blur", "Blurry photo"], ["lower", "Lower than last saved"], ["junk", "7-digit junk"], ["old", "Too high for age"]].map((x: string[]) => (
                  <button key={x[0]} type="button" data-sim-option={x[0]} onClick={() => simulate(x[0])} style={suggestBtn}>{x[1]}</button>
                ))}
              </div>
            </div>
          </div>
        )}
        {!makeOk && make.trim() !== "" && <p style={small}>No make matches. Check the spelling or pick from the list.</p>}
      </div>
      {withM && pickedCar && odoOk && mEdit === null && <p style={small}>{`m = ${(mAuto * 100).toFixed(1)}¢/mi, YourMechanic odometer bracket ${maintBracket(odoRead.value)?.label ?? ""}.`}</p>}
    </div>
    );
  };
  const carExtras = (withM: boolean) => {
    return (
      <>
      <div style={row}>
        {withM && <Input label="m ($/mile, editable)" value={mEdit !== null ? mEdit : pickedCar && odoOk ? mAuto.toFixed(4) : ""} onChange={(v: string) => setMEdit(v)} />}
        {!electric && <Input label="mpg (editable)" value={mpgEdit !== null ? mpgEdit : car ? String(car.mpg) : ""} onChange={(v: string) => setMpgEdit(v)} />}
        {electric && <Input label="Consumption kWh/mile" value={consEdit !== null ? consEdit : cons > 0 ? String(cons) : ""} onChange={(v: string) => setConsEdit(v)} />}
      </div>
      </>
    );
  };
  const gasField = () => electric ? (
    <div style={row} data-energy-inputs="electric">
      <Input label="Electricity ¢/kWh" value={kwhPrice} onChange={(v: string) => setKwhPrice(v)} />
      <div style={{ paddingBottom: 12, color: theme.text.secondary }}>{`g = ¢/kWh ÷ 100 × kWh/mile${g > 0 ? ` = ${cents(g)}/mi` : ""}`}</div>
    </div>
  ) : (
    <div style={row} data-energy-inputs="gas">
      <Input label="$g" placeholder="3.09" value={gas} onChange={(v: string) => setGas(v)} />
      <div style={{ paddingBottom: 12, color: theme.text.secondary }}>/gallon</div>
      <Input label="Gas discount ¢/gallon (optional)" value={gasDisc} onChange={(v: string) => setGasDisc(v)} />
      {parseNum(gasDisc) > 0 && parseNum(gas) > 0 && <div style={{ paddingBottom: 12, color: theme.text.secondary }}>{`Effective $g = ${money(effGas)}/gallon`}</div>}
    </div>
  );
  const hoursFields = () => (
    <div style={stack}>
      <div style={row}>
        <Input label="hrs/day" placeholder="8" value={hrsDay} onChange={(v: string) => setHrsDay(v)} />
        <div style={{ paddingBottom: 12, color: theme.text.secondary }}>×</div>
        <Input label="days/week" placeholder="5" value={daysWk} onChange={(v: string) => setDaysWk(v)} />
        <div style={{ paddingBottom: 12, color: theme.text.secondary }}>=</div>
        <Input label="w weekly hours" placeholder="40" value={hd > 0 && dw > 0 ? String(w) : wTyped} onChange={(v: string) => { setWTyped(v); setHrsDay(""); }} />
      </div>
      {chips([chip("hours per day", h > 0 ? h.toFixed(2) : "—", "h"), chip("weekly hours", w > 0 ? String(w) : "—", "w")])}
    </div>
  );
  const milesField = () => <Input label="Miles per day" placeholder="150" value={mpd} onChange={(v: string) => setMpd(v)} />;

  return (
    <Page title="Giggity" summary="Offer calculator prototype for gig drivers: set up your car once, then see per-mile and per-hour pay on every offer." width="column">
      <Section id="start" heading="Start">
        {adFree
          ? <p style={{ ...small, margin: 0 }}>Ad-free today</p>
          : <div style={{ border: `2px dashed ${theme.border.default}`, borderRadius: 12, padding: 14, textAlign: "center", color: theme.text.tertiary, fontSize: theme.font.label.fontSize }}>Ad slot · snap your odometer at the start and end of a gig to remove ads for the day</div>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 16 }}>
          {tile("own", "Own or Finance", "Your own car")}
          {tile("rent", "Rent or Lease", "Rental covers upkeep")}
        </div>
      </Section>

      {branch === "own" && (
        <Section id="own-car" heading="1 · Make, model, year and odometer">
          {carFields(true)}
          {carExtras(true)}
        </Section>
      )}
      {branch === "own" && odoOk && (
        <Section id="own-gas" heading={electric ? "2 · Electricity price" : "2 · Gas price"}>
          {gasField()}
        </Section>
      )}
      {branch === "own" && odoOk && (
        <Section id="own-cost" heading="3 · Cost per mile">
          {chips([chip("maintenance and wear", m > 0 ? cents(m) : "—", "m"), chip(electric ? "electricity cost per mile" : "gas cost per mile", g > 0 ? cents(g) : "—", electric ? "g = ¢/kWh ÷ 100 × kWh/mile" : "g = $g ÷ mpg"), chip("cost per mile", m + g > 0 ? cents(c) : "—", "c = m + g")])}
        </Section>
      )}
      {branch === "own" && odoOk && (
        <Section id="own-timing" heading="4 · Job timing">
          <Text>Minutes per job come from offer screenshots and screen reads, and the rolling average of completed runs fills them in on each offer.</Text>
        </Section>
      )}
      {branch === "own" && odoOk && (
        <Section id="own-overhead" heading="5 · Miles and hours">
          <div style={stack}>
            {milesField()}
            {hoursFields()}
          </div>
          {chips([chip("per-hour overhead", h > 0 ? money(o) : "—", "o = (m × miles + g × miles) ÷ h")])}
          <p style={small}>{`Vehicle cost per day m × miles = ${money(vDay)}. Daily overhead with gas = ${money(dailyOverhead(vDay, g, milesDay))}.`}</p>
        </Section>
      )}

      {branch === "rent" && (
        <Section id="rent-car" heading="1 · Make, model, year and odometer">
          {carFields(false)}
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-gas" heading={electric ? "2 · Electricity price" : "2 · Gas price"}>
          {gasField()}
          {electric
            ? chips([chip("consumption kWh/mile", cons > 0 ? String(cons) : "—", "kWh/mile"), chip("electricity cost per mile", g > 0 ? cents(g) : "—", "g = ¢/kWh ÷ 100 × kWh/mile")])
            : chips([chip("miles per gallon", mpg > 0 ? String(mpg) : "—", "mpg"), chip("gas cost per mile", g > 0 ? cents(g) : "—", "g = $g ÷ mpg")])}
          {carExtras(false)}
          <p style={small}>{electric ? "Per-mile overhead for renters is electricity only, since the rental covers maintenance." : "Per-mile overhead for renters is gas only, since the rental covers maintenance."}</p>
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-cost" heading="3 · Rental cost">
          <div style={row}>
            <Input label="Total cost $" placeholder="239.46" value={rentTotal} onChange={(v: string) => setRentTotal(v)} />
            <Input label="months" placeholder="0" value={months} onChange={(v: string) => setMonths(v)} />
            <Input label="weeks" placeholder="1" value={weeks} onChange={(v: string) => setWeeks(v)} />
            <Input label="days" placeholder="0" value={days} onChange={(v: string) => setDays(v)} />
          </div>
          {chips([chip("rental cost per day", r > 0 ? money(r) : "—", `r = total ÷ ${rDays || "days"}`)])}
          <p style={small}>A month counts as 30 days and a week as 7.</p>
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-hours" heading="4 · About how many hours are you gonna work per week?">
          {hoursFields()}
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-miles" heading="5 · Miles per day">
          {milesField()}
        </Section>
      )}
      {branch === "rent" && (
        <Section id="rent-overhead" heading="6 · Per-hour overhead">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
            {chip("per-hour overhead", h > 0 ? money(o) : "—", "o = (r + g × miles) ÷ h")}
            <Button label="ⓘ" onClick={() => setInfo(true)} />
          </div>
          <p style={small}>{`Daily overhead r + g × miles/day = ${money(dailyOverhead(r, g, milesDay))}.`}</p>
          {info && (
            <div role="dialog" style={{ border: `1px solid ${theme.border.strong}`, borderRadius: 16, padding: 16, marginTop: 12, background: theme.bg.elevated }}>
              <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 6 }}>ⓘ Disclaimers</div>
              <div style={{ color: theme.text.primary }}>{DISCLAIMER_INTRO}</div>
              <div style={{ margin: "8px 0" }}>
                {DISCLAIMER_LINES.map((l: string) => <div key={l} data-disclaimer-line="" style={{ color: theme.text.primary, padding: "2px 0" }}>{`• ${l}`}</div>)}
              </div>
              <div style={{ color: theme.text.secondary, fontStyle: "italic" }}>{DISCLAIMER_FOOTER}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
                <Button label="Close" onClick={() => setInfo(false)} />
                <Button label="I got it" variant="primary" onClick={() => { setAck(true); setInfo(false); }} />
              </div>
            </div>
          )}
          {ack && !info && <p style={small}>Disclaimers read.</p>}
        </Section>
      )}

      {branch !== "" && (
        <Section id="offer" heading="Offer calculator">
          <div style={stack}>
            <div style={row}>
              <Input label="Payout $" placeholder="25" value={payout} onChange={(v: string) => setPayout(v)} />
              <Input label="Promo or bonus $ (optional)" value={promo} onChange={(v: string) => setPromo(v)} />
              <Input label="Miles" placeholder="12" value={miles} onChange={(v: string) => setMiles(v)} />
            </div>
            <div style={row}>
              <Select label="Job type" options={runs.map((x: RunAvg) => x.type)} value={jobType} onChange={(v: string) => { setJobType(v); setMinutes(null); }} />
              <Input label="App says __ min" value={appMinStr} onChange={(v: string) => setMinutes(v)} />
            </div>
            {isShopAndDeliver(jobType) && (
              <div style={row} data-shop-items="">
                <Input label="Item count" value={itemCount} onChange={(v: string) => setItemCount(v)} />
                <Input label="Minutes per item" value={minPerItem} onChange={(v: string) => setMinPerItem(v)} />
                <Input label="Drop-off count" value={dropCount} onChange={(v: string) => setDropCount(v)} />
                <Input label="Minutes per drop-off" value={minPerDrop} onChange={(v: string) => setMinPerDrop(v)} />
              </div>
            )}
            <p style={small} data-estimate-starts="">{`App's initial estimate until your real trip data replaces it: ${SHOP_MIN_PER_ITEM_START} min per item (includes shopping and checkout), ${SHOP_MIN_PER_DROP_START} min per drop-off, drive time at ${GUESS_AVG_SPEED_MPH} mph.`}</p>
          </div>
          <Metrics metrics={[
            { value: pm === null ? "—" : `${money(pm)}/mi`, label: "Per-mile pay", detail: "(payout + promo) ÷ miles − g" },
            { value: ph === null ? "—" : `${money(ph)}/hr`, label: "Per-hour pay", detail: `(payout + promo) ÷ job hours − o · ${minutesStr || "—"} min (${jobTime.source})` },
          ]} />
          <p style={small}>{`g = ${cents(g)}/mi · o = ${money(o)}/hr. The two readouts are separate; they share only g. Job time: the app's stated time first, then your ${jobType} rolling average, then an estimate (miles ÷ ${GUESS_AVG_SPEED_MPH} mph + handling).`}</p>
          <Table columns={["Job type", "Runs", "Avg min", "Odo runs", "Avg mi"]} rows={runs.map((x: RunAvg) => [x.type, String(x.runs), x.avgMin.toFixed(1), String(x.mileRuns), x.mileRuns > 0 ? x.avgMiles.toFixed(1) : "—"])} />
          <p style={small}>Rolling average of completed runs: EXAMPLE DATA. Closing a gig in the odometer photo loop adds its minutes and its odometer miles.</p>
        </Section>
      )}

      <Section id="photos" heading="Odometer photo loop">
        <Text>Accurate odometer readings help everyone see real miles per gig. Complete one odometer start and end pair for a day without ads, or pay to remove ads.</Text>
        <div style={{ ...row, marginTop: 12 }}>
          <Select label="Next gig (from screenshot)" options={MOCK_GIGS.map((x: { gig: string }, i: number) => ({ value: String(i), label: x.gig }))} value={String(gigIdx)} onChange={(v: string) => setGigIdx(parseInt(v, 10))} />
          <Button label="Activate" variant="primary" onClick={() => { setCamera("start"); setDoneOpen(false); }} />
        </div>
        {camera === "start" && box(
          <div>
            <div style={{ height: 120, borderRadius: 8, background: theme.bg.subtle, display: "flex", alignItems: "center", justifyContent: "center", color: theme.text.tertiary }}>Camera · odometer (mock)</div>
            <p data-activate-notice="" style={small}>{ACTIVATE_NOTICE}</p>
            <div style={{ marginTop: 12 }}>
              <Input label="Starting odometer reading (mock)" placeholder="37218" value={startOdo} onChange={(v: string) => setStartOdo(v)} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
              <Button label="Snap odometer photo" variant="primary" disabled={parseNum(startOdo) <= 0} onClick={() => { const x = MOCK_GIGS[gigIdx]; setLoop(loopReduce(loop, { kind: "activate", gig: x.gig, type: x.type, now: Date.now(), odo: parseNum(startOdo) })); setStartOdo(""); setCamera(""); }} />
              <Button label="Cancel" onClick={() => setCamera("")} />
            </div>
          </div>, true)}
        {loop.timers.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <Table columns={["Gig", "Timer", "Odo start", "Odo end", "Miles", "Pickup", "Status"]} rows={loop.timers.map((t: Timer) => [
              t.gig,
              t.status === "open" ? clock(now - t.startedAt) : clock((t.closedAt ?? t.startedAt) - t.startedAt),
              t.startOdo !== null ? t.startOdo.toLocaleString() : "—",
              t.endOdo !== null ? t.endOdo.toLocaleString() : "—",
              t.miles !== null ? t.miles.toLocaleString() : "—",
              t.metAtPickup ? "Met" : t.status === "open" ? <Button label="Met (screenshot)" onClick={() => setLoop(loopReduce(loop, { kind: "met", id: t.id }))} /> : "—",
              t.status === "closed" ? { text: "Closed", tone: "success" } : t.status === "stale" ? "Stale, skipped" : "Open",
            ])} />
          </div>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
          <Button label="Done with gig" onClick={() => {
            setCamera(""); setDoneOpen(true);
            // One matching open gig: go straight to the closing odometer photo. Several: show the list first. None: "No open gigs."
            const only = eligible.length === 1 ? eligible[0] : null;
            setLoop(only ? loopReduce(loop, { kind: "pick", id: only.id }) : loopReduce(loop, { kind: "cancelPick" }));
          }} />
          <Button label="Next gig starts" onClick={() => { const i = (gigIdx + 1) % MOCK_GIGS.length; const x = MOCK_GIGS[i]; setGigIdx(i); setLoop(loopReduce(loop, { kind: "nextGig", gig: x.gig, type: x.type, now: Date.now() })); setDoneOpen(false); }} />
        </div>
        {doneOpen && !picked && box(
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 8 }}>Open timers, met at pickup</div>
            {eligible.length > 0
              ? <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>{eligible.map((t: Timer) => <Button key={t.id} label={t.gig} onClick={() => setLoop(loopReduce(loop, { kind: "pick", id: t.id }))} />)}</div>
              : <div data-no-open-gigs="" style={{ color: theme.text.secondary }}>No open gigs.</div>}
          </div>, false)}
        {picked && box(
          <div>
            <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 8 }}>{`Close out: ${picked.gig}`}</div>
            <div style={{ height: 120, borderRadius: 8, background: theme.bg.subtle, display: "flex", alignItems: "center", justifyContent: "center", color: theme.text.tertiary }}>Camera · odometer (mock)</div>
            <p style={small}>{picked.startOdo !== null ? `Starting odometer: ${picked.startOdo.toLocaleString()}` : "No starting odometer for this gig, so its miles can't be worked out."}</p>
            <div style={{ marginTop: 12 }}>
              <Input label="Closing odometer reading (mock)" placeholder="37230" value={endOdo} onChange={(v: string) => setEndOdo(v)} />
            </div>
            {loop.closeError && <p style={{ ...small, color: theme.text.danger }}>{loop.closeError}</p>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
              <Button label="Snap closing odometer photo" variant="primary" disabled={parseNum(endOdo) <= 0} onClick={() => {
                const next = loopReduce(loop, { kind: "closePhoto", now: Date.now(), odo: parseNum(endOdo) });
                setLoop(next);
                if (next.closeError) return;
                const closed = next.timers.find((t: Timer) => t.id === picked.id);
                const x = MOCK_GIGS.find((y: { gig: string }) => y.gig === picked.gig);
                setRuns(addRun(runs, picked.type, x ? x.minutes : 0, closed ? closed.miles : null));
                setEndOdo(""); setDoneOpen(false);
              }} />
              <Button label="Cancel" onClick={() => setLoop(loopReduce(loop, { kind: "cancelPick" }))} />
            </div>
          </div>, true)}
        <div data-done-flow="" style={{ marginTop: 12 }}>
          <Diagram direction="vertical" nodes={DONE_FLOW.nodes} edges={DONE_FLOW.edges} />
        </div>
        <p style={small}>{`Skip the Done tap on stale gigs: the next gig's timer starts on its own and the stale one is left out. Gigs with odometer miles: ${photoPairs(loop).length}.`}</p>
      </Section>

      {branch !== "" && (
        <Section id="flow" heading="How the numbers connect" collapsible defaultOpen={false} actions={<Segmented options={[{ value: "own", label: "Own" }, { value: "rent", label: "Rent" }]} value={flowView} onChange={(v: "own" | "rent") => setFlowView(v)} />}>
          <Diagram direction="vertical" nodes={FLOW[flowView].nodes.map((n: FlowNode) => ({ id: n.id, label: n.role === "promo" ? `★ ${n.label}` : n.label, kind: n.role === "pick" ? "terminal" : "box", series: n.role === "derived" ? 1 : n.role === "promo" ? 2 : undefined }))} edges={FLOW[flowView].edges} />
        </Section>
      )}

      <Section id="reference" heading="Reference">
        <Callout lead="Missing data: real miles per gig by car." tone="info">Nobody publishes it. Giggity collects it from the Activate and Done odometer photos, and gas cost per gig follows from the $g price and mpg.</Callout>
        <Table columns={["App", "Gridwise 2025 $/hr"]} rows={[["Walmart Spark", "$26.35"], ["Uber", "$23.88"], ["Amazon Flex", "$22.60"], ["DoorDash", "$12.43"], ["Roadie", "Not in main table"]]} />
        <p style={small}>Gross, tips included, per active hour. Roadie: $13.84 in a Gridwise blog post, $9.66 from Solo for 2026. Company figures run higher.</p>
      </Section>
    </Page>
  );
}
