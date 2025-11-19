import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Cart = ({ cart1 = [], name, gender, number, removeFromCart}) => {
  console.log("cart1", cart1);
  const [quantities, setQuantities] = useState({});

  const navigate = useNavigate();

  const handleGenerateBill = () => {
    const updatedCart = cart1.map((item) => ({
      ...item,
      qty: quantities[item.id] || 1,
    }));

    navigate("/Bill", {
      state: {
        name,
        gender,
        number,
        cart: updatedCart,
        
      },
    });
  };

  const increaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 1) - 1, 1), // prevent going below 1
    }));
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 max-h-[400px] overflow-y-auto pr-2 mt-10">
        {cart1.map((item, index) => {
          const Qty = quantities[item.id] || 1;
          return (
            <div
              key={item.id}
              className="border border-gray-300 rounded-2xl p-4 bg-white shadow-md hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                {item.name}
              </h3>
              <p className="text-sm text-gray-600 mt-4 mb-4">
                Price: ₹{item.price * Qty}
              </p>
              <div className="flex justify-around">
                <button
                  className="bg-red-500 w-8 h-8 rounded-full text-white font-bold hover:bg-red-600 transition"
                  onClick={() => decreaseQty(item.id)}
                >
                  -
                </button>
                <h3>{Qty}</h3>
                <button
                  className="bg-green-500 w-8 h-8 rounded-full text-white font-bold hover:bg-green-600 transition"
                  onClick={() => increaseQty(item.id)}
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
              
              >
                ✖
              </button>
            </div>
          );
        })}
      </div>
      <button
        onClick={handleGenerateBill}
        className=" cursor-pointer bg-gradient-to-r from-green-500 to-lime-500 mt-6 w-full py-4 rounded-xl text-xl text-white font-semibold hover:from-green-600 hover:to-lime-600 transition"
      >
        Generate Bill
      </button>
    </>
  );
};

export default Cart;
