class InventoryPage {
  constructor(page) {
    this.page = page;

    this.inventoryContainer = page.locator('#inventory_container');
    this.pageTitle = page.locator('.title');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.firstAddToCartButton = page.locator('.inventory_item button').first();
  }

  async addFirstProductToCart() {
    await this.firstAddToCartButton.click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

module.exports = { InventoryPage };