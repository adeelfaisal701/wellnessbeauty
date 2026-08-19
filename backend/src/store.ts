import type { Order, Product } from "./types/domain";
import { ObjectId } from "mongodb";
import { getDatabase, ordersCollectionName } from "./db";

type OrderDocument = Omit<Order, "id"> & { _id: ObjectId };

const getOrdersCollection = async () => {
  const database = await getDatabase();
  return database.collection<OrderDocument>(ordersCollectionName);
};

const toOrder = ({ _id, ...order }: OrderDocument): Order => ({
  ...order,
  id: _id.toHexString(),
});

let product: Product = {
  id: "glow-serum-001",
  name: "Wellness Glow Serum",
  tagline: "Radiance Redefined, Naturally.",
  description:
    "A luxuriously lightweight vitamin C & hyaluronic acid serum crafted for South Asian skin. Brightens, hydrates, and evens out your complexion in just 14 days. Dermatologist-tested, paraben-free, and made with 97% natural ingredients.",
  price: 3499,
  originalPrice: 5999,
  stock: 50,
  rating: 4.9,
  reviews: 2847,
  badge: "Best Seller",
  ingredients: [
    "Vitamin C (Ascorbic Acid) 15%",
    "Hyaluronic Acid",
    "Niacinamide 5%",
    "Rose Hip Oil",
    "Squalane",
    "Green Tea Extract",
    "Aloe Vera",
  ],
  benefits: [
    "Brightens dull skin in 14 days",
    "Deep hydration for 48 hours",
    "Fades dark spots & pigmentation",
    "Reduces fine lines",
    "Evens skin tone",
    "Non-greasy, fast absorbing",
  ],
  howToUse:
    "Apply 3–4 drops on cleansed face morning and evening. Gently pat until absorbed. Follow with moisturizer and SPF in the morning.",
  isActive: true,
  updatedAt: new Date().toISOString(),
};

export const getProduct = (): Product => product;

export const updateProduct = (data: Partial<Product>): Product => {
  product = { ...product, ...data, updatedAt: new Date().toISOString() };
  return product;
};

export const getOrders = async (): Promise<Order[]> => {
  const collection = await getOrdersCollection();
  const documents = await collection.find().sort({ createdAt: -1 }).toArray();
  return documents.map(toOrder);
};

export const addOrder = async (
  data: Omit<Order, "id" | "status" | "createdAt">
): Promise<Order> => {
  const order: Omit<Order, "id"> = {
    ...data,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  const collection = await getOrdersCollection();
  const result = await collection.insertOne({
    ...order,
    _id: new ObjectId(),
  });
  return toOrder({ ...order, _id: result.insertedId });
};

export const updateOrderStatus = (
  id: string,
  status: Order["status"]
): Promise<Order | null> => {
  if (!ObjectId.isValid(id)) return Promise.resolve(null);
  return getOrdersCollection().then(async (collection) => {
    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { status } },
      { returnDocument: "after" }
    );
    return result ? toOrder(result) : null;
  });
};

export const deleteOrder = async (id: string): Promise<boolean> => {
  if (!ObjectId.isValid(id)) return false;
  const collection = await getOrdersCollection();
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount === 1;
};

export const getStats = async () => {
  const orders = await getOrders();
  const total = orders.length;
  const revenue = orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + order.totalPrice, 0);
  const pending = orders.filter((order) => order.status === "pending").length;
  const delivered = orders.filter((order) => order.status === "delivered").length;
  return { total, revenue, pending, delivered };
};
