// Käytettyjen autojen laskentaesimerkit 12/2026, eivät myynti-ilmoituksia.
// Malli, tunnus, vuosi, käyttövoima, hinta, litrat, kWh, vakuutus, kasko, perusvero ja käyttövoimavero.
const vehicles:[string,string,number,number,number,number,number,number,number,number,number][]=[
 ['Toyota Corolla Hybrid','toyota-corolla',2020,2,18900,4.9,18,310,395,110,0],
 ['Škoda Octavia Combi','skoda-octavia',2019,0,16400,6.2,18,320,380,145,0],
 ['Volkswagen ID.4 Pro','volkswagen-id4',2022,4,26500,6,20,350,520,170,165],
 ['Tesla Model 3 Standard Range','tesla-model-3',2021,4,23100,6,17,390,630,170,145],
 ['Volvo XC60 T6 Recharge','volvo-xc60',2021,3,34500,8,24,390,680,135,90],
 ['BMW 320d Touring','bmw-320d',2018,1,17800,5.6,18,370,505,155,425],
 ['Oma auto','oma-auto',2016,0,9500,7,18,320,325,180,0]]
export const cars=vehicles.map(([name,slug,year,type,price,litres,kwh,insurance,cover,baseTax,driveTax])=>({name,slug,year,type,price,litres,kwh,insurance,cover,baseTax,driveTax}))
export const auto={year:2026,decline:[14,14,13,16,17],decay:.7,min:4,service:[330,370,310,410,210],wear:47,
 tyres:190,test:55,wash:18,park:35,km:15000,fuel:1.85,diesel:1.78,home:15,public:35,share:85,ev:55,
 cashRate:3,interest:5.9,months:60,admin:12,part:.48}
