import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "サービス紹介",
  description:
    "社会保険手続き、労務管理コンサルティング、給与計算代行、就業規則作成、助成金申請など、みどり社労士事務所の取扱業務をご紹介します。",
};

const services = [
  {
    icon: "📋",
    title: "社会保険・労働保険手続き",
    description:
      "従業員の入退社に伴う社会保険・労働保険の各種届出を正確かつ迅速に代行いたします。煩雑な手続きから企業様を解放し、本業に集中していただけます。",
    details: [
      "健康保険・厚生年金保険の資格取得・喪失届",
      "雇用保険の資格取得・喪失届",
      "労災保険の各種届出",
      "算定基礎届・月額変更届",
      "年度更新手続き",
      "育児休業・介護休業関連手続き",
    ],
  },
  {
    icon: "🤝",
    title: "労務管理コンサルティング",
    description:
      "労務トラブルの予防から解決まで、企業の健全な労務管理をサポートします。法改正への対応や働き方改革の推進もお任せください。",
    details: [
      "労務トラブル対応・予防アドバイス",
      "ハラスメント対策の構築",
      "労働時間管理・36協定の作成",
      "働き方改革への対応支援",
      "人事制度・評価制度の構築支援",
      "労働基準監督署対応",
    ],
  },
  {
    icon: "💰",
    title: "給与計算代行",
    description:
      "毎月の給与計算・賞与計算・年末調整を正確に処理し、企業の業務負担を大幅に軽減します。法改正にも迅速に対応いたします。",
    details: [
      "月次給与計算",
      "賞与計算",
      "年末調整",
      "住民税特別徴収対応",
      "給与明細書・賃金台帳の作成",
      "マイナンバー管理対応",
    ],
  },
  {
    icon: "📝",
    title: "就業規則作成・見直し",
    description:
      "法改正に対応した就業規則の作成・改定で、労使トラブルを未然に防ぎます。企業の実態に合った実効性のある規則をご提案します。",
    details: [
      "就業規則の新規作成",
      "既存就業規則の見直し・改定",
      "各種社内規程の整備",
      "賃金規程・退職金規程の作成",
      "テレワーク規程・副業規程の整備",
      "労働基準監督署への届出代行",
    ],
  },
  {
    icon: "🏆",
    title: "助成金申請サポート",
    description:
      "企業が受給可能な助成金を丁寧にご提案し、申請から受給まで一貫してサポートいたします。活用されていない助成金をしっかり獲得します。",
    details: [
      "キャリアアップ助成金",
      "人材開発支援助成金",
      "働き方改革推進支援助成金",
      "両立支援等助成金",
      "雇用調整助成金",
      "トライアル雇用助成金",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent font-medium text-sm tracking-wider mb-2">
            SERVICES
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            サービス紹介
          </h1>
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            企業の人事労務に関する幅広い業務を取り扱っております。
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`bg-bg-white border border-border rounded-lg overflow-hidden shadow-sm ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              } md:flex`}
            >
              {/* Icon Area */}
              <div className="bg-primary/5 md:w-48 flex items-center justify-center py-8 md:py-0 shrink-0">
                <span className="text-5xl">{service.icon}</span>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-primary mb-3">
                  {service.title}
                </h2>
                <p className="text-text-light leading-relaxed mb-4">
                  {service.description}
                </p>
                <div>
                  <h3 className="text-sm font-bold text-text-muted mb-2">
                    主な取扱業務
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-sm text-text-light flex items-start gap-2 py-1"
                      >
                        <span className="text-accent mt-0.5">●</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            人事労務のお悩みはございませんか？
          </h2>
          <p className="text-white/70 mb-8">
            上記以外の業務についてもお気軽にご相談ください。
            <br />
            初回相談は無料で承っております。
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-primary font-bold rounded hover:bg-accent-light transition-colors"
          >
            無料相談のお申し込み
          </Link>
        </div>
      </section>
    </>
  );
}
