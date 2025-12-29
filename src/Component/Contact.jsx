

import "../App.css";
export default function Contact(){
    const handleform = (formData)=>{
        const formInputData = Object.fromEntries(formData.entries());
   console.log(formInputData);
    }
    return(
        <div className="contact-container">
         <div className="form_box">
            <h1>Contact Us</h1>
            <form action={handleform}>
            <input type="text" placeholder="Enter Your Name"/>
            <input type="text"placeholder="Enter Your Email" />
            <textarea name="" id="" placeholder="Enter Your Message "></textarea>
            <button>Send</button></form>
         </div>
        </div>
    )
}