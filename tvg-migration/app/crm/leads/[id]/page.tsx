import { LeadDetail } from '@/components/crm/LeadDetail';

// Individual lead detail — handoff brief Section 8.
export default function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <LeadDetail leadId={params.id} />;
}
