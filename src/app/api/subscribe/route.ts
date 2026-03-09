import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { subscribeSchema } from '@/lib/schemas/subscribe';
import { rateLimit } from '@/lib/utils/rate-limit';

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { success: false, message: 'Muitas tentativas. Aguarde um minuto.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: 'Corpo da requisição inválido' },
      { status: 400 }
    );
  }

  const result = subscribeSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { success: false, message: 'Email inválido' },
      { status: 400 }
    );
  }

  const { email, source } = result.data;

  try {
    const resend = getResend();
    await resend.contacts.create({
      email,
      audienceId: process.env.RESEND_AUDIENCE_ID!,
      unsubscribed: false,
    });

    await resend.emails.send({
      from: 'Curso de Fotografia <noreply@cursofotografia.com.br>',
      to: email,
      subject: 'Bem-vindo à lista VIP!',
      html: `
        <h1>Você está na lista!</h1>
        <p>Obrigado por se inscrever. Você será o primeiro a saber quando o curso estiver disponível.</p>
        <p>Fonte: ${source}</p>
      `,
    });

    return NextResponse.json(
      { success: true, message: 'Inscrito com sucesso!' },
      { status: 201 }
    );
  } catch (error: unknown) {
    const err = error as { statusCode?: number; message?: string };
    if (err.statusCode === 409 || err.message?.includes('already exists')) {
      return NextResponse.json(
        { success: false, message: 'Este email já está cadastrado' },
        { status: 409 }
      );
    }

    console.error('Subscribe error:', error);
    return NextResponse.json(
      { success: false, message: 'Erro interno, tente novamente' },
      { status: 500 }
    );
  }
}
