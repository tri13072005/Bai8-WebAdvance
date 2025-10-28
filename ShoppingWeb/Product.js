// Variable to store all products
let allProducts = [];

// Function to render products
function renderProducts(products) {
    const tableBody = document.getElementById("ProductTable");
    tableBody.innerHTML = '';
    
    products.forEach(product => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>#${product.id}</td>
            <td><img src="${product.image}" alt="${product.name}" title="${product.name}"></td>
            <td><span class="product-name">${product.name}</span></td>
            <td><span class="price">$${product.price.toLocaleString()}</span></td>
            <td class="action-buttons">
                <button class="edit-button" onclick="openEditForm(${product.id}, '${product.name}', '${product.image}', ${product.price})">
                    Edit
                </button>
                <button class="delete-button" onclick="deleteProduct(${product.id})">
                    Delete
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Function to search products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    renderProducts(filteredProducts);
}

// Add event listener for search input
document.getElementById('searchInput').addEventListener('input', function(e) {
    searchProducts();
});

function openAddForm() {
    document.getElementById('addProductModal').classList.add('active');
}

function closeAddForm() {
    document.getElementById('addProductModal').classList.remove('active');
    document.getElementById('addProductForm').reset();
}

function openEditForm(id, name, image, price) {
    document.getElementById('editProductId').value = id;
    document.getElementById('editProductName').value = name;
    document.getElementById('editProductImage').value = image;
    document.getElementById('editProductPrice').value = price;
    document.getElementById('editProductModal').classList.add('active');
}

function closeEditForm() {
    document.getElementById('editProductModal').classList.remove('active');
    document.getElementById('editProductForm').reset();
}

function editProduct(id, productData) {
    return new Promise((resolve, reject) => {
        fetch(`https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to update product');
            }
            return response.json();
        })
        .then(data => resolve(data))
        .catch(error => reject(error));
    });
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        fetch(`https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to delete product');
            }
            return getProducts();
        })
        .then(data => {
            const tableBody = document.getElementById("ProductTable");
            tableBody.innerHTML = '';
            data.forEach(product => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>#${product.id}</td>
                    <td><img src="${product.image}" alt="${product.name}" title="${product.name}"></td>
                    <td><span class="product-name">${product.name}</span></td>
                    <td><span class="price">$${product.price.toLocaleString()}</span></td>
                    <td class="action-buttons">
                        <button class="edit-button" onclick="openEditForm(${product.id}, '${product.name}', '${product.image}', ${product.price})">
                            Edit
                        </button>
                        <button class="delete-button" onclick="deleteProduct(${product.id})">
                            Delete
                        </button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => {
            console.error("Error deleting product:", error);
            alert("Failed to delete product. Please try again.");
        });
    }
}


function addProduct(productData) {
    return new Promise((resolve, reject) => {
        fetch("https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to add product');
            }
            return response.json();
        })
        .then(data => resolve(data))
        .catch(error => reject(error));
    });
}

document.getElementById('editProductForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('editProductId').value;
    const updatedProduct = {
        name: document.getElementById('editProductName').value,
        image: document.getElementById('editProductImage').value,
        price: parseFloat(document.getElementById('editProductPrice').value)
    };

    editProduct(id, updatedProduct)
        .then(response => {
            closeEditForm();
            return getProducts();
        })
        .then(data => {
            const tableBody = document.getElementById("ProductTable");
            tableBody.innerHTML = '';
            data.forEach(product => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>#${product.id}</td>
                    <td><img src="${product.image}" alt="${product.name}" title="${product.name}"></td>
                    <td><span class="product-name">${product.name}</span></td>
                    <td><span class="price">$${product.price.toLocaleString()}</span></td>
                    <td class="action-buttons">
                        <button class="edit-button" onclick="openEditForm(${product.id}, '${product.name}', '${product.image}', ${product.price})">
                            Edit
                        </button>
                        <button class="delete-button" onclick="deleteProduct(${product.id})">
                            Delete
                        </button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => {
            console.error("Error updating product:", error);
            alert("Failed to update product. Please try again.");
        });
});

document.getElementById('addProductForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newProduct = {
        name: document.getElementById('productName').value,
        image: document.getElementById('productImage').value,
        price: parseFloat(document.getElementById('productPrice').value)
    };

    addProduct(newProduct)
        .then(response => {
            closeAddForm();
            return getProducts();
        })
        .then(data => {
            const tableBody = document.getElementById("ProductTable");
            tableBody.innerHTML = '';
            data.forEach(product => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>#${product.id}</td>
                    <td><img src="${product.image}" alt="${product.name}" title="${product.name}"></td>
                    <td><span class="product-name">${product.name}</span></td>
                    <td><span class="price">$${product.price.toLocaleString()}</span></td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch(error => {
            console.error("Error adding product:", error);
            alert("Failed to add product. Please try again.");
        });
});

function getProducts() {
  return new Promise((resolve, reject) => {
    fetch("https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School")
      .then(response => {
        if (!response.ok) {
          reject("Lỗi khi fetch dữ liệu");
        }
        return response.json();
      })
      .then(data => {
            resolve(data);
      })

      .catch(error => {
            reject(error);
      });
  });
}

// Initial load of products
getProducts()
    .then(data => {
        allProducts = data; // Store products in variable
        renderProducts(data);
    })

  .catch(error => {
    console.error("Có lỗi:", error);
  });


