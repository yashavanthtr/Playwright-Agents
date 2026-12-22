# Sauce Demo Five Core Operations Test Plan

## Application Overview

Test plan covering login, catalog browsing and sorting, cart management, checkout, and logout on https://www.saucedemo.com.

## Test Scenarios

### 1. 1. Authentication and Logout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login, session access, and logout

**File:** `tests/authentication.spec.ts`

**Steps:**
  1. Start from a fresh browser session and navigate to https://www.saucedemo.com/.
    - expect: The login form displays Username, Password, and Login.
  2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    - expect: The browser navigates to /inventory.html.
    - expect: The Products heading and six product cards are visible.
  3. Open the menu and select Logout.
    - expect: The browser returns to /.
    - expect: The login form is visible.
    - expect: Logout clears the authenticated session.
  4. Attempt to navigate directly to /inventory.html.
    - expect: The application redirects to the login page or prevents inventory access.
    - expect: Inventory data is not displayed without authentication.
  5. Log in again with standard_user and secret_sauce.
    - expect: The inventory page is accessible for a fresh standard-user session.

#### 1.2. Invalid and locked-out login handling

**File:** `tests/authentication-errors.spec.ts`

**Steps:**
  1. On a fresh login page, leave both fields blank and click Login.
    - expect: The user remains on /.
    - expect: A Username is required error is displayed.
    - expect: No inventory content is shown.
  2. Enter standard_user with a blank password and click Login.
    - expect: A Password is required error is displayed.
    - expect: The user remains on the login page.
  3. Enter an unknown username or an incorrect password and click Login.
    - expect: The login error identifies the credentials as not matching or the user as unknown.
    - expect: No authenticated inventory route is opened.
  4. Enter locked_out_user and secret_sauce, then click Login.
    - expect: The user remains on /.
    - expect: A locked-out user error is displayed.
    - expect: Inventory and cart controls are not available.

### 2. 2. Catalog Discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Browse products and open product details

**File:** `tests/catalog-browse.spec.ts`

**Steps:**
  1. Log in with standard_user and secret_sauce.
    - expect: The /inventory.html page displays six products.
    - expect: Each product shows an image, name, description, price, and Add to cart control.
  2. Click the Sauce Labs Backpack product name or image.
    - expect: The backpack detail page opens.
    - expect: The name, description, price, Back to products, and cart action are visible.
  3. Click Back to products.
    - expect: The inventory page is restored.
    - expect: The complete catalog is usable.

#### 2.2. Sort the catalog

**File:** `tests/catalog-sort.spec.ts`

**Steps:**
  1. Log in and open /inventory.html.
    - expect: The Sort products control is displayed with Name (A to Z) selected by default.
  2. Select Name (Z to A).
    - expect: Product names are reordered in reverse alphabetical order.
    - expect: The selected option remains Name (Z to A).
  3. Select Price (low to high).
    - expect: The lowest-priced product is displayed first.
    - expect: The ordering proceeds from low to high.
  4. Select Price (high to low).
    - expect: The highest-priced product is displayed first.
    - expect: The ordering proceeds from high to low.

### 3. 3. Cart Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add and remove products and continue shopping

**File:** `tests/cart-management.spec.ts`

**Steps:**
  1. Log in and verify that the cart starts empty.
    - expect: The cart control is empty and shows no item count.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light from inventory.
    - expect: The corresponding buttons change to Remove.
    - expect: The cart badge count is 2.
  3. Open the cart.
    - expect: The /cart.html page lists both products with quantity 1 and the correct prices.
    - expect: Continue Shopping and Checkout are available.
  4. Remove Sauce Labs Bike Light.
    - expect: Only the backpack remains in the cart.
    - expect: The cart badge count changes to 1.
  5. Remove the backpack, then click Continue Shopping.
    - expect: The cart is empty.
    - expect: The inventory page opens.
    - expect: Both removed products show Add to cart controls.

#### 3.2. Preserve cart state during navigation

**File:** `tests/cart-state.spec.ts`

**Steps:**
  1. Log in and add Sauce Labs Backpack.
    - expect: The cart badge shows 1.
  2. Open the backpack detail page and return to inventory.
    - expect: The backpack remains marked for removal.
    - expect: The cart count remains 1.
  3. Open the cart and refresh the page.
    - expect: The backpack remains listed exactly once.
    - expect: Quantity and price remain accurate.
  4. Open the menu and reset app state.
    - expect: The cart becomes empty.
    - expect: The inventory and detail controls return to the Add to cart state.

### 4. 4. Checkout

**Seed:** `tests/seed.spec.ts`

#### 4.1. Complete a valid one-item checkout

**File:** `tests/checkout-complete.spec.ts`

**Steps:**
  1. Log in, add Sauce Labs Backpack, and open the cart.
    - expect: The backpack is listed with quantity 1 and $29.99.
  2. Click Checkout.
    - expect: Checkout: Your Information opens.
    - expect: First Name, Last Name, and Zip/Postal Code fields are displayed.
  3. Enter Test, User, and 12345, then click Continue.
    - expect: Checkout: Overview opens.
    - expect: Payment, shipping, item total, tax, and final total are shown.
    - expect: Item total is $29.99, tax is $2.40, and total is $32.39.
  4. Click Finish.
    - expect: Checkout: Complete! opens.
    - expect: Thank you for your order! is visible.
    - expect: The cart is empty.
    - expect: A Back Home control is available.
  5. Click Back Home.
    - expect: The inventory page opens.
    - expect: The cart remains empty.

#### 4.2. Checkout validation and cancellation

**File:** `tests/checkout-validation.spec.ts`

**Steps:**
  1. Add an item, open the cart, and click Checkout.
    - expect: The customer information form is displayed.
  2. Leave all fields blank and click Continue.
    - expect: The First Name is required error is displayed.
    - expect: The user remains on the information step.
  3. Enter a first name but leave the last name and postal code blank.
    - expect: The Last Name is required error is displayed.
    - expect: The user remains on the information step.
  4. Enter first name and last name but leave postal code blank.
    - expect: The Postal Code is required error is displayed.
    - expect: The user remains on the information step.
  5. Complete all fields, continue to overview, and click Cancel.
    - expect: The user returns to the cart.
    - expect: The existing cart contents are preserved.
  6. With no items in the cart, open the cart.
    - expect: The cart is empty.
    - expect: No purchased item or stale checkout total is shown.

### 5. 5. Logout and Session State

**Seed:** `tests/seed.spec.ts`

#### 5.1. Logout and verify session termination

**File:** `tests/logout.spec.ts`

**Steps:**
  1. Log in with standard_user and secret_sauce.
    - expect: The inventory page is accessible.
    - expect: The menu control is available.
  2. Open the menu and select Logout.
    - expect: The browser returns to /.
    - expect: The login form is visible.
    - expect: Authenticated controls are no longer visible.
  3. Navigate directly to /inventory.html.
    - expect: The app does not show inventory to an unauthenticated session.
    - expect: The user is redirected to or blocked by the login page.
  4. Log in again and open the menu.
    - expect: All Items, Dynamic Catalog, About, Logout, and Reset App State are available.
    - expect: Close Menu is available.
  5. Use Close Menu and All Items.
    - expect: The menu closes and inventory navigation remains usable.
