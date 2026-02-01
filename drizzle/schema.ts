import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  json,
  longtext,
  unique,
  index,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow and member profiles.
 */
export const users = mysqlTable(
  "users",
  {
    id: int("id").autoincrement().primaryKey(),
    openId: varchar("openId", { length: 64 }).notNull().unique(),
    email: varchar("email", { length: 320 }).unique(),
    phone: varchar("phone", { length: 20 }).unique(),
    firstName: text("firstName"),
    lastName: text("lastName"),
    profilePictureUrl: text("profilePictureUrl"),
    role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
    kycStatus: mysqlEnum("kycStatus", ["pending", "submitted", "verified", "rejected"]).default("pending"),
    accountStatus: mysqlEnum("accountStatus", ["active", "suspended", "deactivated"]).default("active"),
    loginMethod: varchar("loginMethod", { length: 64 }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
  },
  (table) => ({
    emailIdx: index("email_idx").on(table.email),
    phoneIdx: index("phone_idx").on(table.phone),
  })
);

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * User profile details (extended user information)
 */
export const userProfiles = mysqlTable("user_profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  dateOfBirth: timestamp("dateOfBirth"),
  gender: mysqlEnum("gender", ["male", "female", "other"]),
  nationality: varchar("nationality", { length: 100 }),
  address: text("address"),
  city: varchar("city", { length: 100 }),
  state: varchar("state", { length: 100 }),
  zipCode: varchar("zipCode", { length: 20 }),
  employmentStatus: mysqlEnum("employmentStatus", ["employed", "self-employed", "unemployed", "student"]),
  employerName: varchar("employerName", { length: 255 }),
  employerPhone: varchar("employerPhone", { length: 20 }),
  monthlyIncome: decimal("monthlyIncome", { precision: 12, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = typeof userProfiles.$inferInsert;

/**
 * KYC documents storage
 */
export const kycDocuments = mysqlTable(
  "kyc_documents",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    documentType: mysqlEnum("documentType", ["id", "selfie", "bank_statement", "proof_of_address"]).notNull(),
    documentUrl: text("documentUrl").notNull(),
    documentKey: text("documentKey").notNull(),
    status: mysqlEnum("status", ["pending", "verified", "rejected"]).default("pending"),
    rejectionReason: text("rejectionReason"),
    submittedAt: timestamp("submittedAt").defaultNow().notNull(),
    verifiedAt: timestamp("verifiedAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("kyc_userId_idx").on(table.userId),
  })
);

export type KycDocument = typeof kycDocuments.$inferSelect;
export type InsertKycDocument = typeof kycDocuments.$inferInsert;

/**
 * Wallet management
 */
export const wallets = mysqlTable(
  "wallets",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull().unique(),
    balance: decimal("balance", { precision: 12, scale: 2 }).default("0"),
    totalContributions: decimal("totalContributions", { precision: 12, scale: 2 }).default("0"),
    totalWithdrawals: decimal("totalWithdrawals", { precision: 12, scale: 2 }).default("0"),
    totalLoans: decimal("totalLoans", { precision: 12, scale: 2 }).default("0"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("wallet_userId_idx").on(table.userId),
  })
);

export type Wallet = typeof wallets.$inferSelect;
export type InsertWallet = typeof wallets.$inferInsert;

/**
 * Transaction history
 */
export const transactions = mysqlTable(
  "transactions",
  {
    id: int("id").autoincrement().primaryKey(),
    walletId: int("walletId").notNull(),
    userId: int("userId").notNull(),
    type: mysqlEnum("type", ["deposit", "withdrawal", "loan_disbursement", "loan_repayment", "contribution", "investment", "referral_bonus"]).notNull(),
    amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
    description: text("description"),
    status: mysqlEnum("status", ["pending", "completed", "failed"]).default("pending"),
    reference: varchar("reference", { length: 100 }).unique(),
    metadata: json("metadata"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    walletIdIdx: index("transaction_walletId_idx").on(table.walletId),
    userIdIdx: index("transaction_userId_idx").on(table.userId),
    createdAtIdx: index("transaction_createdAt_idx").on(table.createdAt),
  })
);

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;

/**
 * Loan applications
 */
export const loans = mysqlTable(
  "loans",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
    interestRate: decimal("interestRate", { precision: 5, scale: 2 }).default("0"),
    duration: int("duration").notNull(), // in months
    purpose: text("purpose"),
    status: mysqlEnum("status", ["draft", "submitted", "under_review", "approved", "rejected", "disbursed", "completed", "defaulted"]).default("draft"),
    approvalDate: timestamp("approvalDate"),
    disbursementDate: timestamp("disbursementDate"),
    dueDate: timestamp("dueDate"),
    repaidAmount: decimal("repaidAmount", { precision: 12, scale: 2 }).default("0"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("loan_userId_idx").on(table.userId),
    statusIdx: index("loan_status_idx").on(table.status),
  })
);

export type Loan = typeof loans.$inferSelect;
export type InsertLoan = typeof loans.$inferInsert;

/**
 * Guarantor requests and verification
 */
export const guarantors = mysqlTable(
  "guarantors",
  {
    id: int("id").autoincrement().primaryKey(),
    loanId: int("loanId").notNull(),
    borrowerId: int("borrowerId").notNull(),
    guarantorId: int("guarantorId"),
    qrCode: text("qrCode"),
    status: mysqlEnum("status", ["pending", "accepted", "rejected", "verified"]).default("pending"),
    acceptedAt: timestamp("acceptedAt"),
    rejectedAt: timestamp("rejectedAt"),
    rejectionReason: text("rejectionReason"),
    verifiedAt: timestamp("verifiedAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    loanIdIdx: index("guarantor_loanId_idx").on(table.loanId),
    borrowerIdIdx: index("guarantor_borrowerId_idx").on(table.borrowerId),
    guarantorIdIdx: index("guarantor_guarantorId_idx").on(table.guarantorId),
    statusIdx: index("guarantor_status_idx").on(table.status),
  })
);

export type Guarantor = typeof guarantors.$inferSelect;
export type InsertGuarantor = typeof guarantors.$inferInsert;

/**
 * Rollover requests
 */
export const rollovers = mysqlTable(
  "rollovers",
  {
    id: int("id").autoincrement().primaryKey(),
    loanId: int("loanId").notNull(),
    userId: int("userId").notNull(),
    newAmount: decimal("newAmount", { precision: 12, scale: 2 }).notNull(),
    newDuration: int("newDuration").notNull(), // in months
    reason: text("reason"),
    status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending"),
    approvedAt: timestamp("approvedAt"),
    rejectedAt: timestamp("rejectedAt"),
    rejectionReason: text("rejectionReason"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    loanIdIdx: index("rollover_loanId_idx").on(table.loanId),
    userIdIdx: index("rollover_userId_idx").on(table.userId),
  })
);

export type Rollover = typeof rollovers.$inferSelect;
export type InsertRollover = typeof rollovers.$inferInsert;

/**
 * Investment pools
 */
export const investmentPools = mysqlTable(
  "investment_pools",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    targetAmount: decimal("targetAmount", { precision: 12, scale: 2 }).notNull(),
    currentAmount: decimal("currentAmount", { precision: 12, scale: 2 }).default("0"),
    expectedReturn: decimal("expectedReturn", { precision: 5, scale: 2 }).default("0"),
    duration: int("duration").notNull(), // in months
    status: mysqlEnum("status", ["open", "closed", "completed"]).default("open"),
    startDate: timestamp("startDate"),
    endDate: timestamp("endDate"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  }
);

export type InvestmentPool = typeof investmentPools.$inferSelect;
export type InsertInvestmentPool = typeof investmentPools.$inferInsert;

/**
 * Member investments in pools
 */
export const investments = mysqlTable(
  "investments",
  {
    id: int("id").autoincrement().primaryKey(),
    poolId: int("poolId").notNull(),
    userId: int("userId").notNull(),
    amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
    expectedReturn: decimal("expectedReturn", { precision: 12, scale: 2 }).default("0"),
    status: mysqlEnum("status", ["active", "completed", "withdrawn"]).default("active"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    poolIdIdx: index("investment_poolId_idx").on(table.poolId),
    userIdIdx: index("investment_userId_idx").on(table.userId),
  })
);

export type Investment = typeof investments.$inferSelect;
export type InsertInvestment = typeof investments.$inferInsert;

/**
 * Referral system
 */
export const referrals = mysqlTable(
  "referrals",
  {
    id: int("id").autoincrement().primaryKey(),
    referrerId: int("referrerId").notNull(),
    refereeId: int("refereeId"),
    referralCode: varchar("referralCode", { length: 50 }).unique().notNull(),
    status: mysqlEnum("status", ["pending", "completed", "cancelled"]).default("pending"),
    bonusAmount: decimal("bonusAmount", { precision: 12, scale: 2 }).default("0"),
    bonusAwarded: boolean("bonusAwarded").default(false),
    bonusAwardedAt: timestamp("bonusAwardedAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    referrerIdIdx: index("referral_referrerId_idx").on(table.referrerId),
    refereeIdIdx: index("referral_refereeId_idx").on(table.refereeId),
    referralCodeIdx: index("referral_code_idx").on(table.referralCode),
  })
);

export type Referral = typeof referrals.$inferSelect;
export type InsertReferral = typeof referrals.$inferInsert;

/**
 * Support tickets
 */
export const supportTickets = mysqlTable(
  "support_tickets",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    subject: varchar("subject", { length: 255 }).notNull(),
    description: text("description").notNull(),
    category: mysqlEnum("category", ["general", "loan", "wallet", "kyc", "technical", "other"]).default("general"),
    priority: mysqlEnum("priority", ["low", "medium", "high", "urgent"]).default("medium"),
    status: mysqlEnum("status", ["open", "in_progress", "resolved", "closed"]).default("open"),
    assignedTo: int("assignedTo"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    resolvedAt: timestamp("resolvedAt"),
  },
  (table) => ({
    userIdIdx: index("ticket_userId_idx").on(table.userId),
    statusIdx: index("ticket_status_idx").on(table.status),
  })
);

export type SupportTicket = typeof supportTickets.$inferSelect;
export type InsertSupportTicket = typeof supportTickets.$inferInsert;

/**
 * Ticket messages
 */
export const ticketMessages = mysqlTable(
  "ticket_messages",
  {
    id: int("id").autoincrement().primaryKey(),
    ticketId: int("ticketId").notNull(),
    userId: int("userId").notNull(),
    message: longtext("message").notNull(),
    isInternal: boolean("isInternal").default(false),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    ticketIdIdx: index("message_ticketId_idx").on(table.ticketId),
    userIdIdx: index("message_userId_idx").on(table.userId),
  })
);

export type TicketMessage = typeof ticketMessages.$inferSelect;
export type InsertTicketMessage = typeof ticketMessages.$inferInsert;

/**
 * Ticket attachments
 */
export const ticketAttachments = mysqlTable(
  "ticket_attachments",
  {
    id: int("id").autoincrement().primaryKey(),
    messageId: int("messageId").notNull(),
    fileName: varchar("fileName", { length: 255 }).notNull(),
    fileUrl: text("fileUrl").notNull(),
    fileKey: text("fileKey").notNull(),
    fileSize: int("fileSize"),
    mimeType: varchar("mimeType", { length: 100 }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    messageIdIdx: index("attachment_messageId_idx").on(table.messageId),
  })
);

export type TicketAttachment = typeof ticketAttachments.$inferSelect;
export type InsertTicketAttachment = typeof ticketAttachments.$inferInsert;

/**
 * Notifications
 */
export const notifications = mysqlTable(
  "notifications",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    type: mysqlEnum("type", ["loan_status", "wallet_update", "guarantor_request", "referral_bonus", "kyc_update", "system_alert", "ticket_update"]).notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    message: text("message").notNull(),
    data: json("data"),
    read: boolean("read").default(false),
    readAt: timestamp("readAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("notification_userId_idx").on(table.userId),
    readIdx: index("notification_read_idx").on(table.read),
  })
);

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Audit log for tracking system actions
 */
export const auditLogs = mysqlTable(
  "audit_logs",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId"),
    action: varchar("action", { length: 255 }).notNull(),
    entityType: varchar("entityType", { length: 100 }),
    entityId: int("entityId"),
    changes: json("changes"),
    ipAddress: varchar("ipAddress", { length: 45 }),
    userAgent: text("userAgent"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("audit_userId_idx").on(table.userId),
    createdAtIdx: index("audit_createdAt_idx").on(table.createdAt),
  })
);

export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = typeof auditLogs.$inferInsert;
