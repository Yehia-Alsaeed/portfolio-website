import { RuledSection } from "@/components/ui/ruled-section";
import { VISIBLE_CLIENT_WORK } from "@/content/services";
import { ClientWorkGrid } from "@/features/services/client-work-grid";

const liveSites = VISIBLE_CLIENT_WORK.filter((entry) => !entry.passwordProtected);

export function ClientWorkSection() {
  return (
    <RuledSection id="client-work" meta={`${liveSites.length} live sites`} title="Client work">
      <ClientWorkGrid entries={liveSites} />
    </RuledSection>
  );
}
