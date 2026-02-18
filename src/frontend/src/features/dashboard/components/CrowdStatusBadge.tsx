import { Badge } from '@/components/ui/badge';
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import { CrowdStatus } from '@/backend';

interface CrowdStatusBadgeProps {
  status: CrowdStatus;
  count: number;
}

export function CrowdStatusBadge({ status, count }: CrowdStatusBadgeProps) {
  const getStatusConfig = () => {
    switch (status) {
      case CrowdStatus.low:
        return {
          label: 'Low',
          className: 'bg-emerald-100 text-emerald-700 border-emerald-300 hover:bg-emerald-100',
          icon: CheckCircle,
        };
      case CrowdStatus.medium:
        return {
          label: 'Medium',
          className: 'bg-amber-100 text-amber-700 border-amber-300 hover:bg-amber-100',
          icon: AlertTriangle,
        };
      case CrowdStatus.high:
        return {
          label: 'High',
          className: 'bg-rose-100 text-rose-700 border-rose-300 hover:bg-rose-100',
          icon: AlertCircle,
        };
      default:
        return {
          label: 'Unknown',
          className: 'bg-slate-100 text-slate-700 border-slate-300',
          icon: AlertCircle,
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.className} font-medium inline-flex items-center gap-1.5`}>
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </Badge>
  );
}
