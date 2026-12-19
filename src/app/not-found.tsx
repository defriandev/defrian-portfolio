import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0F1016] text-zinc-100 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <p className="font-mono text-xs tracking-widest uppercase text-[#F5A623] mb-3">
          {"// 404 Error"}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-100 mb-3">
          Page Not Found
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base mb-8 leading-relaxed">
          The page or project case study you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <Button
          href="/"
          variant="primary"
          size="md"
          icon={<ArrowLeft className="w-4 h-4" />}
          iconPosition="left"
        >
          Return to Homepage
        </Button>
      </div>
    </div>
  );
}
