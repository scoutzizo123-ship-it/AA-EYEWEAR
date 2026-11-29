import { z } from "zod";
import { defaultSettings, sampleProducts, type Product, type StoreSettings } from "@shared/catalog";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { createOrder, listOrderRows, listProductRows, listSettingsRows } from "./db";

function fromRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    price: Number(row.price),
    compareAt: row.compareAt == null ? undefined : Number(row.compareAt),
    description: String(row.description),
    colors: JSON.parse(String(row.colors || "[]")),
    stock: Number(row.stock),
    category: String(row.category),
    tags: JSON.parse(String(row.tags || "[]")),
    images: JSON.parse(String(row.images || "[]")),
    featured: Boolean(row.featured),
    newArrival: Boolean(row.newArrival),
    bestSeller: Boolean(row.bestSeller),
    available: Boolean(row.available),
  };
}

function settingsFromRows(rows: Array<{ key: string; value: string }>): StoreSettings {
  const settings = { ...defaultSettings };
  for (const row of rows) {
    if (row.key === "whatsappNumber") settings.whatsappNumber = row.value;
    if (row.key === "instagramUrl") settings.instagramUrl = row.value;
    if (row.key === "deliveryFee") settings.deliveryFee = Number(row.value);
    if (row.key === "freeDeliveryThreshold") settings.freeDeliveryThreshold = Number(row.value);
    if (row.key === "deliveryAreas") settings.deliveryAreas = JSON.parse(row.value);
    if (row.key === "storeEmail") settings.storeEmail = row.value;
  }
  return settings;
}

const orderInput = z.object({
  customerName: z.string().min(2).max(160),
  phone: z.string().min(8).max(32),
  city: z.string().min(2).max(100),
  address: z.string().min(5).max(1000),
  instructions: z.string().max(1000).optional(),
  subtotal: z.number().int().nonnegative(),
  deliveryFee: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
  items: z.array(z.object({ id: z.string(), name: z.string(), quantity: z.number().int().positive(), price: z.number().int().nonnegative() })).min(1),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  catalog: router({
    list: publicProcedure.query(async () => {
      const rows = await listProductRows();
      return rows.length ? rows.map(row => fromRow(row as unknown as Record<string, unknown>)) : sampleProducts;
    }),
    settings: publicProcedure.query(async () => settingsFromRows(await listSettingsRows())),
  }),
  orders: router({
    create: publicProcedure.input(orderInput).mutation(async ({ input }) => {
      const id = `AA-${Date.now().toString(36).toUpperCase()}`;
      await createOrder({
        id,
        customerName: input.customerName,
        phone: input.phone,
        city: input.city,
        address: input.address,
        instructions: input.instructions ?? null,
        subtotal: input.subtotal,
        deliveryFee: input.deliveryFee,
        total: input.total,
        paymentMethod: "cash_on_delivery",
        status: "Pending",
        items: JSON.stringify(input.items),
      });
      return { id };
    }),
  }),
  admin: router({
    orders: adminProcedure.query(async () => listOrderRows()),
  }),
});

export type AppRouter = typeof appRouter;
