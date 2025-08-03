"use client";

import { Disclosure } from '@headlessui/react';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

export default function Faq() {
  const faqs = [
    {
      question: "How quickly can we launch our channel?",
      answer: "Most channels are operational within 5-7 business days after contract signing, depending on regulatory approvals and technical complexity. Our fast-track service can reduce this to 3 days for standard configurations.",
    },
    {
      question: "Do you provide equipment?",
      answer: "We offer full turnkey solutions including encoders, modulators, and uplink equipment - available for purchase or lease. All equipment comes with 24/7 technical support and maintenance packages.",
    },
    {
      question: "What satellite platforms do you support?",
      answer: "Nilesat, Arabsat, Eutelsat, and Yahsat with full compliance for MENA region broadcasting. We also support regional coverage across North Africa, Middle East, and Gulf countries.",
    },
    {
      question: "How is content secured during transmission?",
      answer: "We use AES-256 encryption and dedicated frequency slots to ensure broadcast security. Our secure uplink facilities feature military-grade protection and compliance with international broadcast standards.",
    },
    {
      question: "What kind of technical support do you provide?",
      answer: "24/7 multilingual technical support with Arabic and English speaking engineers. We provide remote monitoring, immediate troubleshooting, and on-site support across major MENA cities.",
    },
    {
      question: "Can you help with regulatory compliance?",
      answer: "Yes, we provide full licensing support for MENA territories including spectrum authorization, content compliance guidance, and regulatory filing assistance through our regional partnerships.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 bg-dark">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading mb-4 text-secondary">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-400">
            Get answers to common questions about our satellite broadcast services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Disclosure key={index}>
              {({ open }) => (
                <div className="bg-primary/10 rounded-xl border border-primary/20 overflow-hidden hover:border-secondary/40 transition-colors">
                  <Disclosure.Button className="flex w-full justify-between items-center p-4 lg:p-6 text-left hover:bg-primary/5 transition-colors group">
                    <span className="text-base lg:text-lg font-medium text-accent group-hover:text-white transition-colors pr-4">
                      {faq.question}
                    </span>
                    <div className="flex-shrink-0">
                      {open ? (
                        <MinusIcon className="h-5 w-5 text-secondary" />
                      ) : (
                        <PlusIcon className="h-5 w-5 text-secondary" />
                      )}
                    </div>
                  </Disclosure.Button>
                  <Disclosure.Panel className="px-4 lg:px-6 pb-4 lg:pb-6">
                    <p className="text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </Disclosure.Panel>
                </div>
              )}
            </Disclosure>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">
            Still have questions? Our technical experts are here to help.
          </p>
          <button className="bg-secondary hover:bg-secondary/90 text-dark font-semibold px-8 py-3 rounded-full transition-all transform hover:scale-105">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}