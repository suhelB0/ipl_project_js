const csv = require('csvtojson');
const path = require('path');
const fs = require('fs');

const matchesPath = path.join(__dirname,'../data/matches.csv');
const deliveriesPath = path.join(__dirname,'../data/deliveries.csv');

const outputPath = path.join(__dirname,'../public/output/4-top-10-economical-bolwer-year-2015.json');

async function topEconomicalBowlerInYear2015() {
    const matches = await csv().fromFile(matchesPath);
    const deliveries = await csv().fromFile(deliveriesPath);

    let matchIds = matches.filter((match) => match.season === '2015').map((match) => match.id);

    let runConcedeByBowler = {};
    let validDeliveriesByBowler = {};

    for(var delivery of deliveries){
        if(matchIds.includes(delivery.match_id)){
            let bowler = delivery.bowler;
            let runsConded = Number(delivery.wide_runs) + Number(delivery.batsman_runs) + Number(delivery.noball_runs);

            if(runConcedeByBowler[bowler] === undefined){
                runConcedeByBowler[bowler] = runsConded;
            }else{
                runConcedeByBowler[bowler] += runsConded;
            }

            if(delivery.wide_runs == 0 && delivery.noball_runs == 0){
                if(validDeliveriesByBowler[bowler] === undefined){
                    validDeliveriesByBowler[bowler] = 1;
                }else{
                    validDeliveriesByBowler[bowler] += 1;
                }
            }
        }
    }

    let economyOfBowlers = {}

    for(var bowler in runConcedeByBowler){
        let runs = Number(runConcedeByBowler[bowler]);
        let balls = Number(validDeliveriesByBowler[bowler]);

        let economy = (runs * 6.0) / balls;

        economyOfBowlers[bowler] = economy;
    }
    
    let bowlersArray = [];

    for (let bowler in economyOfBowlers) {
        bowlersArray.push([bowler, economyOfBowlers[bowler]]);
    }

    bowlersArray.sort((a, b) => a[1] - b[1]);
    const top10 = bowlersArray.slice(0, 10);
    const topEconomicalBowlerInYear2015 = Object.fromEntries(top10);

    fs.writeFileSync(outputPath,JSON.stringify(topEconomicalBowlerInYear2015, null, 2));
    console.log(top10);
}

topEconomicalBowlerInYear2015();