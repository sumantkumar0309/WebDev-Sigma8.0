import React, { useState } from "react";

export default function Form() {
    const [formData, setFormData] = useState({
        fullName: "",
        username: "",
        password: "",
    });

    const handleInputChange = (e) => {
        const fieldName = e.target.name;
        const newValue = e.target.value;

        setFormData((prevData) => ({
            ...prevData,
            [fieldName]: newValue,
        }));
    };

    let handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        setFormData({
            fullName: "",
            username: "",
            password: "",
        });
    }

    return (
        <form  >
            <label htmlFor="fullName">Full Name: </label>
            <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your name"
                value={formData.fullName}
                onChange={handleInputChange}
            />

            <br />
            <br />

            <label htmlFor="username">Username: </label>
            <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleInputChange}
            />

            <br />
            <br />


            <label htmlFor="password">Password: </label>
            <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
            />
            <br />
            <br />

            <button type="submit">Submit</button>
        </form>
    );
}