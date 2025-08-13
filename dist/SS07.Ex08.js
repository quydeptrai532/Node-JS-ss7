// class CheckingAccount extends Account1{
//     overdraftLimit:number
//      constructor(accountNumber: string, balance: number, history: string[], status: boolean,overdraftLimit){
//         super(accountNumber,balance,history,status)
//         this.overdraftLimit=overdraftLimit
//      }
//      withDraw(money: number): string {
//          if(money>this.balance){
//              if(money>(this.overdraftLimit+this.balance)){
//                 let a=`So tien muon rut vuot qua muc cho vay${this.overdraftLimit}`
//                 this.history.push(a)
//                 return a
//              }
//              else{
//                 let temp=money-this.balance
//                 let a=`Da rut thanh cong so tien ${money} so tien da vay la ${temp}`
//                 this.history.push(a)
//                 return a
//              }
//          }
//      }
// }
