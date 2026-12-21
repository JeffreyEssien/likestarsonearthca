import { NextResponse } from "next/server";
import { makeId, mutateDb } from "@/server/db/store";
import { sendEmail } from "@/server/services/mailer";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      topic?: string;
      name?: string;
      participantName?: string;
      email?: string;
      phone?: string;
      message?: string;
    };

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const record = await mutateDb((db) => {
      const created = {
        id: makeId("msg"),
        topic: body.topic?.trim() || "General Inquiry",
        name: body.name!.trim(),
        participantName: body.participantName?.trim() || undefined,
        email: body.email!.trim().toLowerCase(),
        phone: body.phone?.trim() || undefined,
        message: body.message!.trim(),
        createdAt: new Date().toISOString(),
      };
      db.contactMessages.unshift(created);
      return created;
    });

    await sendEmail({
      to: "hello@likestarsonearth.ca",
      subject: `[Contact · ${record.topic}] from ${record.name}`,
      body: `From: ${record.name} <${record.email}>${record.phone ? ` · ${record.phone}` : ""}\nSTAR: ${record.participantName || "N/A"}\n\n${record.message}`,
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to send message." }, { status: 400 });
  }
}
