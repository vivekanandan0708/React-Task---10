import React, { useReducer } from "react";
import "./App.css";

// Initial State
const initialState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  country: "",
  zip: "",
  dob: "",
  gender: ""
};

// Reducer Function
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

const App = () => {
  const [formData, dispatch] = useReducer(formReducer, initialState);

  // Handle Change
  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Form Submitted Successfully!");
  };

  return (
    <div className="container">
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit} className="form">

        <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
        <input name="city" placeholder="City" value={formData.city} onChange={handleChange} />
        <input name="state" placeholder="State" value={formData.state} onChange={handleChange} />
        <input name="country" placeholder="Country" value={formData.country} onChange={handleChange} />
        <input name="zip" placeholder="Zip Code" value={formData.zip} onChange={handleChange} />
        <input name="dob" type="date" value={formData.dob} onChange={handleChange} />

        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <div className="buttons">
          <button type="submit">Submit</button>
          <button type="button" onClick={() => dispatch({ type: "RESET" })}>
            Reset
          </button>
        </div>

      </form>
    </div>
  );
};

export default App;