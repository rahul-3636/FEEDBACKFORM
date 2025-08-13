import React, {useState} from "react";
import axios from "axios";

export default function FeedbackForm() {
  const [form, setForm] = useState({name: "", email: "", message: ""});
  const [status, setStatus] = useState("");
  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.post("http://localhost:5000/feedback", form); //"http://localhost:5000/feedback"
        setStatus("Feedback submitted successfully!");
        setForm({name: "", email: "", message: ""});
    } catch (error) {
        setStatus("Failed to submit feedback. Please try again.");
    }   
};

return  (
    <div style={{padding: "20px"}}>
        <h2>feedback form</h2>
        <form onSubmit={handleSubmit}>
            <input
            name="name"
            placeholder="your name"
            value={form.name}
            onChange={handleChange}
            required
            /><br /><br />
            <input
            type="email"
            name="email"
            placeholder="your email"
            value={form.email}
            onChange={handleChange}
            required
            /><br /><br />
            <textarea
            name="message"
            placeholder="your feedback"
            value={form.message}
            onChange={handleChange}
            required
            /><br /><br />
            <button type="submit">Submit Feedback</button>
            
        </form>
        {status && <p>{status}</p>}
    </div>  
    
);
}