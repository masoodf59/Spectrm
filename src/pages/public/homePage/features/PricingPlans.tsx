import { Check, DollarSign } from "lucide-react";
import React from "react";

interface PricingPlan {
  id: string;
  title: string;
  subtitle?: string;
  price: string;
  period?: string;
  features: string[];
  buttonLabel: string;
  highlighted?: boolean;
}
const PricingCard: React.FC<{ plan: PricingPlan }> = ({ plan }) => {
  if (plan.highlighted) {
    return (
      <div className="relative rounded-[28px] bg-gradient-to-r from-[#C71692] to-[#FE582B] p-[2px]">
        <div className="flex h-full flex-col rounded-2xl overflow-hidden">
          <div className="py-3 text-center">
            <span className="text-sm font-semibold uppercase text-white">
              MOST POPULAR PLAN
            </span>
          </div>

          <div className="flex flex-col p-6 bg-white rounded-[28px]">
            <p className="text-xl font-bold text-[#1C1C1C]">{plan.title}</p>
            {plan.subtitle && (
              <p className="mt-1 text-sm text-gray-500">{plan.subtitle}</p>
            )}

            <div className="mt-4 flex items-end gap-1">
              <span className="text-5xl font-bold text-gray-900">
                {plan.price}
              </span>
              {plan.period && (
                <span className="mb-1 text-sm text-gray-500">
                  / {plan.period}
                </span>
              )}
            </div>

            <hr className="my-1 text-gray-200" />

            <p className="my-4 text-sm font-semibold text-gray-900">
              Plan Includes:
            </p>

            <ul className="space-y-3 flex-1">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className=" flex h-[18px] w-[18px]  items-center justify-center rounded-full bg-orange-500 text-white text-xs">
                    <Check color="white" size={15} />
                  </span>
                  <span className="text-md text-[#1C1C1C]">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="mt-8 w-full rounded-full bg-gradient-to-r from-[#C71692] to-[#FE582B] px-4 py-3 text-sm font-semibold text-white hover:opacity-90">
              {plan.buttonLabel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[480px] rounded-[24px] border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-xl font-bold text-[#1C1C1C]">{plan.title}</p>
      {plan.subtitle && (
        <p className="mt-1 text-sm text-gray-500">{plan.subtitle}</p>
      )}

      <div className="mt-4">
        <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
        {plan.period && (
          <span className="text-sm text-gray-500"> / {plan.period}</span>
        )}
      </div>
      <hr className="my-1 text-gray-200" />

      <ul className="mt-6 space-y-3 flex-1">
        {plan?.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="flex h-[18px] w-[18px]  items-center justify-center rounded-full bg-orange-500 text-white text-xs">
              <Check color="white" size={15} />
            </span>
            <span className="text-md text-[#1C1C1C]">{feature}</span>
          </li>
        ))}
      </ul>

      <button className="mt-8 w-full rounded-full bg-[#EDF4FF1A] border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">
        {plan.buttonLabel}
      </button>
    </div>
  );
};

const Pricing: React.FC = () => {
  const plans: PricingPlan[] = [
    {
      id: "starter",
      title: "Starter",
      subtitle: "Perfect for small clinics",
      price: "$199",
      period: "mo",
      features: [
        "Up to 50 learners",
        "3 therapist accounts",
        "Basic reporting",
        "Email support",
        "Mobile app access",
      ],
      buttonLabel: "Choose Basic",
    },
    {
      id: "professional",
      title: "Professional",
      subtitle: "Most popular for growing clinics",
      price: "$499",
      period: "mo",
      features: [
        "Up to 200 learners",
        "Unlimited therapists",
        "Advanced analytics",
        "Priority support",
        "Custom integrations",
      ],
      buttonLabel: "Choose Platinum",
      highlighted: true,
    },
    {
      id: "enterprise",
      title: "Enterprise",
      subtitle: "For large organizations",
      price: "Custom",
      features: [
        "Up to 50 learners",
        "3 therapist accounts",
        "Basic reporting",
        "Email support",
        "Mobile app access",
      ],
      buttonLabel: "Choose Premium",
    },
  ];

  return (
    <section id="pricing" className="bg-white lg:pt-20 pt-7">
      <div className="mx-auto max-w-6xl px-6">
        <div className="w-full flex flex-col whitespace-wrap justify-center items-center text-center">
          <p className="text-md flex items-center gap-1">
            <DollarSign color="#FA5136" /> TRANSPARENT PRICING
          </p>

          <h2 className="mt-2 lg:text-5xl text-4xl font-medium text-gray-900">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-[#C71692] to-[#FE582B] font-bold bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>

          <p className="max-w-[600px] mt-4 text-xl whitespace-wrap break-words text-[#4A5565]">
            Flexible pricing options designed to scale with your clinic's
            growth. Start with a 14-day free trial, no credit card required.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 items-end">
          {plans?.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
