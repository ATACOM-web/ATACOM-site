import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { COMPANY_INFO } from '../data/atacomData';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const COMMITMENT_PILLARS = [
  {
    index: '01',
    title: 'Thiết bị chính hãng 100%',
    detail: 'Đầy đủ hóa đơn GTGT và chứng từ CO/CQ theo từng dự án',
  },
  {
    index: '02',
    title: 'Thi công trọn gói đồng bộ',
    detail: 'Từ tư vấn cấu hình, đi dây mạng đến cài đặt vận hành hoàn chỉnh',
  },
  {
    index: '03',
    title: 'Phản hồi báo giá trong 4 giờ',
    detail: 'Bóc tách chi tiết từng mã thiết bị phù hợp ngân sách doanh nghiệp',
  },
  {
    index: '04',
    title: 'Hỗ trợ kỹ thuật tận nơi',
    detail: 'Đồng hành bảo hành, bảo trì hệ thống tại Hà Nội và toàn quốc',
  },
];

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left column: Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-slate-900 font-semibold">{COMPANY_INFO.legalName}</span>
                <span aria-hidden="true">·</span>
                <span>Cầu Giấy, Hà Nội</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">MST {COMPANY_INFO.taxId}</span>
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-950 balance-text leading-[1.12]"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                Hạ tầng thiết bị công nghệ &amp; giải pháp CNTT trọn gói cho doanh nghiệp
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                ATACOM cung cấp đồng bộ máy tính doanh nghiệp, thiết bị mạng, phần mềm thương mại
                và dịch vụ thi công lắp đặt hoàn chỉnh — giúp văn phòng vận hành ổn định ngay từ
                ngày đầu tiên.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Nhận tư vấn &amp; báo giá
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#thiet-bi"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-slate-700 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
              >
                Xem danh mục thiết bị
              </a>
            </div>
          </div>

          {/* Right column: Dominant 16:9 / full-height visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src="/src/assets/images/hero_atacom_infrastructure_1796356238790.jpg"
                alt="Không gian tích hợp hệ thống máy chủ, tủ mạng và trạm làm việc doanh nghiệp do ATACOM triển khai"
                className="w-full h-full object-cover lg:h-full"
                fallbackTitle="Hệ thống hạ tầng CNTT doanh nghiệp ATACOM"
                fallbackSubtitle="Máy tính · Hạ tầng mạng · Phần mềm bản quyền"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column commitment bar below hero split */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200">
            {COMMITMENT_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="py-5 sm:py-6 sm:pr-6 lg:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-start"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-medium text-blue-700 tabular-nums shrink-0">
                    {pillar.index}
                  </span>
                  <h2 className="text-sm font-semibold text-slate-900 leading-snug">
                    {pillar.title}
                  </h2>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
