import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  const business = await prisma.business.update({
    where: {
      id,
    },
    data: body,
  });

  return Response.json(business);
}