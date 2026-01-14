"use client";

import Image from "next/image";
import { useState } from "react";
import minusIcon from "../app/src/images/minus-icon.svg";
import plusIcon from "../app/src/images/plus-icon.svg";

const faqs = [
  {
    question: "How long does a car wash take?",
    answer:
      "Our 5 min Wash lives up to its name - just 5 minutes for a complete exterior deck. Quick wash takes about 15-20 minutes, and our comprehensive 360° Wash takes approximately 30-35 minutes, depending on vehicle size.",
  },
  {
    question: "Is the automatic wash safe for my car's paint?",
    answer:
      "Yes, absolutely! Our touchless technology uses high-pressure water and specialized cleaning solutions that are completely safe for your car's paint. There's no physical contact, so no scratches or damage.",
  },
  {
    question: "Do I need to make an appointment?",
    answer:
      "No appointment needed! We operate on a walk-in basis. However, during peak hours, there might be a short wait. We recommend visiting during off-peak hours for the fastest service.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, credit/debit cards, UPI, and digital wallets. We also offer contactless payment options for your convenience.",
  },
  {
    question: "Do you offer any membership or subscription plans?",
    answer:
      "Yes! We offer various membership plans that provide discounts and priority service. Contact us for more details about our membership options.",
  },
  {
    question: "What's included in the 360° Wash?",
    answer:
      "The 360° Wash includes full exterior detailing, complete interior cleaning, wax protection, tire shine, and air freshener. It's our most comprehensive service package.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 bg-primary-dark">
      <div className="container mx-auto px-4 text-center">
        <span className="inline-flex items-center justify-center bg-[#F59921]/20 text-primary-orange px-4 py-2 rounded-full text-sm font-semibold mb-10 min-w-[148px] min-h-[40px]">
          Questions
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          FAQ
        </h2>
        <div className="max-w-3xl mx-auto space-y-4 text-left">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-[#111] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-800 transition"
              >
                <span className="font-semibold text-lg bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Image src={minusIcon} alt="chevron" />
                ) : (
                  <Image src={plusIcon} alt="chevron" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 ">
                  <p className="text-gray-300 text-xs">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
