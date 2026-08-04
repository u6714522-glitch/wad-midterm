import { useState } from "react";
import { Card, Container } from "react-bootstrap";
import { products, categories } from "./assets/data.js";
import {
  Cable,
  Headphones,
  Laptop,
  Mouse,
  Settings,
  TabletSmartphone,
} from "lucide-react";
import SelectionPanel from "./components/SelectionPanel";
import PurchaseList from "./components/PurchaseList";
import GrandTotal from "./components/GrandTotal"

function CategoryIcon(category) {
  switch (category.icon) {
    case "mouse":
      return <Mouse className="h-5 w-5 text-blue-600" />;
    case "laptop":
      return <Laptop className="h-5 w-5 text-blue-600" />;
    case "tablet-smartphone":
      return <TabletSmartphone className="h-5 w-5 text-blue-600" />;
    case "headphones":
      return <Headphones className="h-5 w-5 text-blue-600" />;
    case "cable":
      return <Cable className="h-5 w-5 text-blue-600" />;
    default:
      return <Settings className="h-5 w-5 text-blue-600" />;
  }
}

export default function Home() {
  const [stock, setStock] = useState(products);
  const [categoryId, setCategoryId] = useState("all");
  const [productId, setProductId] = useState("");
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState("");
  const [purchases, setPurchases] = useState([]);

  // Changing category resets the product selection and amount
  function handleCategoryChange(value) {
    setCategoryId(value);
    setProductId("");
    setAmount(0);
    setError("");
  }

  function handleProductChange(value) {
    setProductId(value);
    setAmount(0);
    setError("");
  }

  function handleAmountChange(value) {
    setAmount(value);
    setError("");
  }

  function handleAddItem() {
    const qty = Number(amount);
    const product = stock.find((p) => p.id === Number(productId));
    if (!product) return;

    if (qty <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    if (qty > product.inventory) {
      setError(`Not enough item, only ${product.inventory} left`);
      return;
    }

    // Merge with the existing row if this product is already in the list
    setPurchases((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, amount: i.amount + qty } : i,
        );
      }
      return [...prev, { ...product, amount: qty }];
    });

    // Deduct the purchased quantity from inventory
    setStock((prev) =>
      prev.map((p) =>
        p.id === product.id ? { ...p, inventory: p.inventory - qty } : p,
      ),
    );

    setAmount(0);
    setError("");
  }

  const grandTotal = purchases.reduce(
    (sum, i) => sum + i.sellPrice * (1 - i.discount / 100) * i.amount,
    0,
  );

  return (
    <Container className="my-4">
      <Card className="shadow-sm">
        <Card.Body>
          {/* 1. Selection: category, product, amount */}
          <SelectionPanel
            categories={categories}
            products={stock}
            categoryId={categoryId}
            productId={productId}
            amount={amount}
            error={error}
            onCategoryChange={handleCategoryChange}
            onProductChange={handleProductChange}
            onAmountChange={handleAmountChange}
            onAddItem={handleAddItem}
          />

          {/* 2. Purchase list */}
          <PurchaseList
            items={purchases}
            categories={categories}
            renderIcon={CategoryIcon}
          />

          {/* 3. Grand total */}
          <GrandTotal total={grandTotal} />
        </Card.Body>
      </Card>
    </Container>
  );
}