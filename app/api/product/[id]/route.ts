import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> },
  //{ params }: { params: { id: string } },
) {
  const { id } = await context.params;
  const product = await prisma.product.findUnique({
    where: { id: Number(id) },
  });

  return NextResponse.json(product);
}

/* 
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);

  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
} */

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> },
  // { params }: { params: { id: string } },
) {
  const { id } = await context.params;
  const body = await req.json();

  const product = await prisma.product.update({
    where: { id: Number(id) },
    data: {
      title: body.title,
      content: body.content,
    },
  });

  return NextResponse.json(product);
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  await prisma.product.delete({
    where: { id: Number(params.id) },
  });

  return NextResponse.json({ success: true });
}
