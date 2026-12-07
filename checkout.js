const checkout = document.querySelector('#checkout');
const orderItems = document.querySelector('#order-items');
const orderTotal = document.querySelector('#order-total');
const payment = document.querySelector('#payment');
const paymentSummary = document.querySelector('#payment-summary');
const confirmOrder = document.querySelector('#confirm-order');
const orderConfirmation = document.querySelector('#order-confirmation');
const cart = new Map();
const money = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
});

function renderOrder() {
    orderItems.replaceChildren();
    let totalPaise = 0;

    for (const [product, quantity] of cart) {
        const name = product.querySelector('h3').textContent.trim();
        const pricePaise = Math.round(
            Number(product.querySelector('span').textContent.replace(/[^\d.]/g, '')) * 100
        );
        totalPaise += pricePaise * quantity;

        const item = document.createElement('li');
        item.textContent = `${name} × ${quantity} — ${money.format(pricePaise * quantity / 100)}`;
        orderItems.append(item);
    }

    const formattedTotal = money.format(totalPaise / 100);
    orderTotal.textContent = `Total: ${formattedTotal}`;
    paymentSummary.hidden = !payment.value;
    paymentSummary.textContent = payment.value
        ? `Please review your total of ${formattedTotal}. Payment method: ${payment.value}. Select Confirm order if everything is correct.`
        : '';
    confirmOrder.disabled = cart.size === 0 || !payment.value;
    return formattedTotal;
}

for (const product of document.querySelectorAll('.pizza-container .card')) {
    const name = product.querySelector('h3').textContent.trim();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'add-to-order';
    button.textContent = 'Add to order';
    button.setAttribute('aria-label', `Add ${name} to order`);
    button.addEventListener('click', () => {
        cart.set(product, (cart.get(product) || 0) + 1);
        checkout.hidden = false;
        renderOrder();
    });
    product.append(button);
}

payment.addEventListener('change', renderOrder);

confirmOrder.addEventListener('click', () => {
    if (cart.size === 0 || !payment.value) return;

    const total = renderOrder();
    document.querySelector('#confirmation-details').textContent =
        `Total: ${total} · Payment method: ${payment.value}.`;
    cart.clear();
    payment.value = '';
    checkout.hidden = true;
    renderOrder();
    orderConfirmation.showModal();
});
