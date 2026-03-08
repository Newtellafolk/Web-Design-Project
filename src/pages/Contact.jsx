import { useState } from "react";

function Contact() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const validate = () => {

        let newErrors = {};

        if (!form.name) {
            newErrors.name = "Name is required";
        }

        if (!form.email) {
            newErrors.email = "Email is required";
        } else if (!form.email.includes("@")) {
            newErrors.email = "Invalid email";
        }

        if (!form.message) {
            newErrors.message = "Message is required";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            alert("Message sent!");
            setForm({
                name: "",
                email: "",
                message: ""
            });
            setErrors({});
        }
    };

    return (
        <div className="max-w-xl mx-auto py-16 px-6">

            <h1 className="text-5xl font-semibold mb-8">
                Contact Us
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                    <label className="text-2xl block mb-2">Name:</label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                    />

                    {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label className="text-2xl block mb-2">Email:</label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                    />

                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label className="text-2xl block mb-2">Message:</label>

                    <textarea
                        name="message"
                        rows="4"
                        value={form.message}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                    />

                    {errors.message && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    className="text-2xl bg-green-600 text-white px-8 py-3 rounded-full hover:bg-green-600"
                >
                    Send Message
                </button>

            </form>
        </div>
    );
}

export default Contact;