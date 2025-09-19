import { useState, useEffect, useRef } from "react";
import ChatInput from "@/components/ChatInput";
import ChatMessage, { Message } from "@/components/ChatMessage";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const initialMessages: Message[] = [
  {
    id: "1",
    text: "Hello! I'm your Wellness Companion. How are you feeling today?",
    sender: "ai",
  },
];

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaViewport = useRef<HTMLDivElement>(null);

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: String(Date.now()),
      text,
      sender: "user",
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: String(Date.now() + 1),
        text: "Thank you for sharing. It's brave to talk about your feelings. What's been on your mind?",
        sender: "ai",
      };
      setMessages((prevMessages) => [...prevMessages, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  useEffect(() => {
    // Scroll to the bottom when new messages are added
    if (scrollAreaViewport.current) {
      scrollAreaViewport.current.scrollTo({
        top: scrollAreaViewport.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div className="container py-4 flex flex-1">
      <div className="w-full flex flex-col bg-card border rounded-lg shadow-lg overflow-hidden">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold text-center">
            Chat with your Companion
          </h1>
        </div>
        <ScrollArea className="flex-1" viewportRef={scrollAreaViewport}>
          <div className="p-4 space-y-4">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg px-4 py-2 text-sm shadow-sm">
                  <span className="animate-pulse">...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Chat;