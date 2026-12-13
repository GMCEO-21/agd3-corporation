import { HOME_LINK, NAV, SITE, contactHref } from '../data/site';
import { Link, useRouter } from '../lib/router';

export default function Footer() {
  const { path } = useRouter();
  const links = [
    HOME_LINK,
    ...NAV.map((n) => (n.to === '/about' ? { ...n, label: 'About us' } : n)),
    { label: 'Contact', to: contactHref(path) },
  ];
  return (
    <footer className="bg-navy text-[#C8D0E3]">
      <div className="max-w-[1240px] my-0 mx-auto pt-18 pb-8 px-6 flex flex-col gap-12">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex-[1_1_280px] flex flex-col gap-4 max-w-[340px]">
            <span className="self-start bg-white rounded-[14px] py-2 px-3.5">
              <img className="h-10 block" src="/media/logo.png" alt="AGD3 Corporation" />
            </span>
            <p className="m-0 text-[15px] leading-[1.7]">
              The Beacon in Real Estate Development. Building homes for Filipino families in Northern Mindanao since 2014.
            </p>
          </div>
          <div className="flex-[0_1_180px] flex flex-col gap-3 text-[15px]">
            <strong className="text-white text-[14px] tracking-[.08em] uppercase">
              Explore
            </strong>
            {links.map(({ label, to }) => (
              <Link key={to} className="fl" to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div className="flex-[0_1_240px] flex flex-col gap-3 text-[15px] leading-[1.6]">
            <strong className="text-white text-[14px] tracking-[.08em] uppercase">
              Offices
            </strong>
            <span>
              <span className="text-gold font-bold">
                Main ·
              </span>
              {" "}Purok-2, Brgy. Casisang, Malaybalay City, Bukidnon
            </span>
            <span>
              <span className="text-gold font-bold">
                Project site ·
              </span>
              {" "}San Antonio Homes, Balubal, Cagayan de Oro City
            </span>
          </div>
          <div className="flex-[0_1_220px] flex flex-col gap-3 text-[15px]">
            <strong className="text-white text-[14px] tracking-[.08em] uppercase">
              Get in touch
            </strong>
            <a className="fl" href={SITE.phoneHref}>
              {SITE.phone}
            </a>
            <a className="fl" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </div>
        </div>
        <div className="pt-6 [border-top:1px_solid_rgba(255,255,255,.12)] flex flex-wrap justify-between gap-3 text-[13px]">
          <span>
            © {new Date().getFullYear()} AGD3 Corporation. All rights reserved.
          </span>
          {" "}
          <span>
            SEC Reg. No. CS201433639 · HLURB COC-19-005 & COC-19-006
          </span>
        </div>
      </div>
    </footer>
  );
}
