export class ProductPage {
    constructor(page) {
      this.page = page;
      this.addToCartBtn = "text=Add to Cart";
      this.productItem = ".product";
    }
  
    async addFirstProduct() {
      await this.page.locator(this.productItem).first().click();
      await this.page.click(this.addToCartBtn);
    }
  }  