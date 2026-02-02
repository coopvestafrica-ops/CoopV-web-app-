import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { nanoid } from "nanoid";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    register: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          phone: z.string(),
          password: z.string().min(8),
          firstName: z.string(),
          lastName: z.string(),
          dateOfBirth: z.string(),
          gender: z.enum(["male", "female", "other"]),
          occupation: z.string(),
          employmentStatus: z.enum(["employed", "self_employed", "unemployed", "student", "retired"]),
          employerName: z.string().optional(),
          monthlyIncome: z.number().optional(),
          address: z.string(),
          city: z.string(),
          state: z.string(),
          zipCode: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        // TODO: Hash password and create user
        // TODO: Create user profile with employment details
        // TODO: Send verification email
        return {
          success: true,
          message: "Registration successful. Please verify your email.",
        };
      }),
  }),

  // User profile management
  user: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      const profile = await db.getUserProfileByUserId(ctx.user.id);
      return profile;
    }),

    updateProfile: protectedProcedure
      .input(
        z.object({
          firstName: z.string().optional(),
          lastName: z.string().optional(),
          dateOfBirth: z.date().optional(),
          gender: z.enum(["male", "female", "other"]).optional(),
          address: z.string().optional(),
          city: z.string().optional(),
          state: z.string().optional(),
          zipCode: z.string().optional(),
          employmentStatus: z.enum(["employed", "self-employed", "unemployed", "student"]).optional(),
          employerName: z.string().optional(),
          monthlyIncome: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const profile = await db.getUserProfileByUserId(ctx.user.id);

        if (profile) {
          await db.updateUserProfile(ctx.user.id, input);
        } else {
          await db.createUserProfile({ userId: ctx.user.id, ...input });
        }

        return { success: true };
      }),
  }),

  // Wallet management
  wallet: router({
    getBalance: protectedProcedure.query(async ({ ctx }) => {
      const wallet = await db.getWalletByUserId(ctx.user.id);
      return wallet || { balance: 0, totalContributions: 0, totalWithdrawals: 0 };
    }),

    getTransactionHistory: protectedProcedure
      .input(z.object({ limit: z.number().default(50), offset: z.number().default(0) }))
      .query(async ({ ctx, input }) => {
        return await db.getTransactionsByUserId(ctx.user.id, input.limit, input.offset);
      }),

    deposit: protectedProcedure
      .input(z.object({ amount: z.string(), description: z.string().optional() }))
      .mutation(async ({ ctx, input }) => {
        const wallet = await db.getOrCreateWallet(ctx.user.id);
        if (!wallet) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to create wallet" });

        const transaction = await db.createTransaction({
          walletId: wallet.id,
          userId: ctx.user.id,
          type: "deposit",
          amount: input.amount,
          description: input.description,
          status: "pending",
          reference: `DEP-${nanoid()}`,
        });

        return { success: true, transactionId: (transaction as any)?.insertId || 0 };
      }),

    withdraw: protectedProcedure
      .input(z.object({ amount: z.string(), description: z.string().optional() }))
      .mutation(async ({ ctx, input }) => {
        const wallet = await db.getWalletByUserId(ctx.user.id);
        if (!wallet) throw new TRPCError({ code: "NOT_FOUND", message: "Wallet not found" });

        const transaction = await db.createTransaction({
          walletId: wallet.id,
          userId: ctx.user.id,
          type: "withdrawal",
          amount: input.amount,
          description: input.description,
          status: "pending",
          reference: `WTH-${nanoid()}`,
        });

        return { success: true, transactionId: (transaction as any)?.insertId || 0 };
      }),
  }),

  // Loan management
  loan: router({
    applyLoan: protectedProcedure
      .input(
        z.object({
          amount: z.string(),
          duration: z.number(),
          purpose: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const loan = await db.createLoan({
          userId: ctx.user.id,
          amount: input.amount,
          duration: input.duration,
          purpose: input.purpose,
          status: "draft",
        });

        return { success: true, loanId: (loan as any)?.insertId || 0 };
      }),

    getLoans: protectedProcedure.query(async ({ ctx }) => {
      return await db.getLoansByUserId(ctx.user.id);
    }),

    getLoan: protectedProcedure.input(z.object({ loanId: z.number() })).query(async ({ input }) => {
      return await db.getLoanById(input.loanId);
    }),

    submitLoan: protectedProcedure
      .input(z.object({ loanId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const loan = await db.getLoanById(input.loanId);
        if (!loan || loan.userId !== ctx.user.id) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Unauthorized" });
        }

        await db.updateLoanStatus(input.loanId, "submitted");
        return { success: true };
      }),
  }),

  // Guarantor management
  guarantor: router({
    getGuarantorRequests: protectedProcedure.query(async ({ ctx }) => {
      // Get guarantor requests where user is the guarantor
      const loans = await db.getLoansByUserId(ctx.user.id);
      const guarantorRequests = [];

      for (const loan of loans) {
        const guarantors = await db.getGuarantorsByLoanId(loan.id);
        guarantorRequests.push(...guarantors);
      }

      return guarantorRequests;
    }),

    acceptGuarantorRequest: protectedProcedure
      .input(z.object({ guarantorId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const guarantor = await db.getGuarantorById(input.guarantorId);
        if (!guarantor) throw new TRPCError({ code: "NOT_FOUND", message: "Guarantor request not found" });

        await db.updateGuarantorStatus(input.guarantorId, "accepted", {
          guarantorId: ctx.user.id,
          acceptedAt: new Date(),
        });

        return { success: true };
      }),

    rejectGuarantorRequest: protectedProcedure
      .input(z.object({ guarantorId: z.number(), reason: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const guarantor = await db.getGuarantorById(input.guarantorId);
        if (!guarantor) throw new TRPCError({ code: "NOT_FOUND", message: "Guarantor request not found" });

        await db.updateGuarantorStatus(input.guarantorId, "rejected", {
          rejectedAt: new Date(),
          rejectionReason: input.reason,
        });

        return { success: true };
      }),
  }),

  // Investment management
  investment: router({
    getInvestments: protectedProcedure.query(async ({ ctx }) => {
      return await db.getInvestmentsByUserId(ctx.user.id);
    }),

    invest: protectedProcedure
      .input(z.object({ poolId: z.number(), amount: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const investment = await db.createInvestment({
          poolId: input.poolId,
          userId: ctx.user.id,
          amount: input.amount,
          status: "active",
        });

        return { success: true, investmentId: (investment as any)?.insertId || 0 };
      }),
  }),

  // Referral management
  referral: router({
    getReferrals: protectedProcedure.query(async ({ ctx }) => {
      return await db.getReferralsByUserId(ctx.user.id);
    }),

    generateReferralCode: protectedProcedure.mutation(async ({ ctx }) => {
      const code = `REF-${nanoid(8).toUpperCase()}`;

      const referral = await db.createReferral({
        referrerId: ctx.user.id,
        referralCode: code,
        status: "pending",
      });

      return { success: true, referralCode: code, referralId: (referral as any)?.insertId || 0 };
    }),

    getReferralStats: protectedProcedure.query(async ({ ctx }) => {
      const referrals = await db.getReferralsByUserId(ctx.user.id);
      const completed = referrals.filter((r) => r.status === "completed").length;
      const totalBonus = referrals.reduce((sum, r) => sum + (r.bonusAmount ? parseFloat(r.bonusAmount.toString()) : 0), 0);

      return {
        totalReferrals: referrals.length,
        completedReferrals: completed,
        totalBonus,
      };
    }),
  }),

  // Support tickets
  support: router({
    createTicket: protectedProcedure
      .input(
        z.object({
          subject: z.string(),
          description: z.string(),
          category: z.enum(["general", "loan", "wallet", "kyc", "technical", "other"]),
          priority: z.enum(["low", "medium", "high", "urgent"]).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const ticket = await db.createSupportTicket({
          userId: ctx.user.id,
          subject: input.subject,
          description: input.description,
          category: input.category,
          priority: input.priority || "medium",
          status: "open",
        });

        return { success: true, ticketId: (ticket as any)?.insertId || 0 };
      }),

    getTickets: protectedProcedure.query(async ({ ctx }) => {
      return await db.getTicketsByUserId(ctx.user.id);
    }),

    getTicket: protectedProcedure.input(z.object({ ticketId: z.number() })).query(async ({ ctx, input }) => {
      const ticket = await db.getTicketById(input.ticketId);
      if (!ticket || ticket.userId !== ctx.user.id) {
        throw new TRPCError({ code: "FORBIDDEN", message: "Unauthorized" });
      }

      const messages = await db.getTicketMessages(input.ticketId);
      return { ticket, messages };
    }),

    addMessage: protectedProcedure
      .input(z.object({ ticketId: z.number(), message: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const ticket = await db.getTicketById(input.ticketId);
        if (!ticket || ticket.userId !== ctx.user.id) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Unauthorized" });
        }

        const msg = await db.createTicketMessage({
          ticketId: input.ticketId,
          userId: ctx.user.id,
          message: input.message,
        });

        return { success: true, messageId: (msg as any)?.insertId || 0 };
      }),
  }),

  // KYC management
  kyc: router({
    getDocuments: protectedProcedure.query(async ({ ctx }) => {
      return await db.getKycDocumentsByUserId(ctx.user.id);
    }),

    uploadDocument: protectedProcedure
      .input(
        z.object({
          documentType: z.enum(["id", "selfie", "bank_statement", "proof_of_address"]),
          documentUrl: z.string(),
          documentKey: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const doc = await db.createKycDocument({
          userId: ctx.user.id,
          documentType: input.documentType,
          documentUrl: input.documentUrl,
          documentKey: input.documentKey,
          status: "pending",
        });

        return { success: true, documentId: (doc as any)?.insertId || 0 };
      }),
  }),

  // Rollover management
  rollover: router({
    requestRollover: protectedProcedure
      .input(
        z.object({
          loanId: z.number(),
          newAmount: z.string(),
          newDuration: z.number(),
          reason: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const loan = await db.getLoanById(input.loanId);
        if (!loan || loan.userId !== ctx.user.id) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Unauthorized" });
        }

        const rollover = await db.createRollover({
          loanId: input.loanId,
          userId: ctx.user.id,
          newAmount: input.newAmount,
          newDuration: input.newDuration,
          reason: input.reason,
          status: "pending",
        });

        return { success: true, rolloverId: (rollover as any)?.insertId || 0 };
      }),

    getRollovers: protectedProcedure.query(async ({ ctx }) => {
      return await db.getRolloversByUserId(ctx.user.id);
    }),
  }),

  // Notifications
  notification: router({
    getNotifications: protectedProcedure
      .input(z.object({ limit: z.number().default(50) }))
      .query(async ({ ctx, input }) => {
        return await db.getNotificationsByUserId(ctx.user.id, input.limit);
      }),

    markAsRead: protectedProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ input }) => {
        await db.markNotificationAsRead(input.notificationId);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
