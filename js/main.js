// Loading internships data
const liaList = await(await fetch('internships.json')).json();
console.log(liaList);
