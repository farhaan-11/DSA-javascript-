/**
 * @param {number[]} people
 * @param {number} limit
 * @return {number}
 */
var numRescueBoats = function(people, limit) {
    // people.sort((a,b)=>a-b)

    // let i=0; let j=people.length -1 
    // let boats=0

    // while(i<j){

    //     if(people[i]+people[j]>limit){
    //         boats++
    //         j--
    //     }else{
    //         boats++
    //         i++
    //         j--
    //     }
    // }
    // if(i==j){
    //     boats++
    // }
    // return boats

     const count = new Array(limit + 1).fill(0);
    for (const w of people) count[w]++;

    let light = 1, heavy = limit, boats = 0;

    while (light <= heavy) {
        // khaali kursi skip — aur round dobara shuru
        if (count[light] === 0) { light++; continue; }
        if (count[heavy] === 0) { heavy--; continue; }

        // same kursi: sabka weight same hai
        if (light === heavy) {
            if (count[light] >= 2 && light + light <= limit) {
                count[light] -= 2;   // do log saath
            } else {
                count[light] -= 1;   // ek akela
            }
            boats++;
            continue;
        }

        // alag kursi: bhaari hamesha jaata hai, halka saath jaa sake to wo bhi
        if (light + heavy <= limit) {
            count[light]--;
        }
        count[heavy]--;
        boats++;
    }

    return boats;
};