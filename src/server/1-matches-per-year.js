// 1-matches-per-year.js
const csv = require('csvtojson');
const path = require('path');
const fs = require('fs');
const dataPath = path.join(__dirname,'../data/matches.csv');
const outputPath = path.join(__dirname,'../public/output/1-matches-per-year.json');

async function matchesPlayedPerYear(){

    let data=await csv().fromFile(dataPath);
    
    let matchesData = data.reduce((obj,curr)=>{
        let year = curr.season;
        if(obj[year]){
            obj[year] += 1;
        }else{
            obj[year] = 1;
        }
        
        return obj;
    },{});

    fs.writeFileSync(outputPath, JSON.stringify(matchesData, null, 2));
    console.log(matchesData);
}

matchesPlayedPerYear();
