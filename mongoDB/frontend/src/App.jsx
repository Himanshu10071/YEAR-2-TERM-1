import React, { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";
import { GoogleGenAI } from "@google/genai";

function App() {
  const [file, setFile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    occupation: "",
    sex: "",
  });

  function  handleChangeFile(e) {
    setFile(e.target.files[0]);
    console.dir(file);
  }

  useEffect(() => {
    console.dir(file)
  }, [file]);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e){
    e.preventDefault();
    console.log(formData);

    try {
      const response = await axios({
        method: 'post',
        url: 'http://localhost:8005/api/submit',
        data: formData,
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Server response:', response);
    } catch (error) {
      console.error('Submission error:', error);
    }

    setFormData(formData => ({
      ...formData,
      name: '',
      age: '',
      occupation: '',
      sex: ''
    }))

  }





  async function allUsersFromDB(){
    try{
      const res = await axios({
        method: 'get',
        url: 'http://localhost:8005/api/allUsers',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log(res.data);
    }
    catch(err){
      console.log(err);
    }


    const ai = new GoogleGenAI({apiKey: "AIzaSyCil_FH740fP3rF6P185IM_ms1X3qw7mkw"});

    async function main() {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Explain how AI works in a 100 word paragraph.",
      });
      console.log(response.text);
    }

    // main();
  }



  async function parsePDF(){

    try {
      
      const formData = new FormData();
      formData.append("file", file); 

      const res = await axios.post("http://localhost:8005/api/parsePDF", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("File data:", res.data);
    } 
    catch (err) {
      console.error("Error uploading file:", err);
    }

  }






  return (
    <>
    <div className="container">
      <h1>User Form</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Enter your name"
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Age:
          <input
            type="number"
            name="age"
            value={formData.age}
            placeholder="Enter your age"
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Occupation:
          <input
            type="text"
            name="occupation"
            value={formData.occupation}
            placeholder="Enter your occupation"
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Sex:
          <select
            name="sex"
            required
            onChange={handleChange}
            value={formData.sex}
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <button type="submit">Submit</button>
      </form>
      <button onClick={allUsersFromDB}>All Users</button>
    </div>

    <input type="file" onChange={handleChangeFile}/>
    <button onClick={parsePDF}>Get File Data</button>
  </>
  );
}

export default App;
