class MenuItem {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}
class Table {
    constructor(id, capacity) {
        this.id = id;
        this.capacity = capacity;
        this.available = true;
    }
}
class Reservation {
    constructor(id, customerName, tableId) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}
class Order {
    constructor(id, tableId, items) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }
    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
}
class Restaurant {
    constructor() {
        this.menu = [];
        this.tables = [];
        this.reservations = [];
        this.orders = [];
    }
    addMenuItem(item) {
        this.menu.push(item);
    }
    addTable(table) {
        this.tables.push(table);
    }
    makeReservation(customerName, tableId) {
        const table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log("❌ Không tìm thấy bàn.");
            return;
        }
        if (!table.available) {
            console.log("❌ Bàn đã được đặt.");
            return;
        }
        table.available = false;
        const reservation = new Reservation(this.reservations.length + 1, customerName, tableId);
        this.reservations.push(reservation);
        console.log(`✅ Đặt bàn thành công cho ${customerName} tại bàn ${tableId}.`);
    }
    placeOrder(tableId, itemIds) {
        const table = this.tables.find(t => t.id === tableId);
        if (!table || table.available) {
            console.log("❌ Bàn không tồn tại hoặc chưa được đặt.");
            return;
        }
        const items = this.menu.filter(item => itemIds.includes(item.id));
        const order = new Order(this.orders.length + 1, tableId, items);
        this.orders.push(order);
        console.log(`✅ Đã đặt ${items.length} món cho bàn ${tableId}.`);
    }
    generateBill(tableId) {
        const tableOrders = this.orders.filter(order => order.tableId === tableId);
        if (tableOrders.length === 0) {
            console.log("❌ Không có đơn hàng nào cho bàn này.");
            return;
        }
        const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`💰 Tổng tiền bàn ${tableId}: ${total} VND`);
        // Sau khi thanh toán, giải phóng bàn
        const table = this.tables.find(t => t.id === tableId);
        if (table)
            table.available = true;
        // Xóa đơn hàng của bàn
        this.orders = this.orders.filter(order => order.tableId !== tableId);
    }
}
// ======= DEMO =======
// Tạo nhà hàng
const myRestaurant = new Restaurant();
// Thêm món ăn vào menu
myRestaurant.addMenuItem(new MenuItem(1, "Phở bò", 50000));
myRestaurant.addMenuItem(new MenuItem(2, "Bánh mì", 20000));
myRestaurant.addMenuItem(new MenuItem(3, "Cà phê sữa", 30000));
// Thêm bàn
myRestaurant.addTable(new Table(1, 4));
myRestaurant.addTable(new Table(2, 2));
// Đặt bàn
myRestaurant.makeReservation("Nguyễn Văn A", 1);
// Đặt món cho bàn 1
myRestaurant.placeOrder(1, [1, 2, 3]);
// Tính hóa đơn cho bàn 1
myRestaurant.generateBill(1);
// Thử đặt lại bàn 1 sau khi thanh toán
myRestaurant.makeReservation("Trần Thị B", 1);
