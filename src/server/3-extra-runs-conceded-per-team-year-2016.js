const csv = require('csvtojson');
const path = require('path');
const fs = require('fs');

const matchesPath = path.join(__dirname,'../data/matches.csv');
const deliveriesPath = path.join(__dirname,'../data/deliveries.csv');

const outputPath = path.join(__dirname,'../public/output/3-extra-runs-conceded-per-team-year-2016.json');

async function extraRunsConcededPerTeamYear2016() {
    const matches = await csv().fromFile(matchesPath);
    const deliveries = await csv().fromFile(deliveriesPath);

    let matchIds = matches.filter((match) => match.season === '2016').map((match) => match.id);
    
    let extraRunsPerTeam = {};
    for(var delivery of deliveries){
        if(matchIds.includes(delivery.match_id)){
            let bowling_team = delivery.bowling_team;
            let extra_runs = Number(delivery.extra_runs);

            if(extraRunsPerTeam[bowling_team] === undefined){
                extraRunsPerTeam[bowling_team] = extra_runs;
            }else{
                extraRunsPerTeam[bowling_team] += extra_runs;
            }

        }
    }
    
    fs.writeFileSync(outputPath, JSON.stringify(extraRunsPerTeam, null, 2));
    console.log(extraRunsPerTeam);
}

extraRunsConcededPerTeamYear2016();