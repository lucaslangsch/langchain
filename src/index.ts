import app from './server'; // Importa o app que já tem as rotas
const port = 3000;

app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
