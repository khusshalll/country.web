import { useState } from "react";
import axios from "axios"
import SplashCursor from "../Components/SplashCursor";  
function Contact() {
const [name , setName] = useState("");
const [email , setEmail] = useState("");
const [text , setText] = useState("");

 const handleSubmit = (e) => {

    if (!name.trim()|| !email.trim()||!text.trim()){
        alert("all fields are require")
        return
    }
    e.preventDefault();
    const url = "https://697adf9e0e6ff62c3c5a51f8.mockapi.io/wolrd-atlas";
    
    // POST structure: (url, data, config)
    axios.post(url, { name, email, message: text })

      .then(res => console.log("Success:", res.data))
      
      .catch(err => console.error("Error:", err));
        setName("");
        setEmail("");
        setText("");
        alert("request send")
  };

  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>

      <div className="contact-wrapper container">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control"
            placeholder="enter your name"
            name="username"
            required
            value={name} 
            autoComplete="off"
            onChange={(e)=>{
                setName(e.target.value)
            
            }}
          />
          

          <input
            type="email"
            className="form-control"
            placeholder="Enter you email"
            name="email"
            required
            value={email} 
            autoComplete="off"
            onChange={(e)=>{
            setEmail(e.target.value)
            }}
          />

          <textarea
            className="form-control"
            rows="10"
            placeholder="Enter your message"
            name="message"
            required
            value={text} 
            autoComplete="off"
            onChange={(e)=>{
                setText(e.target.value)
            }}
          ></textarea>

          <button onClick={handleSubmit} type="submit" value="send">
            Send
          </button>
        </form>
      </div>
      <SplashCursor/>
    </section>
  );
};
export default Contact