import type { ShowcaseItem } from '@/types/product.types';

export const HERO_SLIDES = [
  {
    title: 'Bộ sưu tập tinh hoa',
    description: 'Trang sức vàng chế tác tinh xảo, tôn vinh vẻ đẹp thanh lịch mỗi ngày.',
    bgClass: 'bg-[#dfdacf]',
  },
  {
    title: 'Thiết kế mới ra mắt',
    description: 'Đường nét hiện đại kết hợp bề mặt rèn thủ công đầy cuốn hút.',
    bgClass: 'bg-[#e6ddc7]',
  },
  {
    title: 'Bộ sưu tập theo mùa',
    description: 'Tuyển chọn vòng tay, dây chuyền và bông tai vàng cho những dịp đặc biệt.',
    bgClass: 'bg-[#dcded5]',
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'showcase-cuff',
    name: 'Vòng Tay Kiềng Vàng',
    imageKey: 'gold-cuff',
    category: 'bracelets',
    description: 'Thiết kế kiềng mở bản vừa, tạo điểm nhấn nổi bật cho cổ tay.',
    features: 'Bề mặt rèn thủ công · Dáng mở',
    startingPrice: 3200000,
  },
  {
    id: 'showcase-pendant',
    name: 'Dây Chuyền Mặt Tròn',
    imageKey: 'pendant-necklace',
    category: 'necklaces',
    description: 'Kiểu dáng thanh mảnh, dễ dàng kết hợp nhiều lớp trang sức.',
    features: 'Mặt tròn tinh tế · Dây mảnh',
    startingPrice: 5700000,
  },
  {
    id: 'showcase-hoops',
    name: 'Bông Tai Khoen Vàng',
    imageKey: 'gold-hoops',
    category: 'earrings',
    description: 'Khoen tròn nhỏ gọn với độ phồng vừa vặn và ánh vàng ấm áp.',
    features: 'Dáng tròn đầy · Đánh bóng mịn',
    startingPrice: 2800000,
  },
  {
    id: 'showcase-ring',
    name: 'Nhẫn Đá Quý',
    imageKey: 'gold-hoops',
    category: 'rings',
    description: 'Thiết kế nhẫn vàng điểm xuyết đá quý, tạo điểm nhấn sang trọng.',
    features: 'Đính đá lấp lánh · Thiết kế tinh tế',
    startingPrice: 2800000,
  },
  {
    id: 'showcase-anklet',
    name: 'Lắc Chân Mảnh',
    imageKey: 'gold-cuff',
    category: 'bracelets',
    description: 'Thiết kế lắc chân thanh mảnh, phù hợp phối cùng nhiều phong cách.',
    features: 'Kiểu dáng tinh tế · Dễ phối đồ',
    startingPrice: 3200000,
  },
  {
    id: 'showcase-gift',
    name: 'Bộ Quà Tặng',
    imageKey: 'pendant-necklace',
    category: 'others',
    description: 'Tuyển chọn trang sức vàng phù hợp làm quà tặng trong những dịp đặc biệt.',
    features: 'Gói quà chỉn chu · Nhiều lựa chọn',
    startingPrice: 980000,
  },
  {
    id: 'showcase-other',
    name: 'Sản Phẩm Khác',
    imageKey: 'gold-hoops',
    category: 'others',
    description: 'Khám phá thêm nhiều thiết kế trang sức vàng đa dạng.',
    features: 'Nhiều kiểu dáng · Thiết kế tinh tế',
    startingPrice: 1250000,
  },
];

export const BLOG_POSTS = [
  {
    id: 'blog-01',
    title: 'Cách phân biệt vàng 18K và vàng 24K',
    excerpt: 'Nên chọn tuổi vàng nào để đeo hằng ngày vừa bền đẹp vừa giữ giá?',
  },
  {
    id: 'blog-02',
    title: 'Bí quyết bảo quản trang sức vàng sáng bóng',
    excerpt: 'Hướng dẫn vệ sinh và cất giữ trang sức vàng đúng cách tại nhà.',
  },
  {
    id: 'blog-03',
    title: 'Gợi ý phối dây chuyền nhiều tầng tinh tế',
    excerpt: 'Cách chọn độ dài dây chuyền và mặt dây để không bị rối khi đeo.',
  },
];