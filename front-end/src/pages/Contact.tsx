"use client";
import { BackgroundLines } from "@/components/ui/background-lines";
import { motion } from "framer-motion";
import { useState } from "react";
import { MagicCard } from "@/components/ui/magic-card";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (submitStatus.type) setSubmitStatus({ type: null, message: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const subject = `Portfolio Contact from ${formData.name}`;
      const body = `Hi Kabil,\n\n${formData.message}\n\nYou can reach me at: ${formData.email}`;
      const mailtoLink = `mailto:kabilrs.dev@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoLink;

      setSubmitStatus({
        type: "success",
        message:
          "Opening your email client... Please send the email to complete!",
      });

      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setSubmitStatus({ type: null, message: "" });
      }, 5000);
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <BackgroundLines className="fixed inset-0 -z-10 w-full h-full">

      <div className="relative min-h-screen w-full flex flex-col items-center justify-start text-white py-20 overflow-y-auto">
        <MagicCard>
        <motion.div
          className="bg-black/40 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg p-10 max-w-lg w-[90%] mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Get in Touch ✉️
          </h1>
          <p className="text-center text-gray-300 mb-8">
            Feel free to contact me for collaborations, freelance work, or just
            to say hi!
          </p>

          {/* Status Message */}
          {submitStatus.type && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mb-6 p-4 rounded-lg ${
                submitStatus.type === "success"
                  ? "bg-green-500/20 border border-green-500/50 text-green-300"
                  : "bg-red-500/20 border border-red-500/50 text-red-300"
              }`}
            >
              {submitStatus.message}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full p-3 rounded-lg bg-black/60 border border-gray-700 focus:border-cyan-400 outline-none text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full p-3 rounded-lg bg-black/60 border border-gray-700 focus:border-cyan-400 outline-none text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-300">
                Message
              </label>
              <textarea
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                rows={5}
                className="w-full p-3 rounded-lg bg-black/60 border border-gray-700 focus:border-cyan-400 outline-none text-white resize-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <motion.button
              whileHover={!isSubmitting ? { scale: 1.05 } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-blue-500 to-cyan-400 text-black font-semibold py-3 rounded-lg mt-4 hover:shadow-[0_0_15px_#22d3ee] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-black"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Opening...
                </>
              ) : (
                "Send Message"
              )}
            </motion.button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-sm text-gray-400 mb-2">
              Or reach out directly:
            </p>
            <a
              href="mailto:kabilrs.dev@gmail.com"
              className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
            >
              kabilrs.dev@gmail.com
            </a>
          </div>
        </motion.div>
        </MagicCard>
      </div>
      </BackgroundLines>
    </>
  );
};

export default Contact;
