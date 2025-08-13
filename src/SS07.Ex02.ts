class Vehicle{
    protected name:string
    protected speed:number
    protected id:string
    constructor(name:string,speed:number,id:string){
        this.name=name
        this.speed=speed
        this.id=id
    }
    slowDown(){
      if(this.speed>0)
      this.speed-=10;
      else this.speed=0
      return this.speed
    }
    speedUp(){
      this.speed+=10
      return this.speed
    }
    showSpeed(){
       return this.speed
    }
}

class Bicycle extends Vehicle{
    private gear:string
    constructor(name:string,speed:number,id:string,gear:string){
         super(name,speed,id)
         this.gear=gear
    }
    showInfo(){
        return `Ten:${this.name} Toc do:${this.speed} Id: ${this.id} So banh:${this.gear}`
    }
}

const newBicyle=new Bicycle("A-H123",20,"A123","MotTram")
console.log(`Toc do hien tai: ${newBicyle.showSpeed()}` )
console.log(`Tang toc do: ${newBicyle.speedUp()}` )
console.log(`Giam toc do:${newBicyle.slowDown()} `)
console.log(`Giam toc do:${newBicyle.slowDown()} `)
console.log(newBicyle.showInfo())
