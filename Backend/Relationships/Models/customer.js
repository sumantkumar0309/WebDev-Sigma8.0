const mongoose = require("mongoose");
const {Schema} = mongoose;

main()
.then(() => console.log("connection Successful"))
.catch((err) => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}
const orderSchema = new Schema({
      item: String,
      price: Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Order",
        },
    ],
});

// Pre-delete middleware to cascade delete orders when customer is deleted
customerSchema.pre('findOneAndDelete', async function() {
    try {
        const customer = await this.model.findOne(this.getFilter());
        if (customer && customer.orders.length > 0) {
            console.log(`Deleting ${customer.orders.length} orders for customer: ${customer.name}`);
            await Order.deleteMany({ _id: { $in: customer.orders } });
            console.log("Associated orders deleted successfully");
        }
    } catch (error) {
        console.log("Error in cascade delete:", error);
        throw error; // Re-throw to prevent customer deletion if order deletion fails
    }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

const addOrders = async () => {
    let res = await Order.insertMany([
        {item: "Samosa", price: 12},
        {item: "Chips", price: 10},
        {item: "Chocolate", price: 50},
    ]);
    console.log(res);
};

// const addCust = async () => {
//     try {
//         let newCust = new Customer({
//             name: "Sumant Sehgad"
//         });
//         let newOrder = new Order({
//             item: "Rashugulla",
//             price: 20
//         });

//         newCust.orders.push(newOrder);

//         console.log("Saving customer...");
//         let savedCustomer = await newCust.save();
//         console.log("Customer saved:", savedCustomer);

//         console.log("Saving order...");
//         let savedOrder = await newOrder.save();
//         console.log("Order saved:", savedOrder);

//         console.log("New customer is added!");
//     } catch (error) {
//         console.log("Error adding customer:", error);
//     }
// };

const findCustomer = async () => {
    let result = await Customer.find({}).populate("orders");
    if (result.length > 0) {
        console.log(result[0]);
    } else {
        console.log("No customers found");
    }
};

// addOrders(); 
// addCust().then(() => {
//     console.log("\n--- Checking all customers in database ---");
//     Customer.find({}).populate("orders").then(customers => {
//         console.log("Total customers found:", customers.length);
//         customers.forEach((cust, index) => {
//             console.log(`Customer ${index + 1}:`, cust);
//         });
//     }).catch(err => console.log("Error finding customers:", err));
// }); 
const delCust = async (customerId) => {
    try {
        console.log("Attempting to delete customer...");
        let data = await Customer.findByIdAndDelete(customerId);
        if (data) {
            console.log("Customer deleted:", data);
        } else {
            console.log("Customer not found");
        }
    } catch (error) {
        console.log("Error deleting customer:", error);
    }
};

// Function to check current state of database
const checkDatabase = async () => {
    console.log("\n--- Current Database State ---");
    const customers = await Customer.find({}).populate("orders");
    const orders = await Order.find({});

    console.log(`Customers: ${customers.length}`);
    customers.forEach((cust, index) => {
        console.log(`  ${index + 1}. ${cust.name} - ${cust.orders.length} orders`);
    });

    console.log(`Orders: ${orders.length}`);
    orders.forEach((order, index) => {
        console.log(`  ${index + 1}. ${order.item} - $${order.price}`);
    });
};

// Test cascade delete functionality
const testCascadeDelete = async () => {
    console.log("=== CASCADE DELETE TEST ===");

    // Step 1: Add orders
    console.log("\n1. Adding orders...");
    await addOrders();

    // Step 2: Add customer with orders
    console.log("\n2. Adding customer with orders...");
    const newCust = new Customer({
        name: "Test Customer"
    });

    // Get some existing orders to assign to customer
    const chipsOrder = await Order.findOne({ item: "Chips" });
    const chocolateOrder = await Order.findOne({ item: "Chocolate" });

    if (chipsOrder) newCust.orders.push(chipsOrder._id);
    if (chocolateOrder) newCust.orders.push(chocolateOrder._id);

    const savedCustomer = await newCust.save();
    console.log("Customer added with orders, ID:", savedCustomer._id);

    // Step 3: Check initial state
    console.log("\n3. Initial state:");
    await checkDatabase();

    // Step 4: Delete customer (should cascade delete orders)
    console.log("\n4. Deleting customer (cascade delete)...");
    await delCust(savedCustomer._id);

    // Step 5: Check final state
    console.log("\n5. Final state after cascade delete:");
    await checkDatabase();

    console.log("\n=== CASCADE DELETE TEST COMPLETE ===");
};

testCascadeDelete();

     