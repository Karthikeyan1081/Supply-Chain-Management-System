let products = JSON.parse(localStorage.getItem("products")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

const productForm = document.getElementById("productForm");
const orderForm = document.getElementById("orderForm");
const productTableBody = document.getElementById("productTableBody");
const orderTableBody = document.getElementById("orderTableBody");
const searchInput = document.getElementById("searchInput");

function saveData() {
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("orders", JSON.stringify(orders));
}

function updateDashboard() {
  document.getElementById("totalProducts").textContent = products.length;
  document.getElementById("totalOrders").textContent = orders.length;
  document.getElementById("totalDelivered").textContent = orders.filter(
    order => order.status === "Delivered"
  ).length;
  document.getElementById("totalPending").textContent = orders.filter(
    order => order.status === "Pending"
  ).length;
}

function renderProducts(filteredProducts = products) {
  productTableBody.innerHTML = "";

  filteredProducts.forEach(product => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>${product.quantity}</td>
      <td>${product.supplier}</td>
      <td>
        <button class="action-btn delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
      </td>
    `;
    productTableBody.appendChild(row);
  });
}

function renderOrders() {
  orderTableBody.innerHTML = "";

  orders.forEach(order => {
    let statusClass = "";
    if (order.status === "Pending") statusClass = "status-pending";
    else if (order.status === "Shipped") statusClass = "status-shipped";
    else if (order.status === "Delivered") statusClass = "status-delivered";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.product}</td>
      <td>${order.quantity}</td>
      <td class="${statusClass}">${order.status}</td>
      <td>
        <select onchange="updateOrderStatus(${order.id}, this.value)">
          <option value="">Change</option>
          <option value="Pending">Pending</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
        </select>
      </td>
      <td>
        <button class="action-btn delete-btn" onclick="deleteOrder(${order.id})">Delete</button>
      </td>
    `;
    orderTableBody.appendChild(row);
  });
}

productForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const productName = document.getElementById("productName").value.trim();
  const productQty = document.getElementById("productQty").value.trim();
  const supplierName = document.getElementById("supplierName").value.trim();

  const newProduct = {
    id: Date.now(),
    name: productName,
    quantity: Number(productQty),
    supplier: supplierName
  };

  products.push(newProduct);
  saveData();
  renderProducts();
  updateDashboard();
  productForm.reset();
});

orderForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const customerName = document.getElementById("customerName").value.trim();
  const orderProduct = document.getElementById("orderProduct").value.trim();
  const orderQty = document.getElementById("orderQty").value.trim();
  const shipmentStatus = document.getElementById("shipmentStatus").value;

  const productExists = products.find(
    product => product.name.toLowerCase() === orderProduct.toLowerCase()
  );

  if (!productExists) {
    alert("Product not found. Please add the product first.");
    return;
  }

  const newOrder = {
    id: Date.now(),
    customer: customerName,
    product: orderProduct,
    quantity: Number(orderQty),
    status: shipmentStatus
  };

  orders.push(newOrder);
  saveData();
  renderOrders();
  updateDashboard();
  orderForm.reset();
});

function deleteProduct(id) {
  products = products.filter(product => product.id !== id);
  saveData();
  renderProducts();
  updateDashboard();
}

function deleteOrder(id) {
  orders = orders.filter(order => order.id !== id);
  saveData();
  renderOrders();
  updateDashboard();
}

function updateOrderStatus(id, newStatus) {
  if (!newStatus) return;

  const order = orders.find(order => order.id === id);
  if (order) {
    order.status = newStatus;
    saveData();
    renderOrders();
    updateDashboard();
  }
}

searchInput.addEventListener("input", function () {
  const searchValue = this.value.toLowerCase();
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );
  renderProducts(filteredProducts);
});

renderProducts();
renderOrders();
updateDashboard();