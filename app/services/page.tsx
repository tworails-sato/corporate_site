import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Rails } from "@/components/rails";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "サービス",
  "新規事業の検証を90日で行うスタートアップスタジオ、社長カルテOEM、リーダーズGAPをご紹介します。",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <div className="page-hero"><div className="container"><p className="page-en">SOLUTION</p><h1>サービス</h1><p>事業開発のノウハウとAIで、突破口をつくる。事業を広げていくときに、必ずぶつかるであろう壁。それを突破するためのツールとサービスを開発しています。</p></div></div>

      <section className="product-detail" id="startup-studio"><div className="container">
        <div className="prod-head" data-reveal><span className="issue-tag"><b>01</b>事業開発の課題</span><h2 className="prod-name"><Image src="/images/logo-startup-studio.png" alt="スタートアップスタジオ" width={1000} height={157} className="service-logo service-logo--ss" /></h2></div>
        <p className="prod-worry" data-reveal>「やりたい新規事業はあるのに、任せられる人も、時間も足りない」</p>
        <p className="prod-lead" data-reveal>その新規事業が売れるかどうかを、<span className="mark">90日</span>で確かめる。</p>
        <p className="prod-desc" data-reveal>無理に任せて失敗すると、担当した方は「失敗した人」になり、社長も次を任せにくくなります。だから先に、社外の私たちが、値付けまで含めた企画、試作品づくり、実際の営業と商談までを進めます。売れるかどうかが分かってから、社内へ引き継げます。</p>
        <div className="oem-points"><article className="oem-point" data-reveal><h3>1. 企画</h3><p>誰に、何を、いくらで売るかを決めます。</p></article><article className="oem-point" data-reveal><h3>2. 試作品</h3><p>ページやツールなど、売るために必要なものを作ります。</p></article><article className="oem-point" data-reveal><h3>3. 営業・商談</h3><p>実際にお客様へ提案し、合う売り方を見つけます。</p></article></div>
        <div className="faq" data-reveal>
          <h3>ご相談の前に</h3>
          <details><summary>販売や商談の件数は、保証してもらえますか？</summary><p>お約束するのは、売れることではなく、売れるかどうかを判断できる材料をそろえるところまでです。商談の件数も、お約束はしておりません。</p></details>
          <details><summary>検証とは、どこまでを指しますか？</summary><p>テストマーケティングと商談を行い、「有償でも契約したいお客様がいるか」「無理なく提供を続けられるか」を確かめ、結果をご報告するところまでです。</p></details>
          <details><summary>90日で終わらなかった場合は、どうなりますか？</summary><p>当社が担当する作業が残っている場合は、追加費用なしで完了まで行います。売れなかったことを理由とする延長や、貴社のご事情で遅れた場合は、別途ご相談となります。</p></details>
          <details><summary>当社は何をすればよいですか？</summary><p>ご提案先リストのご用意と、ご契約いただいたお客様への対応をお願いします。最初の商談は当社が担当し、貴社の方にもご同席いただきながら、窓口を少しずつお任せします。広告費やサーバー代などの実費は、事前にご相談のうえ、貴社にご負担いただきます。</p></details>
          <details><summary>90日後は、どうなりますか？</summary><p>検証の結果をもとに、続けるかどうかをご判断いただきます。つくったサービスや、集まったお客様の情報は、貴社にお渡しします。社内で続ける場合の引き継ぎは、別のご契約です（3か月が目安です）。</p></details>
          <details><summary>途中でやめられますか？</summary><p>90日が最小の単位のため、途中での終了は承っていません。貴社のご事情で中止される場合も、ご返金はいたしかねます。</p></details>
        </div>
        <Link href="/contact" className="button" data-reveal>新規事業について相談する</Link>
      </div></section>

      <section className="product-detail tint" id="oem"><div className="container" id="shacho-karte">
        <div className="prod-head" data-reveal><span className="issue-tag"><b>02</b>営業の課題</span><h2 className="prod-name"><Image src="/images/logo-shacho-karte-oem.png" alt="社長カルテOEM" width={567} height={151} className="service-logo service-logo--oem" /></h2></div>
        <p className="prod-worry" data-reveal>「顧客との接点や理解をもっと増やし、適切なサービスを届けたい」</p>
        <p className="prod-lead" data-reveal>売りたい商品の<span className="mark">手前</span>に、話すきっかけをつくる。</p>
        <p className="prod-desc" data-reveal>久しぶりの連絡がいきなり売り込みでは、せっかくのご縁が遠のきます。だから先に、相手の経営に役立つ診断をお届けします。「社長カルテ」をもとに、貴社の商品につながるオリジナルの診断をつくります。診断を受けていただく場から、お声がけ、商談までの流れを設計し、最後は貴社の担当の方だけで回せる形にします。</p>
        <div className="prod-grid">
          <div className="shot" data-reveal><Image src="/images/shacho-karte-report.jpg" width={808} height={708} sizes="(max-width: 840px) 100vw, 50vw" alt="社長カルテ レポートサマリ（16テーマ別スコア・レーダーチャート）" /></div>
          <div data-reveal><ul className="feature-list"><li>貴社の商品に合わせた診断の開発</li><li>セミナーやメルマガなど、受けていただく場の設計</li><li>お声がけから商談までの流れづくり</li><li>社内の担当の方だけで回せるようになるまでの支援</li></ul><p className="caption-text">元になる経営診断「社長カルテ」のレポート。約800名の経営者と接して得た知見をもとに開発しました。</p><Image src="/images/logo-shacho-karte.png" alt="社長カルテ" width={600} height={315} className="karte-logo" /><a href="https://karte.ceo-sherpa.com/" target="_blank" rel="noopener" className="text-link">社長カルテを見る ↗</a></div>
        </div>
      </div></section>

      <section className="product-detail" id="leaders-gap"><div className="container">
        <div className="prod-head" data-reveal><span className="issue-tag"><b>03</b>組織の課題</span><h2 className="prod-name"><Image src="/images/logo-leaders-gap.png" alt="リーダーズGAP" width={210} height={41} className="service-logo service-logo--gap" /><span className="service-kana">リーダーズGAP</span></h2></div>
        <p className="prod-worry" data-reveal>「事業を任せられる責任者を育成したい」</p>
        <p className="prod-lead" data-reveal>社長と現場の<span className="mark">「認識のズレ」</span>を、数値にする。</p>
        <p className="prod-desc" data-reveal>育たないのは、本人の力不足ではなく、社長と責任者で見えているものが違うからかもしれません。研修や制度を増やす前に、社長・幹部・現場それぞれの回答を突き合わせ、どこで見え方がズレているのかを数値で確かめます。何から話し合い、何を任せるのか、順番を決める材料になります。</p>
        <div className="prod-grid">
          <div data-reveal><ul className="feature-list"><li>社長×幹部×現場の回答を三層で比較</li><li>ズレの大きいテーマから、取り組む順番が分かる</li><li>責任者に任せる範囲を話し合う材料になる</li></ul><a href="https://ceo-sherpa.com/gap.pdf" target="_blank" rel="noopener" className="text-link">リーダーズGAPの資料を見る（PDF） ↗</a></div>
          <div className="shot" data-reveal><Image src="/images/leaders-gap-screenshot.jpg" width={1047} height={502} sizes="(max-width: 840px) 100vw, 50vw" alt="リーダーズGAP 認識差レーダーチャートと経営層対現場の評価比較" /></div>
        </div>
      </div></section>

      <section className="cta-band"><div className="container"><h2>その情熱を、<br />お聞かせください。</h2><Rails /><p>ご相談には、3営業日以内にご返信します。</p><Link href="/contact" className="button">お問い合わせ</Link></div></section>
    </>
  );
}
