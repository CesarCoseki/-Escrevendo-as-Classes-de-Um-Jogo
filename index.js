class buildHero {
    constructor(name, age, origin = "mundano"){
        this.name = name;
        this.age = age;
        this.origin = origin;
    }
atacar(powerSource){
    console.log(`${this.name} o(a) ${this.origin} atacou usando sua ${powerSource}`)
    }
}

let Hero = new buildHero ("Lyra", 30)

switch(true){

    case Hero.origin === "mago" :
        powerSource = "magia";
        Hero.atacar(powerSource)
        break

    case Hero.origin === "guerreiro" :
        powerSource = "espada";
        Hero.atacar(powerSource)
        break
    case Hero.origin === "monge" :
        powerSource = "artes marciais";
        Hero.atacar(powerSource)
        break

    case Hero.origin === "ninja" :
        powerSource = "shuriken";
        Hero.atacar(powerSource)
    default :
        powerSource = "coragem"
        Hero.atacar(powerSource)

}

