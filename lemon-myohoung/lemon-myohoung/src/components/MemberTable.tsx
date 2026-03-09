import { Member } from '@/lib/members';

interface MemberTableProps {
  members: Member[];
}

export default function MemberTable({ members }: MemberTableProps) {
  return (
    <div className="border border-border rounded-lg overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="text-left px-3 py-3 text-muted-foreground font-medium font-myanmar whitespace-nowrap">စဉ်</th>
              <th className="text-left px-3 py-3 text-muted-foreground font-medium font-myanmar whitespace-nowrap">ချေးယူသူအမည်</th>
              <th className="text-left px-3 py-3 text-muted-foreground font-medium font-myanmar whitespace-nowrap">အဖအမည်</th>
              <th className="text-left px-3 py-3 text-muted-foreground font-medium font-myanmar whitespace-nowrap">မှတ်ပုံတင်အမှတ်</th>
              <th className="text-left px-3 py-3 text-muted-foreground font-medium font-myanmar whitespace-nowrap">အဖွဲ့ဝင်အမှတ်</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m, i) => (
              <tr key={m.memberId + m.name + i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="px-3 py-2.5 text-muted-foreground">{m.no}</td>
                <td className="px-3 py-2.5 text-foreground font-myanmar font-medium">{m.name}</td>
                <td className="px-3 py-2.5 text-muted-foreground font-myanmar">{m.fatherName}</td>
                <td className="px-3 py-2.5 text-muted-foreground font-mono text-xs">{m.nrc || '—'}</td>
                <td className="px-3 py-2.5">
                  {m.memberId ? (
                    <span className="bg-primary/15 text-primary text-xs font-mono px-2 py-0.5 rounded">{m.memberId}</span>
                  ) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
