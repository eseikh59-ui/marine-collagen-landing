
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const demoUser = process.env.NEXT_PUBLIC_DEMO_USER || "admin@example.com";
  const demoPass = process.env.NEXT_PUBLIC_DEMO_PASS || "demo1234";

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === demoUser && password === demoPass) {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
  };

  if (!loggedIn) {
    return (
      <div className="flex h-screen justify-center items-center bg-blue-50">
        <form onSubmit={handleLogin} className="bg-white p-6 rounded-2xl shadow-lg space-y-4 w-80">
          <h2 className="text-xl font-bold text-center">Login</h2>
          <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}
            className="w-full p-2 border rounded"/>
          <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}
            className="w-full p-2 border rounded"/>
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold">Marine Collagen</h1>
        <p className="text-gray-600">Premium beauty & wellness supplement</p>
      </header>
      <main className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Welcome!</h2>
        <p className="mb-6">Thank you for choosing our Marine Collagen. Boost your beauty from within ✨</p>
        <div className="space-y-4">
          <a href={process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "#"} target="_blank" rel="noreferrer"
             className="block text-center bg-green-500 text-white py-3 rounded-xl hover:bg-green-600">
            Pay with Stripe
          </a>
          <a href={process.env.NEXT_PUBLIC_SSLCOMMERZ_PAYMENT_URL || "#"} target="_blank" rel="noreferrer"
             className="block text-center bg-purple-500 text-white py-3 rounded-xl hover:bg-purple-600">
            Pay with SSLCommerz
          </a>
        </div>
      </main>
    </div>
  );
}
