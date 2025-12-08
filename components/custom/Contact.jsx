"use client";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import Alert from "../custom/Alert";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await emailjs.send(
        "service_w5ahx1e",
        "template_x196v6p",
        {
          from_name: formData.name,
          to_name: "Sumit Rauthan",
          from_email: formData.email,
          to_email: "sumitrauthan413@gmail.com",
          message: formData.message,
        },
        "g1qgcHnEZo8u-Ns-U"
      );

      setIsLoading(false);
      setFormData({ name: "", email: "", message: "" });
      showAlertMessage("success", "Your message has been sent!");
    } catch (error) {
      setIsLoading(false);
      showAlertMessage("danger", "Something went wrong!");
    }
  };

  return (
    <section className="relative py-20 flex items-center justify-center hover:scale-110">
      {showAlert && <Alert type={alertType} text={alertMessage} />}

      <div className="w-full max-w-lg mx-auto p-8 rounded-2xl shadow-xl bg-neutral-900/60 backdrop-blur-lg border border-white/10 hover:bg-gray-600">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-white">Let’s Talk</h2>
          <p className="text-neutral-400 mt-3 leading-relaxed">
            Whether you’re planning a new project, improving your platform, or
            building something unique, I'm here to help.
          </p>

          <a
            href="/resume.pdf"
            target="_blank"
            className="mt-6 inline-block px-5 py-2.5 rounded-lg bg-gradient-to-r from-lavender to-royal text-black font-semibold hover:opacity-90 transition hover:text-white"
          >
            Download My Resume
          </a>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="text-sm text-neutral-300 font-medium"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Full Name... "
              value={formData.name}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-royal"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="text-sm text-neutral-300 font-medium"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email..."
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-royal"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="text-sm text-neutral-300 font-medium"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Share your thoughts..."
              value={formData.message}
              onChange={handleChange}
              className="w-full mt-2 px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-royal"
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-lg bg-gradient-to-r from-lavender to-royal text-black hover:opacity-90 transition cursor-pointer hover:text-white"
          >
            {!isLoading ? "Send Message" : "Sending..."}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
