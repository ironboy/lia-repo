import { listLiaPlaces } from "./listLiaPlaces.js";

// Loading internships data
const liaList = await (await fetch('internships.json')).json();
console.log(liaList);

document.querySelector('main').innerHTML = listLiaPlaces(liaList);