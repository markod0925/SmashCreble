# Kirbi CPU attack selection pilot

On 27 November 2026, both learned attack selectors improved Kirbi's results in the browser simulator. The linear model won 262/400 matches against eight held-out opponents, up from 66/400 for the current CPU. A replay of Kirbi's 400 fixtures from the previous round robin moved Kirbi from rank 41 to rank 4.

## Pilot results

Each controller played 50 mirror matches against the current Kirbi CPU and 400 matches against eight opponents held out of training and validation. Each opponent played on all five standard arenas, with five seeds per arena and both starting sides for every seed.

| Kirbi controller | Parameters | Mirror wins / 50 | Held-out wins / 400 | Stock differential |
| --- | ---: | ---: | ---: | ---: |
| Current CPU | — | 25 | 66 | -539 |
| Linear model | 150 | 47 | 262 | 287 |
| Neural network | 425 | 46 | 251 | 215 |

| Opponent | Current CPU wins / 50 | Linear wins / 50 | Neural wins / 50 |
| --- | ---: | ---: | ---: |
| Zunchy | 22 | 50 | 48 |
| Draga Mamma | 15 | 46 | 38 |
| Pinco Palino | 1 | 47 | 48 |
| Bramble | 5 | 26 | 26 |
| Kiln | 9 | 17 | 16 |
| ii! | 4 | 24 | 22 |
| Olivar | 1 | 14 | 20 |
| SuperLibroGirl | 9 | 38 | 33 |

### Charges and transformations

Counts cover the 400 held-out matches per controller. A charge is counted as exposed once if Kirbi takes damage or loses a stock during it. This counts charges in both forms. Transformations count successful activations of Mirror Form.

| Kirbi controller | Charges | Exposed charges | Transformations |
| --- | ---: | ---: | ---: |
| Current CPU | 5,158 | 2,010 (39.0%) | 863 |
| Linear model | 970 | 187 (19.3%) | 884 |
| Neural network | 925 | 128 (13.8%) | 906 |

## Replayed roster fixtures

The linear model was selected for this replay based on its held-out win count. The control run reproduced all 400 original Kirbi match outcomes, stocks, damage, and durations using their recorded seeds, arenas, and starting sides. Zunchy used its neural selector in both versions of the direct series. The recalculated standings combine Kirbi's 400 replays with the 7,800 prior fixtures between other fighters.

| Kirbi measure | Original CPU | Linear model |
| --- | ---: | ---: |
| Wins | 34/400 (8.5%) | 288/400 (72.0%) |
| Roster rank | 41/41 | 4/41 |
| Stock differential | −644 | +319 |
| Wins against 17 opponents outside all pilot groups | 13/170 | 132/170 |

Kirbi converted 262 former losses to wins and lost 8 former wins. Against neural Zunchy, Kirbi went from 0–10 to 4–6. During the replay, the linear model chose 6,163 of its 14,177 actions while transformed.

| Arena | Original wins / 80 | Linear wins / 80 |
| --- | ---: | ---: |
| Cloudbreak Foundry | 10 | 59 |
| Stormcoil Array | 4 | 71 |
| GDMR | 9 | 55 |
| IUI! | 5 | 51 |
| Spiaccica Frittata | 6 | 52 |

## Training and reproduction

The model observes combat state, the properties of the current move set, and time remaining in Mirror Form. It reuses the simulator's normal command handling. Training used 2,765 decisions from 120 matches, including 1,389 decisions while transformed. Validation used 643 decisions from 30 separate matches.

Each legal option was replayed from the same state. The objective was the change in stock differential plus net damage divided by 100. The usual horizon was 2.5 simulated seconds. At the 15 training decisions where Mirror Form was available, the horizon covered its startup and full 10-second duration. That smaller sample limits conclusions about when to activate Mirror Form.

Run `node scripts/cpu-pilot.mjs --kirbi` from the project directory to train both models and repeat the 1,350 benchmark matches. The roster comparison used the recorded fixtures from the Zunchy neural round robin, with the linear selector fitted here for Kirbi. [Pilot match data and model weights](kirbi-cpu-pilot.json) · [Roster replays and recalculated standings](kirbi-roster-replay.json)
