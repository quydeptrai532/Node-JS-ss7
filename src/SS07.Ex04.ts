abstract class Person{
    name:string
    constructor(name:string){
        this.name=name
    }
    abstract displayInfo()
}

class Student extends Person{
    id:string
    constructor(name:string,id:string){
        super(name)
        this.id=id
    }
    displayInfo() {
        return `Id: ${this.id} Ten:${this.name}`
    }
}

class Teacher extends Person{
    subject:string
    constructor(name:string,subject:string){
        super(name)
        this.subject=subject
    }
    displayInfo() {
        return `Ten:${this.name} MonHoc:${this.subject}`
    }
} 

const newStudent=new Student("QUydz","123")
console.log(newStudent.displayInfo())
const newTeacher=new Teacher("Hai","NodeJS")
console.log(newTeacher.displayInfo())