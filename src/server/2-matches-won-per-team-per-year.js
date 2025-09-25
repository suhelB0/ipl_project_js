const csv = require('csvtojson');
const path = require('path');
const fs = require('fs');

const dataPath = path.join(__dirname,"../data/matches.csv");
const outputPath = path.join(__dirname,"../public/output/2-matches-won-per-team-per-year.json");

async function matchesWonPerTeamPerYear() {
    const matches = await csv().fromFile(dataPath);

    const matchesData = matches.reduce((obj, curr) =>{
        const year = curr.season;
        const winner = curr.winner;

        if(!winner){
            return obj;
        }

        if(!obj[year]){
            obj[year] = {};
        }

        if(!obj[year][winner]){
            obj[year][winner] = 0;
        }

        obj[year][winner] += 1;
        return obj;
    },{});

    fs.writeFileSync(outputPath, JSON.stringify(matchesData, null, 2));
    console.log(matchesData);
}

matchesWonPerTeamPerYear();