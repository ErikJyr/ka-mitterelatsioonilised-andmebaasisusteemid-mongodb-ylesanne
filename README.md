# Praktiline ülesanne 01 – MongoDB

## Tehniline stack

- **Docker** – MongoDB käivitamiseks konteineris.
- **MongoDB** – dokumentandmebaas andmete salvestamiseks.
- **MongoDB Shell (mongosh)** – päringute tegemiseks.
- **MongoDB Compass (valikuline)** – andmebaasi graafiliseks haldamiseks.
- **Git ja GitHub** – tehtud töö dokumenteerimiseks ja esitamiseks.

Eraldi rakendust, API-t ega kasutajaliidest ei ole vaja luua.
Kõik operatsioonid tehakse otse andmebaasis.

Loo MongoDB-s e-poe toodete andmebaas. Kasuta varem Dockeris käivitatud MongoDB-d ja otsi vajalikud käsud iseseisvalt dokumentatsioonist.

## 1. Andmebaasi loomine (4 p)

- Loo andmebaas `ecommerce` ja kollektsioon `products`.
- Lisa vähemalt 20 toodet: 5 sülearvutit, 5 telefoni, 5 riideeset ja 5 raamatut.
- Igal tootel peab olema nimi, kategooria, hind, saadavus ja kategooriale omased väljad.
- Kasuta andmetüüpe String, Number, Boolean, Array, Object, Date ja ObjectId.
- Kasuta nii `insertOne()` kui ka `insertMany()` meetodit.

## 2. Päringud (6 p)

1. Kuva kõik tooted.
2. Leia kõik sülearvutid.
3. Leia tooted, mille hind on üle 100 euro.
4. Leia tooted hinnavahemikus 50–500 eurot (piirid kaasa arvatud).
5. Leia laos saadaval olevad tooted.
6. Sorteeri tooted hinna järgi kasvavalt.
7. Kuva viis kõige kallimat toodet.
8. Leia sülearvutid, millel on vähemalt 16 GB muutmälu.
9. Kuva ainult toodete nimed ja hinnad.
10. Muuda ühe toote hinda.
11. Muuda ühe kategooria kõik tooted mittesaadavaks.
12. Kustuta üks toode.

## 3. Katsetamine (3 p)

Proovi eraldi testkollektsioonis:

- lisada toode ilma nimeta;
- lisada hind tekstina;
- lisada tühi dokument;
- lisada kaks sama `_id` väärtusega dokumenti;
- lisada olemasolevale tootele uus väli;
- lisada negatiivse hinnaga toode.

Kirjuta iga katse kohta, mis juhtus ja miks.

## 4. Uurimisküsimused (4 p)

1. Mis on database, collection ja document?
2. Mis vahe on JSON-il ja BSON-il?
3. Milleks kasutatakse `_id` välja?
4. Kas dokumentidel peavad olema samad väljad?
5. Kuidas lahendaksid sama ülesande relatsioonilises andmebaasis?
6. Kuidas saab MongoDB-s vigaste andmete sisestamist takistada?

## 5. Töö esitamine ja kaitsmine (3 p)

Esita GitHubi repositooriumi link. Lisa järgmised failid:

- `seed.js` – andmete sisestamise käsud.
- `queries.js` – 12 päringut koos ülesannete numbritega.
- `README.md` – autorid, käivitamisjuhis, katsete tulemused ja vastused uurimisküsimustele.

Ole valmis oma andmebaasi, päringuid ja tehtud valikuid selgitama. Paaristöö puhul peavad seda oskama mõlemad õpilased.

## Dokumentatsioon

- [MongoDB dokumentatsioon](https://www.mongodb.com/docs/manual/)
- [CRUD-operatsioonid](https://www.mongodb.com/docs/manual/crud/)
- [Päringuoperaatorid](https://www.mongodb.com/docs/manual/reference/operator/query/)
## Katsete tulemused

Katsed on failis `experiments.js` ja tehti kollektsioonis `test`.

| Katse | Tulemus | Miks |
|---|---|---|
| Toode ilma nimeta | Lisati edukalt | MongoDB-l pole vaikimisi skeemi, kohustuslikke välju ei ole. |
| Hind tekstina | Lisati edukalt | Väljade andmetüüpe ei kontrollita, sama väli võib eri dokumentides olla eri tüüpi. |
| Tühi dokument | Lisati edukalt | MongoDB lisas automaatselt ainult `_id` välja (ObjectId). |
| Kaks sama `_id`-ga dokumenti | Esimene lisati, teine andis vea `E11000 duplicate key error` | `_id` on alati unikaalne, sellel on automaatne unikaalne indeks. |
| Olemasolevale tootele uus väli | Väli `color` lisati `$set` abil | Dokumentidel pole fikseeritud struktuuri, välju saab igal ajal juurde lisada. |
| Negatiivse hinnaga toode | Lisati edukalt | MongoDB ei tea, et hind peab olema positiivne. Seda saaks takistada `$jsonSchema` valideerimisega. |

## Vastused uurimisküsimustele

**1. Mis on database, collection ja document?**
Database (andmebaas) on kollektsioonide kogum, nt `ecommerce`. Collection (kollektsioon) on dokumentide kogum, sarnane tabeliga, nt `products`. Document (dokument) on üks kirje JSON-laadsel kujul, sarnane tabeli reaga, nt üks toode.

**2. Mis vahe on JSON-il ja BSON-il?**
JSON on inimloetav tekstiformaat. BSON (Binary JSON) on JSON-i binaarne versioon, mida MongoDB kasutab andmete salvestamiseks. BSON on kiirem töödelda ja toetab rohkem andmetüüpe, nt `Date`, `ObjectId`, täisarvud ja komaarvud eraldi.

**3. Milleks kasutatakse `_id` välja?**
`_id` on dokumendi unikaalne identifikaator (primaarvõti). Kui seda ise ei anna, lisab MongoDB automaatselt `ObjectId`. Kahte sama `_id`-ga dokumenti ühes kollektsioonis olla ei saa.

**4. Kas dokumentidel peavad olema samad väljad?**
Ei pea. MongoDB on vaikimisi skeemivaba, ühes kollektsioonis võivad dokumentidel olla erinevad väljad. Näiteks sülearvutitel on `ram` ja `cpu`, raamatutel `author` ja `pages`.

**5. Kuidas lahendaksid sama ülesande relatsioonilises andmebaasis?**
Teeksin tabeli `products` ühiste väljadega (`id`, `name`, `category`, `price`, `in_stock`) ja iga kategooria jaoks eraldi tabeli omaste väljadega (`laptops`, `phones`, `clothing`, `books`), mis viitavad võõrvõtmega `products` tabelile. Massiivid (nt värvid, suurused) läheksid eraldi tabelitesse, nt `product_colors`. Andmete kättesaamiseks oleks vaja `JOIN`-e.

**6. Kuidas saab MongoDB-s vigaste andmete sisestamist takistada?**
Kollektsioonile saab lisada valideerimise `$jsonSchema` abil, millega määrata kohustuslikud väljad, andmetüübid ja lubatud väärtused:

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
```

Siis annab nt negatiivse hinnaga toote lisamine vea `Document failed validation`. Lisaks saab kasutada unikaalseid indekseid (`createIndex(..., { unique: true })`) ja kontrollida andmeid rakenduse poolel.
