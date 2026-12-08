# Käsud

## Docker

```bash
docker ps                                   # töötavad konteinerid
docker cp seed.js eager_williamson:/seed.js # faili kopeerimine konteinerisse
docker exec -it eager_williamson mongosh    # interaktiivne mongosh
```

## Ühendamine

```bash
docker exec -it eager_williamson mongosh   # mongosh konteineri sees
exit                                       # mongosh-ist väljumine
```

Kui konteiner on käivitatud pordiga (`docker run -d -p 27017:27017 mongo`), saab ühendada ka otse arvutist:

```bash
mongosh
mongosh "mongodb://localhost:27017/ecommerce"
```

## Projekti failide käivitamine

Kopeeri failid konteinerisse ja käivita järjekorras. `queries.js` muudab ja kustutab andmeid, seega enne uut käivitust jooksuta uuesti `seed.js`.

```bash
docker cp seed.js eager_williamson:/seed.js
docker cp queries.js eager_williamson:/queries.js
docker cp experiments.js eager_williamson:/experiments.js

docker exec eager_williamson mongosh /seed.js        # andmed
docker exec eager_williamson mongosh /queries.js     # 12 päringut
docker exec eager_williamson mongosh /experiments.js # katsed
```

## mongosh

```js
show dbs                 // kõik andmebaasid
use ecommerce            // vali andmebaas
show collections         // kõik kollektsioonid
db.products.drop()       // kustuta kollektsioon
db = db.getSiblingDB("ecommerce") // andmebaasi valimine skriptis (use asemel)
```

## Lisamine

```js
db.products.insertOne({ name: "Telefon", price: 199 })
db.products.insertMany([{ name: "A" }, { name: "B" }])
```

## Otsimine

```js
db.products.find()                                  // kõik
db.products.find({ category: "laptop" })            // võrdne
db.products.find({ price: { $gt: 100 } })           // suurem kui
db.products.find({ price: { $gte: 50, $lte: 500 } }) // vahemik
db.products.find({ inStock: true })
db.products.find().sort({ price: 1 })               // 1 kasvav, -1 kahanev
db.products.find().sort({ price: -1 }).limit(5)
db.products.find({}, { name: 1, price: 1, _id: 0 }) // ainult osa välju
db.products.findOne({ name: "Kevade" })
db.products.countDocuments()
db.products.find({ category: "laptop", ram: { $gte: 16 } }) // mitu tingimust
```

Skriptis (`.js` failis) tulemust automaatselt ei näidata, seal kasuta `printjson()`:

```js
printjson(db.products.find().toArray())
print("tekst")
```

Operaatorid: `$gt` >, `$gte` >=, `$lt` <, `$lte` <=, `$ne` !=, `$in` loendis.

## Muutmine

```js
db.products.updateOne({ name: "Kevade" }, { $set: { price: 15 } })
db.products.updateMany({ category: "phone" }, { $set: { inStock: false } })
```

## Kustutamine

```js
db.products.deleteOne({ name: "Kevade" })
db.products.deleteMany({ category: "book" })
```

## Valideerimine

```js
db.createCollection("products", {
  validator: {
    $jsonSchema: {
      required: ["name", "price"],
      properties: {
        name: { bsonType: "string" },
        price: { bsonType: "number", minimum: 0 }
      }
    }
  }
})
db.products.createIndex({ name: 1 }, { unique: true }) // nimi peab olema unikaalne
```
