import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Github, Twitter, Copy, Check, Clipboard } from "lucide-react";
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
  const [dataLoaded, setDataLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Load all agents data from local JSON file on component mount
  useEffect(() => {
    const loadAgents = async () => {
      try {
        const response = await fetch("/agents-data.json");
        if (!response.ok) throw new Error("Failed to load agents data");
        const agents: AgentResult[] = await response.json();
        setAllAgents(agents);
        setDataLoaded(true);
        toast.success(`Loaded ${agents.length} agents`);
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

    if (!dataLoaded) {
      toast.error("Agent data is still loading...");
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
        setResult(found);
        toast.success(`Agent found! Rank: #${found.rank}`);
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

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setSearchInput(text);
      // Auto-search after pasting
      setTimeout(() => {
        if (text.trim()) {
          const normalizedInput = text.toLowerCase().trim();
          const found = allAgents.find(
            (agent) => agent.address.toLowerCase() === normalizedInput
          );

          if (found) {
            setResult(found);
            toast.success(`Agent found! Rank: #${found.rank}`);
          } else {
            toast.error("Agent not found in the registry");
            setResult(null);
          }
        }
      }, 100);
    } catch {
      toast.error("Failed to read clipboard");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-200">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img
              src="/manus-storage/ritual-logo_c159e175.png"
              alt="Ritual Logo"
              className="w-8 h-8"
            />
            <h1 className="text-xl font-bold text-slate-900">
              Ritual Agent Checker
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com/ramx_ai"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              title="Follow on Twitter"
            >
              <Twitter className="w-5 h-5 text-slate-700" />
            </a>
            <a
              href="https://github.com/Asinhaaa/ritualnetagentchecker"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              title="View on GitHub"
            >
              <Github className="w-5 h-5 text-slate-700" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex-1 flex items-center justify-center px-4 py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="relative z-10 max-w-2xl w-full">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
              Find Your Agent Rank
            </h2>
            <p className="text-lg text-slate-600 mb-2">
              Discover where your Ritual agent ranks among {allAgents.length.toLocaleString()} deployed agents
            </p>
            <p className="text-sm text-slate-500">
              {dataLoaded ? "✓ Ready to search" : "Loading agent data..."}
            </p>
          </div>

          {/* Search Card */}
          <Card className="bg-white border-slate-200 shadow-lg p-8">
            <div className="space-y-4">
              <div className="flex gap-3">
                <Input
                  type="text"
                  placeholder="Enter agent address (0x...)"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 bg-slate-50 border-slate-200 placeholder:text-slate-400 text-slate-900"
                  disabled={loading || !dataLoaded}
                />
                <Button
                  onClick={handleSearch}
                  disabled={loading || !dataLoaded}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-8 transition-all duration-200"
                >
                  {loading ? (
                    <Spinner className="w-4 h-4" />
                  ) : (
                    "Search"
                  )}
                </Button>
                <Button
                  onClick={handlePaste}
                  disabled={!dataLoaded}
                  variant="outline"
                  className="px-4 border-slate-200 hover:bg-slate-50"
                  title="Paste from clipboard"
                >
                  <Clipboard className="w-4 h-4 text-slate-700" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Results */}
          {result && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <Card className="bg-white border-slate-200 shadow-lg p-8">
                <div className="space-y-6">
                  {/* Rank Badge */}
                  <div className="flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-slate-900 rounded-full blur-lg opacity-20" />
                      <div className="relative bg-slate-900 text-white rounded-full w-24 h-24 flex items-center justify-center">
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
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                      <div className="text-xs font-semibold text-slate-600 mb-2">
                        Type
                      </div>
                      <div className="text-lg font-bold text-slate-900 capitalize">
                        {result.type}
                      </div>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                      <div className="text-xs font-semibold text-slate-600 mb-2">
                        Last Activity
                      </div>
                      <div className="text-lg font-bold text-slate-900">
                        Block {result.block.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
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
      <footer className="border-t border-slate-200 bg-white">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <h3 className="font-bold text-slate-900 mb-3">About</h3>
              <p className="text-sm text-slate-600">
                Ritual Agent Checker provides instant access to agent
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
                  className="flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                  @ramx_ai
                </a>
                <a
                  href="https://github.com/Asinhaaa/ritualnetagentchecker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 transition-colors"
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
              <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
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
                  className="mt-2 w-full bg-white text-slate-700 py-1 rounded text-xs font-semibold hover:bg-slate-100 transition-colors border border-slate-200"
                >
                  Copy Address
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 mt-8 pt-8 text-center text-sm text-slate-600">
            <p>
              Built by{" "}
              <a
                href="https://twitter.com/ramx_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-900 hover:text-slate-700 font-semibold"
              >
                @ramx_ai
              </a>
            </p>
            <p className="mt-2 text-xs">
              {allAgents.length > 0 ? `${allAgents.length} agents indexed` : "Loading agents..."}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
