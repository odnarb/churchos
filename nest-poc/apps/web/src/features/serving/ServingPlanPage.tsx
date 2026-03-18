import { useParams } from 'react-router-dom';
import { PageScaffold } from '../../components/shared/PageScaffold';

const sampleAssignments = [
  { role: 'Worship Leader', person: 'Alex Rivera', status: 'Confirmed' },
  { role: 'Greeter Team Lead', person: 'Unassigned', status: 'Open' },
  { role: 'Livestream Operator', person: 'Jordan Lee', status: 'Pending response' },
];

export function ServingPlanPage() {
  const { eventId = 'unknown-event' } = useParams();

  return (
    <PageScaffold
      eyebrow="Serving Plan"
      title={`Serving plan for ${eventId}`}
      description="Assign volunteers, monitor response states, and resolve remaining role gaps before service day."
    >
      <div className="overflow-hidden rounded-2xl border border-ink/10 dark:border-slate-600/60">
        <table className="w-full border-collapse bg-white text-left text-sm dark:bg-slate-900/82">
          <thead className="bg-clay/35 text-ink/80 dark:bg-slate-800/80">
            <tr>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Assigned To</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {sampleAssignments.map((assignment) => (
              <tr key={assignment.role} className="border-t border-ink/10 dark:border-slate-700/70">
                <td className="px-4 py-3 text-ink">{assignment.role}</td>
                <td className="px-4 py-3 text-ink/80">{assignment.person}</td>
                <td className="px-4 py-3 text-ink/80">{assignment.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageScaffold>
  );
}
