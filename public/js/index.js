const socket = io();

function $(selector) {
    return document.querySelector(selector);
}

socket.on('statusError', data => {
    console.log(data);
    alert(data);
});

socket.on('publishProducts', data => {
    $('.products-box').innerHTML = '';

    let html = '';
    data.forEach(product => {
        html += `<div class="product-card">
                    <h3>${product.title}</h3>
                    <hr>
                    <p>Categoria: ${product.category}</p>
                    <p>Descripción: ${product.description}</p>
                    <p>Precio: $ ${product.price}</p>
                    <button id="button-delete" onclick="deleteProduct('${product._id}')">Eliminar</button>
                </div>`;
    });

    $('.products-box').innerHTML = html;
});

function createProduct(event) {
  event.preventDefault();
  const newProduct = {
    title: $('#title').value,
    description: $('#description').value,
    code: $('#code').value,
    price: parseFloat($('#price').value),
    stock: parseInt($('#stock').value),
    category: $('#category').value,
    thumbnails: [] // Podrías agregar aquí lógica para enviar imágenes si las implementas
  }

  // Validar antes de enviar
  if (!newProduct.title || !newProduct.description || !newProduct.code || isNaN(newProduct.price) || isNaN(newProduct.stock) || !newProduct.category) {
    alert('Por favor completa todos los campos obligatorios correctamente.');
    return;
  }

  cleanForm();
  socket.emit('createProduct', newProduct);
}


function deleteProduct(pid) {
    socket.emit('deleteProduct', { pid });
}

function cleanForm() {
    $('#title').value = '';
    $('#description').value = '';
    $('#code').value = '';
    $('#price').value = '';
    $('#stock').value = '';
    $('#category').value = '';
}