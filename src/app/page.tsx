import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4 text-cyan-400">Weather Manager Setup Complete!</h1>
      <p className="text-slate-400 mb-8 max-w-lg text-center">
        This is a placeholder page to confirm that Next.js, Tailwind CSS, and shadcn/ui components are working correctly in Dark Mode.
      </p>
      
      <div className="flex gap-4">
        <Button variant="default" className="bg-cyan-500 hover:bg-cyan-600 text-white">
          Primary Button
        </Button>
        <Button variant="secondary" className="bg-slate-800 hover:bg-slate-700 text-slate-50 border border-slate-700">
          Secondary Button
        </Button>
      </div>
    </main>
  );
}
