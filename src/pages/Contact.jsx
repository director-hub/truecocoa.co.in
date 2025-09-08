import React from "react";

export default function Contact() {
  return (
    <section className="max-w-lg mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-[#602020]">Contact Us</h2>
      <div className="bg-white rounded-lg shadow p-4 text-[#602020] space-y-2">
        <div>
          <span className="font-semibold">Phone:</span> <a href="tel:+919441506026">+91 9441506026</a>
        </div>
        <div>
          <span className="font-semibold">Email:</span> <a href="mailto:sales@truecocoa.co.in">sales@truecocoa.co.in</a>
        </div>
        <div>
          <span className="font-semibold">Website:</span> <a href="https://www.truecocoa.co.in" target="_blank" rel="noopener noreferrer">www.truecocoa.co.in</a>
        </div>
        <div>
          <span className="font-semibold">Made in:</span> Rayalaseema
        </div>
      </div>
    </section>
  );
}