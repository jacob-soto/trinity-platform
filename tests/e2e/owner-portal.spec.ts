import { expect, test } from "@playwright/test";

test.describe("Trinity Owner Portal — UI", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Unified Owner Portal" }),
    ).toBeVisible();
  });

  test("renders KPI tiles", async ({ page }) => {
    await expect(page.getByTestId("kpi-tenants")).toBeVisible();
    await expect(page.getByTestId("kpi-tenants")).toContainText("4");
    await expect(page.getByTestId("kpi-ring0")).toContainText("1");
    await expect(page.getByTestId("kpi-keys")).toContainText("4");
    await expect(page.getByTestId("kpi-sync")).toContainText("1500");
  });

  test("tenant matrix shows all managed tenants", async ({ page }) => {
    const matrix = page.getByTestId("tenant-matrix");
    await expect(matrix).toBeVisible();
    await expect(matrix.locator("tbody tr")).toHaveCount(4);
    await expect(page.getByTestId("tenant-row-tenant-alpha")).toContainText(
      "Alpha-Core-Node",
    );
    await expect(page.getByTestId("tenant-health-tenant-beta")).toHaveText(
      "Degraded",
    );
  });

  test("AI_RECON matrix switches active rule via keyboard", async ({
    page,
  }) => {
    const naEast = page.getByTestId("ai-recon-tab-na-east");
    const euCent = page.getByTestId("ai-recon-tab-eu-central");

    await expect(naEast).toHaveAttribute("aria-checked", "true");
    await expect(page.getByTestId("ai-recon-summary")).toContainText(
      "rule-na-east",
    );

    await euCent.focus();
    await page.keyboard.press("Enter");
    await expect(euCent).toHaveAttribute("aria-checked", "true");
    await expect(naEast).toHaveAttribute("aria-checked", "false");
    await expect(page.getByTestId("ai-recon-fallback")).toContainText(
      "SECURITY_LOG_DUMP",
    );
  });

  test("AI_RECON radiogroup supports arrow-key navigation (WCAG ARIA radio pattern)", async ({
    page,
  }) => {
    const naEast = page.getByTestId("ai-recon-tab-na-east");
    const naWest = page.getByTestId("ai-recon-tab-na-west");
    const euCent = page.getByTestId("ai-recon-tab-eu-central");

    await naEast.focus();
    await expect(naEast).toHaveAttribute("aria-checked", "true");
    await expect(naEast).toHaveAttribute("tabindex", "0");
    await expect(naWest).toHaveAttribute("tabindex", "-1");

    await page.keyboard.press("ArrowRight");
    await expect(naWest).toBeFocused();
    await expect(naWest).toHaveAttribute("aria-checked", "true");
    await expect(naEast).toHaveAttribute("aria-checked", "false");

    await page.keyboard.press("ArrowRight");
    await expect(euCent).toBeFocused();
    await expect(euCent).toHaveAttribute("aria-checked", "true");

    await page.keyboard.press("ArrowLeft");
    await expect(naWest).toBeFocused();

    await page.keyboard.press("Home");
    await expect(naEast).toBeFocused();
    await expect(naEast).toHaveAttribute("aria-checked", "true");

    await page.keyboard.press("End");
    const lastTab = page
      .getByRole("radiogroup")
      .filter({ hasText: "Region" })
      .getByRole("radio")
      .last();
    await expect(lastTab).toBeFocused();
    await expect(lastTab).toHaveAttribute("aria-checked", "true");
  });

  test("manifest viewer can copy JSON to clipboard", async ({
    page,
    context,
    browserName,
  }) => {
    test.skip(
      browserName === "webkit",
      "WebKit's clipboard permission flow differs across CI runners",
    );
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const button = page.getByTestId("manifest-copy-button");
    await expect(button).toHaveText("Copy JSON");
    await button.click();
    await expect(button).toHaveText("Copied");
  });

  test("crypto vault lists all assets with rotation hints", async ({
    page,
  }) => {
    const vault = page.getByTestId("crypto-vault");
    await expect(vault.locator("li")).toHaveCount(4);
    await expect(page.getByTestId("crypto-asset-key-root-001")).toContainText(
      "Root Boundary Signing Key",
    );
  });
});

test.describe("Trinity Owner Portal — accessibility primitives", () => {
  test("skip link reveals on first Tab and focuses main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByTestId("skip-link");
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page.getByTestId("owner-main")).toBeFocused();
  });

  test("section headings expose a sane heading hierarchy", async ({ page }) => {
    await page.goto("/");
    const h1 = page.locator("h1");
    const h2 = page.locator("h2");
    await expect(h1).toHaveCount(1);
    // 5 visible sections + 1 sr-only KPI heading = 6 h2's
    expect(await h2.count()).toBeGreaterThanOrEqual(5);
  });

  test("tenant table uses semantic captions and scope=row", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("caption")).toContainText("Real-time telemetry");
    const rowHeaders = page.locator("tbody th[scope='row']");
    await expect(rowHeaders).toHaveCount(4);
  });
});

test.describe("Trinity Owner Portal — API", () => {
  test("GET /api/health returns ok + identity_enforced", async ({
    request,
  }) => {
    const res = await request.get("/api/health");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(body.identity_enforced).toBe(true);
    expect(body.orchestration.primaryFrontendPort).toBe(3000);
  });

  test("GET /api/manifest returns the v1 manifest", async ({ request }) => {
    const res = await request.get("/api/manifest");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.portalId).toBe("owner-unified-01");
    expect(body.aiVectorRecon.enforceServerSideProxy).toBe(true);
  });
});
