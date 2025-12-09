import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart, selectCartItems, selectCartTotal, selectCartTax } from '../store/cartSlice';

const dummyProducts = [
    { id: 'p1', price: 6, name: 'My First Book' },
    { id: 'p2', price: 5, name: 'Second Book' },
];

const ShoppingCart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
    const totalAmount = useSelector(selectCartTotal);
    const tax = useSelector(selectCartTax);

    const handleAddToCart = (product) => {
        dispatch(addItem(product));
    };

    const handleRemoveFromCart = (id) => {
        dispatch(removeItem(id));
    };

    const handleClearCart = () => {
        dispatch(clearCart());
    };

    return (
        <div className="card">
            <h2>Exercise 1.2: Redux Shopping Cart</h2>

            <h3>Products</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {dummyProducts.map((product) => (
                    <li key={product.id} style={{ marginBottom: '10px' }}>
                        <span>{product.name} - ${product.price}</span>
                        <button
                            onClick={() => handleAddToCart(product)}
                            style={{ marginLeft: '10px', fontSize: '0.8em' }}
                        >
                            Add to Cart
                        </button>
                    </li>
                ))}
            </ul>

            <h3>Your Cart</h3>
            {cartItems.length === 0 ? <p>No items in cart.</p> : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {cartItems.map((item) => (
                        <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                            <span>{item.name} ({item.quantity}) - ${item.totalPrice}</span>
                            <button
                                onClick={() => handleRemoveFromCart(item.id)}
                                style={{ marginLeft: '10px', padding: '2px 8px' }}
                            >
                                -
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <div style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
                <p><strong>Total Amount:</strong> ${totalAmount.toFixed(2)}</p>
                <p><strong>Tax (10%):</strong> ${tax.toFixed(2)}</p>
                <p><strong>Grand Total:</strong> ${(totalAmount + tax).toFixed(2)}</p>
            </div>

            {cartItems.length > 0 && (
                <button onClick={handleClearCart} style={{ backgroundColor: '#ff4444', color: 'white' }}>
                    Clear Cart
                </button>
            )}
        </div>
    );
};

export default ShoppingCart;
