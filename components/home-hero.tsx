import Link from "next/link";

const railCount = 15;
const tieCount = 10;

function MarqueeItems() {
  return (
    <>
      <span>NEW BUSINESS</span>
      <span className="out">SALES</span>
      <span>新規事業 <em>×</em> 営業 <em>×</em> 組織</span>
      <span className="out">TWO RAILS</span>
    </>
  );
}

export function HomeHero() {
  return (
    <>
      <section className="hero">
        <div className="rail-field" aria-hidden="true">
          <div className="horizon-glow" />
          <div className="rail-plane">
            <div className="ties">
              {Array.from({ length: tieCount }, (_, index) => (
                <span
                  className="tie"
                  key={`tie-${index}`}
                  style={{ top: `${index * 10}%`, animationDelay: `${-index * 0.26}s` }}
                />
              ))}
            </div>
            <div className="rail-lines">
              {Array.from({ length: railCount }, (_, index) => (
                <span
                  className="rail"
                  key={`rail-${index}`}
                  style={{
                    left: `${(index / (railCount - 1)) * 100}%`,
                    background: index % 2 === 0 ? "var(--red)" : "var(--sky-deep)",
                    animationDelay: `${-(index % 4) * 0.8}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="container hero-inner">
          <p className="hero-eyebrow">TWO RAILS LLC</p>
          <h1>
            <span className="ln"><span>情熱が、</span></span>
            <span className="ln"><span>放置されない</span></span>
            <span className="ln"><span>世界を創る。</span></span>
          </h1>
          <span className="rails-mark" aria-hidden="true"><span /><span /></span>
          <p className="hero-lead">Two rails は、世の中を良くしたいという「情熱」を、<br className="pc-only" />世の中に広げていくことで、win-winをつくる会社です。</p>
          <p className="hero-sub">自分だけでなく、社員もお客様も良くしたい。その想いと良いものを持ちながら、まだ知られていない。私たちはそんな経営者を応援し、共に良くなる仕事をつくります。</p>
          <Link href="/services" className="button hero-cta">サービスを見る</Link>
        </div>
        <div className="scroll-cue" aria-hidden="true">SCROLL</div>
      </section>

      <div className="marquee" aria-label="新規事業、営業、組織、Two rails">
        <div className="marquee-track" aria-hidden="true">
          <MarqueeItems />
          <MarqueeItems />
        </div>
      </div>
    </>
  );
}
