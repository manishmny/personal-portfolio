import { motion } from "framer-motion";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { styles } from "../styles";

import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { astronaut } from "../assets";
import { useForm } from "react-hook-form";
import swal from "sweetalert";

const Contact = () => {
  const apiUrl = import.meta.env.VITE_APP_API_URL;
  const apiKey = import.meta.env.VITE_APP_API_KEY;

  const formRef = useRef();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors: errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await fetch(`${apiUrl}/api/inquiry`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      setLoading(false);
      swal({
        title: "Thank you!",
        text: "I will get back to you as soon as possible.",
        icon: "success",
        button: false,
        timer: 4000,
      });
      reset({
        name: "",
        email: "",
        message: "",
      });
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 4000);
    } catch (error) {
      setLoading(false);
      console.log(error);
      swal({
        title: "Error!",
        text: "Something went wrong!",
        icon: "error",
        button: false,
        timer: 3000,
      });
    }

    // emailjs
    //   .send(
    //     "",
    //     "",
    //     {
    //       from_name: form.name,
    //       to_name: "Manish",
    //       from_email: form.email,
    //       to_email: "kamalwamanish@gmail.com",
    //       message: form.message,
    //     },
    //     ""
    //   )
    //   .then(
    //     () => {
    //       setLoading(false);
    //       alert("Thank you. I will get back to you as soon as possible.");

    //       setForm({
    //         name: "",
    //         email: "",
    //         message: "",
    //       });
    //       reset({
    //         name: "",
    //         email: "",
    //         message: "",
    //       });
    //     },
    //     (error) => {
    //       setLoading(false);
    //       console.log(error);

    //       alert("Something went wrong.");
    //     }
    //   );
  };

  return (
    <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit(onSubmit)}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              // value={form.name}
              {...register("name", {
                required: true,
                // onChange: (e) => handleChange(e),
              })}
              placeholder="What's your name"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
            {errors.name && (
              <span className="py-4 text-[12px] text-secondary">
                Please enter your name
              </span>
            )}
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              // value={form.email}
              {...register("email", {
                required: "Please enter your email",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
                // onChange: (e) => handleChange(e),
              })}
              placeholder="What's your email"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
            {errors.email && (
              <span className="py-4 text-[12px] text-secondary">
                {errors.email.message}
              </span>
            )}
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Message</span>
            <textarea
              rows="7"
              name="message"
              // value={form.message}
              {...register("message", {
                required: true,
                // onChange: (e) => handleChange(e),
              })}
              placeholder="What's do you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium"
            />
            {errors.message && (
              <span className="py-4 text-[12px] text-secondary">
                Please enter your message
              </span>
            )}
          </label>

          <button
            type="submit"
            className="bg-tertiary py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl"
          >
            {loading ? "Sending.." : "Send"}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <img loading="lazy"
          src={astronaut}
          className="w-full h-full xl:w-3/5 m-auto object-contain"
          alt="astronaut"
        />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
