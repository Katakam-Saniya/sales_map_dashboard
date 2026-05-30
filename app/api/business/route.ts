import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const businesses = await prisma.business.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return Response.json(businesses);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to fetch businesses" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log(body);

    const business = await prisma.business.create({
      data: {
        name: body.name,
        address: body.address,
        rating: body.rating,

        latitude: body.latitude,
        longitude: body.longitude,

        status: body.status ?? "Not Visited",
        notes: body.notes ?? "",
        listName: body.listName ?? "Imported",
      },
    });

    return Response.json(business);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to create business" },
      { status: 500 },
    );
  }
}
