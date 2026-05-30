import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1a3c5e 0%, #0d2237 100%)" }}>
      <div className="text-center">
        <div className="mb-8">
          <div className="text-4xl mb-2">🏠</div>
          <h1 className="text-2xl font-bold text-white">Bairagi Estates</h1>
          <p className="text-blue-200 text-sm mt-1">Social Media Management Hub</p>
        </div>
        <SignIn />
      </div>
    </div>
  );
}
