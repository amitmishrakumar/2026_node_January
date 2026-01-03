import { useState } from "react";
import axios from 'axios'
export default function SignUp_Page() {

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");

    const handleClick = () => {
        axios.post("http://localhost:5000/signup", {
            name: name,
            age: age,
            email: email
        });

        alert("Data sent");
    };

    return (
        <div>
            <h1>Form Data</h1>

            <input
                type="text"
                placeholder="Enter the name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br /><br />

            <input
                type="text"
                placeholder="Enter the age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />
            <br /><br />

            <input
                type="text"
                placeholder="Enter the email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />

            <button onClick={handleClick}>Click Me</button>
        </div>
    );
}
