import { UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <UserButton afterSignOutUrl="/sign-in" />
      </div>
      <p>This is an authenticated route</p>
    </div>
  );
}
