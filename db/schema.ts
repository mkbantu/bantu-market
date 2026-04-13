import { pgTable, text, timestamp, boolean, integer, decimal, pgEnum } from 'drizzle-orm/pg-core'

// ── Enums ────────────────────────────────────────────────────────────────
export const userRoleEnum = pgEnum('user_role', ['customer', 'seller', 'market_admin', 'super_admin'])
export const orderStatusEnum = pgEnum('order_status', ['pending', 'paid', 'processing', 'delivered', 'cancelled'])

// ── Markets ──────────────────────────────────────────────────────────────
export const markets = pgTable('markets', {
  id:          text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  name:        text('name').notNull(),
  slug:        text('slug').notNull().unique(),
  description: text('description'),
  location:    text('location').notNull(),
  city:        text('city').notNull(),
  country:     text('country').notNull().default('Rwanda'),
  imageUrl:    text('image_url'),
  totalStalls: integer('total_stalls'),
  isActive:    boolean('is_active').notNull().default(true),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
  updatedAt:   timestamp('updated_at').notNull().defaultNow(),
})

// ── Users ────────────────────────────────────────────────────────────────
export const users = pgTable('users', {
  id:        text('id').primaryKey(),           // Clerk user ID
  email:     text('email').notNull().unique(),
  firstName: text('first_name'),
  lastName:  text('last_name'),
  phone:     text('phone'),
  role:      userRoleEnum('role').notNull().default('customer'),
  marketId:  text('market_id').references(() => markets.id), // for sellers & market admins
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

// ── Sellers ──────────────────────────────────────────────────────────────
export const sellers = pgTable('sellers', {
  id:          text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId:      text('user_id').notNull().references(() => users.id),
  marketId:    text('market_id').notNull().references(() => markets.id),
  stallNumber: text('stall_number'),
  shopName:    text('shop_name').notNull(),
  description: text('description'),
  logoUrl:     text('logo_url'),
  phone:       text('phone'),
  isApproved:  boolean('is_approved').notNull().default(false),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
  updatedAt:   timestamp('updated_at').notNull().defaultNow(),
})

// ── Products ─────────────────────────────────────────────────────────────
export const products = pgTable('products', {
  id:          text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  sellerId:    text('seller_id').notNull().references(() => sellers.id),
  marketId:    text('market_id').notNull().references(() => markets.id),
  name:        text('name').notNull(),
  description: text('description'),
  price:       decimal('price', { precision: 10, scale: 2 }).notNull(),
  imageUrl:    text('image_url'),
  category:    text('category'),
  stock:       integer('stock').notNull().default(0),
  isAvailable: boolean('is_available').notNull().default(true),
  createdAt:   timestamp('created_at').notNull().defaultNow(),
  updatedAt:   timestamp('updated_at').notNull().defaultNow(),
})

// ── Orders ───────────────────────────────────────────────────────────────
export const orders = pgTable('orders', {
  id:            text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  customerId:    text('customer_id').references(() => users.id),
  sellerId:      text('seller_id').notNull().references(() => sellers.id),
  productId:     text('product_id').notNull().references(() => products.id),
  marketId:      text('market_id').notNull().references(() => markets.id),
  quantity:      integer('quantity').notNull().default(1),
  totalAmount:   decimal('total_amount', { precision: 10, scale: 2 }).notNull(),
  status:        orderStatusEnum('status').notNull().default('pending'),
  customerPhone: text('customer_phone'),
  momoReference: text('momo_reference'),
  createdAt:     timestamp('created_at').notNull().defaultNow(),
  updatedAt:     timestamp('updated_at').notNull().defaultNow(),
})
