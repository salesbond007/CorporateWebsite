import { test, expect } from "@playwright/test";

test.describe("Contact form (general)", () => {
  test("renders the required fields", async ({ page }) => {
    await page.goto("/ja/contact");
    await expect(page.getByLabel("会社名", { exact: false })).toBeVisible();
    await expect(page.locator("input[name='lastName']")).toBeVisible();
    await expect(page.locator("input[name='firstName']")).toBeVisible();
    await expect(
      page.getByLabel("メールアドレス", { exact: false }),
    ).toBeVisible();
    await expect(page.getByLabel("電話番号", { exact: false })).toBeVisible();
    await expect(page.getByLabel("部署", { exact: false })).toBeVisible();
    await expect(page.getByLabel("役職", { exact: false })).toBeVisible();
    await expect(page.getByLabel("従業員数", { exact: false })).toBeVisible();
  });

  test("rejects free email addresses", async ({ page }) => {
    await page.goto("/ja/contact");

    await page.getByLabel("会社名", { exact: false }).fill("テスト株式会社");
    await page.locator("input[name='lastName']").fill("山田");
    await page.locator("input[name='firstName']").fill("太郎");
    await page
      .getByLabel("メールアドレス", { exact: false })
      .fill("test@gmail.com");
    await page.getByLabel("電話番号", { exact: false }).fill("090-1234-5678");
    await page.locator("select[name='position']").selectOption("manager");
    await page.locator("select[name='employeeCount']").selectOption("31-200");
    await page.locator("input[name='inquiryType'][value='other']").check();
    await page.locator("input[name='agreement']").check();

    await page.getByRole("button", { name: "送信する" }).click();

    await expect(page.getByText(/フリーメール.*ご利用いただけません/)).toBeVisible();
  });

  test("reveals service sub-options when サービスについて is selected", async ({
    page,
  }) => {
    await page.goto("/ja/contact");

    const serviceRadio = page.locator("input[name='inquiryType'][value='service']");
    await serviceRadio.check();

    await expect(page.getByText("BOND EXPO（ウェビナー）", { exact: true })).toBeVisible();
    await expect(page.getByText("アポコミ（新規開拓支援）", { exact: true })).toBeVisible();
    await expect(page.getByText("SecuriTown（コミュニティ）", { exact: true })).toBeVisible();
  });

  test("hides service sub-options when パートナーについて is selected", async ({
    page,
  }) => {
    await page.goto("/ja/contact");

    await page.locator("input[name='inquiryType'][value='service']").check();
    await expect(page.getByText("BOND EXPO（ウェビナー）", { exact: true })).toBeVisible();

    await page.locator("input[name='inquiryType'][value='partnership']").check();
    await expect(page.getByText("BOND EXPO（ウェビナー）", { exact: true })).toHaveCount(0);
  });
});

test.describe("Removed pages", () => {
  test("/services/sales-bond no longer exists", async ({ page }) => {
    const res = await page.goto("/ja/services/sales-bond");
    expect(res?.status()).toBe(404);
  });

  for (const path of ["blog", "blog/search", "blog/category/news"]) {
    test(`/${path} redirects to news`, async ({ page }) => {
      await page.goto(`/ja/${path}`);
      await expect(page).toHaveURL(/\/ja\/news/);
    });
  }

  for (const slug of ["ciso", "web-security", "security-talent"]) {
    test(`/services/${slug} returns 410`, async ({ request }) => {
      const res = await request.get(`/ja/services/${slug}`);
      expect(res.status()).toBe(410);
    });
  }
});

test.describe("BOND EXPO LP form", () => {
  test("the button pressed decides the inquiry purpose", async ({ page }) => {
    await page.goto("/ja/services/webinar");
    await page.getByRole("link", { name: "資料をもらう" }).last().click();
    await expect(page.getByRole("radio", { name: "資料をもらう" })).toBeChecked();
    await expect(page.getByRole("button", { name: "資料を請求する" })).toBeVisible();

    await page.getByRole("link", { name: "出展について相談する" }).last().click();
    await expect(page.getByRole("radio", { name: "出展について相談する" })).toBeChecked();
    await expect(page.getByRole("button", { name: "相談内容を送信する" })).toBeVisible();
  });

  test("uses its own in-page navigation", async ({ page }) => {
    await page.goto("/ja/services/webinar");
    await expect(page.locator("header")).toHaveCount(1);
    await page.getByRole("link", { name: "よくある質問" }).click();
    await expect(page).toHaveURL(/#faq$/);
    await expect(page.getByRole("heading", { name: "よくある質問" })).toBeInViewport();
  });
});
