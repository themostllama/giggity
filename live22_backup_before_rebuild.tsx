import { Page, Section, Text, Properties, Select, Button, Input, LinkCards, useState, useGrokTheme } from "grok/canvas";

type Src = { title: string; site: string; href: string };
type Gig = { id: string; name: string; mphLow: number; mphHigh: number; note: string; sources: Src[]; dailyMiles: number | null };
type Car = { id: string; name: string; make: string; model: string; trim: string | null; year: number; mpg: number; epaId: number; epaDesc: string; tco: number | null; fuel: number | null; edTrim: string | null; basis: string | null; edmunds: string; ce: number[] | null; ceUrl: string };

const S_GRIDWISE_FLEX: Src = { title: "How Much Do Amazon Flex Drivers Make? (2025 data, 500k+ drivers)", site: "Gridwise", href: "https://gridwise.io/blog/how-much-do-amazon-flex-drivers-make" };
const S_SOLO_SPARK: Src = { title: "Walmart Spark Driver Pay 2026: $15 Per Delivery, $21/hr Average", site: "Solo", href: "https://www.worksolo.com/blog/how-much-does-walmart-spark-pay" };
const S_SOLO_INSTACART: Src = { title: "How Much Do Instacart Shoppers Actually Make in 2026?", site: "Solo", href: "https://www.worksolo.com/blog/how-much-do-instacart-shoppers-make" };
const S_SOLO_VS: Src = { title: "Instacart vs. DoorDash for Drivers: Which Pays Better in 2026?", site: "Solo", href: "https://www.worksolo.com/blog/instacart-vs-doordash-driver-pay" };
const S_PAYUP: Src = { title: "Delivering Inequality: What Instacart really pays (2019)", site: "#PayUp", href: "https://payup.wtf/instacart/delivering-inequality" };
const S_EPA: Src = { title: "Fuel Economy Data (vehicles.csv, EPA combined MPG)", site: "fueleconomy.gov (U.S. EPA and DOE)", href: "https://www.fueleconomy.gov/feg/download.shtml" };
const S_ANL: Src = { title: "Comprehensive Total Cost of Ownership Quantification for Vehicles (2021), section 3.5.2 per-mile maintenance and repair by age", site: "Argonne National Laboratory", href: "https://publications.anl.gov/anlpubs/2021/05/167399.pdf" };
const S_AAA: Src = { title: "Your Driving Costs 2024: maintenance, repair and tires 10.13 cents per mile (5 years, 75,000 miles)", site: "AAA", href: "https://newsroom.aaa.com/wp-content/uploads/2024/09/YDC_Fact-Sheet-FINAL-9.2024.pdf" };
const S_EDMUNDS: Src = { title: "True Cost to Own: how it is calculated", site: "Edmunds", href: "https://www.edmunds.com/tco.html" };

const GIGS: Gig[] = [
  {
    id: "flex", name: "Amazon Flex", mphLow: 20, mphHigh: 37, dailyMiles: 275,
    note: "Derived from two published numbers: Gridwise says Flex routes cover 80 to 150 miles per block and a block takes about 4 hours on average. 80 ÷ 4 = 20 and 150 ÷ 4 = 37.5, shown as 20 to 37 miles per hour.",
    sources: [S_GRIDWISE_FLEX],
  },
  {
    id: "spark", name: "Walmart Spark", mphLow: 25.8, mphHigh: 25.8, dailyMiles: null,
    note: "Published figure: Solo reports 25.8 miles driven per hour worked (January to June 2026, drivers who logged 10+ hours).",
    sources: [S_SOLO_SPARK],
  },
  {
    id: "instacart", name: "Instacart", mphLow: 11, mphHigh: 11, dailyMiles: null,
    note: "Published figure: Solo reports about 11 miles per hour worked among members with mileage tracking on (first half of 2026). A 2019 #PayUp study of Instacart workers found 11.4 miles per active hour.",
    sources: [S_SOLO_INSTACART, S_PAYUP],
  },
  {
    id: "doordash", name: "DoorDash", mphLow: 7, mphHigh: 7, dailyMiles: null,
    note: "Published figure: Solo reports 7 miles driven per hour for DoorDash (first half of 2026, drivers with mileage tracking on who also ran Instacart that week).",
    sources: [S_SOLO_VS],
  },
  { id: "custom", name: "No company, use my own miles", mphLow: 20, mphHigh: 37, dailyMiles: null, note: "", sources: [] },
];
const ALL_SOURCES: Src[] = [S_GRIDWISE_FLEX, S_SOLO_SPARK, S_SOLO_INSTACART, S_SOLO_VS, S_PAYUP, S_EPA, S_EDMUNDS, S_ANL, S_AAA];
const HOURS = [4, 6, 8, 10, 12, 14];
const EDM_MILES = 75000;
const epaUrl = (id: number) => "https://www.fueleconomy.gov/feg/Find.do?action=sbs&id=" + id;

// Published per-model figures. tco and fuel are Edmunds' 5-year True Cost to Own totals for the named trim
// (15,000 miles a year). MPG is the EPA combined figure on fueleconomy.gov for the same configuration.
// Model years without an Edmunds figure (tco/fuel null) carry EPA MPG only; in Own mode they fall back to the typed cost per mile.
const CARS: Car[] = [
  { id: "chevrolet-equinox-2025", name: "Chevrolet Equinox LT (2025)", make: "Chevrolet", model: "Equinox", trim: "LT", year: 2025, mpg: 27, epaId: 48061, epaDesc: "1.5L turbo, CVT, FWD", tco: 47186, fuel: 11601, edTrim: "LT 4dr SUV (1.5L 4cyl Turbo CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/chevrolet/equinox/2025/cost-to-own/", ce: [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], ceUrl: "https://caredge.com/chevrolet/equinox/maintenance" },
  { id: "chevrolet-trax-2025", name: "Chevrolet Trax 1RS (2025)", make: "Chevrolet", model: "Trax", trim: "1RS", year: 2025, mpg: 30, epaId: 47721, epaDesc: "1.2L turbo, 6-speed auto, FWD (flex-fuel listing)", tco: 39745, fuel: 10433, edTrim: "1RS 4dr SUV (1.2L 3cyl Turbo 6A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/chevrolet/trax/2025/cost-to-own/", ce: [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], ceUrl: "https://caredge.com/chevrolet/trax/maintenance" },
  { id: "chrysler-pacifica-2025", name: "Chrysler Pacifica Select (2025)", make: "Chrysler", model: "Pacifica", trim: "Select", year: 2025, mpg: 22, epaId: 48252, epaDesc: "3.6L V6, 9-speed auto, FWD", tco: 59252, fuel: 14230, edTrim: "Select 4dr Minivan (3.6L 6cyl 9A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/chrysler/pacifica/2025/cost-to-own/", ce: [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], ceUrl: "https://caredge.com/chrysler/pacifica/maintenance" },
  { id: "honda-accord-2025", name: "Honda Accord LX (2025)", make: "Honda", model: "Accord", trim: "LX", year: 2025, mpg: 32, epaId: 48504, epaDesc: "1.5L turbo, CVT, FWD", tco: 36069, fuel: 9785, edTrim: "LX 4dr Sedan (1.5L 4cyl Turbo CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/honda/accord/2025/cost-to-own/", ce: [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], ceUrl: "https://caredge.com/honda/accord/maintenance" },
  { id: "honda-cr-v-2025", name: "Honda CR-V LX (2025)", make: "Honda", model: "CR-V", trim: "LX", year: 2025, mpg: 30, epaId: 47949, epaDesc: "1.5L turbo, CVT, FWD", tco: 40433, fuel: 10433, edTrim: "LX 4dr SUV (1.5L 4cyl Turbo CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/honda/cr-v/2025/cost-to-own/", ce: [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], ceUrl: "https://caredge.com/honda/cr-v/maintenance" },
  { id: "honda-civic-2025", name: "Honda Civic LX (2025)", make: "Honda", model: "Civic", trim: "LX", year: 2025, mpg: 36, epaId: 48016, epaDesc: "2.0L, CVT, FWD", tco: 32871, fuel: 8701, edTrim: "LX 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/honda/civic/2025/cost-to-own/", ce: [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], ceUrl: "https://caredge.com/honda/civic/maintenance" },
  { id: "honda-hr-v-2025", name: "Honda HR-V LX (2025)", make: "Honda", model: "HR-V", trim: "LX", year: 2025, mpg: 28, epaId: 47783, epaDesc: "2.0L, CVT, FWD", tco: 37932, fuel: 11184, edTrim: "LX 4dr SUV (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/honda/hr-v/2025/cost-to-own/", ce: [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], ceUrl: "https://caredge.com/honda/hr-v/maintenance" },
  { id: "honda-odyssey-2025", name: "Honda Odyssey EX-L (2025)", make: "Honda", model: "Odyssey", trim: "EX-L", year: 2025, mpg: 22, epaId: 48254, epaDesc: "3.5L V6, 10-speed auto, FWD", tco: 50364, fuel: 14230, edTrim: "EX-L 4dr Minivan (3.5L 6cyl 10A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/honda/odyssey/2025/cost-to-own/", ce: [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], ceUrl: "https://caredge.com/honda/odyssey/maintenance" },
  { id: "hyundai-elantra-2025", name: "Hyundai Elantra SE (2025)", make: "Hyundai", model: "Elantra", trim: "SE", year: 2025, mpg: 36, epaId: 48020, epaDesc: "2.0L, CVT with Stop-Start, FWD", tco: 31135, fuel: 8701, edTrim: "SE 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/hyundai/elantra/2025/cost-to-own/", ce: [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], ceUrl: "https://caredge.com/hyundai/elantra/maintenance" },
  { id: "hyundai-kona-2025", name: "Hyundai Kona SE (2025)", make: "Hyundai", model: "Kona", trim: "SE", year: 2025, mpg: 31, epaId: 47952, epaDesc: "2.0L, CVT, FWD", tco: 37054, fuel: 10098, edTrim: "SE 4dr SUV (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/hyundai/kona/2025/cost-to-own/", ce: [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], ceUrl: "https://caredge.com/hyundai/kona/maintenance" },
  { id: "hyundai-sonata-2025", name: "Hyundai Sonata SE (2025)", make: "Hyundai", model: "Sonata", trim: "SE", year: 2025, mpg: 32, epaId: 48045, epaDesc: "2.5L, 8-speed auto, FWD", tco: 37741, fuel: 9785, edTrim: "SE 4dr Sedan (2.5L 4cyl 8A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/hyundai/sonata/2025/cost-to-own/", ce: [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], ceUrl: "https://caredge.com/hyundai/sonata/maintenance" },
  { id: "hyundai-tucson-2025", name: "Hyundai Tucson SE (2025)", make: "Hyundai", model: "Tucson", trim: "SE", year: 2025, mpg: 28, epaId: 47789, epaDesc: "2.5L, 8-speed auto, FWD", tco: 40818, fuel: 11184, edTrim: "SE 4dr SUV (2.5L 4cyl 8A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/hyundai/tucson/2025/cost-to-own/", ce: [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], ceUrl: "https://caredge.com/hyundai/tucson/maintenance" },
  { id: "kia-forte-2024", name: "Kia Forte LX (2024)", make: "Kia", model: "Forte", trim: "LX", year: 2024, mpg: 34, epaId: 47079, epaDesc: "2.0L, CVT, FWD (Forte FE)", tco: 34442, fuel: 9202, edTrim: "LX 4dr Sedan (2.0L 4cyl CVT)", basis: "2024 model year; Edmunds prices it as a used car", edmunds: "https://www.edmunds.com/kia/forte/2024/cost-to-own/", ce: [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], ceUrl: "https://caredge.com/kia/forte/maintenance" },
  { id: "kia-k5-2025", name: "Kia K5 LXS (2025)", make: "Kia", model: "K5", trim: "LXS", year: 2025, mpg: 30, epaId: 47719, epaDesc: "2.5L, 8-speed auto, FWD", tco: 41454, fuel: 10433, edTrim: "LXS 4dr Sedan (2.5L 4cyl 8A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/kia/k5/2025/cost-to-own/", ce: [268, 307, 384, 487, 585, 761, 842, 881, 916, 950], ceUrl: "https://caredge.com/kia/k5/maintenance" },
  { id: "kia-seltos-2025", name: "Kia Seltos S (2025)", make: "Kia", model: "Seltos", trim: "S", year: 2025, mpg: 31, epaId: 47954, epaDesc: "2.0L, CVT, FWD", tco: 37591, fuel: 10098, edTrim: "S 4dr SUV (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/kia/seltos/2025/cost-to-own/", ce: null, ceUrl: "" },
  { id: "kia-soul-2025", name: "Kia Soul LX (2025)", make: "Kia", model: "Soul", trim: "LX", year: 2025, mpg: 30, epaId: 47942, epaDesc: "2.0L, CVT, FWD", tco: 34417, fuel: 10433, edTrim: "LX 4dr Wagon (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/kia/soul/2025/cost-to-own/", ce: [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], ceUrl: "https://caredge.com/kia/soul/maintenance" },
  { id: "mazda-cx-5-2025", name: "Mazda CX-5 2.5 S (2025)", make: "Mazda", model: "CX-5", trim: "2.5 S", year: 2025, mpg: 25, epaId: 48537, epaDesc: "2.5L, 6-speed auto, AWD", tco: 42172, fuel: 12520, edTrim: "2.5 S 4dr SUV AWD (2.5L 4cyl 6A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/mazda/cx-5/2025/cost-to-own/", ce: [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], ceUrl: "https://caredge.com/mazda/cx-5/maintenance" },
  { id: "mazda-mazda3-2025", name: "Mazda Mazda3 2.5 S sedan (2025)", make: "Mazda", model: "Mazda3", trim: "2.5 S sedan", year: 2025, mpg: 31, epaId: 47989, epaDesc: "2.5L, 6-speed auto, FWD", tco: 34958, fuel: 10098, edTrim: "2.5 S 4dr Sedan (2.5L 4cyl 6A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/mazda/mazda3/2025/cost-to-own/", ce: null, ceUrl: "" },
  { id: "nissan-altima-2025", name: "Nissan Altima 2.5 S (2025)", make: "Nissan", model: "Altima", trim: "2.5 S", year: 2025, mpg: 31, epaId: 48186, epaDesc: "2.5L, CVT, FWD", tco: 40582, fuel: 10098, edTrim: "2.5 S 4dr Sedan (2.5L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/nissan/altima/2025/cost-to-own/", ce: [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], ceUrl: "https://caredge.com/nissan/altima/maintenance" },
  { id: "nissan-rogue-2025", name: "Nissan Rogue S (2025)", make: "Nissan", model: "Rogue", trim: "S", year: 2025, mpg: 33, epaId: 48522, epaDesc: "1.5L 3-cyl turbo, CVT, FWD", tco: 42434, fuel: 9494, edTrim: "S 4dr SUV (1.5L 3cyl Turbo CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/nissan/rogue/2025/cost-to-own/", ce: [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], ceUrl: "https://caredge.com/nissan/rogue/maintenance" },
  { id: "nissan-sentra-2025", name: "Nissan Sentra S (2025)", make: "Nissan", model: "Sentra", trim: "S", year: 2025, mpg: 34, epaId: 48500, epaDesc: "2.0L, CVT, FWD", tco: 34747, fuel: 9202, edTrim: "S 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/nissan/sentra/2025/cost-to-own/", ce: [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], ceUrl: "https://caredge.com/nissan/sentra/maintenance" },
  { id: "nissan-versa-2025", name: "Nissan Versa S (2025)", make: "Nissan", model: "Versa", trim: "S", year: 2025, mpg: 35, epaId: 48597, epaDesc: "1.6L, CVT, FWD", tco: 33015, fuel: 8952, edTrim: "S 4dr Sedan (1.6L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/nissan/versa/2025/cost-to-own/", ce: [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], ceUrl: "https://caredge.com/nissan/versa/maintenance" },
  { id: "subaru-crosstrek-2025", name: "Subaru Crosstrek Base (2025)", make: "Subaru", model: "Crosstrek", trim: "Base", year: 2025, mpg: 29, epaId: 48543, epaDesc: "2.0L, CVT, AWD", tco: 37704, fuel: 10788, edTrim: "4dr SUV AWD (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/subaru/crosstrek/2025/cost-to-own/", ce: [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], ceUrl: "https://caredge.com/subaru/crosstrek/maintenance" },
  { id: "subaru-impreza-2025", name: "Subaru Impreza Base (2025)", make: "Subaru", model: "Impreza", trim: "Base", year: 2025, mpg: 30, epaId: 48507, epaDesc: "2.0L, CVT, AWD", tco: 37186, fuel: 10433, edTrim: "4dr Hatchback AWD (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/subaru/impreza/2025/cost-to-own/", ce: [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], ceUrl: "https://caredge.com/subaru/impreza/maintenance" },
  { id: "toyota-camry-gas-2024", name: "Toyota Camry (gas) LE (2024)", make: "Toyota", model: "Camry (gas)", trim: "LE", year: 2024, mpg: 32, epaId: 47090, epaDesc: "2.5L, 8-speed auto, FWD", tco: 37904, fuel: 9785, edTrim: "LE 4dr Sedan (2.5L 4cyl 8A)", basis: "2024 model year; Edmunds prices it as a used car", edmunds: "https://www.edmunds.com/toyota/camry/2024/cost-to-own/", ce: [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], ceUrl: "https://caredge.com/toyota/camry/maintenance" },
  { id: "toyota-camry-hybrid-2025", name: "Toyota Camry (hybrid) LE (2025)", make: "Toyota", model: "Camry (hybrid)", trim: "LE", year: 2025, mpg: 51, epaId: 48032, epaDesc: "2.5L hybrid, FWD", tco: 32111, fuel: 6104, edTrim: "LE 4dr Sedan (2.5L 4cyl gas/electric hybrid CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/toyota/camry/2025/cost-to-own/", ce: [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], ceUrl: "https://caredge.com/toyota/camry/maintenance" },
  { id: "toyota-corolla-2025", name: "Toyota Corolla LE (2025)", make: "Toyota", model: "Corolla", trim: "LE", year: 2025, mpg: 35, epaId: 48493, epaDesc: "2.0L, CVT, FWD", tco: 33274, fuel: 8952, edTrim: "LE 4dr Sedan (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/toyota/corolla/2025/cost-to-own/", ce: [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], ceUrl: "https://caredge.com/toyota/corolla/maintenance" },
  { id: "toyota-corolla-cross-2025", name: "Toyota Corolla Cross L (2025)", make: "Toyota", model: "Corolla Cross", trim: "L", year: 2025, mpg: 32, epaId: 48911, epaDesc: "2.0L, CVT, FWD", tco: 34505, fuel: 9785, edTrim: "L 4dr SUV (2.0L 4cyl CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/toyota/corolla-cross/2025/cost-to-own/", ce: null, ceUrl: "" },
  { id: "toyota-highlander-2025", name: "Toyota Highlander LE (2025)", make: "Toyota", model: "Highlander", trim: "LE", year: 2025, mpg: 25, epaId: 48912, epaDesc: "2.4L turbo, 8-speed auto, FWD", tco: 51310, fuel: 12520, edTrim: "LE 4dr SUV (2.4L 4cyl Turbo 8A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/toyota/highlander/2025/cost-to-own/", ce: [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], ceUrl: "https://caredge.com/toyota/highlander/maintenance" },
  { id: "toyota-prius-2025", name: "Toyota Prius LE (2025)", make: "Toyota", model: "Prius", trim: "LE", year: 2025, mpg: 57, epaId: 48861, epaDesc: "2.0L hybrid, FWD", tco: 33007, fuel: 5488, edTrim: "LE 4dr Hatchback (2.0L 4cyl gas/electric hybrid CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/toyota/prius/2025/cost-to-own/", ce: [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], ceUrl: "https://caredge.com/toyota/prius/maintenance" },
  { id: "toyota-rav4-2025", name: "Toyota RAV4 LE (2025)", make: "Toyota", model: "RAV4", trim: "LE", year: 2025, mpg: 30, epaId: 48910, epaDesc: "2.5L, 8-speed auto, FWD", tco: 39460, fuel: 10433, edTrim: "LE 4dr SUV (2.5L 4cyl 8A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/toyota/rav4/2025/cost-to-own/", ce: [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], ceUrl: "https://caredge.com/toyota/rav4/maintenance" },
  { id: "toyota-sienna-hybrid-2025", name: "Toyota Sienna (hybrid) LE 8-passenger (2025)", make: "Toyota", model: "Sienna (hybrid)", trim: "LE 8-passenger", year: 2025, mpg: 36, epaId: 48904, epaDesc: "2.5L hybrid, FWD", tco: 40718, fuel: 8701, edTrim: "LE 8-Passenger 4dr Minivan (2.5L 4cyl gas/electric hybrid CVT)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/toyota/sienna/2025/cost-to-own/", ce: [292, 330, 402, 498, 591, 757, 832, 869, 902, 934], ceUrl: "https://caredge.com/toyota/sienna/maintenance" },
  { id: "volkswagen-jetta-2025", name: "Volkswagen Jetta Sport (2025)", make: "Volkswagen", model: "Jetta", trim: "Sport", year: 2025, mpg: 33, epaId: 48000, epaDesc: "1.5L turbo, 8-speed auto, FWD", tco: 35177, fuel: 9494, edTrim: "Sport 4dr Sedan (1.5L 4cyl Turbo 8A)", basis: "2025 model year, priced by Edmunds as a new car", edmunds: "https://www.edmunds.com/volkswagen/jetta/2025/cost-to-own/", ce: [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], ceUrl: "https://caredge.com/volkswagen/jetta/maintenance" },
  {"id": "chevrolet-equinox-2016", "name": "Chevrolet Equinox (2016)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2016, "mpg": 26, "epaId": 36492, "epaDesc": "2.4L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2017", "name": "Chevrolet Equinox (2017)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2017, "mpg": 25, "epaId": 37501, "epaDesc": "2.4L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2018", "name": "Chevrolet Equinox (2018)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2018, "mpg": 28, "epaId": 38551, "epaDesc": "1.5L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2019", "name": "Chevrolet Equinox (2019)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2019, "mpg": 28, "epaId": 40267, "epaDesc": "1.5L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2020", "name": "Chevrolet Equinox LT (2020)", "make": "Chevrolet", "model": "Equinox", "trim": "LT", "year": 2020, "mpg": 28, "epaId": 41499, "epaDesc": "1.5L turbo, 6-speed auto, FWD", "tco": 38251, "fuel": 11184, "edTrim": "LT 4dr SUV (1.5L 4cyl Turbo 6A)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/chevrolet/equinox/2020/cost-to-own/", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2021", "name": "Chevrolet Equinox (2021)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2021, "mpg": 28, "epaId": 43200, "epaDesc": "1.5L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2022", "name": "Chevrolet Equinox (2022)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2022, "mpg": 28, "epaId": 43985, "epaDesc": "1.5L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2023", "name": "Chevrolet Equinox (2023)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2023, "mpg": 28, "epaId": 45823, "epaDesc": "1.5L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-equinox-2024", "name": "Chevrolet Equinox (2024)", "make": "Chevrolet", "model": "Equinox", "trim": null, "year": 2024, "mpg": 28, "epaId": 46591, "epaDesc": "1.5L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [369, 428, 543, 694, 840, 1103, 1222, 1280, 1333, 1384], "ceUrl": "https://caredge.com/chevrolet/equinox/maintenance"},
  {"id": "chevrolet-trax-2016", "name": "Chevrolet Trax (2016)", "make": "Chevrolet", "model": "Trax", "trim": null, "year": 2016, "mpg": 29, "epaId": 36493, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chevrolet-trax-2017", "name": "Chevrolet Trax (2017)", "make": "Chevrolet", "model": "Trax", "trim": null, "year": 2017, "mpg": 28, "epaId": 37946, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chevrolet-trax-2018", "name": "Chevrolet Trax (2018)", "make": "Chevrolet", "model": "Trax", "trim": null, "year": 2018, "mpg": 28, "epaId": 39462, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chevrolet-trax-2019", "name": "Chevrolet Trax (2019)", "make": "Chevrolet", "model": "Trax", "trim": null, "year": 2019, "mpg": 28, "epaId": 40739, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chevrolet-trax-2020", "name": "Chevrolet Trax LS (2020)", "make": "Chevrolet", "model": "Trax", "trim": "LS", "year": 2020, "mpg": 28, "epaId": 41519, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": 35715, "fuel": 11184, "edTrim": "LS 4dr SUV (1.4L 4cyl Turbo 6A)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/chevrolet/trax/2020/cost-to-own/", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chevrolet-trax-2021", "name": "Chevrolet Trax (2021)", "make": "Chevrolet", "model": "Trax", "trim": null, "year": 2021, "mpg": 27, "epaId": 43575, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chevrolet-trax-2022", "name": "Chevrolet Trax (2022)", "make": "Chevrolet", "model": "Trax", "trim": null, "year": 2022, "mpg": 27, "epaId": 43811, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chevrolet-trax-2024", "name": "Chevrolet Trax (2024)", "make": "Chevrolet", "model": "Trax", "trim": null, "year": 2024, "mpg": 30, "epaId": 46450, "epaDesc": "1.2L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 409, 523, 675, 821, 1083, 1203, 1260, 1313, 1364], "ceUrl": "https://caredge.com/chevrolet/trax/maintenance"},
  {"id": "chrysler-pacifica-2017", "name": "Chrysler Pacifica (2017)", "make": "Chrysler", "model": "Pacifica", "trim": null, "year": 2017, "mpg": 22, "epaId": 38542, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "chrysler-pacifica-2018", "name": "Chrysler Pacifica (2018)", "make": "Chrysler", "model": "Pacifica", "trim": null, "year": 2018, "mpg": 22, "epaId": 39266, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "chrysler-pacifica-2019", "name": "Chrysler Pacifica (2019)", "make": "Chrysler", "model": "Pacifica", "trim": null, "year": 2019, "mpg": 22, "epaId": 40545, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "chrysler-pacifica-2020", "name": "Chrysler Pacifica Touring (2020)", "make": "Chrysler", "model": "Pacifica", "trim": "Touring", "year": 2020, "mpg": 22, "epaId": 41893, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": 44337, "fuel": 14230, "edTrim": "Touring 4dr Minivan (3.6L 6cyl 9A)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/chrysler/pacifica/2020/cost-to-own/", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "chrysler-pacifica-2021", "name": "Chrysler Pacifica (2021)", "make": "Chrysler", "model": "Pacifica", "trim": null, "year": 2021, "mpg": 22, "epaId": 43417, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "chrysler-pacifica-2022", "name": "Chrysler Pacifica (2022)", "make": "Chrysler", "model": "Pacifica", "trim": null, "year": 2022, "mpg": 22, "epaId": 44645, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "chrysler-pacifica-2023", "name": "Chrysler Pacifica (2023)", "make": "Chrysler", "model": "Pacifica", "trim": null, "year": 2023, "mpg": 22, "epaId": 46372, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "chrysler-pacifica-2024", "name": "Chrysler Pacifica (2024)", "make": "Chrysler", "model": "Pacifica", "trim": null, "year": 2024, "mpg": 22, "epaId": 47133, "epaDesc": "3.6L, 9-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [474, 546, 686, 871, 1048, 1369, 1514, 1585, 1650, 1711], "ceUrl": "https://caredge.com/chrysler/pacifica/maintenance"},
  {"id": "honda-accord-2016", "name": "Honda Accord (2016)", "make": "Honda", "model": "Accord", "trim": null, "year": 2016, "mpg": 30, "epaId": 36851, "epaDesc": "2.4L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2017", "name": "Honda Accord (2017)", "make": "Honda", "model": "Accord", "trim": null, "year": 2017, "mpg": 30, "epaId": 37625, "epaDesc": "2.4L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2018", "name": "Honda Accord (2018)", "make": "Honda", "model": "Accord", "trim": null, "year": 2018, "mpg": 33, "epaId": 39595, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2019", "name": "Honda Accord (2019)", "make": "Honda", "model": "Accord", "trim": null, "year": 2019, "mpg": 33, "epaId": 40890, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2020", "name": "Honda Accord LX (2020)", "make": "Honda", "model": "Accord", "trim": "LX", "year": 2020, "mpg": 33, "epaId": 42070, "epaDesc": "1.5L turbo, CVT, FWD", "tco": 37153, "fuel": 9494, "edTrim": "LX 4dr Sedan (1.5L 4cyl Turbo CVT)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/honda/accord/2020/cost-to-own/", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2021", "name": "Honda Accord (2021)", "make": "Honda", "model": "Accord", "trim": null, "year": 2021, "mpg": 33, "epaId": 43361, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2022", "name": "Honda Accord (2022)", "make": "Honda", "model": "Accord", "trim": null, "year": 2022, "mpg": 33, "epaId": 44565, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2023", "name": "Honda Accord (2023)", "make": "Honda", "model": "Accord", "trim": null, "year": 2023, "mpg": 32, "epaId": 46363, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-accord-2024", "name": "Honda Accord (2024)", "make": "Honda", "model": "Accord", "trim": null, "year": 2024, "mpg": 32, "epaId": 47103, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [252, 287, 355, 446, 533, 690, 762, 796, 828, 858], "ceUrl": "https://caredge.com/honda/accord/maintenance"},
  {"id": "honda-cr-v-2016", "name": "Honda CR-V (2016)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2016, "mpg": 29, "epaId": 36992, "epaDesc": "2.4L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2017", "name": "Honda CR-V (2017)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2017, "mpg": 30, "epaId": 38449, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2018", "name": "Honda CR-V (2018)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2018, "mpg": 30, "epaId": 39625, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2019", "name": "Honda CR-V (2019)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2019, "mpg": 30, "epaId": 40853, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2020", "name": "Honda CR-V LX (2020)", "make": "Honda", "model": "CR-V", "trim": "LX", "year": 2020, "mpg": 30, "epaId": 42298, "epaDesc": "1.5L turbo, CVT, FWD", "tco": 37752, "fuel": 10433, "edTrim": "LX 4dr SUV (1.5L 4cyl Turbo CVT)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/honda/cr-v/2020/cost-to-own/", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2021", "name": "Honda CR-V (2021)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2021, "mpg": 30, "epaId": 43472, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2022", "name": "Honda CR-V (2022)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2022, "mpg": 30, "epaId": 44432, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2023", "name": "Honda CR-V (2023)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2023, "mpg": 30, "epaId": 45950, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-cr-v-2024", "name": "Honda CR-V (2024)", "make": "Honda", "model": "CR-V", "trim": null, "year": 2024, "mpg": 30, "epaId": 46693, "epaDesc": "1.5L turbo, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [319, 366, 459, 582, 699, 912, 1008, 1055, 1098, 1138], "ceUrl": "https://caredge.com/honda/cr-v/maintenance"},
  {"id": "honda-civic-2016", "name": "Honda Civic (2016)", "make": "Honda", "model": "Civic", "trim": null, "year": 2016, "mpg": 34, "epaId": 37077, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2017", "name": "Honda Civic (2017)", "make": "Honda", "model": "Civic", "trim": null, "year": 2017, "mpg": 34, "epaId": 38247, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2018", "name": "Honda Civic (2018)", "make": "Honda", "model": "Civic", "trim": null, "year": 2018, "mpg": 34, "epaId": 39566, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2019", "name": "Honda Civic (2019)", "make": "Honda", "model": "Civic", "trim": null, "year": 2019, "mpg": 33, "epaId": 40848, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2020", "name": "Honda Civic LX (2020)", "make": "Honda", "model": "Civic", "trim": "LX", "year": 2020, "mpg": 33, "epaId": 42153, "epaDesc": "2.0L, CVT, FWD", "tco": 33813, "fuel": 9494, "edTrim": "LX 4dr Sedan (2.0L 4cyl CVT)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/honda/civic/2020/cost-to-own/", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2021", "name": "Honda Civic LX (2021)", "make": "Honda", "model": "Civic", "trim": "LX", "year": 2021, "mpg": 33, "epaId": 43358, "epaDesc": "2.0L, CVT, FWD", "tco": 36913, "fuel": 9494, "edTrim": "LX 4dr Sedan (2.0L 4cyl CVT)", "basis": "2021 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/honda/civic/2021/cost-to-own/", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2022", "name": "Honda Civic (2022)", "make": "Honda", "model": "Civic", "trim": null, "year": 2022, "mpg": 35, "epaId": 44133, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2023", "name": "Honda Civic LX (2023)", "make": "Honda", "model": "Civic", "trim": "LX", "year": 2023, "mpg": 35, "epaId": 46506, "epaDesc": "2.0L, CVT, FWD", "tco": 35412, "fuel": 8952, "edTrim": "LX 4dr Sedan (2.0L 4cyl CVT)", "basis": "2023 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/honda/civic/2023/cost-to-own/", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-civic-2024", "name": "Honda Civic (2024)", "make": "Honda", "model": "Civic", "trim": null, "year": 2024, "mpg": 35, "epaId": 47071, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [234, 270, 338, 429, 516, 673, 744, 779, 810, 841], "ceUrl": "https://caredge.com/honda/civic/maintenance"},
  {"id": "honda-hr-v-2016", "name": "Honda HR-V (2016)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2016, "mpg": 31, "epaId": 35999, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2017", "name": "Honda HR-V (2017)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2017, "mpg": 31, "epaId": 38159, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2018", "name": "Honda HR-V (2018)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2018, "mpg": 31, "epaId": 39307, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2019", "name": "Honda HR-V (2019)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2019, "mpg": 30, "epaId": 40420, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2020", "name": "Honda HR-V (2020)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2020, "mpg": 30, "epaId": 42201, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2021", "name": "Honda HR-V (2021)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2021, "mpg": 30, "epaId": 43311, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2022", "name": "Honda HR-V (2022)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2022, "mpg": 30, "epaId": 44252, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2023", "name": "Honda HR-V (2023)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2023, "mpg": 28, "epaId": 45363, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-hr-v-2024", "name": "Honda HR-V (2024)", "make": "Honda", "model": "HR-V", "trim": null, "year": 2024, "mpg": 28, "epaId": 46588, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [303, 351, 443, 566, 684, 896, 992, 1039, 1082, 1123], "ceUrl": "https://caredge.com/honda/hr-v/maintenance"},
  {"id": "honda-odyssey-2016", "name": "Honda Odyssey (2016)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2016, "mpg": 22, "epaId": 36767, "epaDesc": "3.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2017", "name": "Honda Odyssey (2017)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2017, "mpg": 22, "epaId": 38509, "epaDesc": "3.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2018", "name": "Honda Odyssey (2018)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2018, "mpg": 22, "epaId": 38765, "epaDesc": "3.5L, 10-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2019", "name": "Honda Odyssey (2019)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2019, "mpg": 22, "epaId": 40064, "epaDesc": "3.5L, 10-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2020", "name": "Honda Odyssey (2020)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2020, "mpg": 22, "epaId": 41895, "epaDesc": "3.5L, 10-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2021", "name": "Honda Odyssey (2021)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2021, "mpg": 22, "epaId": 42848, "epaDesc": "3.5L, 10-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2022", "name": "Honda Odyssey (2022)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2022, "mpg": 22, "epaId": 43697, "epaDesc": "3.5L, 10-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2023", "name": "Honda Odyssey (2023)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2023, "mpg": 22, "epaId": 45203, "epaDesc": "3.5L, 10-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "honda-odyssey-2024", "name": "Honda Odyssey (2024)", "make": "Honda", "model": "Odyssey", "trim": null, "year": 2024, "mpg": 22, "epaId": 46860, "epaDesc": "3.5L, 10-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [346, 395, 490, 615, 736, 954, 1053, 1101, 1144, 1186], "ceUrl": "https://caredge.com/honda/odyssey/maintenance"},
  {"id": "hyundai-elantra-2016", "name": "Hyundai Elantra (2016)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2016, "mpg": 28, "epaId": 36098, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2017", "name": "Hyundai Elantra (2017)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2017, "mpg": 32, "epaId": 37226, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2018", "name": "Hyundai Elantra (2018)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2018, "mpg": 32, "epaId": 38680, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2019", "name": "Hyundai Elantra (2019)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2019, "mpg": 32, "epaId": 40371, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2020", "name": "Hyundai Elantra (2020)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2020, "mpg": 34, "epaId": 41298, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2021", "name": "Hyundai Elantra (2021)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2021, "mpg": 37, "epaId": 43047, "epaDesc": "2.0L, CVT (AV-S1), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2022", "name": "Hyundai Elantra (2022)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2022, "mpg": 37, "epaId": 43970, "epaDesc": "2.0L, CVT (AV-S1), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2023", "name": "Hyundai Elantra (2023)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2023, "mpg": 37, "epaId": 45295, "epaDesc": "2.0L, CVT (AV-S1), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-elantra-2024", "name": "Hyundai Elantra (2024)", "make": "Hyundai", "model": "Elantra", "trim": null, "year": 2024, "mpg": 36, "epaId": 47075, "epaDesc": "2.0L, CVT (AV-S1), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [259, 299, 377, 481, 580, 759, 840, 879, 915, 950], "ceUrl": "https://caredge.com/hyundai/elantra/maintenance"},
  {"id": "hyundai-kona-2018", "name": "Hyundai Kona (2018)", "make": "Hyundai", "model": "Kona", "trim": null, "year": 2018, "mpg": 30, "epaId": 39824, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], "ceUrl": "https://caredge.com/hyundai/kona/maintenance"},
  {"id": "hyundai-kona-2019", "name": "Hyundai Kona (2019)", "make": "Hyundai", "model": "Kona", "trim": null, "year": 2019, "mpg": 30, "epaId": 40431, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], "ceUrl": "https://caredge.com/hyundai/kona/maintenance"},
  {"id": "hyundai-kona-2020", "name": "Hyundai Kona (2020)", "make": "Hyundai", "model": "Kona", "trim": null, "year": 2020, "mpg": 30, "epaId": 41421, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], "ceUrl": "https://caredge.com/hyundai/kona/maintenance"},
  {"id": "hyundai-kona-2021", "name": "Hyundai Kona (2021)", "make": "Hyundai", "model": "Kona", "trim": null, "year": 2021, "mpg": 30, "epaId": 42594, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], "ceUrl": "https://caredge.com/hyundai/kona/maintenance"},
  {"id": "hyundai-kona-2022", "name": "Hyundai Kona (2022)", "make": "Hyundai", "model": "Kona", "trim": null, "year": 2022, "mpg": 32, "epaId": 43764, "epaDesc": "2.0L, CVT (AV-S1), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], "ceUrl": "https://caredge.com/hyundai/kona/maintenance"},
  {"id": "hyundai-kona-2023", "name": "Hyundai Kona (2023)", "make": "Hyundai", "model": "Kona", "trim": null, "year": 2023, "mpg": 32, "epaId": 45323, "epaDesc": "2.0L, CVT (AV-S1), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], "ceUrl": "https://caredge.com/hyundai/kona/maintenance"},
  {"id": "hyundai-kona-2024", "name": "Hyundai Kona (2024)", "make": "Hyundai", "model": "Kona", "trim": null, "year": 2024, "mpg": 31, "epaId": 46865, "epaDesc": "2.0L, CVT (AV-S1), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [340, 394, 499, 639, 773, 1015, 1125, 1178, 1227, 1273], "ceUrl": "https://caredge.com/hyundai/kona/maintenance"},
  {"id": "hyundai-sonata-2016", "name": "Hyundai Sonata (2016)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2016, "mpg": 29, "epaId": 36477, "epaDesc": "2.4L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2017", "name": "Hyundai Sonata (2017)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2017, "mpg": 29, "epaId": 37432, "epaDesc": "2.4L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2018", "name": "Hyundai Sonata (2018)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2018, "mpg": 28, "epaId": 38663, "epaDesc": "2.4L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2019", "name": "Hyundai Sonata (2019)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2019, "mpg": 28, "epaId": 40531, "epaDesc": "2.4L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2020", "name": "Hyundai Sonata (2020)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2020, "mpg": 32, "epaId": 42245, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2021", "name": "Hyundai Sonata (2021)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2021, "mpg": 32, "epaId": 42797, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2022", "name": "Hyundai Sonata (2022)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2022, "mpg": 32, "epaId": 43977, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2023", "name": "Hyundai Sonata (2023)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2023, "mpg": 32, "epaId": 45420, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-sonata-2024", "name": "Hyundai Sonata (2024)", "make": "Hyundai", "model": "Sonata", "trim": null, "year": 2024, "mpg": 29, "epaId": 47357, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [270, 310, 388, 491, 590, 769, 850, 890, 926, 960], "ceUrl": "https://caredge.com/hyundai/sonata/maintenance"},
  {"id": "hyundai-tucson-2016", "name": "Hyundai Tucson (2016)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2016, "mpg": 26, "epaId": 36293, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2017", "name": "Hyundai Tucson (2017)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2017, "mpg": 26, "epaId": 37541, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2018", "name": "Hyundai Tucson (2018)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2018, "mpg": 26, "epaId": 39675, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2019", "name": "Hyundai Tucson (2019)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2019, "mpg": 26, "epaId": 40854, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2020", "name": "Hyundai Tucson (2020)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2020, "mpg": 25, "epaId": 41439, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2021", "name": "Hyundai Tucson (2021)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2021, "mpg": 25, "epaId": 42663, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2022", "name": "Hyundai Tucson (2022)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2022, "mpg": 29, "epaId": 43704, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2023", "name": "Hyundai Tucson (2023)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2023, "mpg": 28, "epaId": 46375, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "hyundai-tucson-2024", "name": "Hyundai Tucson (2024)", "make": "Hyundai", "model": "Tucson", "trim": null, "year": 2024, "mpg": 28, "epaId": 46698, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [349, 404, 509, 649, 783, 1025, 1134, 1188, 1236, 1283], "ceUrl": "https://caredge.com/hyundai/tucson/maintenance"},
  {"id": "kia-forte-2016", "name": "Kia Forte (2016)", "make": "Kia", "model": "Forte", "trim": null, "year": 2016, "mpg": 28, "epaId": 36285, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-forte-2017", "name": "Kia Forte (2017)", "make": "Kia", "model": "Forte", "trim": null, "year": 2017, "mpg": 32, "epaId": 37555, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-forte-2018", "name": "Kia Forte (2018)", "make": "Kia", "model": "Forte", "trim": null, "year": 2018, "mpg": 28, "epaId": 38935, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-forte-2019", "name": "Kia Forte (2019)", "make": "Kia", "model": "Forte", "trim": null, "year": 2019, "mpg": 34, "epaId": 40490, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-forte-2020", "name": "Kia Forte (2020)", "make": "Kia", "model": "Forte", "trim": null, "year": 2020, "mpg": 33, "epaId": 41458, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-forte-2021", "name": "Kia Forte (2021)", "make": "Kia", "model": "Forte", "trim": null, "year": 2021, "mpg": 33, "epaId": 42784, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-forte-2022", "name": "Kia Forte (2022)", "make": "Kia", "model": "Forte", "trim": null, "year": 2022, "mpg": 33, "epaId": 44563, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-forte-2023", "name": "Kia Forte (2023)", "make": "Kia", "model": "Forte", "trim": null, "year": 2023, "mpg": 32, "epaId": 45352, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [251, 291, 368, 470, 568, 745, 825, 864, 900, 934], "ceUrl": "https://caredge.com/kia/forte/maintenance"},
  {"id": "kia-k5-2021", "name": "Kia K5 (2021)", "make": "Kia", "model": "K5", "trim": null, "year": 2021, "mpg": 31, "epaId": 42636, "epaDesc": "1.6L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [268, 307, 384, 487, 585, 761, 842, 881, 916, 950], "ceUrl": "https://caredge.com/kia/k5/maintenance"},
  {"id": "kia-k5-2022", "name": "Kia K5 (2022)", "make": "Kia", "model": "K5", "trim": null, "year": 2022, "mpg": 31, "epaId": 43898, "epaDesc": "1.6L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [268, 307, 384, 487, 585, 761, 842, 881, 916, 950], "ceUrl": "https://caredge.com/kia/k5/maintenance"},
  {"id": "kia-k5-2023", "name": "Kia K5 (2023)", "make": "Kia", "model": "K5", "trim": null, "year": 2023, "mpg": 31, "epaId": 45356, "epaDesc": "1.6L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [268, 307, 384, 487, 585, 761, 842, 881, 916, 950], "ceUrl": "https://caredge.com/kia/k5/maintenance"},
  {"id": "kia-k5-2024", "name": "Kia K5 (2024)", "make": "Kia", "model": "K5", "trim": null, "year": 2024, "mpg": 31, "epaId": 46578, "epaDesc": "1.6L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [268, 307, 384, 487, 585, 761, 842, 881, 916, 950], "ceUrl": "https://caredge.com/kia/k5/maintenance"},
  {"id": "kia-seltos-2021", "name": "Kia Seltos (2021)", "make": "Kia", "model": "Seltos", "trim": null, "year": 2021, "mpg": 31, "epaId": 42428, "epaDesc": "2.0L, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "kia-seltos-2022", "name": "Kia Seltos (2022)", "make": "Kia", "model": "Seltos", "trim": null, "year": 2022, "mpg": 31, "epaId": 43858, "epaDesc": "2.0L, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "kia-seltos-2023", "name": "Kia Seltos (2023)", "make": "Kia", "model": "Seltos", "trim": null, "year": 2023, "mpg": 31, "epaId": 45244, "epaDesc": "2.0L, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "kia-seltos-2024", "name": "Kia Seltos (2024)", "make": "Kia", "model": "Seltos", "trim": null, "year": 2024, "mpg": 31, "epaId": 46454, "epaDesc": "2.0L, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "kia-soul-2016", "name": "Kia Soul (2016)", "make": "Kia", "model": "Soul", "trim": null, "year": 2016, "mpg": 27, "epaId": 36233, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2017", "name": "Kia Soul (2017)", "make": "Kia", "model": "Soul", "trim": null, "year": 2017, "mpg": 27, "epaId": 38067, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2018", "name": "Kia Soul (2018)", "make": "Kia", "model": "Soul", "trim": null, "year": 2018, "mpg": 27, "epaId": 38830, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2019", "name": "Kia Soul (2019)", "make": "Kia", "model": "Soul", "trim": null, "year": 2019, "mpg": 27, "epaId": 40204, "epaDesc": "2.0L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2020", "name": "Kia Soul (2020)", "make": "Kia", "model": "Soul", "trim": null, "year": 2020, "mpg": 30, "epaId": 41220, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2021", "name": "Kia Soul (2021)", "make": "Kia", "model": "Soul", "trim": null, "year": 2021, "mpg": 30, "epaId": 42496, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2022", "name": "Kia Soul (2022)", "make": "Kia", "model": "Soul", "trim": null, "year": 2022, "mpg": 30, "epaId": 43928, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2023", "name": "Kia Soul (2023)", "make": "Kia", "model": "Soul", "trim": null, "year": 2023, "mpg": 30, "epaId": 45302, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "kia-soul-2024", "name": "Kia Soul (2024)", "make": "Kia", "model": "Soul", "trim": null, "year": 2024, "mpg": 30, "epaId": 46807, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [293, 341, 434, 557, 675, 888, 985, 1032, 1075, 1116], "ceUrl": "https://caredge.com/kia/soul/maintenance"},
  {"id": "mazda-cx-5-2016", "name": "Mazda CX-5 (2016)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2016, "mpg": 26, "epaId": 35993, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2017", "name": "Mazda CX-5 (2017)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2017, "mpg": 26, "epaId": 38568, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2018", "name": "Mazda CX-5 (2018)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2018, "mpg": 26, "epaId": 39781, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2019", "name": "Mazda CX-5 (2019)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2019, "mpg": 26, "epaId": 41044, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2020", "name": "Mazda CX-5 (2020)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2020, "mpg": 26, "epaId": 42347, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2021", "name": "Mazda CX-5 (2021)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2021, "mpg": 26, "epaId": 43133, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2022", "name": "Mazda CX-5 (2022)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2022, "mpg": 26, "epaId": 45003, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2023", "name": "Mazda CX-5 (2023)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2023, "mpg": 26, "epaId": 45829, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-cx-5-2024", "name": "Mazda CX-5 (2024)", "make": "Mazda", "model": "CX-5", "trim": null, "year": 2024, "mpg": 25, "epaId": 47382, "epaDesc": "2.5L, 6-speed auto, AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [327, 377, 473, 601, 724, 945, 1045, 1094, 1139, 1181], "ceUrl": "https://caredge.com/mazda/cx-5/maintenance"},
  {"id": "mazda-mazda3-2016", "name": "Mazda Mazda3 (2016)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2016, "mpg": 32, "epaId": 36524, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2017", "name": "Mazda Mazda3 (2017)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2017, "mpg": 31, "epaId": 38314, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2018", "name": "Mazda Mazda3 (2018)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2018, "mpg": 30, "epaId": 38868, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2019", "name": "Mazda Mazda3 (2019)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2019, "mpg": 30, "epaId": 41301, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2020", "name": "Mazda Mazda3 (2020)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2020, "mpg": 30, "epaId": 41886, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2021", "name": "Mazda Mazda3 (2021)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2021, "mpg": 30, "epaId": 43153, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2022", "name": "Mazda Mazda3 (2022)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2022, "mpg": 30, "epaId": 45029, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2023", "name": "Mazda Mazda3 (2023)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2023, "mpg": 31, "epaId": 46353, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "mazda-mazda3-2024", "name": "Mazda Mazda3 (2024)", "make": "Mazda", "model": "Mazda3", "trim": null, "year": 2024, "mpg": 31, "epaId": 47330, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "nissan-altima-2016", "name": "Nissan Altima (2016)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2016, "mpg": 31, "epaId": 37142, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2017", "name": "Nissan Altima (2017)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2017, "mpg": 31, "epaId": 38150, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2018", "name": "Nissan Altima (2018)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2018, "mpg": 31, "epaId": 39503, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2019", "name": "Nissan Altima (2019)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2019, "mpg": 32, "epaId": 40884, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2020", "name": "Nissan Altima (2020)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2020, "mpg": 32, "epaId": 41532, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2021", "name": "Nissan Altima (2021)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2021, "mpg": 32, "epaId": 43390, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2022", "name": "Nissan Altima (2022)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2022, "mpg": 32, "epaId": 44803, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2023", "name": "Nissan Altima (2023)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2023, "mpg": 31, "epaId": 45944, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-altima-2024", "name": "Nissan Altima (2024)", "make": "Nissan", "model": "Altima", "trim": null, "year": 2024, "mpg": 31, "epaId": 47081, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [254, 291, 364, 459, 551, 717, 792, 829, 862, 894], "ceUrl": "https://caredge.com/nissan/altima/maintenance"},
  {"id": "nissan-rogue-2016", "name": "Nissan Rogue (2016)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2016, "mpg": 28, "epaId": 36940, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2017", "name": "Nissan Rogue (2017)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2017, "mpg": 29, "epaId": 38398, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2018", "name": "Nissan Rogue (2018)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2018, "mpg": 29, "epaId": 39680, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2019", "name": "Nissan Rogue (2019)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2019, "mpg": 29, "epaId": 40797, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2020", "name": "Nissan Rogue (2020)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2020, "mpg": 29, "epaId": 41662, "epaDesc": "2.5L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2021", "name": "Nissan Rogue (2021)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2021, "mpg": 33, "epaId": 43770, "epaDesc": "1.5L turbo, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2022", "name": "Nissan Rogue (2022)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2022, "mpg": 33, "epaId": 44942, "epaDesc": "1.5L turbo, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2023", "name": "Nissan Rogue (2023)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2023, "mpg": 33, "epaId": 46379, "epaDesc": "1.5L turbo, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-rogue-2024", "name": "Nissan Rogue (2024)", "make": "Nissan", "model": "Rogue", "trim": null, "year": 2024, "mpg": 33, "epaId": 47633, "epaDesc": "1.5L turbo, CVT (AV-S8), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [329, 380, 477, 607, 731, 955, 1057, 1106, 1151, 1194], "ceUrl": "https://caredge.com/nissan/rogue/maintenance"},
  {"id": "nissan-sentra-2016", "name": "Nissan Sentra (2016)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2016, "mpg": 32, "epaId": 37195, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2017", "name": "Nissan Sentra (2017)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2017, "mpg": 32, "epaId": 38252, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2018", "name": "Nissan Sentra (2018)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2018, "mpg": 32, "epaId": 39657, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2019", "name": "Nissan Sentra (2019)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2019, "mpg": 32, "epaId": 40565, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2020", "name": "Nissan Sentra S (2020)", "make": "Nissan", "model": "Sentra", "trim": "S", "year": 2020, "mpg": 33, "epaId": 42472, "epaDesc": "2.0L, CVT, FWD", "tco": 34704, "fuel": 9494, "edTrim": "S 4dr Sedan (2.0L 4cyl CVT)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/nissan/sentra/2020/cost-to-own/", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2021", "name": "Nissan Sentra (2021)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2021, "mpg": 33, "epaId": 43539, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2022", "name": "Nissan Sentra (2022)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2022, "mpg": 33, "epaId": 44890, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2023", "name": "Nissan Sentra (2023)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2023, "mpg": 33, "epaId": 46433, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-sentra-2024", "name": "Nissan Sentra (2024)", "make": "Nissan", "model": "Sentra", "trim": null, "year": 2024, "mpg": 34, "epaId": 47241, "epaDesc": "2.0L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [238, 275, 347, 443, 535, 701, 776, 813, 846, 878], "ceUrl": "https://caredge.com/nissan/sentra/maintenance"},
  {"id": "nissan-versa-2016", "name": "Nissan Versa (2016)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2016, "mpg": 34, "epaId": 36568, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2017", "name": "Nissan Versa (2017)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2017, "mpg": 34, "epaId": 38055, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2018", "name": "Nissan Versa (2018)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2018, "mpg": 34, "epaId": 39334, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2019", "name": "Nissan Versa (2019)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2019, "mpg": 34, "epaId": 40634, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2020", "name": "Nissan Versa (2020)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2020, "mpg": 35, "epaId": 41796, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2021", "name": "Nissan Versa (2021)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2021, "mpg": 35, "epaId": 43432, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2022", "name": "Nissan Versa (2022)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2022, "mpg": 35, "epaId": 44888, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2023", "name": "Nissan Versa (2023)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2023, "mpg": 35, "epaId": 46356, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "nissan-versa-2024", "name": "Nissan Versa (2024)", "make": "Nissan", "model": "Versa", "trim": null, "year": 2024, "mpg": 35, "epaId": 47236, "epaDesc": "1.6L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [231, 269, 341, 437, 528, 694, 769, 806, 839, 871], "ceUrl": "https://caredge.com/nissan/versa/maintenance"},
  {"id": "subaru-crosstrek-2016", "name": "Subaru Crosstrek (2016)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2016, "mpg": 29, "epaId": 36832, "epaDesc": "2.0L, CVT (AV-S6), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2017", "name": "Subaru Crosstrek (2017)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2017, "mpg": 29, "epaId": 38044, "epaDesc": "2.0L, CVT (AV-S6), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2018", "name": "Subaru Crosstrek (2018)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2018, "mpg": 29, "epaId": 38695, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2019", "name": "Subaru Crosstrek (2019)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2019, "mpg": 29, "epaId": 40216, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2020", "name": "Subaru Crosstrek (2020)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2020, "mpg": 30, "epaId": 42050, "epaDesc": "2.0L, CVT (AV-S8), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2021", "name": "Subaru Crosstrek (2021)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2021, "mpg": 30, "epaId": 42606, "epaDesc": "2.0L, CVT (AV-S8), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2022", "name": "Subaru Crosstrek (2022)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2022, "mpg": 30, "epaId": 44591, "epaDesc": "2.0L, CVT (AV-S8), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2023", "name": "Subaru Crosstrek (2023)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2023, "mpg": 30, "epaId": 45340, "epaDesc": "2.0L, CVT (AV-S8), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-crosstrek-2024", "name": "Subaru Crosstrek (2024)", "make": "Subaru", "model": "Crosstrek", "trim": null, "year": 2024, "mpg": 29, "epaId": 46540, "epaDesc": "2.0L, CVT (AV-S8), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [339, 394, 499, 639, 773, 1015, 1124, 1178, 1226, 1273], "ceUrl": "https://caredge.com/subaru/crosstrek/maintenance"},
  {"id": "subaru-impreza-2016", "name": "Subaru Impreza (2016)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2016, "mpg": 31, "epaId": 36820, "epaDesc": "2.0L, CVT (AV-S6), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2017", "name": "Subaru Impreza (2017)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2017, "mpg": 31, "epaId": 38345, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2018", "name": "Subaru Impreza (2018)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2018, "mpg": 31, "epaId": 38891, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2019", "name": "Subaru Impreza (2019)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2019, "mpg": 31, "epaId": 40206, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2020", "name": "Subaru Impreza (2020)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2020, "mpg": 31, "epaId": 42025, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2021", "name": "Subaru Impreza (2021)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2021, "mpg": 31, "epaId": 42725, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2022", "name": "Subaru Impreza (2022)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2022, "mpg": 31, "epaId": 44063, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2023", "name": "Subaru Impreza (2023)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2023, "mpg": 31, "epaId": 45441, "epaDesc": "2.0L, CVT (AV-S7), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "subaru-impreza-2024", "name": "Subaru Impreza (2024)", "make": "Subaru", "model": "Impreza", "trim": null, "year": 2024, "mpg": 30, "epaId": 46530, "epaDesc": "2.0L, CVT (AV-S8), AWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [260, 300, 378, 481, 580, 759, 840, 880, 916, 950], "ceUrl": "https://caredge.com/subaru/impreza/maintenance"},
  {"id": "toyota-camry-gas-2016", "name": "Toyota Camry (gas) (2016)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2016, "mpg": 28, "epaId": 36795, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-gas-2017", "name": "Toyota Camry (gas) (2017)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2017, "mpg": 27, "epaId": 37724, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-gas-2018", "name": "Toyota Camry (gas) (2018)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2018, "mpg": 34, "epaId": 38880, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-gas-2019", "name": "Toyota Camry (gas) (2019)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2019, "mpg": 34, "epaId": 40609, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-gas-2020", "name": "Toyota Camry (gas) (2020)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2020, "mpg": 34, "epaId": 42015, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-gas-2021", "name": "Toyota Camry (gas) (2021)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2021, "mpg": 32, "epaId": 43305, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-gas-2022", "name": "Toyota Camry (gas) (2022)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2022, "mpg": 32, "epaId": 44348, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-gas-2023", "name": "Toyota Camry (gas) (2023)", "make": "Toyota", "model": "Camry (gas)", "trim": null, "year": 2023, "mpg": 32, "epaId": 47513, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2016", "name": "Toyota Camry (hybrid) (2016)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2016, "mpg": 40, "epaId": 36796, "epaDesc": "2.5L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2017", "name": "Toyota Camry (hybrid) (2017)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2017, "mpg": 40, "epaId": 37828, "epaDesc": "2.5L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2018", "name": "Toyota Camry (hybrid) (2018)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2018, "mpg": 52, "epaId": 38936, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2019", "name": "Toyota Camry (hybrid) (2019)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2019, "mpg": 52, "epaId": 40720, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2020", "name": "Toyota Camry (hybrid) (2020)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2020, "mpg": 52, "epaId": 42016, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2021", "name": "Toyota Camry (hybrid) (2021)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2021, "mpg": 52, "epaId": 43307, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2022", "name": "Toyota Camry (hybrid) (2022)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2022, "mpg": 52, "epaId": 44350, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2023", "name": "Toyota Camry (hybrid) (2023)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2023, "mpg": 52, "epaId": 45726, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-camry-hybrid-2024", "name": "Toyota Camry (hybrid) (2024)", "make": "Toyota", "model": "Camry (hybrid)", "trim": null, "year": 2024, "mpg": 52, "epaId": 47092, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [207, 234, 286, 355, 422, 542, 596, 622, 647, 670], "ceUrl": "https://caredge.com/toyota/camry/maintenance"},
  {"id": "toyota-corolla-2016", "name": "Toyota Corolla (2016)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2016, "mpg": 32, "epaId": 36801, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2017", "name": "Toyota Corolla (2017)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2017, "mpg": 32, "epaId": 38153, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2018", "name": "Toyota Corolla (2018)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2018, "mpg": 32, "epaId": 39341, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2019", "name": "Toyota Corolla (2019)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2019, "mpg": 36, "epaId": 40334, "epaDesc": "2.0L, CVT (AV-S10), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2020", "name": "Toyota Corolla LE (2020)", "make": "Toyota", "model": "Corolla", "trim": "LE", "year": 2020, "mpg": 33, "epaId": 41217, "epaDesc": "1.8L, CVT, FWD", "tco": 34495, "fuel": 9494, "edTrim": "LE 4dr Sedan (1.8L 4cyl CVT)", "basis": "2020 model year; Edmunds prices it as a used car", "edmunds": "https://www.edmunds.com/toyota/corolla/2020/cost-to-own/", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2021", "name": "Toyota Corolla (2021)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2021, "mpg": 33, "epaId": 42582, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2022", "name": "Toyota Corolla (2022)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2022, "mpg": 33, "epaId": 44070, "epaDesc": "1.8L, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2023", "name": "Toyota Corolla (2023)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2023, "mpg": 34, "epaId": 45932, "epaDesc": "2.0L, CVT (AV-S10), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-2024", "name": "Toyota Corolla (2024)", "make": "Toyota", "model": "Corolla", "trim": null, "year": 2024, "mpg": 34, "epaId": 47344, "epaDesc": "2.0L, CVT (AV-S10), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [192, 219, 271, 341, 407, 527, 582, 608, 632, 655], "ceUrl": "https://caredge.com/toyota/corolla/maintenance"},
  {"id": "toyota-corolla-cross-2022", "name": "Toyota Corolla Cross (2022)", "make": "Toyota", "model": "Corolla Cross", "trim": null, "year": 2022, "mpg": 32, "epaId": 44588, "epaDesc": "2.0L, CVT (AV-S10), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "toyota-corolla-cross-2023", "name": "Toyota Corolla Cross (2023)", "make": "Toyota", "model": "Corolla Cross", "trim": null, "year": 2023, "mpg": 32, "epaId": 46293, "epaDesc": "2.0L, CVT (AV-S10), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "toyota-corolla-cross-2024", "name": "Toyota Corolla Cross (2024)", "make": "Toyota", "model": "Corolla Cross", "trim": null, "year": 2024, "mpg": 32, "epaId": 47635, "epaDesc": "2.0L, CVT (AV-S10), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": null, "ceUrl": ""},
  {"id": "toyota-highlander-2016", "name": "Toyota Highlander (2016)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2016, "mpg": 22, "epaId": 37123, "epaDesc": "2.7L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2017", "name": "Toyota Highlander (2017)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2017, "mpg": 22, "epaId": 38414, "epaDesc": "2.7L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2018", "name": "Toyota Highlander (2018)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2018, "mpg": 22, "epaId": 39626, "epaDesc": "2.7L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2019", "name": "Toyota Highlander (2019)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2019, "mpg": 22, "epaId": 40745, "epaDesc": "2.7L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2020", "name": "Toyota Highlander (2020)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2020, "mpg": 24, "epaId": 42380, "epaDesc": "3.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2021", "name": "Toyota Highlander (2021)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2021, "mpg": 24, "epaId": 43129, "epaDesc": "3.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2022", "name": "Toyota Highlander (2022)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2022, "mpg": 24, "epaId": 44650, "epaDesc": "3.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2023", "name": "Toyota Highlander (2023)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2023, "mpg": 25, "epaId": 46147, "epaDesc": "2.4L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-highlander-2024", "name": "Toyota Highlander (2024)", "make": "Toyota", "model": "Highlander", "trim": null, "year": 2024, "mpg": 24, "epaId": 47638, "epaDesc": "2.4L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [283, 319, 390, 483, 573, 736, 809, 845, 878, 909], "ceUrl": "https://caredge.com/toyota/highlander/maintenance"},
  {"id": "toyota-prius-2016", "name": "Toyota Prius (2016)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2016, "mpg": 52, "epaId": 37163, "epaDesc": "1.8L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2017", "name": "Toyota Prius (2017)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2017, "mpg": 52, "epaId": 38061, "epaDesc": "1.8L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2018", "name": "Toyota Prius (2018)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2018, "mpg": 52, "epaId": 39752, "epaDesc": "1.8L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2019", "name": "Toyota Prius (2019)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2019, "mpg": 52, "epaId": 41161, "epaDesc": "1.8L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2020", "name": "Toyota Prius (2020)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2020, "mpg": 52, "epaId": 41915, "epaDesc": "1.8L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2021", "name": "Toyota Prius (2021)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2021, "mpg": 52, "epaId": 42808, "epaDesc": "1.8L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2022", "name": "Toyota Prius (2022)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2022, "mpg": 52, "epaId": 44079, "epaDesc": "1.8L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2023", "name": "Toyota Prius (2023)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2023, "mpg": 57, "epaId": 46359, "epaDesc": "2.0L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-prius-2024", "name": "Toyota Prius (2024)", "make": "Toyota", "model": "Prius", "trim": null, "year": 2024, "mpg": 57, "epaId": 47243, "epaDesc": "2.0L hybrid, CVT, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [199, 224, 274, 339, 402, 515, 566, 591, 614, 636], "ceUrl": "https://caredge.com/toyota/prius/maintenance"},
  {"id": "toyota-rav4-2016", "name": "Toyota RAV4 (2016)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2016, "mpg": 25, "epaId": 37086, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2017", "name": "Toyota RAV4 (2017)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2017, "mpg": 25, "epaId": 38070, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2018", "name": "Toyota RAV4 (2018)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2018, "mpg": 25, "epaId": 39365, "epaDesc": "2.5L, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2019", "name": "Toyota RAV4 (2019)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2019, "mpg": 30, "epaId": 41122, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2020", "name": "Toyota RAV4 (2020)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2020, "mpg": 30, "epaId": 42182, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2021", "name": "Toyota RAV4 (2021)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2021, "mpg": 30, "epaId": 42960, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2022", "name": "Toyota RAV4 (2022)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2022, "mpg": 30, "epaId": 44992, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2023", "name": "Toyota RAV4 (2023)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2023, "mpg": 30, "epaId": 46068, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-rav4-2024", "name": "Toyota RAV4 (2024)", "make": "Toyota", "model": "RAV4", "trim": null, "year": 2024, "mpg": 30, "epaId": 47374, "epaDesc": "2.5L, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [261, 297, 368, 461, 551, 714, 787, 823, 856, 887], "ceUrl": "https://caredge.com/toyota/rav4/maintenance"},
  {"id": "toyota-sienna-hybrid-2021", "name": "Toyota Sienna (hybrid) (2021)", "make": "Toyota", "model": "Sienna (hybrid)", "trim": null, "year": 2021, "mpg": 36, "epaId": 43470, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [292, 330, 402, 498, 591, 757, 832, 869, 902, 934], "ceUrl": "https://caredge.com/toyota/sienna/maintenance"},
  {"id": "toyota-sienna-hybrid-2022", "name": "Toyota Sienna (hybrid) (2022)", "make": "Toyota", "model": "Sienna (hybrid)", "trim": null, "year": 2022, "mpg": 36, "epaId": 44551, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [292, 330, 402, 498, 591, 757, 832, 869, 902, 934], "ceUrl": "https://caredge.com/toyota/sienna/maintenance"},
  {"id": "toyota-sienna-hybrid-2023", "name": "Toyota Sienna (hybrid) (2023)", "make": "Toyota", "model": "Sienna (hybrid)", "trim": null, "year": 2023, "mpg": 36, "epaId": 45948, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [292, 330, 402, 498, 591, 757, 832, 869, 902, 934], "ceUrl": "https://caredge.com/toyota/sienna/maintenance"},
  {"id": "toyota-sienna-hybrid-2024", "name": "Toyota Sienna (hybrid) (2024)", "make": "Toyota", "model": "Sienna (hybrid)", "trim": null, "year": 2024, "mpg": 36, "epaId": 47252, "epaDesc": "2.5L hybrid, CVT (AV-S6), FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [292, 330, 402, 498, 591, 757, 832, 869, 902, 934], "ceUrl": "https://caredge.com/toyota/sienna/maintenance"},
  {"id": "volkswagen-jetta-2016", "name": "Volkswagen Jetta (2016)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2016, "mpg": 32, "epaId": 36822, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2017", "name": "Volkswagen Jetta (2017)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2017, "mpg": 32, "epaId": 37917, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2018", "name": "Volkswagen Jetta (2018)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2018, "mpg": 32, "epaId": 39038, "epaDesc": "1.4L turbo, 6-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2019", "name": "Volkswagen Jetta (2019)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2019, "mpg": 34, "epaId": 39875, "epaDesc": "1.4L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2020", "name": "Volkswagen Jetta (2020)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2020, "mpg": 34, "epaId": 42431, "epaDesc": "1.4L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2021", "name": "Volkswagen Jetta (2021)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2021, "mpg": 33, "epaId": 43248, "epaDesc": "1.4L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2022", "name": "Volkswagen Jetta (2022)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2022, "mpg": 35, "epaId": 44757, "epaDesc": "1.5L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2023", "name": "Volkswagen Jetta (2023)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2023, "mpg": 35, "epaId": 45512, "epaDesc": "1.5L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
  {"id": "volkswagen-jetta-2024", "name": "Volkswagen Jetta (2024)", "make": "Volkswagen", "model": "Jetta", "trim": null, "year": 2024, "mpg": 34, "epaId": 47055, "epaDesc": "1.5L turbo, 8-speed auto, FWD", "tco": null, "fuel": null, "edTrim": null, "basis": null, "edmunds": "", "ce": [249, 287, 361, 459, 554, 724, 801, 839, 873, 906], "ceUrl": "https://caredge.com/volkswagen/jetta/maintenance"},
];
const carCpm = (c: Car) => (c.tco !== null && c.fuel !== null ? (c.tco - c.fuel) / EDM_MILES : 0);

// Mileage adjustment for the maintenance and repair share only.
// Age: the car's age in years = current calendar year (device clock) - the selected car's model year; 0 or less counts as year 1.
// The odometer is not used for age.
const carAge = (modelYear: number, nowYear: number) => { const a = nowYear - modelYear; return a <= 0 ? 1 : a; };
const MR_SHARE = 0.1013; // AAA Your Driving Costs 2024: maintenance, repair and tires, dollars per mile over 5 years / 75,000 miles
const ANL_Y1 = 0.07; // Argonne 2021, section 3.5.2: gasoline cars, SUVs, pickups rise about linearly from $0.06-0.08/mi in year 1 ...
const ANL_Y15 = 0.315; // ... to $0.29-0.34/mi in year 15 (midpoints of the two published ranges)
const anlCurve = (a: number) => { const q = Math.min(Math.max(a, 1), 15); return ANL_Y1 + ((ANL_Y15 - ANL_Y1) * (q - 1)) / 14; };
const lerpYear = (arr: number[], p: number) => {
  const q = Math.min(Math.max(p, 1), arr.length);
  const i = Math.floor(q);
  const j = Math.min(i + 1, arr.length);
  const f = q - i;
  return arr[i - 1] * (1 - f) + arr[j - 1] * f;
};
type Est = { kind: "model" | "generic"; mult: number; avg: number; adj: number; delta: number; capped: boolean; pos: number };
const estimate = (c: Car, age: number): Est => {
  const avg = carCpm(c);
  const pos = age;
  if (c.ce) {
    const base = c.ce.slice(0, 5).reduce((t: number, v: number) => t + v, 0) / 5;
    const mult = lerpYear(c.ce, pos) / base;
    return { kind: "model", mult, avg, delta: MR_SHARE * (mult - 1), adj: avg + MR_SHARE * (mult - 1), capped: pos > c.ce.length, pos };
  }
  const mult = anlCurve(pos) / anlCurve(3);
  return { kind: "generic", mult, avg, delta: MR_SHARE * (mult - 1), adj: avg + MR_SHARE * (mult - 1), capped: pos > 15, pos };
};



const money = (v: number) => (v < 0 ? "-$" : "$") + Math.abs(v).toFixed(2);
const mi = (v: number) => (Math.round(v * 10) / 10).toString();
const cents = (v: number) => (Math.round(v * 1000) / 10).toString() + "¢";

function Slider(props: { label: string; value: number; min: number; max: number; step: number; show: (v: number) => string; onChange: (v: number) => void }) {
  const theme = useGrokTheme();
  return (
    <div style={{ flex: "1 1 200px", minWidth: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: theme.font.label.fontSize }}>
        <span style={{ color: theme.text.secondary }}>{props.label}</span>
        <span style={{ color: theme.text.primary, fontWeight: 600 }}>{props.show(props.value)}</span>
      </div>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e: { target: { value: string } }) => props.onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: theme.dataviz.categorical[0] }}
        aria-label={props.label}
      />
    </div>
  );
}

const ITEM_H = 36;
function HourSpinner(props: { value: number | null; onChange: (v: number) => void }) {
  const theme = useGrokTheme();
  const items: (number | null)[] = [null, ...Array.from({ length: 16 }, (_: unknown, i: number) => i + 1)];
  const target = props.value === null ? 0 : props.value * ITEM_H;
  return (
    <div style={{ position: "relative", width: 72, height: ITEM_H * 3, border: `1px solid ${theme.border.default}`, borderRadius: 10, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: ITEM_H, height: ITEM_H, background: theme.fill.accentSubtle, pointerEvents: "none" }} />
      <div
        aria-label="Hours worked"
        ref={(el: any) => { if (el && Math.abs(el.scrollTop - target) > 20) el.scrollTop = target; }}
        onScroll={(e: any) => { const i = Math.round(e.currentTarget.scrollTop / ITEM_H); if (i >= 1 && i <= 16 && i !== props.value) props.onChange(i); }}
        style={{ position: "relative", height: "100%", overflowY: "scroll", scrollSnapType: "y mandatory", scrollbarWidth: "none" }}
      >
        <div style={{ height: ITEM_H }} />
        {items.map((n: number | null, i: number) => (
          <div
            key={i}
            onClick={(e: any) => e.currentTarget.parentElement.scrollTo({ top: i * ITEM_H, behavior: "smooth" })}
            style={{ height: ITEM_H, lineHeight: ITEM_H + "px", textAlign: "center", scrollSnapAlign: "center", cursor: "pointer", fontWeight: n === props.value ? 700 : 400, color: n === props.value ? theme.text.primary : theme.text.secondary }}
          >
            {n === null ? "–" : n}
          </div>
        ))}
        <div style={{ height: ITEM_H }} />
      </div>
    </div>
  );
}

// ---------- Rent/Lease MPG input ----------
// All data comes from the embedded CARS list (EPA combined MPG on fueleconomy.gov); nothing is looked up at run time.
type RentMpg = { make: string; model: string; year: string; odo: string; gas: string; entry: "" | "avg" | "range"; avg: string; low: string; high: string; src: "" | "car" | "chosen" };
const RENT0: RentMpg = { make: "", model: "", year: "", odo: "", gas: "", entry: "", avg: "", low: "", high: "", src: "" };
const carKey = (c: Car) => c.model;
const rentMakes = (): string[] => Array.from(new Set(CARS.map((c: Car) => c.make))).sort();
const rentModels = (make: string): string[] => (make ? Array.from(new Set(CARS.filter((c: Car) => c.make === make).map((c: Car) => carKey(c)))) : []);
const rentYears = (make: string, key: string): string[] => (make && key ? Array.from(new Set(CARS.filter((c: Car) => c.make === make && carKey(c) === key).map((c: Car) => String(c.year)))).sort().reverse() : []);
const rentCar = (make: string, key: string, year: string): Car | null => (make && key && year ? (CARS.find((c: Car) => c.make === make && carKey(c) === key && String(c.year) === year) ?? null) : null);
const posNum = (s: string) => { const n = parseFloat(s); return isFinite(n) && n > 0 ? n : 0; };
// Dropdown options for MPG: "--" plus 15 to 60 in steps of 1, plus any exact value already chosen (e.g. an EPA value outside 15-60) so the selection is never wrong.
const mpgOptions = (extra: string[]): { value: string; label: string }[] => {
  const nums: number[] = [];
  for (let n = 15; n <= 60; n++) nums.push(n);
  extra.forEach((e: string) => { const n = posNum(e); if (n > 0 && !nums.includes(n)) nums.push(n); });
  nums.sort((a: number, b: number) => a - b);
  return nums.map((n: number) => ({ value: String(n), label: String(n) }));
};
// The MPG range the calculator uses. While "MPG entry" is "--" nothing is used. Average: that value for both.
// Range: both set -> low and high (swapped if entered the other way round); one set -> used for both; none -> not valid yet.
const rentRange = (r: RentMpg): { lo: number; hi: number; swapped: boolean; single: boolean } => {
  if (r.entry === "") return { lo: 0, hi: 0, swapped: false, single: false };
  if (r.entry === "avg") { const v = posNum(r.avg); return { lo: v, hi: v, swapped: false, single: false }; }
  const a = posNum(r.low);
  const b = posNum(r.high);
  if (a > 0 && b > 0) return { lo: Math.min(a, b), hi: Math.max(a, b), swapped: a > b, single: false };
  const one = a > 0 ? a : b;
  return { lo: one, hi: one, swapped: false, single: one > 0 };
};

function RentMpgInput(props: { r: RentMpg; setR: (f: (r: RentMpg) => RentMpg) => void; own: boolean }) {
  const theme = useGrokTheme();
  const r = props.r;
  const small = { color: theme.text.secondary, fontSize: theme.font.label.fontSize };
  const rng = rentRange(r);
  const models = rentModels(r.make);
  const years = rentYears(r.make, r.model);
  const picked = rentCar(r.make, r.model, r.year);
  // A full make+model+year pick fills the MPG: entry "--" or Average -> Average with the EPA value; Range -> both Low and High = EPA value.
  // Clearing the car clears MPG values that the car filled (the entry type is left as it is).
  const fill = (c: Car | null) => (x: RentMpg): RentMpg => {
    if (c) {
      const v = String(c.mpg);
      return x.entry === "range" ? { ...x, low: v, high: v, src: "car" } : { ...x, entry: "avg", avg: v, src: "car" };
    }
    return x.src === "car" ? { ...x, avg: "", low: "", high: "", src: "" } : x;
  };
  const pickMake = (v: string) => props.setR((x: RentMpg) => fill(null)({ ...x, make: v, model: "", year: "" }));
  const pickModel = (v: string) => props.setR((x: RentMpg) => {
    const ys = rentYears(x.make, v);
    const year = ys.length === 1 ? ys[0] : "";
    return fill(rentCar(x.make, v, year))({ ...x, model: v, year });
  });
  const pickYear = (v: string) => props.setR((x: RentMpg) => fill(rentCar(x.make, x.model, v))({ ...x, year: v }));
  // Changing an MPG dropdown value is the manual override: it resets Make (which stays visible) and clears the Model/Year/Odometer row. The car auto-fill does not go through here.
  const chooseMpg = (which: "avg" | "low" | "high", v: string) => props.setR((x: RentMpg) => {
    const next: RentMpg = { ...x, [which]: v, make: "", model: "", year: "", odo: "" };
    const any = next.entry === "avg" ? posNum(next.avg) > 0 : posNum(next.low) > 0 || posNum(next.high) > 0;
    return { ...next, src: any ? "chosen" : "" };
  });
  // Changing only the entry type never resets the car. Average -> Range copies the average into both Low and High.
  // Range -> Average uses the midpoint of the range (a single set value is its own midpoint), rounded.
  const changeEntry = (v: string) => props.setR((x: RentMpg) => {
    const entry = v as RentMpg["entry"];
    if (entry === x.entry) return x;
    let next: RentMpg = { ...x, entry };
    if (entry === "range" && x.entry === "avg") next = { ...next, low: x.avg, high: x.avg };
    if (entry === "avg" && x.entry === "range") {
      const rr = rentRange(x);
      next = { ...next, avg: rr.lo > 0 ? String(Math.round((rr.lo + rr.hi) / 2)) : "" };
    }
    return next;
  });
  const rngTxt = rng.lo === rng.hi ? `${rng.lo}` : `${rng.lo} to ${rng.hi}`;
  const srcName = r.src === "car" ? "the car's EPA combined MPG" : "your chosen MPG";
  const opts = mpgOptions([r.avg, r.low, r.high]);
  return (
    <div data-testid="rent-mpg" style={{ marginBottom: 16 }}>
      <div data-testid="rent-gas" style={{ display: "flex", alignItems: "flex-end", gap: 8, marginBottom: 14, maxWidth: 320 }}>
        <div style={{ flex: "0 1 160px" }}><Input label="Gas price" type="number" placeholder="--" value={r.gas} onChange={(v: string) => props.setR((x: RentMpg) => ({ ...x, gas: v }))} /></div>
        <div style={{ ...small, paddingBottom: 6 }}>per gallon</div>
      </div>
      <div data-testid="sec-mpg" style={{ fontSize: theme.font.heading3.fontSize, color: theme.text.primary, marginBottom: 8 }}>Enter miles per gallon range or select car from menu.</div>
      <div style={{ maxWidth: 320, marginBottom: 8 }}>
        <Select label="MPG entry" placeholder="--" options={[{ value: "avg", label: "Average" }, { value: "range", label: "Range" }]} value={r.entry} onChange={changeEntry} />
      </div>
      {r.entry === "avg" && (
        <div data-testid="mpg-avg" style={{ maxWidth: 320, marginBottom: 8 }}>
          <Select label="Average MPG" placeholder="--" options={opts} value={r.avg} onChange={(v: string) => chooseMpg("avg", v)} />
        </div>
      )}
      {r.entry === "range" && (
        <div data-testid="mpg-range" style={{ display: "flex", gap: 12, marginBottom: 8 }}>
          <div style={{ flex: "1 1 0", minWidth: 0 }}><Select label="Low MPG" placeholder="--" options={opts} value={r.low} onChange={(v: string) => chooseMpg("low", v)} /></div>
          <div style={{ flex: "1 1 0", minWidth: 0 }}><Select label="High MPG" placeholder="--" options={opts} value={r.high} onChange={(v: string) => chooseMpg("high", v)} /></div>
        </div>
      )}
      <div data-testid="car-section">
      <div style={{ maxWidth: 320, marginBottom: 8 }}>
        <Select label="Make" placeholder="--" options={rentMakes().map((m: string) => ({ value: m, label: m }))} value={r.make} onChange={pickMake} />
      </div>
      {r.make !== "" && (
        <div data-testid="rent-row" style={{ display: "flex", flexWrap: "nowrap", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
          <div style={{ flex: "1.4 1 0", minWidth: 0 }}><Select label="Model" placeholder="--" options={models.map((k: string) => ({ value: k, label: k.replace("|||", " ") }))} value={r.model} onChange={pickModel} /></div>
          <div style={{ flex: "1 1 0", minWidth: 0 }}><Select label="Year" placeholder="--" disabled={r.model === ""} options={years.map((y: string) => { const yc = rentCar(r.make, r.model, y); return { value: y, label: props.own && yc && yc.tco === null ? `${y} (MPG only)` : y }; })} value={r.year} onChange={pickYear} /></div>
          <div style={{ flex: "1.2 1 0", minWidth: 0 }}>
            <Input label="Odometer (optional)" type="number" placeholder="miles" value={r.odo} onChange={(v: string) => props.setR((x: RentMpg) => ({ ...x, odo: v }))} />
            <div style={{ ...small, fontSize: 11, marginTop: 2 }}>{props.own ? "not used in the maintenance math" : "not used in rental math"}</div>
          </div>
        </div>
      )}
      {picked && <div style={{ marginBottom: 12 }}><Text>{`EPA combined MPG for ${picked.year} ${picked.make} ${picked.model}${picked.trim ? " " + picked.trim : ""} (${picked.epaDesc}): ${epaUrl(picked.epaId)}`}</Text></div>}
      </div>
      <div data-testid="active-source" style={{ ...small, marginBottom: 4 }}>
        {rng.lo > 0
          ? `Active source: ${srcName}, ${rngTxt} mpg.${rng.single ? " (Only one MPG is set, so it is used for both.)" : ""}${rng.swapped ? " (Low was higher than High, so they were swapped.)" : ""}`
          : "Choose an MPG or pick a car. Nothing is assumed until you do."}
      </div>
    </div>
  );
}

function Tool() {
  const theme = useGrokTheme();
  const [cpmText, setCpmText] = useState<string>("");
  const [cpmUse, setCpmUse] = useState<string>("adj");
  const [rent, setRent] = useState<RentMpg>(RENT0);
  const [car, setCar] = useState<"" | "own" | "rent">("");
  const [gigId, setGigId] = useState<string>("");
  const gig = (GIGS.find((g: Gig) => g.id === gigId) ?? GIGS[0]) as Gig;
  const hasGig = gigId !== "";
  const pickGig = (v: string) => { setGigId(v); const g = GIGS.find((x: Gig) => x.id === v) as Gig; setMLo(g.mphLow); setMHi(g.mphHigh); };
  const mode = car === "own" ? "permile" : "rental";
  const [total, setTotal] = useState<number>(239);
  const [days, setDays] = useState<number>(7);
  const [cpm, setCpm] = useState<number>(0.3);
  const [mLo, setMLo] = useState<number>(gig.mphLow);
  const [mHi, setMHi] = useState<number>(gig.mphHigh);
  const [payType, setPayType] = useState<string>("");
  const [tAmt, setTAmt] = useState<string>("");
  const [tHrs, setTHrs] = useState<string>("");
  const [oAmt, setOAmt] = useState<string>("");
  const [oNum, setONum] = useState<string>("");
  const [oHrs, setOHrs] = useState<string>("");
  const [avgText, setAvgText] = useState<string>("");
  const num = (s: string) => { const n = parseFloat(s); return isFinite(n) && n > 0 ? n : 0; };
  const pay = payType === "time" ? (num(tHrs) ? num(tAmt) / num(tHrs) : 0) : payType === "orders" ? (num(oHrs) ? num(oAmt) / num(oHrs) : 0) : payType === "avg" ? num(avgText) : 0;
  const [hours, setHours] = useState<number>(8);
  const [dpw, setDpw] = useState<string>("5");
  const daysWk = parseInt(dpw, 10);
  const [loText, setLoText] = useState<string>("");
  const [hiText, setHiText] = useState<string>("");
  const [done, setDone] = useState<{ [k: string]: boolean }>({});
  const mark = (k: string) => setDone((d: { [k: string]: boolean }) => ({ ...d, [k]: true }));
  const isCustom = gigId === "custom";
  const typed = (s: string, fallback: number) => { const n = parseFloat(s); return isFinite(n) && n >= 0 ? n : fallback; };

  // Both modes share the same gas price, MPG entry and car picker (make, model, year, odometer).
  const rentR = rentRange(rent);
  const pickedCar = car === "own" ? rentCar(rent.make, rent.model, rent.year) : null;
  const listed = pickedCar && pickedCar.tco !== null ? pickedCar : null; // Own: a picked car with an Edmunds figure drives the car cost per mile
  const noTco = !!pickedCar && pickedCar.tco === null; // picked a year with EPA MPG but no Edmunds cost to own
  const ownEntry = car === "own" && !listed; // Own with no car picked: type your own cost per mile
  const mpg = rentR.lo; // worst case (lowest MPG)
  const mpgBest = rentR.hi; // best case (highest MPG)
  const mpgTxt = mpgBest === mpg ? `${mpg}` : `${mpg} to ${mpgBest}`;
  const nowYear = new Date().getFullYear();
  const age = listed ? carAge(listed.year, nowYear) : 0;
  const est: Est | null = listed ? estimate(listed, age) : null;
  const carReady = mpg > 0;
  const ownCpmOk = cpmText.trim() !== "" && isFinite(parseFloat(cpmText)) && parseFloat(cpmText) >= 0;
  const effCpm = ownEntry ? typed(cpmText, 0) : est && cpmUse === "adj" ? est.adj : est && cpmUse === "pub" ? est.avg : cpm;
  const cpmReady = ownEntry ? ownCpmOk : cpmUse === "custom" ? !!done.cpm : true;

  const daily = total / days;
  const effLo = isCustom ? typed(loText, mLo) : mLo;
  const effHi = isCustom ? Math.max(typed(hiText, typed(loText, mHi)), effLo) : mHi;
  const gasUsed = posNum(rent.gas);
  const gasDone = gasUsed > 0;
  const gasPerMileWorst = carReady && mpg > 0 ? gasUsed / mpg : 0;
  const gasPerMileBest = carReady && mpgBest > 0 ? gasUsed / mpgBest : 0;
  const calc = (h: number) => {
    const gLo = effLo * gasPerMileBest;
    const gHi = effHi * gasPerMileWorst;
    const carLo = mode === "rental" ? daily / h : effLo * effCpm;
    const carHi = mode === "rental" ? daily / h : effHi * effCpm;
    return { gLo, gHi, carLo, carHi, lo: carLo + gLo, hi: carHi + gHi };
  };
  const showPay = pay > 0;
  const mphReady = isCustom ? loText.trim() !== "" : hasGig;
  const showWk = mode === "rental";
  const payReady = pay > 0 && (payType !== "orders" || num(oNum) > 0);
  const ready = carReady && payReady && mphReady && (!showWk || dpw !== "") && gasDone && !!done.hours && (mode === "rental" ? !!done.total && !!done.days : cpmReady);
  const fin = calc(hours);
  const rows = HOURS.includes(hours) ? HOURS : [...HOURS, hours].sort((a: number, b: number) => a - b);
  // Rental share per mile at the chosen hours = (daily rental / hours) / miles per hour; the most miles gives the lowest share.
  const rentShareOk = mode === "rental" && !!done.total && !!done.days && !!done.hours && mphReady && effLo > 0;
  const carMileLo = mode === "rental" ? (rentShareOk ? daily / hours / effHi : 0) : effCpm;
  const carMileHi = mode === "rental" ? (rentShareOk ? daily / hours / effLo : 0) : effCpm;
  const carMileOk = mode === "rental" ? rentShareOk : cpmReady;

  const rowStyle = (active: boolean) => ({
    display: "grid",
    gridTemplateColumns: "60px " + Array(2 + (showWk ? 1 : 0) + (showPay ? 1 : 0)).fill("1fr").join(" "),
    gap: 8,
    padding: "10px 8px",
    borderTop: `1px solid ${theme.border.subtle}`,
    cursor: "pointer",
    background: active ? theme.fill.accentSubtle : "transparent",
    color: theme.text.primary,
    fontSize: theme.font.table.fontSize,
  });
  const right = { textAlign: "right" as const };
  const wrap = { display: "flex", flexWrap: "wrap" as const, gap: 16, marginBottom: 14 };
  const small = { color: theme.text.secondary, fontSize: theme.font.label.fontSize };

  return (
    <div>
      <div data-testid="sec-mode" style={{ marginBottom: 16 }}>
        <Select
          label="Your car situation"
          placeholder="Select one"
          options={[{ value: "own", label: "Own (including financed)" }, { value: "rent", label: "Rent/Lease" }]}
          value={car}
          onChange={(v: string) => setCar(v as "own" | "rent")}
        />
      </div>

      {car !== "" && <RentMpgInput r={rent} setR={setRent} own={car === "own"} />}

      {car !== "" && (
        <div>
          <div data-testid="sec-carcost">
          {mode === "rental" ? (
            <div>
              <div style={wrap}>
                <Slider label="Rental total paid" value={total} min={0} max={1000} step={1} show={(v: number) => (done.total ? "$" + v : "not set")} onChange={(v: number) => { setTotal(v); mark("total"); }} />
                <Slider label="Rental days" value={days} min={1} max={30} step={1} show={(v: number) => (done.days ? v + (v === 1 ? " day" : " days") : "not set")} onChange={(v: number) => { setDays(v); mark("days"); }} />
              </div>
              <div style={{ ...small, marginTop: -6, marginBottom: 14 }}>{done.total && done.days ? `Daily rental: ${money(daily)}` : "Move both sliders to set your rental"}</div>
              <div style={{ marginBottom: 14 }}>
                <Select label="Days per week" options={[1, 2, 3, 4, 5, 6, 7].map((n: number) => ({ value: String(n), label: String(n) }))} value={dpw} onChange={(v: string) => setDpw(v)} />
              </div>
            </div>
          ) : ownEntry ? (
            <div style={{ marginBottom: 14 }}>
              <div style={wrap}>
                <div style={{ flex: "1 1 200px" }}><Input label="Cost per mile, not gas ($, needed for Own)" type="number" placeholder="e.g. 0.32" value={cpmText} onChange={(v: string) => setCpmText(v)} /></div>
              </div>
              <div data-testid="own-cpm" style={{ ...small, marginTop: -6 }}>{ownCpmOk ? `Car cost per mile (not gas): ${cents(effCpm)}, from the box above` : (noTco && pickedCar ? `No Edmunds cost-to-own figure for the ${pickedCar.year} ${pickedCar.make} ${pickedCar.model} here (MPG only), so type your car cost per mile (not gas)` : "No car picked: type your car cost per mile (not gas), or pick a make, model and year above")}</div>
            </div>
          ) : (
            <div>
              {est && listed && (
                <div style={{ marginBottom: 14, padding: 14, border: `1px solid ${theme.border.default}`, borderRadius: 12 }}>
                  <div style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 8 }}>Car cost per mile (not gas), from the car you picked</div>
                  <div data-testid="own-cpm" style={{ fontWeight: 600, fontSize: theme.font.heading3.fontSize, color: theme.text.primary, marginBottom: 8 }}>{`${cents(effCpm)}/mi`}</div>
                  <Properties
                    items={[
                      { label: "Published average (Edmunds, new to 75,000 mi)", value: `${cents(est.avg)}/mi` },
                      { label: `Adjusted for age ${age} years`, value: `${cents(est.adj)}/mi (${est.delta >= 0 ? "+" : "-"}${cents(Math.abs(est.delta))})` },
                    ]}
                  />
                  <div style={{ marginTop: 8 }}>
                    <Text>
                      {est.kind === "model"
                        ? `Only maintenance and repairs are adjusted. CarEdge's published ${listed.make} ${listed.model.split(" (")[0]} maintenance-and-repair cost at age ${age} years (${nowYear} minus the ${listed.year} model year) is ${est.mult.toFixed(2)} times its year 1 to 5 average, applied to AAA's ${cents(MR_SHARE)} per mile maintenance, repair and tires figure. Depreciation, insurance, financing and taxes are not adjusted (no cited per-mile source).`
                        : `Generic adjustment: no per-model maintenance curve was found for this model. Only maintenance and repairs are adjusted, using the Argonne 2021 fleet curve (about $0.06 to 0.08 per mile in year 1 rising roughly linearly to $0.29 to 0.34 in year 15; midpoints used). That curve is ${est.mult.toFixed(2)} times its year 1 to 5 level at age ${age} years (${nowYear} minus the ${listed.year} model year), applied to AAA's ${cents(MR_SHARE)} per mile maintenance, repair and tires figure. Depreciation, insurance, financing and taxes are not adjusted.`}
                    </Text>
                    {est.capped && <Text>{`Your car's age is past the end of the published curve (${est.kind === "model" ? "10 years" : "15 years"}), so the last published year is used and nothing is extrapolated.`}</Text>}
                    {listed.year < 2025 && <Text>{`Edmunds prices the ${listed.year} ${listed.model.split(" (")[0]} as a used car, so its published average is not strictly a new-car years 1 to 5 figure.`}</Text>}
                  </div>
                </div>
              )}
              <div style={{ marginBottom: 12 }}>
                <Select
                  label="Cost per mile to use for You keep per hour"
                  options={[{ value: "adj", label: "Adjusted for car age" }, { value: "pub", label: "Published average" }, { value: "custom", label: "My own (slider)" }]}
                  value={cpmUse}
                  onChange={(v: string) => setCpmUse(v)}
                />
              </div>
              {cpmUse === "custom" && (
                <div style={wrap}>
                  <Slider label="Car cost per mile (not gas)" value={cpm} min={0} max={1} step={0.01} show={(v: number) => (done.cpm ? cents(v) : "not set")} onChange={(v: number) => { setCpm(v); mark("cpm"); }} />
                </div>
              )}
            </div>
          )}
          </div>

          <div data-testid="sec-work" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 14, color: theme.text.primary, fontSize: theme.font.heading3.fontSize }}>
            <span>If I work</span>
            <HourSpinner value={done.hours ? hours : null} onChange={(v: number) => { setHours(v); mark("hours"); }} />
            <span>hours with</span>
            <div style={{ flex: "1 1 200px", minWidth: 180 }}>
              <Select label="Gig company" placeholder="Select one" options={GIGS.map((g: Gig) => ({ value: g.id, label: g.name }))} value={gigId} onChange={pickGig} />
            </div>
          </div>

          {hasGig && !isCustom && (
            <div style={{ marginBottom: 14 }}>
              <Text>{gig.note}</Text>
              {gig.sources.map((s: Src) => (
                <Text key={s.href}>{`Source: ${s.site}, ${s.title} ${s.href}`}</Text>
              ))}
            </div>
          )}

          {hasGig && gig.dailyMiles !== null && (
            <div style={{ textAlign: "center", margin: "6px 0 14px" }}>
              <div style={{ fontWeight: 600, fontSize: theme.font.heading3.fontSize, color: theme.text.primary }}>{gig.dailyMiles} average</div>
              <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize }}>miles per day, Thomas's own figure (no published source)</div>
            </div>
          )}

          {isCustom ? (
            <div data-testid="sec-mph" style={wrap}>
              <div style={{ flex: "1 1 140px" }}>
                <Input label="My miles per hour, low" type="number" placeholder="e.g. 22" value={loText} onChange={(v: string) => setLoText(v)} />
              </div>
              <div style={{ flex: "1 1 140px" }}>
                <Input label="My miles per hour, high (optional)" type="number" placeholder="same as low if blank" value={hiText} onChange={(v: string) => setHiText(v)} />
              </div>
            </div>
          ) : hasGig ? (
            <div data-testid="sec-mph" style={wrap}>
              <Slider label={`Miles per hour, low (${gig.name} published ${mi(gig.mphLow)})`} value={mLo} min={0} max={60} step={0.1} show={(v: number) => mi(v) + " mi/hr"} onChange={(v: number) => { setMLo(v); if (v > mHi) setMHi(v); }} />
              <Slider label={`Miles per hour, high (${gig.name} published ${mi(gig.mphHigh)})`} value={mHi} min={0} max={60} step={0.1} show={(v: number) => mi(v) + " mi/hr"} onChange={(v: number) => { setMHi(v); if (v < mLo) setMLo(v); }} />
            </div>
          ) : null}

          <div data-testid="sec-pay" style={{ marginBottom: 12 }}>
            <Select
              label="Type of pay"
              placeholder="Select one"
              options={[{ value: "time", label: "Time guarantee" }, { value: "orders", label: "Orders guarantee" }, { value: "avg", label: "Average pay per hour" }]}
              value={payType}
              onChange={(v: string) => setPayType(v)}
            />
          </div>
          {payType === "time" && (
            <div style={wrap}>
              <div style={{ flex: "1 1 140px" }}><Input label="Guaranteed amount ($)" type="number" placeholder="e.g. 72" value={tAmt} onChange={(v: string) => setTAmt(v)} /></div>
              <div style={{ flex: "1 1 140px" }}><Input label="Block length (hours)" type="number" placeholder="e.g. 4" value={tHrs} onChange={(v: string) => setTHrs(v)} /></div>
            </div>
          )}
          {payType === "orders" && (
            <div style={wrap}>
              <div style={{ flex: "1 1 140px" }}><Input label="Guaranteed amount ($)" type="number" placeholder="e.g. 50" value={oAmt} onChange={(v: string) => setOAmt(v)} /></div>
              <div style={{ flex: "1 1 140px" }}><Input label="Number of orders" type="number" placeholder="e.g. 5" value={oNum} onChange={(v: string) => setONum(v)} /></div>
              <div style={{ flex: "1 1 140px" }}><Input label="Hours to finish them" type="number" placeholder="e.g. 2.5" value={oHrs} onChange={(v: string) => setOHrs(v)} /></div>
            </div>
          )}
          {payType === "avg" && (
            <div style={wrap}>
              <div style={{ flex: "1 1 140px" }}><Input label="Average pay per hour ($)" type="number" placeholder="e.g. 22" value={avgText} onChange={(v: string) => setAvgText(v)} /></div>
            </div>
          )}
          {payType !== "" && pay > 0 && (
            <div style={{ ...small, marginTop: -6, marginBottom: 14 }}>
              {payType === "orders" && num(oNum) ? `${money(num(oAmt) / num(oNum))} per order, ` : ""}{`${money(pay)} per hour`}
            </div>
          )}

          <div data-testid="sec-out">
          {(!carReady || !gasDone) && (
            <div data-testid="rent-prompt" style={{ padding: 16, border: `1px dashed ${theme.border.default}`, borderRadius: 12, textAlign: "center", color: theme.text.secondary, marginBottom: 16 }}>Enter gas price and MPG or pick a car to see your results.</div>
          )}
          {carReady && (
            <div data-testid="cost-per-mile" style={{ marginBottom: 14, padding: 12, border: `1px solid ${theme.border.default}`, borderRadius: 12 }}>
              <div data-testid="total-cpm" style={{ fontWeight: 600, color: theme.text.primary, marginBottom: 4 }}>
                {gasDone && carMileOk
                  ? `Total cost per mile: ${money(gasPerMileBest + carMileLo)} to ${money(gasPerMileWorst + carMileHi)} (gas + ${mode === "rental" ? `rental share at ${hours} hrs` : "car cost"})`
                  : mode === "rental" ? "Total cost per mile: set the gas price, rental, hours and company to see it" : "Total cost per mile: set the gas price and car cost per mile to see it"}
              </div>
              <div data-testid="gas-per-mile" style={small}>
                {gasDone ? `Gas per mile: best ${money(gasUsed / mpgBest)} (at ${mpgBest} mpg, the high end) to worst ${money(gasUsed / mpg)} (at ${mpg} mpg, the low end)` : "Enter a gas price above to see gas per mile"}
              </div>
              {carMileOk && (
                <div data-testid="car-per-mile" style={small}>
                  {mode === "rental" ? `Rental share per mile: ${money(carMileLo)} to ${money(carMileHi)} (${money(daily)} a day ÷ ${hours} hrs ÷ ${mi(effHi)} to ${mi(effLo)} mi/hr)` : `Car cost per mile (not gas): ${cents(effCpm)}`}
                </div>
              )}
            </div>
          )}

          {ready ? (<div>
          <div style={{ ...rowStyle(false), cursor: "default", color: theme.text.secondary, borderTop: "none", fontSize: theme.font.label.fontSize }}>
            <div>Hours</div>
            <div style={right}>Cost per hour</div>
            <div style={right}>Cost per day</div>
            {showWk && <div style={right}>Cost per week ({daysWk} days)</div>}
            {showPay && <div style={right}>You keep per hour</div>}
          </div>
          {rows.map((h: number) => {
            const c = calc(h);
            const active = hours === h;
            return (
              <div key={h}>
                <div style={rowStyle(active)} onClick={() => { if (h >= 1 && h <= 16) setHours(h); }}>
                  <div style={{ fontWeight: 600 }}>{h} hrs</div>
                  <div style={right}>{money(c.lo)}–{money(c.hi)}</div>
                  <div style={right}>{money(c.lo * h)}–{money(c.hi * h)}</div>
                  {showWk && <div style={right}>{money(c.lo * h * daysWk)}–{money(c.hi * h * daysWk)}</div>}
                  {showPay && <div style={right}>{money(pay - c.hi)}–{money(pay - c.lo)}</div>}
                </div>
                {active && (
                  <div style={{ padding: "8px 8px 14px" }}>
                    <Properties
                      items={[
                        mode === "rental"
                          ? { label: "Rental share per hour", value: `${money(c.carLo)} (${money(daily)} ÷ ${h} hrs)` }
                          : { label: "Car cost per hour", value: `${money(c.carLo)}–${money(c.carHi)} (${cents(effCpm)}/mi × ${mi(effLo)}–${mi(effHi)} mi)` },
                        { label: "Gas low per hour", value: `${money(c.gLo)} (${mi(effLo)} mi/hr at ${mpgBest} mpg)` },
                        { label: "Gas high per hour", value: `${money(c.gHi)} (${mi(effHi)} mi/hr at ${mpg} mpg)` },
                        { label: "Total per hour", value: `${money(c.lo)}–${money(c.hi)}` },
                        { label: "Total per day", value: `${money(c.lo * h)}–${money(c.hi * h)}` },
                        ...(showWk ? [{ label: "Total per week", value: `${money(c.lo * h * daysWk)}–${money(c.hi * h * daysWk)} (${daysWk} days)` }] : []),
                        ...(showPay ? [{ label: "You keep per hour", value: `${money(pay - c.hi)}–${money(pay - c.lo)} out of ${money(pay)}` }] : []),
                      ]}
                    />
                  </div>
                )}
              </div>
            );
          })}
          <div data-testid="summary" style={{ marginTop: 20, padding: 16, border: `1px solid ${theme.border.default}`, borderRadius: 12, textAlign: "center" }}>
            <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize }}>Your car cost per hour for {hours} hours worked</div>
            <div style={{ color: theme.text.primary, fontWeight: 600, fontSize: theme.font.heading2.fontSize, marginTop: 4 }}>{money(fin.lo)}–{money(fin.hi)}</div>
            <div style={{ color: theme.text.secondary, fontSize: theme.font.label.fontSize, marginTop: 4 }}>Low uses gas at {mi(effLo)} mi/hr, high uses gas at {mi(effHi)} mi/hr</div>
            {showWk && <div style={{ color: theme.text.primary, fontWeight: 600, marginTop: 8 }}>{money(fin.lo * hours * daysWk)}–{money(fin.hi * hours * daysWk)} per week ({daysWk} days × {hours} hrs)</div>}
            {showPay && <div data-testid="keep" style={{ color: theme.text.primary, fontWeight: 700, fontSize: theme.font.heading2.fontSize, marginTop: 12 }}>You keep per hour: {money(pay - fin.hi)}–{money(pay - fin.lo)}</div>}
          </div>
          </div>) : carReady && gasDone ? (
            <div style={{ padding: 16, border: `1px dashed ${theme.border.default}`, borderRadius: 12, textAlign: "center", color: theme.text.secondary }}>Enter all fields to see your cost per hour</div>
          ) : null}
          </div>
          <div data-testid="sec-footer" style={{ marginTop: 16 }}>
            <Text>{`Gas uses your gas price and MPG (${mpgTxt} mpg; the highest MPG gives the low gas cost and the lowest MPG the high gas cost). Own mode uses your cost per mile; Rent/Lease splits what you paid over the days you have the car. The hours picker sets the row that opens; tap any row to open it too. Only companies with a published miles-per-hour figure are in the picker; Uber Eats, Grubhub, Roadie, Favor, Shipt, Gopuff, Uber and Lyft have none of their own, so pick No company and type your own.`}</Text>
            <LinkCards links={ALL_SOURCES.map((s: Src) => ({ title: s.title, site: s.site, href: s.href }))} />
            <LinkCards links={CARS.filter((c: Car, i: number) => !!c.ce && CARS.findIndex((x: Car) => x.ceUrl === c.ceUrl) === i).map((c: Car) => ({ title: `${c.make} ${c.model.split(" (")[0]} maintenance cost by year`, site: "CarEdge", href: c.ceUrl }))} />
            <LinkCards links={CARS.filter((c: Car) => c.tco !== null).map((c: Car) => ({ title: `${c.name} True Cost to Own`, site: "Edmunds", href: c.edmunds }))} />
            <LinkCards links={CARS.filter((c: Car) => c.tco !== null).map((c: Car) => ({ title: `${c.name} EPA combined MPG`, site: "fueleconomy.gov", href: epaUrl(c.epaId) }))} />
          </div>
        </div>
      )}
    </div>
  );
}

function Header() {
  const theme = useGrokTheme();
  return (
    <div style={{ textAlign: "center", margin: "4px 0 20px" }}>
      <div style={{ fontSize: theme.font.heading1.fontSize, fontWeight: 700, color: theme.text.primary }}>DGP/hr Calculator</div>
      <div style={{ fontSize: theme.font.heading3.fontSize, color: theme.text.secondary, marginTop: 4 }}>driver gig pay</div>
    </div>
  );
}

export default function App() {
  return (
    <Page title="">
      <Section id="calculator">
        <Header />
        <Tool />
      </Section>
    </Page>
  );
}
