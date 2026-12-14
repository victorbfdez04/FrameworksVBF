require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('ERROR: La variable de entorno MONGODB_URI no está definida.');
  process.exit(1);
}

app.use(cors());
app.use(express.json());

const PARTIDOS_INICIALES = [
  { id: "p1", deporte: "Baloncesto", equipoLocal: "Los Mambas 2ºDAM", equipoVisitante: "Titanes del IES", fecha: "2026-10-08", ubicacion: "Pabellón del Instituto", arbitro: "Antonio Prieto", estado: "finalizado", golesLocal: 48, golesVisitante: 45, demoLigaIES: true },
  { id: "p2", deporte: "Baloncesto", equipoLocal: "Los Bulls de 1º Bach", equipoVisitante: "Los Mambas 2ºDAM", fecha: "2026-10-12", ubicacion: "Pabellón del Instituto", arbitro: "Antonio Prieto", estado: "finalizado", golesLocal: 35, golesVisitante: 50, demoLigaIES: true },
  { id: "p3", deporte: "Baloncesto", equipoLocal: "Titanes del IES", equipoVisitante: "Los Bulls de 1º Bach", fecha: "2026-10-14", ubicacion: "Pabellón del Instituto", arbitro: "Antonio Prieto", estado: "finalizado", golesLocal: 42, golesVisitante: 39, demoLigaIES: true },
  { id: "p4", deporte: "Fútbol Sala", equipoLocal: "Galácticos FC", equipoVisitante: "Rayo VCF", fecha: "2026-10-06", ubicacion: "Polideportivo del Instituto", arbitro: "Miguel Ángel Ortiz", estado: "finalizado", golesLocal: 3, golesVisitante: 2, demoLigaIES: true },
  { id: "p5", deporte: "Fútbol Sala", equipoLocal: "Inter Movistar Junior", equipoVisitante: "Galácticos FC", fecha: "2026-10-13", ubicacion: "Polideportivo del Instituto", arbitro: "Miguel Ángel Ortiz", estado: "finalizado", golesLocal: 1, golesVisitante: 4, demoLigaIES: true },
  { id: "p6", deporte: "Fútbol Sala", equipoLocal: "Rayo VCF", equipoVisitante: "Inter Movistar Junior", fecha: "2026-10-15", ubicacion: "Polideportivo del Instituto", arbitro: "Miguel Ángel Ortiz", estado: "finalizado", golesLocal: 2, golesVisitante: 2, demoLigaIES: true },
  { id: "p7", deporte: "Voleibol", equipoLocal: "Voleibol Voladores", equipoVisitante: "Los Aéreos", fecha: "2026-10-08", ubicacion: "Pista Voleibol IES", arbitro: "Pablo Herrera", estado: "finalizado", golesLocal: 2, golesVisitante: 1, demoLigaIES: true },
  { id: "p8", deporte: "Voleibol", equipoLocal: "Red Sharks", equipoVisitante: "Voleibol Voladores", fecha: "2026-10-15", ubicacion: "Pista Voleibol IES", arbitro: "Pablo Herrera", estado: "finalizado", golesLocal: 0, golesVisitante: 2, demoLigaIES: true },
  { id: "p9", deporte: "Voleibol", equipoLocal: "Los Aéreos", equipoVisitante: "Red Sharks", fecha: "2026-10-15", ubicacion: "Pista Voleibol IES", arbitro: "Pablo Herrera", estado: "finalizado", golesLocal: 2, golesVisitante: 1, demoLigaIES: true },
  { id: "p10", deporte: "Tenis", equipoLocal: "Smash Brothers", equipoVisitante: "Match Point", fecha: "2026-10-09", ubicacion: "Pistas de Tenis del Centro", arbitro: "Elena Ríos", estado: "finalizado", golesLocal: 2, golesVisitante: 0, demoLigaIES: true },
  { id: "p11", deporte: "Tenis", equipoLocal: "Los Ases", equipoVisitante: "Smash Brothers", fecha: "2026-10-16", ubicacion: "Pistas de Tenis del Centro", arbitro: "Elena Ríos", estado: "finalizado", golesLocal: 1, golesVisitante: 2, demoLigaIES: true },
  { id: "p12", deporte: "Tenis", equipoLocal: "Match Point", equipoVisitante: "Los Ases", fecha: "2026-10-16", ubicacion: "Pistas de Tenis del Centro", arbitro: "Elena Ríos", estado: "finalizado", golesLocal: 2, golesVisitante: 1, demoLigaIES: true },
  { id: "p13", deporte: "Baloncesto", equipoLocal: "Los Mambas 2ºDAM", equipoVisitante: "Titanes del IES", fecha: "2026-10-20", ubicacion: "Pabellón del Instituto", arbitro: "Antonio Prieto", estado: "pendiente", golesLocal: null, golesVisitante: null, demoLigaIES: true },
  { id: "p14", deporte: "Fútbol Sala", equipoLocal: "Galácticos FC", equipoVisitante: "Rayo VCF", fecha: "2026-10-22", ubicacion: "Polideportivo del Instituto", arbitro: "Miguel Ángel Ortiz", estado: "pendiente", golesLocal: null, golesVisitante: null, demoLigaIES: true },
  { id: "p15", deporte: "Voleibol", equipoLocal: "Los Aéreos", equipoVisitante: "Red Sharks", fecha: "2026-10-22", ubicacion: "Pista Voleibol IES", arbitro: "Pablo Herrera", estado: "pendiente", golesLocal: null, golesVisitante: null, demoLigaIES: true },
  { id: "p16", deporte: "Tenis", equipoLocal: "Smash Brothers", equipoVisitante: "Los Ases", fecha: "2026-10-23", ubicacion: "Pistas de Tenis del Centro", arbitro: "Elena Ríos", estado: "pendiente", golesLocal: null, golesVisitante: null, demoLigaIES: true }
];
const USUARIOS_INICIALES = [
  { nombre: 'Administrador Liga', usuario: 'admin', password: '123', tipo: 'admin' },
  { nombre: 'Mario Pérez', usuario: 'usuario1', password: '123', tipo: 'normal', equipo: 'Los Mambas 2ºDAM' },
  { nombre: 'Alejandro Gómez', usuario: 'capitan1', password: '123', tipo: 'capitan', equipo: 'Los Mambas 2ºDAM' },
  { nombre: 'Marta Ruiz', usuario: 'capitan2', password: '123', tipo: 'capitan', equipo: 'Titanes del IES' },
  { nombre: 'Antonio Prieto', usuario: 'arbitro1', password: '123', tipo: 'arbitro', deporte: 'Baloncesto' }
];
const EQUIPOS_INICIALES = [
  { nombre: 'Real Madrid', deporte: 'Fútbol', puntos: 0 },
  { nombre: 'FC Barcelona', deporte: 'Fútbol', puntos: 0 },
  { nombre: 'Baskonia', deporte: 'Baloncesto', puntos: 0 },
  { nombre: 'Unicaja', deporte: 'Baloncesto', puntos: 0 }
];

let db;
const usuarios = () => db.collection('usuarios');
const partidos = () => db.collection('partidos');
const serializar = doc => {
  if (!doc) return doc;
  const { _id, password, contrasena, ...resto } = doc;
  return { ...resto, id: String(doc.id ?? _id) };
};
const filtroPorId = id => ObjectId.isValid(id)
  ? { _id: new ObjectId(id) }
  : { id: Number.isNaN(Number(id)) ? id : Number(id) };

async function conectarDB() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db('LigaDeportiva');
  console.log('Conectado a MongoDB Atlas - LigaDeportiva');

  if (await usuarios().countDocuments() === 0 && USUARIOS_INICIALES.length) {
    await usuarios().insertMany(USUARIOS_INICIALES);
    console.log('Usuarios de demostración cargados. Cambia sus contraseñas antes de publicar.');
  } else {
    await usuarios().updateOne(
      { usuario: 'admin' },
      { $setOnInsert: { nombre: 'Administrador Liga', usuario: 'admin', password: '123', tipo: 'admin' } },
      { upsert: true }
    );
  }
  // Migración de los dos partidos genéricos de demostración de versiones anteriores.
  // Solo elimina esos documentos exactos; conserva los partidos creados por el usuario.
  await partidos().deleteMany({
    id: { $in: [1, 2, '1', '2'] },
    equipoLocal: { $in: ['Real Madrid', 'Baskonia'] },
    equipoVisitante: { $in: ['FC Barcelona', 'Unicaja'] }
  });

  // Carga los partidos del instituto una sola vez. No sobrescribe resultados ni
  // modificaciones que se hagan posteriormente desde la aplicación.
  if (await partidos().countDocuments({ demoLigaIES: true }) === 0) {
    await partidos().bulkWrite(PARTIDOS_INICIALES.map(partido => ({
      updateOne: {
        filter: { id: partido.id },
        update: { $setOnInsert: partido },
        upsert: true
      }
    })));
    console.log('Partidos de demostración de la Liga del Instituto cargados.');
  }
  if (await db.collection('equipos').countDocuments() === 0 && EQUIPOS_INICIALES.length) {
    await db.collection('equipos').insertMany(EQUIPOS_INICIALES);
  }
}

// Login por GET, tal como solicita el enunciado. En un proyecto real se deben
// usar contraseñas con hash y un mecanismo de sesión/JWT, no enviarlas por query string.
app.get('/api/usuarios/login', async (req, res) => {
  try {
    const usuario = String(req.query.usuario || '').trim();
    const password = String(req.query.password || '');
    if (!usuario || !password) return res.status(400).json({ mensaje: 'Faltan credenciales.' });
    const user = await usuarios().findOne({ usuario, $or: [{ password }, { contrasena: password }] });
    if (!user) return res.status(401).json({ mensaje: 'Credenciales incorrectas.' });
    const { _id, password: clave, contrasena, ...datos } = user;
    res.json({ ...datos, id: String(user.id ?? _id) });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión.', error: error.message });
  }
});

app.get('/api/usuarios', async (_req, res) => {
  try {
    const lista = await usuarios().find({}, { projection: { password: 0, contrasena: 0 } }).toArray();
    res.json(lista.map(serializar));
  } catch (error) { res.status(500).json({ mensaje: 'Error al obtener usuarios.', error: error.message }); }
});

app.post('/api/usuarios', async (req, res) => {
  try {
    const { nombre, usuario, password, tipo, equipo, deporte } = req.body || {};
    if (!nombre?.trim() || !usuario?.trim() || !password || !tipo) {
      return res.status(400).json({ mensaje: 'Nombre, usuario, contraseña y tipo son obligatorios.' });
    }
    // El registro público no puede crear administradores.
    if (!['normal', 'capitan', 'arbitro'].includes(tipo)) {
      return res.status(403).json({ mensaje: 'El rol administrador no puede asignarse desde el registro público.' });
    }
    if ((tipo === 'normal' || tipo === 'capitan') && !equipo) {
      return res.status(400).json({ mensaje: 'Selecciona un equipo.' });
    }
    if (tipo === 'arbitro' && !deporte) return res.status(400).json({ mensaje: 'Selecciona el deporte del árbitro.' });
    const existente = await usuarios().findOne({ usuario: usuario.trim() });
    if (existente) return res.status(409).json({ mensaje: 'El nombre de usuario ya existe.' });
    const nuevo = { nombre: nombre.trim(), usuario: usuario.trim(), password: String(password), tipo, ...(equipo ? { equipo } : {}), ...(deporte ? { deporte } : {}), creadoEn: new Date() };
    const resultado = await usuarios().insertOne(nuevo);
    res.status(201).json({ id: String(resultado.insertedId), nombre: nuevo.nombre, usuario: nuevo.usuario, tipo: nuevo.tipo, equipo: nuevo.equipo, deporte: nuevo.deporte });
  } catch (error) { res.status(500).json({ mensaje: 'Error al registrar usuario.', error: error.message }); }
});

app.get('/api/equipos', async (_req, res) => {
  try { res.json(await db.collection('equipos').find({}).toArray()); }
  catch (error) { res.status(500).json({ mensaje: 'Error al obtener equipos.', error: error.message }); }
});

app.get('/api/partidos', async (_req, res) => {
  try { res.json((await partidos().find({}).toArray()).map(serializar)); }
  catch (error) { res.status(500).json({ mensaje: 'Error al obtener partidos.', error: error.message }); }
});

app.post('/api/partidos', async (req, res) => {
  try {
    const { deporte, equipoLocal, equipoVisitante, fecha, ubicacion, arbitro } = req.body || {};
    if (!deporte || !equipoLocal || !equipoVisitante || !fecha || !ubicacion || !arbitro) {
      return res.status(400).json({ mensaje: 'Todos los campos del partido son obligatorios.' });
    }
    if (equipoLocal === equipoVisitante) return res.status(400).json({ mensaje: 'Los equipos deben ser diferentes.' });
    const nuevo = { ...req.body, estado: 'pendiente', golesLocal: null, golesVisitante: null, resultadosCapitan: {} };
    const resultado = await partidos().insertOne(nuevo);
    res.status(201).json({ ...nuevo, id: String(resultado.insertedId) });
  } catch (error) { res.status(500).json({ mensaje: 'Error al crear partido.', error: error.message }); }
});

app.put('/api/partidos/:id', async (req, res) => {
  try {
    const cambios = { ...req.body };
    delete cambios._id;
    delete cambios.id;
    if (cambios.golesLocal !== null && cambios.golesLocal !== undefined && cambios.golesVisitante !== null && cambios.golesVisitante !== undefined) {
      cambios.estado = 'finalizado';
    }
    const actualizado = await partidos().findOneAndUpdate(filtroPorId(req.params.id), { $set: cambios }, { returnDocument: 'after' });
    const doc = actualizado?.value ?? actualizado;
    if (!doc) return res.status(404).json({ mensaje: 'Partido no encontrado.' });
    res.json(serializar(doc));
  } catch (error) { res.status(500).json({ mensaje: 'Error al actualizar partido.', error: error.message }); }
});

// Cada capitán registra su propia versión. La comparación se realiza en el servidor.
app.post('/api/partidos/:id/resultados', async (req, res) => {
  try {
    const { equipo, golesLocal, golesVisitante } = req.body || {};
    if (!equipo || !Number.isInteger(golesLocal) || !Number.isInteger(golesVisitante) || golesLocal < 0 || golesVisitante < 0) {
      return res.status(400).json({ mensaje: 'Datos del resultado no válidos.' });
    }
    const filtro = filtroPorId(req.params.id);
    const partido = await partidos().findOne(filtro);
    if (!partido) return res.status(404).json({ mensaje: 'Partido no encontrado.' });
    if (partido.fecha >= new Date().toISOString().slice(0, 10)) {
      return res.status(400).json({ mensaje: 'El resultado solo puede introducirse después de la fecha del partido.' });
    }
    if (![partido.equipoLocal, partido.equipoVisitante].includes(equipo)) {
      return res.status(403).json({ mensaje: 'Tu equipo no participa en este partido.' });
    }
    if (partido.estado === 'finalizado') return res.status(409).json({ mensaje: 'El partido ya está finalizado.' });
    const resultados = { ...(partido.resultadosCapitan || {}) };
    if (resultados[equipo]) return res.status(409).json({ mensaje: 'Tu equipo ya ha enviado un resultado.' });
    resultados[equipo] = { golesLocal, golesVisitante, enviadoEn: new Date() };
    const local = resultados[partido.equipoLocal];
    const visitante = resultados[partido.equipoVisitante];
    let estado = 'esperando_capitan';
    let marcadorLocal = partido.golesLocal ?? null;
    let marcadorVisitante = partido.golesVisitante ?? null;
    if (local && visitante) {
      if (local.golesLocal === visitante.golesLocal && local.golesVisitante === visitante.golesVisitante) {
        estado = 'finalizado'; marcadorLocal = local.golesLocal; marcadorVisitante = local.golesVisitante;
      } else {
        estado = 'pendiente_revision';
      }
    }
    const actualizado = await partidos().findOneAndUpdate(filtro, {
      $set: { resultadosCapitan: resultados, resultadoCapitanLocal: local ? `${local.golesLocal}-${local.golesVisitante}` : null, resultadoCapitanVisitante: visitante ? `${visitante.golesLocal}-${visitante.golesVisitante}` : null, estado, golesLocal: marcadorLocal, golesVisitante: marcadorVisitante }
    }, { returnDocument: 'after' });
    const doc = actualizado?.value ?? actualizado;
    res.json(serializar(doc));
  } catch (error) { res.status(500).json({ mensaje: 'Error al registrar el resultado.', error: error.message }); }
});

const angularDistPath = path.join(__dirname, '../dist/liga-deportiva/browser');
app.use(express.static(angularDistPath));
app.get('*', (_req, res) => res.sendFile(path.join(angularDistPath, 'index.html')));

conectarDB()
  .then(() => app.listen(PORT, () => console.log(`Servidor iniciado en el puerto ${PORT}`)))
  .catch(error => { console.error('Fallo al conectar con MongoDB:', error); process.exit(1); });
