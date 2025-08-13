class MenuItem {
    public id: number;
    public name: string;
    public price: number;

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

class Table {
    public id: number;
    public capacity: number;
    public available: boolean;

    constructor(id: number, capacity: number) {
        this.id = id;
        this.capacity = capacity;
        this.available = true;
    }
}

class Reservation {
    public id: number;
    public customerName: string;
    public tableId: number;

    constructor(id: number, customerName: string, tableId: number) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}

class Order {
    public id: number;
    public tableId: number;
    public items: MenuItem[];

    constructor(id: number, tableId: number, items: MenuItem[]) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }

    getTotal(): number {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }
}

class Restaurant {
    public menu: MenuItem[] = [];
    public tables: Table[] = [];
    public reservations: Reservation[] = [];
    public orders: Order[] = [];

    addMenuItem(item: MenuItem) {
        this.menu.push(item);
    }

    addTable(table: Table) {
        this.tables.push(table);
    }

    makeReservation(customerName: string, tableId: number) {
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

    placeOrder(tableId: number, itemIds: number[]) {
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

    generateBill(tableId: number) {
        const tableOrders = this.orders.filter(order => order.tableId === tableId);
        if (tableOrders.length === 0) {
            console.log("❌ Không có đơn hàng nào cho bàn này.");
            return;
        }
        const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`💰 Tổng tiền bàn ${tableId}: ${total} VND`);
        
        // Sau khi thanh toán, giải phóng bàn
        const table = this.tables.find(t => t.id === tableId);
        if (table) table.available = true;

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
