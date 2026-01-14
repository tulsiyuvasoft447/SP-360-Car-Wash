"use client";

import Image from "next/image";
import listIcon from "../app/src/images/list-icon.svg";

const vehicleTypes = {
  S: "Hatchback",
  M: "Sedan",
  L: "C SUV",
  XL: "MPV and complete SUV",
};

const pricingPlans = [
  {
    title: "5 Min Wash",
    description: "Full body wash without under chassis wash",
    prices: {
      S: "₹499",
      M: "₹599",
      L: "₹699",
      XL: "₹749",
    },
    features: [
      "Pressure Included",
      "Exterior Wash",
      "Shine & Dry",
      "Wheel Clean",
    ],
    isSpecial: false,
  },
  {
    title: "Quick Wash",
    description: "Full body wash and under chassis wash",
    prices: {
      S: "₹599",
      M: "₹699",
      L: "₹799",
      XL: "₹849",
    },
    features: [
      "Pressure Included",
      "Exterior Wash",
      "Interior Vacuum",
      "Dashboard Wipe",
      "Window Clean",
    ],
    isSpecial: false,
  },
  {
    title: "360° Wash",
    description: "Complete wash and includes dashboard polish, tyre polish",
    prices: {
      S: "₹699",
      M: "₹799",
      L: "₹899",
      XL: "₹949",
    },
    features: [
      "Full Exterior Detail",
      "Complete Interior Clean",
      "Wax Protection",
      "Tire Shine",
      "Air Freshener",
    ],
    isSpecial: false,
  },
  {
    title: "360° Bike Wash",
    description: "Complete bike cleaning with premium care",
    prices: {
      All: "₹499",
    },
    features: [],
    isSpecial: true,
  },
];

export default function Pricing() {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-primary-dark">
      <div className="container max-w-6xl mx-auto px-4 text-center">
        <span className="inline-flex items-center justify-center bg-[#F59921]/20 text-primary-orange px-4 py-2 rounded-full text-sm font-semibold mb-10 min-w-[148px] min-h-[40px]">
          Our Pricing
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          SP360 Pricing
        </h2>
        <p className="text-center text-gray-400 mb-12">
          Choose the perfect wash package for your vehicle. All prices in ₹.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl border-2 p-4 py-10 text-left flex flex-col ${
                plan.isSpecial
                  ? "bg-gradient-to-b from-[#E5591F] via-[#FF8C00] to-[#FFA500] text-primary-dark border-primary-orange"
                  : "bg-[#191919] border-transparent text-white"
              }`}
            >
              <div>
                <h3
                  className={`text-2xl font-semibold mb-2  ${
                    plan.isSpecial
                      ? "text-white"
                      : "bg-gradient-to-b from-[#E5591F] via-[#FF8C00] to-[#FFA500] bg-[length:200%_200%] bg-clip-text text-transparent"
                  }`}
                >
                  {plan.title}
                </h3>
                <p
                  className={`text-sm mb-6 ${
                    plan.isSpecial ? "text-white" : "text-[#AAAAAA]"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <span
                className={`h-[1px] w-full mb-6 ${
                  plan.isSpecial ? "hidden" : "block"
                }`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, #E5591F 0 4px, #FF8C00 0 8px, #191919 0 12px)",
                }}
              ></span>

              <div className={`mb-6 ${plan.isSpecial ? "mt-auto" : ""}`}>
                {plan.prices.All ? (
                  <div className="text-lg font-semibold text-white flex justify-center items-center flex-col gap-3">
                    All Bikes
                    <h5 className="bg-black flex justify-center items-center py-2 w-full rounded">
                      {plan.prices.All}
                    </h5>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {Object.entries(vehicleTypes).map(
                      ([code, label]) =>
                        plan.prices[code as keyof typeof plan.prices] && (
                          <li key={code} className="flex justify-between">
                            <div className="flex flex-col gap-1">
                              <h4 className="text-lg font-semibold bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
                                {code}
                              </h4>
                              <p className="text-xs text-[#AAAAAA]">{label}</p>
                            </div>
                            <div className="inline-flex items-center justify-center bg-black px-3 py-2 rounded">
                              <h1 className="text-lg font-semibold bg-gradient-to-r from-[#E5591F] via-[#FF8C00] to-[#FFA500] bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
                                {plan.prices[code as keyof typeof plan.prices]}
                              </h1>
                            </div>
                          </li>
                        )
                    )}
                  </ul>
                )}
              </div>
              <span
                className={`h-[1px] w-full mb-6 ${
                  plan.isSpecial ? "hidden" : "block"
                }`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, #E5591F 0 4px, #FF8C00 0 8px, #191919 0 12px)",
                }}
              ></span>
              <div className="space-y-2">
                {plan.features?.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Image src={listIcon} alt="list" width={14} height={14} />
                    <p className="text-xs">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
