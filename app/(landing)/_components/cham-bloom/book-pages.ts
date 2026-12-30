/** Cảnh giấy bật lên trên từng trang sách. Đơn vị là % bề ngang và chiều sâu của trang đôi. */
type Place = {
  /** Vị trí ngang, 0 là mép trái */
  x: number
  /** Chiều sâu, 0 là mép xa, 1 là mép gần người đọc */
  depth: number
  width: number
  /** Nhấc món đồ lên khỏi mặt giấy, % chiều cao của chính nó */
  lift?: number
}

export type Pop = Place & { mobile?: Partial<Place> } & (
    | { kind: 'art'; src: string; flip?: boolean }
    | { kind: 'photo'; src: string; alt: string; caption: string }
    | { kind: 'sign'; title: string; text: string }
    | { kind: 'flower'; flower: string; stem: 1 | 2 | 3; tier?: number }
    | { kind: 'coin' }
  )

export type BookPage = {
  /** Trùng với hash trên thanh địa chỉ, ví dụ /#sponsorship */
  id: string
  tab: string
  tabColor: string
  /** Bông hoa đại diện trên dây leo mục lục */
  flower: string
  /** Màu nền sau cuốn sách */
  sky: string
  ground: string
  title: string
  text: string
  pops: Pop[]
}

const art = (src: string, x: number, depth: number, width: number, flip?: boolean): Pop => ({
  kind: 'art',
  src,
  x,
  depth,
  width,
  flip,
})

const flower = (name: string, x: number, depth: number, width: number, stem: 1 | 2 | 3): Pop => ({
  kind: 'flower',
  flower: name,
  x,
  depth,
  width,
  stem,
})

const spread = (x: number) => 50 + (x - 50) * 0.72

/** Bông hoa của một gói tài trợ, kèm bảng tên cắm phía trước */
const tier = (
  index: number,
  name: string,
  title: string,
  text: string,
  x: number,
  width: number,
  stem: 1 | 2 | 3,
): Pop[] => [
  { kind: 'flower', flower: name, stem, x, depth: 0.53, width, tier: index, mobile: { x: spread(x) } },
  { kind: 'sign', title, text, x, depth: 0.7, width: 15, mobile: { x: spread(x), width: 16.5 } },
]

export const BOOK_PAGES: BookPage[] = [
  {
    id: 'book',
    tab: 'Bìa',
    tabColor: '#ffffff',
    flower: 'cuc',
    sky: '#1fd6c8',
    ground: '#1fd6c8',
    title: 'Mở cuốn sách của Flora',
    text: 'Mỗi lần lật, một cảnh giấy bật dậy.',
    pops: [],
  },
  {
    id: 'about',
    tab: 'Về Flora',
    tabColor: '#ff8d7c',
    flower: 'phuong',
    sky: '#8fe0ff',
    ground: '#a5dc55',
    title: 'Thành phố của những người trồng hoa',
    text: 'CHẠM Flora là game chăm vườn hoa ảo, giúp học sinh, sinh viên sống xanh mỗi ngày.',
    pops: [
      art('city-back', 50, 0.1, 66),
      art('city-houses-l', 18, 0.33, 42),
      art('city-houses-r', 83, 0.33, 42),
      art('city-bridge', 50, 0.76, 34),
      art('city-trees', 6, 0.62, 27),
      art('city-trees', 95, 0.66, 25, true),
      art('flora-stand', 27, 0.72, 15),
      art('city-sunflowers', 86, 0.88, 12),
      art('city-lotus', 50, 0.97, 72),
    ],
  },
  {
    id: 'play',
    tab: 'Trong game',
    tabColor: '#ffd34d',
    flower: 'huongduong',
    sky: '#ffe493',
    ground: '#a5dc55',
    title: 'Học một lúc, vườn nở một bông',
    text: 'Tập trung 25 phút để tưới cây, mở hạt giống mới. Trời mưa thật thì vườn cũng mưa.',
    pops: [
      art('garden-back', 50, 0.08, 92),
      art('garden-arch', 50, 0.36, 38),
      flower('huongduong', 12, 0.5, 15, 1),
      flower('phuong', 88, 0.5, 15, 3),
      art('garden-sprout', 72, 0.7, 14),
      art('flora-water', 52, 0.7, 17),
      art('garden-can', 24, 0.76, 18),
      art('garden-beds', 50, 0.97, 84),
    ],
  },
  {
    id: 'achievements',
    tab: 'Thành tích',
    tabColor: '#ff9fc4',
    flower: 'giay',
    sky: '#ffd3df',
    ground: '#ffc2a3',
    title: 'Hai giải thưởng đầu tiên',
    text: 'Đi cùng CHẠM: Panasonic Gen G và FIP Startup.',
    pops: [
      art('city-back', 50, 0.08, 74),
      {
        kind: 'photo',
        src: 'gen-g-2025-1',
        alt: 'Đội CHẠM tại chương trình Đại sứ Gen G 2025',
        caption: 'Top 5 Đại sứ Gen G 2025',
        x: 28,
        depth: 0.5,
        width: 34,
        mobile: { x: 33, width: 30 },
      },
      {
        kind: 'photo',
        src: 'fip-youth-startup',
        alt: 'Đội CHẠM nhận giải nhì tại FIP Youth Startup',
        caption: 'Á quân FIP Youth Startup',
        x: 72,
        depth: 0.5,
        width: 34,
        mobile: { x: 67, width: 30 },
      },
      flower('mai', 5, 0.6, 13, 2),
      flower('giay', 95, 0.6, 13, 1),
      art('flora-stand', 50, 0.93, 11),
      art('garden-beds', 50, 0.97, 84),
    ],
  },
  {
    id: 'journey',
    tab: 'Lộ trình',
    tabColor: '#8fdc6a',
    flower: 'mai',
    sky: '#aeeaff',
    ground: '#a5dc55',
    title: 'Bốn chặng tới vườn thật',
    text: 'Từ bản chơi thử tới ngày xuống đất trồng hoa.',
    pops: [
      art('garden-back', 50, 0.06, 92),
      ...(
        [
          ['Tháng 6', 'Thử nghiệm bản đầu', 14, 0.5, 33.5, 0.36],
          ['Tháng 7', 'Xây cộng đồng', 38, 0.66, 66.5, 0.36],
          ['Tháng 8', 'Khởi động chiến dịch', 63, 0.5, 33.5, 0.7],
          ['Tháng 9', 'Trồng vườn thật', 86, 0.66, 66.5, 0.7],
        ] as const
      ).map(
        ([title, text, x, depth, mx, mDepth]): Pop => ({
          kind: 'sign',
          title,
          text,
          x,
          depth,
          width: 19,
          lift: 18,
          mobile: { x: mx, depth: mDepth, width: 30 },
        }),
      ),
      art('city-trees', 50, 0.32, 22),
      art('city-sunflowers', 4, 0.8, 11),
      art('garden-sprout', 94, 0.88, 10),
      { kind: 'art', src: 'flora-stand', x: 59, depth: 0.9, width: 12, mobile: { x: 50 } },
      art('city-lotus', 50, 0.98, 64),
    ],
  },
  {
    id: 'sponsorship',
    tab: 'Tài trợ',
    tabColor: '#ffb04d',
    flower: 'sen',
    sky: '#8ce8d6',
    ground: '#ffd97a',
    title: 'Chọn bông hoa bạn muốn tài trợ',
    text: 'Bốn gói, từ 2 đến 20 triệu đồng. Bấm vào một bông để xem gói đó.',
    pops: [
      art('garden-back', 50, 0.06, 92),
      ...tier(0, 'cuc', 'Đồng', '2 triệu', 15, 15, 2),
      ...tier(1, 'mai', 'Bạc', '5 triệu', 38, 17, 2),
      ...tier(2, 'phuong', 'Vàng', '10 triệu', 62, 19, 2),
      ...tier(3, 'sen', 'Kim Cương', '20 triệu', 84, 22, 2),
      art('garden-beds', 50, 0.98, 84),
    ],
  },
  {
    id: 'topup',
    tab: 'Nạp coin',
    tabColor: '#b79bf2',
    flower: 'mai',
    sky: '#ddd0ff',
    ground: '#ffb3c7',
    title: 'Coin mở những hạt giống hiếm',
    text: 'Quét mã QR là coin vào thẳng tài khoản game.',
    pops: [
      art('garden-back', 50, 0.06, 92),
      art('garden-arch', 50, 0.34, 34),
      art('garden-sprout', 50, 0.56, 16),
      ...[24, 34, 66, 76].map(
        (x, i): Pop => ({ kind: 'coin', x, depth: 0.58 + (i % 2) * 0.12, width: 10 }),
      ),
      flower('sen', 10, 0.56, 17, 3),
      flower('huongduong', 90, 0.56, 17, 1),
      art('flora-water', 38, 0.86, 15),
      art('garden-beds', 50, 0.98, 84),
    ],
  },
  {
    id: 'contact',
    tab: 'Liên hệ',
    tabColor: '#6fd3ff',
    flower: 'sen',
    sky: '#231a63',
    ground: '#4b3fae',
    title: 'Viết cho Flora một lá thư',
    text: 'Doanh nghiệp, trường học hay câu lạc bộ đều có thể cùng gieo.',
    pops: [
      art('city-back', 50, 0.1, 66),
      art('city-houses-l', 18, 0.33, 42),
      art('city-houses-r', 83, 0.33, 42),
      art('city-bridge', 50, 0.5, 40),
      art('city-trees', 5, 0.64, 26),
      art('city-trees', 95, 0.64, 26, true),
      art('flora-peek', 50, 0.82, 26),
      art('city-lotus', 50, 0.97, 76),
    ],
  },
]
