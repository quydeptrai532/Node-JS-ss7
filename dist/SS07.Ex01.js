class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        return `Ten:${this.name} Cong Ty:${this.company} SDT: ${this.phone}`;
    }
    getPhone() {
        return this.phone;
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        return `Ten:${this.name} Cong Ty:${this.company} SDT: ${this.getPhone()} ThanhVien:${this.teamSize}`;
    }
}
const team1 = new Manager("quy", "quydz", "1234567789", 123);
console.log(team1.printInfo());
