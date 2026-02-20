import { DailyLayout, ContentSection } from '@/components/daily-layout';

export default function Page() {
  return (
    <DailyLayout date="2026-02-20">
      <ContentSection title="National">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Digital India Expansion:</strong> The government announced a new initiative to bring high-speed internet to 100,000 more villages by the end of 2026.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">02</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Green Energy Milestone:</strong> India achieved its target of 40% installed electricity capacity from non-fossil fuel sources ahead of schedule.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="International">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Global Climate Summit:</strong> Leaders from 150 countries gathered in Geneva to discuss urgent measures for ocean conservation.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Economy">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>GDP Growth Forecast:</strong> The World Bank maintained its growth forecast for the Indian economy at 6.8% for the current fiscal year.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Sports">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Cricket World Cup:</strong> The schedule for the upcoming ICC Men&apos;s T20 World Cup has been officially released.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Science & Tech">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Space Exploration:</strong> ISRO successfully tested the semi-cryogenic engine for future heavy-lift launch vehicles.
            </p>
          </li>
        </ul>
      </ContentSection>
    </DailyLayout>
  );
}
