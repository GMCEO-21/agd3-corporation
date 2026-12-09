export default function Life() {
  return (
    <section className="relative bg-navy text-white overflow-hidden" id="life">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6 flex flex-col gap-12">
        <div className="rv flex flex-wrap justify-between items-end gap-6">
          <div className="flex flex-col gap-4">
            <p className="eb text-gold">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2.6" />
              </svg>
              Life at AGD3
            </p>
            <h2 className="h2 text-white">
              More than building houses
            </h2>
          </div>
          <p className="m-0 max-w-[440px] text-[17px] leading-[1.7] text-[#C8D0E3]">
            On site, in the office and out in the community, this is the team behind every AGD3 home.
          </p>
        </div>
        <div className="bento">
          <figure className="ph col-[1_/_span_2] row-[1_/_span_2]">
            <img className="object-[center_35%]" src="/media/g-modelhouse.jpg" alt="AGD3 team and guests in front of the San Antonio Homes model house" />
            <figcaption>
              <span className="w-2 h-2 rounded-[50%] bg-gold" aria-hidden="true" />
              Model house, San Antonio Homes
            </figcaption>
          </figure>
          <figure className="ph col-[3_/_span_2] row-[1]">
            <img className="object-[center_72%]" src="/media/g-funrun.jpg" alt="Team AGD3 at the start line of a charity fun run" />
            <figcaption>
              <span className="w-2 h-2 rounded-[50%] bg-gold" aria-hidden="true" />
              Charity fun run
            </figcaption>
          </figure>
          <figure className="ph half col-[3] row-[2]">
            <img src="/media/g-court.jpg" alt="New lights and a repaired board for the Dumalahay Subdivision basketball court" />
            <figcaption>
              <span className="w-2 h-2 rounded-[50%] bg-gold" aria-hidden="true" />
              Dumalahay court repair
            </figcaption>
          </figure>
          <figure className="ph half col-[4] row-[2]">
            <img src="/media/g-training.jpg" alt="AGD3 team training session at the office" />
            <figcaption>
              <span className="w-2 h-2 rounded-[50%] bg-gold" aria-hidden="true" />
              Team training
            </figcaption>
          </figure>
          <figure className="ph col-[1_/_span_2] row-[3]">
            <img className="object-[center_60%]" src="/media/g-site.jpg" alt="AGD3 team on site at San Antonio Homes" />
            <figcaption>
              <span className="w-2 h-2 rounded-[50%] bg-gold" aria-hidden="true" />
              On site, San Antonio Homes
            </figcaption>
          </figure>
          <figure className="ph col-[3_/_span_2] row-[3]">
            <img src="/media/g-street.jpg" alt="Guests on a site visit along a street of finished AGD3 townhouses" loading="lazy" />
            <figcaption>
              <span className="w-2 h-2 rounded-[50%] bg-gold" aria-hidden="true" />
              Site visit
            </figcaption>
          </figure>
          <figure className="ph col-[1_/_span_2] row-[4]">
            <img className="object-[center_40%]" src="/media/g-office.jpg" alt="AGD3 team with guests outside the San Antonio Homes office" loading="lazy" />
            <figcaption>
              <span className="w-2 h-2 rounded-[50%] bg-gold" aria-hidden="true" />
              Guests at our San Antonio office
            </figcaption>
          </figure>
          <div className="rv col-[3_/_span_2] row-[4] rounded-[24px] bg-gold text-navy p-7 flex flex-col justify-center gap-2.5">
            <span className="disp text-[26px] leading-[1.15]">
              Building neighborhoods, not just houses.
            </span>
            {" "}
            <span className="text-[15px] leading-[1.6] text-[#2A3350]">
              From fixing up the Dumalahay basketball court to running for charity, our team shows up for the communities we build.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
