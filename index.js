import {Titanic} from "./model/Titanic.js";

const stats = new Titanic('./train.csv', /,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
const getStat =  await stats.getStatsByObject();
console.log(getStat);