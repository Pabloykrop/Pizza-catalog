import { db } from "@/db";
import { products } from "@/db/schema";
import { sql } from "drizzle-orm";

export async function getProducts(page = 1, pageSize = 6) {
  const offset = (page - 1) * pageSize;

  const data = await db
    .select()
    .from(products)
    .limit(pageSize)
    .offset(offset)
    .orderBy(products.id);

  const totalResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(products);

  const total = totalResult[0]?.count ?? 0;

  return {
    data,
    totalPages: Math.ceil(total / pageSize),
  };
}