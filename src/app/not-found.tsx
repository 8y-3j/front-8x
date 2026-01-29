import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pt-10 h-screen flex items-center justify-center flex-col">
      <h2 className="font-bold text-[30px]">Not Found</h2>
      <p className="text-[20px] font-medium">Could not find requested resource</p>
      <Button asChild className="mt-5">
        <Link href="/">Return Home</Link>
      </Button>
    </main>
  );
}
