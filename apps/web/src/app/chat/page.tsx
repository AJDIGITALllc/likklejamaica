"use client";
import { useState, useRef, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { mockJamaicanDeals } from "@/data/mockDeals";
import Link from "next/link";

type Message = {
  id: string;
  text: string;
  sender: "user" | "assistant";
  timestamp: Date;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "👋 Wah Gwaan! I'm your Likkle Jamaica assistant. Ask me about deals, Jamaican food, experiences, or anything else!",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Food-related queries
    if (lowerMessage.includes("jerk") || lowerMessage.includes("chicken")) {
      return "🍗 You looking for authentic jerk chicken? Check out **Scotchies Jerk Centre** in Montego Bay - only $15 (40% off)! Or try **Miss T's Kitchen** in Miami for that diaspora flavor. Want me to show you the deals?";
    }
    if (lowerMessage.includes("patty") || lowerMessage.includes("patties")) {
      return "🥟 Nothing beats a good beef patty! **Golden Krust** has a 6-pack for just $8 (33% off). Fresh from the oven, perfect for lunch. Ready to grab this deal?";
    }
    if (lowerMessage.includes("food") || lowerMessage.includes("eat") || lowerMessage.includes("hungry")) {
      return `🍴 We have ${mockJamaicanDeals.filter(d => d.category === "Food").length} amazing food deals! From jerk chicken to beef patties, Devon House ice cream to brunch specials. What kind of Jamaican food you craving?`;
    }

    // Drink-related
    if (lowerMessage.includes("rum") || lowerMessage.includes("drink") || lowerMessage.includes("appleton")) {
      return "🥃 Looking for rum? The **Appleton Estate Rum Tasting** in St. Elizabeth is incredible - $35 for a distillery tour + tasting of 3 signature rums (30% off). You interested?";
    }
    if (lowerMessage.includes("coffee") || lowerMessage.includes("blue mountain")) {
      return "☕ **Blue Mountain Coffee** from Café Blue - 2 pounds of the world's best coffee for $45 (25% off). It's the real deal, straight from Jamaica. Want this?";
    }

    // Experiences
    if (lowerMessage.includes("tour") || lowerMessage.includes("museum") || lowerMessage.includes("bob marley")) {
      return "🎵 The **Bob Marley Museum** tour is a MUST! See Bob's former home in Kingston, learn reggae history - only $20 (43% off). Pure culture, mon. Should I show you this deal?";
    }
    if (lowerMessage.includes("waterfall") || lowerMessage.includes("dunn") || lowerMessage.includes("adventure")) {
      return "🌊 **Dunn's River Falls** in Ocho Rios! Climb the famous waterfalls + beach access for $28 (30% off). All-day adventure. This sound good?";
    }
    if (lowerMessage.includes("experience") || lowerMessage.includes("things to do")) {
      return `🏝️ We have ${mockJamaicanDeals.filter(d => d.category === "Experiences").length} experiences - rum distillery tours, museum visits, waterfalls, and more! What kind of adventure you looking for?`;
    }

    // Location-based
    if (lowerMessage.includes("kingston")) {
      const kingstonDeals = mockJamaicanDeals.filter(d => d.city === "Kingston");
      return `📍 ${kingstonDeals.length} deals in Kingston! Bob Marley Museum, Café Blue, Golden Krust patties, and Devon House ice cream. Which one catches your eye?`;
    }
    if (lowerMessage.includes("montego bay") || lowerMessage.includes("mobay")) {
      return "📍 Montego Bay deals: Scotchies Jerk Centre and Reggae Sumfest VIP tickets! Plus Walkerswood jerk seasoning. Want details?";
    }
    if (lowerMessage.includes("miami")) {
      return "📍 In Miami? We got you! **Miss T's Kitchen** has an all-you-can-eat Jamaican brunch for $22. Ackee, saltfish, callaloo - the whole spread!";
    }

    // Events
    if (lowerMessage.includes("event") || lowerMessage.includes("festival") || lowerMessage.includes("reggae sumfest")) {
      return "🎤 **Reggae Sumfest VIP** weekend pass in Montego Bay - $150 (40% off)! Jamaica's biggest music festival. Limited spots available. You want in?";
    }

    // Shopping/Retail
    if (lowerMessage.includes("shop") || lowerMessage.includes("buy") || lowerMessage.includes("seasoning")) {
      return "🌶️ **Walkerswood Jerk Seasoning Kit** - bring Jamaica home for just $12! Complete collection to make authentic jerk at home. Interested?";
    }

    // General help
    if (lowerMessage.includes("help") || lowerMessage.includes("how")) {
      return "I can help you find deals by:\n• Food (jerk chicken, patties, ice cream)\n• Drinks (rum, coffee)\n• Experiences (tours, waterfalls, museums)\n• Events (Reggae Sumfest)\n• Location (Kingston, Montego Bay, Miami)\n\nWhat are you looking for?";
    }

    // Deals/browse
    if (lowerMessage.includes("deal") || lowerMessage.includes("show") || lowerMessage.includes("see")) {
      return `We have ${mockJamaicanDeals.length} authentic Jamaican deals right now! Want me to show you by category (Food, Experiences, Retail, Events) or by location (Kingston, Montego Bay, etc)?`;
    }

    // Default response
    return "I can help you find authentic Jamaican deals! Try asking about:\n• Jerk chicken or Jamaican food\n• Rum or Blue Mountain coffee\n• Tours and experiences\n• Deals in Kingston, Montego Bay, or Miami\n\nWhat interests you?";
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(input),
        sender: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickActions = [
    "Show me jerk chicken deals",
    "What's in Kingston?",
    "I want rum tasting",
    "Tell me about Reggae Sumfest",
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navigation />

      <div className="flex-1 max-w-4xl mx-auto w-full flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-yellow-400 text-black p-6">
          <h1 className="text-3xl font-bold">AI Deal Finder 🤖</h1>
          <p className="text-sm mt-1">Ask me anything about Jamaican deals!</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] sm:max-w-[70%] rounded-lg px-4 py-3 ${
                  msg.sender === "user"
                    ? "bg-green-700 text-white"
                    : "bg-white border-2 border-yellow-400 text-gray-900"
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
                <p className="text-xs mt-1 opacity-70">
                  {msg.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border-2 border-yellow-400 rounded-lg px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></span>
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length <= 2 && (
          <div className="px-4 pb-2">
            <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action}
                  onClick={() => {
                    setInput(action);
                    setTimeout(() => sendMessage(), 100);
                  }}
                  className="text-xs bg-white border border-gray-300 hover:border-green-700 px-3 py-2 rounded-full transition"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-gray-200 bg-white p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about deals, food, tours..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-700"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Send
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            🔗 Want to browse manually?{" "}
            <Link href="/deals" className="text-green-700 hover:underline">
              View all deals
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
