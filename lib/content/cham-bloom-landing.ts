/** Nguồn nội dung duy nhất của landing CHẠM Flora. */
export interface ChamBloomContent {
  hero: { headline: string; tagline: string }
  about: { title: string; intro: string; cards: { title: string; description: string }[] }
  vision: { title: string; body: string }
  mission: { title: string; body: string }
  coreIdea: string
  partners: string[]
  roadmap: {
    title: string
    items: { month: string; title: string; description: string }[]
  }
  tiers: {
    name: string
    slug: string
    teaser: string
    summary: string
  }[]
  fundUsage: { title: string; bullets: string[] }
  sponsorshipCategories: { title: string; contribution: string; description: string }[]
  valueProp: {
    title: string
    intro: string
    cards: { title: string; description: string }[]
  }
  benefits: {
    tierNames: string[]
    rows: Array<
      | { kind: 'section'; label: string }
      | { kind: 'row'; label: string; cells: string[] }
    >
  }
  benefitsNote: string
  contact: {
    title: string
    body: string
    cta: string
    email: string
    facebookUrl: string
    facebookLabel: string
    tiktokUrl: string
    tiktokLabel: string
    youtubeUrl: string
    youtubeLabel: string
    representative: string
    copyright: string
  }
}

export const CHAM_BLOOM_CONTENT: ChamBloomContent = {
  hero: {
    headline: 'Gieo một khu vườn thật',
    tagline: 'Trồng hoa trong game cùng Flora, hoa sẽ mọc ngoài đời.',
  },
  about: {
    title: 'CHẠM Flora là gì?',
    intro:
      'Tiếp nối tinh thần CHẠM, CHẠM Flora là trò chơi chăm sóc vườn hoa ảo đồng hành cùng học sinh, sinh viên trên hành trình rèn luyện lối sống bền vững.',
    cards: [
      {
        title: 'Nuôi dưỡng vườn ảo',
        description:
          'Chăm sóc và phát triển vườn hoa số của bạn thông qua các hoạt động trong game như tưới nước, chăm hoa, hoàn thành nhiệm vụ.',
      },
      {
        title: 'Rèn thói quen xanh',
        description:
          'Biến việc học tập, sinh hoạt lành mạnh và hành động sinh thái nhỏ mỗi ngày thành một thói quen tự nhiên.',
      },
      {
        title: 'Gắn kết cộng đồng',
        description:
          'Gặp gỡ và chia sẻ phong cách sống bền vững cùng những bạn trẻ Gen Z năng động có cùng tần số xanh.',
      },
      {
        title: 'Kiến tạo mầm thật',
        description:
          'Đồng hành cùng nhà tài trợ biến những điểm số tích lũy ảo thành những vườn hoa xanh rực rỡ ngoài đời thật.',
      },
    ],
  },
  vision: {
    title: 'Tầm nhìn',
    body: 'Hướng đến trở thành nền tảng game hóa hành động xanh cho Gen Z, kết nối những tương tác trong thế giới số với các giá trị tích cực ngoài đời thật thông qua mô hình “vườn hoa ảo – vườn hoa thật”.',
  },
  mission: {
    title: 'Sứ mệnh',
    body: 'Giúp Gen Z xây dựng lối sống bền vững và thói quen tích cực một cách nhẹ nhàng, gần gũi thông qua trải nghiệm game hóa, nơi mỗi hành động nhỏ đều góp phần kiến tạo giá trị thật cho cộng đồng.',
  },
  coreIdea: 'Vườn hoa ảo hôm nay, vườn hoa thật ngày mai',
  partners: ['Panasonic Gen G', 'FIP Startup', 'Gen Z', 'CHẠM'],
  roadmap: {
    title: 'Lộ trình 2026',
    items: [
      {
        month: 'Tháng 6',
        title: 'Thử nghiệm phiên bản đầu',
        description: 'Ra mắt phiên bản thử nghiệm đầu tiên của game, khảo sát phản hồi từ nhóm người dùng Gen Z nòng cốt để tối ưu trải nghiệm.',
      },
      {
        month: 'Tháng 7',
        title: 'Xây dựng cộng đồng',
        description: 'Phát triển cộng đồng sống xanh năng động, triển khai các minigame và thử thách vệ tinh nhằm thu hút sự quan tâm trước giai đoạn ra mắt chính thức.',
      },
      {
        month: 'Tháng 8',
        title: 'Khởi động chiến dịch',
        description: 'Chính thức triển khai chiến dịch quy mô lớn, ra mắt phiên bản hoàn chỉnh và quảng bá rộng rãi đến học sinh – sinh viên toàn thành phố.',
      },
      {
        month: 'Tháng 9',
        title: 'Hoạt động đồng hành & tổng kết',
        description: 'Hiện thực hóa vườn hoa thật từ thành quả tích lũy của người chơi, triển khai các quyền lợi tài trợ, đo lường hiệu quả truyền thông và phát hành báo cáo tổng kết.',
      },
    ],
  },
  tiers: [
    {
      name: 'Đồng',
      slug: 'dong',
      teaser: '2.000.000 VNĐ',
      summary: 'Ghi nhận danh vị và logo trên landing page, proposal.',
    },
    {
      name: 'Bạc',
      slug: 'bac',
      teaser: '5.000.000 VNĐ',
      summary: 'Thêm bài đăng riêng và tên thương hiệu trong TVC, video launch.',
    },
    {
      name: 'Vàng',
      slug: 'vang',
      teaser: '10.000.000 VNĐ',
      summary: 'Thương hiệu bước vào game cùng vật phẩm mang dấu ấn riêng.',
    },
    {
      name: 'Kim Cương',
      slug: 'kim-cuong',
      teaser: '20.000.000 VNĐ',
      summary: 'Có khu vực hoặc nhiệm vụ riêng, voucher và mini challenge trong game.',
    },
  ],
  fundUsage: {
    title: 'Phân bổ ngân sách',
    bullets: [
      'Phát triển hoàn thiện cơ chế và giao diện game',
      'Thiết kế đồ họa, hình ảnh hoa, vườn và nhân vật',
      'Chuẩn bị cơ sở vật chất, đất trồng và hạt giống cho vườn hoa thật',
      'Chiến dịch truyền thông số: bài đăng fanpage, video TikTok, TVC launching',
      'Tổ chức sự kiện ra mắt và vận hành cộng đồng người dùng',
    ],
  },
  sponsorshipCategories: [
    {
      title: 'Đơn vị hợp tác',
      contribution: 'Theo thỏa thuận',
      description:
        'Là các đơn vị cùng CHẠM Flora phối hợp triển khai nội dung, hoạt động, chuyên môn, địa điểm, nhân sự hoặc các nguồn lực khác để phát triển dự án.',
    },
    {
      title: 'Đơn vị đồng hành',
      contribution: 'Theo thỏa thuận',
      description:
        'Là các đơn vị đồng hành cùng dự án ở mức cơ bản, hỗ trợ CHẠM Flora trong quá trình phát triển game, truyền thông hoặc lan tỏa tinh thần sống xanh đến Gen Z.',
    },
    {
      title: 'Đơn vị bảo trợ truyền thông',
      contribution: 'Hỗ trợ truyền thông',
      description:
        'Hỗ trợ lan tỏa thông tin dự án thông qua bài đăng, chia sẻ, truyền thông cộng đồng hoặc kết nối người dùng đến với CHẠM Flora.',
    },
    {
      title: 'Nhà tài trợ Đồng',
      contribution: '2.000.000 VNĐ',
      description:
        'Gói tài trợ khởi đầu, giúp dự án có thêm nguồn lực để sản xuất nội dung truyền thông, hoàn thiện một phần visual/game asset và duy trì hoạt động truyền thông trong giai đoạn launching.',
    },
    {
      title: 'Nhà tài trợ Bạc',
      contribution: '5.000.000 VNĐ',
      description:
        'Gói tài trợ hỗ trợ dự án trong việc phát triển nội dung truyền thông, beta test, sản xuất video ngắn, ấn phẩm visual và các hoạt động tương tác cộng đồng.',
    },
    {
      title: 'Nhà tài trợ Vàng',
      contribution: '10.000.000 VNĐ',
      description:
        'Gói tài trợ quan trọng, đồng hành cùng CHẠM Flora trong giai đoạn launching, hỗ trợ phát triển sản phẩm game, truyền thông, beta test và chuẩn bị cho hành trình kết nối vườn hoa ảo – vườn hoa thật.',
    },
    {
      title: 'Nhà tài trợ Kim Cương',
      contribution: '20.000.000 VNĐ',
      description:
        'Gói tài trợ cao nhất, dành cho đơn vị muốn trở thành đối tác nổi bật của CHẠM Flora trong hành trình phát triển game, truyền thông launch và đồng hành cùng định hướng biến vườn hoa ảo trong game thành vườn hoa thật ngoài đời.',
    },
  ],
  valueProp: {
    title: 'Để thương hiệu lớn lên cùng Gen Z',
    intro:
      'Thay vì chỉ đặt một logo, nhà tài trợ có chỗ trong khu vườn mà các bạn trẻ chăm mỗi ngày.',
    cards: [
      {
        title: 'Gặp đúng người trẻ',
        description: 'Học sinh, sinh viên 16 đến 24 tuổi, tập trung tại TP.HCM.',
      },
      {
        title: 'Xanh bằng việc làm',
        description: 'Gắn thương hiệu với môi trường, sức khỏe tinh thần và giáo dục.',
      },
      {
        title: 'Có mặt trên nhiều kênh',
        description: 'Landing page, mạng xã hội, TVC và proposal đối ngoại.',
      },
      {
        title: 'Dấu ấn CSR ngoài đời',
        description: 'Góp phần gieo vườn hoa thật và có tư liệu để kể lại.',
      },
    ],
  },
  benefits: {
    tierNames: [
      'Đồng',
      'Bạc',
      'Vàng',
      'Kim Cương',
    ],
    rows: [
      { kind: 'section', label: 'Quyền lợi truyền thông' },
      { kind: 'row', label: 'Logo/tên thương hiệu trên landing page/proposal', cells: ['Bằng 1/2 logo dự án', 'Bằng 1/2 logo dự án', 'Bằng logo dự án', 'Bằng logo dự án'] },
      { kind: 'row', label: 'Hashtag xuất hiện trong các bài đăng trên Fanpage', cells: ['1 hashtag', '1 hashtag', '1 hashtag', '2 hashtag'] },
      { kind: 'row', label: 'Ghi nhận danh vị trên landing page/proposal/key visual/ấn phẩm truyền thông', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Quyền sử dụng danh vị đồng hành/tài trợ', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Cung cấp tư liệu truyền thông để đơn vị đăng lại', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Bài đăng giới thiệu chung', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Bài đăng cảm ơn chung', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Bài đăng giới thiệu riêng', cells: ['-', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Bài đăng cảm ơn riêng', cells: ['-', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Tên thương hiệu xuất hiện trong TVC/video launch', cells: ['-', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Logo/tên thương hiệu trong các video truyền thông', cells: ['-', '-', '✓', '✓'] },
      { kind: 'row', label: 'Tài liệu quảng bá của NTT được hỗ trợ truyền thông trên fanpage của dự án', cells: ['-', '-', '-', '✓'] },
      { kind: 'row', label: 'Sản phẩm thương hiệu được lồng ghép vào nội dung truyền thông', cells: ['-', '-', '1 nội dung', '2 nội dung'] },
      { kind: 'section', label: 'Quyền lợi xuất hiện trong sản phẩm game' },
      { kind: 'row', label: 'Tên thương hiệu/sản phẩm xuất hiện trong game', cells: ['-', '-', '✓', '✓'] },
      { kind: 'row', label: 'Thiết kế vật phẩm/hoa/decor mang dấu ấn thương hiệu', cells: ['-', '-', '✓', '✓'] },
      { kind: 'row', label: 'Khu vực thương hiệu riêng hoặc nhiệm vụ đồng hành riêng trong game', cells: ['-', '-', '-', '✓'] },
      { kind: 'row', label: 'Voucher/quà tặng/thông điệp thương hiệu tích hợp trong hoạt động game', cells: ['-', '-', '-', '✓'] },
      { kind: 'row', label: 'Ưu tiên đồng hành các hoạt động mở rộng của game trong tương lai', cells: ['-', '-', '-', '✓'] },
      { kind: 'row', label: 'Mini challenge/sự kiện trong game mang tên thương hiệu', cells: ['-', '-', '-', '✓'] },
      { kind: 'section', label: 'Quyền lợi tại workshop' },
      { kind: 'row', label: 'Đặt standee tại workshop', cells: ['-', '-', '1 standee', '2 standee'] },
      { kind: 'row', label: 'Sản phẩm/quà tặng được đưa vào phần quà workshop', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Nhắc tên trong phần cảm ơn tại workshop', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Nhận bộ tư liệu workshop để đăng lại', cells: ['✓', '✓', '✓', '✓'] },
      { kind: 'row', label: 'Logo trên standee/ấn phẩm offline chung', cells: ['-', '-', '✓', '✓'] },
      { kind: 'row', label: 'Đặt tài liệu/quà tặng tại bàn check-in', cells: ['-', '-', '✓', '✓'] },
      { kind: 'row', label: 'Đại diện thương hiệu phát biểu ngắn', cells: ['-', '-', '-', '✓'] },
      { kind: 'row', label: 'Gian hàng/khu vực trải nghiệm thương hiệu', cells: ['-', '-', '-', '✓'] },
    ],
  },
  benefitsNote: 'Các gói tài trợ bằng hiện vật hoặc bảo trợ truyền thông sẽ được thiết lập theo thỏa thuận hợp tác riêng giữa hai bên nhằm tối ưu hóa quyền lợi.',
  contact: {
    title: 'Cùng gieo hạt mầm đầu tiên',
    body: 'Nếu doanh nghiệp của bạn đang tìm kiếm một dự án Gen Z, xanh, công nghệ và có câu chuyện cộng đồng rõ ràng, CHẠM Flora rất mong được đồng hành.',
    cta: 'Liên hệ ngay',
    email: 'treesforfuture.eco@gmail.com',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61581382018162',
    facebookLabel: 'E.C.O - Green Tech Gamification',
    tiktokUrl: 'https://www.tiktok.com/@chamflora.eco',
    tiktokLabel: 'E.C.O Startup',
    youtubeUrl: 'https://www.youtube.com/@e.c.o-greentechgamification',
    youtubeLabel: 'E.C.O - Green Tech Gamification',
    representative: 'Nguyễn Thị Thảo Linh · Leader Project',
    copyright: `© ${new Date().getFullYear()} CHẠM Flora · Flow & Flora`,
  },
}
