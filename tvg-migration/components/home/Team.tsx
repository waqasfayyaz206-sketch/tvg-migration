import Image from 'next/image';
import type { TeamMember } from '@/types';

// Real team members — handoff brief Section 1.
const CDN = 'https://cdn.prod.website-files.com/68414851c54dfb0584cdccce/';

const TEAM: TeamMember[] = [
  { name: 'Anuj', photo: `${CDN}684cec4ae8110c4cb0acee0d_Anuj.png` },
  { name: 'Bella', photo: `${CDN}684cf0cb5cbc5d4ac16d8513_Bella.png` },
  { name: 'Disha', photo: `${CDN}684cf17e9dbb91a6db9c9219_Disha.png` },
  { name: 'Moses', photo: `${CDN}684cf2793c691e78f47753a3_Moses.png` },
  { name: 'Mussadiq', photo: `${CDN}684cf30105f48f13be1f0ce5_Musadiq.png` },
  { name: 'Nazia', photo: `${CDN}684cf361e7d08995eea9cab6_Nazia.png` },
];

export function Team() {
  return (
    <section id="team" className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-3xl font-bold text-ink">Meet the team</h2>
      <p className="mt-2 text-muted">The specialists who handle your application end to end.</p>

      <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {TEAM.map((member) => (
          <div key={member.name} className="text-center">
            <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full bg-surface">
              <Image
                src={member.photo}
                alt={member.name}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-semibold text-ink">{member.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
