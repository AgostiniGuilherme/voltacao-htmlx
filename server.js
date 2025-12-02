const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Dados mock (em produção viria de um banco de dados)
const pets = [
  {
    id: 1,
    nome: "Luna",
    tipo: "perdido",
    especie: "Cão",
    raca: "Labrador",
    cor: "Dourado",
    local: "Centro, Lavras - MG",
    data: "2024-01-15",
    foto: "/pet-luna.jpg",
    contato: "(35) 99999-1111",
    descricao: "Cadela muito dócil, estava usando coleira vermelha quando desapareceu próximo à UFLA",
    coordenadas: { lat: -21.2454, lng: -45.0009 },
  },
  {
    id: 2,
    nome: "Max",
    tipo: "encontrado",
    especie: "Cão",
    raca: "SRD",
    cor: "Preto e branco",
    local: "Centro, Varginha - MG",
    data: "2024-01-14",
    foto: "/pet-max.jpg",
    contato: "(35) 88888-2222",
    descricao: "Encontrado no centro da cidade, muito amigável e bem cuidado",
    coordenadas: { lat: -21.5519, lng: -45.4306 },
  },
  {
    id: 3,
    nome: "Bella",
    tipo: "perdido",
    especie: "Cão",
    raca: "Golden Retriever",
    cor: "Dourado claro",
    local: "Três Pontas - MG",
    data: "2024-01-13",
    foto: "/pet-bella.jpg",
    contato: "(35) 77777-3333",
    descricao: "Cadela castrada, muito dócil com crianças, desapareceu durante passeio",
    coordenadas: { lat: -21.3667, lng: -45.5167 },
  },
  {
    id: 4,
    nome: "Mimi",
    tipo: "perdido",
    especie: "Gato",
    raca: "Persa",
    cor: "Branco",
    local: "Três Corações - MG",
    data: "2024-01-12",
    foto: "/pet-mimi.jpg",
    contato: "(35) 66666-4444",
    descricao: "Gata castrada, muito tímida, desapareceu do quintal de casa",
    coordenadas: { lat: -21.6939, lng: -45.2528 },
  },
  {
    id: 5,
    nome: "Bob",
    tipo: "encontrado",
    especie: "Cão",
    raca: "Poodle",
    cor: "Branco",
    local: "Três Pontas - MG",
    data: "2024-01-11",
    foto: "/pet-bob.jpg",
    contato: "(35) 55555-5555",
    descricao: "Encontrado na praça central, bem cuidado e com coleira",
    coordenadas: { lat: -21.3667, lng: -45.5167 },
  },
  {
    id: 6,
    nome: "Thor",
    tipo: "perdido",
    especie: "Cão",
    raca: "Pastor Alemão",
    cor: "Preto e marrom",
    local: "Campos Gerais - MG",
    data: "2024-01-10",
    foto: "/pet-thor.jpg",
    contato: "(35) 44444-6666",
    descricao: "Cão grande, muito protetor, desapareceu durante tempestade",
    coordenadas: { lat: -21.2417, lng: -45.775 },
  },
];

const stats = {
  totalPets: 347,
  foundPets: 248,
  activeCases: 99,
  users: 1420,
};

// Rotas
app.get('/', (req, res) => {
  const recentCases = pets.slice(0, 3);
  res.render('index', { 
    pets: recentCases, 
    stats,
    title: 'Início'
  });
});

app.get('/mapa', (req, res) => {
  const tipo = req.query.tipo || 'todos';
  const especie = req.query.especie || 'todos';
  
  let filteredPets = pets;
  if (tipo !== 'todos') {
    filteredPets = filteredPets.filter(p => p.tipo === tipo);
  }
  if (especie !== 'todos') {
    filteredPets = filteredPets.filter(p => p.especie === especie);
  }
  
  res.render('mapa', { 
    pets: filteredPets,
    filtros: { tipo, especie },
    title: 'Mapa de Pets'
  });
});

app.get('/pet/:id', (req, res) => {
  const pet = pets.find(p => p.id === parseInt(req.params.id));
  if (!pet) {
    return res.status(404).send('Pet não encontrado');
  }
  res.render('pet-detail', { 
    pet,
    title: pet.nome
  });
});

app.get('/cadastrar', (req, res) => {
  res.render('cadastrar', {
    title: 'Cadastrar Pet'
  });
});

app.post('/api/pets', (req, res) => {
  // Em produção, salvaria no banco de dados
  const newPet = {
    id: pets.length + 1,
    ...req.body,
    data: new Date().toISOString().split('T')[0]
  };
  pets.push(newPet);
  res.status(201).json(newPet);
});

app.get('/login', (req, res) => {
  res.render('login', {
    title: 'Login'
  });
});

app.post('/api/login', (req, res) => {
  // Em produção, validaria credenciais
  res.json({ success: true, message: 'Login realizado com sucesso' });
});

app.get('/sobre', (req, res) => {
  res.render('sobre', {
    title: 'Sobre'
  });
});

// API para filtros (HTMX)
app.get('/api/pets/filter', (req, res) => {
  const { tipo, especie } = req.query;
  
  let filteredPets = pets;
  if (tipo && tipo !== 'todos') {
    filteredPets = filteredPets.filter(p => p.tipo === tipo);
  }
  if (especie && especie !== 'todos') {
    filteredPets = filteredPets.filter(p => p.especie === especie);
  }
  
  res.render('partials/pet-list', { pets: filteredPets });
});

// API JSON para o mapa (retorna dados dos pets)
app.get('/api/pets/mapa', (req, res) => {
  const { tipo, especie } = req.query;
  
  let filteredPets = pets;
  if (tipo && tipo !== 'todos') {
    filteredPets = filteredPets.filter(p => p.tipo === tipo);
  }
  if (especie && especie !== 'todos') {
    filteredPets = filteredPets.filter(p => p.especie === especie);
  }
  
  // Retorna apenas os dados necessários para o mapa
  const petsMapa = filteredPets.map(pet => ({
    id: pet.id,
    nome: pet.nome,
    tipo: pet.tipo,
    especie: pet.especie,
    foto: pet.foto,
    local: pet.local,
    coordenadas: pet.coordenadas
  }));
  
  res.json(petsMapa);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
