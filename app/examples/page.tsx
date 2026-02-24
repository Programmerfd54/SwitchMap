import { SonnerExamples } from "@/components/examples/sonner-examples";
import { ThemeToggle } from "@/components/themes/theme-toggle";

export default function SonnerExamplesPage() {
  return (
    <div className="min-h-screen">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <SonnerExamples />
    </div>
  );
}