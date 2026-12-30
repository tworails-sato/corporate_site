import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("採用情報", "合同会社Two railsの採用情報です。現在、募集している職種はありません。", "/recruit");

export default function RecruitPage() {
  return (
    <>
      <div className="page-hero"><div className="container"><p className="page-en">RECRUIT</p><h1>採用情報</h1><p>情熱が、放置されない世界を創る。その目的に向かって、一緒に働く仲間についてのページです。</p></div></div>
      <section className="section section--border"><div className="container recruit-body">
        <h2 className="section-title">現在、募集している職種はありません。</h2>
        <p style={{ marginTop: 32 }}>募集を始めるときは、このページでお知らせします。</p>
        <p>私たちが大切にしている考え方は、会社概要でご紹介しています。採用についてのお問い合わせは、お問い合わせフォームからお送りください。</p>
        <p><Link href="/company" className="text-link">私たちの理念を見る →</Link></p>
        <p><Link href="/contact" className="text-link">お問い合わせ →</Link></p>
      </div></section>
    </>
  );
}
