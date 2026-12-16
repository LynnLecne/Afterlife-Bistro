import fs from "node:fs/promises";
import bodyParser from "body-parser";
import express from "express";
import multer from "multer"; // para poder separar imagens do texto no envio para a API
import crypto from "node:crypto"; // para fazer hash à password

function criarHash(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

const app = express();

// configuração para guardar imagens na pasta ./images
const storage = multer.diskStorage({
  destination: "./images",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

app.use(express.static("./images"));
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// registar user
app.post("/signup", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const newUser = req.body;

  const emailExiste = users.some(
    (u) => u.email.toLowerCase() === newUser.email.toLowerCase()
  );

  if (emailExiste) {
    return res
      .status(409)
      .json({ message: "Este email já está registado no Além!" });
  }

  // substitui a password original pela password "hasheada"
  newUser.password = criarHash(newUser.password);

  users.push(newUser);

  await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "Utilizador registado com segurança!" });
});

// login
app.post("/login", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const email = req.body.email;
  // converte a password digitada no login para hasheada antes de comparar
  const passwordHash = criarHash(req.body.password);

  const login = users.find(
    (u) => u.email === email && u.password === passwordHash
  );

  if (!login) {
    return res.status(422).json({ message: "Credenciais inválidas." });
  }

  res.json({ name: login.name, role: login.role });
});


// ler pratos
app.get("/pratos", async (req, res) => {
  const fileContent = await fs.readFile("./data/pratos.json");
  const pratos = JSON.parse(fileContent);
  res.status(200).json({ pratos });
});

// criar pratos
app.post("/pratos", upload.single("image"), async (req, res) => {
  const fileContent = await fs.readFile("./data/pratos.json");
  const pratos = JSON.parse(fileContent);

  const novoPrato = {
    id: "p" + Date.now(),
    name: req.body.name,
    category: req.body.category,
    description: req.body.description,
    price: Number(req.body.price),
    image: req.file ? req.file.filename : "nophoto.png",
  };

  pratos.push(novoPrato);

  await fs.writeFile("./data/pratos.json", JSON.stringify(pratos, null, 2));
  res.status(200).json({ message: "Prato adicionado com imagem e descrição!" });
});

// apagar pratos
app.delete("/pratos/:id", async (req, res) => {
  const fileContent = await fs.readFile("./data/pratos.json");
  const pratos = JSON.parse(fileContent);

  const idAlvo = req.params.id;
  const pratosAtualizados = pratos.filter((p) => p.id !== idAlvo);

  await fs.writeFile(
    "./data/pratos.json",
    JSON.stringify(pratosAtualizados, null, 2)
  );
  res.status(200).json({ message: "Prato banido do menu!" });
});
  


// ler encomendas
app.get("/encomendas", async (req, res) => {
  const fileContent = await fs.readFile("./data/encomendas.json");
  const encomendas = JSON.parse(fileContent);
  res.status(200).json({ encomendas });
});

// criar encomendas
app.post("/encomendas", async (req, res) => {
  const fileContent = await fs.readFile("./data/encomendas.json");
  const encomendas = JSON.parse(fileContent);

  // acrescentar o número da encomenda ("encomenda_id") ao número 9998383750000
  const numeroBase = 9998383750000 + encomendas.length + 1;
  const senhaFormatada = numeroBase.toLocaleString("en-US"); // Formata com vírgulas: 9,998,383,750,001

  const novaEncomenda = {
    ...req.body,
    senha: senhaFormatada,
  };

  encomendas.push(novaEncomenda);

  await fs.writeFile("./data/encomendas.json", JSON.stringify(encomendas, null, 2));
  res.status(200).json({ message: "Encomenda registada!", senha: senhaFormatada });
});


// update encomendas
app.put("/encomendas/:id", async (req, res) => {
  const fileContent = await fs.readFile("./data/encomendas.json");
  const encomendas = JSON.parse(fileContent);

  const idPedido = req.params.id;
  const novoEstado = req.body.estado;

  const index = encomendas.findIndex((item) => item.id === idPedido);
  if (index !== -1) {
    encomendas[index].estado = novoEstado;
    await fs.writeFile("./data/encomendas.json", JSON.stringify(encomendas, null, 2));
  }

  res.status(200).json({ message: "Estado atualizado!" });
});

// ler users
app.get("/users", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const Users = users.map((u) => ({
    name: u.name,
    email: u.email,
    role: u.role,
  }));

  res.status(200).json({ users: Users });
});

// editar users (para mudar os roles)
app.put("/users/:email", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const emailBD = req.params.email;
  const novoRole = req.body.role;

  const index = users.findIndex((u) => u.email === emailBD);
  if (index !== -1) {
    users[index].role = novoRole;
    await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  }

  res.status(200).json({ message: "Role actualizado no Além!" });
});

// apagar users através do email
app.delete("/users/:email", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const emailAlvo = req.params.email;
  const usersAtualizados = users.filter((u) => u.email !== emailAlvo);

  await fs.writeFile(
    "./data/users.json",
    JSON.stringify(usersAtualizados, null, 2)
  );
  res.status(200).json({ message: "Alma banida com sucesso!" });
});

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor do Afterlife Bistro a correr na porta ${PORT}`);
});