let products = [
    { id: 1, name: "Мышь", price: 1500, brand: "Logitech" },
    { id: 2, name: "Клавиатура", price: 3000, brand: "Keychron" },
    { id: 3, name: "Монитор", price: 15000, brand: "LG" },
    { id: 4, name: "Коврик", price: 500, brand: "SteelSeries" },
    { id: 5, name: "Наушники", price: 4000, brand: "HyperX" }
];

products.push({ id: 6, name: "Камера", price: 2500, brand: "Logitech" });
products.push({ id: 7, name: "Микрофон", price: 5000, brand: "Razer" });

products.pop();

console.log("Список товаров в наличии:");

for (let i = 0; i < products.length; i++) {
    console.log((i + 1) + ". Товар: " + products[i].name + " | Бренд: " + products[i].brand + " | Цена: " + products[i].price + " сом");
}