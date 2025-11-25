/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Đoàn Linh ",
  brideName: "Nguyễn Ánh",

  weddingDate: "12/15/2025  11:00:00",
  location: "Trung tâm Tiệc & Sự kiện Vạn Hoa Center - 79 Đ. Lê Đức Thọ, Mỹ Đình, Nam Từ Liêm, Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/PubMW3K5CXE1BNiX6",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5222.487492127786!2d105.7689346!3d21.028134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31345500758ab58f%3A0x43b20c16e0d4fe76!2zQsOhbmggVHLDoW5nIFBow7ogQ8aw4budbmcgQ8ahIHPhu58gMTI!5e1!3m2!1svi!2s!4v1764038311963!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/DXHzYxJqwpA",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Đoàn Linh",
      parents: "Bố: Đoàn Huy Tiếp <br>Mẹ: Phạm Thị Chung",
      address: "Địa chỉ: Phú Diễn, Từ Liêm, Hà Nội "
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Nguyễn Ánh",
      parents: "Bố: Nguyễn Văn Đức<br>Mẹ: Nguyễn Thị Hiên",
      address: "Địa chỉ: Phường Trạm Lộ, tỉnh Bắc Ninh"
    }
  },
    qr: [
    {src: "assets/QR01.jpg", title: "DOAN VIET LINH", info: "Chân thành cảm ơn"}
  ],
};
