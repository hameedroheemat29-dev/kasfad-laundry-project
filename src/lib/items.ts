import { priceList, type PriceItem } from "./site";

/**
 * Prices for the calculator and the booking form.
 *
 * Every figure here comes from the Kasfad price sheet: each garment uses its
 * own line in the sheet, and the "wash only" / "iron only" care levels use the
 * sheet's Additional Services rates (₦200 and ₦300). Nothing is rounded or
 * invented; the final bill is still confirmed at pickup.
 */

export const careOptions = [
  {
    value: "wash-iron",
    label: "Wash & iron",
    /** null = use the item's own price from the sheet */
    rate: null as number | null,
    hint: "Full service — washed, dried and pressed",
  },
  {
    value: "dry-clean",
    label: "Dry clean",
    rate: null as number | null,
    hint: "Solvent clean for suits, native wear and delicates",
  },
  {
    value: "wash-only",
    label: "Wash only",
    rate: 200,
    hint: "From ₦200 per item — washed, dried and folded",
  },
  {
    value: "iron-only",
    label: "Iron only",
    rate: 300,
    hint: "From ₦300 per item — pressed and returned on hangers",
  },
] as const;

export type CareValue = (typeof careOptions)[number]["value"];

export const careByValue = (value: CareValue) =>
  careOptions.find((option) => option.value === value) ?? careOptions[0];

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export type Garment = {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: number;
  priceText?: PriceItem["priceText"];
};

/** Every priced line on the sheet; "Exclusive" items stay quote-only. */
export const garments: Garment[] = priceList.flatMap((category) =>
  category.items
    .filter((item): item is PriceItem & { price: number } => item.price !== null)
    .map((item) => ({
      id: slug(`${category.id}-${item.name}`),
      name: item.name,
      category: category.title,
      categoryId: category.id,
      price: item.price,
      priceText: item.priceText,
    })),
);

export const garmentById = (id: string) => garments.find((garment) => garment.id === id);

/** Garments grouped the same way the price sheet groups them. */
export const garmentGroups = priceList
  .map((category) => ({
    id: category.id,
    title: category.title,
    items: garments.filter((garment) => garment.categoryId === category.id),
  }))
  .filter((group) => group.items.length > 0);

export type LoadItem = {
  /** local row id, only used for React keys */
  key: string;
  garmentId: string;
  care: CareValue;
  qty: number;
};

export const unitPriceFor = (garment: Garment, care: CareValue) => {
  const rate = careByValue(care).rate;
  return rate ?? garment.price;
};

export type LoadLine = {
  key: string;
  garment: Garment;
  care: CareValue;
  careLabel: string;
  qty: number;
  unitPrice: number;
  subtotal: number;
};

export type LoadTotals = {
  lines: LoadLine[];
  itemCount: number;
  itemsTotal: number;
  expressFee: number;
  deliveryFee: number;
  total: number;
};

export function calculateLoad(
  items: LoadItem[],
  options: { express?: boolean; deliveryFee: number },
): LoadTotals {
  const lines: LoadLine[] = [];

  for (const item of items) {
    const garment = garmentById(item.garmentId);
    if (!garment) continue;
    const qty = Math.max(1, Math.min(200, Math.trunc(item.qty) || 1));
    const unitPrice = unitPriceFor(garment, item.care);
    lines.push({
      key: item.key,
      garment,
      care: item.care,
      careLabel: careByValue(item.care).label,
      qty,
      unitPrice,
      subtotal: unitPrice * qty,
    });
  }

  const itemsTotal = lines.reduce((sum, line) => sum + line.subtotal, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);
  const expressFee = options.express ? Math.round(itemsTotal * 0.5) : 0;
  const deliveryFee = options.deliveryFee;

  return {
    lines,
    itemCount,
    itemsTotal,
    expressFee,
    deliveryFee,
    total: itemsTotal + expressFee + deliveryFee,
  };
}
