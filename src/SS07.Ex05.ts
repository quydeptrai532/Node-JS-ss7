abstract class Account {
    id:string
    userName:string
    private passWord:string
    isLogin:boolean
    role:string
    constructor(id:string,userName:string,passWord:string,isLogin:boolean,role:string){
        this.id=id
        this.userName=userName
        this.passWord=passWord
        this.isLogin=false
        this.role=role
    }
    abstract login()
    logOut(){
        if(this.isLogin=true){
            this.isLogin=false
            return `Dang xuat thanh cong`
        }
    }
}

class UserAcc extends Account{
    status:boolean
    constructor(id:string,userName:string,passWord:string,isLogin:boolean,role:string,status:boolean){
        super(id,userName,passWord,isLogin,role)
        this.status=true
    }
    login() {
        if(this.status){
            this.isLogin=true
            return `Dang nhap thanh cong`
        }
        else{
            return `Tai khoan da bi khoa`
        }
    }

}

let userAccBox:UserAcc[]=[]
const newAccount= new UserAcc("1","Quydz","123456789",false,"user",true)
userAccBox.push(newAccount)
newAccount.isLogin=true
console.log(`Dang nhap`+newAccount.login())
console.log(`isLogin:${newAccount.isLogin}`)
console.log(`Dang xuat`+newAccount.logOut())
console.log(`isLogin:${newAccount.isLogin}`)

class AdminAcc extends Account {
    constructor(id: string, userName: string, passWord: string, isLogin: boolean, role: string) {
        super(id, userName, passWord, isLogin, role)
    }
    login() {
        if(this.isLogin){
            return `Dang nhap thanh cong`
        }
    }
    banUser(id:string){
        let a=userAccBox.find(u=>u.id===id)
        a.status=false
    }
}

const newAdiminAcc=new AdminAcc("2","admin","123",false,"ADMIN")
newAdiminAcc.banUser("1")
console.log(newAccount.login())