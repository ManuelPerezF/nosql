import { MongoClient, Db } from "mongodb";

let client: MongoClient | null = null;
let db: Db | null = null;

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI no está definida en las variables de entorno");
  }

  try {
    client = new MongoClient(uri);
    await client.connect();
    db = client.db("moviestream");
    console.log("MongoDB conectado (moviestream)");
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes("SSL") || msg.includes("tls")) {
      throw new Error(
        "MongoDB Atlas rechazó la conexión (error TLS). Lo más habitual: tu IP no está en " +
          "Atlas → Network Access → Add IP Address (prueba «Add Current IP» o 0.0.0.0/0 solo en dev). " +
          "También verifica usuario/contraseña y copia la URI desde «Connect» en el panel de Atlas."
      );
    }
    throw error;
  }
}

export function getDb(): Db {
  if (!db) {
    throw new Error("Base de datos no inicializada. Llama a connectDB() primero.");
  }
  return db;
}
