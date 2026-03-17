export const PLANS = {
  FREE: "free",
  STANDARD: "standard",
  PRO: "pro",
};

// Plan limits for each subscription tier
export const PLAN_LIMITS = {
  [PLANS.FREE]: {
    maxBooks: 1,
    maxSessionsPerMonth: 5,
    maxDurationPerSession: 5, // minutes
    hasSessionHistory: false,
  },
  [PLANS.STANDARD]: {
    maxBooks: 10,
    maxSessionsPerMonth: 100,
    maxDurationPerSession: 15, // minutes
    hasSessionHistory: true,
  },
  [PLANS.PRO]: {
    maxBooks: 100,
    maxSessionsPerMonth: Infinity,
    maxDurationPerSession: 60, // minutes
    hasSessionHistory: true,
  },
};

// Utility: get start of current billing period (first day of month at midnight)
export const getCurrentBillingPeriodStart = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
};
