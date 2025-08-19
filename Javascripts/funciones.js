var i = 4;
function correr () {
    for (var i = 0; i < 5; i++) {
        switch(i) {
            case 0:
                console.log("Estoy empezando a correr");
                break;
            case 3:
                console.log("Estoy terminando de correr");
                break;
        }
    }
    console.log("Empezamos corriendo");
}
correr();
console.log(correr());



