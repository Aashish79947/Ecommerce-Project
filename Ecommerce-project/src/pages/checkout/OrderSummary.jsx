import { DeliveryOptions } from "./DeliveryOptions";
import { CartItemDetails } from "./CartItemDetails";
import { DeliveryDate } from "./DeliveryDate";


export function OrderSummary({ cart, deliveryOptions }) {
    return (
        <div className="order-summary">

            {deliveryOptions.length > 0 && cart.map((CartItem) => {
                const selectDeliveryOption = deliveryOptions.find((deliveryOption) => {
                    return (deliveryOption.id === CartItem.deliveryOptionId);
                })

                return (
                    <div key={CartItem.productId} className="cart-item-container">

                        <DeliveryDate selectDeliveryOption={selectDeliveryOption} />

                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={CartItem.product.image} />

                            <CartItemDetails CartItem={CartItem} />

                            <DeliveryOptions deliveryOptions={deliveryOptions} CartItem={CartItem} />
                        </div>
                    </div>
                );
            })}



        </div>
    );
}