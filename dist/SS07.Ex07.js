class Account1 {
    constructor(accountNumber, balance, history, status) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }
    deposit(money) {
        this.balance += money;
        let a = `Da Gui Thanh Cong ${money} Vao Tai Khoan So Du Hien Tai ${this.balance}`;
        this.history.push(a);
        return a;
    }
    withDraw(money) {
        if (money > this.balance) {
            let a = `So Du Trong Tai Khoan Con Lai${this.balance} Khong Du De Thuc Hien Rut${money}`;
            this.history.push(a);
            return a;
        }
        else {
            this.balance -= money;
            let a = `Da Rut Thanh Cong So Tien${money} So Du Hien Tai ${this.balance}`;
            this.history.push(a);
            return a;
        }
    }
    showHistory() {
        this.history.forEach(history => {
            console.log(history);
        });
    }
}
class SavingAccount extends Account1 {
    constructor(accountNumber, balance, history, status, interestRate) {
        super(accountNumber, balance, history, status);
        this.interestRate = interestRate;
    }
    withDraw() {
        let money = (this.balance * this.interestRate);
        let temp = this.balance;
        this.balance = 0;
        let a = `Da rut het tien trong tai khoan tiet kiem so tien lai nhan duoc la ${money}+So tien Goc:${temp}`;
        this.history.push(a);
        return a;
    }
}
let historyBank = [];
const newBankAcc = new Account1("012395", 100000000, historyBank, true);
console.log(newBankAcc.deposit(100000000));
console.log(newBankAcc.withDraw(50000000));
console.log(`\nLich su bien dong so du:`);
newBankAcc.showHistory();
console.log(`\nTai khoan tiet kiem`);
let historySavingBank = [];
const newSavingBankAcc = new SavingAccount("012395", 100000000, historySavingBank, true, 0.6);
console.log(newSavingBankAcc.withDraw());
console.log(`\nLich su savingBank`);
newSavingBankAcc.showHistory();
class CheckingAccount extends Account1 {
    constructor(accountNumber, balance, history, status, overdraftLimit) {
        super(accountNumber, balance, history, status);
        this.overdraftLimit = overdraftLimit;
    }
    withDraw(money) {
        if (money > this.balance) {
            if (money > (this.overdraftLimit + this.balance)) {
                let a = `So tien muon rut vuot qua muc cho vay${this.overdraftLimit}`;
                this.history.push(a);
                return a;
            }
            else {
                let temp = money - this.balance;
                let a = `Da rut thanh cong so tien ${money} so tien da vay la ${temp}`;
                this.history.push(a);
                return a;
            }
        }
    }
}
let historyCheckingBank = [];
const newCheckingAccount = new CheckingAccount("123123123", 10000000, historyCheckingBank, true, 20000000);
console.log(`\nTai Khoan Checking Bank`);
console.log(newCheckingAccount.withDraw(11000000));
console.log(`\nLich su checkingBank`);
newCheckingAccount.showHistory();
