import { it, expect, describe, vi, beforeEach } from "vitest";
import PaymentSummary from "./PaymentSummary";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router";
import userEvent from "@testing-library/user-event";
vi.mock('axios');
describe("test the PaymentSummary component.", () => {
  let paymentSummary;
  let loadCart;

  beforeEach(() => {
    paymentSummary = {
      totalItems: 1,
      productCostCents: 1899,
      shippingCostCents: 999,
      totalCostBeforeTaxCents: 2898,
      taxCents: 290,
      totalCostCents: 3188,
    };
    loadCart = vi.fn();
  });

  it("checks the amount in each payment summary row.", async () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>,
    );
    const paymentSummaryRows = await screen.findAllByTestId(
      "payment-summary-row",
    );
    expect(
      within(paymentSummaryRows[0]).getByText("$18.99"),
    ).toBeInTheDocument();
    expect(paymentSummaryRows[1]).toHaveTextContent("$9.99");
    expect(paymentSummaryRows[2]).toHaveTextContent("$28.98");
    expect(paymentSummaryRows[3]).toHaveTextContent("$2.90");
    expect(paymentSummaryRows[4]).toHaveTextContent("$31.88");
  });
  it('clicks the place order button.',async ()=>{
    function Location(){
        const location = useLocation();
        return (
            <div data-testid="url-path">
                {location.pathname}
            </div>
        )
    }
    render(<MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
        <Location/>
        </MemoryRouter>)
        const user = userEvent.setup();
        await user.click(screen.getByTestId('place-order-button'));
        expect(screen.getByTestId('url-path')).toHaveTextContent('/orders')
  })
});
