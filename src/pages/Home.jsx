import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Bg2 from "../assets/Images/bg2.avif"
import Cart from "../component/cart";

const products = [
  { id: 1, name:"Eggs (pcs)", price: 10  },
  { id: 2, name: "Salt (kg)", price: 20  },
  { id: 3, name: "Wheat Flour (kg)", price: 30},
  { id: 4, name: "Potatoes (kg)", price: 40},
  { id: 5, name: "Sugar (kg)", price: 50 },
  { id: 6, name: "Rice (kg)", price: 60  },
  { id: 7, name: "Milk (L)", price: 70 },
  { id: 8, name:  "Tomatoes (kg)", price: 80},
  { id: 9, name: "Tea (g)", price: 90 },
  { id: 10, name:"Cooking Oil (L)", price: 100  },
];

const Home = () => {
  const [buyProducts, setBuyProducts] = useState([]);
  const location = useLocation();
  const { number, gender, name } = location.state;

const removeFromCart = (id) => {
  setBuyProducts((prev) => prev.filter((item) => item.id !== id));
};


  // const increaseQty = (item) => {
  //   setCart((prev) => ({
  //     ...prev,
  //     [item.id]: {
  //       ...item,
  //       qty: prev[item.id]?.qty + 1 || 1,
  //     },
  //   }));
  // };

  // const decreaseQty = (item) => {
  //   setCart((prev) => {
  //     const updatedQty = (prev[item.id]?.qty || 0) - 1;
  //     if (updatedQty <= 0) {
  //       const { [item.id]: removed, ...rest } = prev;
  //       return rest;
  //     }
  //     return {
  //       ...prev,
  //       [item.id]: {
  //         ...item,
  //         qty: updatedQty,
  //       },
  //     };
  //   });
  // };

  const addToCart =  (item) => {
    const { id, name, price } = item;

    const addProduct = {
      id: id,
      name: name,
      
      price: price,
    };

    console.log(buyProducts.includes(item));

    if (!buyProducts.some((p) => p.id === id)) {
      setBuyProducts((prev) => [...prev, addProduct]);
      console.log(buyProducts);
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center p-4" style={{ backgroundImage: `url(${Bg2})` }}>

      <div className="max-w-5xl mx-auto ">
        <div className="bg-white/70 backdrop-blur-sm p-6 mt-2 rounded-2xl mb-8 text-center shadow-md">

          <h2 className="text-3xl font-bold text-blue-500 drop-shadow-md">

            Welcome, to De-mart {name}<br /> please select items
          </h2>
        </div>
<div className="flex flex-col lg:flex-row gap-6 justify-between items-start">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 flex-1">
            {products.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl shadow-md bg-white/80 backdrop-blur-md p-4 m-2 hover:shadow-lg transition-all "
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Price: ₹{item.price}
                </p>
                <button className="bg-gradient-to-r from-green-400 to-lime-400 text-white px-4 py-2 rounded-full hover:from-lime-500 hover:to-green-500 transition-all cursor-pointer"

                  onClick={() => addToCart(item)}
                >
                  Add to cart
                </button>
              </div>
            ))}
          </div>

          <div className="w-full lg:w-[350px] bg-white/90 backdrop-blur-lg border border-white/30 shadow-xl p-6 rounded-3xl mx-auto mt-4 lg:mt-0">

            <h1 className="text-4xl font-bold"> Cart</h1>

            <div className=" grid justify-center ">
             
              <Cart cart1={buyProducts} name={name} gender={gender} number={number} removeFromCart={removeFromCart}/>
            </div>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default Home;
