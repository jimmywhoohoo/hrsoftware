-- Enable RLS on all tables
ALTER TABLE "Organisation" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Subscription" ENABLE ROW LEVEL SECURITY;

-- Users can only read their own org
CREATE POLICY "org_isolation" ON "Organisation"
  FOR ALL USING (
    id IN (
      SELECT "orgId" FROM "User"
      WHERE "clerkUserId" = current_setting('app.clerk_user_id', true)
    )
  );

-- Users can only see users in their own org
CREATE POLICY "user_org_isolation" ON "User"
  FOR ALL USING (
    "orgId" IN (
      SELECT "orgId" FROM "User"
      WHERE "clerkUserId" = current_setting('app.clerk_user_id', true)
    )
  );

-- Subscription follows org isolation
CREATE POLICY "subscription_org_isolation" ON "Subscription"
  FOR ALL USING (
    "orgId" IN (
      SELECT "orgId" FROM "User"
      WHERE "clerkUserId" = current_setting('app.clerk_user_id', true)
    )
  );
