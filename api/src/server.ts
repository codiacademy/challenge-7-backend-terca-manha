import app from "./app";
import prisma from "./config/prismaClient";

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

const shutdown = async () => {
  console.log("Fechando servidor...");
  await prisma.$disconnect();
  server.close(() => process.exit(0));
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

// Teste de conexão com banco de dados
async function testConnection() {
  try {
    await prisma.$connect();
    console.log("✅ Conectado ao NeonDB com sucesso!");
    
    const count = await prisma.user.count();
    console.log(`Total de usuários: ${count}`);
  } catch (error) {
    console.error("❌ Erro ao conectar:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();