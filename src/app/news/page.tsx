import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お知らせ",
  description:
    "みどり社労士事務所からのお知らせ・コラム記事の一覧です。法改正情報や労務管理に役立つ情報を発信しています。",
};

const categories = {
  news: { label: "お知らせ", color: "bg-primary text-white" },
  column: { label: "コラム", color: "bg-accent text-primary" },
  law: { label: "法改正", color: "bg-red-600 text-white" },
  seminar: { label: "セミナー", color: "bg-primary-light text-white" },
} as const;

type CategoryKey = keyof typeof categories;

const articles: {
  date: string;
  category: CategoryKey;
  title: string;
  summary: string;
}[] = [
  {
    date: "2025-01-15",
    category: "news",
    title: "年末年始休業のお知らせ",
    summary:
      "誠に勝手ながら、12月28日（土）〜1月5日（日）まで年末年始休業とさせていただきます。",
  },
  {
    date: "2025-01-10",
    category: "law",
    title: "2025年4月施行 雇用保険法改正のポイント",
    summary:
      "2025年4月に施行される雇用保険法改正について、企業が対応すべきポイントをまとめました。",
  },
  {
    date: "2024-12-20",
    category: "column",
    title: "年末調整の実務で注意すべき5つのポイント",
    summary:
      "年末調整の時期に多く寄せられるご質問をもとに、実務で注意すべきポイントを解説します。",
  },
  {
    date: "2024-12-05",
    category: "seminar",
    title: "【無料セミナー】働き方改革と36協定の実務対応",
    summary:
      "2025年1月開催の無料セミナーのご案内です。36協定の適正な運用方法について解説します。",
  },
  {
    date: "2024-11-20",
    category: "column",
    title: "テレワーク導入時の労務管理ガイド",
    summary:
      "テレワーク導入にあたって整備すべき就業規則のポイントと労務管理の注意点を解説します。",
  },
  {
    date: "2024-11-01",
    category: "law",
    title: "社会保険適用拡大への対応について",
    summary:
      "パート・アルバイトへの社会保険適用拡大に伴い、企業が準備すべき事項をまとめました。",
  },
  {
    date: "2024-10-15",
    category: "news",
    title: "ホームページをリニューアルしました",
    summary:
      "より見やすく、使いやすいホームページにリニューアルいたしました。今後ともよろしくお願いいたします。",
  },
  {
    date: "2024-10-01",
    category: "column",
    title: "助成金を活用した人材育成のすすめ",
    summary:
      "人材開発支援助成金を活用して、社員の研修・教育を効果的に進める方法をご紹介します。",
  },
  {
    date: "2024-09-10",
    category: "seminar",
    title: "【開催報告】ハラスメント防止セミナー",
    summary:
      "9月5日に開催したハラスメント防止セミナーの報告です。多くの企業様にご参加いただきました。",
  },
];

export default function NewsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent font-medium text-sm tracking-wider mb-2">
            NEWS
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            お知らせ
          </h1>
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            事務所からのお知らせや、労務管理に役立つ情報をお届けします。
          </p>
        </div>
      </section>

      {/* Articles List */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-bg-white border border-border rounded-lg overflow-hidden">
            {articles.map((article, index) => (
              <article
                key={`${article.date}-${article.title}`}
                className={`p-6 hover:bg-primary/5 transition-colors ${
                  index !== articles.length - 1
                    ? "border-b border-border"
                    : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                  <time className="text-text-muted text-sm shrink-0">
                    {article.date}
                  </time>
                  <span
                    className={`inline-block px-3 py-0.5 text-xs font-bold rounded-full w-fit ${
                      categories[article.category].color
                    }`}
                  >
                    {categories[article.category].label}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-primary mb-1">
                  {article.title}
                </h2>
                <p className="text-text-light text-sm leading-relaxed">
                  {article.summary}
                </p>
              </article>
            ))}
          </div>

          <p className="text-center text-text-muted text-sm mt-8">
            ※ これはデモサイトです。記事の詳細ページはございません。
          </p>
        </div>
      </section>
    </>
  );
}
