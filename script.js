const billingButtons = document.querySelectorAll(".billing-option");
const prices = document.querySelectorAll(".price");
const details = document.querySelectorAll(".billing-detail[data-detail-monthly]");
const billingNote = document.getElementById("billing-note");

function setBillingPeriod(period) {
  billingButtons.forEach(button => {
    const selected = button.dataset.billing === period;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  prices.forEach(price => {
    price.textContent = price.dataset[period];
  });

  details.forEach(detail => {
    detail.textContent = period === "yearly"
      ? detail.dataset.detailYearly
      : detail.dataset.detailMonthly;
  });

  billingNote.textContent = period === "yearly"
    ? "Yearly billing selected. Prices show the discounted monthly equivalent."
    : "Billed monthly. Change plans anytime.";
}

billingButtons.forEach(button => {
  button.addEventListener("click", () => setBillingPeriod(button.dataset.billing));
});

setBillingPeriod("monthly");
