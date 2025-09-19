import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Homepage = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center flex-grow container p-4">
      <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 animate-fade-in-down">
        Wellness Companion
      </h1>
      <p className="text-lg md:text-2xl text-foreground mb-2">
        Your AI Mental Health Buddy
      </p>
      <p className="max-w-2xl text-muted-foreground mb-8">
        A safe and supportive space to explore your feelings, learn coping
        strategies, and prioritize your mental well-being. Our AI companion is
        here to listen without judgment, 24/7.
      </p>
      <Button asChild size="lg" className="rounded-full">
        <Link to="/chat">Start Chat Now</Link>
      </Button>
    </div>
  );
};

export default Homepage;