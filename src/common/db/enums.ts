// User-related enums
export enum UserRole {
  OWNER = 'OWNER',
  PLANNER = 'PLANNER',
  FAMILY = 'FAMILY',
  VENDOR = 'VENDOR',
  GUEST = 'GUEST'
}

// Task-related enums
export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

// Vendor-related enums
export enum ServiceType {
  CATERING = 'CATERING',
  PHOTOGRAPHY = 'PHOTOGRAPHY',
  VIDEOGRAPHY = 'VIDEOGRAPHY',
  DECORATION = 'DECORATION',
  MUSIC = 'MUSIC',
  VENUE = 'VENUE',
  TRANSPORT = 'TRANSPORT',
  CLOTHING = 'CLOTHING',
  JEWELRY = 'JEWELRY',
  MAKEUP = 'MAKEUP',
  OTHER = 'OTHER'
}

export enum VendorStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED'
}

// Guest-related enums
export enum RSVPStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  DECLINED = 'DECLINED',
  TENTATIVE = 'TENTATIVE'
}

// Expense-related enums
export enum PaymentStatus {
  PENDING = 'PENDING',
  PARTIAL = 'PARTIAL',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE'
}

export enum ExpenseCategory {
  VENUE = 'VENUE',
  CATERING = 'CATERING',
  PHOTOGRAPHY = 'PHOTOGRAPHY',
  VIDEOGRAPHY = 'VIDEOGRAPHY',
  DECORATION = 'DECORATION',
  MUSIC = 'MUSIC',
  CLOTHING = 'CLOTHING',
  JEWELRY = 'JEWELRY',
  MAKEUP = 'MAKEUP',
  TRANSPORT = 'TRANSPORT',
  GIFTS = 'GIFTS',
  OTHER = 'OTHER'
}
