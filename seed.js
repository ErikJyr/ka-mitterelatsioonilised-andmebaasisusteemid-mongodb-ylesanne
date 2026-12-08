db = db.getSiblingDB("ecommerce");
db.products.drop();

db.products.insertOne({
  _id: new ObjectId(),
  name: "MacBook Air M3",
  category: "laptop",
  price: 1299,
  inStock: true,
  ram: 16,
  cpu: "Apple M3",
  ports: ["USB-C", "MagSafe"],
  specs: { screen: 13.6, weight: 1.24 },
  addedAt: new Date("2026-01-10")
});

db.products.insertMany([
  {
    name: "Lenovo ThinkPad E14",
    category: "laptop",
    price: 849,
    inStock: true,
    ram: 8,
    cpu: "Intel Core i5",
    ports: ["USB-C", "USB-A", "HDMI"],
    specs: { screen: 14, weight: 1.6 },
    addedAt: new Date("2026-02-01")
  },
  {
    name: "Dell XPS 15",
    category: "laptop",
    price: 1899,
    inStock: false,
    ram: 32,
    cpu: "Intel Core i7",
    ports: ["USB-C", "SD"],
    specs: { screen: 15.6, weight: 1.86 },
    addedAt: new Date("2026-02-15")
  },
  {
    name: "Asus VivoBook 15",
    category: "laptop",
    price: 499,
    inStock: true,
    ram: 8,
    cpu: "AMD Ryzen 5",
    ports: ["USB-A", "HDMI"],
    specs: { screen: 15.6, weight: 1.7 },
    addedAt: new Date("2026-03-05")
  },
  {
    name: "HP Pavilion 14",
    category: "laptop",
    price: 699,
    inStock: true,
    ram: 16,
    cpu: "AMD Ryzen 7",
    ports: ["USB-C", "USB-A"],
    specs: { screen: 14, weight: 1.4 },
    addedAt: new Date("2026-03-20")
  },
  {
    name: "iPhone 16",
    category: "phone",
    price: 999,
    inStock: true,
    storage: 128,
    colors: ["black", "white", "pink"],
    camera: { main: 48, front: 12 },
    addedAt: new Date("2026-01-12")
  },
  {
    name: "Samsung Galaxy S24",
    category: "phone",
    price: 899,
    inStock: true,
    storage: 256,
    colors: ["black", "violet"],
    camera: { main: 50, front: 12 },
    addedAt: new Date("2026-01-20")
  },
  {
    name: "Google Pixel 9",
    category: "phone",
    price: 799,
    inStock: false,
    storage: 128,
    colors: ["green", "black"],
    camera: { main: 50, front: 10 },
    addedAt: new Date("2026-02-10")
  },
  {
    name: "Xiaomi Redmi Note 13",
    category: "phone",
    price: 229,
    inStock: true,
    storage: 128,
    colors: ["blue", "black"],
    camera: { main: 108, front: 16 },
    addedAt: new Date("2026-02-25")
  },
  {
    name: "Nokia G42",
    category: "phone",
    price: 179,
    inStock: true,
    storage: 64,
    colors: ["grey"],
    camera: { main: 50, front: 8 },
    addedAt: new Date("2026-03-01")
  },
  {
    name: "Puuvillane T-särk",
    category: "clothing",
    price: 15,
    inStock: true,
    sizes: ["S", "M", "L"],
    material: "cotton",
    brand: { name: "Basic", country: "Estonia" },
    addedAt: new Date("2026-01-05")
  },
  {
    name: "Teksapüksid",
    category: "clothing",
    price: 59,
    inStock: true,
    sizes: ["30", "32", "34"],
    material: "denim",
    brand: { name: "Levi's", country: "USA" },
    addedAt: new Date("2026-01-18")
  },
  {
    name: "Talvejope",
    category: "clothing",
    price: 189,
    inStock: false,
    sizes: ["M", "L", "XL"],
    material: "polyester",
    brand: { name: "North Face", country: "USA" },
    addedAt: new Date("2026-02-03")
  },
  {
    name: "Villane kampsun",
    category: "clothing",
    price: 79,
    inStock: true,
    sizes: ["S", "M"],
    material: "wool",
    brand: { name: "Reet Aus", country: "Estonia" },
    addedAt: new Date("2026-02-20")
  },
  {
    name: "Spordijalatsid",
    category: "clothing",
    price: 119,
    inStock: true,
    sizes: ["41", "42", "43", "44"],
    material: "mesh",
    brand: { name: "Nike", country: "USA" },
    addedAt: new Date("2026-03-10")
  },
  {
    name: "Tõde ja õigus I",
    category: "book",
    price: 25,
    inStock: true,
    author: "A. H. Tammsaare",
    pages: 512,
    genres: ["classic", "novel"],
    publisher: { name: "Varrak", year: 2019 },
    addedAt: new Date("2026-01-08")
  },
  {
    name: "Clean Code",
    category: "book",
    price: 45,
    inStock: true,
    author: "Robert C. Martin",
    pages: 464,
    genres: ["programming"],
    publisher: { name: "Prentice Hall", year: 2008 },
    addedAt: new Date("2026-01-25")
  },
  {
    name: "Kevade",
    category: "book",
    price: 12,
    inStock: false,
    author: "Oskar Luts",
    pages: 280,
    genres: ["classic", "novel"],
    publisher: { name: "Avita", year: 2015 },
    addedAt: new Date("2026-02-12")
  },
  {
    name: "Sapiens",
    category: "book",
    price: 22,
    inStock: true,
    author: "Yuval Noah Harari",
    pages: 498,
    genres: ["history", "science"],
    publisher: { name: "Harper", year: 2015 },
    addedAt: new Date("2026-03-02")
  },
  {
    name: "MongoDB: The Definitive Guide",
    category: "book",
    price: 55,
    inStock: true,
    author: "Shannon Bradshaw",
    pages: 514,
    genres: ["programming", "database"],
    publisher: { name: "O'Reilly", year: 2019 },
    addedAt: new Date("2026-03-15")
  }
]);
