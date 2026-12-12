function findSelectedDeliveryOption(deliveryOptions, cartItem){
    const selectedDeliveryOption = deliveryOptions.find(
              (deliveryOption) => {
                return deliveryOption.id === cartItem.deliveryOptionId;
              },
            );
    return selectedDeliveryOption;
}
export default findSelectedDeliveryOption;