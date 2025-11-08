import { useState } from "react";
import ChatBox from "@/components/ChatBox";
import FAQSidebar from "@/components/FAQSidebar";
import { APP_TITLE, APP_LOGO } from "@/const";

export default function Home() {
  const [selectedFAQ, setSelectedFAQ] = useState<string | null>(null);

  const handleSelectFAQ = (question: string) => {
    setSelectedFAQ(question);
    // The ChatBox component will handle sending the question
    // This is just to trigger the input
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center space-x-3">
          {APP_LOGO && (
            <img src={APP_LOGO} alt={APP_TITLE} className="w-8 h-8 rounded" />
          )}
          <h1 className="text-2xl font-bold text-gray-900">{APP_TITLE}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6 h-full">
          {/* FAQ Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <FAQSidebar onSelectFAQ={handleSelectFAQ} />
          </div>

          {/* Chat Box */}
          <div className="flex-1 min-h-96 lg:min-h-screen">
            <ChatBox />
          </div>
        </div>
      </main>
    </div>
  );
}
