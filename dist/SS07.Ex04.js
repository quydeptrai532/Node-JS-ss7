class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        return `Id: ${this.id} Ten:${this.name}`;
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        return `Ten:${this.name} MonHoc:${this.subject}`;
    }
}
const newStudent = new Student("QUydz", "123");
console.log(newStudent.displayInfo());
const newTeacher = new Teacher("Hai", "NodeJS");
console.log(newTeacher.displayInfo());
