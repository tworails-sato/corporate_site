import Link from "next/link";
import Image from "next/image";
import { Rails } from "@/components/rails";
import { HomeHero } from "@/components/home-hero";
import { getNoteArticles, NOTE_PROFILE_URL } from "@/lib/note";

export default async function Home() {
  const { articles, fallback } = await getNoteArticles();

  return (
    <>
      <HomeHero />

      <section className="section section--border" id="products">
        <div className="container">
          <div className="products-heading" data-reveal>
            <p className="section-label">SOLUTION</p>
            <h2 className="section-title">事業開発のノウハウとAIで、<br />突破口をつくる。</h2>
            <p className="products-lead">事業を広げていくときに、必ずぶつかるであろう壁。それを突破するためのツールとサービスを開発しています。</p>
          </div>
          <ul className="issue-nav" data-reveal>
            <li><a href="#issue-business"><b>01</b><span>事業開発の課題</span><small>新しい事業を進めたい</small></a></li>
            <li><a href="#issue-sales"><b>02</b><span>営業の課題</span><small>お客様との接点を増やしたい</small></a></li>
            <li><a href="#issue-team"><b>03</b><span>組織の課題</span><small>任せられる人を育てたい</small></a></li>
          </ul>
          <div className="product-catalog">
            <article id="issue-business" className="catalog-item" data-reveal>
              <div className="catalog-media catalog-media--steps">
                <ol className="step-flow">
                  <li><span>01</span>企画<small>誰に、何を、いくらで売るか</small></li>
                  <li><span>02</span>試作品<small>ページやツールなど、売るために必要なもの</small></li>
                  <li><span>03</span>営業・商談<small>実際に売り、合う売り方を見つける</small></li>
                  <li><span>90日後</span>続けるかどうかを決める</li>
                </ol>
              </div>
              <div className="catalog-body">
                <span className="issue-tag"><b>01</b>事業開発の課題</span>
                <p className="service-name"><Image src="/images/logo-startup-studio.png" alt="スタートアップスタジオ" width={1000} height={157} className="service-logo service-logo--ss" /></p>
                <h3 className="catalog-worry">「やりたい新規事業はあるのに、任せられる人も、時間も足りない」</h3>
                <p className="catalog-desc">社員は、いまの事業で手いっぱい。そんな会社に代わって、<strong>企画から試作品、実際の営業まで</strong>を進めます。そのあと社内へ引き継ぐところまで、続けてご依頼いただけます。</p>
                <dl className="catalog-specs">
                  <div><dt>対象</dt><dd>やりたい新規事業のアイデアがある会社</dd></div>
                  <div><dt>期間</dt><dd>90日</dd></div>
                  <div><dt>行うこと</dt><dd>事業の企画（値付けまで）／試作品の開発／営業・商談</dd></div>
                </dl>
                <Link href="/services#startup-studio" className="text-link">スタートアップスタジオを見る →</Link>
              </div>
            </article>
            <article id="issue-sales" className="catalog-item catalog-item--reverse" data-reveal>
              <div className="catalog-media">
                <Image src="/images/shacho-karte-report.jpg" alt="OEMの元になる診断「社長カルテ」のレポート画面" fill sizes="(max-width: 840px) 100vw, 50vw" />
              </div>
              <div className="catalog-body">
                <span className="issue-tag"><b>02</b>営業の課題</span>
                <p className="service-name"><Image src="/images/logo-shacho-karte-oem.png" alt="社長カルテOEM" width={567} height={151} className="service-logo service-logo--oem" /></p>
                <h3 className="catalog-worry">「顧客との接点や理解をもっと増やし、適切なサービスを届けたい」</h3>
                <p className="catalog-desc">交換した名刺も、会員の方も増えたのに、そのままになっている。そんな会社のために、<strong>貴社の商品につながる経営診断</strong>をつくり、受けていただく場から商談までの流れを設計します。</p>
                <dl className="catalog-specs">
                  <div><dt>対象</dt><dd>会員や、企業のお客様をすでにお持ちの会社</dd></div>
                  <div><dt>期間</dt><dd>6か月</dd></div>
                  <div><dt>行うこと</dt><dd>診断の開発／商談までの流れの設計／社内で回すための支援</dd></div>
                </dl>
                <Link href="/services#oem" className="text-link">社長カルテOEMを見る →</Link>
              </div>
            </article>
            <article id="issue-team" className="catalog-item" data-reveal>
              <div className="catalog-media">
                <Image src="/images/leaders-gap-screenshot.jpg" alt="リーダーズGAPの診断レポート画面" fill sizes="(max-width: 840px) 100vw, 50vw" />
              </div>
              <div className="catalog-body">
                <span className="issue-tag"><b>03</b>組織の課題</span>
                <p className="service-name"><Image src="/images/logo-leaders-gap.png" alt="リーダーズGAP" width={210} height={41} className="service-logo service-logo--gap" /><span className="service-kana">リーダーズGAP</span></p>
                <h3 className="catalog-worry">「事業を任せられる責任者を育成したい」</h3>
                <p className="catalog-desc">研修や制度を増やす前に、社長と責任者、現場の<strong>見え方がどこでズレているか</strong>を確かめる組織診断です。経営層と現場、部門と部門の両面から、ズレの大きいところを明らかにします。</p>
                <dl className="catalog-specs">
                  <div><dt>診断構造</dt><dd>上下＋左右の多面診断</dd></div>
                  <div><dt>対象者</dt><dd>経営層／幹部／現場メンバー</dd></div>
                  <div><dt>所要時間</dt><dd>診断のみ約10分（インタビュー込みで一人あたり約30分）</dd></div>
                  <div><dt>出力</dt><dd>GAP診断レポート（組織単位で集計）</dd></div>
                </dl>
                <Link href="/services#leaders-gap" className="text-link">リーダーズGAPを見る →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--border" id="values">
        <div className="container">
          <p className="section-label" data-reveal>OUR VALUES</p>
          <h2 className="section-title d1" data-reveal>Two rails が大切にしていること</h2>
          <div className="why-body d2" data-reveal>
            <p className="why-lead">人として、正しいか。<br />そこに、信頼関係はあるか。</p>
            <p>売上を上げる打ち手は、世の中にたくさんあります。私たちは、単なる打ち手ではなく、人としての正しさと、人と人との信頼関係を土台にした事業とサービスをつくっています。</p>
            <p>うまくいかないときほど、焦って、ルールやお金で人を動かしたくなります。そんなときこそ、この2つに立ち返ります。</p>
          </div>
        </div>
      </section>

      <section className="section section--border" id="strength">
        <div className="container">
          <p className="section-label" data-reveal>OUR STRENGTH</p>
          <h2 className="section-title d1" data-reveal>Two rails の強み</h2>
          <div className="oem-points">
            <article className="oem-point" data-reveal><h3>経営者から学んだ「経営実学」と、独自の診断エンジン</h3><p>約800名の経営者と接して得た学びを整理し、AIと組み合わせて、経営の課題を見つける仕組みにしました。</p></article>
            <article className="oem-point" data-reveal><h3>新規事業を50件以上手がけた経験</h3><p>代表の佐藤が、企画から立ち上げまでの現場で積み重ねてきました。</p></article>
            <article className="oem-point" data-reveal><h3>自社でも、作って売ってきた</h3><p>社長カルテもリーダーズGAPも、自分たちで企画し、開発し、販売してきました。</p></article>
          </div>
          <Link href="/strength" className="text-link">強みをくわしく見る →</Link>
        </div>
      </section>

      <section className="section section--sky">
        <div className="container">
          <p className="section-label" data-reveal>IN NUMBERS</p>
          <h2 className="section-title d1" data-reveal>経営者と向き合ってきた数字です。</h2>
          <div className="numbers-grid">
            <div className="d1" data-reveal><div className="num-value"><span className="accent" data-count="16">16</span><span className="unit">テーマ</span></div><p className="num-label">社長カルテの診断テーマ数</p></div>
            <div className="d2" data-reveal><div className="num-value"><span data-count="30">30</span><span className="unit">社以上</span></div><p className="num-label">パートナー数</p></div>
            <div className="d2" data-reveal><div className="num-value"><span className="accent" data-count="9">9</span><span className="unit">割</span></div><p className="num-label">社長カルテを受けて「課題が整理できた」と回答</p></div>
            <div className="d3" data-reveal><div className="num-value"><span className="prefix">約</span><span data-count="800">800</span><span className="unit">名</span></div><p className="num-label">接して知見を得てきた経営者</p></div>
          </div>
          <p className="subnote d3" data-reveal>※ 2026年7月時点。「課題が整理できた」は、社長カルテ旧版の受検者アンケートによるものです（有効回答数 約50名）。</p>
        </div>
      </section>

      <section className="section section--border" id="column">
        <div className="container">
          <p className="section-label" data-reveal>COLUMN</p><h2 className="section-title d1" data-reveal>経営の現場から。</h2>
          {articles.length > 0 ? (
            <div className="column-grid">
              {articles.map((article) => (
                <a key={article.url} href={article.url} target="_blank" rel="noopener" className="column-card d2" data-reveal>
                  <span
                    className={`column-thumbnail${article.image === "/logo.png" ? " column-thumbnail--fallback" : ""}`}
                    style={{ backgroundImage: `url(${JSON.stringify(article.image)})` }}
                    aria-hidden="true"
                  />
                  <span className="column-content">
                    {article.date && <span className="column-date">{article.date}</span>}
                    <span className="column-title">{article.title}</span>
                    {article.excerpt && <span className="column-excerpt">{article.excerpt}</span>}
                  </span>
                </a>
              ))}
            </div>
          ) : (
            fallback && <p className="column-fallback d2" data-reveal>最新記事を準備中です。公開済みの記事はnoteでご覧いただけます。</p>
          )}
          <div className="column-footer d3" data-reveal>
            <a href={NOTE_PROFILE_URL} target="_blank" rel="noopener" className="text-link">記事一覧を見る →</a>
          </div>
        </div>
      </section>

      <section className="initiative-strip section--border">
        <div className="container" data-reveal>
          <p>私たちは、事業づくりだけでなく、挑戦する人が最初の一歩を踏み出せる場づくりにも取り組んでいます。</p>
          <Link href="/company#initiatives" className="text-link">私たちの取り組みを見る →</Link>
        </div>
      </section>

      <section className="cta-band">
        <div className="container"><h2 data-reveal>その情熱を、<br />お聞かせください。</h2><Rails /><p data-reveal>新規事業・OEM・リーダーズGAPのご相談を承っています。3営業日以内にご返信します。</p><Link href="/contact" className="button" data-reveal>お問い合わせ</Link></div>
      </section>
    </>
  );
}
