import { Button, Col, Form, Row } from "react-bootstrap";

export default function SelectionPanel({
  categories,
  products,
  categoryId,
  productId,
  amount,
  error,
  onCategoryChange,
  onProductChange,
  onAmountChange,
  onAddItem,
}) {
  // Products filtered by the currently selected category ("all" shows everything)
  const visibleProducts =
    categoryId === "all"
      ? products
      : products.filter((p) => p.category === Number(categoryId));

  const isProductSelected = productId !== "";
  const canAdd = isProductSelected && Number(amount) > 0;

  return (
    <Form>
      {/* Category */}
      <Row className="align-items-center mb-3 g-2">
        <Col xs="auto">
          <Form.Label className="mb-0">Select Category:</Form.Label>
        </Col>
        <Col xs="auto">
          <Form.Select
            style={{ width: "230px" }}
            value={categoryId}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* Product + amount + add */}
      <Row className="align-items-center g-2">
        <Col xs="auto">
          <Form.Label className="mb-0">Select Product:</Form.Label>
        </Col>
        <Col xs="auto">
          <Form.Select
            style={{ width: "230px" }}
            value={productId}
            onChange={(e) => onProductChange(e.target.value)}
          >
            <option value="">Please Select An Item</option>
            {visibleProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </Form.Select>
        </Col>

        <Col xs="auto" className="ms-3">
          <Form.Label className="mb-0">Amount:</Form.Label>
        </Col>
        <Col xs="auto">
          <Form.Control
            type="number"
            min="0"
            style={{ width: "100px" }}
            value={amount}
            disabled={!isProductSelected}
            onChange={(e) => onAmountChange(e.target.value)}
          />
        </Col>

        <Col xs="auto">
          <Button variant="primary" className="fw-bold" disabled={!canAdd} onClick={onAddItem}>
            Add Item
          </Button>
        </Col>

        {error && (
          <Col xs="auto">
            <span className="text-danger">{error}</span>
          </Col>
        )}
      </Row>
    </Form>
  );
}