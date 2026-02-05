# Specification

## Summary
**Goal:** Publish a new “Azure & Gold Leaf Wall Hook – Premium Decorative Metal Hook” product listing priced at ₹349, using the 4 uploaded images, and support multiple images per product across APIs and the product detail page.

**Planned changes:**
- Add a new product entry to the backend catalog with English-only name/description, price 349, and a stable slug retrievable via `getAllProducts()` and `getProductBySlug()`.
- Extend the product data model and API responses to include multiple image URLs per product while keeping a single primary image for Shop grid cards.
- Add the 4 uploaded images to the frontend as static assets and reference them from the new product’s image list.
- Update the product detail page UI to display multiple images and allow switching between them, without changing the Shop grid card layout.

**User-visible outcome:** Shoppers can see the new “Azure & Gold Leaf Wall Hook” in the Shop grid with a primary image and price ₹349, and on the product detail page they can view and switch between all 4 product images.
