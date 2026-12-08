import { Equation } from './math';
import { SiteLink } from './site-link';

const cases = [
  { section: 3, title: 'Order five', text: 'A symmetry of order five would force a particular triangular graph to appear. None of the 607,604 candidate residual codes contains it in the required graph.' },
  { section: 4, title: 'Klein four group', text: 'Two independent commuting involutions would constrain a symmetric bilinear form on a shorter code. A two-stage search eliminates every candidate form.' },
  { section: 5, title: 'Order three', text: 'Of 26,924,931 Hermitian code classes, just one survives the first two conditions for joining it to a Golay code. It fails the third.' },
];

export function SymmetryCases() {
  return (
    <section aria-label="Three excluded symmetries" className="order-3 min-w-0 rounded border border-[#bdccbf] bg-[#f0f3eb] p-4 sm:p-6">
      <h2 className="font-serif text-2xl">Three symmetries ruled out</h2>
      <ul className="mt-3 divide-y divide-[#ccd5ca] border-y border-[#ccd5ca]">
        {cases.map(item => (
          <li key={item.section} className="py-2">
            <SiteLink href={`https://arxiv.org/html/2612.10610v1#S${item.section}`} className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-[#8aa795] underline-offset-4">{item.title} · §{item.section}</SiteLink>
            <p className="text-sm leading-relaxed">{item.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm">With the previously known restrictions</span>
        <Equation tex={String.raw`|\operatorname{Aut}(C)|\le 2`} />
      </div>
    </section>
  );
}
