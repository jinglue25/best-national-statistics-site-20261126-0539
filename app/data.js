window.ChinaData = {
  source: 'NBS, 2024',
  growth: [ [2015,7.0],[2016,6.8],[2017,6.9],[2018,6.7],[2019,6.0],[2020,2.2],[2021,8.4],[2022,3.0],[2023,5.2],[2024,5.0] ],
  population: { value: 1408.28, change: -1.39, births: 9.54, deaths: 10.93, urbanisation: 67.0, ages: [15.7,60.9,23.4], over65:15.6, lifeExpectancy:78.6, lifeYear:2023 },
  economy: { gdp:134.91, previousGdp:129.43, growth:5.0, perCapita:95749, sectors:[6.8,36.5,56.7], unemployment:5.1, cpi:0.2, retail:48.79, retailGrowth:3.5, trade:43.85, tradeGrowth:5.0, exports:25.45, imports:18.39, grain:706.5 },
  provinces: [
    {name:'Guangdong',gdp:14.16,growth:3.5},{name:'Jiangsu',gdp:13.70,growth:5.8},
    {name:'Shandong',gdp:9.86,growth:5.7},{name:'Zhejiang',gdp:9.01,growth:5.5},
    {name:'Sichuan',gdp:6.47,growth:5.7},{name:'Henan',gdp:6.36,growth:5.1},
    {name:'Hubei',gdp:6.01,growth:5.8},{name:'Fujian',gdp:5.78,growth:5.5},
    {name:'Shanghai',gdp:5.39,growth:5.0},{name:'Hunan',gdp:5.32,growth:4.8}
  ],
  indicators: [
    {id:'gdp',name:'Gross domestic product',category:'Economy',unit:'trillion yuan',values:[[2023,129.43],[2024,134.91]],note:'GDP at current prices. Changes in nominal levels differ from real GDP growth.'},
    {id:'growth',name:'Real GDP growth',category:'Economy',unit:'%',values:[[2015,7.0],[2016,6.8],[2017,6.9],[2018,6.7],[2019,6.0],[2020,2.2],[2021,8.4],[2022,3.0],[2023,5.2],[2024,5.0]],note:'Annual change at constant prices.'},
    {id:'population',name:'Total population',category:'Population',unit:'million people',values:[[2023,1409.67],[2024,1408.28]],note:'Year-end population. The 2023 value is derived from the supplied 2024 level and annual decrease of 1.39 million.'},
    {id:'births',name:'Births',category:'Population',unit:'million people',values:[[2024,9.54]]},
    {id:'deaths',name:'Deaths',category:'Population',unit:'million people',values:[[2024,10.93]]},
    {id:'per-capita',name:'GDP per capita',category:'Economy',unit:'yuan',values:[[2024,95749]]},
    {id:'urbanisation',name:'Urbanisation rate',category:'Population',unit:'%',values:[[2024,67.0]]},
    {id:'life',name:'Life expectancy',category:'Population',unit:'years',values:[[2023,78.6]],source:'NBS, 2023'},
    {id:'trade',name:'Total goods trade',category:'Economy',unit:'trillion yuan',values:[[2024,43.85]],note:'Exports: 25.45 trillion yuan; imports: 18.39 trillion yuan. Components may not sum to the total due to rounding.'},
    {id:'exports',name:'Goods exports',category:'Economy',unit:'trillion yuan',values:[[2024,25.45]]},
    {id:'imports',name:'Goods imports',category:'Economy',unit:'trillion yuan',values:[[2024,18.39]]},
    {id:'retail',name:'Retail sales of consumer goods',category:'Economy',unit:'trillion yuan',values:[[2024,48.79]],note:'Annual growth: 3.5%.'},
    {id:'cpi',name:'Consumer price inflation',category:'Economy',unit:'% year on year',values:[[2024,0.2]]},
    {id:'unemployment',name:'Surveyed urban unemployment',category:'Economy',unit:'%',values:[[2024,5.1]],note:'Annual average surveyed urban unemployment rate.'},
    {id:'grain',name:'Grain output',category:'Production',unit:'million tonnes',values:[[2024,706.5]]}
  ]
};
