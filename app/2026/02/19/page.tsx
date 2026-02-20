import { DailyLayout, ContentSection } from '@/components/daily-layout';

export default function Page() {
  return (
    <DailyLayout date="2026-02-19">
      <ContentSection title="National">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>India AI Impact Summit 2026:</strong> PM Narendra Modi inaugurated the flagship summit at Bharat Mandapam, New Delhi, unveiling the "Sutras of AI Governance" focused on trust, ethics, and inclusive growth.
            </p>
          </li>

          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">02</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Project Cheetah Milestone:</strong> A South African cheetah named Gamini gave birth to five cubs at Kuno National Park, marking a significant success for the world’s first intercontinental translocation project.
            </p>
          </li>

          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">03</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Tidal Flooding Disaster:</strong> Kerala became the first state in India to declare tidal flooding (high-tide inundation) as a "state-specific disaster," allowing for financial aid under the State Disaster Response Fund.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="International">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Japan Leadership:</strong> Sanae Takaichi was reappointed as Japan’s Prime Minister following a decisive election victory, pledging to prioritize regional security and economic revitalization.
            </p>
          </li>

          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">02</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>US-Iran Tensions:</strong> Regional alerts were heightened as the US military reportedly moved assets into position for potential strikes on Iranian infrastructure, following a breakdown in indirect diplomatic talks.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Economy">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Critical Minerals Processing:</strong> The Union Government identified four states—Andhra Pradesh, Odisha, Maharashtra, and Gujarat—to establish new processing units for critical minerals to reduce import dependency.
            </p>
          </li>

          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">02</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>RBI ECB Framework:</strong> The Reserve Bank of India liberalized the External Commercial Borrowing (ECB) framework, introducing a unified maturity period of three years to simplify foreign capital access for domestic firms.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Sports">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Milano Cortina 2026:</strong> Day 14 of the Winter Olympics saw fierce competition in Figure Skating and Ice Hockey as the Games entered their final stretch in Italy.
            </p>
          </li>

          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">02</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>Ranji Trophy History:</strong> Jammu & Kashmir scripted history by qualifying for their first-ever Ranji Trophy final after a dominant victory over Bengal in the semi-finals.
            </p>
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Science & Tech">
        <ul className="space-y-4 list-none p-0">
          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">01</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>VoicERA Launch:</strong> At the AI Summit, India launched 'VoicERA' on the Bhashini infrastructure—a real-time voice translation tool aimed at breaking language barriers across 22 Indian languages.
            </p>
          </li>

          <li className="flex gap-4">
            <span className="text-zinc-300 dark:text-zinc-700 font-mono">02</span>
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
              <strong>OpenAI-India Partnership:</strong> OpenAI announced collaborative research agreements with seven Indian institutes, including IIT Delhi and IIM Ahmedabad, to advance LLM safety and local language datasets.
            </p>
          </li>
        </ul>
      </ContentSection>
    </DailyLayout>
  );
}