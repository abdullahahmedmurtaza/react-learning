import { it, expect, describe, vi} from "vitest";
import PaymentSummary from "./PaymentSummary";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";

describe("test the PaymentSummary component.", () => {
    const paymentSummary = {
  "totalItems": 1,
  "productCostCents": 1899,
  "shippingCostCents": 999,
  "totalCostBeforeTaxCents": 2898,
  "taxCents": 290,
  "totalCostCents": 3188
}
const loadCart = vi.fn();
    it('checks the amount in each payment summary row.',async()=>{
        render(
    <MemoryRouter>
      <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
    </MemoryRouter>,
  );
  const paymentSummaryRows = await screen.findAllByTestId("payment-summary-row");
  expect(within(paymentSummaryRows[0]).getByText('$18.99')).toBeInTheDocument();
  expect(paymentSummaryRows[1]).toHaveTextContent('$9.99');
  expect(paymentSummaryRows[2]).toHaveTextContent('$28.98');
  expect(paymentSummaryRows[3]).toHaveTextContent('$2.90');
  expect(paymentSummaryRows[4]).toHaveTextContent('$31.88');
    })
});
