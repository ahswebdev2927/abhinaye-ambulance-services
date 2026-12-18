import { test, expect } from "@playwright/test";
import { GOOGLE_TAG_MANAGER_CODE, TEL_HREF, WHATSAPP_HREF } from "../data/constants";

test.describe("Abhinaye Ambulance Services - Multi-Page QA", () => {
  test("zero console errors or uncaught page errors on homepage", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "24/7 Ambulance Services in Hyderabad"
    );
    expect(errors).toEqual([]);
  });

  for (const route of ["/", "/about", "/services", "/ambulance-types", "/contact", "/privacy-policy"]) {
    test(`route ${route} loads cleanly with H1 and phone link`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator('a[href="tel:+919558844369"]').first()).toBeVisible();
    });
  }

  for (const viewport of [
    { name: "Desktop", width: 1440, height: 900 },
    { name: "Tablet", width: 768, height: 1024 },
    { name: "Mobile", width: 375, height: 812 },
  ]) {
    test(`zero horizontal overflow on ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("/");

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(hasOverflow).toBe(false);
    });
  }

  test("mobile hamburger menu opens and closes cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: /open navigation menu/i });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const drawer = page.locator("#mobile-nav-drawer");
    await expect(drawer).toBeVisible();

    await drawer.getByRole("link", { name: "Our Services" }).click();
    await expect(page).toHaveURL(/\/services/);
  });

  test("contact enquiry form validates and prepares WhatsApp & Email links", async ({
    page,
  }) => {
    await page.goto("/contact");

    await page.getByRole("button", { name: "SEND ENQUIRY" }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText(
      "Please enter your full name."
    );

    await page.locator("#full-name").fill("Test Caller");
    await page.locator("#mobile").fill("9876543210");
    await page.locator("#pickup").fill("Erramanzil, Hyderabad");
    await page.getByRole("button", { name: "SEND ENQUIRY" }).click();

    const statusBox = page.getByRole("status");
    await expect(statusBox).toContainText("Enquiry Ready to Send");
    await expect(statusBox.getByRole("link", { name: /send via whatsapp/i })).toHaveAttribute(
      "href",
      /wa\.me\/919558844369/
    );
  });

  test("fleet marquee renders 4 alternating rows from gallery without headings on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const gallery = page.locator("#fleet-gallery");
    await expect(gallery).toBeVisible();
    await expect(gallery.getByRole("button", { name: /pause scrolling/i })).toHaveCount(0);
    await expect(gallery.locator("h3")).toHaveCount(0);

    const rows = gallery.locator(".marquee-row");
    await expect(rows).toHaveCount(4);

    const directions = await gallery
      .locator(".marquee-track")
      .evaluateAll((els) => els.map((el) => el.getAttribute("data-direction")));
    expect(directions).toEqual(["right", "left", "right", "left"]);

    for (let i = 0; i < 4; i++) {
      const firstImgSrc = await rows.nth(i).locator("img").first().getAttribute("src");
      expect(firstImgSrc).toContain(`/images/gallery/row-${i + 1}/`);
    }

    const row1Box = await rows.nth(0).boundingBox();
    const row2Box = await rows.nth(1).boundingBox();
    expect(row1Box).not.toBeNull();
    expect(row2Box).not.toBeNull();
    const rowGap = Math.round(row2Box!.y - (row1Box!.y + row1Box!.height));
    expect(rowGap).toBeLessThanOrEqual(16);

    const firstCardBox = await gallery
      .locator(".marquee-group")
      .first()
      .locator("div")
      .first()
      .boundingBox();
    expect(firstCardBox).not.toBeNull();
    expect(Math.round(firstCardBox!.width)).toBe(220);
    expect(Math.round(firstCardBox!.height)).toBe(138);

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(hasOverflow).toBe(false);
  });

  for (const route of ["/", "/about", "/services", "/ambulance-types", "/contact", "/privacy-policy"]) {
    test(`Google Tag Manager (${GOOGLE_TAG_MANAGER_CODE}) is included once on ${route}`, async ({
      page,
    }) => {
      await page.goto(route);

      const gtmScriptCount = await page
        .locator(`head script[src="https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_MANAGER_CODE}"]`)
        .count();
      expect(gtmScriptCount).toBe(1);

      const hasDataLayer = await page.evaluate(() => Array.isArray((window as unknown as { dataLayer?: unknown[] }).dataLayer));
      expect(hasDataLayer).toBe(true);

      const noscriptCount = await page.locator("body noscript").count();
      expect(noscriptCount).toBeGreaterThanOrEqual(1);

      const noscriptHtml = await page.locator("body noscript").first().innerHTML();
      expect(noscriptHtml).toContain(`https://www.googletagmanager.com/ns.html?id=${GOOGLE_TAG_MANAGER_CODE}`);
    });

    test(`Call & WhatsApp links and mobile floating bar are valid on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(route);

      const telHrefs = await page
        .locator('a[href^="tel:"]')
        .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
      expect(telHrefs.length).toBeGreaterThan(0);
      for (const href of telHrefs) {
        expect(href).toBe(TEL_HREF);
      }

      const waHrefs = await page
        .locator('a[href^="https://wa.me/"]')
        .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
      expect(waHrefs.length).toBeGreaterThan(0);
      for (const href of waHrefs) {
        expect(href?.startsWith(WHATSAPP_HREF)).toBe(true);
      }

      const mobileBar = page.locator("div.fixed.bottom-0");
      await expect(mobileBar.locator(`a[href="${TEL_HREF}"]`)).toBeVisible();
      await expect(mobileBar.locator(`a[href^="${WHATSAPP_HREF}"]`)).toBeVisible();
    });
  }

  test("custom 404 page includes Home, Services, Call, and WhatsApp links", async ({ page }) => {
    await page.goto("/non-existent-page");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("couldn't find that page");
    await expect(page.locator('main a[href="/"]')).toBeVisible();
    await expect(page.locator('main a[href^="/services"]')).toBeVisible();
    await expect(page.locator(`main a[href="${TEL_HREF}"]`)).toBeVisible();
    await expect(page.locator(`main a[href^="${WHATSAPP_HREF}"]`)).toBeVisible();
  });
});
