import { NextRequest, NextResponse } from 'next/server';

interface ConsultationRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  pillar: string;
  solutionFocus: string;
  deliveryMode: string;
  notes: string;
  submittedAt: string;
}

const consultations: ConsultationRequest[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, pillar, solutionFocus, deliveryMode, notes } = body ?? {};

    if (typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Please enter your name or organization.' },
        { status: 400 }
      );
    }

    if (typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail) || normalizedEmail.length > 160) {
      return NextResponse.json(
        { error: 'Enter a valid email address (e.g. name@company.com).' },
        { status: 400 }
      );
    }

    const allowedPillars = ['Smart for Business', 'Smart for Home', 'Smart for People'];
    const cleanPillar =
      typeof pillar === 'string' && allowedPillars.includes(pillar)
        ? pillar
        : 'Smart for Business';

    const allowedDelivery = ['On-Site Integration', 'Remote Architecture', 'Hybrid Deployment'];
    const cleanDelivery =
      typeof deliveryMode === 'string' && allowedDelivery.includes(deliveryMode)
        ? deliveryMode
        : 'On-Site Integration';

    const entry: ConsultationRequest = {
      id: `sss_${Date.now().toString(36)}`,
      name: name.trim().slice(0, 120),
      email: normalizedEmail,
      phone: typeof phone === 'string' ? phone.trim().slice(0, 40) : '',
      pillar: cleanPillar,
      solutionFocus:
        typeof solutionFocus === 'string' && solutionFocus.trim()
          ? solutionFocus.trim().slice(0, 120)
          : 'Full Ecosystem Integration',
      deliveryMode: cleanDelivery,
      notes: typeof notes === 'string' ? notes.trim().slice(0, 1000) : '',
      submittedAt: new Date().toISOString(),
    };

    consultations.push(entry);

    return NextResponse.json(
      {
        ok: true,
        referenceId: entry.id,
        message: `Consultation logged (${entry.id}). Our integration team will reach out to ${entry.email} within one business day.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
