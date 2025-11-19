import { useLocation } from "react-router-dom";
import { useState } from "react";

const Bill = () => {
  const { state } = useLocation();
  const { name, number, gender, cart = [] } = state || {};

  const [carryBag, setCarryBag] = useState(null);

  const getDiscountedTotal = (item) => {
    const { price, qty } = item;
    let discount = 0;
    if (qty > 9) discount = 0.15;
    else if (qty > 4) discount = 0.10;
    else if (qty > 1) discount = 0.05;
    return qty * price * (1 - discount);
  };

  const originalTotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const discountedTotal = cart.reduce((sum, item) => sum + getDiscountedTotal(item), 0);
  const carryBagCharge = carryBag === "yes" ? 10 : 0;
  const gst = discountedTotal * 0.1;
  const finalAmount = discountedTotal + carryBagCharge + gst;


  if (carryBag === null) {
    return (
      <div className="p-8 bg-amber-50 text-center">
        <h1 className="text-2xl font-bold mb-4">🛍 Do you want a Carry Bag?</h1>
        <div className="flex justify-center gap-8 text-xl">
          <button
            onClick={() => setCarryBag("yes")}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Yes
          </button>
          <button
            onClick={() => setCarryBag("no")}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            No
          </button>
        </div>
      </div>
    );
  }

  
  return (
    <div className="p-8 bg-amber-50">
      <h1 className="text-2xl font-bold mb-4">🧾 Bill Summary</h1>

      <div className="flex justify-between text-xl">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Number:</strong> {number}</p>
        <p><strong>Date:</strong> {new Date().toLocaleDateString("en-GB")}</p>
      </div>

      <hr className="border-dashed my-4" />

      {cart.length > 0 ? (
        <div className="grid grid-cols-5 gap-4 font-medium text-lg">
          <div>
            <h2 className="font-bold underline">Item Name</h2>
            {cart.map((item, idx) => <p key={idx}>{item.name}</p>)}
          </div>
          <div>
            <h2 className="font-bold underline">Price</h2>
            {cart.map((item, idx) => <p key={idx}>₹{item.price}</p>)}
          </div>
          <div>
            <h2 className="font-bold underline">Qty</h2>
            {cart.map((item, idx) => <p key={idx}>{item.qty}</p>)}
          </div>
          <div>
            <h2 className="font-bold underline">Total</h2>
            {cart.map((item, idx) => (
              <p key={idx}>₹{item.qty * item.price}</p>
            ))}
          </div>
          <div>
            <h2 className="font-bold underline">After Discount</h2>
            {cart.map((item, idx) => (
              <p key={idx}>₹{getDiscountedTotal(item).toFixed(2)}</p>
            ))}
          </div>
        </div>
      ) : (
        <p>No items in cart.</p>
      )}

      <hr className="border-dashed my-4" />

    
      <div className="flex justify-between text-left mt-6 text-lg">
        <div>
          <p>🎁 Gift: {gender?.toLowerCase() === "female" ? "Cadbury Silk" : "Ladger Wallet"}</p>
          <p>🛍 Carry Bag:  {carryBag ===  "yes" ? "Yes" : "No "}
 </p>
          <p>📊 GST (10%): </p>
        </div>

        <div className="text-right">
          <p>Original Total: ₹{originalTotal.toFixed(2)}</p>
          <p>Discounted Total: ₹{discountedTotal.toFixed(2)}</p>
          <p>+ Carry Bag: ₹{carryBagCharge}</p>
          <p>+ GST: ₹{gst.toFixed(2)}</p>
          <hr className="my-2" />
          <p className="text-xl font-bold">Final Amount: ₹{finalAmount.toFixed(2)}</p>
        </div>
      </div>

      <hr className="border-dashed  my-4" />

      <div className="text-center text-2xl mt-8 font-semibold text-green-700">
        Thank You! <br /> Visit Again at <strong>D-Mart 🏬</strong>
      </div>
    </div>
  );
};

export default Bill;
