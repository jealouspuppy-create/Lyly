export type FeatureId =
  | 'home'
  | 'faq'
  | 'ipay'
  | 'game'
  | 'deposit'
  | 'loan'
  | 'products'
  | 'branches';

export const VIETINBANK_LOGO_URL =
  'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/Logo%20VietinBank.png';

export const CONSULTANT_INFO = {
  name: 'Trần Hoàng Trung',
  role: 'Chuyên viên tư vấn',
  phoneDisplay: '0973.874.232',
  phoneHref: 'tel:0973874232',
  hotlineDisplay: '1900 558 868',
  hotlineHref: 'tel:1900558868',
};

export interface FaqStep {
  stepNumber: number;
  title: string;
  description: string;
  imageUrl: string;
}

export interface FaqTopic {
  id: 'forgot-password' | 'close-card' | 'cccd-chip' | 'biometric';
  title: string;
  summary: string;
  stepCountLabel: string;
  youtubeUrl: string;
  steps: FaqStep[];
}

export const FAQ_TOPICS: FaqTopic[] = [
  {
    id: 'forgot-password',
    title: 'Hướng dẫn quên mật khẩu iPay',
    summary: 'Khôi phục mật khẩu đăng nhập VietinBank iPay bằng SMS OTP và xác thực khuôn mặt.',
    stepCountLabel: '6 bước thực hiện',
    youtubeUrl: 'https://www.youtube.com/watch?v=86r0pxPOzbs',
    steps: [
      {
        stepNumber: 1,
        title: 'Chọn Quên mật khẩu',
        description: 'Ở màn hình đăng nhập, chọn Quên mật khẩu.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.1.png',
      },
      {
        stepNumber: 2,
        title: 'Nhập thông tin đăng ký',
        description: 'Nhập tên đăng nhập và số điện thoại đăng ký sau đó bấm “Tiếp tục”.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.2.png',
      },
      {
        stepNumber: 3,
        title: 'Xác nhận mã OTP',
        description: 'Nhập mã OTP được gửi về tin nhắn SMS, sau đó bấm Tiếp tục.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.3.png',
      },
      {
        stepNumber: 4,
        title: 'Xác thực khuôn mặt & nhận mật khẩu tạm',
        description:
          'Xác thực khuôn mặt theo yêu cầu. Sau khi hoàn thành iPay sẽ gửi mật khẩu mới về tin nhắn (SMS). Bấm đăng nhập iPay để tiếp tục.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.4.png',
      },
      {
        stepNumber: 5,
        title: 'Đổi mật khẩu mới',
        description:
          'Nhập mật khẩu theo yêu cầu — Mật khẩu hiện tại: Nhập theo mật khẩu được gửi về tin nhắn (SMS). Mật khẩu mới: Là mật khẩu mà khách hàng cần đổi. Bấm Tiếp tục.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.5.png',
      },
      {
        stepNumber: 6,
        title: 'Quét khuôn mặt hoàn tất',
        description: 'Thực hiện quét khuôn mặt để xác nhận đổi mật khẩu thành công.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/1.6.png',
      },
    ],
  },
  {
    id: 'close-card',
    title: 'Hướng dẫn đóng thẻ',
    summary: 'Thao tác đóng thẻ trực tiếp trên ứng dụng VietinBank iPay an toàn, nhanh chóng.',
    stepCountLabel: '6 bước thực hiện',
    youtubeUrl: 'https://www.youtube.com/watch?v=acdT3KxET40',
    steps: [
      {
        stepNumber: 1,
        title: 'Đăng nhập VietinBank iPay',
        description: 'Đăng nhập vào App VietinBank iPay.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.1.png',
      },
      {
        stepNumber: 2,
        title: 'Mở danh sách thẻ',
        description: 'Vào mục danh sách thẻ.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.2.png',
      },
      {
        stepNumber: 3,
        title: 'Chọn thẻ cần đóng',
        description: 'Xem đúng thẻ cần đóng, bấm vào phần xem thêm.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.3.png',
      },
      {
        stepNumber: 4,
        title: 'Chọn Đóng thẻ',
        description: 'Chọn đóng thẻ trong danh sách tùy chọn.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.4.png',
      },
      {
        stepNumber: 5,
        title: 'Nhập mã OTP',
        description: 'Nhập mã OTP xác thực giao dịch.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.5.png',
      },
      {
        stepNumber: 6,
        title: 'Xác nhận hoàn tất',
        description: 'Xác nhận OTP để hoàn tất đóng thẻ.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/2.6.png',
      },
    ],
  },
  {
    id: 'cccd-chip',
    title: 'Xác thực CCCD gắn chip',
    summary: 'Hướng dẫn quét thẻ CCCD gắn chip qua NFC và đối chiếu dữ liệu chuẩn xác.',
    stepCountLabel: '5 bước thực hiện',
    youtubeUrl: 'https://www.youtube.com/watch?v=9yYn3SbMT9A',
    steps: [
      {
        stepNumber: 1,
        title: 'Chụp mặt trước CCCD gắn chip',
        description: 'Đặt mặt trước căn cước công dân gắn chip rõ nét trong khung hình.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.3.png',
      },
      {
        stepNumber: 2,
        title: 'Chụp mặt sau CCCD gắn chip',
        description: 'Lật và chụp rõ mặt sau căn cước công dân có gắn chip điện tử.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.4.png',
      },
      {
        stepNumber: 3,
        title: 'Xem hướng dẫn đọc NFC',
        description: 'Đọc hướng dẫn vị trí chip NFC trên điện thoại và bấm “Đã hiểu”.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.5.png',
      },
      {
        stepNumber: 4,
        title: 'Đặt CCCD đọc chip NFC',
        description:
          'Tháo ốp lưng dày nếu có, đặt mặt trước CCCD ngay mặt sau điện thoại và giữ yên 3–5 giây để đọc NFC.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.7.png',
      },
      {
        stepNumber: 5,
        title: 'Kiểm tra và bấm Tiếp tục',
        description: 'Kiểm tra thông tin CCCD hiển thị và bấm tiếp tục để hoàn tất xác thực.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.8.png',
      },
    ],
  },
  {
    id: 'biometric',
    title: 'Hướng dẫn cập nhật sinh trắc học',
    summary: 'Cập nhật sinh trắc học khuôn mặt và CCCD gắn chip phục vụ giao dịch trên iPay.',
    stepCountLabel: '8 bước thực hiện',
    youtubeUrl: 'https://www.youtube.com/watch?v=9yYn3SbMT9A',
    steps: [
      {
        stepNumber: 1,
        title: 'Đăng nhập VietinBank iPay',
        description: 'Đăng nhập VietinBank iPay trên điện thoại.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.1.png',
      },
      {
        stepNumber: 2,
        title: 'Bắt đầu chụp giấy tờ',
        description: 'Click vào “Bắt đầu chụp”.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.2.png',
      },
      {
        stepNumber: 3,
        title: 'Chụp mặt trước CCCD',
        description: 'Chụp mặt trước căn cước công dân.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.3.png',
      },
      {
        stepNumber: 4,
        title: 'Chụp mặt sau CCCD',
        description: 'Chụp mặt sau căn cước công dân.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.4.png',
      },
      {
        stepNumber: 5,
        title: 'Xác nhận hướng dẫn',
        description: 'Click vào nút “Đã hiểu”.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.5.png',
      },
      {
        stepNumber: 6,
        title: 'Quét khuôn mặt',
        description: 'Đưa gương mặt vào khung hình theo chỉ dẫn.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.6.png',
      },
      {
        stepNumber: 7,
        title: 'Đọc chip NFC',
        description: 'Đặt mặt trước CCCD ngay mặt sau điện thoại để đọc NFC.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.7.png',
      },
      {
        stepNumber: 8,
        title: 'Hoàn tất cập nhật',
        description: 'Bấm tiếp tục để hoàn tất cập nhật sinh trắc học.',
        imageUrl:
          'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/3.8.png',
      },
    ],
  },
];

export const IPAY_LINKS = {
  ios: 'https://apps.apple.com/vn/app/vietinbank-ipay/id689963454?l=vi',
  android: 'https://play.google.com/store/apps/details?id=com.vietinbank.ipay',
};

export const DEPOSIT_GUIDE_VIDEO_URL =
  'https://www.tiktok.com/@nguyentrangtkneu/video/7202579533806062875?is_from_webapp=1&sender_device=pc&web_id=7603681770291086866';

export type ProductCategory =
  | 'all'
  | 'individual'
  | 'household'
  | 'enterprise'
  | 'promotion'
  | 'auction';

export interface ProductCategoryTab {
  id: ProductCategory;
  label: string;
}

export const PRODUCT_CATEGORY_TABS: ProductCategoryTab[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'individual', label: 'Cá nhân' },
  { id: 'household', label: 'Hộ kinh doanh' },
  { id: 'enterprise', label: 'Doanh nghiệp' },
  { id: 'promotion', label: 'Ưu đãi' },
  { id: 'auction', label: 'Đấu giá tài sản' },
];

export interface FeaturedProduct {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  groupLabel: string;
  title: string;
  description: string;
  imageUrl: string;
}

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'ho-kinh-doanh',
    category: 'household',
    groupLabel: 'Dành cho hộ kinh doanh',
    title: 'Mở tài khoản hộ kinh doanh',
    description:
      'Giải pháp tài khoản thanh toán chuyên biệt dành cho hộ kinh doanh với ưu đãi phí và quản lý dòng tiền thuận tiện.',
    imageUrl:
      'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/M%E1%BB%9F%20t%C3%A0i%20kho%E1%BA%A3n%20h%E1%BB%99%20kinh%20doanh.png',
  },
  {
    id: 'cham-pos-rut-tien',
    category: 'individual',
    groupLabel: 'Dành cho khách hàng cá nhân',
    title: 'Chạm POS rút tiền',
    description:
      'Tiện ích chạm thẻ hoặc thiết bị trên máy POS để rút tiền nhanh chóng, an toàn dành cho khách hàng cá nhân.',
    imageUrl:
      'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/Ch%E1%BA%A1m%20POS%20r%C3%BAt%20ti%E1%BB%81n.png',
  },
  {
    id: 'thu-ho-khdn',
    category: 'enterprise',
    groupLabel: 'Dành cho khách hàng doanh nghiệp',
    title: 'Sản phẩm thu hộ KHDN',
    description:
      'Dịch vụ thu hộ tập trung giúp doanh nghiệp tự động đối soát công nợ và tối ưu dòng tiền theo thời gian thực.',
    imageUrl:
      'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/Thu%20h%E1%BB%99%20KHDN.png',
  },
  {
    id: 'ban-dau-gia-tsdb',
    category: 'auction',
    groupLabel: 'Thông tin bán đấu giá tài sản bảo đảm',
    title: 'Bán đấu giá tài sản bảo đảm',
    description:
      'Cập nhật thông tin công khai tài sản bảo đảm đang chào bán và tổ chức đấu giá tại VietinBank.',
    imageUrl:
      'https://raw.githubusercontent.com/giadinhbanker/anh-super-app-bac-phu-tho/main/T%C3%A0i%20s%E1%BA%A3n%20b%E1%BA%A3o%20%C4%91%E1%BA%A3m%201.jpg',
  },
];

export interface BranchOffice {
  id: number;
  branchName: string;
  officeName: string;
  address: string;
  imageUrl: string;
  mapsUrl: string;
  isHeadOffice?: boolean;
}

export const BRANCH_HOURS = {
  weekdays: 'Thứ 2 – Thứ 6: 07:30–11:30 và 13:00–17:00',
  weekend: 'Thứ 7 – Chủ nhật: Nghỉ giao dịch',
};

export const THAI_NGUYEN_BRANCHES: BranchOffice[] = [
  {
    id: 1,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Trụ sở VietinBank Chi nhánh Thái Nguyên',
    address: 'Số 62 đường Hoàng Văn Thụ, phường Phan Đình Phùng, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Hoi-So.jfif',
    mapsUrl: 'https://maps.app.goo.gl/Gj6378xfKBDEVYHH9',
    isHeadOffice: true,
  },
  {
    id: 2,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Lương Ngọc Quyến',
    address: 'Số 411 đường Lương Ngọc Quyến, phường Phan Đình Phùng, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Luong-Ngoc-Quyen.jpg',
    mapsUrl: 'https://maps.app.goo.gl/7tbCyGaPtu5bbAre8',
  },
  {
    id: 3,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Chợ Thái',
    address: 'Tổ 104, phường Phan Đình Phùng, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Cho-Thai.jpg',
    mapsUrl: 'https://maps.app.goo.gl/Zx9iM9yLXKYc5pxz7',
  },
  {
    id: 4,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Đán',
    address: 'Số 522 đường Quang Trung, phường Quyết Thắng, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Dan.jpg',
    mapsUrl: 'https://maps.app.goo.gl/Hq76tPtpuHaWiwB78',
  },
  {
    id: 5,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Đại Phúc',
    address: 'Xóm Đình, xã Đại Phúc, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Dai-Tu.jpg',
    mapsUrl: 'https://maps.app.goo.gl/D5kQ4pSbbfBFE7eFA',
  },
  {
    id: 6,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Núi Voi',
    address: 'Tổ 7, phường Linh Sơn, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Nui-Voi.jpg',
    mapsUrl: 'https://maps.app.goo.gl/6w1W9rENPBqtjsQA6',
  },
  {
    id: 7,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Tân Long',
    address: 'Số 174 đường Dương Tự Minh, phường Quan Triều, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Tan-Long.jpg',
    mapsUrl: 'https://maps.app.goo.gl/eu8BoX5SpoknYDhGA',
  },
  {
    id: 8,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Tân Lập',
    address: 'Số 268/270 đường 3/2, phường Tích Lương, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Tan-Lap.jpg',
    mapsUrl: 'https://maps.app.goo.gl/Lq6LCos1R9cEuNYCA',
  },
  {
    id: 9,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Quán Triều',
    address: 'Số 547B đường Dương Tự Minh, phường Quan Triều, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Quan-Trieu.jpg',
    mapsUrl: 'https://maps.app.goo.gl/zNFtSrMZKRmxs1GV9',
  },
  {
    id: 10,
    branchName: 'Chi nhánh Thái Nguyên',
    officeName: 'Phòng giao dịch Phú Lương',
    address: 'Số 465, xóm Thái An, xã Phú Lương, tỉnh Thái Nguyên',
    imageUrl:
      'https://pub-8db548912e6649bbabeb3b571024571e.r2.dev/Anh-CN/Thai-Nguyen/Phu-Luong.jpg',
    mapsUrl: 'https://maps.app.goo.gl/TEubz86SFMJNiPXQ7',
  },
];
