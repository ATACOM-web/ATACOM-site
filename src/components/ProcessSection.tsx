import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SERVICE_STEPS } from '../data/atacomData';
import { ResilientImage } from './ResilientImage';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = SERVICE_STEPS[activeIndex];

  return (
    <section id="quy-trinh" className="py-16 lg:py-24 bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Section title + 4 interactive steps */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-blue-400 tracking-wide mb-2">
              Quy trình dịch vụ ATACOM
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white balance-text">
              4 bước triển khai chuẩn mực, minh bạch tiến độ từng giai đoạn
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Từ lúc tiếp nhận yêu cầu đến khi vận hành thực tế tại văn phòng, mọi hạng mục đều có
              kỹ sư phụ trách theo dõi và nghiệm thu rõ ràng.
            </p>

            <div className="mt-8 border border-slate-800 rounded-xl overflow-hidden divide-y divide-slate-800 bg-slate-900/40">
              {SERVICE_STEPS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`w-full text-left py-4 px-5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400 ${
                      isSelected ? 'bg-slate-900' : 'hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-xs font-medium tabular-nums shrink-0 ${
                            isSelected ? 'text-blue-400' : 'text-slate-500'
                          }`}
                        >
                          {item.step}.
                        </span>
                        <div>
                          <h3 className="font-display text-base font-semibold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs sm:text-sm text-slate-400">{item.lead}</p>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-mono whitespace-nowrap shrink-0 tabular-nums ${
                          isSelected ? 'text-blue-400' : 'text-slate-500'
                        }`}
                      >
                        {isSelected ? 'Đang xem' : 'Xem'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Active step deliverables + documentary photo */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="h-56 sm:h-64 w-full bg-slate-800 border-b border-slate-800 overflow-hidden">
              <ResilientImage
                src="/src/assets/images/service_it_deployment_1796356240445.jpg"
                alt="Kỹ sư ATACOM kiểm tra hệ thống mạng và trạm làm việc tại văn phòng khách hàng"
                className="w-full h-full object-cover"
                fallbackTitle="Đội ngũ kỹ thuật ATACOM"
                fallbackSubtitle="Khảo sát · Triển khai · Bảo trì"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-3">
                <span className="font-mono text-blue-400 tabular-nums">
                  Bước {activeStep.step} / 04
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-300 font-medium">{activeStep.turnaround}</span>
              </div>

              <h3 className="font-display text-xl font-bold text-white">{activeStep.title}</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeStep.description}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-800">
                <h4 className="text-xs font-medium text-slate-400 mb-3">
                  Đầu ra bàn giao ở bước này
                </h4>
                <ul className="space-y-2.5">
                  {activeStep.deliverables.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
