import dbConnect from "@/lib/mongodb";

export async function GET() {
  try {
    await dbConnect();
    return new Response("Conexión exitosa con MongoDB ", { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response("Error al conectar con MongoDB ", { status: 500 });
  }
}
