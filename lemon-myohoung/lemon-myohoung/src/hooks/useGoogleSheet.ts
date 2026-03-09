import { useState, useEffect } from 'react';
import { Member } from '@/lib/members';

const SHEET_ID = '14FDsYZn38YDoQuqSABMejH53nCRaM5i75oSQJ9u6dcE';
const RANGE = 'Sheet1!A:E'; // Assumes: no, name, fatherName, nrc, memberId

export function useGoogleSheet() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSheet = async () => {
    setLoading(true);
    setError(null);
    try {
      // Use local proxy endpoint (configured in vite.config.ts)
      const proxyUrl = `/api/sheets`;
      
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      
      const res = await fetch(proxyUrl, { 
        signal: controller.signal,
        headers: { 'Accept': 'text/csv' }
      });
      clearTimeout(timeout);
      
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const csv = await res.text();
      
      if (!csv || csv.trim().length === 0) {
        throw new Error('Sheet သည် ကျဲလွင့်နေပါသည်။');
      }
      
      const rows = csv.trim().split('\n').slice(1);
      const data: Member[] = rows
        .map(row => {
          const cols = row.split(',').map(c => c.trim().replace(/^"|"$/g, ''));
          return {
            no: cols[0] || '',
            name: cols[1] || '',
            fatherName: cols[2] || '',
            nrc: cols[3] || '',
            memberId: cols[4] || '',
          };
        })
        .filter(m => m.name);
      
      setMembers(data);
      setError(null);
    } catch (e: any) {
      console.error('useGoogleSheet error:', e?.message || e);
      setError('Sheet ကို ဖတ်၍မရပါ။ ကျေးဇူးပြု၍ Sheet သည် Public ဖွင့်ထားပါ။');
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSheet();
  }, []);

  return { members, loading, error, refetch: fetchSheet };
}
