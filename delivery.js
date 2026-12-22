'use strict'
//Delivery Calculator
function evaluateDelivery(orderTotal, distanceKm, isMember) {
  // data
  const baseFee = 3;
  const perKmFee = 0.5;

  // calculation
  const calculatedFee = baseFee + perKmFee * distanceKm;

  // decision
  let isFreeDelivery;
  let deliveryFee;

  if (isMember || orderTotal >= 50) {
    isFreeDelivery = true;
    deliveryFee = 0;
  } else {
    isFreeDelivery = false;
    deliveryFee = calculatedFee;
  }

  // result
  const totalToPay = orderTotal + deliveryFee;
  const statusText = isFreeDelivery
    ? 'უფასო მიტანა'
    : `მიტანის საფასური ${deliveryFee.toFixed(2)}`;

  return `შეკვეთა ${orderTotal.toFixed(2)} (${distanceKm} კმ): ${statusText}; სულ გადასახდელია ${totalToPay.toFixed(2)}.`;
}

const testCases = [
  { name: 'წევრი', orderTotal: 20, distanceKm: 6, isMember: true },
  { name: 'დიდი შეკვეთა', orderTotal: 50, distanceKm: 10, isMember: false },
  { name: 'პატარა შეკვეთა შორს', orderTotal: 42, distanceKm: 6, isMember: false },
];

for (const test of testCases) {
  const output = evaluateDelivery(test.orderTotal, test.distanceKm, test.isMember);
  console.log(`[${test.name}] ${output}`);
}
