import { eq, and, desc, lte, gte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  wallets,
  transactions,
  loans,
  guarantors,
  rollovers,
  investments,
  referrals,
  supportTickets,
  ticketMessages,
  kycDocuments,
  notifications,
  userProfiles,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["firstName", "lastName", "email", "loginMethod", "phone"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field as keyof typeof user];
      if (value === undefined) return;
      const normalized = value ?? null;
      (values as any)[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Wallet queries
export async function getOrCreateWallet(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const existing = await db.select().from(wallets).where(eq(wallets.userId, userId)).limit(1);
  if (existing.length > 0) return existing[0];

  await db.insert(wallets).values({ userId });
  const result = await db.select().from(wallets).where(eq(wallets.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getWalletByUserId(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(wallets).where(eq(wallets.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// Transaction queries
export async function createTransaction(data: any) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(transactions).values(data);
  return result;
}

export async function getTransactionsByUserId(userId: number, limit = 50, offset = 0) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(transactions)
    .where(eq(transactions.userId, userId))
    .orderBy(desc(transactions.createdAt))
    .limit(limit)
    .offset(offset);
}

// Loan queries
export async function createLoan(data: any) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.insert(loans).values(data);
  return result;
}

export async function getLoansByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(loans)
    .where(eq(loans.userId, userId))
    .orderBy(desc(loans.createdAt));
}

export async function getLoanById(loanId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(loans).where(eq(loans.id, loanId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateLoanStatus(loanId: number, status: string) {
  const db = await getDb();
  if (!db) return null;

  await db.update(loans).set({ status: status as any }).where(eq(loans.id, loanId));
}

// Guarantor queries
export async function createGuarantor(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(guarantors).values(data);
}

export async function getGuarantorsByLoanId(loanId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(guarantors).where(eq(guarantors.loanId, loanId));
}

export async function getGuarantorById(guarantorId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(guarantors).where(eq(guarantors.id, guarantorId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateGuarantorStatus(guarantorId: number, status: string, data?: any) {
  const db = await getDb();
  if (!db) return null;

  const updateData: any = { status: status as any };
  if (data) Object.assign(updateData, data);

  await db.update(guarantors).set(updateData).where(eq(guarantors.id, guarantorId));
}

// Referral queries
export async function createReferral(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(referrals).values(data);
}

export async function getReferralsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(referrals).where(eq(referrals.referrerId, userId));
}

export async function getReferralByCode(code: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(referrals).where(eq(referrals.referralCode, code)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// Support ticket queries
export async function createSupportTicket(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(supportTickets).values(data);
}

export async function getTicketsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(supportTickets)
    .where(eq(supportTickets.userId, userId))
    .orderBy(desc(supportTickets.createdAt));
}

export async function getTicketById(ticketId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(supportTickets).where(eq(supportTickets.id, ticketId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateTicketStatus(ticketId: number, status: string) {
  const db = await getDb();
  if (!db) return null;

  await db.update(supportTickets).set({ status: status as any }).where(eq(supportTickets.id, ticketId));
}

// Ticket message queries
export async function createTicketMessage(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(ticketMessages).values(data);
}

export async function getTicketMessages(ticketId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(ticketMessages)
    .where(eq(ticketMessages.ticketId, ticketId))
    .orderBy(desc(ticketMessages.createdAt));
}

// KYC queries
export async function createKycDocument(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(kycDocuments).values(data);
}

export async function getKycDocumentsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(kycDocuments).where(eq(kycDocuments.userId, userId));
}

// Notification queries
export async function createNotification(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(notifications).values(data);
}

export async function getNotificationsByUserId(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(limit);
}

export async function markNotificationAsRead(notificationId: number) {
  const db = await getDb();
  if (!db) return null;

  await db
    .update(notifications)
    .set({ read: true, readAt: new Date() })
    .where(eq(notifications.id, notificationId));
}

// Investment queries
export async function createInvestment(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(investments).values(data);
}

export async function getInvestmentsByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(investments).where(eq(investments.userId, userId));
}

// Rollover queries
export async function createRollover(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(rollovers).values(data);
}

export async function getRolloversByUserId(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(rollovers).where(eq(rollovers.userId, userId));
}

// User profile queries
export async function createUserProfile(data: any) {
  const db = await getDb();
  if (!db) return null;

  return await db.insert(userProfiles).values(data);
}

export async function getUserProfileByUserId(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateUserProfile(userId: number, data: any) {
  const db = await getDb();
  if (!db) return null;

  await db.update(userProfiles).set(data).where(eq(userProfiles.userId, userId));
}
