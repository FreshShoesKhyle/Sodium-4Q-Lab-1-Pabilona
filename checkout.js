const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let clientName = PARAMS.get("clientname");
    document.getElementById("greetings").innerText = `Hello Alpha ${clientName}`;

    let payment = Number(PARAMS.get("payment"));

    let tungSahurAmount = PARAMS.get("tungtungsahur");
    document.getElementById("item1").innerText = `You bought ${tungSahurAmount} tung tung tung sahur`;

    let alphaWerewolfTshirtAmount = PARAMS.get("alphawerewolftshirt");
    document.getElementById("item2").innerText = `You bought ${alphaWerewolfTshirtAmount} alpha werewolf t-shirt`;

    let bayad = ((tungSahurAmount * (50)) + (alphaWerewolfTshirtAmount * (100)));
    document.getElementById("bayad").innerText = `Kindly pay ${bayad}`;

    let change = payment - Number(bayad);

    if (change < 0) {
        document.getElementById("change").innerText = `Alpha you don't have enough money to purchase kindly leave my store`;
    } else {
        document.getElementById("change").innerText = `Thank you for buying from us your change is ${change}`;
    }

}