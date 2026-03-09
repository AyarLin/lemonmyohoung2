import { Member } from '@/lib/members';
import { User, CreditCard, Hash } from 'lucide-react';

interface MemberCardProps {
  member: Member;
  index: number;
}

export default function MemberCard({ member, index }: MemberCardProps) {
  return (
    <div
      className="bg-card border border-border rounded-lg p-4 animate-fade-in hover:border-primary/40 transition-colors"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-foreground font-semibold text-lg font-myanmar">{member.name}</h3>
        <span className="bg-primary/15 text-primary text-xs font-mono px-2 py-1 rounded-md">
          #{member.memberId}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <User className="w-3.5 h-3.5 text-primary/60" />
          <span className="font-myanmar">{member.fatherName}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <CreditCard className="w-3.5 h-3.5 text-primary/60" />
          <span className="font-mono text-xs">{member.nrc || '—'}</span>
        </div>
      </div>
    </div>
  );
}
