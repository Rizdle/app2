import express from "express";
const app = express();
const port = 3001;
app.use(express.json());

const products = [
  { id: 1, name: "Mouse", price: 250 },
  { id: 2, name: "Keyboard", price: 500 },
];

app.get("/products", (req, res) => {
  res.send(products);
});

////////////////////////////////////////////////lab7

app.get("/products/search", (req, res) => {
  const { name } = req.query;
  const result = products.filter((p) =>
    p.name.toLowerCase().includes(p.name.toLowerCase()),
  );
  res.send(result);
});

////////////////////////////////////////////////lab1

app.get("/products/:id", (req, res) => {
  res.send(products.find((el) => el.id == req.params.id));

  if (!products) return;
  res.status(404).json({ error: "Product not found" });
});

/////////////////////////////////////////////////lab2

app.post("/products", (req, res) => {
  const { name, price } = req.body;
  const IdNew = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
  };

  products.push(IdNew);

  res.send({
    message: "product Added",
    products: IdNew,
  });
});

// app.post("/user", (req, res) => {
//   const { id, name, price } = req.body;

//   res.send({ data: { id, name, price } });
// });////////////////////////////////////////////////////////lab3
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  products[index] = { id, ...req.body };
  res.send({
    message: "product update",
    products: products[index],
  });
});

//////////////////////////////////////////////////////////lab4

app.patch("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  products[index] = { ...products[index], ...req.body };
  res.send({
    message: "product update",
    products: products[index],
  });
});
//////////////////////////////////////////////////////////lab5

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  products.toSpliced(index, 1);
  res.send({
    message: "product delete",
  });
});
///////////////////////////////////////////////////////lab6

app.listen(port, () => {
  console.log(`server is running at http://localhost:${port}`);
});
