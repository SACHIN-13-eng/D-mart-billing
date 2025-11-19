import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Bg1 from "../assets/Images/bg1.webp"
  
const Login = () => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [gender, setGender] = useState("");
  const navigate = useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (number.length !== 10 || !/^\d{10}$/.test(number)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    // if (!gender) {
    //   alert("Please select a gender.");
    //   return;
    // }

    navigate("/home", { state: { name, gender, number } });
  };

  return (
    <div className="grid justify-center  min-h-screen items-center bg-no-repeat bg-gray-100 bg-cover p-2 " style={{
            backgroundImage: `url(${Bg1})`,}}>
      <h1 className="text-5xl font-bold text-center text-white drop-shadow-lg ">Welcome to De-mart</h1>
      <div className="bg-white/30 backdrop-blur-lg p-8 rounded-3xl shadow-xl w-full max-w-md border border-white/20 ">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Please Enter Your Details
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block mb-1 text-gray-700 font-medium">Name</label>
            <input
              type="text"
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your name"
            />
          </div>

          {/* Mobile Number */}
          <div>
            <label htmlFor="number" className="block mb-1 text-gray-700 font-medium">Mobile Number</label>
            <input
              type="tel"
              id="number"
              required
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              pattern="\d{10}"
              maxLength={10}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter 10-digit mobile number"
            />
          </div>

          {/* Gender */}
          <div>
            <label htmlFor="gender" className="block mb-1 text-gray-600">Select Gender</label>
            <select
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="" disabled>Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
