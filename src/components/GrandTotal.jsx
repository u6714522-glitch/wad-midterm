import { Container } from "react-bootstrap";

export default function GrandTotal({ total }) {
  return (
    <Container>
      <div className="fs-5">
        Total: <span className="fw-semibold text-primary">{total}</span>
      </div>
    </Container>
  );
}
