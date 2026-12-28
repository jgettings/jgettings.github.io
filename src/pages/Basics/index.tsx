import { Card } from 'flowbite-react';
import { RiDoubleQuotesL, RiDoubleQuotesR } from 'react-icons/ri';
import data from 'data/index';
import parse from './basicDataParsing';
import HistorySummary from './HistorySummary';
import SkillsSummary from './SkillsSummary';
import FactsSummary from './FactsSummary';

const Basics: React.FC = () => {
  const { basics, work } = data;
  if (basics === undefined) {
    return null;
  }

  const linkedInUrl = basics.profiles?.find(
    (p) => p.network === 'LinkedIn',
  )?.url;

  const yearsExperience = parse.getYearsExperience(
    work as { startDate: string }[],
    new Date(),
  );

  return (
    <section className="flex flex-col items-center">
      <h2 className="sr-only">Basics</h2>

      <FactsSummary basics={basics} yearsExperience={yearsExperience} />
      <Card>{basics.summary}</Card>

      <HistorySummary linkedInUrl={linkedInUrl} />
      <SkillsSummary />
    </section>
  );
};

export default Basics;
