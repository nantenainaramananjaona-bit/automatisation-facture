let products = [];
let invoice = [];

// Charger les produits depuis data.json
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    products = data;
    loadInvoice();
    displayProducts();
    displayInvoice();
  });

// Affichage des produits
function displayProducts() {
  const tbody = document.querySelector('#products-table tbody');
  tbody.innerHTML = '';
  products.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>${p.price}</td>
      <td>${p.stock}</td>
      <td><input type="number" id="qty-${p.id}" value="1" min="1" max="${p.stock}"></td>
      <td><button onclick="addToInvoice(${p.id})">Ajouter</button></td>
    `;
    tbody.appendChild(tr);
  });
}

// Ajouter un produit à la facture
function addToInvoice(id) {
  const product = products.find(p => p.id === id);
  const qtyInput = document.getElementById(`qty-${id}`);
  let qty = parseInt(qtyInput.value);
  if(qty > product.stock) qty = product.stock;

  const existing = invoice.find(i => i.id === id);
  if(existing) {
    existing.qty += qty;
    if(existing.qty > product.stock) existing.qty = product.stock;
  } else {
    invoice.push({ ...product, qty });
  }
  saveInvoice();
  displayInvoice();
}

// Affichage de la facture
function displayInvoice() {
  const tbody = document.querySelector('#invoice-table tbody');
  tbody.innerHTML = '';
  let total = 0;
  invoice.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.price}</td>
      <td>${item.qty}</td>
      <td>${subtotal}</td>
      <td><button onclick="removeFromInvoice(${item.id})">Supprimer</button></td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById('total').textContent = total;
}

// Supprimer un produit de la facture
function removeFromInvoice(id) {
  invoice = invoice.filter(i => i.id !== id);
  saveInvoice();
  displayInvoice();
}

// Réinitialiser facture
document.getElementById('clear').addEventListener('click', () => {
  invoice = [];
  saveInvoice();
  displayInvoice();
});

// Sauvegarde dans localStorage
function saveInvoice() {
  localStorage.setItem('invoice', JSON.stringify(invoice));
}

// Charger depuis localStorage
function loadInvoice() {
  const saved = localStorage.getItem('invoice');
  if(saved) invoice = JSON.parse(saved);
}