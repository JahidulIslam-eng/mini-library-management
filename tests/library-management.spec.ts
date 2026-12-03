
import dotenv from "dotenv";
dotenv.config({ override: true });
import { test, expect, Page } from "@playwright/test";

// Reusable login function

async function login(page: Page) {
  const email = process.env.PLAYWRIGHT_ADMIN_EMAIL;
  const password = process.env.PLAYWRIGHT_ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("Admin credentials are not configured.");
  }

  // Step 1: Get CSRF cookie
  const csrfResponse = await page.request.get(
    "http://localhost:8000/sanctum/csrf-cookie"
  );

  if (!csrfResponse.ok()) {
    throw new Error(`CSRF failed: ${csrfResponse.status()}`);
  }

  // Step 2: Read XSRF cookie
  const cookies = await page.context().cookies(
    "http://localhost:8000"
  );

  const xsrfCookie = cookies.find(
    (cookie) => cookie.name === "XSRF-TOKEN"
  );

  if (!xsrfCookie) {
    throw new Error("XSRF cookie not found.");
  }

  // Step 3: Login through API
  const loginResponse = await page.request.post(
    "http://localhost:8000/api/login",
    {
      data: { email, password },
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": decodeURIComponent(xsrfCookie.value),
        "X-Requested-With": "XMLHttpRequest",
        Origin: "http://localhost:3000",
        Referer: "http://localhost:3000/login",
      },
    }
  );

  if (!loginResponse.ok()) {
    throw new Error(
      `Login failed: ${loginResponse.status()} - ${await loginResponse.text()}`
    );
  }

  // Step 4: Get user directly from login response
  const loginData = await loginResponse.json();
  const user = loginData.user;

  if (!user) {
    throw new Error("User data not found in login response.");
  }

  console.log("LOGIN SUCCESS:", user.email);

  // Step 5: Prepare frontend session
  await page.goto("/login");

  await page.evaluate((userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
  }, user);

  // Step 6: Open dashboard
  await page.goto("/dashboard");

  await expect(page).toHaveURL(/dashboard/);

  console.log("PASS: Admin authenticated through API");
}


test.describe("Library Management System - Automated Tests", () => {

  test("TC-01: Login page loads successfully", async ({ page }) => {
    await page.goto("/login");

    await expect(
      page.getByRole("heading", { name: "Welcome Back" })
    ).toBeVisible();

    console.log("PASS: Login page loaded");
  });

  
test("TC-02: Invalid login should show error", async ({ page }) => {
  await page.goto("/login");

  await page.getByPlaceholder("Email Address")
    .fill("wrong@example.com");

  await page.getByPlaceholder("Password")
    .fill("wrongpassword123");

  await page.getByRole("button", { name: "Login" }).click();

  // Verify actual error message
  await expect(
    page.getByText("Invalid email or password.", { exact: true })
  ).toBeVisible();

  console.log("PASS: Invalid login validation");
});


  test("TC-03: Admin can login successfully", async ({ page }) => {
    await login(page);

    await expect(page).toHaveURL(/dashboard/);

    console.log("PASS: Admin login successful");
  });

  test("TC-04: Dashboard loads after login", async ({ page }) => {
    await login(page);

    await expect(
      page.getByText("Loading dashboard...")
    ).not.toBeVisible();

    console.log("PASS: Dashboard loaded");
  });

  test("TC-05: Sidebar navigation works", async ({ page }) => {
    await login(page);

    const routes = [
      { name: "Books", url: "/books" },
      { name: "Members", url: "/members" },
      { name: "Borrow Book", url: "/borrow" },
      { name: "Borrow History", url: "/borrow-history" },
      { name: "Dashboard", url: "/dashboard" },
    ];

    for (const route of routes) {
      await page.getByRole("link", {
        name: route.name,
        exact: true,
      }).click();

      await expect(page).toHaveURL(
        new RegExp(route.url.replace("/", "\\/"))
      );

      console.log(`PASS: ${route.name} navigation`);
    }
  });

});
