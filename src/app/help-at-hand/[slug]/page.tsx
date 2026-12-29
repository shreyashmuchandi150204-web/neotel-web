"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import SiteShell from "@/components/SiteShell";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_SETS: Record<string, { title: string; items: FaqItem[] }> = {
  "general-faq's": {
    title: "General FAQs",
    items: [
      {
        question: "What is new about the Neotel network?",
        answer:
          "Neotel is launching mobile and home broadband services in Nauru. Neotel will provide services in 4G Plus and 5G Plus spectrum.",
      },
      {
        question: "Can I use my existing mobile handset on Neotel?",
        answer:
          "Yes, you can use your existing Mobile handset with Neotel. For best results on data services we recommend using a 5G Plus enabled handset.",
      },
      {
        question: "How do I get a Neotel connection?",
        answer:
          "For buying a Neotel SIM card, please visit a Neotel retailer near you. Refer to the map to find the nearest retailer. Click here.",
      },
      {
        question: "How much does a new Neotel SIM Card cost?",
        answer:
          "As a launch offer, Neotel SIM cards will be available free of cost for a limited period. The cost of buying SIM cards will be communicated on a later date when the price is fixed.",
      },
      {
        question: "Can I select my mobile number?",
        answer:
          "Yes, you will have the option to select and choose your mobile number from the pool which is active.",
      },
      {
        question: "How do I get started with my Neotel SIM card?",
        answer:
          "Your Neotel SIM Card will be preactivated. Just recharge with your preferred denomination and you are good to go.",
      },
      {
        question: "What are the types of Mobile connections I can buy?",
        answer:
          "You have the option to choose between a Prepaid SIM Card or a Postpaid SIM Card. Prepaid is a flexible choice, giving you control over your spending - recharge whenever it suits you. Postpaid is perfect for those who prefer the convenience of avoiding frequent recharges. Simply use your connection and pay your bill once it’s generated.",
      },
      {
        question: "How can I update my personal information?",
        answer:
          "To update your personal information, visit our nearest store with the required supporting documents. Our staff will assist you in updating the details.",
      },
    ],
  },
  "prepaid-faq's": {
    title: "Prepaid FAQs",
    items: [
      {
        question: "What is the tariff on prepaid connection?",
        answer:
          "Prepaid connections offer a variety of tariff plans to suit your needs. When you recharge your Neotel mobile, you’ll receive a main balance (top-up amount) that can be used for calls, SMS, or data services. We offer exciting top-up options that let you save more and enjoy Neotel services at even lower prices.",
      },
      {
        question:
          "What documents are required for a new prepaid connection?",
        answer:
          "You will need to submit any government issued ID proof and our agents will take your photo while buying a new connection.",
      },
      {
        question:
          "What happens if I run out of balance on my Prepaid connection?",
        answer:
          "If you run out of balance or your top-up limit expires, you won’t be able to make calls, send SMS, or use data services. To resume your services, you’ll need to recharge.",
      },
      {
        question: "How can I check my balance and validity?",
        answer:
          "There are several ways to check these details. You can send an SMS, call our customer service center, or check through the MyNeotel app.",
      },
      {
        question: "How can I block my prepaid SIM if it is lost or stolen?",
        answer:
          "If your SIM is lost or stolen, immediately call our customer care helpline or visit a store to block your SIM. You can request a replacement SIM by providing ID proof.",
      },
      {
        question: "Is there an App for managing my prepaid account?",
        answer:
          "Yes, our MyNeotel mobile App lets you recharge your account, check your balance and usage, view available plans, update your personal information, contact customer support and much more. Download the MyNeotel App now.",
      },
      {
        question: "Can I share my Main Balance with another user?",
        answer:
          "Yes, Neotel offers the option to transfer your main balance to other users. You can use your MyNeotel App to do so.",
      },
      {
        question: "What is the validity of my prepaid recharge?",
        answer:
          "Your main balance has no expiration and will stay in your account until it’s used. However, your top-up will expire after the period specified in your plan.",
      },
      {
        question: "Will my Voice, SMS and Data Allocation roll over?",
        answer:
          "No, your voice, SMS, and data allocation will not roll over after the validity period. All of these will expire once the validity ends.",
      },
      {
        question: "Is there an option for Auto-Renewal of my Prepaid top up plan?",
        answer:
          "Yes, we offer the option for auto-renewal of your prepaid top-up plan. However, we need your consent to charge you for the renewal. You can select this option on the MyNeotel App.",
      },
      {
        question:
          "Can I change my Top up plan even when I have already taken a top up plan?",
        answer:
          "Yes, you can choose a different top-up plan even while your current one is active. However, to avoid losing your allocated Voice, SMS, and Data limits, we recommend selecting a new plan only after you’ve used or the existing plan has expired.",
      },
    ],
  },
  "post-paid-faq's": {
    title: "Postpaid FAQs",
    items: [
      {
        question: "What is a postpaid SIM card?",
        answer:
          "A postpaid SIM card is a mobile service plan where you pay for your usage (calls, texts, and data) at the end of the billing cycle, rather than in advance. You are billed for the services you’ve used during the month, typically with a fixed monthly fee plus any extra usage.",
      },
      {
        question: "How does a postpaid plan work?",
        answer:
          "With a postpaid plan, you will sign a contract or agreement with Neotel. At the end of each billing cycle (usually monthly), you receive a bill based on the usage (data, voice calls, SMS) during that period. You pay the bill at the end of the month, which can include additional charges for exceeding data limits, international calls, or premium services.",
      },
      {
        question: "What are the benefits of a postpaid plan?",
        answer:
          "Higher data limits: Postpaid plans typically offer more data than prepaid plans.\nConvenience: You don’t have to worry about running out of credit or recharging every month.\nRoaming: Postpaid plans often include better international roaming options.\nDevice financing: Some postpaid plans allow you to finance a phone or device as part of your plan, making it more affordable upfront.",
      },
      {
        question: "Can I switch from a prepaid to a postpaid plan?",
        answer:
          "Yes, you can switch from a prepaid to a postpaid plan anytime. Please contact our customer care for assistance.\n\nPhone (Local): 123\nPhone (International): +674 2222123\nEmail: support@neotel.nr\n\nMailing Address:\nTelikom Nauru Corporation t/a Neotel,\nGround Floor Civic Centre, Aiwo District\nRepublic of Nauru",
      },
      {
        question: "What happens if I exceed my plan’s limits?",
        answer:
          "If you exceed the data, minutes, or text limits of your postpaid plan, you may incur extra charges or overage fees. Neotel offers options to purchase extra data or services. Be sure to check the terms of your plan to understand how overages are handled.",
      },
      {
        question: "How is my postpaid bill calculated?",
        answer:
          "Your monthly bill is typically based on:\n- The fixed monthly fee for your plan.\n- Additional charges for excess data, extra minutes, or premium services (like international calling or subscriptions).\n- Taxes – 10% Telecom Service Tax.\n- Device payments, if applicable, for financing a phone or other equipment through the plan.",
      },
      {
        question: "When is my postpaid bill due?",
        answer:
          "The bill is usually due at the end of each billing cycle, typically one month after your services are used. Your billing cycle may start on the day you activate your service, and the due date will be set based on that cycle. You can set up automatic payments, pay via Bank transfer, FPOS, cash at the Neotel Retail counter at Ground floor Civic Centre in Aiwo, International Airport, and in Meneng (Opp Hotel Memen).",
      },
      {
        question: "Can I use my postpaid plan abroad?",
        answer:
          "Yes, our postpaid plans offer international roaming options. You can use your phone in other countries, but roaming charges may apply unless you have a special international plan or roaming add-on. Check with your account manager about roaming rates and availability in the countries you plan to visit.",
      },
      {
        question: "What happens if I fail to pay my postpaid bill?",
        answer:
          "If you don’t pay your bill on time, your carrier may suspend or restrict your service until the payment is made.",
      },
      {
        question:
          "What should I do if I move to a new address with a postpaid plan?",
        answer:
          "If you move to a new address, it’s a good idea to notify your account manager or customer care so they can update your billing address and any location-based services.",
      },
      {
        question: "How can I manage my postpaid plan?",
        answer:
          "Neotel allows you to manage your postpaid account online or through the MyNeotel mobile app. You can check your usage, view bills, make payments, and even set up alerts for data limits or payment due dates.",
      },
    ],
  },
  "data-bundles-faq's": {
    title: "Data Bundles FAQs",
    items: [
      {
        question: "What is the meaning of Out of Bundle Charges?",
        answer:
          "When you run out of your top-up allocation or the validity period, charges will be deducted from your core balance. These charges, known as 'Out of Bundle Charges,' are higher than the regular top-up rates.",
      },
      {
        question: "What is this Mid-Night Plan?",
        answer:
          "The Mid-Night Plan is a top-up plan that lets you make calls, send SMS, and use data at a lower cost during the specified night-time period.",
      },
    ],
  },
  "roaming-faq's": {
    title: "Roaming FAQs",
    items: [
      {
        question: "Are there any roaming charges for prepaid users?",
        answer:
          "Yes. For international roaming, you will be charged as per the plans defined in the International Roaming link.",
      },
      {
        question:
          "What are the charges for making voice calls beyond Nauru?",
        answer:
          "Check our International Tariff page to learn about tariffs for international calls. We’ve organized countries into zones to make the rates easier to understand.",
      },
    ],
  },
};

export default function FaqSlugPage() {
  const params = useParams<{ slug: string }>();
  const rawSlug = decodeURIComponent(params?.slug || "general-faq's");
  const faq = FAQ_SETS[rawSlug] || FAQ_SETS["general-faq's"];
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const half = Math.ceil(faq.items.length / 2);
  const leftItems = faq.items.slice(0, half);
  const rightItems = faq.items.slice(half);

  const renderList = (items: FaqItem[], offset: number) => (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const globalIdx = offset + idx;
        const isOpen = openIdx === globalIdx;
        return (
          <div
            key={item.question}
            className="bg-white rounded-xl border border-[#E8E8EB] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : globalIdx)}
              className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-[#F7F7FA] transition-colors cursor-pointer"
            >
              <span className="text-[#4A59A7] shrink-0">
                {isOpen ? (
                  <Minus className="w-5 h-5" />
                ) : (
                  <Plus className="w-5 h-5" />
                )}
              </span>
              <span className="font-medium text-gray-900 text-sm sm:text-base">
                {item.question}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pl-13 text-sm text-[#6E778B] leading-relaxed whitespace-pre-line">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <SiteShell className="bg-white">
      <div className="w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/static/media/prepaidFaqBgImage.329805e29aab23275fac.png"
          alt="Background"
          className="w-full h-auto block object-cover"
        />
      </div>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-[40px] font-bold text-black mb-8">
            {faq.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {renderList(leftItems, 0)}
            {rightItems.length > 0 && renderList(rightItems, half)}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
