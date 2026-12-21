import type { Metadata } from 'next';
import { Breadcrumb } from '../../components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Terms and Conditions | NEB Notes Nepal',
  description: 'Terms for using NEB Notes Nepal school and TU B.Sc. CSIT learning resources.',
  alternates: { canonical: '/terms' },
};

const terms = [
  ['1. Platform and educational purpose', 'NEB Notes Nepal provides school learning resources for Grades 6–12 and a TU B.Sc. CSIT portal, together with account features and study tools. Materials support learning and do not replace official curriculum documents, instructor guidance, examination notices or professional advice.'],
  ['2. Accounts and responsibilities', 'You must provide information you are permitted to use, keep your sign-in details private, and promptly report suspected account misuse. Parents or guardians should supervise younger students where appropriate. You are responsible for activity performed through your account, subject to applicable law and provider security controls.'],
  ['3. Permitted use', 'You may access and use the service for personal, educational and classroom study. You may quote or share materials only where the relevant rights and attribution permit it. Respect copyrights, privacy, access controls and the terms of external providers.'],
  ['4. Prohibited activity', 'Do not attempt to bypass authentication or rate limits, access another person’s records, scrape or overload the service, upload malware, interfere with security controls, impersonate another person, or use the service to harass, defraud or infringe others’ rights.'],
  ['5. Content ownership and licenses', 'NEB Notes Nepal original editorial material, user submissions, official curriculum material and linked third-party works may have different owners and licenses. Curriculum references remain with their respective authorities and rights holders. Do not assume that a page is freely reusable or redistribute third-party material without permission. Contact the editorial team for attribution or correction questions.'],
  ['6. Source code, design and reuse', 'The NEB Notes Nepal GitHub repository is publicly viewable, but the original project source code and design are marked UNLICENSED and are not released under an open-source licence. Public visibility is not a permission grant: do not copy, adapt, redistribute, rehost or commercially use original project code, design or editorial content without written permission from the applicable rights holder. Third-party packages, curriculum materials, images, fonts and other external works remain subject to their own licences and rights.'],
  ['7. Accuracy and availability', 'The team works to maintain useful and accurate study materials, but educational content can contain errors or become outdated. Verify important academic requirements with official sources. Features, public resources, protected CSIT content and external services may change or be temporarily unavailable.'],
  ['8. External providers and links', 'Sign-in, hosting, databases, CAPTCHA, email and optional analytics may rely on external providers. External websites and services have their own terms and privacy practices. NEB Notes Nepal does not control their availability or content.'],
  ['9. Suspension and termination', 'Access may be restricted or an account may be suspended when reasonably needed to address abuse, security risks, legal obligations or material violations of these terms. Where practical, the account holder may be notified and given a way to contact the team. Account deletion requests can be submitted through available profile controls or by contacting support.'],
  ['10. Intellectual property and feedback', 'Do not upload or submit material unless you have the rights or permission needed to do so. You retain rights you hold in your submissions; you grant the service only the limited permission needed to receive, review, store and respond to them. Feedback may be used to improve the service without disclosing private account details.'],
  ['11. Contact, effective date and review', 'Questions about these terms can be sent to nebnotes1@gmail.com. Effective and reviewed: 21 December 2026. This page is a service notice and has not received jurisdiction-specific legal review. Please obtain qualified local legal advice where that review is required.'],
];

export default function TermsPage() {
  return <main className="mx-auto min-h-screen max-w-4xl space-y-7 bg-white px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb items={[{ label: 'Terms and Conditions' }]} />
    <header className="border-b border-[#E5E5EA] pb-6"><p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">Using the learning platform</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Terms and Conditions</h1><p className="mt-3 text-sm leading-relaxed text-[#555]">These terms describe basic expectations when using NEB Notes Nepal.</p></header>
    <div className="space-y-6 text-sm leading-7 text-[#303038]">{terms.map(([title, body]) => <section key={title}><h2 className="text-lg font-bold text-[#1D1D1F]">{title}</h2><p className="mt-2">{body}</p></section>)}</div>
  </main>;
}
