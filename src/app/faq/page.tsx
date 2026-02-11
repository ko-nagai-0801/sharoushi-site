"use client";

import { useState } from "react";

const faqCategories = [
  {
    category: "顧問契約について",
    items: [
      {
        question: "顧問契約をすると、どのようなサービスを受けられますか？",
        answer:
          "顧問契約では、社会保険・労働保険の手続き代行、労務相談（電話・メール・オンライン）、法改正情報のご案内、算定基礎届・年度更新手続きなどが含まれます。従業員の入退社に伴う手続きもすべてお任せいただけます。",
      },
      {
        question: "顧問契約の期間はどのくらいですか？",
        answer:
          "基本的に1年間の契約となりますが、お試しとして3ヶ月の短期契約も承っております。契約期間終了後は、自動更新となります。解約は1ヶ月前までにお知らせいただければ、違約金等は発生しません。",
      },
      {
        question: "顧問料の支払い方法を教えてください。",
        answer:
          "銀行振込（翌月末払い）が基本となります。口座振替にも対応しておりますので、ご希望の場合はお申し付けください。",
      },
    ],
  },
  {
    category: "手続き・届出について",
    items: [
      {
        question: "従業員が入社した場合、どのような手続きが必要ですか？",
        answer:
          "健康保険・厚生年金保険の資格取得届、雇用保険の資格取得届の提出が必要です。顧問契約をいただいている場合は、入社情報をお知らせいただくだけで、すべての手続きを代行いたします。",
      },
      {
        question: "手続きにかかる期間はどのくらいですか？",
        answer:
          "通常、必要書類をいただいてから3営業日以内に届出を完了いたします。急ぎの案件については、可能な限り迅速に対応いたしますので、お気軽にご相談ください。",
      },
      {
        question: "電子申請には対応していますか？",
        answer:
          "はい、電子申請に完全対応しております。社会保険・労働保険の届出はすべて電子申請で行うため、お客様に書類への押印や郵送の手間をおかけしません。",
      },
    ],
  },
  {
    category: "料金について",
    items: [
      {
        question: "初回相談は本当に無料ですか？",
        answer:
          "はい、初回のご相談は無料で承っております。対面・電話・オンラインいずれの方法でも対応可能です。お気軽にお問い合わせください。",
      },
      {
        question: "料金表に載っていない業務も依頼できますか？",
        answer:
          "はい、料金表に記載のない業務についても対応可能です。内容をお伺いした上で、個別にお見積りいたします。まずはお気軽にご相談ください。",
      },
      {
        question: "助成金の申請費用はどのくらいかかりますか？",
        answer:
          "助成金の申請は着手金無料で承っております。費用は受給が確定した場合のみ、受給額の20%を成功報酬としていただいております。受給できなかった場合は費用はかかりません。",
      },
    ],
  },
  {
    category: "就業規則・労務管理について",
    items: [
      {
        question: "就業規則は従業員何名から必要ですか？",
        answer:
          "労働基準法上、常時10名以上の従業員を使用する事業場は就業規則の作成・届出が義務付けられています。ただし、10名未満の企業でも、労務トラブル防止のために就業規則を作成することをお勧めしています。",
      },
      {
        question: "ハラスメント対策はどのようにサポートしてもらえますか？",
        answer:
          "ハラスメント防止規程の策定、相談窓口の設置支援、社内研修の実施、問題発生時の対応アドバイスなど、総合的にサポートいたします。2022年4月からは全企業にパワハラ防止措置が義務化されています。",
      },
    ],
  },
];

function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-b-0">
      <button
        className="w-full px-6 py-5 text-left flex items-start gap-4 hover:bg-primary/5 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="text-accent font-bold text-lg shrink-0 leading-tight">
          Q
        </span>
        <span className="text-sm sm:text-base font-medium text-text flex-1 leading-relaxed">
          {question}
        </span>
        <svg
          className={`w-5 h-5 text-text-muted shrink-0 mt-0.5 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 pb-5 flex items-start gap-4">
          <span className="text-primary font-bold text-lg shrink-0 leading-tight">
            A
          </span>
          <p className="text-text-light text-sm leading-relaxed flex-1">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent font-medium text-sm tracking-wider mb-2">
            FAQ
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            よくある質問
          </h1>
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            お客様からよくいただくご質問をまとめました。
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          {faqCategories.map((cat) => (
            <div key={cat.category}>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4 flex items-center gap-3">
                <div className="w-1 h-6 bg-accent rounded-full" />
                {cat.category}
              </h2>
              <div className="bg-bg-white border border-border rounded-lg overflow-hidden">
                {cat.items.map((item) => (
                  <FaqItem
                    key={item.question}
                    question={item.question}
                    answer={item.answer}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            その他のご質問もお気軽にどうぞ
          </h2>
          <p className="text-white/70 mb-8">
            こちらに掲載のないご質問は、お電話またはフォームからお問い合わせください。
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-primary font-bold rounded hover:bg-accent-light transition-colors"
          >
            お問い合わせはこちら
          </a>
        </div>
      </section>
    </>
  );
}
