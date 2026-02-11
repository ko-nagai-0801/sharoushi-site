import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "料金表",
  description:
    "みどり社労士事務所の顧問料金・スポット業務料金のご案内です。従業員数に応じた明確な料金体系をご用意しております。",
};

const advisoryPlans = [
  { employees: "〜4名", price: "20,000" },
  { employees: "5〜9名", price: "30,000" },
  { employees: "10〜19名", price: "50,000" },
  { employees: "20〜29名", price: "70,000" },
  { employees: "30〜49名", price: "100,000" },
  { employees: "50名〜", price: "別途お見積り" },
];

const spotServices = [
  { service: "就業規則作成（新規）", price: "200,000円〜" },
  { service: "就業規則見直し・改定", price: "100,000円〜" },
  { service: "各種社内規程作成", price: "50,000円〜 / 1規程" },
  { service: "助成金申請", price: "着手金無料＋受給額の20%" },
  { service: "給与計算代行", price: "基本料10,000円＋1,000円/人" },
  { service: "36協定届出", price: "30,000円" },
  { service: "労災保険特別加入手続き", price: "30,000円" },
  { service: "是正勧告対応", price: "50,000円〜" },
  { service: "退職・解雇トラブル対応", price: "100,000円〜" },
];

export default function PricingPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent font-medium text-sm tracking-wider mb-2">
            PRICING
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            料金表
          </h1>
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            明確な料金体系で安心してご依頼いただけます。
          </p>
        </div>
      </section>

      {/* Advisory Plans */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-accent font-medium text-sm tracking-wider mb-2">
              ADVISORY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              顧問契約プラン
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-4" />
            <p className="text-text-light text-sm mt-4 max-w-lg mx-auto">
              従業員数に応じた月額顧問料です。社会保険・労働保険の手続き代行、
              労務相談を含みます。
            </p>
          </div>

          <div className="bg-bg-white border border-border rounded-lg overflow-hidden shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-4 sm:px-6 py-4 text-sm font-medium text-left">
                    従業員数
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-sm font-medium text-right">
                    月額顧問料（税別）
                  </th>
                </tr>
              </thead>
              <tbody>
                {advisoryPlans.map((plan, index) => (
                  <tr
                    key={plan.employees}
                    className={
                      index !== advisoryPlans.length - 1
                        ? "border-b border-border"
                        : ""
                    }
                  >
                    <td className="px-4 sm:px-6 py-4 text-sm text-text">
                      {plan.employees}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-right font-bold text-primary">
                      {plan.price.includes("別途") ? (
                        plan.price
                      ) : (
                        <>¥{plan.price}</>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-accent/10 border border-accent/30 rounded-lg p-5">
            <h3 className="font-bold text-primary text-sm mb-2">
              顧問契約に含まれるサービス
            </h3>
            <ul className="text-text-light text-sm space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                社会保険・労働保険の各種届出手続き
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                労務相談（電話・メール・オンライン）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                法改正情報のご案内
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                算定基礎届・年度更新手続き
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Spot Services */}
      <section className="py-16 sm:py-24 bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-accent font-medium text-sm tracking-wider mb-2">
              SPOT
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              スポット業務料金
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-4" />
            <p className="text-text-light text-sm mt-4 max-w-lg mx-auto">
              顧問契約とは別に、個別業務のご依頼も承っております。
            </p>
          </div>

          <div className="bg-bg-white border border-border rounded-lg overflow-hidden shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="px-4 sm:px-6 py-4 text-sm font-medium text-left">
                    業務内容
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-sm font-medium text-right">
                    料金（税別）
                  </th>
                </tr>
              </thead>
              <tbody>
                {spotServices.map((item, index) => (
                  <tr
                    key={item.service}
                    className={
                      index !== spotServices.length - 1
                        ? "border-b border-border"
                        : ""
                    }
                  >
                    <td className="px-4 sm:px-6 py-4 text-sm text-text">
                      {item.service}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm text-right font-bold text-primary whitespace-nowrap">
                      {item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-bg-white border border-border rounded-lg p-6 sm:p-8">
            <h3 className="font-bold text-primary text-lg mb-4">
              料金に関する注意事項
            </h3>
            <ul className="text-text-light text-sm space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                上記料金はすべて税別表示です。別途消費税がかかります。
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                業務内容や規模によって料金が変動する場合がございます。
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                顧問契約先のスポット業務は割引料金が適用されます。
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">●</span>
                初回相談は無料です。お気軽にお問い合わせください。
              </li>
              <li className="flex items-start gap-2">
                <span className="text-text-muted mt-0.5">※</span>
                これはデモサイトです。実際の料金体系ではありません。
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            まずは無料相談からお気軽にどうぞ
          </h2>
          <p className="text-white/70 mb-8">
            ご予算やご状況に応じて最適なプランをご提案いたします。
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
