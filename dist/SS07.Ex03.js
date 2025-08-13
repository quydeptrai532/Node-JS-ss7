class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        return this.name;
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        return `Gau Gau`;
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        return `Meo Meo`;
    }
}
const newDog = new Dog("Corgi");
console.log(newDog.printName());
console.log(newDog.makeNoise());
const newCat = new Cat("England");
console.log(newCat.printName());
console.log(newCat.makeNoise());
