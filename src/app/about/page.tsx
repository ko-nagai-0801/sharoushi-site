import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "事務所概要",
  description:
    "みどり社労士事務所の概要、代表プロフィール、事務所理念、沿革をご紹介します。",
};

const officeInfo = [
  { label: "事務所名", value: "みどり社労士事務所" },
  { label: "代表者", value: "社会保険労務士 緑川 誠一" },
  {
    label: "所在地",
    value: "〒100-0005 東京都千代田区丸の内1-2-3 丸の内ビル 8階",
  },
  { label: "TEL", value: "03-1234-5678" },
  { label: "FAX", value: "03-1234-5679" },
  {
    label: "営業時間",
    value: "平日 9:00〜18:00 / 土曜 10:00〜15:00（要予約）",
  },
  { label: "定休日", value: "日曜・祝日" },
  { label: "所属会", value: "東京都社会保険労務士会" },
  { label: "登録番号", value: "第13000000号" },
];

const timeline = [
  { year: "2003年", event: "緑川誠一、社会保険労務士試験合格" },
  { year: "2004年", event: "都内大手社労士法人にて勤務開始" },
  { year: "2008年", event: "特定社会保険労務士付記" },
  { year: "2010年", event: "みどり社労士事務所 開業（新宿区）" },
  { year: "2014年", event: "顧問先50社突破、スタッフ3名体制に" },
  { year: "2017年", event: "千代田区丸の内に事務所移転" },
  { year: "2019年", event: "助成金申請サポート部門を強化" },
  { year: "2021年", event: "オンライン相談・電子申請体制を構築" },
  { year: "2024年", event: "顧問先150社突破" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent font-medium text-sm tracking-wider mb-2">
            ABOUT
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            事務所概要
          </h1>
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            みどり社労士事務所についてご紹介いたします。
          </p>
        </div>
      </section>

      {/* Representative Profile */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-accent font-medium text-sm tracking-wider mb-2">
              REPRESENTATIVE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              代表挨拶
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-4" />
          </div>

          <div className="md:flex gap-10 items-start">
            {/* Photo placeholder */}
            <div className="md:w-64 shrink-0 mb-8 md:mb-0">
              <div className="bg-primary/5 border border-border rounded-lg h-72 md:h-80 flex items-center justify-center text-text-muted">
                <div className="text-center">
                  <p className="text-5xl mb-2">👤</p>
                  <p className="text-xs">代表者写真</p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-text-muted">
                  特定社会保険労務士
                </p>
                <p className="text-xl font-bold text-primary mt-1">
                  緑川 誠一
                </p>
                <p className="text-sm text-text-muted mt-1">
                  Seiichi Midorikawa
                </p>
              </div>
            </div>

            {/* Greeting */}
            <div className="flex-1">
              <div className="bg-bg-white border border-border rounded-lg p-6 sm:p-8">
                <p className="text-text-light leading-loose text-sm sm:text-base">
                  みどり社労士事務所のホームページをご覧いただき、誠にありがとうございます。
                </p>
                <p className="text-text-light leading-loose text-sm sm:text-base mt-4">
                  当事務所は2010年の開業以来、「企業と従業員の双方が安心して働ける職場づくり」をモットーに、
                  社会保険・労働保険の手続き代行、労務管理コンサルティング、給与計算、就業規則の作成・見直し、
                  助成金の申請サポートなど、人事労務に関する幅広い業務をお手伝いしてまいりました。
                </p>
                <p className="text-text-light leading-loose text-sm sm:text-base mt-4">
                  近年の働き方改革や法改正により、企業の労務管理はますます複雑化しています。
                  そのような環境の中で、経営者の皆様が安心して事業に専念できるよう、
                  確かな知識と豊富な経験で全力でサポートいたします。
                </p>
                <p className="text-text-light leading-loose text-sm sm:text-base mt-4">
                  「何から相談すればいいかわからない」という方も、まずはお気軽にご連絡ください。
                  お客様一人ひとりのご状況に寄り添い、最適なご提案をさせていただきます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-accent font-medium text-sm tracking-wider mb-2">
            PHILOSOPHY
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
            事務所理念
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-accent text-lg font-bold mb-2">
                安心の職場づくりをサポート
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                企業と従業員が共に安心して働ける環境を整えることが、事業の持続的な成長につながると考えています。
              </p>
            </div>
            <div className="w-16 h-px bg-accent/30 mx-auto" />
            <div>
              <h3 className="text-accent text-lg font-bold mb-2">
                迅速・正確・丁寧
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                手続きのスピード、書類の正確さ、お客様への丁寧な対応。3つの品質を常に高い水準で維持します。
              </p>
            </div>
            <div className="w-16 h-px bg-accent/30 mx-auto" />
            <div>
              <h3 className="text-accent text-lg font-bold mb-2">
                経営のパートナーとして
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                単なる手続き代行ではなく、企業の経営課題を人事労務の観点から共に考え、解決するパートナーを目指します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Office Info */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-accent font-medium text-sm tracking-wider mb-2">
              OFFICE INFO
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              事務所情報
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-4" />
          </div>

          <div className="bg-bg-white border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <tbody>
                {officeInfo.map((info, index) => (
                  <tr
                    key={info.label}
                    className={
                      index !== officeInfo.length - 1
                        ? "border-b border-border"
                        : ""
                    }
                  >
                    <th className="bg-primary/5 px-4 sm:px-6 py-4 text-sm font-medium text-primary text-left w-32 sm:w-40 align-top">
                      {info.label}
                    </th>
                    <td className="px-4 sm:px-6 py-4 text-sm text-text-light">
                      {info.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24 bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-accent font-medium text-sm tracking-wider mb-2">
              HISTORY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              沿革
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto mt-4" />
          </div>

          <div className="space-y-0">
            {timeline.map((item, index) => (
              <div key={item.year} className="flex gap-4 sm:gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-accent shrink-0 mt-1.5" />
                  {index !== timeline.length - 1 && (
                    <div className="w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-accent font-bold text-sm">{item.year}</p>
                  <p className="text-text-light text-sm mt-1">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
