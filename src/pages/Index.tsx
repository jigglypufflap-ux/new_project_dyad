import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { HeartPulse, MessageSquareHeart, BookOpen } from "lucide-react";

const Index = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <header className="py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 tracking-tight">
          Wellness Companion
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Your AI Mental Health Buddy. A safe space to reflect, understand your feelings, and find resources for your mental well-being.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg">
            <Link to="/chat">Start Chat Now</Link>
          </Button>
        </div>
      </header>

      <section className="w-full py-16 bg-white rounded-2xl shadow-sm">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            How We Can Help
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="flex flex-col items-center text-center p-6 bg-secondary/50 rounded-xl">
              <MessageSquareHeart className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI Companion Chat</h3>
              <p className="text-gray-600">
                Engage in a supportive conversation with our AI chatbot, designed to listen and provide helpful insights.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-secondary/50 rounded-xl">
              <BookOpen className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Journal & Resources</h3>
              <p className="text-gray-600">
                Track your mood with our journaling feature and explore a curated list of articles and stress-relief tips.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-secondary/50 rounded-xl">
              <HeartPulse className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Personalized Support</h3>
              <p className="text-gray-600">
                Our companion adapts to your needs, offering encouragement and guidance on your wellness journey.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;