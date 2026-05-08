"use client";

import React, { useState } from "react";

const formatINR = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function HomePage() {
  const [cost, setCost] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const runAudit = async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          tools: [
            {
              name: "ChatGPT",
              plan: "Team",
              cost: Number(cost),
              seats: 2,
            },
          ],

          teamSize: 2,
          useCase: "coding",
        }),
      });

      const data = await response.json();

      setResult(data);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            AI Spend Audit
          </h1>

          <p className="text-zinc-400 text-lg mt-4">
            Discover unnecessary AI expenses and optimize your monthly spend.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">

          <label className="block text-sm text-zinc-400 mb-3">
            Monthly AI Spend (INR)
          </label>

          <input
            type="number"
            placeholder="5000"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            className="w-full rounded-xl bg-zinc-800 border border-zinc-700 px-4 py-4 text-lg outline-none focus:border-green-400 transition"
          />

          <button
            onClick={runAudit}
            disabled={loading}
            className="mt-6 bg-green-400 hover:bg-green-300 text-black font-semibold px-8 py-4 rounded-xl transition disabled:opacity-50"
          >
            {loading ? "Running Audit..." : "Run Audit"}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">

            <h2 className="text-4xl font-bold mb-6">
              Potential Savings
            </h2>

            <div className="text-6xl font-bold text-green-400">
              {formatINR(result.totalMonthlySavings)}/mo
            </div>

            <div className="text-zinc-400 text-lg mt-3">
              {formatINR(result.totalAnnualSavings)}/year
            </div>

            {/* Recommendations */}
            <div className="mt-8 space-y-5">

              {result.recommendations.map((item: any, index: number) => (
                <div
                  key={index}
                  className="border border-zinc-700 rounded-2xl p-5 bg-zinc-950"
                >

                  <div className="flex items-center justify-between">

                    <div>
                      <h3 className="text-xl font-semibold">
                        {item.tool}
                      </h3>

                      <p className="text-zinc-400 text-sm mt-2 leading-6">
                        {item.reason}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="text-green-400 font-bold text-xl">
                        {formatINR(item.monthlySavings)}
                      </div>

                      <div className="text-zinc-500 text-sm">
                        saved/month
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm">

                    <div className="bg-zinc-900 p-4 rounded-xl">
                      <div className="text-zinc-500">
                        Current Spend
                      </div>

                      <div className="mt-1 font-semibold">
                        {formatINR(item.currentSpend)}
                      </div>
                    </div>

                    <div className="bg-zinc-900 p-4 rounded-xl">
                      <div className="text-zinc-500">
                        Optimized Spend
                      </div>

                      <div className="mt-1 font-semibold">
                        {formatINR(item.estimatedSpend)}
                      </div>
                    </div>

                  </div>
                </div>
              ))}

            </div>
          </div>
        )}

      </div>
    </main>
  );
}