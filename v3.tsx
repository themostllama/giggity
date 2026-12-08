import { Page, Section, Text, Properties, Select, Button, Input, LinkCards, useState, useGrokTheme } from "grok/canvas";

// Car data reused unchanged from the earlier calculator (live22.tsx), stored compactly.
// ROWS: [make, model, model year, EPA combined MPG, EPA vehicle id, and for cars Edmunds priced:
//        5-year True Cost to Own total, 5-year fuel total, trim, Edmunds URL path].
// CE: CarEdge maintenance-and-repair dollars per year for years 1 to 10, per model.
const ROWS: (string | number)[][] = [
["Chevrolet","Equinox",2025,27,48061,47186,11601,"LT","chevrolet/equinox/2025"],
["Chevrolet","Trax",2025,30,47721,39745,10433,"1RS","chevrolet/trax/2025"],
["Chrysler","Pacifica",2025,22,48252,59252,14230,"Select","chrysler/pacifica/2025"],
["Honda","Accord",2025,32,48504,36069,9785,"LX","honda/accord/2025"],
["Honda","CR-V",2025,30,47949,40433,10433,"LX","honda/cr-v/2025"],
["Honda","Civic",2025,36,48016,32871,8701,"LX","honda/civic/2025"],
["Honda","HR-V",2025,28,47783,37932,11184,"LX","honda/hr-v/2025"],
["Honda","Odyssey",2025,22,48254,50364,14230,"EX-L","honda/odyssey/2025"],
["Hyundai","Elantra",2025,36,48020,31135,8701,"SE","hyundai/elantra/2025"],
["Hyundai","Kona",2025,31,47952,37054,10098,"SE","hyundai/kona/2025"],
["Hyundai","Sonata",2025,32,48045,37741,9785,"SE","hyundai/sonata/2025"],
["Hyundai","Tucson",2025,28,47789,40818,11184,"SE","hyundai/tucson/2025"],
["Kia","Forte",2024,34,47079,34442,9202,"LX","kia/forte/2024"],
["Kia","K5",2025,30,47719,41454,10433,"LXS","kia/k5/2025"],
["Kia","Seltos",2025,31,47954,37591,10098,"S","kia/seltos/2025"],
["Kia","Soul",2025,30,47942,34417,10433,"LX","kia/soul/2025"],
["Mazda","CX-5",2025,25,48537,42172,12520,"2.5 S","mazda/cx-5/2025"],
["Mazda","Mazda3",2025,31,47989,34958,10098,"2.5 S sedan","mazda/mazda3/2025"],
["Nissan","Altima",2025,31,48186,40582,10098,"2.5 S","nissan/altima/2025"],
["Nissan","Rogue",2025,33,48522,42434,9494,"S","nissan/rogue/2025"],
["Nissan","Sentra",2025,34,48500,34747,9202,"S","nissan/sentra/2025"],
["Nissan","Versa",2025,35,48597,33015,8952,"S","nissan/versa/2025"],
["Subaru","Crosstrek",2025,29,48543,37704,10788,"Base","subaru/crosstrek/2025"],
["Subaru","Impreza",2025,30,48507,37186,10433,"Base","subaru/impreza/2025"],
["Toyota","Camry (gas)",2024,32,47090,37904,9785,"LE","toyota/camry/2024"],
["Toyota","Camry (hybrid)",2025,51,48032,32111,6104,"LE","toyota/camry/2025"],
["Toyota","Corolla",2025,35,48493,33274,8952,"LE","toyota/corolla/2025"],
["Toyota","Corolla Cross",2025,32,48911,34505,9785,"L","toyota/corolla-cross/2025"],
["Toyota","Highlander",2025,25,48912,51310,12520,"LE","toyota/highlander/2025"],
["Toyota","Prius",2025,57,48861,33007,5488,"LE","toyota/prius/2025"],
["Toyota","RAV4",2025,30,48910,39460,10433,"LE","toyota/rav4/2025"],
["Toyota","Sienna (hybrid)",2025,36,48904,40718,8701,"LE 8-passenger","toyota/sienna/2025"],
["Volkswagen","Jetta",2025,33,48000,35177,9494,"Sport","volkswagen/jetta/2025"],
["Chevrolet","Equinox",2016,26,36492],
["Chevrolet","Equinox",2017,25,37501],
["Chevrolet","Equinox",2018,28,38551],
["Chevrolet","Equinox",2019,28,40267],
["Chevrolet","Equinox",2020,28,41499,38251,11184,"LT","chevrolet/equinox/2020"],
["Chevrolet","Equinox",2021,28,43200],
["Chevrolet","Equinox",2022,28,43985],
["Chevrolet","Equinox",2023,28,45823],
["Chevrolet","Equinox",2024,28,46591],
["Chevrolet","Trax",2016,29,36493],
["Chevrolet","Trax",2017,28,37946],
["Chevrolet","Trax",2018,28,39462],
["Chevrolet","Trax",2019,28,40739],
["Chevrolet","Trax",2020,28,41519,35715,11184,"LS","chevrolet/trax/2020"],
["Chevrolet","Trax",2021,27,43575],
["Chevrolet","Trax",2022,27,43811],
["Chevrolet","Trax",2024,30,46450],
["Chrysler","Pacifica",2017,22,38542],
["Chrysler","Pacifica",2018,22,39266],
["Chrysler","Pacifica",2019,22,40545],
["Chrysler","Pacifica",2020,22,41893,44337,14230,"Touring","chrysler/pacifica/2020"],
["Chrysler","Pacifica",2021,22,43417],
["Chrysler","Pacifica",2022,22,44645],
["Chrysler","Pacifica",2023,22,46372],
["Chrysler","Pacifica",2024,22,47133],
["Honda","Accord",2016,30,36851],
["Honda","Accord",2017,30,37625],
["Honda","Accord",2018,33,39595],
["Honda","Accord",2019,33,40890],
["Honda","Accord",2020,33,42070,37153,9494,"LX","honda/accord/2020"],
["Honda","Accord",2021,33,43361],
["Honda","Accord",2022,33,44565],
["Honda","Accord",2023,32,46363],
["Honda","Accord",2024,32,47103],
["Honda","CR-V",2016,29,36992],
["Honda","CR-V",2017,30,38449],
["Honda","CR-V",2018,30,39625],
["Honda","CR-V",2019,30,40853],
["Honda","CR-V",2020,30,42298,37752,10433,"LX","honda/cr-v/2020"],
["Honda","CR-V",2021,30,43472],
["Honda","CR-V",2022,30,44432],
["Honda","CR-V",2023,30,45950],
["Honda","CR-V",2024,30,46693],
["Honda","Civic",2016,34,37077],
["Honda","Civic",2017,34,38247],
["Honda","Civic",2018,34,39566],
["Honda","Civic",2019,33,40848],
["Honda","Civic",2020,33,42153,33813,9494,"LX","honda/civic/2020"],
["Honda","Civic",2021,33,43358,36913,9494,"LX","honda/civic/2021"],
["Honda","Civic",2022,35,44133],
["Honda","Civic",2023,35,46506,35412,8952,"LX","honda/civic/2023"],
["Honda","Civic",2024,35,47071],
["Honda","HR-V",2016,31,35999],
["Honda","HR-V",2017,31,38159],
["Honda","HR-V",2018,31,39307],
["Honda","HR-V",2019,30,40420],
["Honda","HR-V",2020,30,42201],
["Honda","HR-V",2021,30,43311],
["Honda","HR-V",2022,30,44252],
["Honda","HR-V",2023,28,45363],
["Honda","HR-V",2024,28,46588],
["Honda","Odyssey",2016,22,36767],
["Honda","Odyssey",2017,22,38509],
["Honda","Odyssey",2018,22,38765],
["Honda","Odyssey",2019,22,40064],
["Honda","Odyssey",2020,22,41895],
["Honda","Odyssey",2021,22,42848],
["Honda","Odyssey",2022,22,43697],
["Honda","Odyssey",2023,22,45203],
["Honda","Odyssey",2024,22,46860],
["Hyundai","Elantra",2016,28,36098],
["Hyundai","Elantra",2017,32,37226],
["Hyundai","Elantra",2018,32,38680],
["Hyundai","Elantra",2019,32,40371],
["Hyundai","Elantra",2020,34,41298],
["Hyundai","Elantra",2021,37,43047],
["Hyundai","Elantra",2022,37,43970],
["Hyundai","Elantra",2023,37,45295],
["Hyundai","Elantra",2024,36,47075],
["Hyundai","Kona",2018,30,39824],
["Hyundai","Kona",2019,30,40431],
["Hyundai","Kona",2020,30,41421],
["Hyundai","Kona",2021,30,42594],
["Hyundai","Kona",2022,32,43764],
["Hyundai","Kona",2023,32,45323],
["Hyundai","Kona",2024,31,46865],
["Hyundai","Sonata",2016,29,36477],
["Hyundai","Sonata",2017,29,37432],
["Hyundai","Sonata",2018,28,38663],
["Hyundai","Sonata",2019,28,40531],
["Hyundai","Sonata",2020,32,42245],
["Hyundai","Sonata",2021,32,42797],
["Hyundai","Sonata",2022,32,43977],
["Hyundai","Sonata",2023,32,45420],
["Hyundai","Sonata",2024,29,47357],
["Hyundai","Tucson",2016,26,36293],
["Hyundai","Tucson",2017,26,37541],
["Hyundai","Tucson",2018,26,39675],
["Hyundai","Tucson",2019,26,40854],
["Hyundai","Tucson",2020,25,41439],
["Hyundai","Tucson",2021,25,42663],
["Hyundai","Tucson",2022,29,43704],
["Hyundai","Tucson",2023,28,46375],
["Hyundai","Tucson",2024,28,46698],
["Kia","Forte",2016,28,36285],
["Kia","Forte",2017,32,37555],
["Kia","Forte",2018,28,38935],
["Kia","Forte",2019,34,40490],
["Kia","Forte",2020,33,41458],
["Kia","Forte",2021,33,42784],
["Kia","Forte",2022,33,44563],
["Kia","Forte",2023,32,45352],
["Kia","K5",2021,31,42636],
["Kia","K5",2022,31,43898],
["Kia","K5",2023,31,45356],
["Kia","K5",2024,31,46578],
["Kia","Seltos",2021,31,42428],
["Kia","Seltos",2022,31,43858],
["Kia","Seltos",2023,31,45244],
["Kia","Seltos",2024,31,46454],
["Kia","Soul",2016,27,36233],
["Kia","Soul",2017,27,38067],
["Kia","Soul",2018,27,38830],
["Kia","Soul",2019,27,40204],
["Kia","Soul",2020,30,41220],
["Kia","Soul",2021,30,42496],
["Kia","Soul",2022,30,43928],
["Kia","Soul",2023,30,45302],
["Kia","Soul",2024,30,46807],
["Mazda","CX-5",2016,26,35993],
["Mazda","CX-5",2017,26,38568],
["Mazda","CX-5",2018,26,39781],
["Mazda","CX-5",2019,26,41044],
["Mazda","CX-5",2020,26,42347],
["Mazda","CX-5",2021,26,43133],
["Mazda","CX-5",2022,26,45003],
["Mazda","CX-5",2023,26,45829],
["Mazda","CX-5",2024,25,47382],
["Mazda","Mazda3",2016,32,36524],
["Mazda","Mazda3",2017,31,38314],
["Mazda","Mazda3",2018,30,38868],
["Mazda","Mazda3",2019,30,41301],
["Mazda","Mazda3",2020,30,41886],
["Mazda","Mazda3",2021,30,43153],
["Mazda","Mazda3",2022,30,45029],
["Mazda","Mazda3",2023,31,46353],
["Mazda","Mazda3",2024,31,47330],
["Nissan","Altima",2016,31,37142],
["Nissan","Altima",2017,31,38150],
["Nissan","Altima",2018,31,39503],
["Nissan","Altima",2019,32,40884],
["Nissan","Altima",2020,32,41532],
["Nissan","Altima",2021,32,43390],
["Nissan","Altima",2022,32,44803],
["Nissan","Altima",2023,31,45944],
["Nissan","Altima",2024,31,47081],
["Nissan","Rogue",2016,28,36940],
["Nissan","Rogue",2017,29,38398],
["Nissan","Rogue",2018,29,39680],
["Nissan","Rogue",2019,29,40797],
["Nissan","Rogue",2020,29,41662],
["Nissan","Rogue",2021,33,43770],
["Nissan","Rogue",2022,33,44942],
["Nissan","Rogue",2023,33,46379],
["Nissan","Rogue",2024,33,47633],
["Nissan","Sentra",2016,32,37195],
["Nissan","Sentra",2017,32,38252],
["Nissan","Sentra",2018,32,39657],
["Nissan","Sentra",2019,32,40565],
["Nissan","Sentra",2020,33,42472,34704,9494,"S","nissan/sentra/2020"],
["Nissan","Sentra",2021,33,43539],
["Nissan","Sentra",2022,33,44890],
["Nissan","Sentra",2023,33,46433],
["Nissan","Sentra",2024,34,47241],
["Nissan","Versa",2016,34,36568],
["Nissan","Versa",2017,34,38055],
["Nissan","Versa",2018,34,39334],
["Nissan","Versa",2019,34,40634],
["Nissan","Versa",2020,35,41796],
["Nissan","Versa",2021,35,43432],
["Nissan","Versa",2022,35,44888],
["Nissan","Versa",2023,35,46356],
["Nissan","Versa",2024,35,47236],
["Subaru","Crosstrek",2016,29,36832],
["Subaru","Crosstrek",2017,29,38044],
["Subaru","Crosstrek",2018,29,38695],
["Subaru","Crosstrek",2019,29,40216],
["Subaru","Crosstrek",2020,30,42050],
["Subaru","Crosstrek",2021,30,42606],
["Subaru","Crosstrek",2022,30,44591],
["Subaru","Crosstrek",2023,30,45340],
["Subaru","Crosstrek",2024,29,46540],
["Subaru","Impreza",2016,31,36820],
["Subaru","Impreza",2017,31,38345],
["Subaru","Impreza",2018,31,38891],
["Subaru","Impreza",2019,31,40206],
["Subaru","Impreza",2020,31,42025],
["Subaru","Impreza",2021,31,42725],
["Subaru","Impreza",2022,31,44063],
["Subaru","Impreza",2023,31,45441],
["Subaru","Impreza",2024,30,46530],
["Toyota","Camry (gas)",2016,28,36795],
["Toyota","Camry (gas)",2017,27,37724],
["Toyota","Camry (gas)",2018,34,38880],
["Toyota","Camry (gas)",2019,34,40609],
["Toyota","Camry (gas)",2020,34,42015],
["Toyota","Camry (gas)",2021,32,43305],
["Toyota","Camry (gas)",2022,32,44348],
["Toyota","Camry (gas)",2023,32,47513],
["Toyota","Camry (hybrid)",2016,40,36796],
["Toyota","Camry (hybrid)",2017,40,37828],
["Toyota","Camry (hybrid)",2018,52,38936],
["Toyota","Camry (hybrid)",2019,52,40720],
["Toyota","Camry (hybrid)",2020,52,42016],
["Toyota","Camry (hybrid)",2021,52,43307],
["Toyota","Camry (hybrid)",2022,52,44350],
["Toyota","Camry (hybrid)",2023,52,45726],
["Toyota","Camry (hybrid)",2024,52,47092],
["Toyota","Corolla",2016,32,36801],
["Toyota","Corolla",2017,32,38153],
["Toyota","Corolla",2018,32,39341],
["Toyota","Corolla",2019,36,40334],
["Toyota","Corolla",2020,33,41217,34495,9494,"LE","toyota/corolla/2020"],
["Toyota","Corolla",2021,33,42582],
["Toyota","Corolla",2022,33,44070],
["Toyota","Corolla",2023,34,45932],
["Toyota","Corolla",2024,34,47344],
["Toyota","Corolla Cross",2022,32,44588],
["Toyota","Corolla Cross",2023,32,46293],
["Toyota","Corolla Cross",2024,32,47635],
["Toyota","Highlander",2016,22,37123],
["Toyota","Highlander",2017,22,38414],
["Toyota","Highlander",2018,22,39626],
["Toyota","Highlander",2019,22,40745],
["Toyota","Highlander",2020,24,42380],
["Toyota","Highlander",2021,24,43129],
["Toyota","Highlander",2022,24,44650],
["Toyota","Highlander",2023,25,46147],
["Toyota","Highlander",2024,24,47638],
["Toyota","Prius",2016,52,37163],
["Toyota","Prius",2017,52,38061],
["Toyota","Prius",2018,52,39752],
["Toyota","Prius",2019,52,41161],
["Toyota","Prius",2020,52,41915],
["Toyota","Prius",2021,52,42808],
["Toyota","Prius",2022,52,44079],
["Toyota","Prius",2023,57,46359],
["Toyota","Prius",2024,57,47243],
["Toyota","RAV4",2016,25,37086],
["Toyota","RAV4",2017,25,38070],
["Toyota","RAV4",2018,25,39365],
["Toyota","RAV4",2019,30,41122],
["Toyota","RAV4",2020,30,42182],
["Toyota","RAV4",2021,30,42960],
["Toyota","RAV4",2022,30,44992],
["Toyota","RAV4",2023,30,46068],
["Toyota","RAV4",2024,30,47374],
["Toyota","Sienna (hybrid)",2021,36,43470],
["Toyota","Sienna (hybrid)",2022,36,44551],
["Toyota","Sienna (hybrid)",2023,36,45948],
["Toyota","Sienna (hybrid)",2024,36,47252],
["Volkswagen","Jetta",2016,32,36822],
["Volkswagen","Jetta",2017,32,37917],
["Volkswagen","Jetta",2018,32,39038],
["Volkswagen","Jetta",2019,34,39875],
["Volkswagen","Jetta",2020,34,42431],
["Volkswagen","Jetta",2021,33,43248],
["Volkswagen","Jetta",2022,35,44757],
["Volkswagen","Jetta",2023,35,45512],
["Volkswagen","Jetta",2024,34,47055],
];
const CE: { [k: string]: number[] } = {"Chevrolet|Equinox":[369,428,543,694,840,1103,1222,1280,1333,1384],"Chevrolet|Trax":[349,409,523,675,821,1083,1203,1260,1313,1364],"Chrysler|Pacifica":[474,546,686,871,1048,1369,1514,1585,1650,1711],"Honda|Accord":[252,287,355,446,533,690,762,796,828,858],"Honda|CR-V":[319,366,459,582,699,912,1008,1055,1098,1138],"Honda|Civic":[234,270,338,429,516,673,744,779,810,841],"Honda|HR-V":[303,351,443,566,684,896,992,1039,1082,1123],"Honda|Odyssey":[346,395,490,615,736,954,1053,1101,1144,1186],"Hyundai|Elantra":[259,299,377,481,580,759,840,879,915,950],"Hyundai|Kona":[340,394,499,639,773,1015,1125,1178,1227,1273],"Hyundai|Sonata":[270,310,388,491,590,769,850,890,926,960],"Hyundai|Tucson":[349,404,509,649,783,1025,1134,1188,1236,1283],"Kia|Forte":[251,291,368,470,568,745,825,864,900,934],"Kia|K5":[268,307,384,487,585,761,842,881,916,950],"Kia|Soul":[293,341,434,557,675,888,985,1032,1075,1116],"Mazda|CX-5":[327,377,473,601,724,945,1045,1094,1139,1181],"Nissan|Altima":[254,291,364,459,551,717,792,829,862,894],"Nissan|Rogue":[329,380,477,607,731,955,1057,1106,1151,1194],"Nissan|Sentra":[238,275,347,443,535,701,776,813,846,878],"Nissan|Versa":[231,269,341,437,528,694,769,806,839,871],"Subaru|Crosstrek":[339,394,499,639,773,1015,1124,1178,1226,1273],"Subaru|Impreza":[260,300,378,481,580,759,840,880,916,950],"Toyota|Camry (gas)":[207,234,286,355,422,542,596,622,647,670],"Toyota|Camry (hybrid)":[207,234,286,355,422,542,596,622,647,670],"Toyota|Corolla":[192,219,271,341,407,527,582,608,632,655],"Toyota|Highlander":[283,319,390,483,573,736,809,845,878,909],"Toyota|Prius":[199,224,274,339,402,515,566,591,614,636],"Toyota|RAV4":[261,297,368,461,551,714,787,823,856,887],"Toyota|Sienna (hybrid)":[292,330,402,498,591,757,832,869,902,934],"Volkswagen|Jetta":[249,287,361,459,554,724,801,839,873,906]};

const EDM_MILES = 75000; // Edmunds True Cost to Own: 5 years at 15,000 miles a year
const MR_SHARE = 0.1013; // AAA Your Driving Costs 2024: maintenance, repair and tires, dollars per mile
const ANL_Y1 = 0.07; // Argonne 2021 section 3.5.2, year 1 (midpoint of $0.06 to 0.08 per mile)
const ANL_Y15 = 0.315; // Argonne 2021 section 3.5.2, year 15 (midpoint of $0.29 to 0.34 per mile)

type Car = { make: string; model: string; year: number; mpg: number; epaId: number; tco: number | null; fuel: number | null; trim: string; ed: string };
const CARS: Car[] = ROWS.map((r: (string | number)[]) => ({
  make: String(r[0]), model: String(r[1]), year: Number(r[2]), mpg: Number(r[3]), epaId: Number(r[4]),
  tco: r.length > 5 ? Number(r[5]) : null, fuel: r.length > 5 ? Number(r[6]) : null,
  trim: r.length > 5 ? String(r[7]) : "", ed: r.length > 5 ? String(r[8]) : "",
}));

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const anlCurve = (a: number) => { const q = Math.min(Math.max(a, 1), 15); return ANL_Y1 + ((ANL_Y15 - ANL_Y1) * (q - 1)) / 14; };
const lerpYear = (arr: number[], p: number) => {
  const q = Math.min(Math.max(p, 1), arr.length);
  const i = Math.floor(q);
  const j = Math.min(i + 1, arr.length);
  return arr[i - 1] * (1 - (q - i)) + arr[j - 1] * (q - i);
};
// Factor that scales AAA's maintenance share to the car's age. 1.00 = a typical year 1 to 5 car.
const wearFactor = (curve: number[] | undefined, age: number) => {
  if (curve) return lerpYear(curve, age) / (curve.slice(0, 5).reduce((t: number, v: number) => t + v, 0) / 5);
  return anlCurve(age) / anlCurve(3);
};

const money = (v: number) => "$" + v.toFixed(2);
const cents = (v: number) => (Math.round(v * 1000) / 10).toFixed(1) + "¢";
const num = (s: string) => { const n = parseFloat(s); return isFinite(n) && n > 0 ? n : 0; };
const NOT_LISTED = "__none__";
const YEARS = ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "2014", "2013", "2012", "2011", "2010"];

export default function App() {
  const theme = useGrokTheme();
  const [step, setStep] = useState<"how" | "hours" | "car" | "cost">("how");
  const [make, setMake] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [odo, setOdo] = useState<string>("");
  const [ownMpg, setOwnMpg] = useState<string>("");
  const [kind, setKind] = useState<"" | "own" | "financed" | "rent" | "lease">("");
  const [weekHours, setWeekHours] = useState<string>("");
  const [rentTotal, setRentTotal] = useState<string>("");
  const [rentDays, setRentDays] = useState<string>("");
  const [payment, setPayment] = useState<string>("");
  const [perMonth, setPerMonth] = useState<string>("");
  const [typedCpm, setTypedCpm] = useState<string>("");
  const [gas, setGas] = useState<string>("");

  const makes = Array.from(new Set(CARS.map((c: Car) => c.make))).sort();
  const models = make && make !== NOT_LISTED ? Array.from(new Set(CARS.filter((c: Car) => c.make === make).map((c: Car) => c.model))) : [];
  const years = make && model ? CARS.filter((c: Car) => c.make === make && c.model === model).map((c: Car) => String(c.year)).sort().reverse() : [];
  const listed = make === NOT_LISTED ? null : CARS.find((c: Car) => c.make === make && c.model === model && String(c.year) === year) ?? null;
  const notListed = make === NOT_LISTED;
  const mpg = listed ? listed.mpg : num(ownMpg);
  const carName = listed ? `${listed.year} ${listed.make} ${listed.model}${listed.trim ? " " + listed.trim : ""}` : notListed ? `${year} car (not listed)` : "";
  const nowYear = new Date().getFullYear();
  const age = year ? Math.max(nowYear - parseInt(year, 10), 1) : 1;
  const curve = listed ? CE[listed.make + "|" + listed.model] : undefined;
  const factor = wearFactor(curve, age);
  const curveCap = curve ? curve.length : 15;

  const carOk = notListed ? year !== "" && mpg > 0 : listed !== null;
  const loanPer = num(payment) && num(perMonth) ? num(payment) / num(perMonth) : 0;
  const howOk = kind === "own" || kind === "rent" || kind === "lease" || (kind === "financed" && loanPer > 0);
  const rentLease = kind === "rent" || kind === "lease";
  // Rent/Lease (from the earlier calculator): daily rental = rental total paid ÷ rental days.
  const dailyRent = num(rentTotal) && num(rentDays) ? num(rentTotal) / num(rentDays) : 0;
  // Rental cost per week = daily rental × 7 days; rental cost per hour worked = rental cost per week ÷ weekly hours.
  const weekRent = dailyRent * 7;
  const rentPerHour = weekRent && num(weekHours) ? weekRent / num(weekHours) : 0;
  const steps = rentLease ? 4 : 3;

  // Owned: Edmunds 5-year cost to own, minus fuel, over 75,000 miles, plus the age adjustment to the maintenance share.
  const edAvg = listed && listed.tco !== null && listed.fuel !== null ? (listed.tco - listed.fuel) / EDM_MILES : null;
  const ageAdj = MR_SHARE * (factor - 1);
  const ownCar = edAvg !== null ? edAvg + ageAdj : num(typedCpm) > 0 ? num(typedCpm) : null;
  // Financed: wear only (AAA share scaled by age) plus the loan per mile.
  const wear = MR_SHARE * factor;
  const carPart = kind === "financed" ? wear + loanPer : rentLease ? 0 : ownCar;
  const gasPer = num(gas) && mpg ? num(gas) / mpg : 0;
  const total = carPart !== null ? carPart + gasPer : null;

  const small = { fontSize: theme.font.label.fontSize, color: theme.text.secondary, margin: "6px 0 0" };
  const tile = (value: "own" | "financed" | "rent" | "lease", title: string, sub: string) => {
    const on = kind === value;
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => setKind(value)}
        onKeyDown={(e: { key: string }) => { if (e.key === "Enter" || e.key === " ") setKind(value); }}
        style={{ flex: "1 1 150px", minHeight: 96, padding: 20, boxSizing: "border-box", cursor: "pointer", borderRadius: 16, border: `2px solid ${on ? theme.border.focus : theme.border.default}`, background: on ? theme.fill.accentSubtle : "transparent", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4 }}
      >
        <div style={{ fontSize: theme.font.heading2.fontSize, fontWeight: 600, color: theme.text.primary }}>{title}</div>
        {sub && <div style={{ fontSize: theme.font.label.fontSize, color: theme.text.secondary }}>{sub}</div>}
      </div>
    );
  };
  const nav = (back: (() => void) | null, next: { label: string; ok: boolean; go: () => void } | null) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
      {back && <Button label="Back" onClick={back} />}
      {next && <Button label={next.label} variant="primary" disabled={!next.ok} onClick={next.go} />}
    </div>
  );

  const sources = [
    { title: "Fuel economy (EPA MPG)", site: "fueleconomy.gov", href: listed ? "https://www.fueleconomy.gov/feg/Find.do?action=sbs&id=" + listed.epaId : "https://www.fueleconomy.gov/feg/download.shtml" },
    ...(rentLease ? [] : [{ title: "Maintenance, repair and tires, 10.13¢ a mile", site: "AAA Your Driving Costs 2024", href: "https://newsroom.aaa.com/wp-content/uploads/2024/09/YDC_Fact-Sheet-FINAL-9.2024.pdf" }]),
    ...(rentLease ? [] : [curve && listed
      ? { title: `${listed.model} maintenance by age`, site: "CarEdge", href: "https://caredge.com/" + slug(listed.make) + "/" + slug(listed.model.replace(/ \(.*/, "")) + "/maintenance" }
      : { title: "Maintenance cost by age", site: "Argonne National Laboratory", href: "https://publications.anl.gov/anlpubs/2021/05/167399.pdf" }]),
    ...(kind === "own" && listed && listed.tco !== null ? [{ title: "True Cost to Own", site: "Edmunds", href: "https://www.edmunds.com/" + listed.ed + "/cost-to-own/" }] : []),
  ];

  const kindWord = kind === "own" ? "owned" : kind === "financed" ? "financed" : kind === "rent" ? "rented" : "leased";
  const carStepNo = rentLease ? 3 : 2;

  if (step === "how") {
    return (
      <Page title="Giggity" summary={kind === "" ? "Cost per mile for your car. Step 1." : `Cost per mile for your car. Step 1 of ${steps}.`} width="column">
        <Section id="step-how" heading="How do you have your car?">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {tile("own", "Own", "No loan payment")}
            {tile("financed", "Financed", "I make a monthly payment")}
            {tile("rent", "Rent", "")}
            {tile("lease", "Lease", "")}
          </div>
          {kind === "financed" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
              <Input label="Monthly payment ($)" type="number" placeholder="For example 400" value={payment} onChange={(v: string) => setPayment(v)} />
              <Input label="Miles per month" type="number" placeholder="For example 3000" value={perMonth} onChange={(v: string) => setPerMonth(v)} />
            </div>
          )}
          {nav(null, { label: "Continue", ok: howOk, go: () => setStep(rentLease ? "hours" : "car") })}
        </Section>
      </Page>
    );
  }

  if (step === "hours") {
    return (
      <Page title="Giggity" summary={`Step 2 of ${steps}.`} width="column">
        <Section id="step-hours" heading="About how many hours are you gonna work per week?">
          <Input label="Hours per week" type="number" placeholder="Hours" value={weekHours} onChange={(v: string) => setWeekHours(v)} />
          {nav(() => setStep("how"), { label: "Continue", ok: num(weekHours) > 0, go: () => setStep("car") })}
        </Section>
      </Page>
    );
  }

  if (step === "car") {
    return (
      <Page title="Giggity" summary={`Cost per mile for your car. Step ${carStepNo} of ${steps}.`} width="column">
        <Section id="step-car" heading="What car do you drive?">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Select label="Make" placeholder="Pick a make" options={[...makes, { value: NOT_LISTED, label: "My car isn't listed" }]} value={make} onChange={(v: string) => { setMake(v); setModel(""); setYear(""); }} />
            {make && !notListed && <Select label="Model" placeholder="Pick a model" options={models} value={model} onChange={(v: string) => { setModel(v); setYear(""); }} />}
            {model && <Select label="Year" placeholder="Pick a year" options={years} value={year} onChange={(v: string) => setYear(v)} />}
            {notListed && <Select label="Year" placeholder="Pick a year" options={YEARS} value={year} onChange={(v: string) => setYear(v)} />}
            {notListed && <Input label="Miles per gallon" type="number" placeholder="For example 30" value={ownMpg} onChange={(v: string) => setOwnMpg(v)} />}
            {(listed || notListed) && <Input label="Odometer (miles)" type="number" placeholder="Current miles on the car" value={odo} onChange={(v: string) => setOdo(v)} />}
          </div>
          {listed && <p style={small}>{`EPA combined: ${listed.mpg} MPG. The math uses the car's age, not the odometer.`}</p>}
          {nav(() => setStep(rentLease ? "hours" : "how"), { label: "Continue", ok: carOk, go: () => setStep("cost") })}
        </Section>
      </Page>
    );
  }

  const needTyped = kind === "own" && edAvg === null;
  return (
    <Page title="Giggity" summary={`${carName}, ${kindWord}. Step ${steps} of ${steps}.`} width="column">
      <Section id="step-cost" heading="Car costs per mile">
        {kind === "own" && edAvg !== null && listed && (
          <Properties
            items={[
              { label: "Edmunds cost to own, minus fuel", value: `${cents(edAvg)}/mi` },
              { label: `Maintenance adjusted for age ${age}`, value: `${ageAdj < 0 ? "-" : "+"}${cents(Math.abs(ageAdj))}/mi` },
              { label: "Car cost per mile, before gas", value: `${cents(edAvg + ageAdj)}/mi` },
            ]}
          />
        )}
        {needTyped && (
          <div>
            <Text>{listed ? `Edmunds has no cost-to-own number for the ${listed.year} ${listed.model}. Type your own car cost per mile, not counting gas.` : "Your car isn't listed. Type your own car cost per mile, not counting gas."}</Text>
            <div style={{ marginTop: 12 }}>
              <Input label="Car cost per mile, not gas ($)" type="number" placeholder="For example 0.30" value={typedCpm} onChange={(v: string) => setTypedCpm(v)} />
            </div>
          </div>
        )}
        {kind === "financed" && (
          <Properties
            items={[
              { label: `Maintenance, repair and tires, age ${age}`, value: `${cents(wear)}/mi` },
              { label: `Loan: ${money(num(payment))} ÷ ${num(perMonth).toLocaleString()} mi a month`, value: `${cents(loanPer)}/mi` },
              { label: "Car cost per mile, before gas", value: `${cents(wear + loanPer)}/mi` },
            ]}
          />
        )}
        {rentLease && (
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 14 }}>
              <Input label="Rental total paid ($)" type="number" placeholder="For example 239" value={rentTotal} onChange={(v: string) => setRentTotal(v)} />
              <Input label="Rental days" type="number" placeholder="For example 7" value={rentDays} onChange={(v: string) => setRentDays(v)} />
            </div>
            {dailyRent > 0 && (
              <Properties
                items={[
                  { label: `Daily rental: ${money(num(rentTotal))} ÷ ${num(rentDays)} days`, value: `${money(dailyRent)} a day` },
                  { label: `Rental cost per week: ${money(dailyRent)} a day × 7 days`, value: `${money(weekRent)} a week` },
                  { label: rentPerHour > 0 ? `Rental cost per hour worked: ${money(weekRent)} a week ÷ ${num(weekHours)} hrs` : "Rental cost per hour worked", value: rentPerHour > 0 ? `${money(rentPerHour)} an hour` : "add weekly hours" },
                ]}
              />
            )}
            <p style={small}>No depreciation is counted for a rental or lease. The rental or lease payment stands in for the car's cost.</p>
          </div>
        )}
        {kind === "own" && edAvg !== null && <p style={small}>Edmunds counts depreciation, insurance, taxes and fees, interest, maintenance and repairs over 5 years and 75,000 miles.</p>}
        {kind === "financed" && <p style={small}>Edmunds' numbers don't split out depreciation, so it isn't added. Your loan payment stands in for the car's cost. Insurance, taxes and fees aren't counted.</p>}
        {!rentLease && curve && curveCap < age && <p style={small}>This car is older than CarEdge's published curve, so its last year is used.</p>}
        {!rentLease && !curve && <p style={small}>No model curve found, so Argonne's fleet curve sets the age adjustment.</p>}
        {!rentLease && listed && listed.tco !== null && listed.year < 2025 && <p style={small}>{`Edmunds prices the ${listed.year} ${listed.model} as a used car.`}</p>}
      </Section>

      <Section id="gas" heading="Gas">
        <Input label="Gas price per gallon ($)" type="number" placeholder="For example 3.00" value={gas} onChange={(v: string) => setGas(v)} />
        <p style={small}>{`EPA combined ${mpg} MPG${gasPer > 0 ? `, so gas is ${cents(gasPer)} a mile.` : "."}`}</p>
      </Section>

      <Section id="result" heading={gasPer > 0 ? "Total" : "Total before gas"}>
        {total !== null ? (
          <div>
            <div style={{ fontSize: theme.font.heading1.fontSize, fontWeight: 600, color: theme.text.primary, marginBottom: 12 }}>{`Your cost per mile${gasPer > 0 ? "" : " (before gas)"}: ${money(total)}`}</div>
            <Properties
              items={[
                ...(kind === "financed"
                  ? [{ label: "Maintenance, repair and tires", value: cents(wear) }, { label: "Loan", value: cents(loanPer) }]
                  : rentLease
                  ? []
                  : [{ label: "Car (depreciation and wear)", value: cents(ownCar ?? 0) }]),
                { label: "Gas", value: gasPer > 0 ? cents(gasPer) : "add gas price" },
              ]}
            />
            {rentLease && (
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: theme.font.heading2.fontSize, fontWeight: 600, color: theme.text.primary, marginBottom: 8 }}>{rentPerHour > 0 ? `Rental cost per hour worked: ${money(rentPerHour)}` : "Rental cost per hour worked: add the rental total paid and rental days"}</div>
                {rentPerHour > 0 && <p style={small}>{`${money(weekRent)} a week ÷ ${num(weekHours)} hrs a week.`}</p>}
              </div>
            )}
          </div>
        ) : (
          <Text>Type your car cost per mile above to see the total.</Text>
        )}
        {nav(() => setStep("car"), null)}
      </Section>

      <Section heading="Sources">
        <LinkCards links={sources} />
      </Section>
    </Page>
  );
}
