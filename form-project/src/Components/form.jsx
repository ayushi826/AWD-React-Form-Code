import { useState } from "react";

const App = () => {
  const [formData, setFormData] = useState({ name: "", branch: "" });

  const handleData = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 min-h-screen">
      <h1 className="text-2xl font-bold">Students Form</h1>

      <form
        className="w-60 flex flex-col gap-4 px-4 pt-6 pb-6 border-2"
        onSubmit={handleSubmit}
      >
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          onChange={handleData}
          className="border p-1"
        />

        <label>Branch</label>
        <input
          type="text"
          name="branch"
          placeholder="Enter your branch"
          onChange={handleData}
          className="border p-1"
        />

        <button className="border rounded-2xl bg-blue-700 text-white py-1">
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;