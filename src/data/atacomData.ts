export interface CompanyInfo {
  shortName: string;
  legalName: string;
  englishName: string;
  taxId: string;
  representative: string;
  foundedDate: string;
  address: string;
  hotline: string;
  hotlineRaw: string;
  email: string;
  website: string;
}

export const COMPANY_INFO: CompanyInfo = {
  shortName: 'ATACOM',
  legalName: 'CÔNG TY TNHH THIẾT BỊ ATACOM',
  englishName: 'ATACOM EQUIPMENT COMPANY LIMITED',
  taxId: '0110917448',
  representative: 'Nguyễn Minh Quân',
  foundedDate: '18/12/2024',
  address: 'Số 9 ngách 53 ngõ 165 đường Cầu Giấy, Phường Dịch Vọng, Quận Cầu Giấy, Thành phố Hà Nội',
  hotline: '098.980.3993',
  hotlineRaw: '0989803993',
  email: 'kinhdoanh@atacom.vn',
  website: 'https://www.atacom.vn',
};

export type CategoryFilter = 'all' | 'computing' | 'network' | 'software' | 'measurement';

export interface ProductCategory {
  id: Exclude<CategoryFilter, 'all'>;
  index: string;
  title: string;
  subtitle: string;
  metadataLine: string;
  description: string;
  items: string[];
  brands: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'computing',
    index: '01',
    title: 'Máy tính, Workstation & Thiết bị ngoại vi',
    subtitle: 'Thiết bị đầu cuối đồng bộ cho khối văn phòng & kỹ thuật',
    metadataLine: 'Máy tính doanh nghiệp · Workstation · Màn hình & Ngoại vi',
    description:
      'Cung cấp máy tính để bàn đồng bộ, laptop doanh nghiệp, máy trạm đồ họa – kỹ thuật cùng đầy đủ màn hình, bộ lưu điện và thiết bị ngoại vi chính hãng.',
    items: [
      'PC văn phòng & Máy trạm Workstation cấu hình theo yêu cầu',
      'Laptop doanh nhân siêu bền, bảo mật phần cứng',
      'Màn hình độ phân giải cao, máy in, máy quét & thiết bị hội nghị',
      'Linh kiện nâng cấp RAM, SSD NVMe, card đồ họa chuyên dụng',
    ],
    brands: ['Dell', 'HP', 'Lenovo', 'ASUS', 'LG'],
    image: '/src/assets/images/product_workstation_setup_1796356238563.jpg',
    imageAlt: 'Hệ thống máy tính trạm, laptop doanh nghiệp và màn hình do ATACOM cung cấp',
    featured: true,
  },
  {
    id: 'network',
    index: '02',
    title: 'Hạ tầng Mạng, Máy chủ & Viễn thông',
    subtitle: 'Kết nối ổn định, băng thông cao và sẵn sàng mở rộng',
    metadataLine: 'Switch & Router · Wi-Fi Doanh nghiệp · Tủ Rack & Server',
    description:
      'Thiết kế và phân phối giải pháp mạng LAN/WAN, hệ thống Wi-Fi mật độ cao, tường lửa bảo mật và máy chủ lưu trữ cho văn phòng từ 10 đến trên 200 người dùng.',
    items: [
      'Router cân bằng tải, Core Switch Layer 2/3 & PoE Switch',
      'Hệ thống Access Point Wi-Fi 6/6E phủ sóng đa tầng',
      'Tủ Rack, patch panel, cáp mạng Cat6/Cat6A & cáp quang',
      'Máy chủ Tower/Rackmount & thiết bị lưu trữ NAS doanh nghiệp',
    ],
    brands: ['Cisco', 'Aruba', 'Juniper', 'MikroTik', 'Synology'],
    image: '/src/assets/images/product_network_enterprise_1796356240514.jpg',
    imageAlt: 'Tủ mạng doanh nghiệp với switch và cáp quang đấu nối chuẩn kỹ thuật',
  },
  {
    id: 'software',
    index: '03',
    title: 'Phần mềm Thương mại & Bản quyền',
    subtitle: 'Tuân thủ bản quyền, chuẩn hóa vận hành và bảo vệ dữ liệu',
    metadataLine: 'Hệ điều hành · Bộ công cụ văn phòng · Bảo mật & Sao lưu',
    description:
      'Tư vấn cấp phép phần mềm thương mại hợp lệ, tối ưu chi phí theo từng giai đoạn nhân sự và hỗ trợ cài đặt, kích hoạt tập trung trên toàn hệ thống.',
    items: [
      'Bản quyền Windows Pro / Windows Server chính hãng',
      'Microsoft 365 Business & phần mềm cộng tác nội bộ',
      'Giải pháp bảo mật điểm cuối (Endpoint Security) & chống mã độc',
      'Phần mềm sao lưu dữ liệu tự động & quản trị tài sản CNTT',
    ],
    brands: ['Microsoft', 'Kaspersky', 'Bitdefender', 'Veeam'],
  },
  {
    id: 'measurement',
    index: '04',
    title: 'Thiết bị Điện tử, Quang học & Đo lường',
    subtitle: 'Linh kiện kỹ thuật chính xác cho phòng lab và nhà xưởng',
    metadataLine: 'Thiết bị đo lường · Quang học · Linh kiện điện tử',
    description:
      'Phân phối thiết bị đo kiểm tín hiệu mạng, thiết bị quang học, đồng hồ đo chuyên dụng và linh phụ kiện điện tử phục vụ bảo trì kỹ thuật và sản xuất.',
    items: [
      'Máy đo kiểm cáp mạng, máy hàn cáp quang & đo công suất quang',
      'Thiết bị đo lường điện tử, kiểm định thông số kỹ thuật',
      'Module chuyển đổi quang điện, bộ phát tín hiệu & thiết bị phụ trợ',
      'Linh kiện điện tử, nguồn công nghiệp & phụ kiện thay thế chính hãng',
    ],
    brands: ['Fluke Networks', 'TP-Link Omada', 'Hikvision', 'APC'],
  },
];

export interface CoreValue {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: 'Trung thực',
    summary: 'Minh bạch nguồn gốc, thông số và báo giá',
    detail:
      'Mọi thiết bị do ATACOM cung cấp đều có hóa đơn GTGT đầy đủ, chứng nhận xuất xứ – chất lượng (CO/CQ) rõ ràng và tư vấn đúng cấu hình cần thiết, không phát sinh chi phí ẩn.',
  },
  {
    index: '02',
    title: 'Sáng tạo',
    summary: 'Tối ưu kiến trúc hạ tầng theo bài toán thực tế',
    detail:
      'Không rập khuôn một cấu hình chung. Đội ngũ kỹ thuật thiết kế phương án kết hợp phần cứng, mạng và phần mềm sao cho hiệu năng trên mỗi đồng đầu tư đạt mức cao nhất.',
  },
  {
    index: '03',
    title: 'Trách nhiệm',
    summary: 'Đồng hành xuyên suốt từ lắp đặt đến vận hành',
    detail:
      'Trách nhiệm của ATACOM không kết thúc khi bàn giao thiết bị. Chúng tôi cam kết hỗ trợ bảo hành, xử lý sự cố nhanh chóng và bảo trì định kỳ để hệ thống vận hành thông suốt.',
  },
];

export interface ServiceStep {
  step: string;
  title: string;
  lead: string;
  turnaround: string;
  description: string;
  deliverables: string[];
}

export const SERVICE_STEPS: ServiceStep[] = [
  {
    step: '01',
    title: 'Tiếp nhận yêu cầu',
    lead: 'Ghi nhận bài toán & hiện trạng sử dụng',
    turnaround: 'Phản hồi trong 30 phút làm việc',
    description:
      'Tiếp nhận thông tin trực tiếp qua hotline 098.980.3993, email kinhdoanh@atacom.vn hoặc khảo sát trực tiếp tại văn phòng doanh nghiệp ở Hà Nội và các tỉnh lân cận.',
    deliverables: [
      'Phiếu ghi nhận nhu cầu thiết bị & số lượng điểm mạng/người dùng',
      'Đánh giá sơ bộ hiện trạng mặt bằng và hạ tầng điện – mạng sẵn có',
      'Xác định khung ngân sách dự kiến và tiến độ bàn giao mục tiêu',
    ],
  },
  {
    step: '02',
    title: 'Tư vấn sản phẩm & giải pháp',
    lead: 'Đề xuất cấu hình tối ưu hiệu năng – chi phí',
    turnaround: 'Báo giá chi tiết trong vòng 4 giờ',
    description:
      'Kỹ sư giải pháp của ATACOM phân tích nhu cầu chuyên môn của từng phòng ban (kế toán, kỹ thuật, kinh doanh, máy chủ) để lập phương án thiết bị đồng bộ và dự phòng mở rộng.',
    deliverables: [
      'Bảng báo giá bóc tách chi tiết từng mã thiết bị, phần mềm & vật tư',
      'So sánh 2 phương án cấu hình (Tiêu chuẩn & Nâng cao) để doanh nghiệp lựa chọn',
      'Sơ đồ đấu nối hạ tầng mạng nội bộ và phân vùng bảo mật cơ bản',
    ],
  },
  {
    step: '03',
    title: 'Triển khai & Thi công trọn gói',
    lead: 'Giao hàng chuẩn hẹn, lắp đặt hoàn thiện',
    turnaround: '1 – 5 ngày tùy quy mô văn phòng',
    description:
      'Bàn giao thiết bị nguyên seal, tiến hành đi dây mạng âm tường/nẹp gọn gàng, lắp tủ rack, cấu hình router/Wi-Fi, cài đặt hệ điều hành và phần mềm bản quyền sẵn sàng làm việc.',
    deliverables: [
      'Kiểm tra thông mạch 100% nút mạng, đánh số cổng rack chuẩn kỹ thuật',
      'Cài đặt đồng bộ hệ điều hành, phần mềm văn phòng & phân quyền truy cập',
      'Nghiệm thu thực tế cùng đại diện doanh nghiệp và bàn giao hồ sơ CO/CQ',
    ],
  },
  {
    step: '04',
    title: 'Hỗ trợ & Bảo trì sau bán hàng',
    lead: 'Bảo hành chính hãng & ứng cứu kỹ thuật nhanh',
    turnaround: 'Hỗ trợ từ xa tức thì · Có mặt tận nơi tại Hà Nội',
    description:
      'Duy trì nhật ký cấu hình hệ thống của khách hàng để hỗ trợ xử lý sự cố từ xa nhanh chóng, bảo hành chính hãng 1 đổi 1 theo chính sách từng hãng và tư vấn nâng cấp định kỳ.',
    deliverables: [
      'Kênh hỗ trợ kỹ thuật trực tiếp qua điện thoại & công cụ điều khiển từ xa',
      'Thay thế thiết bị tương đương tạm thời trong thời gian chờ hãng bảo hành (theo thỏa thuận)',
      'Kiểm tra sức khỏe hạ tầng mạng, sao lưu cấu hình định kỳ theo hợp đồng bảo trì',
    ],
  },
];

export interface DeploymentPackage {
  id: string;
  tier: string;
  title: string;
  targetScale: string;
  timeline: string;
  summary: string;
  category: Exclude<CategoryFilter, 'all'>;
  highlights: string[];
}

export const DEPLOYMENT_PACKAGES: DeploymentPackage[] = [
  {
    id: 'pkg-startup',
    tier: 'Gói triển khai 01',
    title: 'Văn phòng Khởi nghiệp & Chi nhánh',
    targetScale: 'Quy mô 10 – 25 nhân sự',
    timeline: 'Triển khai 1 – 2 ngày',
    summary:
      'Trang bị đồng bộ máy tính làm việc, hệ thống Wi-Fi doanh nghiệp ổn định và phần mềm bản quyền cho văn phòng mới thành lập.',
    category: 'computing',
    highlights: [
      '10–25 bộ PC/Laptop đồng bộ kèm màn hình chống chói',
      'Router cân bằng tải + 2–3 Access Point Wi-Fi 6 chuyên dụng',
      'Hệ điều hành Windows Pro & bộ công cụ văn phòng bản quyền',
      'Thi công đi dây gọn gàng, bàn giao vận hành trong 48 giờ',
    ],
  },
  {
    id: 'pkg-sme',
    tier: 'Gói triển khai 02',
    title: 'Doanh nghiệp Tăng trưởng & Đa phòng ban',
    targetScale: 'Quy mô 30 – 80 nhân sự',
    timeline: 'Triển khai 3 – 5 ngày',
    summary:
      'Chuẩn hóa toàn bộ hạ tầng CNTT với mạng LAN chia VLAN bảo mật theo phòng ban, máy chủ dữ liệu và thiết bị dùng chung.',
    category: 'network',
    highlights: [
      '30–80 máy trạm phân tách cấu hình khối hành chính & kỹ thuật',
      'Core Switch Gigabit + hệ thống tủ Rack 15U–27U quản lý tập trung',
      'Máy chủ lưu trữ NAS/Server kèm cơ chế sao lưu dữ liệu tự động',
      'Hỗ trợ kỹ thuật ưu tiên tại văn phòng khu vực Hà Nội',
    ],
  },
  {
    id: 'pkg-infra',
    tier: 'Gói triển khai 03',
    title: 'Nâng cấp Hạ tầng Mạng & Máy chủ',
    targetScale: 'Hệ thống mạng · Bảo mật · Đo kiểm',
    timeline: 'Thi công ngoài giờ hành chính',
    summary:
      'Cải tạo hệ thống cáp quang, thay thế thiết bị chuyển mạch tốc độ cao và đo kiểm đường truyền không gián đoạn công việc.',
    category: 'measurement',
    highlights: [
      'Khảo sát điểm nghẽn băng thông và đo kiểm cáp bằng máy chuyên dụng',
      'Nâng cấp Switch Layer 2/3, đấu nối Patch Panel & đánh nhãn đầy đủ',
      'Trang bị bộ lưu điện UPS công suất lớn bảo vệ thiết bị lõi',
      'Bàn giao sơ đồ mạng hoàn công chi tiết cho bộ phận IT nội bộ',
    ],
  },
];
