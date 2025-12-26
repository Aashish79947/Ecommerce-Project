import { formatMoney } from "../../utils/money";


export function CartItemDetails({ CartItem }) {
    return (
        <div className="cart-item-details">
            <div className="product-name">
                {CartItem.product.name}
            </div>
            <div className="product-price">
                {formatMoney(CartItem.product.priceCents)}
            </div>
            <div className="product-quantity">
                <span>
                    Quantity: <span className="quantity-label">{CartItem.quantity}</span>
                </span>
                <span className="update-quantity-link link-primary">
                    Update
                </span>
                <span className="delete-quantity-link link-primary">
                    Delete
                </span>
            </div>
        </div>
    );
}