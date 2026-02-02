# Coopvest Africa Web Platform - Development TODO

## Phase 1: Database Schema & Core Setup
- [ ] Design and implement complete database schema
- [ ] Set up authentication tables and user roles
- [ ] Create wallet and transaction tables
- [ ] Create loan and guarantor tables
- [ ] Create investment and referral tables
- [ ] Create support ticket and KYC tables
- [ ] Run database migrations

## Phase 2: Authentication & User Management
- [ ] Implement user registration with email/phone
- [ ] Set up email verification workflow
- [ ] Implement login and session management
- [ ] Create user profile management
- [ ] Build account activation flow
- [ ] Implement password reset functionality
- [ ] Add biometric login support (frontend)
- [ ] Collect personal information (full name, DOB, gender, occupation)
- [ ] Collect employment details (employer name, employment status, monthly income)
- [ ] Collect address information (address, city, state, zip code)
- [ ] Implement onboarding tour with feature walkthrough
- [ ] Create PIN setup flow for backup authentication
- [ ] Implement password strength indicator
- [ ] Add terms & conditions acceptance
- [ ] Create account verification status tracking

## Phase 3: Wallet Management
- [ ] Create wallet dashboard UI
- [ ] Implement balance display
- [ ] Build transaction history view
- [ ] Create deposit workflow
- [ ] Create withdrawal workflow
- [ ] Implement transaction filtering and search
- [ ] Add transaction export functionality

## Phase 4: Loan System
- [ ] Design loan application form
- [ ] Implement loan eligibility checking
- [ ] Create loan application submission
- [ ] Build loan tracking dashboard
- [ ] Implement loan status updates
- [ ] Create loan details view
- [ ] Add loan history view

## Phase 5: Guarantor System
- [ ] Design QR code generation for guarantors with loan details
- [ ] Implement QR code scanning on web with camera access
- [ ] Create guarantor consent workflow with biometric confirmation
- [ ] Build guarantor request acceptance/rejection
- [ ] Implement guarantor verification process with three-guarantor model
- [ ] Create guarantor status tracking (pending, accepted, rejected)
- [ ] Add guarantor notification system
- [ ] Implement guarantor eligibility checks
- [ ] Create guarantor commitment recording with timestamp and device info
- [ ] Build guarantor limit tracking
- [ ] Implement guarantor history view
- [ ] Add guarantor decline reason collection

## Phase 6: Rollover & Investment
- [ ] Create rollover eligibility checking
- [ ] Implement rollover request form with loan selection
- [ ] Build rollover tracking with status updates
- [ ] Implement rollover approval workflow
- [ ] Design investment pool interface with project details
- [ ] Implement investment participation flow
- [ ] Create investment tracking dashboard with performance metrics
- [ ] Add investment history view
- [ ] Implement profit distribution display
- [ ] Create investment filtering and search
- [ ] Add investment confirmation workflow

## Phase 7: Referral System
- [ ] Create referral dashboard with statistics
- [ ] Implement referral code generation
- [ ] Build referral statistics display (total, completed, bonus)
- [ ] Create referral sharing interface (copy, share)
- [ ] Implement referral tracking with status
- [ ] Add referral rewards display
- [ ] Implement referral link validation
- [ ] Create referral history view
- [ ] Add referral bonus calculation
- [ ] Implement referral status tracking (pending, completed)

## Phase 8: Support System
- [ ] Create support ticket creation form with category and priority
- [ ] Build ticket listing view with status indicators
- [ ] Implement ticket detail view with full conversation
- [ ] Create ticket messaging system with real-time updates
- [ ] Implement file attachment upload to S3
- [ ] Build ticket status tracking (open, in-progress, closed)
- [ ] Add ticket search and filtering by category/priority
- [ ] Implement ticket assignment to support agents
- [ ] Create ticket priority levels (low, medium, high, urgent)
- [ ] Add ticket categories (general, loan, wallet, kyc, technical)
- [ ] Implement ticket response time tracking
- [ ] Create ticket resolution confirmation

## Phase 9: KYC & Document Management
- [ ] Create KYC verification workflow
- [ ] Implement ID upload interface with ID type selection
- [ ] Create selfie capture/upload with camera integration
- [ ] Implement bank statement upload
- [ ] Implement proof of address upload
- [ ] Build document verification status view
- [ ] Create KYC status tracking (pending, approved, rejected)
- [ ] Add document storage to S3
- [ ] Implement KYC rejection handling with resubmission capability
- [ ] Create KYC approval notifications
- [ ] Add document expiry handling
- [ ] Implement document validation before upload

## Phase 10: Notifications & Real-time
- [ ] Set up WebSocket connection with Socket.io
- [ ] Implement real-time loan status updates
- [ ] Create real-time wallet notifications for transactions
- [ ] Build email notification system for approvals and alerts
- [ ] Implement in-app notification display with bell icon
- [ ] Create notification preferences (push, email, SMS)
- [ ] Add notification history and filtering
- [ ] Implement guarantor request notifications
- [ ] Create loan approval/rejection notifications
- [ ] Add transaction confirmation notifications
- [ ] Implement KYC status update notifications
- [ ] Create notification center with mark as read functionality

## Phase 11: Profile & Settings
- [ ] Create profile management page with all user data
- [ ] Implement profile picture upload to S3
- [ ] Build settings management (language, currency, theme)
- [ ] Create security settings (password change, session management)
- [ ] Implement notification preferences (push, email, SMS)
- [ ] Add account deactivation option
- [ ] Create profile completion checklist
- [ ] Implement profile data editing with validation
- [ ] Create device management section
- [ ] Add biometric settings management
- [ ] Implement PIN change functionality
- [ ] Create help & support section
- [ ] Add terms & conditions and privacy policy links
- [ ] Implement logout functionality

## Phase 12: UI/UX & Testing
- [ ] Design responsive layout
- [ ] Implement dashboard layout
- [ ] Create navigation structure
- [ ] Add loading states and error handling
- [ ] Implement form validation
- [ ] Add accessibility features
- [ ] Perform cross-browser testing
- [ ] Write unit tests for critical features
- [ ] Optimize performance

## Phase 13: Integration & Deployment
- [ ] Integrate with existing backend API
- [ ] Set up environment variables
- [ ] Configure S3 storage
- [ ] Set up email service
- [ ] Configure WebSocket server
- [ ] Perform end-to-end testing
- [ ] Deploy to production
