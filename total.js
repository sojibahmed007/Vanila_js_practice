function total(shirt, pant, shoes) {
    let shirt_price=300;
    let pant_price=700;
    let shoes_price=1200;
    let totalcost= (shirt*shirt_price)+(pant*pant_price)+(shoes*shoes_price);
    return totalcost;
}
let finalcost= total(2,3,1);
console.log("Total cost of items is:", finalcost);