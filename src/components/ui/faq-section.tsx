import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What services does Project X offer?",
    answer: "We provide AI-driven automation including intelligent assistants, branding, social media automation, phone calling, and creative content generation."
  },
  {
    question: "How do your solutions integrate with our existing systems?",
    answer: "Our services are designed for seamless integration with your CRM, website, and communication platforms, minimizing disruption."
  },
  {
    question: "What benefits can I expect from your solutions?",
    answer: "Experience faster lead capture, improved customer engagement, reduced operational costs, and measurable revenue growth."
  },
  {
    question: "How quickly will I see results?",
    answer: "Many clients notice improvements within a few weeks of implementation, with full-scale benefits emerging as the system optimizes over time."
  },
  {
    question: "Which industries do you work with?",
    answer: "We serve a wide range of industries—from hospitality and healthcare to retail, construction, and creative agencies."
  },
  {
    question: "How do I get started?",
    answer: "Simply schedule a consultation via our contact form or call. Our team will assess your needs and craft a tailored, high-impact solution."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full pt-8 pb-4 relative overflow-hidden bg-[#0C0C14] min-h-[800px] md:min-h-[800px] h-[1000px] md:h-auto">
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00F7EF]/20 to-[#B829F7]/20" />
        <div className="h-full w-full bg-[linear-gradient(transparent_1px,#0C0C14_1px),linear-gradient(90deg,transparent_1px,#0C0C14_1px)] bg-[size:20px_20px] [background-position:center]" />
      </div>

      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-audiowide text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] relative">
          FAQs
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#00F7EF] to-[#B829F7]" />
        </h2>

        <div className="space-y-4 overflow-hidden">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left bg-[#0C0C14]/80 backdrop-blur-lg border border-[#B829F7]/20 rounded-xl shadow-lg shadow-[#B829F7]/10 transition-all duration-300 hover:border-[#00F7EF]/30 relative overflow-hidden"
              >
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/5 to-[#00F7EF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex justify-between items-center relative z-10">
                  <h3 className="text-lg md:text-xl font-audiowide text-[#00F7EF] group-hover:text-[#B829F7] transition-colors duration-300">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={cn(
                      "w-6 h-6 text-[#B829F7] transition-transform duration-300",
                      openIndex === index ? "rotate-180" : ""
                    )}
                  />
                </div>

                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openIndex === index ? "mt-4 max-h-48" : "max-h-0"
                  )}
                >
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}