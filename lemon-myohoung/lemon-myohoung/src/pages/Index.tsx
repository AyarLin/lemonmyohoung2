import { useState, useMemo } from 'react';
import { Search, Users, Database, RefreshCw } from 'lucide-react';
import { useGoogleSheet } from '@/hooks/useGoogleSheet';
import { searchMembers } from '@/lib/members';
import MemberTable from '@/components/MemberTable';

const Index = () => {
  const { members, loading, error, refetch } = useGoogleSheet();
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchMembers(members, query), [members, query]);
  const showResults = query.trim().length > 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/15 mb-4">
            <Database className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground font-myanmar mb-2">
            အဖွဲ့ဝင်ရှာဖွေရေး
          </h1>
          <p className="text-muted-foreground text-sm font-myanmar">
            အမည်၊ မှတ်ပုံတင်၊ အဖွဲ့ဝင်အမှတ် သို့မဟုတ် အဖအမည်ဖြင့် ရှာဖွေနိုင်ပါသည်
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/30 text-destructive rounded-lg p-3 mb-6 text-sm font-myanmar text-center">
            {error}
          </div>
        )}

        {/* Search */}
        {members.length > 0 && (
          <div className="search-glow rounded-xl transition-shadow mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="ရှာဖွေရန် ရိုက်ထည့်ပါ..."
                className="w-full bg-card border border-border rounded-xl pl-12 pr-4 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 text-base font-myanmar transition-colors"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Info bar */}
        {members.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-muted-foreground font-myanmar">
              စုစုပေါင်း {members.length} ဦး
            </span>
            <button
              onClick={refetch}
              disabled={loading}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="font-myanmar">ပြန်ယူရန်</span>
            </button>
          </div>
        )}

        {/* Results */}
        {showResults && (
          <div>
            <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span className="font-myanmar">
                {results.length > 0
                  ? `${results.length} ဦး တွေ့ရှိပါသည်`
                  : 'ရလဒ် မတွေ့ပါ'}
              </span>
            </div>
            <MemberTable members={results} />
          </div>
        )}

        {/* Empty state */}
        {members.length > 0 && !showResults && !loading && (
          <div className="text-center py-16 text-muted-foreground">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-myanmar text-sm">ရှာဖွေလိုသည့် အချက်အလက်ကို ရိုက်ထည့်ပါ</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-16 text-muted-foreground">
            <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-3" />
            <p className="font-myanmar text-sm">Data ရယူနေပါသည်...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
