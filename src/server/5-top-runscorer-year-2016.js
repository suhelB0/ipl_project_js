const csv = require('csvtojson');
const path = require('path');
const fs = require('fs');

const matchesPath = path.join(__dirname,'../data/matches.csv');
const deliveriesPath = path.join(__dirname,'../data/deliveries.csv');

const outputPath = path.join(__dirname,'../public/output/5-top-run-scorer.json');

async function topRunScorerInYear2016() {
    const matches = await csv().fromFile(matchesPath);
    const deliveries = await csv().fromFile(deliveriesPath);

    let matchIds = [];
    for(var match of matches){
        if(match.season === '2016'){
            matchIds.push(match.id);
        }
    }

    let runsScores ={};

    for(var delivery of deliveries){
        if(matchIds.includes(delivery.match_id)){
            let batsman = delivery.batsman;
            let batsman_runs = delivery.batsman_runs;
            if(runsScores[batsman] === undefined){
                runsScores[batsman] = Number(batsman_runs);
            }else{
                runsScores[batsman] += Number(batsman_runs);
            }
        }
    }

    let maxScore = 0;
    let playerName = '';

    for(var player in runsScores){
        if(runsScores[player] > maxScore){
            maxScore = runsScores[player];
            playerName = player;
        }
    }
    
    topRunScorer = {};
    topRunScorer[playerName] = maxScore;
    
    fs.writeFileSync(outputPath, JSON.stringify(topRunScorer, null, 2));
    console.log(topRunScorer);
}

topRunScorerInYear2016();