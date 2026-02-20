import { DailyLayout, ContentSection } from '@/components/daily-layout';

export default function Page() {
  return (
    <DailyLayout date="2026-02-19">
      <ContentSection title="National">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>New Education Policy:</strong> The Ministry of Education introduced a new framework for vocational training in secondary schools.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="International">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>G20 Summit Prep:</strong> Sherpas from G20 nations met in New Delhi to finalize the agenda for the upcoming summit.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Economy">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Inflation Data:</strong> Retail inflation eased to a 4-month low, providing relief to the central bank.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Sports">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Tennis:</strong> The Australian Open finals concluded with a thrilling five-set match in the men&apos;s singles category.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Science & Tech">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>AI Advancements:</strong> A new open-source large language model was released, claiming state-of-the-art performance in reasoning tasks.
            </p>
          </li>
        </ul>
      </ContentSection>
    </DailyLayout>
  );
}
