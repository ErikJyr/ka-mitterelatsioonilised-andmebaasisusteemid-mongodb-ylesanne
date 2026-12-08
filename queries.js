db = db.getSiblingDB("ecommerce");

print("1. Kõik tooted");
printjson(db.products.find().toArray());

print("2. Kõik sülearvutid");
printjson(db.products.find({ category: "laptop" }).toArray());

print("3. Hind üle 100 euro");
printjson(db.products.find({ price: { $gt: 100 } }).toArray());

print("4. Hind 50–500 eurot");
printjson(db.products.find({ price: { $gte: 50, $lte: 500 } }).toArray());

print("5. Laos saadaval");
printjson(db.products.find({ inStock: true }).toArray());

print("6. Hinna järgi kasvavalt");
printjson(db.products.find().sort({ price: 1 }).toArray());

print("7. Viis kõige kallimat");
printjson(db.products.find().sort({ price: -1 }).limit(5).toArray());

print("8. Sülearvutid vähemalt 16 GB muutmäluga");
printjson(db.products.find({ category: "laptop", ram: { $gte: 16 } }).toArray());

print("9. Ainult nimed ja hinnad");
printjson(db.products.find({}, { name: 1, price: 1, _id: 0 }).toArray());

print("10. Ühe toote hinna muutmine");
printjson(db.products.updateOne({ name: "Kevade" }, { $set: { price: 15 } }));

print("11. Kõik telefonid mittesaadavaks");
printjson(db.products.updateMany({ category: "phone" }, { $set: { inStock: false } }));

print("12. Ühe toote kustutamine");
printjson(db.products.deleteOne({ name: "Nokia G42" }));
