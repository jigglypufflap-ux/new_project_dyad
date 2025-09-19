import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="container relative flex h-[calc(100vh-8rem)] flex-col items-center justify-center text-center">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Wellness Companion
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          Your AI Mental Health Buddy. A safe space to explore your thoughts and feelings. We're here to listen and support you on your journey to well-being.
        </p>
      </div>
      <div className="mt-8">
        <Button asChild size="lg">
          <Link to="/chat">Start Chat Now</Link>
        </Button>
      </div>
    </div>
  );
};

export default Index;