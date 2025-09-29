import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  // apiVersion: "2022-11-15",
});

type CartItem = {
  title: string;
  price: number;
  quantity?: number;
};

export async function POST(req: NextRequest) {
  try {
    const { items, email }: { items: CartItem[]; email: string } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map(
      (item) => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.title },
          unit_amount: Math.round(item.price * 100), // Stripe expects cents
        },
        quantity: item.quantity ?? 1,
      })
    );

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      customer_email: email,
      success_url: "http://localhost:3000/success",
      cancel_url: "http://localhost:3000/cancel",
    });

    return NextResponse.json({ sessionId: session.id });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Stripe session creation error:", err.message);
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
    console.error("Stripe session creation error: Unknown");
    return NextResponse.json({ error: "Unknown error" }, { status: 500 });
  }
}
