function hornDrill (theirHp) {
    if(Math.random () <= 0.3){
        return theirHp
    } else {
        return 0;
    }
}

console.log(hornDrill(100));