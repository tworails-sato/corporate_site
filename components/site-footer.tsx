import Link from "next/link";
import { NOTE_PROFILE_URL } from "@/lib/note";

export function SiteFooter() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>©2026 合同会社Two Rails</span>
        <nav className="footer-nav" aria-label="フッターナビゲーション">
          <a href={NOTE_PROFILE_URL} target="_blank" rel="noopener">コラム（note）</a>
          <Link href="/strength">強み</Link>
          <Link href="/company">会社概要</Link>
          <Link href="/recruit">採用情報</Link>
          <Link href="/privacy">プライバシーポリシー</Link>
          <Link href="/contact">お問い合わせ</Link>
        </nav>
      </div>
    </footer>
  );
}
