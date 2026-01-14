"use client";

import Image from "next/image";
import carwash1 from "../app/src/images/carwash-1.png";

const services = [
  {
    title: "Automatic Car Wash",
    description:
      "Our automated systems deliver a complete wash in just 5 minutes without compromising quality.",
    image: carwash1,
  },
  {
    title: "Interior Detailing",
    description:
      "Our automated systems deliver a complete wash in just 5 minutes without compromising quality.",
    image: carwash1,
  },
  {
    title: "Body Scratch Remover",
    description:
      "Our automated systems deliver a complete wash in just 5 minutes without compromising quality.",
    image: carwash1,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-primary-dark to-black"
    >
      <div className="container max-w-7xl mx-auto px-4 text-center">
        <span className="inline-flex items-center justify-center bg-[#F59921]/20 text-primary-orange px-4 py-2 rounded-full text-sm font-semibold mb-10 min-w-[148px] min-h-[40px]">
          Services
        </span>
        <h2 className="text-4xl md:text-[80px] font-bold text-center mb-[80px]">
          Car Wash Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#111111] rounded-lg overflow-hidden border border-[#111111] hover:border-primary-orange transition p-6"
            >
              <div className="relative">
                <img
                  src={service.image.src}
                  alt={service.title}
                  className="object-cover relative z-0 rounded-lg"
                />
              </div>
              <div className="pt-6 text-left">
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-300">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
