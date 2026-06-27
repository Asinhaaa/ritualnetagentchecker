import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Github, Twitter, Copy, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface AgentResult {
  address: string;
  rank: number;
  block: number;
  type: "persistent" | "sovereign";
}

export default function Home() {
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AgentResult | null>(null);
  const [allAgents, setAllAgents] = useState<AgentResult[]>([]);
  const [copied, setCopied] = useState(false);

  // Load all agents on component mount
  useEffect(() => {
    const loadAgents = async () => {
      try {
        const response = await fetch(
          "https://explorer.ritualfoundation.org/api/agents/cache"
        );
        const data = await response.json();

        const agents: AgentResult[] = [
          ...data.persistent.map(
            (a: {
              address: string;
              info: { lastHeartbeatBlock?: number };
            }) => ({
              address: a.address,
              block: a.info.lastHeartbeatBlock || 0,
              type: "persistent" as const,
            })
          ),
          ...data.sovereign.map(
            (a: { address: string; lastActivityBlock?: number }) => ({
              address: a.address,
              block: a.lastActivityBlock || 0,
              type: "sovereign" as const,
            })
          ),
        ];

        agents.sort((a, b) => a.block - b.block);
        setAllAgents(agents);
      } catch (error) {
        console.error("Failed to load agents:", error);
        toast.error("Failed to load agent data");
      }
    };

    loadAgents();
  }, []);

  const handleSearch = () => {
    if (!searchInput.trim()) {
      toast.error("Please enter an agent address");
      return;
    }

    setLoading(true);
    setResult(null);

    // Simulate a small delay for better UX
    setTimeout(() => {
      const normalizedInput = searchInput.toLowerCase().trim();
      const found = allAgents.find(
        (agent) => agent.address.toLowerCase() === normalizedInput
      );

      if (found) {
        const rank = allAgents.indexOf(found) + 1;
        setResult({
          ...found,
          rank,
        });
        toast.success(`Agent found! Rank: #${rank}`);
      } else {
        toast.error("Agent not found in the registry");
        setResult(null);
      }

      setLoading(false);
    }, 300);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-purple-100/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img
              src="/manus-storage/ritual-logo_c159e175.png"
              alt="Ritual Logo"
              className="w-8 h-8"
            />
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Ritual Agent Rank
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com/ramx_ai"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-purple-100/50 rounded-lg transition-colors"
              title="Follow on Twitter"
            >
              <Twitter className="w-5 h-5 text-purple-600" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-purple-100/50 rounded-lg transition-colors"
              title="View on GitHub"
            >
              <Github className="w-5 h-5 text-purple-600" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center px-4 py-20">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: "url(/manus-storage/hero-background_be7a31b9.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10 max-w-2xl w-full">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
              Find Your Agent Rank
            </h2>
            <p className="text-lg text-slate-600 mb-2">
              Discover where your Ritual agent ranks among thousands deployed on
              the network
            </p>
            <p className="text-sm text-slate-500">
              Search by address to get instant deployment ranking and details
            </p>
          </div>

          {/* Search Card */}
          <Card className="backdrop-blur-xl bg-white/90 border-purple-200/50 shadow-2xl p-8">
            <div className="space-y-4">
              <div className="flex gap-3">
                <Input
                  type="text"
                  placeholder="Enter agent address (0x...)"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 bg-slate-50 border-purple-200/50 placeholder:text-slate-400 text-slate-900"
                  disabled={loading}
                />
                <Button
                  onClick={handleSearch}
                  disabled={loading}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 transition-all duration-200"
                >
                  {loading ? (
                    <Spinner className="w-4 h-4" />
                  ) : (
                    "Search"
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Results */}
          {result && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <Card className="backdrop-blur-xl bg-white/95 border-purple-200/50 shadow-2xl p-8">
                <div className="space-y-6">
                  {/* Rank Badge */}
                  <div className="flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-lg opacity-50" />
                      <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full w-24 h-24 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-sm font-semibold opacity-90">
                            Rank
                          </div>
                          <div className="text-3xl font-bold">
                            #{result.rank}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4">
                      <div className="text-xs font-semibold text-slate-600 mb-2">
                        Type
                      </div>
                      <div className="text-lg font-bold text-slate-900 capitalize">
                        {result.type}
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4">
                      <div className="text-xs font-semibold text-slate-600 mb-2">
                        Last Activity
                      </div>
                      <div className="text-lg font-bold text-slate-900">
                        Block {result.block.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="text-xs font-semibold text-slate-600 mb-2">
                      Address
                    </div>
                    <div className="flex items-center justify-between">
                      <code className="text-sm font-mono text-slate-900 break-all">
                        {result.address}
                      </code>
                      <button
                        onClick={() => copyToClipboard(result.address)}
                        className="ml-2 p-2 hover:bg-slate-200 rounded transition-colors flex-shrink-0"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4 text-slate-600" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Empty State */}
          {!result && !loading && searchInput && (
            <div className="mt-8 text-center">
              <p className="text-slate-500">
                No results found. Try another address.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-100/50 bg-white/50 backdrop-blur-sm">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <h3 className="font-bold text-slate-900 mb-3">About</h3>
              <p className="text-sm text-slate-600">
                Ritual Agent Rank Search provides instant access to agent
                deployment rankings on the Ritual network. Built to help you
                track your agent's position.
              </p>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-bold text-slate-900 mb-3">Connect</h3>
              <div className="flex gap-4">
                <a
                  href="https://twitter.com/ramx_ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-purple-600 hover:text-purple-700 transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                  @ramx_ai
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-purple-600 hover:text-purple-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-bold text-slate-900 mb-3">Support</h3>
              <p className="text-sm text-slate-600 mb-3">
                Like this tool? Support development:
              </p>
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-3">
                <p className="text-xs font-mono text-slate-700 break-all">
                  0x89A90a333092DEbca4BD664Cd9A000F61f701744
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  (Ethereum/USDC)
                </p>
                <button
                  onClick={() =>
                    copyToClipboard(
                      "0x89A90a333092DEbca4BD664Cd9A000F61f701744"
                    )
                  }
                  className="mt-2 w-full bg-white text-purple-600 py-1 rounded text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  Copy Address
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-purple-100/50 mt-8 pt-8 text-center text-sm text-slate-600">
            <p>
              Built with ❤️ by{" "}
              <a
                href="https://twitter.com/ramx_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-700 font-semibold"
              >
                @ramx_ai
              </a>
            </p>
            <p className="mt-2 text-xs">
              Data sourced from Ritual Foundation Explorer
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
