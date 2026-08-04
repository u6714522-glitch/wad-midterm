import { Table } from "react-bootstrap";

export default function PurchaseList({ items, categories, renderIcon }) {
  const categoryOf = (categoryId) =>
    categories.find((c) => c.id === categoryId);

  return (
    <Table bordered className="align-middle mt-4">
      <thead className="table-light">
        <tr>
          <th>#</th>
          <th>ID</th>
          <th>Item</th>
          <th>Category</th>
          <th>Price</th>
          <th>Discount</th>
          <th>Amount</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={item.id}>
            <td>{index}</td>
            <td>{item.id}</td>
            <td>{item.title}</td>
            <td>{renderIcon(categoryOf(item.category))}</td>
            <td>{item.sellPrice}</td>
            <td>{item.discount}%</td>
            <td>{item.amount}</td>
            <td>{item.sellPrice * (1 - item.discount / 100) * item.amount}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}