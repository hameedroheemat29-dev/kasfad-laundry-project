import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { bookingSchema, makeReference } from "@/lib/booking-schema";
import { estimateTotal } from "@/lib/site";
import { getSupabase } from "@/lib/supabase";

type PersistTarget = "supabase" | "local" | "none";

const isNetworkError = (message: string) =>
  /fetch failed|enotfound|econnrefused|etimedout|getaddrinfo|network|aborterror/i.test(message);

/**
 * Last-resort fallback so a booking is never lost when the database is
 * unreachable from the current environment (offline dev, restricted sandbox).
 * Files land in `.data/bookings.jsonl`, which is git-ignored.
 */
async function saveLocally(record: Record<string, unknown>): Promise<boolean> {
  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "bookings.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
    return true;
  } catch (error) {
    console.error("[kasfad] Local booking fallback failed:", error);
    return false;
  }
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "We couldn't read that request." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const booking = parsed.data;
  const reference = makeReference();
  const estimate = estimateTotal({
    service: booking.service,
    loadSize: booking.loadSize,
    deliveryOption: booking.deliveryOption,
  });

  const record = {
    reference,
    full_name: booking.fullName,
    phone: booking.phone,
    email: booking.email,
    address: booking.address,
    area: booking.area,
    service: booking.service,
    load_size: booking.loadSize,
    pickup_date: booking.pickupDate,
    time_slot: booking.timeSlot,
    delivery_option: booking.deliveryOption,
    notes: booking.notes?.length ? booking.notes : null,
    estimated_total: estimate?.total ?? 0,
    status: "pending" as const,
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabase();
  let persisted: PersistTarget = "none";

  if (!supabase) {
    console.warn("[kasfad] Supabase is not configured — saving booking locally.");
    persisted = (await saveLocally(record)) ? "local" : "none";
  } else {
    const { error } = await supabase.from("bookings").insert(record);

    if (!error) {
      persisted = "supabase";
    } else if (isNetworkError(error.message)) {
      // Database unreachable from this environment — keep the booking locally
      // so the customer still gets a reference instead of an error.
      console.warn("[kasfad] Supabase unreachable, saving locally:", error.message);
      persisted = (await saveLocally(record)) ? "local" : "none";
    } else {
      console.error("[kasfad] Failed to save booking:", error.message);
      return NextResponse.json(
        {
          error:
            "We couldn't save your booking right now. Please call or WhatsApp us and we'll sort it out.",
        },
        { status: 500 },
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      reference,
      estimate: estimate?.total ?? null,
      persisted,
    },
    { status: 201 },
  );
}
