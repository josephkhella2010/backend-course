import express from "express";
import products from "../utilities/productsArr.js";
import { newProductSchema, productSchema } from "../utilities/productSchema.js";
import { zodProductArr } from "../utilities/productSchema.js";
import { idSchema } from "../utilities/productSchema.js";
import checkAuth from "../middleware/checkAuth.js";
const router = express.Router();

// get all products

router.get("/products", (req, res) => {
  try {
    const result = zodProductArr.safeParse(products);
    if (!result.success) {
      return res.status(400).json({
        message: "Zod validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }
    return res.status(200).json({ products: result.data });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

// get product by id
router.get("/products/:id", (req, res) => {
  try {
    const { id } = req.params;

    const zodId = idSchema.safeParse(id);

    if (!zodId.success) {
      return res.status(400).json({
        message: "Invalid product ID",
        errors: zodId.error.issues.map((issue) => issue.message)
      });
    }

    // Validate products array
    const result = zodProductArr.safeParse(products);

    if (!result.success) {
      return res.status(400).json({
        message: "Zod validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    // Find product
    const findProduct = result.data.find((pro) => pro.id === zodId.data);

    if (!findProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    return res.status(200).json({
      product: findProduct
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
});

// post product
router.post("/products", checkAuth, (req, res) => {
  try {
    const result = newProductSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Zod validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message
        }))
      });
    }

    const id = products.length + 1;

    const newProduct = {
      id,
      ...result.data
    };

    products.push(newProduct);

    return res.status(201).json({
      message: "Product created successfully",
      product: newProduct
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.delete("/products/:id", checkAuth, (req, res) => {
  const result = idSchema.safeParse(req.params.id);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid product ID"
    });
  }

  const id = result.data;

  const productIndex = products.findIndex((product) => product.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  products.splice(productIndex, 1);

  return res.status(200).json({
    message: "Product deleted successfully"
  });
});
export default router;
