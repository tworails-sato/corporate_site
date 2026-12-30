import type { Metadata } from "next";
import Link from "next/link";
import { Rails } from "@/components/rails";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("強み", "約800名の経営者と接して得た経営実学と、独自の診断エンジン。Two railsの強みをご紹介します。", "/strength");

export default function StrengthPage() {
  return (
    <>
      <div className="page-hero"><div className="container"><p className="page-en">OUR STRENGTH</p><h1>Two rails の強み</h1><p>経営者から学んだことを、仕組みにする。自分たちでも事業をつくり、売ってみる。その積み重ねが、私たちの強みです。</p></div></div>

      <section className="section section--border"><div className="container">
        <p className="strength-no">強み 1</p>
        <h2 className="section-title">「経営実学」と、独自の診断エンジン</h2>
        <div className="why-body"><p>経営実学とは、経営者が実際に悩み、決めて、乗り越えてきたことから学ぶ、現場の知恵です。私たちは、約800名の経営者と接して得た学びを整理し、AIと組み合わせて、経営の課題を見つける仕組みをつくりました。これが、独自の「診断エンジン」です。</p></div>
        <ol className="engine-flow">
          <li><b>1</b><h3>経営者から学ぶ</h3><p>約800名の経営者との接点。成功も、失敗も、試行錯誤も。</p></li>
          <li><b>2</b><h3>学びを整理する</h3><p>考え方や判断のしかたを、経営実学としてまとめる。</p></li>
          <li><b>3</b><h3>AIと組み合わせる</h3><p>質問への回答をもとに、会社の強みと課題を読み解く。</p></li>
          <li><b>4</b><h3>次にやることが分かる</h3><p>何から手をつけるか、優先順位を決める材料になる。</p></li>
        </ol>
        <p className="engine-note">この診断エンジンは、経営診断「社長カルテ」と、社長カルテOEMに使っています。</p>
        <a href="https://karte.ceo-sherpa.com/" target="_blank" rel="noopener" className="text-link">社長カルテを試してみる（無料） ↗</a>
      </div></section>

      <section className="section section--sky"><div className="container">
        <p className="strength-no">強み 2</p>
        <h2 className="section-title">新規事業を50件以上手がけた経験</h2>
        <div className="why-body"><p>代表の佐藤が、これまでに手がけてきた新規事業の数です。会社員のときから、企画、立ち上げ、部門の責任者まで、事業をつくる現場に立ってきました。</p><p>この経験をもとに、スタートアップスタジオでは、企画だけで終わらせず、実際に売るところまで進めます。</p></div>
        <Link href="/services#startup-studio" className="text-link">スタートアップスタジオを見る →</Link>
      </div></section>

      <section className="section"><div className="container">
        <p className="strength-no">強み 3</p>
        <h2 className="section-title">自社でも、作って売ってきた</h2>
        <div className="why-body"><p>社長カルテも、リーダーズGAPも、自分たちで企画し、開発し、販売してきたサービスです。人に勧める前に、まず自分たちでやってみる。うまくいかない大変さも知っているからこそ、同じ目線でお話しできます。</p></div>
        <Link href="/services" className="text-link">サービスを見る →</Link>
      </div></section>

      <section className="cta-band">
        <div className="container"><h2>その情熱を、<br />お聞かせください。</h2><Rails /><p>ご相談には、3営業日以内にご返信します。</p><Link href="/contact" className="button">お問い合わせ</Link></div>
      </section>
    </>
  );
}
