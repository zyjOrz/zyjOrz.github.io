import { allPapers, selectedPapers } from '../content';
import PublicationList from './PublicationList';
import PublicationsPanel from './PublicationsPanel';
import Section from './Section';

// The Publications section of the homepage and /publication: Selected papers by
// default, All on request (both lists come from paperLists in content.tsx).
export default function Publications() {
  return (
    <Section
      id="publications"
      index="03"
      title="Publications"
      tag="Publications"
      script="Research papers"
      panel={
        <PublicationsPanel
          index="03"
          selected={<PublicationList papers={selectedPapers} />}
          all={<PublicationList papers={allPapers} />}
          selectedCount={selectedPapers.length}
          allCount={allPapers.length}
          note="* Equal contribution"
        />
      }
    />
  );
}
