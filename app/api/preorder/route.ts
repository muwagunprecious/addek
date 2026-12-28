import { NextResponse } from "next/server";
import {
  SPEAKER_COLORS,
  SPEAKER_SIZES,
  NIGERIAN_STATES,
} from "@/lib/speakers";

interface PreOrderPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  houseAddress?: string;
  state?: string;
  deliveryNotes?: string;
  sizeId?: string;
  colorId?: string;
  quantity?: number;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as PreOrderPayload;

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const houseAddress = body.houseAddress?.trim() ?? "";
    const state = body.state?.trim() ?? "";
    const deliveryNotes = body.deliveryNotes?.trim() ?? "";
    const quantity = Number(body.quantity ?? 1);

    const size = SPEAKER_SIZES.find((s) => s.id === body.sizeId);
    const color = SPEAKER_COLORS.find((c) => c.id === body.colorId);

    if (!size || !color) {
      return NextResponse.json(
        { error: "Please select a valid speaker size and color." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return NextResponse.json(
        { error: "Quantity must be between 1 and 10." },
        { status: 400 }
      );
    }

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (phone.length < 7 || phone.length > 24) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (houseAddress.length < 5 || houseAddress.length > 260) {
      return NextResponse.json(
        { error: "Please enter your full house address." },
        { status: 400 }
      );
    }

    if (!NIGERIAN_STATES.includes(state)) {
      return NextResponse.json(
        { error: "Please select your state." },
        { status: 400 }
      );
    }

    const totalNgn = size.priceNgn * quantity;
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const orderRef = `ADK-2026-${randomCode}`;

    console.info("[ADDEK Pre-Order]", {
      orderRef,
      fullName,
      email,
      phone,
      houseAddress,
      state,
      size: size.name,
      color: color.name,
      quantity,
      totalNgn,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        order: {
          orderRef,
          fullName,
          email,
          phone,
          houseAddress,
          state,
          deliveryNotes,
          sizeId: size.id,
          sizeName: size.name,
          colorId: color.id,
          colorName: color.name,
          image: color.image,
          quantity,
          totalNgn,
          createdAt: new Date().toISOString(),
          status: "Pre-Order Reserved",
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your pre-order right now. Please try again." },
      { status: 500 }
    );
  }
}
