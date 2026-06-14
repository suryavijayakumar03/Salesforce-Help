import { auth } from "@clerk/nextjs/server";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(1).max(120),
  content: z.string().min(1).max(50000)
});

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid export request" }, { status: 400 });

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({ children: [new TextRun({ text: parsed.data.title, bold: true, size: 32 })] }),
          ...parsed.data.content.split("\n").map((line) => new Paragraph({ text: line }))
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${parsed.data.title.replaceAll(" ", "-").toLowerCase()}.docx"`
    }
  });
}
