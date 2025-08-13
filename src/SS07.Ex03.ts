abstract class  Animal {
    name:string
    constructor(name:string){
        this.name=name
    }
    abstract makeNoise():string
    printName():string{
        return this.name
    }
}

class Dog extends Animal{
    constructor(name:string){
        super(name)
    }
    makeNoise():string{
        return `Gau Gau`
    }
}

class Cat extends Animal{
    constructor(name:string){
        super(name)
    }
    makeNoise():string{
        return `Meo Meo`
    }
}

const newDog=new Dog("Corgi")
console.log(newDog.printName())
console.log(newDog.makeNoise())
const newCat=new Cat("England")
console.log(newCat.printName())
console.log(newCat.makeNoise())

