import { Button } from "@/components/ui/button";
import { HelpCircle } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
}

const faqItems: FAQItem[] = [
  { id: "1", question: "What's the max pallet height?" },
  { id: "2", question: "Can my box of 100x80x60 cm fit in the pallet?" },
  { id: "3", question: "What's the accuracy of this pallet?" },
  { id: "4", question: "How long does it take to measure an object?" },
  { id: "5", question: "What are the minimum measurement dimensions?" },
  { id: "6", question: "What is the firmware version?" },
  { id: "7", question: "What's the camera mount height?" },
  { id: "8", question: "What are the SDK versions?" },
];

interface FAQSidebarProps {
  onSelectFAQ: (question: string) => void;
}

export default function FAQSidebar({ onSelectFAQ }: FAQSidebarProps) {
  return (
    <div className="w-full lg:w-80 bg-gradient-to-b from-blue-50 to-white border-r border-gray-200 p-4 overflow-y-auto">
      <div className="flex items-center space-x-2 mb-6">
        <HelpCircle className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-800">FAQ</h2>
      </div>

      <div className="space-y-2">
        {faqItems.map((item) => (
          <Button
            key={item.id}
            onClick={() => onSelectFAQ(item.question)}
            variant="ghost"
            className="w-full justify-start text-left h-auto py-2 px-3 text-sm text-gray-700 hover:bg-blue-100 hover:text-blue-900 rounded-md transition-colors"
          >
            <span className="line-clamp-2">{item.question}</span>
          </Button>
        ))}
      </div>

      <div className="mt-6 p-3 bg-blue-100 rounded-md">
        <p className="text-xs text-blue-900">
          Click on any FAQ to ask it, or type your own question in the chat box.
        </p>
      </div>
    </div>
  );
}
