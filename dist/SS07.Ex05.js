class Account {
    constructor(id, userName, passWord, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.passWord = passWord;
        this.isLogin = false;
        this.role = role;
    }
    logOut() {
        if (this.isLogin = true) {
            this.isLogin = false;
            return `Dang xuat thanh cong`;
        }
    }
}
class UserAcc extends Account {
    constructor(id, userName, passWord, isLogin, role, status) {
        super(id, userName, passWord, isLogin, role);
        this.status = true;
    }
    login() {
        if (this.status) {
            this.isLogin = true;
            return `Dang nhap thanh cong`;
        }
        else {
            return `Tai khoan da bi khoa`;
        }
    }
}
let userAccBox = [];
const newAccount = new UserAcc("1", "Quydz", "123456789", false, "user", true);
userAccBox.push(newAccount);
newAccount.isLogin = true;
console.log(`Dang nhap` + newAccount.login());
console.log(`isLogin:${newAccount.isLogin}`);
console.log(`Dang xuat` + newAccount.logOut());
console.log(`isLogin:${newAccount.isLogin}`);
class AdminAcc extends Account {
    constructor(id, userName, passWord, isLogin, role) {
        super(id, userName, passWord, isLogin, role);
    }
    login() {
        if (this.isLogin) {
            return `Dang nhap thanh cong`;
        }
    }
    banUser(id) {
        let a = userAccBox.find(u => u.id === id);
        a.status = false;
    }
}
const newAdiminAcc = new AdminAcc("2", "admin", "123", false, "ADMIN");
newAdiminAcc.banUser("1");
console.log(newAccount.login());
