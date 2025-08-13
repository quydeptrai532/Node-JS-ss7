class Employee{
    name:string
    protected company:string
    private phone:string
    constructor(name:string,company:string,phone:string){
        this.name=name;
        this.company=company
        this.phone=phone
    }
    printInfo():string{
       return `Ten:${this.name} Cong Ty:${this.company} SDT: ${this.phone}`
    }
    getPhone(){
        return this.phone
    }
}

class Manager extends Employee{
    teamSize:number
    constructor(name:string,company:string,phone:string,teamSize:number){
        super(name,company,phone)
        this.teamSize=teamSize
    }
    printInfo(): string {
        return `Ten:${this.name} Cong Ty:${this.company} SDT: ${this.getPhone()} ThanhVien:${this.teamSize}`
    }
}

const team1=new Manager("quy","quydz","1234567789",123)
console.log(team1.printInfo())