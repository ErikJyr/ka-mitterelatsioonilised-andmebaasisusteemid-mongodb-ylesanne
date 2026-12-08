db = db.getSiblingDB("ecommerce");
db.test.drop();

print("1. Toode ilma nimeta");
printjson(db.test.insertOne({ category: "book", price: 10, inStock: true }));

print("2. Hind tekstina");
printjson(db.test.insertOne({ name: "Pliiats", category: "office", price: "kaks eurot", inStock: true }));

print("3. Tühi dokument");
printjson(db.test.insertOne({}));

print("4. Kaks sama _id väärtusega dokumenti");
printjson(db.test.insertOne({ _id: 1, name: "Esimene" }));
try {
  db.test.insertOne({ _id: 1, name: "Teine" });
} catch (e) {
  print(e.message);
}

print("5. Olemasolevale tootele uus väli");
printjson(db.test.updateOne({ name: "Pliiats" }, { $set: { color: "blue" } }));
printjson(db.test.findOne({ name: "Pliiats" }));

print("6. Negatiivse hinnaga toode");
printjson(db.test.insertOne({ name: "Kustukumm", category: "office", price: -5, inStock: true }));
