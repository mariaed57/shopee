//CASOS DE USO DOS ITENS

// -> criar item com subtotal certamente
async function createItem(name, price, quantity) {
  return {
    name,
    price,
    quantity,
    subtotal () { 
     return this.price * this.quantity; 
    }
  };
}

// criando itens com nomes
const item1 = createItem("Hot Wheels Ferrari", 20.99, 1);
const item2 = createItem("Notebook Samsung", 2.856,99, 1);
const item3 = createItem("Fone de Ouvido Bluetooth", 99.99, 1);
const item4 = createItem("Camiseta da nike",84.99, 1);

// carrinho
const userCart = [];

// adicionando itens
addItem(userCart, item1);
addItem(userCart, item2);
addItem(userCart, item3);
addItem(userCart, item4);

// mostrando carrinho
displaycart(userCart);

// total
calculateTotal(userCart);


