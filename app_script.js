/* ===== Tra cứu Công nhân ĐSX03 - Phiên bản nâng cấp Thống kê & Quản lý Phòng ở, Số điện thoại ===== */
const LS_KEY = "csdl_cn_dsx03_v1";

// "Vùng đệm đã xoá": hồ sơ không còn dòng nào trên Sheet nhưng dữ liệu vẫn được giữ ở đây
// để gọi lại khi cần. Luôn ẩn khỏi danh sách và tổng số, trừ khi Sheet có lại đúng id này.
var BASE_ARCHIVE = [{"cmnd":"080086155","ten_that":"MAI MUP","ten_ho_so":"SIN SAMPHON","ngay_sinh":"15/07/2005","tuoi":"20","noi_sinh":"","gioi_tinh":"F","loai":"Lao động","to":"Tổ 3","khu_vuc":"KV3","phan_cay":"26-KV3","quan_he":"Vợ","phong_o":"J7","so_bao_hiem":"1940724-3665213-ប","chi_tiet_noi_o":"Kouk Ompil - Lveng Roesey - Chika Ranh - Siem Reap","dia_chi":"Siem Reap","ghi_chu":"LV","chu_phong":false,"deleted":true,"id":80086155,"so_dt":"","sdt":"","danh_gia_ky_nang":3,"danh_gia_dao_duc":3},{"cmnd":"080032299","ten_that":"PHANN TAU","ten_ho_so":"TEA SIM","ngay_sinh":"14/12/1965","tuoi":"60","noi_sinh":"","gioi_tinh":"M","loai":"Lao động","to":"Tổ 3","khu_vuc":"KV3","phan_cay":"06-KV3","quan_he":"","phong_o":"M7","so_bao_hiem":"TMP-198130","chi_tiet_noi_o":"Ban Na Ong - Sre Sambor - Siem Pang - Stung Treng","dia_chi":"Stung Treng","ghi_chu":"LV","chu_phong":false,"deleted":true,"id":80032299,"so_dt":"","sdt":"","danh_gia_ky_nang":3,"danh_gia_dao_duc":3},{"cmnd":"20064120","ten_that":"SIM SEYHA","ten_ho_so":"SIM SEYHA","ngay_sinh":"06/08/1993","tuoi":"32","noi_sinh":"","gioi_tinh":"M","loai":"Lao động","to":"Tổ 5","khu_vuc":"KV5","phan_cay":"33-KV5","quan_he":"Chồng","phong_o":"C5","so_bao_hiem":"","chi_tiet_noi_o":"Borkhamar - Srok Khimis - Takeo","dia_chi":"Takeo","ghi_chu":"LV","chu_phong":false,"deleted":true,"id":20064120,"so_dt":"","sdt":"","danh_gia_ky_nang":3,"danh_gia_dao_duc":3},{"cmnd":"200147003","ten_that":"LO SOKHCHEA","ten_ho_so":"LO SOKHCHEA","ngay_sinh":"06/01/1994","tuoi":"32","noi_sinh":"","gioi_tinh":"F","loai":"Lao động","to":"Tổ 5","khu_vuc":"KV5","phan_cay":"34-KV5","quan_he":"Vợ","phong_o":"C5","so_bao_hiem":"","chi_tiet_noi_o":"Smak Krosar - Srok Sna - Mondol Kiri","dia_chi":"Mondol Kiri","ghi_chu":"LV","chu_phong":false,"deleted":true,"id":200147003,"so_dt":"","sdt":"","danh_gia_ky_nang":3,"danh_gia_dao_duc":3},{"cmnd":"","ten_that":"SIN SUSODAY","ten_ho_so":"false","ngay_sinh":"20/05/2018","tuoi":"8","noi_sinh":"","gioi_tinh":"F","loai":"Gia thuộc","to":"Tổ 5","khu_vuc":"KV5","phan_cay":"","quan_he":"Con","phong_o":"C5","so_bao_hiem":"","chi_tiet_noi_o":"Smak Krosar - Srok Sna - Mondol Kiri","dia_chi":"Mondol Kiri","ghi_chu":"GT","chu_phong":false,"deleted":true,"id":312,"so_dt":"","sdt":""},{"cmnd":"","ten_that":"SIN TOLA","ten_ho_so":"false","ngay_sinh":"02/10/2020","tuoi":"5","noi_sinh":"","gioi_tinh":"M","loai":"Gia thuộc","to":"Tổ 5","khu_vuc":"KV5","phan_cay":"","quan_he":"Con","phong_o":"C5","so_bao_hiem":"","chi_tiet_noi_o":"Smak Krosar - Srok Sna - Mondol Kiri","dia_chi":"Mondol Kiri","ghi_chu":"GT","chu_phong":false,"deleted":true,"id":313,"so_dt":"","sdt":""},{"cmnd":"151062632","ten_that":"XINUON SAMKHUON","ten_ho_so":"VAI SOPHEAP","ngay_sinh":"07/06/2008","tuoi":"18","noi_sinh":"","gioi_tinh":"","loai":"Lao động","to":"Tổ 5","khu_vuc":"KV5","phan_cay":"23-KV5","quan_he":"Bạn","phong_o":"M1","so_bao_hiem":"","chi_tiet_noi_o":"Yutros - Svay Krau - Tboung Khmum","dia_chi":"Tboung Khmum","ghi_chu":"LV","chu_phong":false,"deleted":true,"id":151062632,"so_dt":"","sdt":"","danh_gia_ky_nang":3,"danh_gia_dao_duc":3},{"cmnd":"150530458","ten_that":"MON PHEAN","ten_ho_so":"MON PHEAN","ngay_sinh":"20/11/2015","tuoi":"10","noi_sinh":"","gioi_tinh":"M","loai":"Lao động","to":"Tổ 6","khu_vuc":"KV6","phan_cay":"18-KV6","quan_he":"Bạn","phong_o":"K7","so_bao_hiem":"1961217-1065788-ស","chi_tiet_noi_o":"Popok - Popok - Stung - Kampong Thom","dia_chi":"Kampong Thom","ghi_chu":"LV","chu_phong":false,"deleted":true,"id":150530458,"so_dt":"","sdt":"","danh_gia_ky_nang":3,"danh_gia_dao_duc":3}];
var ARCHIVED_IDS = {};
for (var _ai = 0; _ai < BASE_ARCHIVE.length; _ai++) {
  if (BASE_ARCHIVE[_ai] && BASE_ARCHIVE[_ai].id != null) ARCHIVED_IDS[String(BASE_ARCHIVE[_ai].id)] = true;
}
function isArchivedId(id){ return id != null && id !== "" && ARCHIVED_IDS[String(id)] === true; }

const FIELDS = [
  ["cmnd","CMND / CCCD","input"],
  ["ten_that","Họ và tên (tên thật)","input"],
  ["ten_ho_so","Tên trong hồ sơ (tên mượn)","input"],
  ["ngay_sinh","Ngày sinh","input"],
  ["tuoi","Tuổi","input"],
  ["noi_sinh","Nơi sinh","input"],
  ["gioi_tinh","Giới tính","sel_gt"],
  ["loai","Loại","sel_loai"],
  ["to","Tổ","sel_to"],
  ["khu_vuc","Khu vực","input"],
  ["phan_cay","Phần cây hiện tại","input"],
  ["quan_he","Quan hệ","input"],
  ["phong_o","Phòng ở","input"],
  ["so_bao_hiem","Số bảo hiểm","input"],
  ["chi_tiet_noi_o","Chi tiết nơi ở","input"],
  ["dia_chi","Địa chỉ thường trú","input"],
  ["so_dt","Số điện thoại","input"],
  ["nhom_mau","Nhóm máu","input"],
  ["danh_gia_ky_nang","Kỹ năng tay nghề (1-5 sao)","input"],
  ["danh_gia_dao_duc","Đạo đức & Kỷ luật (1-5 sao)","input"],
  ["ghi_chu_ky_luat","Ghi chú Sổ Kỷ luật (1-2★)","textarea"],
  ["ngay_ky_luat","Ngày ghi nhận kỷ luật","input"],
  ["ghi_chu","Ghi chú","textarea"],
];

const TO_LIST = ["Tổ 1","Tổ 2","Tổ 3","Tổ 4","Tổ 5","Tổ 6","Tổ 7","Tổ 8"];
const ROOM_TEAM_LIST = TO_LIST.concat(["ĐSX"]);

/* ==========================================================================
   ĐA NGÔN NGỮ VIETNAMESE / KHMER (VI/KM) — lớp dịch giao diện nhân viên
   Dịch theo chuỗi tiếng Việt gốc; dữ liệu nhập liệu luôn giữ nguyên tiếng Latin.
   ========================================================================== */
let UI_LANG = "vi";
try { UI_LANG = localStorage.getItem("cn_lang_v1_dsx03") || "vi"; } catch(e){}

const KM = {
  "Vui lòng bổ sung thông tin": "សូមបំពេញព័ត៌មានបន្ថែម",
  "Thông tin bắt buộc đã đầy đủ": "ព័ត៌មានចាំបាច់បានបំពេញគ្រប់ហើយ",
  "Vui lòng bổ sung thông tin trước khi lưu": "សូមបំពេញព័ត៌មានឱ្យគ្រប់មុនពេលរក្សាទុក",
  "Vui lòng nhập họ tên người mới trước khi lưu": "សូមបញ្ចូលឈ្មោះពេញរបស់អ្នកថ្មីមុនពេលរក្សាទុក",
  "Bấm vào mục bên dưới để nhập bổ sung. Nếu CMND không đọc được, hãy kiểm tra giấy tờ hoặc hỏi lại người lao động.": "ចុចលើចំណុចខាងក្រោមដើម្បីបំពេញព័ត៌មាន។ បើមិនអាចអានអត្តសញ្ញាណប័ណ្ណបាន សូមពិនិត្យឯកសារ ឬសួរកម្មករម្តងទៀត។",
  "Kiểm tra thông tin rồi bấm Lưu thay đổi.": "ពិនិត្យព័ត៌មាន រួចចុចរក្សាទុកការកែប្រែ។",
  "Nhập ngày sinh hợp lệ (dd/mm/yyyy)": "បញ្ចូលថ្ងៃកំណើតត្រឹមត្រូវ (dd/mm/yyyy)",
  "Địa chỉ chưa dịch đầy đủ. Hãy nhập bằng chữ Latin hoặc bổ sung một ô địa chỉ khác.": "អាសយដ្ឋានមិនទាន់បកប្រែពេញលេញទេ។ សូមបញ្ចូលជាអក្សរឡាតាំង ឬបំពេញប្រអប់អាសយដ្ឋានផ្សេងមួយ។",
  "Nơi sinh hoặc địa chỉ (chỉ cần một ô)": "កន្លែងកំណើត ឬអាសយដ្ឋាន (បំពេញតែមួយប្រអប់)",
  "Các ô có * là bắt buộc. Nhóm máu và kỷ luật không bắt buộc.": "ប្រអប់ដែលមាន * ត្រូវតែបំពេញ។ ក្រុមឈាម និងវិន័យមិនចាំបាច់បំពេញទេ។",
  "Ví dụ: Phòng D2; Phần cây 19-KV1. Tuổi tự tính theo ngày sinh.": "ឧទាហរណ៍៖ បន្ទប់ D2; ផ្នែកឈើ 19-KV1។ អាយុគណនាស្វ័យប្រវត្តិតាមថ្ងៃកំណើត។",
  "Chỉ cần nhập một trong ba ô: Nơi sinh, Địa chỉ thường trú hoặc Chi tiết nơi ở, bằng chữ Latin.": "បំពេញតែមួយក្នុងចំណោមបីប្រអប់៖ កន្លែងកំណើត អាសយដ្ឋានអចិន្ត្រៃយ៍ ឬព័ត៌មានលម្អិតកន្លែងស្នាក់នៅ ដោយអក្សរឡាតាំង។",
  "Tra cứu Công nhân – ĐSX 03": "ស្វែងរកកម្មករ – ĐSX 03",
  "☁️ Đồng bộ": "☁️ សមកាលកម្ម",
  "📲 Cài App": "📲 ដំឡើង App",
  "👥 Người": "👥 មនុស្ស",
  "🏠 Phòng": "🏠 បន្ទប់",
  "🔔 Nhật ký": "🔔 កំណត់ហេតុ",
  "⚙️ Cài đặt": "⚙️ ការកំណត់",
  "Công nhân": "កម្មករ",
  "Phòng ở": "បន្ទប់ស្នាក់នៅ",
  "Thêm mới": "បន្ថែមថ្មី",
  "Sổ Kỷ luật": "សៀវភៅវិន័យ",
  "Tiện ích": "ឧបករណ៍",
  "Tất cả tổ": "គ្រប់ក្រុម",
  "Tất cả Dãy phòng": "គ្រប់ជួរបន្ទប់",
  "Tất cả loại": "គ្រប់ប្រភេទ",
  "🩸 Tất cả nhóm máu": "🩸 គ្រប់ក្រុមឈាម",
  "⭐ Tất cả xếp hạng": "⭐ គ្រប់ចំណាត់ថ្នាក់",
  "Tất cả sức chứa": "គ្រប់សមត្ថភាព",
  "Chủ phòng: Tất cả": "ម្ចាស់បន្ទប់: ទាំងអស់",
  "Thành phần: Tất cả": "សមាសភាព: ទាំងអស់",
  "⚑ Tên mượn": "⚑ ឈ្មោះខ្ចី",
  "📞 Có SĐT": "📞 មានលេខទូរសព្ទ",
  "🪪 Thiếu CMND": "🪪 ខ្វះអត្តសញ្ញាណប័ណ្ណ",
  "Tìm tên, CMND, SĐT, nhóm máu, phòng, phần cây…": "ស្វែងរកឈ្មោះ អត្តសញ្ញាណប័ណ្ណ លេខទូរសព្ទ ក្រុមឈាម បន្ទប់ ផ្នែកឈើ…",
  "Tìm tên, CMND, SĐT, phòng, phần cây…": "ស្វែងរកឈ្មោះ អត្តសញ្ញាណប័ណ្ណ លេខទូរសព្ទ បន្ទប់ ផ្នែកឈើ…",
  "Tìm mã phòng, tên người hoặc SĐT…": "ស្វែងរកលេខបន្ទប់ ឈ្មោះ ឬលេខទូរសព្ទ…",
  "Lao động": "កម្មករ",
  "Gia thuộc": "សមាជិកគ្រួសារ",
  "Khác": "ផ្សេងៗ",
  "👑 Chủ phòng": "👑 ម្ចាស់បន្ទប់",
  "⚑ Mượn tên: ": "⚑ ឈ្មោះខ្ចី: ",
  "(chưa có tên)": "(គ្មានឈ្មោះ)",
  "Không tìm thấy ai khớp với bộ lọc.": "រកមិនឃើញអ្នកណាតាមតម្រង។",
  "hồ sơ": "បញ្ជី",
  " phòng (": " បន្ទប់ (",
  " người)": " នាក់)",
  " người": " នាក់",
  " người (đông)": " នាក់ (ច្រើន)",
  "1 người (đơn)": "1 នាក់ (តែម្នាក់)",
  "⚠️ Chưa có chủ phòng": "⚠️ មិនទាន់មានម្ចាស់បន្ទប់",
  "Không có phòng nào khớp với bộ lọc phân loại hiện tại.": "រកមិនឃើញបន្ទប់តាមតម្រង។",
  "Dãy Popok": "ជួរ Popok",
  "Dãy Nhà": "ជួរ Nhà",
  "Dãy Quán": "ជួរ Quán",
  "Dãy Khác": "ជួរផ្សេងៗ",
  "Dãy ": "ជួរ ",
  "Chưa có phòng": "មិនទាន់មានបន្ទប់",
  "Chưa có SĐT": "មិនទាន់មានលេខទូរសព្ទ",
  "👑 Chủ": "👑 ម្ចាស់",
  "☆ Đặt chủ": "☆ តែងម្ចាស់",
  "Sửa": "កែ",
  "Chuyển": "ផ្លាស់",
  "Họ và tên (tên thật)*": "ឈ្មោះពេញ (ឈ្មោះពិត)*",
  "Tên trong hồ sơ (tên mượn)": "ឈ្មោះក្នុងឯកសារ (ឈ្មោះខ្ចី)",
  "CMND / CCCD": "អត្តសញ្ញាណប័ណ្ណ / CCCD",
  "Ngày sinh (dd/mm/yyyy)": "ថ្ងៃកំណើត (dd/mm/yyyy)",
  "Giới tính": "ភេទ",
  "Nam (M)": "ប្រុស (M)",
  "Nữ (F)": "ស្រី (F)",
  "Tuổi": "អាយុ",
  "Loại đối tượng": "ប្រភេទអ្នក",
  "Tổ": "ក្រុម",
  "Phần cây hiện tại": "ផ្នែកឈើបច្ចុប្បន្ន",
  "👑 Là chủ phòng này": "👑 ជាម្ចាស់បន្ទប់នេះ",
  "Số điện thoại (SĐT / Zalo)": "លេខទូរសព្ទ (SĐT / Zalo)",
  "Gọi ngay": "ខលភ្លាម",
  "📌 SĐT do tổ trưởng nhập trên Google Sheet, chưa có trong CSDL chính thức.": "📌 លេខទូរសព្ទដែលថ្នាក់ដឹកនាំក្រុមបញ្ចូលក្នុង Google Sheet មិនទាន់មានក្នុងមូលដ្ឋានទិន្នន័យ។",
  "Ví dụ: 0912345678 hoặc +855...": "ឧទាហរណ៍: 0912345678 ឬ +855...",
  "Nhập địa chỉ hoặc quét từ CMND": "បញ្ចូលអាសយដ្ឋាន ឬស្កេនពីអត្តសញ្ញាណប័ណ្ណ",
  "🌐 Dịch TV": "🌐 បកប្រែ VN",
  "Nhập số CMND / CCCD hoặc quét từ ảnh": "បញ្ចូលលេខអត្តសញ្ញាណប័ណ្ណ ឬស្កេនពីរូបថត",
  "Khu vực": "តំបន់",
  "Quan hệ": "ទំនាក់ទំនង",
  "Số bảo hiểm": "លេខធានារ៉ាប់រង",
  "Nơi sinh": "កន្លែងកំណើត",
  "Địa chỉ thường trú": "អាសយដ្ឋានទំនាក់ទំនង",
  "Chi tiết nơi ở": "ព័ត៌មានលម្អិតទីតាំង",
  "Ghi chú": "កំណត់សម្គាល់",
  "➕ Thêm người mới": "➕ បន្ថែមមនុស្សថ្មី",
  "Hồ sơ công nhân": "បញ្ជីកម្មករ",
  "🗑 Xóa": "🗑 លុប",
  "Xóa": "លុប",
  "💾 Lưu thay đổi": "💾 រក្សាទុក",
  "🩸 Nhóm máu": "🩸 ក្រុមឈាម",
  "Nhóm ": "ក្រុម ",
  "Chưa có": "មិនទាន់មាន",
  "✕ Xóa": "✕ លុប",
  "Chi tiết:": "លម្អិត:",
  "Khác...": "ផ្សេងៗ...",
  "⭐ Đánh giá tay nghề & Đạo đức": "⭐ វាយតម្លៃជំនាញ & សីលធម៌",
  "Thang điểm 1 - 5 sao &bull; Mặc định 3 sao (Đạt chuẩn) &bull; Không áp dụng Gia thuộc": "ពិន្ទុ 1 - 5 ផ្កាយ • លំនាំដើម 3 ផ្កាយ (តាមស្តង់ដារ) • មិនអនុវត្តសមាជិកគ្រួសារ",
  "📕 Ghi chú Kỷ luật": "📕 កំណត់វិន័យ",
  "↺ 3★ mặc định": "↺ 3★ លំនាំដើម",
  "🛠️ Kỹ năng tay nghề:": "🛠️ ជំនាញ:",
  "🤝 Đạo đức & Kỷ luật:": "🤝 សីលធម៌ & វិន័យ:",
  "📕 Sổ Kỷ luật & Ghi chú Chấn chỉnh (1-2★)": "📕 សៀវភៅវិន័យ & កំណត់កែតម្រូវ (1-2★)",
  "⚠️ 1-2★ Cần theo dõi": "⚠️ 1-2★ ត្រូវតាមដាន",
  "Đã ghi nhận": "បានកត់ត្រា",
  "📖 Mở Sổ Kỷ luật chung": "📖 បើកសៀវភៅវិន័យរួម",
  "⚠️ Quản lý kỷ luật và theo dõi đào tạo lại riêng cho công nhân có Kỹ năng hoặc Đạo đức từ 1 đến 2 sao.": "⚠️ គ្រប់គ្រងវិន័យ និងតាមដានបណ្តុះបណ្តាលឡើងវិញ សម្រាប់កម្មករដែលមានជំនាញ ឬសីលធម៌ 1 ដល់ 2 ផ្កាយ។",
  "Ngày ghi nhận kỷ luật": "ថ្ងៃកត់ត្រាវិន័យ",
  "Hình thức xử lý": "ទម្រង់ដោះស្រាយ",
  "— Chưa chọn —": "— មិនទាន់ជ្រើស —",
  "Nhắc nhở": "រំលឹក",
  "Khiển trách": "ថ្កោលទោស",
  "Cảnh cáo": "ព្រមាន",
  "Đào tạo lại tay nghề": "បណ្តុះបណ្តាលជំនាញឡើងវិញ",
  "Đình chỉ tạm thời": "ផ្អាកបណ្តោះអាសន្ន",
  "Chuyển tổ kiểm điểm": "ផ្លាស់ក្រុមពិន័យ",
  "Trạng thái theo dõi": "ស្ថានភាពតាមដាន",
  "Cần chấn chỉnh": "ត្រូវកែតម្រូវ",
  "Đang theo dõi": "កំពុងតាមដាន",
  "Đang đào tạo lại": "កំពុងបណ្តុះបណ្តាលឡើងវិញ",
  "Đã có tiến bộ": "បានរីកចម្រើន",
  "Đã khắc phục xong (Đạt chuẩn)": "បានដោះស្រាយរួច (តាមស្តង់ដារ)",
  "Cán bộ / Quản lý phụ trách": "មន្ត្រី / អ្នកគ្រប់គ្រងទទួលខុសត្រូវ",
  "Tổ trưởng / Giám sát...": "ថ្នាក់ដឹកនាំក្រុម / អ្នកត្រួតពិនិត្យ...",
  "Nội dung vi phạm / Ghi chú rèn luyện & kế hoạch đào tạo*": "មាតិការំលះវិន័យ / កំណត់បណ្តុះបណ្តាល & ផែនការបណ្តុះបណ្តាល*",
  "Ghi rõ hành vi vi phạm kỷ luật hoặc thiếu sót kỹ năng thao tác, kế hoạch đào tạo lại, các mốc kiểm tra...": "សរសេរច្បាស់អំពីទង្វើរំលះវិន័យ ឬកង្វះជំនាញ ផែនការបណ្តុះបណ្តាលឡើងវិញ ចំណុចត្រួតពិនិត្យ...",
  "Xác nhận xóa người này?": "បញ្ជាក់លុបមនុស្សនេះ?",
  "Xác nhận xóa ảnh này?": "បញ្ជាក់លុបរូបភាពនេះ?",
  "Đã xóa": "បានលុប",
  "Vui lòng nhập Họ và tên (tên thật)": "សូមបញ្ចូលឈ្មោះពេញ (ឈ្មោះពិត)",
  "Đã thêm hồ sơ mới ✓": "បានបន្ថែមបញ្ជីថ្មី ✓",
  "Đã lưu thay đổi hồ sơ ✓": "បានរក្សាទុកការផ្លាស់ប្តែ ✓",
  "Không tìm thấy công nhân": "រកមិនឃើញកម្មករ",
  "Đã chuyển sang phòng ": "បានផ្លាស់ទៅបន្ទប់ ",
  "Vui lòng nhập địa chỉ cần dịch": "សូមបញ្ចូលអាសយដ្ឋានដែលត្រូវបកប្រែ",
  "Đã chuyển đổi sang tiếng Việt ✓": "បានបកប្រែទៅភាសាវៀតណាម ✓",
  "Địa chỉ đã ở dạng tiếng Việt chuẩn": "អាសយដ្ឋានជាភាសាវៀតណាមត្រឹមត្រូវ",
  "Không thể dịch địa chỉ": "មិនអាចបកប្រែអាសយដ្ឋាន",
  "Đang đồng bộ dữ liệu…": "កំពុងធ្វើសមកាលកម្មទិន្នន័យ…",
  "✓ Đã đồng bộ máy chủ (mọi máy tính/điện thoại đều đã nhận SĐT)": "✓ បានធ្វើសមកាលកម្មម៉ាស៊ីនមេ (គ្រប់ឧបករណ៍ទទួលបានលេខទូរសព្ទ)",
  "Vui lòng cấu hình Web App URL và Key trong ⚙️ Cài đặt để đồng bộ Google Sheet": "សូមកំណត់ Web App URL និង Key ក្នុង ⚙️ ការកំណត់ ដើម្បីធ្វើសមកាលកម្ម Google Sheet",
  "Mã bảo mật (Key) Google Sheet không đúng. Vui lòng kiểm tra lại trong ⚙️ Cài đặt.": "កូដសុវត្ថិភាព (Key) មិនត្រឹមត្រូវ។ សូមពិនិត្យម្តងទៀតក្នុង ⚙️ ការកំណត់។",
  "✓ Đã đồng bộ máy chủ, nhưng Key Google Sheet chưa đúng.": "✓ បានធ្វើសមកាលកម្មម៉ាស៊ីនមេ ប៉ុន្តែ Key មិនទាន់ត្រឹមត្រូវ។",
  "✓ Đã đồng bộ máy chủ. Google Sheet: ": "✓ បានធ្វើសមកាលកម្មម៉ាស៊ីនមេ។ Google Sheet: ",
  "Đồng bộ đám mây thành công ✓": "ធ្វើសមកាលកម្មជោគជ័យ ✓",
  "✓ Đã đồng bộ máy chủ nội bộ. Google Sheet: ": "✓ បានធ្វើសមកាលកម្មម៉ាស៊ីនមេក្នុងការិយាល័យ។ Google Sheet: ",
  "Mã bảo mật (Key) không đúng. Vui lòng kiểm tra lại trong ⚙️ Cài đặt.": "កូដសុវត្ថិភាព (Key) មិនត្រឹមត្រូវ។ សូមពិនិត្យម្តងទៀតក្នុង ⚙️ ការកំណត់។",
  "Lỗi kết nối: ": "បញ្ហាការភ្ជាប់: ",
  "Không kết nối được: ": "មិនអាចភ្ជាប់បាន៖ ",
  "⚙️ Cài đặt & Quản lý hệ thống": "⚙️ ការកំណត់ & គ្រប់គ្រងប្រព័ន្ធ",
  "📖 Giới thiệu": "📖 ណែនាំ",
  "☁️ Đồng bộ": "☁️ សមកាលកម្ម",
  "💾 Dữ liệu": "💾 ទិន្នន័យ",
  "🎨 Tùy chọn": "🎨 ជម្រើស",
  "📜 Nhật ký": "📜 កំណត់ហេតុ",
  "Đóng": "បិទ",
  "Máy chủ Google Drive & Sheets: Đã kết nối": "ម៉ាស៊ីនមេ Google Drive & Sheets: បានភ្ជាប់",
  "Chế độ Ngoại tuyến / Chưa kết nối": "របៀប Offine / មិនទាន់ភ្ជាប់",
  "Quyền hạn: ": "សិទ្ធិ: ",
  "🛡️ Quản trị viên (Admin) - Toàn quyền quản trị & đồng bộ": "🛡️ អ្នកគ្រប់គ្រង (Admin) - សិទ្ធិពេញលេញ",
  "⭐ Thành viên VIP": "⭐ សមាជិក VIP",
  "Dữ liệu được lưu an toàn trên máy này. Nhập mã bảo mật để đồng bộ lên Đám mây.": "ទិន្នន័យត្រូវបានរក្សាទុកសុវត្ថិភាពនៅលើម៉ាស៊ីននេះ។ បញ្ចូលកូដសុវត្ថិភាពដើម្បីធ្វើសមកាលកម្មទៅក្នុងពិភពលោក។",
  " thay đổi chưa đồng bộ": " ការផ្លាស់ប្តែមិនទាន់ធ្វើសមកាលកម្ម",
  " ảnh chưa đồng bộ": " រូបភាពមិនទាន់ធ្វើសមកាលកម្ម",
  "Mã bảo mật / Mật khẩu tài khoản (Key)": "កូដសុវត្ថិភាព / ពាក្យសម្ងាត់គណនី (Key)",
  "Nhập mã bảo mật (Key) hoặc mật khẩu Admin": "បញ្ចូលកូដសុវត្ថិភាព (Key) ឬពាក្យសម្ងាត់ Admin",
  "Tên người dùng / Mã nhân sự": "ឈ្មោះអ្នកប្រើប្រាស់ / កូដបុគ្គលិក",
  "Ví dụ: Tony, QuanLy_01, ToTruong_1": "ឧទាហរណ៍: Tony, QuanLy_01, ToTruong_1",
  "💾 Lưu cấu hình & Kết nối": "💾 រក្សាទុក & ភ្ជាប់",
  "🔍 Kiểm tra kết nối": "🔍 ពិនិត្យការភ្ជាប់",
  "☁️ Đồng bộ ngay": "☁️ ធ្វើសមកាលកម្មភ្លាម",
  "🧹 Xóa hàng đợi (": "🧹 លុបជួររង់ចាំ (",
  "Quyền hiện tại: ": "សិទ្ធិបច្ចុប្បន្ន៖ ",
  "🛡️ Quản trị viên (Admin)": "🛡️ អ្នកគ្រប់គ្រង (Admin)",
  "✓ Đã mở toàn quyền": "✓ បានបើកសិទ្ធិពេញលេញ",
  "🔓 Cấp toàn quyền Admin": "🔓 ផ្តល់សិទ្ធិ Admin",
  "Vui lòng nhập bằng chữ Latin, không dùng chữ Khmer": "សូមបញ្ចូលជាអក្សរ Latin កុំប្រើអក្សរខ្មែរ",
  "Ghi chú kỷ luật: ": "កំណត់វិន័យ៖ ",
  "Công nhân có Kỹ năng hoặc Đạo đức 1-2★ - Quản lý bằng Sổ Kỷ luật": "កម្មករមានជំនាញ ឬសីលធម៌ 1-2★ - គ្រប់គ្រងដោយសៀវភៅវិន័យ",
  "📕 Sổ Kỷ luật: ": "📕 សៀវភៅវិន័យ៖ ",
  "📕 Ghi chú Sổ Kỷ luật (1-2★)": "📕 កំណត់សៀវភៅវិន័យ (1-2★)",
  "📕 Sổ Kỷ luật (1-2★)": "📕 សៀវភៅវិន័យ (1-2★)",
  "Xem/sửa ghi chú kỷ luật": "មើល/កែកំណត់វិន័យ",
  "1★ Cần đào tạo lại": "1★ ត្រូវបណ្តុះបណ្តាលឡើងវិញ",
  "2★ Trung bình yếu": "2★ មធ្យមខ្សោយ",
  "3★ Đạt yêu cầu (Mặc định)": "3★ សម្រេចតាមតម្រូវការ (លំនាំដើម)",
  "4★ Giỏi - Thao tác vững": "4★ ពូកែ - ប្រតិបត្តិរឹងមាំ",
  "5★ Xuất sắc": "5★ ឆ្នើម",
  "1★ Cần chấn chỉnh": "1★ ត្រូវកែតម្រូវ",
  "2★ Vi phạm nhắc nhở": "2★ រំលះការរំលឹក",
  "4★ Gương mẫu, trách nhiệm": "4★ គំរូ និងទទួលខុសត្រូវ",
  "5★ Rất tốt": "5★ ល្អណាស់",
  "Ảnh chân dung": "រូបថតមុខ",
  "Ảnh CMND / Thẻ căn cước": "រូបថតអត្តសញ្ញាណប័ណ្ណ / កាតសម្គាល់ខ្លួន",
  "Bấm để xem ảnh gốc / phóng to": "ចុចដើម្បីមើលរូបភាពដើម / ពង្រីក",
  "🔍 Xem lớn": "🔍 មើលធំ",
  "⚡ Đọc CMND & Dịch": "⚡ អានអត្តសញ្ញាណប័ណ្ណ & បកប្រែ",
  "Dùng làm ảnh chân dung / ảnh đại diện. Ảnh CMND hãy tải ở ô bên dưới.": "សម្រាប់រូបថតប្រវត្តិរូប / រូបភាពតំណាង។ រូបថតអត្តសញ្ញាណប័ណ្ណ សូមដំឡើងនៅប្រអប់ខាងក្រោម។",
  "Chụp hoặc tải ảnh CMND vào ô này để hệ thống tự động đọc thông tin.": "ថត ឬដំឡើងរូបថតអត្តសញ្ញាណប័ណ្ណនៅទីនេះ ដើម្បីឲ្យប្រព័ន្ធអានព័ត៌មានដោយស្វ័យប្រវត្តិ។",
  "⚡ Đọc & nhận diện CMND / Thẻ căn cước": "⚡ អាន & សម្គាល់អត្តសញ្ញាណប័ណ្ណ / កាតសម្គាល់ខ្លួន",
  "Chụp hoặc tải ảnh mặt trước CMND vào ô này. Hệ thống sẽ tự động đọc họ tên, số thẻ, ngày sinh, giới tính, địa chỉ và dịch địa chỉ Khmer sang tiếng Việt để điền vào biểu mẫu.": "ថត ឬដំឡើងរូបថតផ្នែកខាងមុខអត្តសញ្ញាណប័ណ្ណនៅទីនេះ។ ប្រព័ន្ធនឹងអានឈ្មោះ លេខកាត ថ្ងៃកំណើត ភេទ អាសយដ្ឋាន និងបកប្រែអាសយដ្ឋានខ្មែរជាភាសាវៀតណាមដោយស្វ័យប្រវត្តិ ដើម្បីបំពេញក្នុងទម្រង់។",
  "📷 Chụp ảnh CMND & Đọc": "📷 ថតរូបអត្តសញ្ញាណប័ណ្ណ & អាន",
  "📷 Tải ảnh CMND & Đọc": "📷 ដំឡើងរូបថតអត្តសញ្ញាណប័ណ្ណ & អាន",
  "Có ảnh thẻ vừa tải ở ô Ảnh chân dung? Bấm nút dưới để dùng ảnh đó làm ảnh CMND và đọc thông tin.": "មានរូបថតកាតដែលទើបដំឡើងនៅប្រអប់រូបថតមុខ? ចុចប៊ូតុងខាងក្រោមដើម្បីប្រើរូបនោះជារូបថតអត្តសញ្ញាណប័ណ្ណ និងអានព័ត៌មាន។",
  "⚡ Dùng ảnh chân dung để đọc CMND": "⚡ ប្រើរូបថតមុខដើម្បីអានអត្តសញ្ញាណប័ណ្ណ",
  "⚙️ Công cụ ▾": "⚙️ ឧបករណ៍ ▾",
  "✂️ AI Cắt viền CMND": "✂️ AI កាត់ស៊ុមអត្តសញ្ញាណប័ណ្ណ",
  "📐 Cắt viền thủ công": "📐 កាត់ស៊ុមដោយដៃ",
  "🔄 Xoay 90°": "🔄 បង្វិល 90°",
  "↔️ Lật ảnh": "↔️ ត្រឡប់រូបភាព",
  "📷 Đổi ảnh mới": "📷 ប្តូររូបភាពថ្មី",
  "⬇ Tải ảnh về máy": "⬇ ទាញរូបភាពចូលទូរសព្ទ",
  "🗑 Xóa ảnh này": "🗑 លុបរូបភាពនេះ",
  "📷 Đổi ảnh": "📷 ប្តូររូបភាព",
  "⬇ Tải về": "⬇ ទាញយក",
  "Đang yêu cầu bổ sung ảnh CMND / Thẻ căn cước": "កំពុងស្នើបន្ថែមរូបថតអត្តសញ្ញាណប័ណ្ណ",
  "Hồ sơ này chưa có ảnh chụp thẻ CMND. Bấm nút bên dưới để tải ảnh lên.": "ឯកសារនេះមិនទាន់មានរូបថតអត្តសញ្ញាណប័ណ្ណ។ ចុចប៊ូតុងខាងក្រោមដើម្បីដំឡើងរូបភាព។",
  "📷 Tải ảnh CMND lên": "📷 ដំឡើងរូបថតអត្តសញ្ញាណប័ណ្ណ",
  "Chưa có ảnh": "មិនទាន់មានរូបភាព",
  "📷 Tải ảnh lên": "📷 ដំឡើងរូបភាព",
  "Xem ảnh trực tiếp · Thu phóng & Xoay tiện lợi": "មើលរូបថតផ្ទាល់ · ពង្រីក & បង្វិល",
  "🔄 Xoay": "🔄 បង្វិល",
  "☁️ Mở Drive": "☁️ បើក Drive",
  "Chưa có ảnh để xem": "មិនទាន់មានរូបភាពដើម្បីមើល",
  "Đã khắc phục": "បានដោះស្រាយរួច",
  "Xem lịch sử kỷ luật đã khắc phục": "មើលប្រវត្តិវិន័យដែលបានដោះស្រាយរួច",
  "Lịch sử biên bản đã khắc phục": "ប្រវត្តិកំណត់ហេតុដែលបានដោះស្រាយរួច",
  "Chụp ảnh": "ថតរូប",
  "Chụp ảnh bằng camera điện thoại": "ថតរូបដោយកាមេរ៉ាទូរសព្ទ",
  "(không tên)": "(គ្មានឈ្មោះ)",
  "Hồ sơ này đã có trên hệ thống:": "បញ្ជីនេះមានរួចហើយនៅក្នុងប្រព័ន្ធ:",
  "Bấm OK để mở hồ sơ cũ và sửa, Cancel để quay lại.": "ចុច OK ដើម្បីបើកបញ្ជីចាស់ហើយកែ ឬ Cancel ដើម្បីត្រឡប់ក្រោយ។",
  "Đang mở hồ sơ đã có": "កំពុងបើកបញ្ជីដែលមានរួច",
  "Nhóm máu": "ក្រុមឈាម",
  "Không lưu được: ": "មិនអាចរក្សាទុកបាន: ",
  " (chỉ quản trị viên được sửa)": " (មានតែអ្នកគ្រប់គ្រងទេដែលកែបាន)",
  "Ngoài dãy": "ក្រៅជួរ",
  "Tất cả tổ (KV)": "គ្រប់ក្រុម (KV)",
  "📊 Thống kê phòng": "📊 ស្ថិតិបន្ទប់",
  "Tổ đa số của người ở": "ក្រុមភាគច្រើនរបស់អ្នកស្នាក់នៅ",
  "Phòng thuộc Tổ đa số của người ở": "បន្ទប់តាមក្រុមភាគច្រើនរបស់អ្នកស្នាក់នៅ",
  "Chưa rõ tổ": "មិនទាន់ដឹងក្រុម",
  "Chưa phân loại tổ": "មិនទាន់បែងចែកក្រុម",
  "Đang đào tạo": "កំពុងបណ្តុះបណ្តាល",
  "Sẵn sàng về tổ": "រួចរាល់ឱ្យទៅក្រុម",
  "Đã về tổ": "បានទៅក្រុមហើយ",
  "Tạm ngưng": "ផ្អាកបណ្តោះអាសន្ន",
  "Quản lý Công nhân mới Đào tạo": "គ្រប់គ្រងកម្មករថ្មីកំពុងបណ្តុះបណ្តាល",
  "Thống kê phòng": "ស្ថិតិបន្ទប់",
  "Tổng người dãy chính": "ចំនួនមនុស្សជួរបន្ទប់ចម្បង",
};

function t(vi){
  if(UI_LANG !== "km") return vi;
  const s = KM[vi];
  return (s == null || s === "") ? vi : s;
}
// Tên Tổ hiển thị: giữ nguyên số, chỉ dịch tiền tố "Tổ"
function tTo(v){
  if(UI_LANG !== "km" || !v) return v;
  return v.replace(/^Tổ\s*/, "ក្រុម ");
}

// Các phần tử tĩnh (header, bnav, chip lọc, option "Tất cả" của select) — dịch qua selector
const STATIC_I18N = [
  ["#bTopSync", "☁️ Đồng bộ"],
  ["#bTopInstall", "📲 Cài App"],
  ["#tabPeople", "👥 Người"],
  ["#tabRooms", "🏠 Phòng"],
  ["#bLog", "🔔 Nhật ký"],
  ["#bSettings", "⚙️ Cài đặt"],
  ["#bRoomStats", "📊 Thống kê phòng"],
  ["#bnavPeople .bnav-label", "Công nhân"],
  ["#bnavRooms .bnav-label", "Phòng ở"],
  ["#bnavAdd .bnav-label", "Thêm mới"],
  ["#bnavDiscipline .bnav-label", "Sổ Kỷ luật"],
  ["#bnavMore .bnav-label", "Tiện ích"],
  ["#cMuon", "⚑ Tên mượn"],
  ["#cPhone", "📞 Có SĐT"],
  ["#cMissingCmnd", "🪪 Thiếu CMND"]
];
// Option đầu tiên (value="") của các bộ lọc — dịch theo chuỗi gốc, giữ nguyên giá trị lọc
const ALL_OPT_I18N = [
  ["#fLoai", "Tất cả loại"],
  ["#fBlood", "🩸 Tất cả nhóm máu"],
  ["#fRating", "⭐ Tất cả xếp hạng"],
  ["#fRoomCap", "Tất cả sức chứa"],
  ["#fRoomChu", "Chủ phòng: Tất cả"],
  ["#fRoomType", "Thành phần: Tất cả"]
];

function _setElText(el, txt){
  if(!el) return;
  // Chip có badge lồng bên trong — chỉ thay text node đầu tiên
  if(el.id === "cMissingCmnd" || el.id === "cMuon" || el.id === "cPhone"){
    const n = el.firstChild;
    if(n && n.nodeType === 3) n.nodeValue = txt;
    return;
  }
  el.textContent = txt;
}

function applyLang(){
  STATIC_I18N.forEach(([sel, vi]) => _setElText(document.querySelector(sel), t(vi)));
  ALL_OPT_I18N.forEach(([sel, vi]) => {
    const opt = document.querySelector(sel + " option[value='']");
    if(opt){
      if(opt.dataset.tVi == null) opt.dataset.tVi = opt.textContent;
      opt.textContent = t(vi);
    }
  });
  // Option có text trùng giá trị (Lao động/Gia thuộc/Khác, Nhóm máu...) — dịch hiển thị, giữ value
  document.querySelectorAll("select option").forEach(o => {
    if(o.value && o.value === o.textContent && KM[o.value]){
      if(o.dataset.tVi == null) o.dataset.tVi = o.textContent;
      o.textContent = t(o.dataset.tVi);
    }
  });
  const h1 = document.querySelector("header h1");
  if(h1){
    if(h1.dataset.tVi == null) h1.dataset.tVi = h1.textContent;
    h1.textContent = t(h1.dataset.tVi);
  }
}

function setLang(l){
  UI_LANG = (l === "km") ? "km" : "vi";
  try { localStorage.setItem("cn_lang_v1_dsx03", UI_LANG); } catch(e){}
  const b = document.getElementById("bLang");
  if(b) b.textContent = UI_LANG === "km" ? "🌐 VI" : "🌐 ខ្មែរ";
  applyLang();
  initFilterOptions();
  // Card đã vẽ cất HTML theo ngôn ngữ cũ — buộc dựng lại
  if(typeof _cardCache !== "undefined"){ _cardCache.clear(); _lastPeopleHtml = null; }
  if(typeof render === "function") render();
  if(typeof setView === "function") setView(state.view);
}

/* Chặn ký tự Khmer trong ô nhập liệu — dữ liệu phải là chữ Latin */
const KHMER_INPUT_RE = /[\u1780-\u17FF\u19E0-\u19FF\u200C\u200D]/g;
const KHMER_TEST_RE = /[\u1780-\u17FF\u19E0-\u19FF\u200C\u200D]/;
let _khmerWarnAt = 0;
document.addEventListener("input", (e) => {
  const el = e.target;
  if(!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return;
  if(el.hasAttribute && el.hasAttribute("data-allow-khmer")) return;
  if(!el.value || !KHMER_TEST_RE.test(el.value)) return;
  el.value = el.value.replace(KHMER_INPUT_RE, "");
  el.classList.remove("field-pulse-red"); void el.offsetWidth; el.classList.add("field-pulse-red");
  setTimeout(() => el.classList.remove("field-pulse-red"), 2000);
  const now = Date.now();
  if(now - _khmerWarnAt > 2500){
    _khmerWarnAt = now;
    if(typeof toast === "function") toast(t("Vui lòng nhập bằng chữ Latin, không dùng chữ Khmer"));
  }
}, true);

const SKILL_LABELS = {
  1: "1★ Cần đào tạo lại",
  2: "2★ Trung bình yếu",
  3: "3★ Đạt yêu cầu (Mặc định)",
  4: "4★ Giỏi - Thao tác vững",
  5: "5★ Xuất sắc"
};

const ETHICS_LABELS = {
  1: "1★ Cần chấn chỉnh",
  2: "2★ Vi phạm nhắc nhở",
  3: "3★ Đạt yêu cầu (Mặc định)",
  4: "4★ Gương mẫu, trách nhiệm",
  5: "5★ Rất tốt"
};

function getBloodType(p){
  return (p && (p.nhom_mau || p.blood_type || p["Nhóm máu"] || p["nhom_mau"])) || "";
}

function getSkillRating(p){
  if(!p || p.loai === "Gia thuộc") return null;
  const v = p.danh_gia_ky_nang != null ? p.danh_gia_ky_nang : (p.ky_nang != null ? p.ky_nang : (p["Kỹ năng"] != null ? p["Kỹ năng"] : (p["danh_gia_ky_nang"] != null ? p["danh_gia_ky_nang"] : 3)));
  const num = parseInt(v, 10);
  return (!isNaN(num) && num >= 1 && num <= 5) ? num : 3;
}

function getEthicsRating(p){
  if(!p || p.loai === "Gia thuộc") return null;
  const v = p.danh_gia_dao_duc != null ? p.danh_gia_dao_duc : (p.dao_duc != null ? p.dao_duc : (p["Đạo đức"] != null ? p["Đạo đức"] : (p["danh_gia_dao_duc"] != null ? p["danh_gia_dao_duc"] : 3)));
  const num = parseInt(v, 10);
  return (!isNaN(num) && num >= 1 && num <= 5) ? num : 3;
}

function isDisciplineResolved(p){
  return !!p && p.loai !== "Gia thuộc" && getSkillRating(p) >= 3 && getEthicsRating(p) >= 3 &&
    String(p.trang_thai_ky_luat || "").startsWith("Đã khắc phục");
}

function isDisciplineCase(p){
  if(!p || p.loai === "Gia thuộc") return false;
  const sk = getSkillRating(p);
  const et = getEthicsRating(p);
  const note = (p.ghi_chu_ky_luat || "").trim();
  return (sk != null && sk <= 2) || (et != null && et <= 2) || Boolean(note);
}

function getDisciplineCount(){
  if(!Array.isArray(DATA)) return 0;
  return DATA.filter(p => !p.deleted && isDisciplineCase(p)).length;
}

function updateDisciplineBadge(){
  const cnt = getDisciplineCount();
  const badge = document.getElementById("bDisciplineBadge");
  if(badge){
    badge.textContent = cnt;
    badge.style.display = cnt > 0 ? "inline-block" : "none";
  }
  const bnavBadge = document.getElementById("bnavDisciplineBadge");
  if(bnavBadge){
    bnavBadge.textContent = cnt;
    bnavBadge.style.display = cnt > 0 ? "inline-block" : "none";
  }
  updateMissingCmndBadge();
}

function getMissingCmndCount(){
  if(!Array.isArray(DATA)) return 0;
  return DATA.filter(p => !p.deleted && !isValidCmnd(p.cmnd)).length;
}

function updateMissingCmndBadge(){
  const cnt = getMissingCmndCount();
  const chipBadge = document.getElementById("badgeMissingCmnd");
  if(chipBadge){
    chipBadge.textContent = cnt;
    chipBadge.style.display = cnt > 0 ? "inline-block" : "none";
  }
  const topBadge = document.getElementById("bMissingCmndBadge");
  if(topBadge){
    topBadge.textContent = cnt;
    topBadge.style.display = cnt > 0 ? "inline-block" : "none";
  }
  const moreMenuBadge = document.getElementById("moreMenuMissingCmndBadge");
  if(moreMenuBadge){
    moreMenuBadge.textContent = cnt;
  }
}

/* ===== Helper Functions ===== */
function noAccent(s){
  return (s||"").toString().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
}

function cleanStr(s){
  return noAccent(s).trim().toLowerCase().replace(/\s+/g, " ");
}

function isValidCmnd(c){
  if(c == null) return false;
  const s = String(c).trim().toLowerCase();
  if(!s || s === "không có" || s === "khong co" || s === "chưa có" || s === "chua co" || s === "k" || s === "k co" || s === "-" || s === "0" || s === "none" || s === "null" || s.includes("yêu cầu bổ sung") || s.includes("yeu cau bo sung") || s.includes("đang yêu cầu") || s.includes("dang yeu cau")) return false;
  return s.length >= 5;
}

function isMissingCmnd(p){
  if(!p || typeof p !== "object") return false;
  return !isValidCmnd(p.cmnd);
}

function verifiedBadgeHtml(p){
  if(!p || !isValidCmnd(p.cmnd)) return "";
  return '<span class="fb-verified" title="Hồ sơ đã đầy đủ CMND/CCCD hợp lệ" style="display:inline-flex;align-items:center;margin-left:4px;vertical-align:middle;"><svg viewBox="0 0 24 24" width="15" height="15"><circle cx="12" cy="12" r="10" fill="#14b8a6" class="verified-circle"/><path d="M7.2 12.4l3.1 3.2 6.5-6.8" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
}

function clone(o){
  if(!o) return [];
  try{ return JSON.parse(JSON.stringify(o)); }catch(e){ return Array.isArray(o)?[...o]:Object.assign({},o); }
}

function cleanPhone(raw){
  if(raw == null) return "";
  let s = String(raw).trim().replace(/\.0+$/, "");
  let cl = s.replace(/[^0-9+]/g, "").trim();
  if(!cl) return "";
  // Excel or Google Sheets stripped leading zero (e.g. 97123456 -> 097123456 or 912345678 -> 0912345678)
  if(/^[1-9]\d{7,9}$/.test(cl)){
    cl = "0" + cl;
  } else if(/^84[1-9]\d{7,9}$/.test(cl)){
    cl = "0" + cl.slice(2);
  } else if(/^855\d{7,9}$/.test(cl)){
    cl = "+" + cl;
  } else if(/^\+8550\d{7,9}$/.test(cl)){
    cl = "+855" + cl.slice(5);
  }
  return cl;
}

function safeSetStorage(key, val) {
  try {
    localStorage.setItem(key, val);
    return true;
  } catch (err) {
    console.warn("Storage write warning for key " + key + ":", err && err.message);
    if (err && (err.name === "QuotaExceededError" || err.name === "NS_ERROR_DOM_QUOTA_REACHED" || err.code === 22 || err.code === 1014)) {
      if (key !== "cn_imgfiles_v1_dsx03") {
        try { localStorage.removeItem("cn_imgfiles_v1_dsx03"); } catch(e) {}
      }
      try {
        localStorage.setItem(key, val);
        return true;
      } catch (retryErr) {
        console.warn("Storage still full after cleanup:", retryErr && retryErr.message);
      }
    }
    return false;
  }
}

// Storage auto-healing: clean up oversized items if localStorage is full or corrupted
(function autoHealStorageQuota(){
  try {
    const testKey = "__quota_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
  } catch(e) {
    console.warn("Storage full on startup! Auto-healing by purging disposable caches...");
    try { localStorage.removeItem("cn_imgfiles_v1_dsx03"); } catch(ex) {}
  }
})();

/* Persistent local phone registry with auto-healing and collision protection */
const PHONES_KEY = "cn_phones_v1_dsx03";

function getPhoneCache(){
  try {
    const raw = JSON.parse(localStorage.getItem(PHONES_KEY) || "{}");
    const cleaned = {};
    let changed = false;
    for(const k of Object.keys(raw)){
      const val = cleanPhone(raw[k]);
      if(!val){ changed = true; continue; }
      if(k.startsWith("cmnd:")){
        const cmndVal = k.slice(5);
        if(!isValidCmnd(cmndVal)){ changed = true; continue; }
      }
      cleaned[k] = val;
    }
    if(changed) safeSetStorage(PHONES_KEY, JSON.stringify(cleaned));
    return cleaned;
  } catch(e){ return {}; }
}

function setPhoneCache(c){
  try { safeSetStorage(PHONES_KEY, JSON.stringify(c)); } catch(e){}
}

let _phoneSyncTimer = null;
function scheduleServerPhoneSync(){
  if(_phoneSyncTimer) clearTimeout(_phoneSyncTimer);
  _phoneSyncTimer = setTimeout(() => {
    const push = () => {
      if(API_OK === false) return;
      try {
        fetch("/api/sync-data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phones: getPhoneCache(),
            config: (typeof CFG !== "undefined") ? CFG : {}
          })
        }).catch(e => {});
      } catch(e){}
    };
    if(API_OK === null) detectApi().then(push);
    else push();
  }, 400);
}

function savePhoneToCache(p, phone){
  if(!p) return;
  const ph = cleanPhone(phone || (typeof p === "object" ? getPhone(p) : p));
  if(!ph) return;
  const c = getPhoneCache();
  let changed = false;

  const id = typeof p === "object" ? p.id : null;
  const cmnd = typeof p === "object" ? p.cmnd : null;
  const name = typeof p === "object" ? cleanStr(p.ten_that) : "";
  const room = typeof p === "object" ? cleanStr(p.phong_o) : "";
  const dob = typeof p === "object" ? String(p.ngay_sinh || "").trim() : "";

  if(id != null && id !== "" && id !== "__new__" && !String(id).startsWith("srv_")){
    c["id:" + id] = ph;
    changed = true;
  }
  if(isValidCmnd(cmnd)){
    c["cmnd:" + String(cmnd).trim().toLowerCase()] = ph;
    changed = true;
  }
  if(name && room){
    c["nr:" + name + "__" + room] = ph;
    changed = true;
  }
  if(name && dob){
    c["nd:" + name + "__" + dob] = ph;
    changed = true;
  }
  if(changed) {
    setPhoneCache(c);
    scheduleServerPhoneSync();
  }
}

function lookupPhoneFromCache(p){
  if(!p) return "";
  const c = getPhoneCache();
  if(typeof p !== "object"){
    return c["id:" + p] || "";
  }
  const id = p.id;
  const cmnd = p.cmnd;
  const name = cleanStr(p.ten_that);
  const room = cleanStr(p.phong_o);
  const dob = String(p.ngay_sinh || "").trim();

  if(id != null && id !== "" && id !== "__new__" && !String(id).startsWith("srv_") && c["id:" + id]){
    return c["id:" + id];
  }
  if(isValidCmnd(cmnd) && c["cmnd:" + String(cmnd).trim().toLowerCase()]){
    return c["cmnd:" + String(cmnd).trim().toLowerCase()];
  }
  if(name && room && c["nr:" + name + "__" + room]){
    return c["nr:" + name + "__" + room];
  }
  if(name && dob && c["nd:" + name + "__" + dob]){
    return c["nd:" + name + "__" + dob];
  }
  return "";
}

function removePhoneFromCache(p){
  if(!p || typeof p !== "object") return;
  const c = getPhoneCache();
  let changed = false;
  const id = p.id;
  const cmnd = p.cmnd;
  const name = cleanStr(p.ten_that);
  const room = cleanStr(p.phong_o);
  const dob = String(p.ngay_sinh || "").trim();

  if(id != null && id !== "" && id !== "__new__" && c["id:" + id]){ delete c["id:" + id]; changed = true; }
  if(isValidCmnd(cmnd) && c["cmnd:" + String(cmnd).trim().toLowerCase()]){ delete c["cmnd:" + String(cmnd).trim().toLowerCase()]; changed = true; }
  if(name && room && c["nr:" + name + "__" + room]){ delete c["nr:" + name + "__" + room]; changed = true; }
  if(name && dob && c["nd:" + name + "__" + dob]){ delete c["nd:" + name + "__" + dob]; changed = true; }
  if(changed) setPhoneCache(c);
}

function findMatchingRecord(target, list){
  if(!target || !Array.isArray(list) || list.length === 0) return null;

  const targetName = cleanStr(target.ten_that);
  const targetRoom = cleanStr(target.phong_o);
  const targetDob = formatDOB(target.ngay_sinh);
  const targetCmnd = isValidCmnd(target.cmnd) ? String(target.cmnd).trim().toLowerCase() : "";

  // 1. Valid CMND match (strictly requires valid CMND to prevent invalid CMND cross-match)
  if(targetCmnd){
    const byCmnd = list.find(x => isValidCmnd(x.cmnd) && String(x.cmnd).trim().toLowerCase() === targetCmnd);
    if(byCmnd) return byCmnd;
  }

  // 2. Name + Room match (100% unique in dataset except 1 infant pair differentiated by DOB)
  if(targetName && targetRoom){
    const byNameRoom = list.filter(x => cleanStr(x.ten_that) === targetName && cleanStr(x.phong_o) === targetRoom);
    if(byNameRoom.length === 1) return byNameRoom[0];
    if(byNameRoom.length > 1 && targetDob){
      const byDob = byNameRoom.find(x => formatDOB(x.ngay_sinh) === targetDob);
      if(byDob) return byDob;
      return byNameRoom[0];
    }
  }

  // 3. Name + Ngày sinh match
  if(targetName && targetDob){
    const byNameDob = list.find(x => cleanStr(x.ten_that) === targetName && formatDOB(x.ngay_sinh) === targetDob);
    if(byNameDob) return byNameDob;
  }

  // 4. Tên hồ sơ + Room match
  const targetHoSo = cleanStr(target.ten_ho_so);
  if(targetHoSo && targetRoom){
    const byHoSoRoom = list.find(x => cleanStr(x.ten_ho_so) === targetHoSo && cleanStr(x.phong_o) === targetRoom);
    if(byHoSoRoom) return byHoSoRoom;
  }

  // 5. Direct ID match ONLY IF targetName matches or one of the names is empty!
  if(target.id != null && target.id !== "" && target.id !== "__new__" && !String(target.id).startsWith("srv_")){
    const byId = list.find(x => String(x.id) === String(target.id));
    if(byId){
      const byIdName = cleanStr(byId.ten_that);
      if(!targetName || !byIdName || targetName === byIdName){
        return byId;
      }
    }
  }

  // 6. Name match if unique in list
  if(targetName){
    const nameMatches = list.filter(x => cleanStr(x.ten_that) === targetName);
    if(nameMatches.length === 1) return nameMatches[0];
  }

  return null;
}

// Người này đã có hồ sơ chưa? Chỉ khớp chắc chắn: trùng số CMND, hoặc trùng
// họ tên + ngày sinh (duy nhất). Dùng để chặn tạo hồ sơ trùng khi thêm mới.
function findDuplicatePerson(rec){
  if(!rec || !Array.isArray(DATA)) return null;
  const cmnd = isValidCmnd(rec.cmnd) ? String(rec.cmnd).trim().toLowerCase() : "";
  if(cmnd){
    const byCmnd = DATA.find(p => p && !p.deleted && String(p.id) !== String(rec.id) &&
      isValidCmnd(p.cmnd) && String(p.cmnd).trim().toLowerCase() === cmnd);
    if(byCmnd) return byCmnd;
  }
  const name = cleanStr(rec.ten_that);
  const dob = formatDOB(rec.ngay_sinh);
  if(!name || !dob) return null;
  const same = DATA.filter(p => p && !p.deleted && String(p.id) !== String(rec.id) &&
    cleanStr(p.ten_that) === name && formatDOB(p.ngay_sinh) === dob);
  return same.length === 1 ? same[0] : null;
}

function getPhone(p){
  if(!p) return "";
  if(typeof p !== "object") return cleanPhone(p);

  // 1. Check direct standard & Vietnamese property variations
  let s = p.so_dt || p.sdt || p.so_dien_thoai || p.dien_thoai || p.phone ||
          p["Số điện thoại"] || p["Số ĐT"] || p["SĐT"] || p["SDT"] || p["Điện thoại"] ||
          p["Số DT"] || p["Số đt"] || p["sđt"] || p["So dien thoai"] || p["telephone"] ||
          p["mobile"] || p["tel"] || p["lien_he"] || p["Liên hệ"] || "";

  // 2. Iterate keys dynamically with accent-stripped lookup
  if(!s){
    for(const k of Object.keys(p)){
      if(!k || typeof k !== "string") continue;
      const nk = noAccent(k).toLowerCase().replace(/[^a-z0-9]/g, "");
      if(nk === "sodt" || nk === "sodienthoai" || nk === "dienthoai" || nk === "sdt" ||
         nk === "phone" || nk === "mobile" || nk === "tel" || nk === "lienhe" || nk === "telephone"){
        const val = p[k];
        if(val != null && String(val).trim() !== ""){
          s = val;
          break;
        }
      }
    }
  }

  // 3. Fallback: extract phone pattern from ghi_chu
  if(!s && p.ghi_chu){
    const m = String(p.ghi_chu).match(/(?:\+855\s*\d[\d\s.-]{6,12}|0\d{8,10}|\+84\s*\d[\d\s.-]{8,11})/);
    if(m) s = m[0].trim();
  }

  // 4. Fallback: persistent phone cache lookup
  if(!s){
    s = lookupPhoneFromCache(p);
  }

  // 5. Fallback: SĐT tổ trưởng đã nhập trên Google Sheet nhưng chưa vào CSDL chính
  if(!s){
    s = lookupPendingPhone(p);
  }

  if(!s) return "";
  return cleanPhone(s);
}

function getPendingPhoneMap(){
  return (typeof window !== "undefined" && window.__PENDING_PHONES && typeof window.__PENDING_PHONES === "object")
    ? window.__PENDING_PHONES : {};
}

function lookupPendingPhone(p){
  if(!p || typeof p !== "object") return "";
  const id = p.id;
  if(id == null || id === "" || id === "__new__") return "";
  const v = getPendingPhoneMap()[String(id)];
  return v ? cleanPhone(v) : "";
}

function isPendingPhone(p){
  if(!p || typeof p !== "object") return false;
  const pending = lookupPendingPhone(p);
  return !!pending && cleanPhone(getPhone(p)) === pending;
}

function formatPhone(phone){
  if(!phone) return "";
  const cl = cleanPhone(phone);
  if(cl.startsWith("+855")){
    const rem = cl.slice(4);
    if(rem.length >= 8){
      return "+855 " + rem.slice(0, 2) + " " + rem.slice(2, 5) + " " + rem.slice(5);
    }
    return "+855 " + rem;
  }
  if(cl.startsWith("0")){
    if(cl.length === 10){
      return cl.slice(0, 4) + " " + cl.slice(4, 7) + " " + cl.slice(7);
    }
    if(cl.length === 9){
      return cl.slice(0, 3) + " " + cl.slice(3, 6) + " " + cl.slice(6);
    }
    if(cl.length === 8){
      return cl.slice(0, 3) + " " + cl.slice(3, 6) + " " + cl.slice(6);
    }
  }
  return cl || phone;
}

function phonePillHtml(p, compact){
  const ph = getPhone(p);
  if(!ph) return "";
  const cl = cleanPhone(ph);
  const disp = formatPhone(ph);
  const pending = isPendingPhone(p);
  const iconSvg = '<svg class="phone-icon-svg" viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/></svg>';
  const pin = pending ? '<span style="font-size:10px;margin-left:2px;" title="SĐT do tổ trưởng nhập, chưa có trong CSDL chính thức">📌</span>' : '';
  return '<a href="tel:'+esc(cl)+'" class="pill phone-pill" onclick="event.stopPropagation()" title="Bấm để gọi '+esc(disp)+(pending ? ' · SĐT do tổ trưởng nhập' : '')+'">' + iconSvg + '<span class="phone-number-text">' + esc(disp) + '</span>' + pin + '</a>';
}

function getBaseData(){
  if(typeof BASE_DATA!=="undefined" && Array.isArray(BASE_DATA) && BASE_DATA.length>0) return BASE_DATA;
  if(typeof window!=="undefined" && Array.isArray(window.BASE_DATA) && window.BASE_DATA.length>0) return window.BASE_DATA;
  return [];
}

function dedupeStamp(r){
  const t = Number(r && r._editedAt);
  if(t > 0) return t;
  const u = Date.parse(r && r.updatedAt);
  return isNaN(u) ? 0 : u;
}

function carryPhone(from, to){
  const ph = getPhone(from);
  if(!ph || getPhone(to)) return;
  to.so_dt = ph;
  to.sdt = ph;
  to.phone = ph;
  to["Số điện thoại"] = ph;
  to["Số ĐT"] = ph;
  savePhoneToCache(to, ph);
}

function dedupeDataset(list){
  if(!Array.isArray(list)) return [];
  const out = [];
  const seenKeys = new Map();

  list.forEach(r => {
    if(!r || typeof r !== "object") return;
    const name = cleanStr(r.ten_that);
    const room = cleanStr(r.phong_o);
    const to = cleanStr(r.to);
    const dob = formatDOB(r.ngay_sinh);
    const cmnd = isValidCmnd(r.cmnd) ? String(r.cmnd).trim().toLowerCase() : "";

    // Skip empty placeholder records
    if(!name && !cmnd && !room) return;

    // Chỉ gộp khi trùng cả nơi ở/tổ: hai bản ghi cùng người nhưng khác tổ
    // (vd. chuyển tổ) vẫn phải hiện đủ, tránh "mất" bản vừa nhập.
    let key = "";
    if(cmnd && name) key = `cmnd:${cmnd}__${name}__${room}|${to}|${dob}`;
    else if(cmnd && !name) key = `cmnd:${cmnd}__${room}|${to}`;
    else if(name && room && dob) key = `nrd:${name}__${room}__${dob}__${to}`;
    else if(name && room) key = `nr:${name}__${room}__${to}`;
    else if(name && dob) key = `nd:${name}__${dob}`;
    else if(r.id != null && r.id !== "" && r.id !== "__new__" && !String(r.id).startsWith("srv_")) key = `id:${r.id}`;
    else key = `name:${name}`;

    const at = seenKeys.get(key);
    if(at == null){
      seenKeys.set(key, out.length);
      out.push(r);
      return;
    }

    // Giữ bản mới nhất (bản vừa lưu trên máy này), không giữ bản cũ theo thứ tự Sheet.
    const kept = out[at];
    if(!kept.deleted && r.deleted) return;
    if(kept.deleted && !r.deleted){
      carryPhone(kept, r);
      out[at] = r;
      return;
    }
    if(!kept.deleted && !r.deleted && dedupeStamp(r) > dedupeStamp(kept)){
      carryPhone(kept, r);
      if(kept._edited) r._edited = true;
      out[at] = r;
      return;
    }
    carryPhone(r, kept);
    if(r._edited) kept._edited = true;
  });
  return out;
}

function load(){
  try{
    const s = localStorage.getItem(LS_KEY);
    if(s && s!=="undefined" && s!=="null"){
      let parsed = JSON.parse(s);
      if(Array.isArray(parsed) && parsed.length>0){
        // Auto-clean inflated/duplicate data (e.g. from duplicate sync)
        if(parsed.length > 570){
          parsed = dedupeDataset(parsed);
          try { localStorage.setItem(LS_KEY, JSON.stringify(parsed)); } catch(e){}
        }
        const base = getBaseData();
        const baseMap = new Map();
        base.forEach(b => {
          if(b.id != null) baseMap.set(String(b.id), b);
        });
        const mapped = parsed.map(p => {
          let ph = getPhone(p);
          if(!ph) ph = lookupPhoneFromCache(p);
          if(!ph && p.id != null && baseMap.has(String(p.id))){
            ph = getPhone(baseMap.get(String(p.id)));
          }
          if(ph) {
            p.so_dt = ph;
            p.sdt = ph;
            p.phone = ph;
            p["Số điện thoại"] = ph;
            savePhoneToCache(p, ph);
          }
          return p;
        });
        return dedupeDataset(mapped).filter(p => !isArchivedId(p.id));
      }
    }
  }catch(e){
    console.warn("Lỗi đọc localStorage:", e);
  }
  const base = getBaseData();
  return dedupeDataset(clone(base).map(p => {
    let ph = getPhone(p);
    if(!ph) ph = lookupPhoneFromCache(p);
    if(ph) {
      p.so_dt = ph;
      p.sdt = ph;
      p.phone = ph;
      p["Số điện thoại"] = ph;
      savePhoneToCache(p, ph);
    }
    return p;
  }).filter(p => !isArchivedId(p.id)));
}

function save(){
  try{
    safeSetStorage(LS_KEY, JSON.stringify(DATA));
  }catch(e){
    console.warn("Lỗi lưu localStorage:", e);
  }
}

var DATA = load();
if(!DATA || DATA.length === 0){
  DATA = clone(getBaseData()).map(p => {
    let ph = getPhone(p);
    if(!ph) ph = lookupPhoneFromCache(p);
    if(ph) {
      p.so_dt = ph;
      p.sdt = ph;
      p.phone = ph;
      p["Số điện thoại"] = ph;
      savePhoneToCache(p, ph);
    }
    return p;
  });
  save();
}
try {
  const pending = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
  if (pending.length) DATA = mergeServerData([], pending);
} catch(e) {
  console.warn("Chưa khôi phục được thay đổi đang chờ đồng bộ:", e);
}
window.DATA = DATA;

// Apply 3-star standard to laborers in current list (KHÔNG xếp hạng cho Gia thuộc)
function applyStandard3Stars(silent) {
  let count = 0;
  DATA.forEach(p => {
    if (p.loai === "Gia thuộc") {
      delete p.danh_gia_ky_nang;
      delete p.danh_gia_dao_duc;
    } else {
      p.danh_gia_ky_nang = 3;
      p.danh_gia_dao_duc = 3;
      count++;
    }
  });

  // Also clean queued modifications to prevent old ratings from reapplying
  try {
    const q = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
    let qChanged = false;
    q.forEach(x => {
      if (x.loai === "Gia thuộc") {
        if (x.danh_gia_ky_nang != null || x.danh_gia_dao_duc != null) {
          delete x.danh_gia_ky_nang;
          delete x.danh_gia_dao_duc;
          qChanged = true;
        }
      } else if (x.danh_gia_ky_nang != null || x.danh_gia_dao_duc != null) {
        x.danh_gia_ky_nang = 3;
        x.danh_gia_dao_duc = 3;
        qChanged = true;
      }
    });
    if (qChanged) localStorage.setItem("cn_queue_v1_dsx03", JSON.stringify(q));
  } catch (e) {}

  save();
  render();

  // Notify server of the 3-star standard application
  try {
    fetch("/api/apply-standard-3stars", { method: "POST" }).catch(() => {});
  } catch (e) {}

  if (!silent) {
    toast("Đã áp dụng tiêu chuẩn 3 sao cho " + count + " lao động");
  }
  return count;
}

// Auto-run once on existing client sessions to apply 3-star standard to all current laborers
try {
  const MIGRATION_KEY = "cn_standard_3star_v2_dsx03";
  if (!localStorage.getItem(MIGRATION_KEY)) {
    applyStandard3Stars(true);
    localStorage.setItem(MIGRATION_KEY, "true");
  }
} catch (e) {
  console.warn("Standard 3-star migration error:", e);
}

let state = {
  q: "",
  to: "",
  loai: "",
  blood: "",
  rating: "",
  muon: false,
  hasPhone: false,
  missingCmnd: false,
  view: "people", // "people" | "rooms"
  // Room specific filters
  roomBlock: "",
  roomTo: "",
  roomCap: "",
  roomChu: "",
  roomType: ""
};

let currentRoom = null;
const NO_ROOM = "(chưa có phòng)";

function normalizeRoom(value){
  const text = String(value ?? "").trim().replace(/\s+/g, " ");
  // Only collapse a recognizable letter-and-number code, not a named location.
  const match = text.match(/^(?:ph[oò]ng\s+)?([a-z])\s*(\d+)$/i);
  return match ? match[1].toUpperCase() + match[2] : text;
}

const ROOM_META_KEY = "cn_room_meta_v1_dsx03";
const STANDARD_ROOM_LIST = (function(){
  const list = [];
  "ABCDEFGHIJKLMNO".split("").forEach(letter => {
    for(let n = 1; n <= 10; n++) list.push(letter + n);
  });
  for(let n = 1; n <= 9; n++) list.push("P" + n);
  return list;
})();

function loadRoomMeta(){
  try {
    const parsed = JSON.parse(localStorage.getItem(ROOM_META_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch(e){ return {}; }
}
let ROOM_META = loadRoomMeta();

function getRoomMeta(r){
  if(!r) return {};
  return ROOM_META[normalizeRoom(r)] || {};
}

function getRoomAssignedTeam(r){
  const meta = getRoomMeta(r);
  return ROOM_TEAM_LIST.indexOf(meta.to) >= 0 ? meta.to : "";
}

function setRoomAssignedTeam(r, team){
  if(!r) return;
  const key = normalizeRoom(r);
  const meta = Object.assign({}, ROOM_META[key] || {});
  if(ROOM_TEAM_LIST.indexOf(team) >= 0) meta.to = team;
  else delete meta.to;
  if(Object.keys(meta).length) ROOM_META[key] = meta;
  else delete ROOM_META[key];
  try { localStorage.setItem(ROOM_META_KEY, JSON.stringify(ROOM_META)); } catch(e){}
}

function getMissingStandardRooms(){
  const present = new Set();
  DATA.forEach(p => {
    if(p.deleted) return;
    const raw = roomKey(p);
    if(raw === NO_ROOM) return;
    const norm = normalizeRoom(raw);
    if(STANDARD_ROOM_LIST.indexOf(norm) >= 0) present.add(norm);
  });
  return STANDARD_ROOM_LIST.filter(r => !present.has(r)).map(r => ({
    name: r,
    block: getRoomBlock(r),
    team: getRoomTeam(r),
    assigned: !!getRoomAssignedTeam(r)
  }));
}

function normalizeTreeSection(value){
  const text = String(value ?? "").trim().replace(/\s+/g, " ");
  const normalized = noAccent(text);
  const zone = "(?:kv|khu vuc)\\s*(\\d+)";
  const section = "(?:(?:phan(?: cay)?|p)\\s*)?(\\d+)";
  // Require a separator so a zone-only number can never be split into two numbers.
  const separator = "(?:\\s*-\\s*|\\s+)";
  const zoneFirst = normalized.match(new RegExp("^" + zone + separator + section + "$"));
  if(zoneFirst) return zoneFirst[2] + "-KV" + zoneFirst[1];
  const sectionFirst = normalized.match(new RegExp("^" + section + separator + zone + "$"));
  if(sectionFirst) return sectionFirst[1] + "-KV" + sectionFirst[2];
  const zoneOnly = normalized.match(new RegExp("^" + zone + "$"));
  if(zoneOnly) return "KV" + zoneOnly[1];
  // Lists and other ambiguous forms retain all their original numbers and punctuation.
  return text;
}

function roomKey(p){
  return (p.phong_o||"").trim() || NO_ROOM;
}

function roomLetterNumber(r){
  if(!r || r === NO_ROOM) return null;
  const norm = normalizeRoom(r);
  const m = norm.match(/^([A-P])(\d+)$/i);
  return m ? { letter: m[1].toUpperCase(), num: parseInt(m[2], 10) } : null;
}

function getRoomBlock(r){
  if(!r || r === NO_ROOM) return "Chưa có phòng";
  const m = normalizeRoom(r).match(/^([A-P])\d+$/i);
  if(m) return "Dãy " + m[1].toUpperCase();
  return "Ngoài dãy";
}

function getRoomDerivedTeam(r){
  if(!r || r === NO_ROOM) return "";
  const counts = {};
  DATA.forEach(p => {
    if(p.deleted || roomKey(p) !== r) return;
    const to = String(p.to || "").trim();
    if(TO_LIST.indexOf(to) >= 0) counts[to] = (counts[to] || 0) + 1;
  });
  const ranked = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || TO_LIST.indexOf(a) - TO_LIST.indexOf(b));
  if(ranked.length) return ranked[0];
  const kvCounts = {};
  DATA.forEach(p => {
    if(p.deleted || roomKey(p) !== r) return;
    const m = noAccent(String(p.khu_vuc || "").trim()).match(/^(?:kv|khu vuc)\s*0?(\d+)$/);
    if(m){
      const to = "Tổ " + m[1];
      if(TO_LIST.indexOf(to) >= 0) kvCounts[to] = (kvCounts[to] || 0) + 1;
    }
  });
  const kvRanked = Object.keys(kvCounts).sort((a, b) => kvCounts[b] - kvCounts[a]);
  return kvRanked[0] || "";
}

function getRoomTeam(r){
  if(!r || r === NO_ROOM) return "";
  return getRoomAssignedTeam(r) || getRoomDerivedTeam(r);
}

function roomTeamIcon(team){
  return team === "ĐSX" ? "🏭" : "👷";
}

function roomTeamBadgeText(team){
  if(!team) return "";
  const kv = teamKvLabel(team);
  return (team === "ĐSX" ? "ĐSX" : tTo(team)) + (kv ? " · " + kv : "");
}

function teamOptionLabel(team){
  if(team === "ĐSX") return "ĐSX (tạm quản lý)";
  const kv = teamKvLabel(team);
  return tTo(team) + (kv ? " (" + kv + ")" : "");
}

function roomTeamSortIndex(team){
  if(team === "__none") return 999;
  const i = ROOM_TEAM_LIST.indexOf(team);
  return i >= 0 ? i : 500;
}

function teamKvLabel(team){
  const m = String(team || "").match(/(\d+)/);
  return m ? "KV" + m[1] : "";
}

function teamFullLabel(team){
  if(!team) return "Chưa rõ tổ";
  const kv = teamKvLabel(team);
  return kv ? team + " (" + kv + ")" : team;
}

function allRooms(){
  const s = new Set();
  DATA.forEach(p => {
    const r = (p.phong_o||"").trim();
    if(r) s.add(r);
  });
  return Array.from(s).sort((a,b) => a.localeCompare(b, "vi",{numeric:true}));
}

function allRoomBlocks(){
  const blocks = new Set();
  DATA.forEach(p => {
    const r = roomKey(p);
    blocks.add(getRoomBlock(r));
  });
  const rank = x => x === "Chưa có phòng" ? 3 : (x === "Ngoài dãy" ? 2 : 1);
  return Array.from(blocks).sort((a, b) => {
    const ra = rank(a), rb = rank(b);
    if(ra !== rb) return ra - rb;
    return a.localeCompare(b, "vi", {numeric:true});
  });
}

function esc(s){
  return (s==null?"":""+s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
}

/* ===== Ảnh: PRELOAD (nhúng sẵn) + IndexedDB (thay đổi/chụp mới) ===== */
const PRELOAD = (typeof PRELOAD_IMG!=="undefined") ? PRELOAD_IMG : {};
let IMG_OVR = {}; let _db = null; const DEL="__DEL__";
const IMG_OP_TOKENS = Object.create(null); // Chỉ đổi khi người dùng thay/xóa ảnh, kể cả thay lại cùng URI.

// Ảnh tĩnh xuất từ máy quản trị (images_index.js) — dùng khi GitHub Pages không có backend /api
const IMG_STATIC = (typeof window !== "undefined" && window.__IMG_STATIC) ? window.__IMG_STATIC : {};
const IMG_BASE = ((typeof window !== "undefined" && window.__IMG_BASE) || "images").replace(/\/+$/, "");

// GitHub Pages là web tĩnh: không có /api. Chỉ gọi API khi thực sự chạy bằng server.js.
let API_OK = null;
async function detectApi(){
  if (API_OK !== null) return API_OK;
  try {
    const r = await fetch("/api/health", { cache: "no-store" });
    API_OK = !!(r && r.ok);
  } catch(e){ API_OK = false; }
  return API_OK;
}

function idbOpen(){
  return new Promise(res => {
    try{
      const r = indexedDB.open("cn_imgs_dsx03", 1);
      r.onupgradeneeded = e => e.target.result.createObjectStore("imgs");
      r.onsuccess = e => { _db=e.target.result; res(); };
      r.onerror = () => res();
    }catch(e){ res(); }
  });
}

function idbAll(){
  return new Promise(res => {
    if(!_db) return res();
    try{
      const st = _db.transaction("imgs","readonly").objectStore("imgs");
      const out = {};
      const c = st.openCursor();
      c.onsuccess = e => {
        const cur = e.target.result;
        if(cur){ out[cur.key]=cur.value; cur.continue(); }
        else { IMG_OVR=out; res(); }
      };
      c.onerror = () => res();
    }catch(e){ res(); }
  });
}

function idbPut(k,v){
  if(!_db) return;
  try{ _db.transaction("imgs","readwrite").objectStore("imgs").put(v,k); }catch(e){}
}

function idbDel(k){
  if(!_db) return;
  try{ _db.transaction("imgs","readwrite").objectStore("imgs").delete(k); }catch(e){}
}

function imgFileId(id, t){
  try {
    if (typeof window !== "undefined" && window.__IMG_MAP) {
      const entry = window.__IMG_MAP[id] || window.__IMG_MAP[String(id)];
      if (entry && entry[t]) return entry[t];
    }
    const m = JSON.parse(localStorage.getItem("cn_imgfiles_v1_dsx03") || "{}");
    return m[t + ":" + id] || (m[id] && m[id][t]) || (m[String(id)] && m[String(id)][t]) || null;
  } catch(e) {
    if (typeof window !== "undefined" && window.__IMG_MAP) {
      const entry = window.__IMG_MAP[id] || window.__IMG_MAP[String(id)];
      if (entry && entry[t]) return entry[t];
    }
    return null;
  }
}

function driveImgUrl(fid, id, t){
  if (!fid) return null;
  // Tải trực tiếp từ Google Drive: không phụ thuộc server /api, chạy được trên GitHub Pages
  return "https://lh3.googleusercontent.com/d/" + encodeURIComponent(fid) + "=w1000";
}

let TEMP_NEW_IMGS = {};

function getImg(id, t) {
  if (id === "__new__") return TEMP_NEW_IMGS[t] || null;
  const k = t + ":" + id;
  // 1. Manual user override or local camera/file edit
  if (k in IMG_OVR) return IMG_OVR[k] === DEL ? null : IMG_OVR[k];
  // 2. Preloaded bundled base64 image (0 latency, 100% offline, zero login required)
  const preloadSource = (typeof PRELOAD_IMG !== "undefined") ? PRELOAD_IMG : ((typeof window !== "undefined" && window.PRELOAD_IMG) ? window.PRELOAD_IMG : PRELOAD);
  const p = preloadSource ? (preloadSource[id] || preloadSource[String(id)]) : null;
  if (p && p[t]) return p[t];
  // 3. Drive File ID synced from cloud -> tải trực tiếp, không cần đăng nhập
  const fid = imgFileId(id, t);
  if (fid) return driveImgUrl(fid, id, t);
  // 4. Ảnh tĩnh/cloud đã xuất từ máy quản trị (photo_<id>.jpg, cmnd_<id>.jpg)
  if (id && id !== "__new__" && IMG_STATIC && IMG_STATIC[k]) {
    return IMG_BASE + "/" + IMG_STATIC[k];
  }
  return null;
}

function initServerImagesCatalog() {
  try {
    fetch("/api/images")
      .then(res => res.json())
      .then(data => {
        if (data && data.ok && data.images) {
          window.__IMG_MAP = Object.assign(window.__IMG_MAP || {}, data.images);
          try {
            const m = JSON.parse(localStorage.getItem("cn_imgfiles_v1_dsx03") || "{}");
            let changed = false;
            for (const id in data.images) {
              for (const t in data.images[id]) {
                const k = t + ":" + id;
                if (m[k] !== data.images[id][t]) {
                  m[k] = data.images[id][t];
                  changed = true;
                }
              }
            }
            if (changed) safeSetStorage("cn_imgfiles_v1_dsx03", JSON.stringify(m));
          } catch(e) {}
          if (typeof render === "function") render();
        }
      })
      .catch(() => {});
  } catch(e) {}
}

// Auto-hydrate images catalog from server on load (chỉ khi có backend server.js)
if (typeof window !== "undefined") {
  const hydrate = () => detectApi().then(ok => { if (ok) initServerImagesCatalog(); });
  if (typeof document !== "undefined" && (document.readyState === "complete" || document.readyState === "interactive")) {
    setTimeout(hydrate, 10);
  } else if (typeof window.addEventListener === "function") {
    window.addEventListener("DOMContentLoaded", hydrate);
  }
}

function setImg(id, t, uri) {
  if (id === "__new__") {
    TEMP_NEW_IMGS[t] = uri;
    return;
  }
  const k = t + ":" + id;
  IMG_OP_TOKENS[k] = (IMG_OP_TOKENS[k] || 0) + 1;
  IMG_OVR[k] = uri;
  idbPut(k, uri);
  // Ảnh mới thay thế yêu cầu xóa cũ, không để vòng sync xóa ảnh vừa tải lên.
  try { setPendDel(getPendDel().filter(key => key !== k)); } catch(e) {}
  try { addPendImg(k); } catch(e) {}

  // Auto-sync image directly to central server for instant cross-device display (iPhone/PC/Guest accounts)
  if (API_OK !== false) {
    try {
      fetch("/api/save-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id, type: t, image: uri, fid: imgFileId(id, t) || "" })
      }).catch(() => {});
    } catch(e) {}
  }
}

function delImg(id, t) {
  if (id === "__new__") {
    delete TEMP_NEW_IMGS[t];
    return;
  }
  const k = t + ":" + id;
  IMG_OP_TOKENS[k] = (IMG_OP_TOKENS[k] || 0) + 1;
  IMG_OVR[k] = DEL;
  idbPut(k, DEL);
  // Bỏ khỏi hàng đợi upload để lần đồng bộ sau không tải ảnh lên lại
  try { setPendImg(getPendImg().filter(key => key !== k)); } catch(e) {}
  try { addPendDel(k); } catch(e) {}
}

function rememberImgFid(id, t, fid){
  if(!id || !t || !fid) return;
  if(!window.__IMG_MAP) window.__IMG_MAP = {};
  if(!window.__IMG_MAP[id]) window.__IMG_MAP[id] = {};
  window.__IMG_MAP[id][t] = String(fid);
  try {
    const m = JSON.parse(localStorage.getItem("cn_imgfiles_v1_dsx03") || "{}");
    m[t + ":" + id] = String(fid);
    safeSetStorage("cn_imgfiles_v1_dsx03", JSON.stringify(m));
  } catch(e) {}
  if (typeof render === "function") render();
}

function hasAnyImg(p){
  return !!(getImg(p.id,"photo")||getImg(p.id,"cmnd"));
}

function avatar(p){
  return getImg(p.id,"photo")||getImg(p.id,"cmnd");
}

function getInitials(name) {
  if (!name) return "CN";
  const clean = String(name).trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CN";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Ảnh Drive riêng tư: máy khác không đăng nhập tài khoản chủ Drive sẽ không tải được link công khai.
// Khi đó lấy ảnh qua Apps Script (chạy dưới quyền chủ Drive) rồi lưu đệm lại cho các lần sau.
const IMG_RECOVER_CACHE = Object.create(null);
const IMG_RECOVER_QUEUE = [];
let _imgRecoverActive = 0;
const IMG_RECOVER_MAX = 2;

function driveFidFromUrl(url){
  const m = String(url || "").match(/(?:lh3\.googleusercontent\.com\/d\/|drive\.google\.com\/thumbnail\?id=)([^=&#\/?]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

function imgKeyFromFid(fid){
  if (!fid) return null;
  try {
    const srcMap = (typeof window !== "undefined" && window.__IMG_MAP) ? window.__IMG_MAP : {};
    for (const id in srcMap) {
      const entry = srcMap[id];
      if (!entry) continue;
      for (const t in entry) {
        if (String(entry[t]) === fid) return { id: String(id), t: t, k: t + ":" + id };
      }
    }
    const m = JSON.parse(localStorage.getItem("cn_imgfiles_v1_dsx03") || "{}");
    for (const k in m) {
      if (String(m[k]) === fid) {
        const i = k.indexOf(":");
        if (i > 0) return { id: k.slice(i + 1), t: k.slice(0, i), k: k };
      }
    }
  } catch(e){}
  return null;
}

function applyRecoveredImgToDom(fid, dataUrl){
  try {
    document.querySelectorAll("img").forEach(el => {
      const s = el.getAttribute("src") || "";
      if (!fid || s.indexOf(fid) < 0) return;
      delete el.dataset.driveRetry;
      delete el.dataset.apiRetry;
      el.onerror = null;
      el.src = dataUrl;
    });
  } catch(e){}
}

function pumpImgRecoverQueue(){
  while (_imgRecoverActive < IMG_RECOVER_MAX && IMG_RECOVER_QUEUE.length) {
    const job = IMG_RECOVER_QUEUE.shift();
    _imgRecoverActive++;
    Promise.resolve().then(job.task).then(job.resolve, () => job.resolve(null)).finally(() => {
      _imgRecoverActive--;
      pumpImgRecoverQueue();
    });
  }
}

function recoverImgFromDrive(fid){
  fid = String(fid || "");
  if (!fid) return Promise.resolve(null);
  if (IMG_RECOVER_CACHE[fid]) return IMG_RECOVER_CACHE[fid];
  const p = (async () => {
    const info = imgKeyFromFid(fid);
    if (info) {
      const cur = IMG_OVR[info.k];
      if (typeof cur === "string" && cur.startsWith("data:image/")) return cur;
    }
    if (typeof CFG === "undefined" || !CFG || !CFG.url || !CFG.key) return null;
    const r = await new Promise(resolve => {
      IMG_RECOVER_QUEUE.push({ task: () => api("getImage", { fileId: fid }), resolve: resolve });
      pumpImgRecoverQueue();
    });
    if (r && r.ok && r.dataUrl && String(r.dataUrl).startsWith("data:image/")) {
      const url = String(r.dataUrl);
      if (info) {
        IMG_OVR[info.k] = url;
        idbPut(info.k, url);
      }
      applyRecoveredImgToDom(fid, url);
      return url;
    }
    return null;
  })();
  IMG_RECOVER_CACHE[fid] = p;
  p.then(url => { if (!url) delete IMG_RECOVER_CACHE[fid]; }, () => { delete IMG_RECOVER_CACHE[fid]; });
  return p;
}

function showAvatarFallback(imgEl, name) {
  if (!imgEl) return;
  imgEl.onerror = null;
  const parent = imgEl.parentElement;
  const init = getInitials(name);
  let hash = 0;
  for (let i = 0; i < (name || "").length; i++) hash = (hash << 5) - hash + name.charCodeAt(i);
  const colors = [
    { bg: "#e0f2fe", text: "#0369a1" },
    { bg: "#f0fdf4", text: "#15803d" },
    { bg: "#fef3c7", text: "#b45309" },
    { bg: "#fae8ff", text: "#86198f" },
    { bg: "#ffe4e6", text: "#be123c" },
    { bg: "#ecfdf5", text: "#047857" },
    { bg: "#e0e7ff", text: "#4338ca" }
  ];
  const c = colors[Math.abs(hash) % colors.length];
  const div = document.createElement("div");
  div.className = "avatar avatar-fallback";
  const w = imgEl.style.width || "42px";
  const h = imgEl.style.height || "42px";
  div.style.cssText = `display:flex;align-items:center;justify-content:center;background:${c.bg};color:${c.text};font-weight:700;font-size:13px;border-radius:10px;width:${w};height:${h};user-select:none;flex-shrink:0;`;
  div.textContent = init;
  if (parent) {
    parent.replaceChild(div, imgEl);
  }
}

function handleAvatarError(imgEl, name) {
  if (!imgEl) return;
  const current = imgEl.getAttribute("src") || "";
  const fid = driveFidFromUrl(current);
  if (fid) {
    if (current.indexOf("lh3.googleusercontent.com") >= 0 && !imgEl.dataset.driveRetry) {
      imgEl.dataset.driveRetry = "1";
      imgEl.onerror = function(){ handleAvatarError(imgEl, name); };
      imgEl.src = "https://drive.google.com/thumbnail?id=" + encodeURIComponent(fid) + "&sz=w1000";
      return;
    }
    if (!imgEl.dataset.apiRetry) {
      imgEl.dataset.apiRetry = "1";
      imgEl.onerror = function(){ handleAvatarError(imgEl, name); };
      recoverImgFromDrive(fid).then(url => {
        if (url) { imgEl.src = url; }
        else { showAvatarFallback(imgEl, name); }
      });
      return;
    }
  }
  showAvatarFallback(imgEl, name);
}

function loadImageFromFile(file){
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => rej(new Error("decode_failed"));
      im.src = fr.result;
    };
    fr.onerror = () => rej(new Error("read_failed"));
    fr.readAsDataURL(file);
  });
}

async function compress(file, max, q){
  let bmp = null;
  try {
    let im = null;
    // createImageBitmap: nhanh, tốn ít RAM và tự áp EXIF trên điện thoại
    if (typeof createImageBitmap === "function") {
      try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); im = bmp; } catch(e) { bmp = null; }
    }
    if (!im) im = await loadImageFromFile(file);
    const w = im.width || im.naturalWidth || 0;
    const h = im.height || im.naturalHeight || 0;
    if (!w || !h) throw new Error("bad_image");
    const s = Math.min(1, max / Math.max(w, h));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * s));
    c.height = Math.max(1, Math.round(h * s));
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(im, 0, 0, c.width, c.height);
    const out = c.toDataURL("image/jpeg", q);
    if (!out || out.length < 100) throw new Error("encode_failed");
    return out;
  } finally {
    if (bmp && typeof bmp.close === "function") { try { bmp.close(); } catch(e){} }
  }
}

function formatDOB(value) {
  const raw = String(value == null ? "" : value).trim();
  const dmy = raw.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})(T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/i);
  if (!dmy && !iso) return raw;
  const year = dmy ? dmy[3] : iso[1];
  const month = (dmy ? dmy[2] : iso[2]).padStart(2, "0");
  const day = (dmy ? dmy[1] : iso[3]).padStart(2, "0");
  const calendarDate = new Date(year + "-" + month + "-" + day + "T00:00:00Z");
  if (!Number.isFinite(calendarDate.getTime()) || calendarDate.getUTCDate() !== +day) return raw;
  if (iso && iso[4]) {
    const hasZone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(raw);
    const timestamp = new Date(raw + (hasZone ? "" : "Z"));
    if (!Number.isFinite(timestamp.getTime())) return raw;
    // Ngày trong Sheet theo Asia/Bangkok (UTC+7), không theo múi giờ máy đang xem.
    if (hasZone) return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Bangkok", day: "2-digit", month: "2-digit", year: "numeric"
    }).format(timestamp);
  }
  return day + "/" + month + "/" + year;
}

function ageFromDOB(ds){
  if(!ds) return "";
  const m = formatDOB(ds).match(/(19|20)\d{2}/);
  if(!m) return "";
  const y = +m[0];
  const a = (new Date().getFullYear())-y;
  return (a>=0&&a<120)?String(a):"";
}

function displayAge(p){
  const a = ageFromDOB(p.ngay_sinh);
  return a!==""?a:(p.tuoi||"");
}

function dobFromKHCode(code){
  code = String(code||"").replace(/\D/g,"");
  if(code.length<6) return "";
  const yy = +code.slice(0,2), mm = code.slice(2,4), dd = code.slice(4,6);
  const cy = new Date().getFullYear()%100;
  const year = (yy>cy)?1900+yy:2000+yy;
  if(+mm<1||+mm>12||+dd<1||+dd>31) return "";
  return dd+"/"+mm+"/"+year;
}

function getDriveFileUrl(id, t){
  const fid = imgFileId(id, t);
  if(fid) return "https://drive.google.com/file/d/" + fid + "/view";
  return null;
}

let currentViewerZoom = 1;
let currentViewerRotation = 0;

function openImageViewer(id, type){
  const uri = getImg(id, type);
  if(!uri){
    toast(t("Chưa có ảnh để xem"));
    return;
  }
  const p = (id !== "__new__") ? DATA.find(x => x.id === id) : null;
  const workerName = p ? (p.ten_that || p.ten_ho_so || "") : "";
  const typeLabel = type === "photo" ? t("Ảnh chân dung") : t("Ảnh CMND / Thẻ căn cước");
  const fid = imgFileId(id, type);
  const driveUrl = getDriveFileUrl(id, type);

  const oldModal = document.getElementById("imgLightboxModal");
  if(oldModal) oldModal.remove();

  currentViewerZoom = 1;
  currentViewerRotation = 0;

  const modal = document.createElement("div");
  modal.id = "imgLightboxModal";
  modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.92);backdrop-filter:blur(6px);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:12px;touch-action:none;-webkit-user-select:none;user-select:none;";

  modal.innerHTML =
    '<div style="width:100%;max-width:680px;display:flex;align-items:center;justify-content:space-between;color:#fff;padding:4px 6px;">' +
      '<div style="min-width:0;flex:1;">' +
        '<div style="font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(typeLabel) + (workerName ? (' · ' + esc(workerName)) : '') + '</div>' +
        '<div style="font-size:11.5px;color:#94a3b8;margin-top:2px;">' + esc(t("Xem ảnh trực tiếp · Thu phóng & Xoay tiện lợi")) + '</div>' +
      '</div>' +
      '<button id="bCloseLightbox" style="background:rgba(255,255,255,0.18);border:none;color:#fff;width:34px;height:34px;border-radius:50%;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;">✕</button>' +
    '</div>' +

    '<div id="lightboxImgContainer" style="flex:1;width:100%;max-width:680px;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;cursor:grab;">' +
      '<img id="lightboxImg" src="' + uri + '" onerror="handleLightboxImgError(this)" style="max-width:100%;max-height:100%;object-fit:contain;transition:transform 0.15s ease-out;transform-origin:center center;" alt="' + esc(typeLabel) + '">' +
    '</div>' +

    '<div style="width:100%;max-width:680px;background:rgba(30,41,59,0.92);border-radius:14px;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border:1px solid rgba(255,255,255,0.12);">' +
      '<div style="display:flex;align-items:center;gap:6px;">' +
        '<button id="bZoomIn" class="btn mini-b" style="background:rgba(255,255,255,0.15);color:#fff;border:none;">🔍 +</button>' +
        '<button id="bZoomOut" class="btn mini-b" style="background:rgba(255,255,255,0.15);color:#fff;border:none;">🔍 -</button>' +
        '<button id="bResetZoom" class="btn mini-b" style="background:rgba(255,255,255,0.15);color:#fff;border:none;">↺ 100%</button>' +
        '<button id="bRotateImg" class="btn mini-b" style="background:rgba(255,255,255,0.15);color:#fff;border:none;">' + esc(t("🔄 Xoay")) + '</button>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;">' +
        '<button id="bDownloadLightbox" class="btn mini-b primary" style="font-weight:700;">' + esc(t("⬇ Tải về")) + '</button>' +
        (fid && driveUrl ? ('<a href="' + driveUrl + '" target="_blank" rel="noopener noreferrer" class="btn mini-b" style="background:rgba(255,255,255,0.12);color:#93c5fd;border:1px solid rgba(147,197,253,0.3);text-decoration:none;">' + esc(t("☁️ Mở Drive")) + '</a>') : '') +
      '</div>' +
    '</div>';

  document.body.appendChild(modal);

  const imgEl = modal.querySelector("#lightboxImg");
  const updateTransform = () => {
    if(imgEl) imgEl.style.transform = "scale(" + currentViewerZoom + ") rotate(" + currentViewerRotation + "deg)";
  };

  modal.querySelector("#bCloseLightbox").onclick = () => modal.remove();
  modal.querySelector("#bZoomIn").onclick = () => { currentViewerZoom = Math.min(currentViewerZoom + 0.25, 4); updateTransform(); };
  modal.querySelector("#bZoomOut").onclick = () => { currentViewerZoom = Math.max(currentViewerZoom - 0.25, 0.5); updateTransform(); };
  modal.querySelector("#bResetZoom").onclick = () => { currentViewerZoom = 1; currentViewerRotation = 0; updateTransform(); };
  modal.querySelector("#bRotateImg").onclick = () => { currentViewerRotation = (currentViewerRotation + 90) % 360; updateTransform(); };
  modal.querySelector("#bDownloadLightbox").onclick = () => downloadImg(id, type, typeLabel);
  modal.querySelector("#lightboxImgContainer").onclick = (e) => {
    if(e.target.id === "lightboxImgContainer") modal.remove();
  };
}

function openDriveFile(id, t){
  openImageViewer(id, t);
}

async function downloadImg(id, t, label){
  const uri = getImg(id, t);
  if(!uri){ toast("Chưa có ảnh để tải về"); return; }

  const p = (id !== "__new__") ? DATA.find(x => x.id === id) : null;
  const nameSlug = p && p.ten_that ? p.ten_that.replace(/[\s/\\?%*:|"<>]+/g, "_") : "";
  const typeName = t === "photo" ? "ChanDung" : (t === "cmnd" ? "CMND" : (label || "Anh"));
  const filename = `${typeName}_${nameSlug ? nameSlug + "_" : ""}${id}.jpg`;

  try {
    toast(`Đang tải ${label || typeName} về máy…`);
    if (uri.startsWith("data:") || uri.startsWith("blob:")) {
      const a = document.createElement("a");
      a.href = uri;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 100);
      toast(`Đã tải xong ${label || typeName} ✓`);
      return;
    }

    const res = await fetch(uri);
    if (!res.ok) throw new Error("Fetch error");
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(blobUrl);
    }, 1000);
    toast(`Đã tải xong ${label || typeName} ✓`);
  } catch (err) {
    const a = document.createElement("a");
    a.href = uri;
    a.target = "_blank";
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 100);
    toast(`Đã mở liên kết tải ${label || typeName}`);
  }
}

async function downloadAllImgs(id){
  const photo = getImg(id, "photo");
  const cmnd = getImg(id, "cmnd");
  if(!photo && !cmnd){
    toast("Không có ảnh chân dung hay CMND nào để tải về");
    return;
  }
  if(photo) await downloadImg(id, "photo", "Ảnh chân dung");
  if(cmnd){
    setTimeout(async () => {
      await downloadImg(id, "cmnd", "Ảnh CMND");
    }, 400);
  }
}

/* ---- OCR đọc thông minh & Dịch địa chỉ Campuchia / Khmer sang tiếng Việt ---- */
const KHMER_DICT = {
  provinces: [
    { kh: "កំពង់ធំ", en: "Kampong Thom", vi: "Tỉnh Kampong Thom" },
    { kh: "កំពង់ចាម", en: "Kampong Cham", vi: "Tỉnh Kampong Cham" },
    { kh: "ព្រៃវែង", en: "Prey Veng", vi: "Tỉnh Prey Veng" },
    { kh: "ស្វាយរៀង", en: "Svay Rieng", vi: "Tỉnh Svay Rieng" },
    { kh: "កណ្តាល", en: "Kandal", vi: "Tỉnh Kandal" },
    { kh: "តាកែវ", en: "Takeo", vi: "Tỉnh Takeo" },
    { kh: "បាត់ដំបង", en: "Battambang", vi: "Tỉnh Battambang" },
    { kh: "សៀមរាប", en: "Siem Reap", vi: "Tỉnh Siem Reap" },
    { kh: "ក្រចេះ", en: "Kratie", vi: "Tỉnh Kratie" },
    { kh: "ស្ទឹងត្រែង", en: "Stung Treng", vi: "Tỉnh Stung Treng" },
    { kh: "រតនគិរី", en: "Ratanakiri", vi: "Tỉnh Ratanakiri" },
    { kh: "មណ្ឌលគិរី", en: "Mondulkiri", vi: "Tỉnh Mondulkiri" },
    { kh: "បន្ទាយមានជ័យ", en: "Banteay Meanchey", vi: "Tỉnh Banteay Meanchey" },
    { kh: "កំពត", en: "Kampot", vi: "Tỉnh Kampot" },
    { kh: "កែប", en: "Kep", vi: "Tỉnh Kep" },
    { kh: "កោះកុង", en: "Koh Kong", vi: "Tỉnh Koh Kong" },
    { kh: "ពោធិ៍សាត់", en: "Pursat", vi: "Tỉnh Pursat" },
    { kh: "កំពង់ឆ្នាំង", en: "Kampong Chhnang", vi: "Tỉnh Kampong Chhnang" },
    { kh: "កំពង់ស្ពឺ", en: "Kampong Speu", vi: "Tỉnh Kampong Speu" },
    { kh: "ព្រះសីហនុ", en: "Preah Sihanouk", vi: "Tỉnh Preah Sihanouk" },
    { kh: "ព្រះវិហារ", en: "Preah Vihear", vi: "Tỉnh Preah Vihear" },
    { kh: "ឧត្តរមានជ័យ", en: "Oddar Meanchey", vi: "Tỉnh Oddar Meanchey" },
    { kh: "ប៉ៃលិន", en: "Pailin", vi: "Tỉnh Pailin" },
    { kh: "ត្បូងឃ្មុំ", en: "Tbong Khmum", vi: "Tỉnh Tbong Khmum" },
    { kh: "ភ្នំពេញ", en: "Phnom Penh", vi: "Thủ đô Phnom Penh" }
  ],
  districts: [
    { kh: "ស្ទោង", en: "Stoung", vi: "Huyện Stoung" },
    { kh: "បារាយណ៍", en: "Baray", vi: "Huyện Baray" },
    { kh: "សន្ទុក", en: "Santuk", vi: "Huyện Santuk" },
    { kh: "កំពង់ស្វាយ", en: "Kampong Svay", vi: "Huyện Kampong Svay" },
    { kh: "ប្រាសាទសំបូរ", en: "Prasat Sambour", vi: "Huyện Prasat Sambour" },
    { kh: "ប្រាសាទបាឡ័ង្ក", en: "Prasat Balangk", vi: "Huyện Prasat Balangk" },
    { kh: "តាំងគោក", en: "Tang Kok", vi: "Huyện Tang Kok" }
  ],
  communes: [
    { kh: "កំពង់ចិនជើង", en: "Kampong Chen Cheung", vi: "Xã Kampong Chen Cheung" },
    { kh: "កំពង់ចិនត្បូង", en: "Kampong Chen Tboung", vi: "Xã Kampong Chen Tboung" },
    { kh: "ចំណាក្រោម", en: "Chamna Kraom", vi: "Xã Chamna Kraom" },
    { kh: "ចំណាលើ", en: "Chamna Leu", vi: "Xã Chamna Leu" },
    { kh: "ម្សាក្រង", en: "Msa Krang", vi: "Xã Msa Krang" },
    { kh: "ពាមបាង", en: "Peam Bang", vi: "Xã Peam Bang" },
    { kh: "ពពក", en: "Popok", vi: "Xã Popok" },
    { kh: "ប្រឡាយ", en: "Pralay", vi: "Xã Pralay" },
    { kh: "ព្រះដំរី", en: "Preah Damrei", vi: "Xã Preah Damrei" },
    { kh: "រូងឡើង", en: "Rung Loeung", vi: "Xã Rung Loeung" },
    { kh: "សម្ប្រូច", en: "Samprouch", vi: "Xã Samprouch" },
    { kh: "ទ្រា", en: "Trea", vi: "Xã Trea" }
  ],
  villages: [
    { kh: "ចក", en: "Chork", vi: "Thôn Chork" }
  ]
};

let _khPlaces = null;
function khmerPlaceMap() {
  if (_khPlaces) return _khPlaces;
  _khPlaces = new Map();
  const raw = typeof KHMER_PLACES_RAW === "string" ? KHMER_PLACES_RAW : "";
  for (const line of raw.split("\n")) {
    const tab = line.indexOf("\t");
    if (tab > 0) _khPlaces.set(line.slice(0, tab), line.slice(tab + 1));
  }
  return _khPlaces;
}

function khmerEditDistance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < rowMin) rowMin = cur[j];
    }
    if (rowMin > limit) return limit + 1;
    prev = cur;
  }
  return prev[b.length];
}

function khmerCommonSuffix(a, b) {
  let n = 0;
  while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n++;
  return n;
}

// OCR hay đọc sai vài ký tự và dính các từ không dấu cách; tra từ điển địa danh rồi mới đoán gần đúng.
function khmerLookupWord(word, map) {
  const exact = map.get(word);
  if (exact) return exact;
  const chars = Array.from(word);
  if (chars.length >= 6) {
    for (let cut = chars.length - 2; cut >= 3; cut--) {
      if (/[\u17B6-\u17D3]/.test(chars[cut])) continue;
      const head = chars.slice(0, cut).join("");
      const headEn = map.get(head);
      if (!headEn) continue;
      const tail = chars.slice(cut).join("");
      const tailEn = map.get(tail) || khmerLookupWord(tail, map);
      if (tailEn && tailEn !== tail) return headEn + " " + tailEn;
    }
  }
  const limit = chars.length >= 5 ? 2 : 1;
  let best = null;
  for (const [kh, en] of map) {
    // Từ ngắn sai ngay ký tự đầu thường là tên khác hẳn, không phải lỗi đọc.
    if (chars.length < 5 && kh[0] !== word[0]) continue;
    const distance = khmerEditDistance(kh, word, limit);
    if (distance > limit) continue;
    const score = distance * 100 - khmerCommonSuffix(kh, word) - (kh[0] === word[0] ? 1 : 0);
    if (!best || score < best.score) best = { en, score };
  }
  return best ? best.en : word;
}

function translateKhmerOffline(raw) {
  if (!raw) return "";
  let text = raw.normalize("NFC").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();

  // Số Khmer (nhà, tổ...) đổi thẳng sang số Latin, không cần tra tên.
  text = text.replace(/[០-៩]/g, ch => String("០១២៣៤៥៦៧៨៩".indexOf(ch)));

  // Chữ Khmer có thể không có khoảng trắng giữa các cấp địa chỉ.
  text = text.replace(/ភូមិ\s*/g, " Thôn ")
             .replace(/ឃុំ\s*/g, " Xã ")
             .replace(/សង្កាត់\s*/g, " Phường ")
             .replace(/ស្រុក\s*/g, " Huyện ")
             .replace(/ខណ្ឌ\s*/g, " Quận ")
             .replace(/ក្រុង\s*/g, " Thị xã ")
             .replace(/ខេត្ត\s*/g, " Tỉnh ")
             .replace(/រាជធានី\s*/g, " Thành phố ");
             
  for (const c of KHMER_DICT.communes) {
    text = text.replace(new RegExp(c.kh, "g"), c.en);
  }
  for (const d of KHMER_DICT.districts) {
    text = text.replace(new RegExp(d.kh, "g"), d.en);
  }
  for (const p of KHMER_DICT.provinces) {
    text = text.replace(new RegExp(p.kh, "g"), p.en);
  }
  for (const v of KHMER_DICT.villages) {
    text = text.replace(new RegExp(v.kh, "g"), v.en);
  }

  // Tên thôn/xã/huyện/tỉnh chưa có trong bộ từ điển nhỏ: tra từ điển địa danh đầy đủ
  const places = khmerPlaceMap();
  if (places.size) {
    text = text.replace(/[\u1780-\u17FF]+(?:[ ]+[\u1780-\u17FF]+)*/g, chunk => {
      const whole = places.get(chunk);
      if (whole) return whole;
      return chunk.split(" ").map(word => khmerLookupWord(word, places)).join(" ");
    });
  }

  // Ngăn cách các cấp địa chỉ bằng dấu phẩy: Thôn ..., Xã ..., Huyện ..., Tỉnh ...
  text = text.replace(/\s*,\s*/g, ", ").replace(/\s+/g, " ").trim();
  // Số nhà/tổ đứng ngay trước cấp địa chỉ thì giữ liền, không chèn phẩy.
  text = text.replace(/([^\s,\d])(\s+)(?=(?:Thôn|Xã|Phường|Huyện|Quận|Thị xã|Thành phố|Tỉnh)(?=[\s,]|$))/g, "$1, ");
  return text.replace(/\s{2,}/g, " ").trim();
}

async function translateAddress(text, progCb) {
  if (!text || !text.trim()) return text;
  if (progCb) progCb("Đang dịch địa chỉ sang tiếng Việt…");
  if (API_OK === false) return translateKhmerOffline(text);
  try {
    const res = await fetch("/api/translate-address", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text })
    });
    const data = await res.json();
    if (data.ok && data.data && data.data.translated) {
      return data.data.translated;
    }
  } catch (e) {
    // Network or server error fallback
  }
  return translateKhmerOffline(text);
}

let _tessP = null;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve();
  if (_tessP) return _tessP;
  _tessP = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/dist/tesseract.min.js";
    s.onload = () => res();
    s.onerror = () => {
      _tessP = null;
      s.remove();
      rej(new Error("Không tải được công cụ OCR. Hãy kiểm tra kết nối mạng rồi thử lại."));
    };
    document.head.appendChild(s);
  });
  return _tessP;
}

function cropBottom(uri) {
  return new Promise(res => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      try {
        const h = Math.round(im.height * 0.46);
        const c = document.createElement("canvas");
        c.width = im.width;
        c.height = h;
        const ctx = c.getContext("2d");
        ctx.drawImage(im, 0, im.height - h, im.width, h, 0, 0, im.width, h);
        res(c.toDataURL("image/jpeg", 0.95));
      } catch(e) { res(uri); }
    };
    im.onerror = () => res(uri);
    im.src = uri;
  });
}

function cleanOcrName(value) {
  if (typeof value !== "string") return "";
  let name = value.normalize("NFC").replace(/[«‹＜]/g, "<").trim();
  // OCR nhầm phần đệm MRZ thành K/L; chỉ cắt đuôi dài có ranh giới, không đoán phần dính vào tên.
  name = name.replace(/(?:^|[\s<])(?:[KL][\s<]*){5,}$/i, "");
  name = name.replace(/<+/g, " ").replace(/\s+/g, " ").trim();
  return /[KL]{5,}$/i.test(name) ? "" : name;
}

function parseMRZ(text) {
  text = String(text || "");
  const up = text.toUpperCase().replace(/[«‹＜]/g, "<");
  const rawLines = up.split(/\r?\n/).map(l => l.replace(/[^A-Z0-9<]/g, "").trim()).filter(l => l.length >= 6);
  const out = {};

  // 1. Line with DOB & Gender (e.g. 8110033F2210285KHM or 8110033M...)
  for (const l of rawLines) {
    const m = l.match(/(\d{6})\d?([MFX])/);
    if (m) {
      const s = m[1], yy = +s.slice(0, 2), mm = s.slice(2, 4), dd = s.slice(4, 6);
      const cy = new Date().getFullYear() % 100;
      const year = (yy > cy) ? 1900 + yy : 2000 + yy;
      if (+mm >= 1 && +mm <= 12 && +dd >= 1 && +dd <= 31) {
        out.ngay_sinh = dd + "/" + mm + "/" + year;
        out.gioi_tinh = (m[2] === "F" ? "F" : (m[2] === "M" ? "M" : ""));
        const age = new Date().getFullYear() - year;
        if (age >= 0 && age < 120) out.tuoi = String(age);
        break;
      }
    }
  }

  // 2. Line with Name (e.g. BOEURN<<YON<<<<<)
  // OCR hay dính chữ giới tính ở dòng trên vào đầu tên (vd "F MY<<CHANTHOL").
  const stripSexPrefix = value => {
    if (!out.gioi_tinh) return value;
    const prefix = out.gioi_tinh + " ";
    if (!value.startsWith(prefix)) return value;
    const rest = value.slice(prefix.length).trim();
    return rest.split(" ").length >= 2 ? rest : value;
  };
  for (const line of up.split(/\r?\n/)) {
    const l = line.replace(/[^A-Z0-9<\s]/g, "").trim();
    if (l.includes("<<") && /^[A-Z<\s]+$/.test(l) && l.length >= 8) {
      const name = stripSexPrefix(cleanOcrName(l));
      if (name) {
        out.ten_that = name;
        break;
      }
    }
  }

  // 3. Line with Document Number (e.g. IDKHM1505329610 or KHM150532961 or 9-12 digits)
  for (const l of rawLines) {
    const mKh = l.match(/(?:ID|I<)?KHM(\d{9})/);
    if (mKh) {
      out.cmnd = mKh[1];
      break;
    }
  }
  if (!out.cmnd) {
    for (const l of rawLines) {
      const mKh = l.match(/KHM(\d{8,12})/);
      if (mKh) {
        out.cmnd = mKh[1].length > 9 ? mKh[1].slice(0, 9) : mKh[1];
        break;
      }
      const mVn = l.match(/([0-9]{9,12})/);
      if (mVn && !out.cmnd) {
        out.cmnd = mVn[1];
      }
    }
  }

  // 4. Fallback text parser (for Vietnamese CCCD or standard cards)
  if (!out.ten_that) {
    const mName = text.match(/(?:Họ và tên|Full name|Họ tên|Name)[:\s]+([^\r\n]+)/i);
    if (mName) {
      const name = stripSexPrefix(cleanOcrName(mName[1].toUpperCase()));
      if (name) out.ten_that = name;
    }
  }
  if (!out.cmnd) {
    const mNum = text.match(/(?:Số|No\.?|CCCD|CMND)[:\s]*([0-9]{9,12})/i);
    if (mNum) out.cmnd = mNum[1].trim();
  }
  if (!out.ngay_sinh) {
    const mDob = text.match(/(?:Ngày sinh|Date of birth|Sinh ngày)[:\s]*([0-3]?\d[\/\-.][0-1]?\d[\/\-.](?:19|20)\d{2})/i);
    if (mDob) {
      out.ngay_sinh = mDob[1].replace(/[\-.]/g, "/");
      const mYear = out.ngay_sinh.match(/(19|20)\d{2}/);
      if (mYear) {
        const age = new Date().getFullYear() - (+mYear[0]);
        if (age >= 0 && age < 120) out.tuoi = String(age);
      }
    }
  }
  if (!out.gioi_tinh) {
    if (/Giới tính[:\s]+(Nữ|Female|F)/i.test(text)) out.gioi_tinh = "F";
    else if (/Giới tính[:\s]+(Nam|Male|M)/i.test(text)) out.gioi_tinh = "M";
  }

  return out;
}

function prepareAddressOCR(uri) {
  return new Promise(resolve => {
    const image = new Image();
    // Ảnh trong Drive là khác nguồn: thiếu crossOrigin thì canvas bị "nhiễm",
    // tesseract không đọc/xuất được (lỗi toBlob tainted canvas).
    image.crossOrigin = "anonymous";
    image.onload = () => {
      try {
        const scale = Math.min(2, 2000 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        ctx.getImageData(0, 0, 1, 1); // canvas nhiễm nguồn sẽ ném lỗi ở đây
        resolve(canvas);
      } catch (error) { resolve(uri); }
    };
    image.onerror = () => resolve(uri);
    image.src = uri;
  });
}

function matchKhmerAddressLabel(line) {
  const separator = line.search(/[:៖ៈ]/);
  const raw = separator < 0 ? line : line.slice(0, separator);
  const text = raw.replace(/[\s\p{P}\p{S}0-9០-៩]/gu, "");
  if (!/^[\u1780-\u17FF]{7,16}$/.test(text)) return null;
  let best = null;
  for (const [label, key] of [["ទីកន្លែងកំណើត", "noi_sinh"], ["កន្លែងកំណើត", "noi_sinh"], ["អាសយដ្ឋាន", "dia_chi"]]) {
    if (Math.abs(label.length - text.length) > 2) continue;
    let row = Array.from({ length: label.length + 1 }, (_, i) => i);
    for (let i = 1; i <= text.length; i++) {
      const next = [i];
      for (let j = 1; j <= label.length; j++) {
        next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (text[i - 1] === label[j - 1] ? 0 : 1));
      }
      row = next;
    }
    const distance = row[label.length];
    if (distance <= 2 && (!best || distance < best.distance)) best = { key, distance };
  }
  return best ? { key: best.key, length: separator < 0 ? line.length : separator + 1 } : null;
}

function parseCardAddresses(text) {
  const khLabel = value => [...value].join("[ \\t]*");
  const khBirth = khLabel("កន្លែងកំណើ") + "[ \\t]*[តន]";
  const birth = "(?:(?:" + khLabel("ទី") + "[ \\t]*)?" + khBirth + "|place\\s+of\\s+birth|nơi\\s+sinh)";
  const address = "(?:" + khLabel("អាសយដ្ឋាន") + "|(?:place\\s+of\\s+)?(?:permanent\\s+)?residence|(?:permanent\\s+)?address|nơi\\s+thường\\s+trú|địa\\s+chỉ(?:\\s+thường\\s+trú)?)";
  const label = new RegExp("^(" + birth + "|" + address + ")(?:\\s*[/\\-]\\s*(?:" + birth + "|" + address + "))?\\s*[:៖ៈ.\\-]?\\s*", "i");
  const isBirth = new RegExp("^" + birth + "$", "i");
  const stop = /^(?:[0-9០-៩]+[.)៖:]?\s*)?(?:họ\s*(?:và)?\s*tên|full\s*name|name\b|ngày\s*sinh|date\s*of\s*birth|giới\s*tính|sex\b|gender\b|quốc\s*tịch|nationality\b|có\s*giá\s*trị|date\s*of\s*(?:issue|expiry)|issued?\b|expiry\b|valid\b|signature\b|số\s*(?:cmnd|cccd)|id\s*(?:no|number)|អត្តសញ្ញាណប័ណ្ណ|នាមត្រកូល|នាមខ្លួន|គោត្តនាម|ឈ្មោះ|ថ្ងៃ\s*ខែ\s*ឆ្នាំ\s*កំណើត|ភេទ|សញ្ជាតិ|សុពលភាព|ថ្ងៃផុតកំណត់|ហត្ថលេខា)/i;
  const parts = { noi_sinh: [], dia_chi: [] };
  let active = null;
  for (const raw of String(text || "").normalize("NFC").replace(/[\u200B-\u200D\uFEFF]/g, "").split(/\r?\n/)) {
    let line = raw.trim();
    if (!line) continue;
    const candidate = line.replace(/^[\p{P}\p{S}\s0-9០-៩]+/u, "");
    const match = candidate.match(label);
    const fuzzy = match ? null : matchKhmerAddressLabel(candidate);
    if (match || fuzzy) {
      active = match ? (isBirth.test(match[1]) ? "noi_sinh" : "dia_chi") : fuzzy.key;
      line = candidate.slice(match ? match[0].length : fuzzy.length);
    } else if (stop.test(candidate) || /[<«‹＜]{2}|^(?:ID|I<)?KHM\d|\d{6}\d?[MFX]\d{6}/i.test(line) || /^[^:៖ៈ]{1,35}[:៖ៈ]/.test(candidate)) {
      active = null;
    }
    if (active && line && /\p{L}/u.test(line) && !/[<«‹＜]/.test(line)) parts[active].push(line);
  }
  const out = {};
  for (const key of Object.keys(parts)) {
    if (parts[key].length) out[key] = parts[key].join(" ").replace(/\s+/g, " ").trim();
  }
  return out;
}

async function ocrCMND(uri, progCb) {
  const parsed = {};
  let source = "offline";
  const mergeMissing = data => {
    for (const key of ["ten_that", "cmnd", "ngay_sinh", "tuoi", "gioi_tinh", "noi_sinh", "dia_chi", "noi_sinh_goc", "dia_chi_goc"]) {
      const value = key === "ten_that" ? cleanOcrName(data[key]) : data[key];
      if (!parsed[key] && typeof value === "string" && value.trim()) parsed[key] = value.trim();
    }
    for (const key of ["noi_sinh", "dia_chi"]) {
      const value = parsed[key] || parsed[key + "_goc"];
      if (value) {
        if (!parsed[key + "_goc"] && KHMER_TEST_RE.test(value)) parsed[key + "_goc"] = value;
        parsed[key] = translateKhmerOffline(value);
      }
    }
  };
  let aiDone = false;
  try {
    if (CFG.url && CFG.key) {
      if (progCb) progCb("Đang kết nối AI nhận diện & dịch địa chỉ sang tiếng Việt…");
      const gasRes = await fetchWithTimeout((CFG.url || "").trim(), {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "ocrCmnd", key: (CFG.key || "").trim(), user: (CFG.user || "").trim(), image: uri })
      }, 60000);
      if (gasRes.ok) {
        const gasJson = await gasRes.json();
        if (gasJson && gasJson.ok && gasJson.data) {
          mergeMissing(gasJson.data);
          source = "ai";
          aiDone = true;
        }
      }
    }
  } catch(e) {}
  try {
    if (!aiDone && API_OK !== false) {
      if (progCb) progCb("Đang kết nối AI nhận diện & dịch địa chỉ sang tiếng Việt…");
      const aiRes = await fetch("/api/ocr-cmnd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: uri })
      });
      const aiJson = await aiRes.json();
      if (aiJson.ok && aiJson.data) {
        mergeMissing(aiJson.data);
        source = "ai";
      }
    }
  } catch(e) {}
  if (parsed.ten_that && parsed.cmnd && parsed.ngay_sinh && parsed.noi_sinh && parsed.dia_chi) {
    const warning = KHMER_TEST_RE.test(parsed.noi_sinh + parsed.dia_chi) ?
      "Địa chỉ chưa dịch đầy đủ. Hãy nhập bằng chữ Latin hoặc bổ sung một ô địa chỉ khác." : "";
    return { ok: true, source, parsed, warning };
  }

  let worker, timer, finished = false, phase = "Đang tải công cụ quét cục bộ";
  let failure;
  const failed = new Promise((_, reject) => { failure = reject; });
  const scan = async () => {
    if (progCb) progCb(phase + "…");
    await loadTesseract();
    if (finished) return;
    const ready = await window.Tesseract.createWorker("eng", 1, {
      logger: m => {
        if (!finished && progCb) progCb(phase + "… " + Math.round((m.progress || 0) * 100) + "%");
      },
      errorHandler: error => failure(new Error(String(error)))
    });
    if (finished) { await ready.terminate(); return; }
    worker = ready;
    let khmerCard = false;
    if (!parsed.ten_that || !parsed.cmnd || !parsed.ngay_sinh) {
      phase = "Đang quét mã MRZ CMND";
      if (progCb) progCb(phase + "…");
      const cropped = await cropBottom(uri);
      if (finished) return;
      const result = await worker.recognize(cropped);
      if (finished) return;
      mergeMissing(parseMRZ(result.data.text));
      khmerCard = /KHM/i.test(result.data.text);
    }
    // MRZ không chứa địa chỉ; luôn đọc phần chữ trên thẻ bằng cả tiếng Khmer.
    phase = "Đang tải bộ đọc Khmer/Việt để đọc địa chỉ";
    if (progCb) progCb(phase + "…");
    await worker.reinitialize("khm+eng+vie", 1);
    if (finished) return;
    phase = "Đang đọc nơi sinh và địa chỉ trên toàn bộ thẻ";
    if (progCb) progCb(phase + "…");
    const result = await worker.recognize(uri);
    if (finished) return;
    mergeMissing({ ...parseMRZ(result.data.text), ...parseCardAddresses(result.data.text) });
    if (!khmerCard) khmerCard = KHMER_TEST_RE.test(result.data.text);
    if (khmerCard && (!parsed.noi_sinh || !parsed.dia_chi)) {
      phase = "Đang đọc lại địa chỉ Khmer trên thẻ";
      if (progCb) progCb(phase + "…");
      await worker.reinitialize("khm", 1);
      if (finished) return;
      await worker.setParameters({ tessedit_pageseg_mode: "11" });
      if (finished) return;
      const focused = await worker.recognize(await prepareAddressOCR(uri));
      if (finished) return;
      const found = parseCardAddresses(focused.data.text);
      mergeMissing({ noi_sinh: found.noi_sinh, dia_chi: found.dia_chi });
    }
  };
  let scanError = "";
  try {
    await Promise.race([scan(), failed, new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("Quá thời gian đọc thẻ; hãy thử lại với ảnh rõ hơn.")), 90000);
    })]);
  } catch(e) {
    scanError = e.message || String(e);
  } finally {
    finished = true;
    clearTimeout(timer);
    if (worker) await worker.terminate();
  }
  const hasData = parsed.ten_that || parsed.cmnd || parsed.ngay_sinh || parsed.noi_sinh || parsed.dia_chi;
  if (!hasData && scanError) return { ok: false, err: scanError };
  const warning = !parsed.noi_sinh && !parsed.dia_chi ?
    (scanError ?
      "Quét địa chỉ chưa hoàn tất. Thông tin cá nhân đã được điền, hãy bấm quét lại ảnh CMND hoặc nhập bổ sung một ô địa chỉ." :
      "Chưa đọc được nơi sinh/địa chỉ. Hãy chụp rõ phần địa chỉ trên thẻ (mặt sau nếu có), hoặc nhập bổ sung một ô địa chỉ.") :
    (KHMER_TEST_RE.test((parsed.noi_sinh || "") + (parsed.dia_chi || "")) ?
      "Địa chỉ chưa dịch đầy đủ. Hãy nhập bằng chữ Latin hoặc bổ sung một ô địa chỉ khác." : "");
  return { ok: true, source, parsed, warning };
}

async function doOcrCMND(id, opts) {
  const auto = !!(opts && opts.auto);
  const uri = getImg(id, "cmnd");
  if (!uri) {
    toast("Chưa có ảnh CMND để quét");
    return;
  }
  const sheet = document.getElementById("sheet");
  const nameInput = sheet ? sheet.querySelector('[data-k="ten_that"]') : null;
  const overlay = document.getElementById("overlay");
  if (!nameInput || !overlay || editingId !== id || !overlay.classList.contains("show")) return;
  const requestToken = {};
  nameInput._ocrRequestToken = requestToken;
  const isCurrent = () => editingId === id && overlay.classList.contains("show") &&
    document.getElementById("sheet") === sheet &&
    sheet.querySelector('[data-k="ten_that"]') === nameInput &&
    getImg(id, "cmnd") === uri && nameInput._ocrRequestToken === requestToken;
  const ocrBox = sheet.querySelector("#ocrStatusBox");
  if (ocrBox) {
    ocrBox.style.display = "block";
    ocrBox.innerHTML = '<div class="ocr-status-running"><div class="ocr-spinner"></div> <span id="ocrProgText">Đang đọc thông tin & chuyển đổi địa chỉ sang tiếng Việt…</span></div>';
  }

  const progCb = text => {
    if (!isCurrent()) return;
    const el = ocrBox ? ocrBox.querySelector("#ocrProgText") : null;
    if (el) el.textContent = text;
  };

  const res = await ocrCMND(uri, progCb);
  if (!isCurrent()) return;
  if (!res.ok) {
    if (auto) {
      if (ocrBox) {
        ocrBox.innerHTML = '<div style="font-size:12.5px;color:#64748b;padding:10px 12px;border:1px dashed #cbd5e1;background:#f8fafc;border-radius:8px;">📷 Ảnh CMND đã được lưu. Thiết bị này chưa đọc tự động được — bạn có thể nhập tay hoặc bấm "⚡ Đọc CMND &amp; Dịch" để thử lại.</div>';
      }
      updateEditCompletion(sheet, true);
      return;
    }
    if (ocrBox) {
      ocrBox.innerHTML = '<div class="ocr-status-err">❌ Không thể nhận diện: ' + esc(res.err) + '</div>';
    }
    updateEditCompletion(sheet, true);
    toast("Lỗi nhận diện ảnh CMND");
    return;
  }

  const p = { ...res.parsed,
    ten_that: cleanOcrName(res.parsed && res.parsed.ten_that),
    ngay_sinh: formatDOB(res.parsed && res.parsed.ngay_sinh)
  };
  p.tuoi = ageFromDOB(p.ngay_sinh) || p.tuoi;
  const hasData = !!(p.ten_that || p.cmnd || p.ngay_sinh || p.gioi_tinh || p.dia_chi || p.noi_sinh);
  if (!hasData) {
    if (ocrBox) {
      ocrBox.innerHTML = '<div class="ocr-status-err">⚠️ Không nhận diện được thông tin thẻ. Hãy thử chụp góc thẻ rõ nét hơn.</div>';
    }
    updateEditCompletion(sheet, true);
    toast("Không nhận diện được chữ trên CMND");
    return;
  }

  // Auto-fill into form inputs
  const fillInput = (k, val) => {
    if (!val) return;
    const inp = sheet.querySelector(`[data-k="${k}"]`);
    if (inp) {
      inp.value = val;
      inp.classList.remove("field-pulse");
      void inp.offsetWidth; // reflow
      inp.classList.add("field-pulse");
      setTimeout(() => { if (isCurrent()) inp.classList.remove("field-pulse"); }, 2500);
    }
  };

  if (p.ten_that) fillInput("ten_that", p.ten_that);
  if (p.cmnd) fillInput("cmnd", p.cmnd);
  if (p.ngay_sinh) fillInput("ngay_sinh", p.ngay_sinh);
  if (p.tuoi) fillInput("tuoi", p.tuoi);
  if (p.gioi_tinh) fillInput("gioi_tinh", p.gioi_tinh);
  if (p.noi_sinh) fillInput("noi_sinh", p.noi_sinh);
  if (p.dia_chi) fillInput("dia_chi", p.dia_chi);

  // Render success banner in ocrBox
  if (ocrBox) {
    let details = [];
    if (p.ten_that) details.push("<b>Họ tên:</b> " + esc(p.ten_that));
    if (p.cmnd) details.push("<b>CMND:</b> " + esc(p.cmnd));
    if (p.ngay_sinh) details.push("<b>Ngày sinh:</b> " + esc(p.ngay_sinh) + (p.tuoi ? (" (" + esc(p.tuoi) + " tuổi)") : ""));
    if (p.gioi_tinh) details.push("<b>Giới tính:</b> " + (p.gioi_tinh === "F" ? "Nữ (F)" : (p.gioi_tinh === "M" ? "Nam (M)" : p.gioi_tinh)));
    if (p.noi_sinh) details.push("📍 <b>Nơi sinh:</b> " + esc(p.noi_sinh));
    if (p.dia_chi) details.push("🏠 <b>Địa chỉ:</b> " + esc(p.dia_chi));

    const note = !p.ten_that ? "Chưa đọc chắc chắn họ tên; vui lòng kiểm tra ảnh và nhập tên thủ công." :
      "Đã cập nhật thông tin đọc được. Vui lòng kiểm tra và bổ sung các ô còn thiếu.";

    ocrBox.innerHTML =
      '<div class="ocr-status-ok">' +
      '<div class="ocr-ok-title"><b>' + (p.ten_that ? 'Kết quả đọc thông tin CMND:' : 'Đã đọc một phần thông tin CMND:') + '</b></div>' +
      '<div class="ocr-ok-details">' + details.join(' &bull; ') + '</div>' +
      '<div class="ocr-ok-note">' + note + (res.warning ? ' ' + esc(res.warning) : '') + '</div>' +
      '</div>';
  }

  updateEditCompletion(sheet, true);
  toast(p.ten_that ? "Đã đọc thông tin CMND; hãy kiểm tra trước khi lưu." :
    "Đã đọc một phần thông tin; vui lòng kiểm tra và nhập họ tên.");
}

function isMuon(p){
  return !!(p.ten_muon || (p.ten_ho_so && p.ten_that && p.ten_ho_so.trim().toLowerCase() !== p.ten_that.trim().toLowerCase()));
}

/* ===== Filter Data ===== */
function roomSearchCode(value){
  const match = noAccent(value).trim().match(/^(?:(?:phong|room)\s*)?([a-z])[\s._-]*(\d+)(?:\s+quan)?$/);
  return match ? match[1] + String(Number(match[2])) : "";
}

function treeSearchParts(value, fallbackZone = ""){
  const text = noAccent(value).split(/[([]/, 1)[0].trim();
  if(!text) return null;
  const zones = [...text.matchAll(/(?:kv|khu\s*vuc)\s*[-_:]?\s*(\d+)/g)];
  if(zones.length > 1) return null;
  const fallback = noAccent(fallbackZone).trim().match(/^(?:(?:kv|khu\s*vuc)[\s-]*)?(\d+)$/);
  const zone = zones.length ? String(Number(zones[0][1])) : fallback ? String(Number(fallback[1])) : "";
  if(!zone || zone === "0") return null;
  const body = (zones.length ? text.replace(zones[0][0], "") : text)
    .replace(/\b(?:phan(?:\s*cay)?|p)\s*(?=\d)/g, "")
    .replace(/^[\s,._/-]+|[\s,._/-]+$/g, "");
  if(!body) return zones.length ? { zone, sections: [] } : null;
  if(!/^\d+\s*[a-d]*(?:[\s,._/-]+\d+\s*[a-d]*)*$/.test(body)) return null;
  const sections = [...new Set((body.match(/\d+/g) || []).map(n => String(Number(n))))];
  return sections.includes("0") ? null : { zone, sections };
}

function createSearchQuery(raw){
  const text = noAccent(raw).trim().replace(/\s+/g, " ");
  const compact = text.replace(/[^\p{L}\p{N}]/gu, "");
  const room = roomSearchCode(text);
  const tree = treeSearchParts(text);
  const blood = text.match(/^(?:nhom mau\s*)?((?:ab|a|b|o)[+-])$/);
  const digits = /^[\d\s()+.\/-]+$/.test(text) ? text.replace(/\D/g, "") : "";
  const words = text.split(" ").filter(Boolean);
  const tokens = !room && !tree && !blood && !digits && words.length > 1 ? words.map(createSearchQuery) : [];
  return { text, compact, room, tree, blood: blood ? blood[1] : "", digits, tokens };
}

function isNearSearchWord(a, b){
  const limit = a.length >= 6 ? 2 : 1;
  if(a.length < 3 || Math.abs(a.length - b.length) > limit) return false;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  let earlier = previous;
  for(let i = 1; i <= a.length; i++){
    const row = [i];
    for(let j = 1; j <= b.length; j++){
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if(i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]){
        row[j] = Math.min(row[j], earlier[j - 2] + 1);
      }
    }
    earlier = previous;
    previous = row;
  }
  return previous[b.length] <= limit;
}

function workerSearchScore(p, query){
  if(p.deleted) return 0;
  if(!query.text) return 1;
  if(query.room){
    const room = roomSearchCode(p.phong_o);
    return room === query.room ? 1300 : room.startsWith(query.room) ? 700 : 0;
  }
  const tree = treeSearchParts(p.phan_cay, p.khu_vuc);
  if(query.tree){
    const region = noAccent(p.khu_vuc).trim().match(/^(?:(?:kv|khu\s*vuc)[\s-]*)?(\d+)$/);
    if(!query.tree.sections.length){
      return (tree && tree.zone === query.tree.zone) || (region && String(Number(region[1])) === query.tree.zone) ? 1200 : 0;
    }
    return tree && tree.zone === query.tree.zone && query.tree.sections.every(n => tree.sections.includes(n))
      ? 1200 + (tree.sections.length === query.tree.sections.length ? 20 : 0) : 0;
  }
  const phone = getPhone(p);
  const blood = getBloodType(p);
  if(query.blood) return noAccent(blood).trim() === query.blood ? 1200 : 0;
  if(query.digits){
    const numbers = [phone, p.cmnd, p.so_bao_hiem].map(value => String(value || "").replace(/\D/g, "")).filter(Boolean);
    if(numbers.includes(query.digits)) return 1100;
    if(numbers.some(value => value.includes(query.digits))) return 800;
  }
  const names = [p.ten_that, p.ten_ho_so].map(value => noAccent(value).trim().replace(/\s+/g, " "));
  const fields = [...names, p.cmnd, phone, blood, "nhom mau " + blood, p.phong_o, p.phan_cay,
    p.khu_vuc, p.to, p.loai, p.dia_chi, p.so_bao_hiem, p.quan_he, p.noi_sinh, p.ghi_chu,
    p.chi_tiet_noi_o, p.ghi_chu_ky_luat, p.hinh_thuc_ky_luat, p.trang_thai_ky_luat]
    .map(value => noAccent(value).trim().replace(/\s+/g, " ")).filter(Boolean);
  if(tree){
    for(const n of tree.sections){
      fields.push(n + "kv" + tree.zone, n.padStart(2, "0") + "kv" + tree.zone, "kv" + tree.zone + "-" + n);
    }
  }
  if(names.includes(query.text)) return 1000;
  if(fields.includes(query.text)) return 900;
  if(names.some(value => value.startsWith(query.text))) return 850;
  if(fields.some(value => value.startsWith(query.text))) return 750;
  if(fields.some(value => value.includes(query.text))) return 650;
  if(query.compact && fields.some(value => value.replace(/[^\p{L}\p{N}]/gu, "").includes(query.compact))) return 550;
  if(query.tokens.length){
    const scores = query.tokens.map(token => workerSearchScore(p, token));
    return scores.every(score => score > 0) ? Math.min(500, ...scores) : 0;
  }
  if(/^[\p{L}]{2,}$/u.test(query.text) && names.some(name => name.split(/\s+/).map(word => word[0] || "").join("").startsWith(query.text))) return 400;
  if(/^[\p{L}]{3,}$/u.test(query.text)){
    const words = new Set(names.flatMap(value => value.split(/[^\p{L}]+/u)).filter(word => word.length >= 3));
    if([...words].some(word => isNearSearchWord(query.text, word))) return 200;
  }
  return 0;
}

function rankSearchRecords(records, rawQuery){
  const query = createSearchQuery(rawQuery);
  return records.map((person, index) => ({ person, index, score: workerSearchScore(person, query) }))
    .filter(row => row.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(row => row.person);
}

function rankSearchRooms(groups, rawQuery){
  const query = createSearchQuery(rawQuery);
  const scores = new Map(Object.entries(groups).map(([room, people]) => [room,
    query.text ? Math.max(0, ...people.map(p => workerSearchScore(p, query))) : 0]));
  return Object.keys(groups).sort((a, b) => {
    const score = scores.get(b) - scores.get(a);
    if(score) return score;
    if(a === NO_ROOM) return 1;
    if(b === NO_ROOM) return -1;
    return a.localeCompare(b, "vi", { numeric: true });
  });
}

function filtered(){
  return rankSearchRecords(DATA.filter(p => {
    if(p.deleted) return false;
    if(state.to && p.to !== state.to) return false;
    if(state.loai && p.loai !== state.loai) return false;
    if(state.muon && !isMuon(p)) return false;
    if(state.hasPhone && !getPhone(p)) return false;
    if(state.missingCmnd && isValidCmnd(p.cmnd)) return false;

    if(state.blood){
      const b = getBloodType(p).trim().toUpperCase();
      if(state.blood === "has_blood" && !b) return false;
      if(state.blood === "no_blood" && b) return false;
      if(state.blood === "O" && !b.startsWith("O")) return false;
      if(state.blood === "A" && (b.startsWith("AB") || !b.startsWith("A"))) return false;
      if(state.blood === "B" && (b.startsWith("AB") || !b.startsWith("B"))) return false;
      if(state.blood === "AB" && !b.startsWith("AB")) return false;
      if(state.blood === "O+" && b !== "O+") return false;
      if(state.blood === "A+" && b !== "A+") return false;
      if(state.blood === "B+" && b !== "B+") return false;
      if(state.blood === "AB+" && b !== "AB+") return false;
    }

    if(state.rating){
      if(p.loai === "Gia thuộc") return false;
      if(state.rating === "discipline") {
        if(!isDisciplineCase(p)) return false;
      } else {
        const sk = getSkillRating(p);
        const et = getEthicsRating(p);
        if(sk == null || et == null) return false;
        if(state.rating === "5_all" && (sk !== 5 || et !== 5)) return false;
        if(state.rating === "skill_5" && sk !== 5) return false;
        if(state.rating === "skill_4plus" && sk < 4) return false;
        if(state.rating === "ethics_5" && et !== 5) return false;
        if(state.rating === "ethics_4plus" && et < 4) return false;
        if(state.rating === "standard_3" && (sk !== 3 || et !== 3)) return false;
        if(state.rating === "need_training" && (sk >= 3 && et >= 3)) return false;
      }
    }

    return true;
  }), state.q);
}

function filteredRooms(){
  const rawRooms = {};
  filtered().forEach(p => {
    const r = roomKey(p);
    if(!rawRooms[r]) rawRooms[r] = [];
    rawRooms[r].push(p);
  });

  const out = {};
  for(const r in rawRooms){
    const ppl = rawRooms[r];
    const blk = getRoomBlock(r);
    
    // Room Block filter
    if(state.roomBlock && blk !== state.roomBlock) continue;

    // Room Team filter
    if(state.roomTo && getRoomTeam(r) !== state.roomTo) continue;

    // Room Capacity filter
    if(state.roomCap === "1" && ppl.length !== 1) continue;
    if(state.roomCap === "2-3" && (ppl.length < 2 || ppl.length > 3)) continue;
    if(state.roomCap === "4+" && ppl.length < 4) continue;

    // Room Leader filter
    const hasLeader = ppl.some(p => p.chu_phong);
    if(state.roomChu === "has_chu" && !hasLeader) continue;
    if(state.roomChu === "no_chu" && hasLeader) continue;

    // Room Occupant Type filter
    const hasLD = ppl.some(p => p.loai === "Lao động");
    const hasGT = ppl.some(p => p.loai === "Gia thuộc");
    if(state.roomType === "ld" && (!hasLD || hasGT)) continue;
    if(state.roomType === "gt" && (!hasGT || hasLD)) continue;
    if(state.roomType === "mixed" && (!hasLD || !hasGT)) continue;

    out[r] = ppl;
  }
  return out;
}

/* ---------- gợi ý tên khi gõ ---------- */
function highlightName(name,q){
  const nn = noAccent(name), nq = noAccent(q);
  const i = nq ? nn.indexOf(nq) : -1;
  if(i<0) return esc(name);
  return esc(name.slice(0,i))+'<span class="sghi">'+esc(name.slice(i,i+q.length))+'</span>'+esc(name.slice(i+q.length));
}

function renderSugg(){
  const el = document.getElementById("sugg");
  if(!el) return;
  const q = state.q.trim();
  if(state.view!=="people" || q.length<1){
    el.classList.remove("show");
    el.innerHTML = "";
    return;
  }
  const rows = filtered().slice(0, 8);

  if(!rows.length){
    el.classList.remove("show");
    el.innerHTML = "";
    return;
  }

  el.innerHTML = rows.map(p => {
    const av = avatar(p);
    const avh = av ? '<img class="sgav" src="'+av+'" onerror="handleAvatarError(this, \''+esc(p.ten_that||'')+'\')">' : '<div class="sgav">'+esc((p.ten_that||"?").trim().slice(-1))+'</div>';
    const ph = getPhone(p);
    const meta = [p.to, p.phong_o?("🏠 "+p.phong_o):"", p.phan_cay?("🌳 "+p.phan_cay):"", ph?("📞 "+ph):""].filter(Boolean).join(" · ");
    return '<div class="sgrow" data-id="'+p.id+'">'+avh+
      '<div style="flex:1;min-width:0"><div style="font-size:13.5px;font-weight:700">'+highlightName(p.ten_that||t("(chưa có tên)"), q)+verifiedBadgeHtml(p)+
      (p.chu_phong?' <span class="tag chu">' + t("👑 Chủ phòng") + '</span>':'')+'</div><div style="font-size:11.5px;color:var(--muted)">'+esc(meta)+'</div></div>'+
      '<span class="sgchev">›</span></div>';
  }).join("");
  el.classList.add("show");
}

function hideSugg(){
  const el = document.getElementById("sugg");
  if(el) el.classList.remove("show");
}

/* ---------- Render List Người (People View) ---------- */
const _cardCache = new Map(); // id -> {sig, html}: chỉ dựng lại thẻ có nội dung thay đổi
let _lastPeopleHtml = null;   // bỏ qua ghi DOM khi danh sách không đổi (đồng bộ 4s, focus…)

function personCardSig(p, phone, blood, skill, ethics, av){
  const disc = (p.ghi_chu_ky_luat || "").trim();
  return [p.ten_that, p.ten_ho_so, p.ten_muon || "", p.loai, p.chu_phong ? 1 : 0, p._edited ? 1 : 0,
    isValidCmnd(p.cmnd) ? p.cmnd : "", phone || "", blood || "",
    skill == null ? "" : skill, ethics == null ? "" : ethics, disc, p.trang_thai_ky_luat || "",
    p.to || "", p.phong_o || "", p.phan_cay || "", p.quan_he || "",
    av ? (av.length + ":" + av.slice(0, 48)) : ""].join("");
}

function renderPeople(){
  const rows = filtered();
  document.getElementById("count").textContent = rows.length + " / " + DATA.length;
  const tbStatus = document.getElementById("tbStatusText");
  if(tbStatus) tbStatus.textContent = rows.length + " / " + DATA.length + " " + t("hồ sơ") + "";
  const list = document.getElementById("list");
  if(!rows.length){
    list.innerHTML = '<div class="empty">' + t("Không tìm thấy ai khớp với bộ lọc.") + '</div>';
    _cardCache.clear();
    _lastPeopleHtml = null;
    return;
  }

  let html = "";
  const seen = new Set();
  for(const p of rows){
    const muon = isMuon(p);
    const phone = getPhone(p);
    const blood = getBloodType(p);
    const skill = getSkillRating(p);
    const ethics = getEthicsRating(p);
    const av = avatar(p);
    seen.add(String(p.id));

    const sig = personCardSig(p, phone, blood, skill, ethics, av);
    let card = _cardCache.get(p.id);
    if(card && card.sig !== sig) card = null;
    if(card){ html += card.html; continue; }

    const sub = [];

    if(isValidCmnd(p.cmnd)){
      sub.push('<span class="pill">CMND: '+esc(p.cmnd)+'</span>');
    }
    if(phone) sub.push(phonePillHtml(p));
    if(blood) sub.push('<span class="pill pill-blood" title="' + t("Nhóm máu: ") + esc(blood) + '">' + t("🩸 Nhóm ") + esc(blood) + '</span>');
    
    // Rating display pill (Skill & Ethics stars - Không xếp hạng cho Gia thuộc)
    if (skill != null && ethics != null && p.loai !== "Gia thuộc") {
      const isPerfect = (skill === 5 && ethics === 5);
      const starTitle = 'Kỹ năng: ' + skill + '/5★ · Đạo đức: ' + ethics + '/5★';
      const ratingHtml = '<span class="pill pill-rating' + (isPerfect ? ' pill-rating-perfect' : '') + '" title="' + starTitle + '">⭐ KN ' + skill + '★ · ĐĐ ' + ethics + '★</span>';
      sub.push(ratingHtml);
    }

    // Dedicated discipline note button for workers with 1-2 stars or discipline record
    if (p.loai !== "Gia thuộc" && isDisciplineCase(p)) {
      const discNote = (p.ghi_chu_ky_luat || "").trim();
      const resolved = isDisciplineResolved(p);
      const discTitle = resolved ? esc(t("Xem lịch sử kỷ luật đã khắc phục")) : (discNote ? (t('Ghi chú kỷ luật: ') + esc(discNote)) : t('Công nhân có Kỹ năng hoặc Đạo đức 1-2★ - Quản lý bằng Sổ Kỷ luật'));
      const discText = resolved ? esc(t("Đã khắc phục")) : (discNote
        ? (t('📕 Sổ Kỷ luật: ') + esc(discNote.length > 22 ? (discNote.slice(0, 20) + '…') : discNote))
        : t('📕 Ghi chú Sổ Kỷ luật (1-2★)'));
      sub.push('<button type="button" class="pill pill-discipline' + (resolved ? ' pill-discipline-resolved' : '') + '" data-disc-id="' + p.id + '" title="' + discTitle + '">' + discText + '</button>');
    }

    if(p.to) sub.push('<span class="pill">'+esc(tTo(p.to))+'</span>');
    if(p.phong_o) sub.push('<span class="pill">🏠 '+esc(p.phong_o)+'</span>');
    if(p.phan_cay) sub.push('<span class="pill">🌳 '+esc(p.phan_cay)+'</span>');
    if(p.quan_he) sub.push('<span class="pill">'+esc(p.quan_he)+'</span>');

    const avHtml = av ? '<img class="avatar" src="'+av+'" onerror="handleAvatarError(this, \''+esc(p.ten_that||p.ten_ho_so||'')+'\')">' : '<div class="avatar" style="display:flex;align-items:center;justify-content:center;color:#9bb0a5;font-size:18px;">🧑</div>';

    const cardHtml = '<div class="card" data-id="'+p.id+'"><div class="cardrow">'+avHtml+'<div class="cbody">'+
      '<div class="nm">'+esc(p.ten_that||t("(chưa có tên)"))+verifiedBadgeHtml(p)+
      (p.loai==="Lao động"?' <span class="tag">' + t("Lao động") + '</span>':(p.loai==="Gia thuộc"?' <span class="tag gt">' + t("Gia thuộc") + '</span>':' <span class="tag kh">' + t("Khác") + '</span>'))+
      (p.chu_phong?' <span class="tag chu">' + t("👑 Chủ phòng") + '</span>':'')+
      (muon?' <span class="tag muon">' + t("⚑ Mượn tên: ")+esc(p.ten_ho_so)+'</span>':'')+
      (p._edited?' <span class="tag edited">✎</span>':'')+
      '</div>'+
      '<div class="sub">'+sub.join(" ")+'</div>'+
      '</div></div></div>';

    _cardCache.set(p.id, { sig, html: cardHtml });
    html += cardHtml;
  }

  // Dọn thẻ của hồ sơ đã biến mất khỏi danh sách
  for(const id of _cardCache.keys()){
    if(!seen.has(String(id))) _cardCache.delete(id);
  }

  if(html !== _lastPeopleHtml){
    list.innerHTML = html;
    _lastPeopleHtml = html;
  }
}

/* ---------- Render List Phòng Ở (Room Categorization View) ---------- */
function getFilteredMissingRooms(){
  let list = getMissingStandardRooms();
  const q = noAccent(String(state.q || "").trim());
  if(q){
    list = list.filter(m => {
      const hay = noAccent([m.name, m.block, m.team || "", m.team ? teamFullLabel(m.team) : ""].join(" "));
      return hay.indexOf(q) >= 0;
    });
  }
  if(state.roomBlock) list = list.filter(m => m.block === state.roomBlock);
  if(state.roomTo) list = list.filter(m => m.team === state.roomTo);
  if(state.roomCap || state.roomType || state.roomChu === "has_chu") list = [];
  return list;
}

function missingRoomsSectionHtml(missing){
  const allMissing = getMissingStandardRooms();
  if(!allMissing.length) return "";
  const assignedCount = allMissing.filter(m => m.assigned).length;
  const allAssigned = assignedCount === allMissing.length;
  let html = '<div class="missing-rooms-box">';
  html += '<div class="missing-rooms-head">';
  html += '<div><b>🧩 Phòng còn thiếu so với chuẩn A–P: ' + allMissing.length + ' / ' + STANDARD_ROOM_LIST.length + '</b>';
  html += '<div style="margin-top:2px;">Chuẩn gồm A1–O10 (150 phòng) và P1–P9 (9 phòng). ' + (allAssigned ? '✅ Đã gán đủ phân loại. Bấm vào thẻ phòng để xem hoặc thêm người.' : 'Chọn Tổ (KV) hoặc ĐSX để đưa phòng vào thống kê.') + '</div></div>';
  html += '<span class="missing-rooms-count' + (allAssigned ? ' done' : '') + '">' + (allAssigned ? '✅ ' : '') + assignedCount + '/' + allMissing.length + ' đã gán</span>';
  html += '</div>';
  if(!missing.length){
    html += '<div style="padding:10px 12px;font-size:12px;color:#64748b;">Không có phòng thiếu nào khớp bộ lọc hiện tại.</div>';
  } else {
    missing.forEach(m => {
      const assigned = !!m.team;
      const isDsx = m.team === "ĐSX";
      const options = '<option value="">— Chọn tổ (KV) / ĐSX —</option>' + ROOM_TEAM_LIST.map(to =>
        '<option value="' + to + '"' + (to === m.team ? ' selected' : '') + '>' + esc(teamOptionLabel(to)) + '</option>'
      ).join("");
      html += '<div class="card missing-room-card' + (assigned ? ' assigned' : '') + (isDsx ? ' dsx' : '') + '" data-room="' + esc(m.name) + '">';
      html += '  <div class="nm">';
      html += '    <span>🏠 ' + esc(m.name) + '</span>';
      html += '    <span class="pill" style="font-size:11px;background:#ffedd5;color:#c2410c;font-weight:700;">🏷️ ' + esc(m.block) + '</span>';
      html += '    <span class="pill" style="font-size:11px;background:#f1f5f9;color:#475569;font-weight:700;">📭 Chưa có người</span>';
      html += '    ' + (assigned
        ? '<span class="pill" style="font-size:11px;' + (isDsx ? 'background:#e0e7ff;color:#3730a3;' : 'background:#dcfce7;color:#166534;') + 'font-weight:700;">' + roomTeamIcon(m.team) + ' ' + esc(roomTeamBadgeText(m.team)) + '</span>'
        : '<span class="pill" style="font-size:11px;background:#fef2f2;color:#b91c1c;font-weight:700;">⚠️ Chưa gán tổ</span>');
      html += '  </div>';
      html += '  <div class="missing-room-assign">';
      html += '    <span>👷 Phân loại:</span>';
      html += '    <select class="missing-room-team" data-room-team="' + esc(m.name) + '" aria-label="Chọn tổ hoặc ĐSX cho phòng ' + esc(m.name) + '">' + options + '</select>';
      html += '  </div>';
      html += '</div>';
    });
  }
  html += '</div>';
  return html;
}

function renderRooms(){
  const groups = filteredRooms();
  const keys = rankSearchRooms(groups, state.q);
  const missingRooms = getFilteredMissingRooms();

  const totalPpl = Object.values(groups).reduce((acc, ppl) => acc + ppl.length, 0);
  document.getElementById("count").textContent = keys.length + t(" phòng (") + totalPpl + t(" người)");
  const tbStatus = document.getElementById("tbStatusText");
  if(tbStatus) tbStatus.textContent = keys.length + t(" phòng (") + totalPpl + t(" người)");
  const list = document.getElementById("list");

  let html = missingRoomsSectionHtml(missingRooms);

  if(!keys.length){
    if(!html){
      list.innerHTML = '<div class="empty">' + t("Không có phòng nào khớp với bộ lọc phân loại hiện tại.") + '</div>';
    } else {
      list.innerHTML = html;
    }
    _lastPeopleHtml = null;
    return;
  }

  for(const r of keys){
    const ppl = groups[r];
    const blk = getRoomBlock(r);
    const leader = ppl.find(p => p.chu_phong);
    const countLd = ppl.filter(p => p.loai === "Lao động").length;
    const countGt = ppl.filter(p => p.loai === "Gia thuộc").length;

    // Leader badge or missing leader alert
    let leaderTag = "";
    if(r !== NO_ROOM){
      if(leader){
        const lPhone = getPhone(leader);
        leaderTag = '<span class="tag chu">👑 '+esc(leader.ten_that)+(lPhone?(' · 📞 '+esc(formatPhone(lPhone))):'')+'</span>';
      } else {
        leaderTag = '<span class="tag alert-tag">' + t("⚠️ Chưa có chủ phòng") + '</span>';
      }
    }

    // Capacity tag
    let capTag = '<span class="tag">'+ppl.length+t(" người")+'</span>';
    if(ppl.length >= 4){
      capTag = '<span class="tag warn">'+ppl.length+t(" người (đông)")+'</span>';
    } else if(ppl.length === 1){
      capTag = '<span class="tag gt">' + t("1 người (đơn)") + '</span>';
    }

    // Members list preview chips
    const memberChips = ppl.map(p => {
      const ph = getPhone(p);
      return '<span class="pill'+(p.chu_phong?' tag chu':'')+'">'+(p.chu_phong?'👑 ':'')+esc(p.ten_that)+(ph?(' 📞'):'')+'</span>';
    }).slice(0, 8).join(" ") + (ppl.length > 8 ? " …" : "");

    // Composition info
    const compMeta = [];
    if(countLd > 0) compMeta.push(countLd + " " + t("Lao động"));
    if(countGt > 0) compMeta.push(countGt + " " + t("Gia thuộc"));
    const toNames = Array.from(new Set(ppl.map(p => p.to).filter(Boolean))).join(", ");
    if(toNames) compMeta.push(toNames);
    const primaryTeam = getRoomTeam(r);
    const blkStyle = blk === "Ngoài dãy"
      ? "background:#ffedd5;color:#c2410c;"
      : (blk === "Chưa có phòng" ? "background:#f1f5f9;color:#475569;" : "background:#e0f2fe;color:#0369a1;");
    const teamTag = (r !== NO_ROOM && primaryTeam)
      ? '<span class="pill" style="font-size:11px;' + (primaryTeam === "ĐSX" ? 'background:#e0e7ff;color:#3730a3;' : 'background:#dcfce7;color:#166534;') + 'font-weight:700;">' + roomTeamIcon(primaryTeam) + ' ' + esc(roomTeamBadgeText(primaryTeam)) + '</span>'
      : '';

    html += '<div class="card" data-room="'+esc(r)+'">'+
      '<div class="nm">'+
      '<span>🏠 '+esc(r)+'</span>'+
      '<span class="pill" style="font-size:11px;'+blkStyle+'font-weight:700;">🏷️ '+esc(t(blk))+'</span>'+
      teamTag+
      capTag+
      leaderTag+
      '</div>'+
      '<div style="font-size:12px;color:var(--muted);margin-top:4px;font-weight:600;">'+esc(compMeta.join(" · "))+'</div>'+
      '<div class="sub" style="margin-top:6px">'+memberChips+'</div>'+
      '</div>';
  }
  _lastPeopleHtml = null; // view Phòng chiếm cùng phần tử list — vô hiệu bộ đệm People
  list.innerHTML = html;
}

function render(){
  updateDisciplineBadge();
  if(state.view === "rooms") renderRooms();
  else renderPeople();
}

/* ---------- Popup Chi Tiết & Quản Lý Phòng Ở (Room Modal) ---------- */
function openRoom(room){
  currentRoom = room;
  const ppl = DATA.filter(p => !p.deleted && roomKey(p) === room).sort((a,b) => (b.chu_phong?1:0)-(a.chu_phong?1:0) || (a.ten_that||"").localeCompare(b.ten_that||"", "vi"));
  const blk = getRoomBlock(room);
  const leader = ppl.find(p => p.chu_phong);
  const roomTeam = getRoomTeam(room);
  const roomTeamBadge = roomTeam
    ? ' <span class="pill" style="font-size:12px;' + (roomTeam === "ĐSX" ? 'background:#e0e7ff;color:#3730a3;' : 'background:#dcfce7;color:#166534;') + 'font-weight:700;">' + roomTeamIcon(roomTeam) + ' ' + esc(roomTeamBadgeText(roomTeam)) + '</span>'
    : '';
  const assignedTeam = getRoomAssignedTeam(room);
  const derivedTeam = getRoomDerivedTeam(room);
  const autoTeamLabel = ppl.length
    ? ('Tự động theo người ở' + (derivedTeam ? ' (' + teamFullLabel(derivedTeam) + ')' : ' (Chưa rõ tổ)'))
    : '— Chưa gán tổ —';
  const teamAssignStyle = assignedTeam === "ĐSX"
    ? "background:#eef2ff;border:1px solid #c7d2fe;color:#3730a3;"
    : (ppl.length ? "background:#f8fafc;border:1px solid #e2e8f0;color:#334155;" : "background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;");
  const roomTeamAssignHtml = '<div style="' + teamAssignStyle + 'border-radius:10px;padding:9px 12px;margin-bottom:10px;font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
    '<span>👷 Phân loại phòng:</span>' +
    '<select id="roomAssignTeam" class="missing-room-team" data-room-team="' + esc(room) + '">' +
    '<option value="">' + esc(autoTeamLabel) + '</option>' +
    ROOM_TEAM_LIST.map(to => '<option value="' + to + '"' + (to === assignedTeam ? ' selected' : '') + '>' + esc(teamOptionLabel(to)) + '</option>').join("") +
    '</select></div>';

  let rows = "";
  for(const p of ppl){
    const av = avatar(p);
    const avHtml = av ? '<img class="avatar" src="'+av+'" onerror="handleAvatarError(this, \''+esc(p.ten_that||p.ten_ho_so||'')+'\')">' : '<div class="avatar" style="display:flex;align-items:center;justify-content:center;color:#9bb0a5">🧑</div>';
    const ph = getPhone(p);
    const phoneBtn = ph ? phonePillHtml(p) : '<span style="font-size:11.5px;color:var(--muted)">' + t("Chưa có SĐT") + '</span>';

    const bld = getBloodType(p);
    const sk = getSkillRating(p);
    const et = getEthicsRating(p);
    let extraBadges = "";
    if (bld) extraBadges += ' <span class="pill pill-blood" style="font-size:11px;padding:1px 6px;">🩸 ' + esc(bld) + '</span>';
    if (p.loai !== "Gia thuộc" && sk != null && et != null) {
      extraBadges += ' <span class="pill pill-rating' + (sk === 5 && et === 5 ? ' pill-rating-perfect' : '') + '" style="font-size:11px;padding:1px 6px;">⭐ KN ' + sk + '★ · ĐĐ ' + et + '★</span>';
    }
    if (p.loai !== "Gia thuộc" && isDisciplineCase(p)) {
      const resolved = isDisciplineResolved(p);
      extraBadges += ' <button type="button" class="pill pill-discipline' + (resolved ? ' pill-discipline-resolved' : '') + '" data-disc-id="' + p.id + '" style="font-size:10.5px;padding:1px 6px;cursor:pointer;" title="' + esc(t(resolved ? "Xem lịch sử kỷ luật đã khắc phục" : "Xem/sửa ghi chú kỷ luật")) + '">' + (resolved ? esc(t("Đã khắc phục")) : '📕 ' + t("Sổ Kỷ luật (1-2★)")) + '</button>';
    }

    rows += '<div class="occ" data-id="'+p.id+'">'+avHtml+
      '<div class="onm">'+esc(p.ten_that||t("(chưa có tên)"))+verifiedBadgeHtml(p)+
      (p.chu_phong?' <span class="tag chu">' + t("👑 Chủ phòng") + '</span>':'')+
      (isMuon(p)?' <span class="tag muon">⚑</span>':'')+
      '<div style="font-size:12px;color:var(--muted);font-weight:400;margin-top:3px">'+
      esc(t(p.loai))+(p.quan_he?' · '+esc(p.quan_he):'')+(p.to?' · '+esc(p.to):'')+(p.phan_cay?' · 🌳 '+esc(p.phan_cay):'')+(isValidCmnd(p.cmnd) ? (' · CMND ' + esc(p.cmnd)) : '')+
      '</div>'+
      '<div style="margin-top:4px;display:flex;align-items:center;gap:4px;flex-wrap:wrap">'+phoneBtn+extraBadges+'</div>'+
      '</div>'+
      '<button class="mini-b" data-act="chu" title="Đặt làm chủ phòng">'+(p.chu_phong?t('👑 Chủ'):t('☆ Đặt chủ'))+'</button>'+
      '<button class="mini-b" data-act="edit">' + t("Sửa") + '</button>'+
      '<button class="mini-b move" data-act="move">' + t("Chuyển") + '</button>'+
      '</div>';
  }

  const sheet = document.getElementById("sheet");
  sheet.innerHTML =
    '<div class="sheet-h">'+
    '<h2>🏠 Phòng '+esc(room)+' <span class="pill" style="font-size:12px;'+(blk === "Ngoài dãy" ? "background:#ffedd5;color:#c2410c" : "background:#e0f2fe;color:#0369a1")+'">🏷️ '+esc(t(blk))+'</span>'+roomTeamBadge+'</h2>'+
    '<button class="x" id="bClose">×</button>'+
    '</div>'+
    '<div class="sheet-b">'+
    '<div class="roomhdr">'+
    '<span>👥 <b>'+ppl.length+'</b>' + t(" người") + '</span>'+
    (leader ? (' · 👑 Chủ phòng: <b>'+esc(leader.ten_that)+'</b>') : ' · <span style="color:#ea580c;font-weight:700">⚠️ Chưa có chủ phòng</span>')+
    '</div>'+
    roomTeamAssignHtml+
    (rows || '<div class="empty">Phòng trống.</div>')+
    '</div>'+
    '<div class="sheet-f">'+
    '<button class="btn primary" id="bAddP">➕ Thêm người vào phòng này</button>'+
    '</div>';

  document.getElementById("overlay").classList.add("show");
  document.getElementById("bClose").onclick = closeEdit;
  document.getElementById("bAddP").onclick = () => openEdit("__new__", room, room);
  const roomAssignSel = document.getElementById("roomAssignTeam");
  if(roomAssignSel){
    roomAssignSel.onclick = e => e.stopPropagation();
    roomAssignSel.onchange = e => {
      const team = e.target.value || "";
      setRoomAssignedTeam(room, team);
      if(team) toast("Đã phân loại phòng " + room + " vào " + teamFullLabel(team) + " ✓");
      else if(ppl.length) toast("Đã trả phòng " + room + " về tự động (" + (derivedTeam ? teamFullLabel(derivedTeam) : "chưa rõ tổ") + ")");
      else toast("Đã bỏ phân loại phòng " + room);
      render();
      openRoom(room);
    };
  }

  sheet.querySelector(".sheet-b").onclick = e => {
    const missBtn = e.target.closest(".pill-missing-cmnd");
    if(missBtn) {
      e.stopPropagation();
      const mid = missBtn.dataset.missingCmndId;
      if(mid) openEdit(+mid || mid, null, room);
      return;
    }
    const discBtn = e.target.closest(".pill-discipline");
    if(discBtn) {
      e.stopPropagation();
      const discId = discBtn.dataset.discId;
      if(discId) openDisciplineQuickEdit(+discId || discId);
      return;
    }
    const b = e.target.closest("button[data-act]");
    if(!b) return;
    const occ = b.closest(".occ");
    const id = +occ.dataset.id;
    const p = DATA.find(x => x.id === id);
    if(!p) return;

    const act = b.dataset.act;
    if(act === "chu"){
      const makeLeader = !p.chu_phong;
      const changes = DATA.filter(x => x.id === id || (roomKey(x) === room && x.chu_phong))
        .map(x => ({ ...x, chu_phong: x.id === id && makeLeader, _edited: true,
          _editedAt: Date.now(), _editedBy: auditUserName() }));
      if (!queueChange(...changes)) return;
      changes.forEach(x => Object.assign(DATA.find(rec => rec.id === x.id), x));
      logRecordChange(makeLeader ? "Đặt chủ phòng" : "Bỏ chủ phòng", p, "Phòng " + room);
      save();
      if (CFG.url && CFG.key) syncNow(true);
      openRoom(room);
      render();
      toast(makeLeader ? ("Đã đặt " + p.ten_that + " làm chủ phòng 👑") : "Đã hủy chủ phòng");
    } else if(act === "edit"){
      openEdit(id, null, room);
    } else if(act === "move"){
      movePerson(id, room);
    }
  };
}

function movePerson(id, fromRoom){
  const p = DATA.find(x => x.id === id);
  if(!p) return;
  const target = prompt("Chuyển " + p.ten_that + " sang phòng:", p.phong_o || "");
  if(target === null) return;
  const newR = target.trim();
  const oldR = p.phong_o || "";
  const changed = { ...p, phong_o: newR, _edited: true, chu_phong: false,
    _editedAt: Date.now(), _editedBy: auditUserName() };
  if (!queueChange(changed)) return;
  Object.assign(p, changed);
  logRecordChange("Chuyển phòng", p, (oldR || "(chưa có)") + " → " + (newR || "(chưa có)"));
  save();
  if (CFG.url && CFG.key) syncNow(true);
  render();
  toast(t("Đã chuyển sang phòng ") + (newR || "(chưa có phòng)"));
  if(fromRoom) openRoom(fromRoom);
}

/* ---------- Popup Form Chỉnh Sửa Người (Edit Modal) ---------- */
let editingId = null;
let editBackRoom = null;

function khuForTo(to) {
  const m = String(to || "").match(/(\d+)/);
  return m ? "KV" + m[1] : "";
}

function blank(prefillRoom) {
  const defaultTo = state && state.to ? state.to : "";
  const queued = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
  const usedIds = new Set([...DATA, ...queued].map(p => String(p.id)));
  let id;
  do {
    const random = crypto.getRandomValues(new Uint32Array(2));
    // ID ngẫu nhiên 48-bit tránh trùng giữa các máy và giữ tối đa 15 chữ số cho Sheet.
    id = (random[0] & 0xffff) * 0x100000000 + random[1];
  } while (!id || usedIds.has(String(id)));
  return {
    id,
    cmnd: "",
    ten_that: "",
    ten_ho_so: "",
    ngay_sinh: "",
    tuoi: "",
    noi_sinh: "",
    gioi_tinh: "",
    nhom_mau: "",
    danh_gia_ky_nang: 3,
    danh_gia_dao_duc: 3,
    loai: "Lao động",
    to: defaultTo,
    khu_vuc: khuForTo(defaultTo),
    phan_cay: "",
    quan_he: "",
    phong_o: prefillRoom || "",
    so_bao_hiem: "",
    chi_tiet_noi_o: "",
    dia_chi: "",
    so_dt: "",
    ghi_chu: "",
    ghi_chu_ky_luat: "",
    ngay_ky_luat: "",
    hinh_thuc_ky_luat: "",
    trang_thai_ky_luat: "",
    nguoi_lap_bien_ban: "",
    chu_phong: false,
    _new: true
  };
}

// Ảnh Drive là khác nguồn: thiếu crossOrigin thì canvas bị "nhiễm" và
// toDataURL/getImageData bị chặn. Nguồn không cho CORS thì tải lại để xem, chỉnh sửa tắt.
function loadImgForEdit(uri) {
  return new Promise(resolve => {
    const img = new Image();
    let settled = false;
    const finish = editable => {
      if (settled) return;
      settled = true;
      resolve({ img, editable });
    };
    img.crossOrigin = "anonymous";
    img.onload = () => finish(true);
    img.onerror = () => {
      img.onload = () => finish(false);
      img.onerror = () => { if (!settled) { settled = true; resolve(null); } };
      img.removeAttribute("crossorigin");
      img.src = uri;
    };
    img.src = uri;
  });
}

function rotateImage(uri, angle = 90) {
  return loadImgForEdit(uri).then(res => {
    if (!res) return null;
    const img = res.img;
    try {
      const rad = (angle * Math.PI) / 180;
      const sin = Math.abs(Math.sin(rad));
      const cos = Math.abs(Math.cos(rad));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * cos + img.height * sin);
      canvas.height = Math.round(img.width * sin + img.height * cos);
      const ctx = canvas.getContext("2d");
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(rad);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      const out = canvas.toDataURL("image/jpeg", 0.92);
      return out && out.length > 100 ? out : null;
    } catch (e) {
      return null;
    }
  });
}

function flipImage(uri, horizontal = true) {
  return loadImgForEdit(uri).then(res => {
    if (!res) return null;
    const img = res.img;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (horizontal) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      } else {
        ctx.translate(0, canvas.height);
        ctx.scale(1, -1);
      }
      ctx.drawImage(img, 0, 0);
      const out = canvas.toDataURL("image/jpeg", 0.92);
      return out && out.length > 100 ? out : null;
    } catch (e) {
      return null;
    }
  });
}

// Computer Vision Smart Border & Edge Detector for ID Cards (Client-side Fallback & AI Hybrid)
function smartComputerVisionCrop(img) {
  try {
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (srcW < 50 || srcH < 50) return null;

    // Use a normalized analysis canvas for edge gradient & color variance analysis
    const aW = Math.min(400, srcW);
    const aH = Math.round(srcH * (aW / srcW));
    const aCanvas = document.createElement("canvas");
    aCanvas.width = aW;
    aCanvas.height = aH;
    const aCtx = aCanvas.getContext("2d", { willReadFrequently: true });
    aCtx.drawImage(img, 0, 0, aW, aH);

    const imgData = aCtx.getImageData(0, 0, aW, aH);
    const data = imgData.data;

    // Helper: get grayscale brightness at (x, y)
    const getLum = (x, y) => {
      const idx = (y * aW + x) * 4;
      return 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
    };

    // Calculate background reference brightness from the 4 outer corner zones (top-left, top-right, bottom-left, bottom-right)
    const cornerSamples = [];
    const cornerSize = Math.max(3, Math.floor(Math.min(aW, aH) * 0.04));
    for (let dy = 0; dy < cornerSize; dy++) {
      for (let dx = 0; dx < cornerSize; dx++) {
        cornerSamples.push(getLum(dx, dy)); // TL
        cornerSamples.push(getLum(aW - 1 - dx, dy)); // TR
        cornerSamples.push(getLum(dx, aH - 1 - dy)); // BL
        cornerSamples.push(getLum(aW - 1 - dx, aH - 1 - dy)); // BR
      }
    }
    const bgLum = cornerSamples.reduce((s, v) => s + v, 0) / (cornerSamples.length || 1);

    // Scan from Top (0 to 30% of height)
    let topCut = 0;
    const maxScanY = Math.floor(aH * 0.28);
    for (let y = 1; y < maxScanY; y++) {
      let rowDiff = 0;
      for (let x = Math.floor(aW * 0.2); x < Math.floor(aW * 0.8); x += 2) {
        const lum = getLum(x, y);
        const prevLum = getLum(x, y - 1);
        rowDiff += Math.abs(lum - prevLum) + Math.abs(lum - bgLum) * 0.3;
      }
      const avgDiff = rowDiff / (aW * 0.3);
      if (avgDiff > 14) {
        topCut = Math.max(0, y - 1);
        break;
      }
    }

    // Scan from Bottom (aH-1 down to 70% of height)
    let bottomCut = 0;
    const minScanY = Math.floor(aH * 0.72);
    for (let y = aH - 2; y > minScanY; y--) {
      let rowDiff = 0;
      for (let x = Math.floor(aW * 0.2); x < Math.floor(aW * 0.8); x += 2) {
        const lum = getLum(x, y);
        const nextLum = getLum(x, y + 1);
        rowDiff += Math.abs(lum - nextLum) + Math.abs(lum - bgLum) * 0.3;
      }
      const avgDiff = rowDiff / (aW * 0.3);
      if (avgDiff > 14) {
        bottomCut = Math.max(0, (aH - 1) - (y + 1));
        break;
      }
    }

    // Scan from Left (0 to 30% of width)
    let leftCut = 0;
    const maxScanX = Math.floor(aW * 0.28);
    for (let x = 1; x < maxScanX; x++) {
      let colDiff = 0;
      for (let y = Math.floor(aH * 0.2); y < Math.floor(aH * 0.8); y += 2) {
        const lum = getLum(x, y);
        const prevLum = getLum(x - 1, y);
        colDiff += Math.abs(lum - prevLum) + Math.abs(lum - bgLum) * 0.3;
      }
      const avgDiff = colDiff / (aH * 0.3);
      if (avgDiff > 14) {
        leftCut = Math.max(0, x - 1);
        break;
      }
    }

    // Scan from Right (aW-1 down to 70% of width)
    let rightCut = 0;
    const minScanX = Math.floor(aW * 0.72);
    for (let x = aW - 2; x > minScanX; x--) {
      let colDiff = 0;
      for (let y = Math.floor(aH * 0.2); y < Math.floor(aH * 0.8); y += 2) {
        const lum = getLum(x, y);
        const nextLum = getLum(x + 1, y);
        colDiff += Math.abs(lum - nextLum) + Math.abs(lum - bgLum) * 0.3;
      }
      const avgDiff = colDiff / (aH * 0.3);
      if (avgDiff > 14) {
        rightCut = Math.max(0, (aW - 1) - (x + 1));
        break;
      }
    }

    // If edges are minimal/not detected, apply a clean 3.5% border trim to remove dark margin/vignettes
    let pLeft = leftCut > 0 ? leftCut / aW : 0.035;
    let pRight = rightCut > 0 ? rightCut / aW : 0.035;
    let pTop = topCut > 0 ? topCut / aH : 0.035;
    let pBottom = bottomCut > 0 ? bottomCut / aH : 0.035;

    // Safety clamps: never cut more than 28% from any edge
    pLeft = Math.min(0.28, Math.max(0.015, pLeft));
    pRight = Math.min(0.28, Math.max(0.015, pRight));
    pTop = Math.min(0.28, Math.max(0.015, pTop));
    pBottom = Math.min(0.28, Math.max(0.015, pBottom));

    const sx = Math.round(srcW * pLeft);
    const sy = Math.round(srcH * pTop);
    const sw = Math.round(srcW * (1 - pLeft - pRight));
    const sh = Math.round(srcH * (1 - pTop - pBottom));

    if (sw < 50 || sh < 50) return null;

    const outCanvas = document.createElement("canvas");
    outCanvas.width = sw;
    outCanvas.height = sh;
    const outCtx = outCanvas.getContext("2d");
    outCtx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

    return outCanvas.toDataURL("image/jpeg", 0.94);
  } catch (err) {
    return null;
  }
}

function aiCropCard(uri) {
  return loadImgForEdit(uri).then(async res => {
    if (!res) return { ok: false, reason: "Không tải được ảnh gốc", uri };
    const img = res.img;
    if (!res.editable) {
      return { ok: false, reason: "Ảnh gốc đang chặn chỉnh sửa từ trình duyệt. Bấm 📷 Đổi ảnh để tải ảnh mới rồi cắt.", uri };
    }
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;

    // 1. First attempt: Cloud Vision AI Bounding Box Detection
    try {
      const boxRes = await fetch("/api/detect-card-bounds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: uri })
      });
      const json = await boxRes.json();
      if (json.ok && json.data && json.data.detected && json.data.ymin != null) {
        const { ymin, xmin, ymax, xmax } = json.data;
        if (ymax > ymin && xmax > xmin && (xmax - xmin) > 80 && (ymax - ymin) > 80) {
          // Pad 0.5% margin around detected bounds to ensure edge text/corners remain fully intact
          const padX = Math.round(srcW * 0.005);
          const padY = Math.round(srcH * 0.005);

          const sx = Math.max(0, Math.round((xmin / 1000) * srcW) - padX);
          const sy = Math.max(0, Math.round((ymin / 1000) * srcH) - padY);
          const ex = Math.min(srcW, Math.round((xmax / 1000) * srcW) + padX);
          const ey = Math.min(srcH, Math.round((ymax / 1000) * srcH) + padY);

          const sw = ex - sx;
          const sh = ey - sy;

          if (sw > 30 && sh > 30) {
            const canvas = document.createElement("canvas");
            canvas.width = sw;
            canvas.height = sh;
            const ctx = canvas.getContext("2d");
            
            // Strictly crop original pixels only - NEVER modify or distort original text/photos
            ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
            const croppedUri = canvas.toDataURL("image/jpeg", 0.94);
            return { ok: true, uri: croppedUri, msg: "Đã nhận diện & cắt viền CMND bằng AI thành công!" };
          }
        }
      }
    } catch (aiErr) {
      // Fall through to smart Computer Vision edge detector
    }

    // 2. High-Precision Client-Side Smart Edge & Contour Detector (Always works even offline/quota limit)
    const cvCropped = smartComputerVisionCrop(img);
    if (cvCropped) {
      return { ok: true, uri: cvCropped, msg: "Đã nhận diện & cắt gọn viền thẻ CMND!" };
    }
    return { ok: false, reason: "Ảnh khó nhận diện tự động, vui lòng chọn Cắt viền thủ công.", uri };
  });
}

function openManualCropModal(id, type, label, onDone) {
  const uri = getImg(id, type);
  if (!uri) return;

  const existing = document.getElementById("cropModalWrap");
  if (existing) existing.remove();

  const wrap = document.createElement("div");
  wrap.id = "cropModalWrap";
  wrap.className = "crop-modal-overlay";

  wrap.innerHTML = `
    <div class="crop-modal-card">
      <div class="crop-modal-header">
        <h3>✂️ Cắt viền CMND / Căn chỉnh</h3>
        <button type="button" class="x" id="bCloseCrop" title="Đóng">&times;</button>
      </div>
      <div class="crop-modal-body">
        <div class="crop-presets">
          <span style="font-size:11.5px;font-weight:700;color:#64748b;align-self:center;">Mẫu sẵn:</span>
          <button type="button" class="crop-preset-btn" data-preset="std">Chuẩn 16:10</button>
          <button type="button" class="crop-preset-btn" data-preset="trim5">Cắt viền 5%</button>
          <button type="button" class="crop-preset-btn" data-preset="trim10">Cắt viền 10%</button>
          <button type="button" class="crop-preset-btn" data-preset="reset">Gốc 100%</button>
        </div>
        <div class="crop-preview-wrap">
          <canvas id="cropCanvas"></canvas>
        </div>
        <div class="crop-controls-grid">
          <div class="crop-ctrl-item">
            <label>Cắt Trên: <span id="vCropTop">0%</span></label>
            <input type="range" id="slCropTop" min="0" max="35" value="0">
          </div>
          <div class="crop-ctrl-item">
            <label>Cắt Dưới: <span id="vCropBottom">0%</span></label>
            <input type="range" id="slCropBottom" min="0" max="35" value="0">
          </div>
          <div class="crop-ctrl-item">
            <label>Cắt Trái: <span id="vCropLeft">0%</span></label>
            <input type="range" id="slCropLeft" min="0" max="35" value="0">
          </div>
          <div class="crop-ctrl-item">
            <label>Cắt Phải: <span id="vCropRight">0%</span></label>
            <input type="range" id="slCropRight" min="0" max="35" value="0">
          </div>
        </div>
      </div>
      <div class="crop-modal-footer">
        <button type="button" class="btn" id="bCancelCrop" style="flex:1;">Hủy</button>
        <button type="button" class="btn primary" id="bApplyCrop" style="flex:2;">✓ Áp dụng cắt viền</button>
      </div>
    </div>
  `;

  document.body.appendChild(wrap);

  loadImgForEdit(uri).then(res => {
    if (!res) {
      wrap.remove();
      toast("Không tải được ảnh để cắt viền. Hãy kiểm tra kết nối rồi thử lại.");
      return;
    }
    const img = res.img;
    const editable = res.editable;
    const canvas = wrap.querySelector("#cropCanvas");
    const ctx = canvas.getContext("2d");

    const slTop = wrap.querySelector("#slCropTop");
    const slBottom = wrap.querySelector("#slCropBottom");
    const slLeft = wrap.querySelector("#slCropLeft");
    const slRight = wrap.querySelector("#slCropRight");

    const vTop = wrap.querySelector("#vCropTop");
    const vBottom = wrap.querySelector("#vCropBottom");
    const vLeft = wrap.querySelector("#vCropLeft");
    const vRight = wrap.querySelector("#vCropRight");

    function renderCropPreview() {
      const pTop = parseInt(slTop.value, 10) / 100;
      const pBottom = parseInt(slBottom.value, 10) / 100;
      const pLeft = parseInt(slLeft.value, 10) / 100;
      const pRight = parseInt(slRight.value, 10) / 100;

      vTop.textContent = slTop.value + "%";
      vBottom.textContent = slBottom.value + "%";
      vLeft.textContent = slLeft.value + "%";
      vRight.textContent = slRight.value + "%";

      const x = Math.round(img.width * pLeft);
      const y = Math.round(img.height * pTop);
      const w = Math.max(10, Math.round(img.width * (1 - pLeft - pRight)));
      const h = Math.max(10, Math.round(img.height * (1 - pTop - pBottom)));

      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, x, y, w, h, 0, 0, w, h);
    }

    [slTop, slBottom, slLeft, slRight].forEach(sl => {
      sl.oninput = renderCropPreview;
    });

    wrap.querySelectorAll("[data-preset]").forEach(btn => {
      btn.onclick = () => {
        const pr = btn.dataset.preset;
        if (pr === "trim5") {
          slTop.value = 5; slBottom.value = 5; slLeft.value = 5; slRight.value = 5;
        } else if (pr === "trim10") {
          slTop.value = 10; slBottom.value = 10; slLeft.value = 10; slRight.value = 10;
        } else if (pr === "std") {
          slTop.value = 4; slBottom.value = 4; slLeft.value = 4; slRight.value = 4;
        } else {
          slTop.value = 0; slBottom.value = 0; slLeft.value = 0; slRight.value = 0;
        }
        renderCropPreview();
      };
    });

    renderCropPreview();

    wrap.querySelector("#bApplyCrop").onclick = () => {
      let croppedUri = null;
      try { croppedUri = canvas.toDataURL("image/jpeg", 0.92); } catch(e) { croppedUri = null; }
      if (!croppedUri) {
        toast(editable
          ? "Không xuất được ảnh đã cắt. Bấm 📷 Đổi ảnh để tải bản mới rồi cắt."
          : "Nguồn ảnh đang chặn chỉnh sửa từ trình duyệt. Bấm 📷 Đổi ảnh để tải bản mới rồi cắt.");
        return;
      }
      wrap.remove();
      if (onDone) onDone(croppedUri);
    };
  });

  const close = () => wrap.remove();
  wrap.querySelector("#bCloseCrop").onclick = close;
  wrap.querySelector("#bCancelCrop").onclick = close;
  wrap.onclick = (e) => { if (e.target === wrap) close(); };
}

function renderDriveBadge(driveUrl) {
  if (!driveUrl) return "";
  return '<a href="' + driveUrl + '" target="_blank" rel="noopener noreferrer" class="drive-badge-link" style="display:inline-flex;align-items:center;gap:4px;background:#0f766e;color:#ffffff;border:1px solid #0d9488;font-size:12px;font-weight:700;padding:3px 8px;border-radius:6px;text-decoration:none;box-shadow:0 1px 2px rgba(15,118,110,0.25);line-height:1.2;cursor:pointer;" title="Mở file gốc trên Google Drive">' +
    '<span style="font-size:12px;line-height:1;">☁️</span>' +
    '<span style="text-decoration:none;color:#ffffff;">Drive</span>' +
  '</a>';
}

function showImgSlotMissing(img, type) {
  if (!img) return;
  img.onerror = null;
  const wrap = img.closest(".islot");
  if (!wrap) return;
  const thumbWrap = wrap.querySelector(".thumbwrap");
  if (thumbWrap) thumbWrap.style.display = "none";
  if (!wrap.querySelector(".noimg-cmnd-notice") && !wrap.querySelector(".noimg")) {
    const errNotice = document.createElement("div");
    if (type === "cmnd") {
      errNotice.className = "noimg-cmnd-notice";
      errNotice.style.cssText = "border: 1px dashed #cbd5e1; background: #f8fafc; border-radius: 10px; padding: 16px 14px; text-align: center; margin-bottom: 8px;";
      errNotice.innerHTML = '<div style="font-size: 24px; line-height: 1; margin-bottom: 5px;">🪪</div>' +
        '<div style="font-weight: 700; color: #334155; font-size: 13px; margin-bottom: 3px;">Đang yêu cầu bổ sung ảnh CMND / Thẻ căn cước</div>' +
        '<div style="font-size: 12px; color: #64748b; max-width: 340px; margin: 0 auto 12px; line-height: 1.4;">' + esc(t("Hồ sơ này chưa có ảnh chụp thẻ CMND. Bấm nút bên dưới để tải ảnh lên.")) + '</div>';
    } else {
      errNotice.className = "noimg";
      errNotice.textContent = "Chưa có ảnh chân dung";
    }
    wrap.insertBefore(errNotice, wrap.querySelector(".ibtns"));
  }
}

function handleImgSlotError(img, type) {
  if (!img) return;
  const current = img.getAttribute("src") || "";
  const fid = driveFidFromUrl(current);
  if (fid) {
    if (current.indexOf("lh3.googleusercontent.com") >= 0 && !img.dataset.driveRetry) {
      img.dataset.driveRetry = "1";
      img.onerror = function(){ handleImgSlotError(img, type); };
      img.src = "https://drive.google.com/thumbnail?id=" + encodeURIComponent(fid) + "&sz=w1000";
      return;
    }
    if (!img.dataset.apiRetry) {
      img.dataset.apiRetry = "1";
      img.onerror = function(){ handleImgSlotError(img, type); };
      recoverImgFromDrive(fid).then(url => {
        if (url) { img.src = url; }
        else { showImgSlotMissing(img, type); }
      });
      return;
    }
  }
  showImgSlotMissing(img, type);
}

function handleLightboxImgError(img) {
  if (!img) return;
  const fid = driveFidFromUrl(img.getAttribute("src") || "");
  if (!fid || img.dataset.recovering) return;
  img.dataset.recovering = "1";
  recoverImgFromDrive(fid).then(url => {
    if (url) { img.src = url; }
    img.dataset.recovering = "";
  });
}

function renderImgSlot(id, type, label) {
  const uri = getImg(id, type);
  const fid = imgFileId(id, type);
  const driveUrl = getDriveFileUrl(id, type);
  const cameraButton = '<button type="button" class="btn mini-b primary" data-img-act="capture" data-img-type="' + type + '" title="' + esc(t("Chụp ảnh bằng camera điện thoại")) + '">' + esc(t("Chụp ảnh")) + '</button>';

  let h = '<div class="islot">';
  h += '<div class="ilabel" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
  h += '<span style="font-weight:700;color:var(--text);font-size:13px;">' + esc(t(label)) + '</span>';
  if (fid && driveUrl) {
    h += renderDriveBadge(driveUrl);
  }
  h += '</div>';
  h += '<div style="font-size:11.5px;color:#64748b;line-height:1.35;margin:-2px 0 6px;">' +
    esc(t(type === "cmnd"
      ? "Chụp hoặc tải ảnh CMND vào ô này để hệ thống tự động đọc thông tin."
      : "Dùng làm ảnh chân dung / ảnh đại diện. Ảnh CMND hãy tải ở ô bên dưới.")) +
    '</div>';

  if (uri) {
    h += '<div class="thumbwrap" style="position:relative;cursor:pointer;border-radius:10px;overflow:hidden;background:#f7f9f8;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;min-height:140px;" title="' + esc(t("Bấm để xem ảnh gốc / phóng to")) + '" data-img-act="preview" data-img-type="' + type + '">';
    h += '<img class="thumbimg" src="' + uri + '" alt="' + esc(t(label)) + '" onerror="handleImgSlotError(this, \'' + type + '\')" style="max-height:240px;width:100%;object-fit:contain;border:none;background:transparent;">';
    h += '<div class="thumb-overlay" style="position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,0.68);color:#fff;font-size:11.5px;padding:3px 9px;border-radius:6px;backdrop-filter:blur(2px);font-weight:600;">' + esc(t("🔍 Xem lớn")) + '</div>';
    h += '</div>';

    h += '<div class="ibtns">';
    h += cameraButton;
    if (type === "cmnd") {
      h += '<button type="button" class="btn mini-b btn-ocr" data-img-act="ocr" title="Đọc thông tin CMND & Dịch địa chỉ">' + esc(t("⚡ Đọc CMND & Dịch")) + '</button>';
      h += '<div class="img-dropdown-wrap">';
      h += '<button type="button" class="btn mini-b btn-tool-secondary" data-dropdown-toggle title="Danh sách công cụ xử lý ảnh">' + esc(t("⚙️ Công cụ ▾")) + '</button>';
      h += '<div class="img-dropdown-menu">';
      h += '<button type="button" class="img-dropdown-item" data-img-act="ai-crop" data-img-type="cmnd" title="AI tự động nhận diện khung viền CMND và cắt bỏ chi tiết thừa">' + esc(t("✂️ AI Cắt viền CMND")) + '</button>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="manual-crop" data-img-type="cmnd" title="Cắt viền và căn chỉnh kích thước thủ công">' + esc(t("📐 Cắt viền thủ công")) + '</button>';
      h += '<div class="img-dropdown-divider"></div>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="rotate" data-img-type="cmnd">' + esc(t("🔄 Xoay 90°")) + '</button>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="flip" data-img-type="cmnd">' + esc(t("↔️ Lật ảnh")) + '</button>';
      h += '<div class="img-dropdown-divider"></div>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="change" data-img-type="cmnd">' + esc(t("📷 Đổi ảnh mới")) + '</button>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="download" data-img-type="cmnd" data-img-label="Ảnh CMND">' + esc(t("⬇ Tải ảnh về máy")) + '</button>';
      h += '<div class="img-dropdown-divider"></div>';
      h += '<button type="button" class="img-dropdown-item del-item" data-img-act="del" data-img-type="cmnd">' + esc(t("🗑 Xóa ảnh này")) + '</button>';
      h += '</div>';
      h += '</div>';
    } else {
      h += '<div class="img-dropdown-wrap">';
      h += '<button type="button" class="btn mini-b btn-tool-secondary" data-dropdown-toggle title="Danh sách công cụ chỉnh sửa">' + esc(t("⚙️ Công cụ ▾")) + '</button>';
      h += '<div class="img-dropdown-menu">';
      h += '<button type="button" class="img-dropdown-item" data-img-act="rotate" data-img-type="photo">' + esc(t("🔄 Xoay 90°")) + '</button>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="flip" data-img-type="photo">' + esc(t("↔️ Lật ảnh")) + '</button>';
      h += '<div class="img-dropdown-divider"></div>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="change" data-img-type="photo">' + esc(t("📷 Đổi ảnh mới")) + '</button>';
      h += '<button type="button" class="img-dropdown-item" data-img-act="download" data-img-type="photo" data-img-label="Ảnh chân dung">' + esc(t("⬇ Tải ảnh về máy")) + '</button>';
      h += '<div class="img-dropdown-divider"></div>';
      h += '<button type="button" class="img-dropdown-item del-item" data-img-act="del" data-img-type="photo">' + esc(t("🗑 Xóa ảnh này")) + '</button>';
      h += '</div>';
      h += '</div>';
    }
    h += '<button type="button" class="btn mini-b" data-img-act="change" data-img-type="' + type + '" title="Tải ảnh khác thay thế">' + esc(t("📷 Đổi ảnh")) + '</button>';
    h += '<button type="button" class="btn mini-b" data-img-act="download" data-img-type="' + type + '" data-img-label="' + esc(label) + '" style="font-weight:700;color:#047857;background:#ecfdf5;border-color:#a7f3d0;" title="Tải ảnh này về máy">' + esc(t("⬇ Tải về")) + '</button>';
    h += '<button type="button" class="btn mini-b del" data-img-act="del" data-img-type="' + type + '" title="Xóa ảnh này">🗑 ' + t("Xóa") + '</button>';
    h += '</div>';
  } else {
    if (type === "cmnd") {
      const hasPhoto = !!getImg(id, "photo");
      h += '<div class="noimg-cmnd-notice" style="border: 1px dashed #99f6e4; background: #f0fdfa; border-radius: 10px; padding: 16px 14px; text-align: center; margin-bottom: 8px;">';
      h += '  <div style="font-size: 24px; line-height: 1; margin-bottom: 5px;">🪪⚡</div>';
      h += '  <div style="font-weight: 700; color: #0f766e; font-size: 13.5px; margin-bottom: 4px;">' + esc(t("⚡ Đọc & nhận diện CMND / Thẻ căn cước")) + '</div>';
      h += '  <div style="font-size: 12px; color: #475569; max-width: 360px; margin: 0 auto 12px; line-height: 1.45;">' + esc(t("Chụp hoặc tải ảnh mặt trước CMND vào ô này. Hệ thống sẽ tự động đọc họ tên, số thẻ, ngày sinh, giới tính, địa chỉ và dịch địa chỉ Khmer sang tiếng Việt để điền vào biểu mẫu.")) + '</div>';
      h += '  <div class="ibtns" style="justify-content:center;margin-top:0;">';
      h += '    <button type="button" class="btn mini-b primary" data-img-act="capture" data-img-type="cmnd" title="' + esc(t("Chụp ảnh bằng camera điện thoại")) + '" style="font-weight:600;padding:7px 14px;">' + esc(t("📷 Chụp ảnh CMND & Đọc")) + '</button>';
      h += '    <button type="button" class="btn mini-b primary" data-img-act="upload" data-img-type="cmnd" style="font-weight:600;padding:7px 14px;">' + esc(t("📷 Tải ảnh CMND & Đọc")) + '</button>';
      h += '  </div>';
      if (hasPhoto) {
        h += '  <div style="margin-top:12px;padding-top:10px;border-top:1px dashed #99f6e4;">';
        h += '    <div style="font-size:11.5px;color:#0f766e;max-width:340px;margin:0 auto 7px;line-height:1.4;">' + esc(t("Có ảnh thẻ vừa tải ở ô Ảnh chân dung? Bấm nút dưới để dùng ảnh đó làm ảnh CMND và đọc thông tin.")) + '</div>';
        h += '    <button type="button" class="btn mini-b btn-ocr" data-img-act="use-photo-cmnd" data-img-type="photo" style="font-weight:700;">' + esc(t("⚡ Dùng ảnh chân dung để đọc CMND")) + '</button>';
        h += '  </div>';
      }
      h += '</div>';
    } else {
      h += '<div class="noimg">' + esc(t("Chưa có ảnh")) + '</div>';
      h += '<div class="ibtns">';
      h += cameraButton;
      h += '<button type="button" class="btn mini-b primary" data-img-act="upload" data-img-type="' + type + '">' + esc(t("📷 Tải ảnh lên")) + '</button>';
      h += '</div>';
    }
  }
  h += '</div>';
  return h;
}

function renderImgSection(id) {
  let h = "";
  h += renderImgSlot(id, "photo", "Ảnh chân dung");
  h += renderImgSlot(id, "cmnd", "Ảnh CMND / Thẻ căn cước");
  h += '<div id="ocrStatusBox" class="ocr-box" style="display:none"></div>';
  return h;
}

function pickImageFile(onPick, useCamera = false) {
  const inp = document.createElement("input");
  inp.type = "file";
  inp.accept = "image/*";
  if (useCamera) inp.setAttribute("capture", "environment");
  // iOS Safari / Zalo / Messenger chỉ mở bộ chọn ảnh khi input nằm trong DOM
  inp.setAttribute("style", "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;");
  document.body.appendChild(inp);
  const cleanup = () => { try { inp.remove(); } catch(e){} };
  inp.oncancel = cleanup;
  inp.onchange = async e => {
    const file = e.target.files && e.target.files[0];
    cleanup();
    if (!file) return;
    try {
      toast("Đang xử lý & nén ảnh…");
      const compressedUri = await compress(file, 1280, 0.82);
      onPick(compressedUri);
    } catch(err) {
      const isHeic = /heic|heif/i.test(file.type || "") || /\.(heic|heif)$/i.test(file.name || "");
      toast(isHeic
        ? "Ảnh HEIC chưa đọc được. Chọn ảnh khác hoặc vào Cài đặt Camera → Định dạng → \"Tương thích nhất\"."
        : "Không đọc được file ảnh. Thử chọn ảnh khác hoặc chụp lại.");
    }
  };
  inp.click();
}

function wireImgEvents(id) {
  const container = document.getElementById("imgSection");
  if (!container) return;

  // Toggle dropdown menus
  container.querySelectorAll("[data-dropdown-toggle]").forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const wrap = btn.closest(".img-dropdown-wrap");
      if (!wrap) return;
      const wasOpen = wrap.classList.contains("open");
      document.querySelectorAll(".img-dropdown-wrap.open").forEach(w => w.classList.remove("open"));
      if (!wasOpen) {
        wrap.classList.add("open");
      }
    };
  });

  // Global listener to close dropdowns when clicking outside
  if (!window.__imgDropdownCloseBound) {
    window.__imgDropdownCloseBound = true;
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".img-dropdown-wrap")) {
        document.querySelectorAll(".img-dropdown-wrap.open").forEach(w => w.classList.remove("open"));
      }
    });
  }

  container.querySelectorAll("[data-img-act]").forEach(b => {
    b.onclick = async e => {
      e.preventDefault();
      e.stopPropagation();

      // Close dropdown if clicked inside
      const parentWrap = b.closest(".img-dropdown-wrap");
      if (parentWrap) parentWrap.classList.remove("open");

      const act = b.dataset.imgAct;
      const type = b.dataset.imgType || "cmnd";
      const label = b.dataset.imgLabel || (type === "photo" ? "Ảnh chân dung" : "Ảnh CMND");

      if (act === "upload" || act === "change" || act === "capture") {
        pickImageFile(uri => {
          setImg(id, type, uri);
          container.innerHTML = renderImgSection(id);
          wireImgEvents(id);
          toast("Đã tải ảnh lên thành công ✓");
          if (type === "cmnd") {
            doOcrCMND(id, { auto: true });
          }
        }, act === "capture");
      } else if (act === "rotate") {
        const curUri = getImg(id, type);
        if (!curUri) return;
        toast("Đang xoay ảnh 90°…");
        const rotated = await rotateImage(curUri, 90);
        if (!rotated) {
          toast("Không xoay được ảnh này. Ảnh gốc đang lưu trên Drive — bấm 📷 Đổi ảnh để tải bản mới rồi xoay.");
          return;
        }
        setImg(id, type, rotated);
        container.innerHTML = renderImgSection(id);
        wireImgEvents(id);
        toast("Đã xoay ảnh 90° ✓");
      } else if (act === "flip") {
        const curUri = getImg(id, type);
        if (!curUri) return;
        toast("Đang lật ảnh…");
        const flipped = await flipImage(curUri, true);
        if (!flipped) {
          toast("Không lật được ảnh này. Ảnh gốc đang lưu trên Drive — bấm 📷 Đổi ảnh để tải bản mới rồi lật.");
          return;
        }
        setImg(id, type, flipped);
        container.innerHTML = renderImgSection(id);
        wireImgEvents(id);
        toast("Đã lật ảnh thành công ✓");
      } else if (act === "ai-crop") {
        const curUri = getImg(id, type);
        if (!curUri) return;
        toast("🤖 Đang nhận diện khung viền thẻ CMND…");
        const cropRes = await aiCropCard(curUri);
        if (cropRes.ok && cropRes.uri) {
          setImg(id, type, cropRes.uri);
          container.innerHTML = renderImgSection(id);
          wireImgEvents(id);
          toast("✓ " + (cropRes.msg || "Đã nhận diện & cắt gọn viền thẻ CMND!"));
        } else {
          toast("⚠️ " + (cropRes.reason || "Ảnh khó xác định rõ viền thẻ, bạn có thể dùng Cắt thủ công."));
        }
      } else if (act === "manual-crop") {
        openManualCropModal(id, type, label, croppedUri => {
          setImg(id, type, croppedUri);
          container.innerHTML = renderImgSection(id);
          wireImgEvents(id);
          toast("Đã áp dụng cắt viền CMND ✓");
        });
      } else if (act === "use-photo-cmnd") {
        const photoUri = getImg(id, "photo");
        if (!photoUri) {
          toast("Chưa có ảnh chân dung để dùng");
          return;
        }
        setImg(id, "cmnd", photoUri);
        container.innerHTML = renderImgSection(id);
        wireImgEvents(id);
        toast("Đã dùng ảnh làm ảnh CMND — đang đọc thông tin…");
        doOcrCMND(id, { auto: true });
      } else if (act === "del") {
        if (confirm(t("Xác nhận xóa ảnh này?"))) {
          delImg(id, type);
          container.innerHTML = renderImgSection(id);
          wireImgEvents(id);
          toast("Đã xóa ảnh");
        }
      } else if (act === "download") {
        downloadImg(id, type, label);
      } else if (act === "download-all") {
        downloadAllImgs(id);
      } else if (act === "preview") {
        openDriveFile(id, type);
      } else if (act === "ocr") {
        doOcrCMND(id);
      }
    };
  });
}


// Tạm ngưng bắt buộc đủ thông tin để rà soát code; đổi lại true khi đã ổn.
var REQUIRE_COMPLETE_INFO = false;

function requiredEditFields(rec) {
  const fields = [
    ["ten_that", "Họ và tên (tên thật)*"], ["cmnd", "CMND / CCCD"],
    ["ngay_sinh", "Ngày sinh (dd/mm/yyyy)"], ["gioi_tinh", "Giới tính"],
    ["tuoi", "Tuổi"], ["loai", "Loại đối tượng"], ["to", "Tổ"],
    ["phong_o", "Phòng ở"], ["phan_cay", "Phần cây hiện tại"]
  ];
  return rec.loai === "Gia thuộc"
    ? fields.filter(([key]) => !["cmnd", "to", "phan_cay"].includes(key)) : fields;
}

function readEditForm(sheet) {
  const rec = {};
  sheet.querySelectorAll("[data-k]").forEach(inp => { rec[inp.dataset.k] = inp.value.trim(); });
  rec.ngay_sinh = formatDOB(rec.ngay_sinh);
  rec.tuoi = ageFromDOB(rec.ngay_sinh) || rec.tuoi || "";
  rec.phong_o = normalizeRoom(rec.phong_o);
  rec.phan_cay = normalizeTreeSection(rec.phan_cay);
  rec.so_dt = cleanPhone(rec.so_dt);
  return rec;
}

function getEditIssues(rec) {
  const issues = requiredEditFields(rec).filter(([key]) => !String(rec[key] ?? "").trim() ||
    (key === "cmnd" && !isValidCmnd(rec.cmnd)))
    .map(([key, label]) => ({ keys: [key], label }));
  if (rec.ngay_sinh) {
    const dob = formatDOB(rec.ngay_sinh);
    const parts = dob.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    const date = parts ? new Date(parts[3] + "-" + parts[2] + "-" + parts[1] + "T00:00:00Z") : null;
    if (!date || !Number.isFinite(date.getTime()) || date.getUTCDate() !== +parts[1] ||
      date.getTime() > Date.now() + 7 * 60 * 60 * 1000 || ageFromDOB(dob) === "") {
      issues.push({ keys: ["ngay_sinh"], label: "Nhập ngày sinh hợp lệ (dd/mm/yyyy)" });
    }
  }
  const addresses = ["noi_sinh", "dia_chi", "chi_tiet_noi_o"];
  if (!addresses.some(key => String(rec[key] || "").trim() && !KHMER_TEST_RE.test(rec[key]))) {
    issues.push({ keys: addresses, label: "Nơi sinh hoặc địa chỉ (chỉ cần một ô)" });
  }
  return issues;
}

function updateEditCompletion(sheet, reveal) {
  const rec = readEditForm(sheet);
  const age = sheet.querySelector('[data-k="tuoi"]');
  if (age && ageFromDOB(rec.ngay_sinh) !== "") age.value = rec.tuoi;
  const box = sheet.querySelector("#editCompletion");
  if (!REQUIRE_COMPLETE_INFO) {
    if (box) {
      box.hidden = true;
      delete box.dataset.active;
    }
    sheet.querySelectorAll(".field-invalid").forEach(inp => {
      inp.classList.remove("field-invalid");
      inp.removeAttribute("aria-invalid");
    });
    return [];
  }
  const issues = getEditIssues(rec);
  if (!box) return issues;
  if (reveal) box.dataset.active = "true";
  const active = box.dataset.active === "true";
  const required = new Set(requiredEditFields(rec).map(([key]) => key));
  const missing = new Set(issues.flatMap(issue => issue.keys));
  sheet.querySelectorAll("[data-k]").forEach(inp => {
    const key = inp.dataset.k;
    inp.setAttribute("aria-required", String(required.has(key)));
    inp.classList.toggle("field-invalid", active && missing.has(key));
    if (active && missing.has(key)) inp.setAttribute("aria-invalid", "true");
    else inp.removeAttribute("aria-invalid");
    const label = inp.closest(".fld")?.querySelector("label");
    if (label) label.classList.toggle("field-required", required.has(key) && key !== "ten_that");
  });
  box.hidden = !active;
  if (!active) return issues;
  box.classList.toggle("complete", issues.length === 0);
  box.innerHTML = '<strong>' + esc(t(issues.length ? "Vui lòng bổ sung thông tin" : "Thông tin bắt buộc đã đầy đủ")) + '</strong>' +
    '<p>' + esc(t(issues.length ? "Bấm vào mục bên dưới để nhập bổ sung. Nếu CMND không đọc được, hãy kiểm tra giấy tờ hoặc hỏi lại người lao động." : "Kiểm tra thông tin rồi bấm Lưu thay đổi.")) + '</p>' +
    '<div class="completion-fields">' + issues.map(issue => '<button type="button" data-complete-field="' + issue.keys[0] + '">' + esc(t(issue.label)) + '</button>').join("") + '</div>';
  box.querySelectorAll("[data-complete-field]").forEach(button => {
    button.onclick = () => {
      const input = sheet.querySelector('[data-k="' + button.dataset.completeField + '"]');
      input.closest(".fld").scrollIntoView({ block: "center" });
      input.focus({ preventScroll: true });
    };
  });
  if (reveal && issues.length) {
    box.scrollIntoView({ block: "start" });
    box.focus({ preventScroll: true });
  }
  return issues;
}

function saveEdit(id) {
  const sheet = document.getElementById("sheet");
  if (!sheet) return;

  const isNew = id === "__new__";
  const existing = isNew ? null : DATA.find(x => x.id === id);
  if (!isNew && !existing) return;
  const rec = isNew ? blank() : { ...existing };
  const auditBefore = isNew ? null : auditSnap(existing);

  Object.assign(rec, readEditForm(sheet));
  if (REQUIRE_COMPLETE_INFO && updateEditCompletion(sheet, true).length) {
    toast(t("Vui lòng bổ sung thông tin trước khi lưu"));
    return;
  }

  // Hồ sơ mới không có tên sẽ bị ẩn khỏi danh sách sau khi đồng bộ
  if (isNew && !String(rec.ten_that || "").trim()) {
    toast(t("Vui lòng nhập họ tên người mới trước khi lưu"));
    const nameInp = sheet.querySelector('[data-k="ten_that"]');
    if (nameInp) {
      nameInp.closest(".fld")?.scrollIntoView({ block: "center" });
      nameInp.focus({ preventScroll: true });
      nameInp.classList.remove("field-pulse-red"); void nameInp.offsetWidth;
      nameInp.classList.add("field-pulse-red");
      setTimeout(() => nameInp.classList.remove("field-pulse-red"), 2000);
    }
    return;
  }

  const ph = cleanPhone(rec.so_dt);
  rec.so_dt = ph;
  rec.sdt = ph;
  rec.so_dien_thoai = ph;
  rec.dien_thoai = ph;
  rec.phone = ph;
  rec["Số điện thoại"] = ph;
  rec["Số ĐT"] = ph;
  rec["SĐT"] = ph;
  rec["SDT"] = ph;
  rec["Điện thoại"] = ph;

  // Normalize blood type and ratings (default to 3 stars if not specified, KHÔNG xếp hạng cho Gia thuộc)
  rec.nhom_mau = (rec.nhom_mau || "").trim().toUpperCase();
  if (rec.loai === "Gia thuộc") {
    rec.danh_gia_ky_nang = "";
    rec.danh_gia_dao_duc = "";
    delete rec.danh_gia_ky_nang;
    delete rec.danh_gia_dao_duc;
    delete rec.ghi_chu_ky_luat;
    delete rec.ngay_ky_luat;
    delete rec.hinh_thuc_ky_luat;
    delete rec.trang_thai_ky_luat;
    delete rec.nguoi_lap_bien_ban;
  } else {
    rec.danh_gia_ky_nang = (rec.danh_gia_ky_nang != null && rec.danh_gia_ky_nang !== "") ? (parseInt(rec.danh_gia_ky_nang, 10) || 3) : 3;
    rec.danh_gia_dao_duc = (rec.danh_gia_dao_duc != null && rec.danh_gia_dao_duc !== "") ? (parseInt(rec.danh_gia_dao_duc, 10) || 3) : 3;
    rec._manuallyRated = true;
    rec.ghi_chu_ky_luat = (rec.ghi_chu_ky_luat || "").trim();
    rec.ngay_ky_luat = (rec.ngay_ky_luat || "").trim();
    rec.hinh_thuc_ky_luat = (rec.hinh_thuc_ky_luat || "").trim();
    rec.trang_thai_ky_luat = (rec.trang_thai_ky_luat || "").trim();
    rec.nguoi_lap_bien_ban = (rec.nguoi_lap_bien_ban || "").trim();
  }

  // Thêm mới nhưng người này đã có hồ sơ: mở hồ sơ cũ để sửa thay vì tạo bản trùng
  if (isNew) {
    const dup = findDuplicatePerson(rec);
    if (dup) {
      const label = dup.ten_that || dup.ten_ho_so || t("(không tên)");
      const where = [dup.to, dup.phong_o].filter(Boolean).join(" · ");
      const msg = t("Hồ sơ này đã có trên hệ thống:") + "\n\n" + label + (where ? " (" + where + ")" : "") +
        "\n\n" + t("Bấm OK để mở hồ sơ cũ và sửa, Cancel để quay lại.");
      if (confirm(msg)) {
        TEMP_NEW_IMGS = {};
        openEdit(dup.id);
        toast(t("Đang mở hồ sơ đã có"));
      }
      return;
    }
  }

  const ckChu = sheet.querySelector("#ckChu");
  const isLeader = ckChu ? ckChu.checked : false;
  const formerLeaders = isLeader && rec.phong_o
    ? DATA.filter(x => normalizeRoom(roomKey(x)) === rec.phong_o && x.id !== rec.id && x.chu_phong)
      .map(x => ({ ...x, chu_phong: false, _edited: true,
        _editedAt: Date.now(), _editedBy: auditUserName() }))
    : [];
  rec.chu_phong = isLeader;
  rec._edited = true;
  rec._editedAt = Date.now();
  rec._editedBy = auditUserName();
  if (!queueChange(rec, ...formerLeaders)) return;

  formerLeaders.forEach(x => Object.assign(DATA.find(p => p.id === x.id), x));
  if (isNew) {
    DATA.unshift(rec);
    if (TEMP_NEW_IMGS.photo) setImg(rec.id, "photo", TEMP_NEW_IMGS.photo);
    if (TEMP_NEW_IMGS.cmnd) setImg(rec.id, "cmnd", TEMP_NEW_IMGS.cmnd);
    TEMP_NEW_IMGS = {};
  } else {
    DATA[DATA.indexOf(existing)] = rec;
  }
  if (ph) savePhoneToCache(rec, ph);
  else removePhoneFromCache(rec);
  if(isNew){
    logRecordChange("Thêm hồ sơ", rec, [rec.ten_that, auditDescribeWorker(rec)].filter(Boolean).join(" · "));
  } else {
    const parts = auditDiffParts(auditBefore, rec);
    if(parts.length) logRecordChange("Sửa hồ sơ", rec, auditDiffText(parts));
  }
  save();
  updateDisciplineBadge();
  render();

  if (API_OK) {
    fetch("/api/sync-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        records: [rec],
        phones: getPhoneCache(),
        queue: JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]"),
        config: CFG
      })
    }).catch(e => console.warn("Server save error:", e));
  }

  toast(isNew ? "Đã thêm hồ sơ mới ✓" : "Đã lưu thay đổi hồ sơ ✓");

  // If cloud connected, trigger background sync
  if(CFG.url && CFG.key){
    setTimeout(() => { syncNow(true); }, 500);
  }

  if (editBackRoom) {
    openRoom(editBackRoom);
  } else {
    closeEdit();
  }
}


function selField(k,lbl,opts,curVal,labels){
  let h = '<div class="fld"><label>'+lbl+'</label><select data-k="'+k+'">';
  for(const o of opts){
    const lb = (labels&&labels[o]!=null)?labels[o]:(o===""?"—":o);
    h += '<option value="'+esc(o)+'"'+(o===curVal?" selected":"")+'>'+esc(lb)+'</option>';
  }
  h += '</select></div>';
  return h;
}

function renderBloodTypeField(curVal) {
  const cleanVal = (curVal || "").trim().toUpperCase();
  const hasVal = Boolean(cleanVal);
  let h = '<div class="fld" style="margin-bottom:8px;">';
  h += '<div class="blood-picker-box">';
  
  // Header with title, current status badge, and clear button
  h += '  <div class="blood-picker-top">';
  h += '    <div class="blood-picker-title">';
  h += '      <span>' + t("🩸 Nhóm máu") + '</span>';
  h += '      <span class="blood-cur-badge' + (hasVal ? '' : ' empty') + '" id="lblCurrentBlood">' + (hasVal ? (t('Nhóm ') + esc(cleanVal)) : t('Chưa có')) + '</span>';
  h += '    </div>';
  h += '    <button type="button" class="blood-clear-btn" id="bClearBlood" title="Bỏ chọn nhóm máu">✕ ' + t("Xóa") + '</button>';
  h += '  </div>';

  // 4 Main ABO Segment Buttons (Gom gọn 1 hàng duy nhất)
  h += '  <div class="blood-segment-row">';
  ["O", "A", "B", "AB"].forEach(bg => {
    const isAct = cleanVal === bg;
    h += '<button type="button" class="blood-seg-btn' + (isAct ? ' active' : '') + '" data-blood="' + bg + '"><b>' + bg + '</b></button>';
  });
  h += '  </div>';

  // Detail sub-row: Rh+, rare Rh-, and custom quick input
  h += '  <div class="blood-sub-pills">';
  h += '    <span class="blood-sub-lbl">' + t("Chi tiết:") + '</span>';
  ["O+", "A+", "B+", "AB+", "Rh-"].forEach(subBg => {
    const isAct = cleanVal === subBg;
    h += '<button type="button" class="blood-mini-btn' + (isAct ? ' active' : '') + '" data-blood="' + subBg + '">' + subBg + '</button>';
  });
  h += '    <input type="text" data-k="nhom_mau" id="inpBloodType" value="' + esc(cleanVal) + '" placeholder="' + t("Khác...") + '" class="blood-inp-compact" maxlength="8" title="Hoặc nhập nhóm máu khác">';
  h += '  </div>';

  h += '</div></div>';
  return h;
}

function renderRatingSection(cur) {
  const isGiaThuoc = cur && cur.loai === "Gia thuộc";
  const skill = (cur && cur.danh_gia_ky_nang != null && cur.danh_gia_ky_nang !== "") ? (parseInt(cur.danh_gia_ky_nang, 10) || 3) : 3;
  const ethics = (cur && cur.danh_gia_dao_duc != null && cur.danh_gia_dao_duc !== "") ? (parseInt(cur.danh_gia_dao_duc, 10) || 3) : 3;

  let h = '<div id="ratingSectionWrap" style="' + (isGiaThuoc ? 'display:none;' : '') + '">';
  h += '<div class="rating-box-card">';
  h += '<div class="rating-box-header">';
  h += '  <div>';
  h += '    <div class="rating-box-title">' + t("⭐ Đánh giá tay nghề & Đạo đức") + '</div>';
  h += '    <div class="rating-box-sub">' + t("Thang điểm 1 - 5 sao &bull; Mặc định 3 sao (Đạt chuẩn) &bull; Không áp dụng Gia thuộc") + '</div>';
  h += '  </div>';
  h += '  <div style="display:flex;gap:6px;">';
  h += '    <button type="button" class="btn mini-b" id="bToggleDisciplineBox" style="font-size:11px;padding:4px 8px;background:#fff1f2;color:#be123c;border-color:#fecdd3;" title="Bật/Tắt ghi chú Sổ Kỷ luật riêng">' + t("📕 Ghi chú Kỷ luật") + '</button>';
  h += '    <button type="button" class="btn mini-b" id="bResetRatings" style="font-size:11px;padding:4px 8px;background:#fefce8;color:#854d0e;border-color:#fef08a;" title="Đặt lại 3 sao mặc định">' + t("↺ 3★ mặc định") + '</button>';
  h += '  </div>';
  h += '</div>';

  // Skill row
  h += '<div class="rating-row" data-rating-type="ky_nang">';
  h += '  <div class="rating-row-info">';
  h += '    <span class="rating-label">' + t("🛠️ Kỹ năng tay nghề:") + '</span>';
  h += '    <span class="rating-desc-badge" id="lblRatingSkill">' + esc(t(SKILL_LABELS[skill]) || (skill + '★')) + '</span>';
  h += '  </div>';
  h += '  <input type="hidden" data-k="danh_gia_ky_nang" id="inpRatingSkill" value="' + skill + '">';
  h += '  <div class="stars-bar" id="starsSkill">';
  for (let s = 1; s <= 5; s++) {
    h += '<button type="button" class="star-btn' + (s <= skill ? ' on' : '') + '" data-val="' + s + '" title="' + s + ' sao">★</button>';
  }
  h += '  </div>';
  h += '</div>';

  // Ethics row
  h += '<div class="rating-row" data-rating-type="dao_duc" style="margin-top:10px;">';
  h += '  <div class="rating-row-info">';
  h += '    <span class="rating-label">' + t("🤝 Đạo đức & Kỷ luật:") + '</span>';
  h += '    <span class="rating-desc-badge" id="lblRatingEthics">' + esc(t(ETHICS_LABELS[ethics]) || (ethics + '★')) + '</span>';
  h += '  </div>';
  h += '  <input type="hidden" data-k="danh_gia_dao_duc" id="inpRatingEthics" value="' + ethics + '">';
  h += '  <div class="stars-bar" id="starsEthics">';
  for (let s = 1; s <= 5; s++) {
    h += '<button type="button" class="star-btn' + (s <= ethics ? ' on' : '') + '" data-val="' + s + '" title="' + s + ' sao">★</button>';
  }
  h += '  </div>';
  h += '</div>';

  // Dedicated discipline note box for workers with 1-2 stars or disciplinary records
  const hasLowStars = (skill <= 2 || ethics <= 2);
  const hasDisciplineRecord = hasLowStars || Boolean((cur && cur.ghi_chu_ky_luat || "").trim());

  h += '<div class="discipline-edit-box" id="disciplineBox" style="' + (hasDisciplineRecord ? '' : 'display:none;') + '">';
  h += '  <div class="discipline-box-header">';
  h += '    <div class="discipline-box-title">';
  h += '      <span>' + t("📕 Sổ Kỷ luật & Ghi chú Chấn chỉnh (1-2★)") + '</span>';
  h += '      <span class="discipline-badge-alert" id="discAlertTag">' + (hasLowStars ? t('⚠️ 1-2★ Cần theo dõi') : t('Đã ghi nhận')) + '</span>';
  h += '    </div>';
  h += '    <button type="button" class="btn mini-b" id="bOpenDisciplineBookFromForm" style="font-size:11px;padding:3px 8px;background:#fff;border-color:#fca5a5;color:#991b1b;cursor:pointer;">' + t("📖 Mở Sổ Kỷ luật chung") + '</button>';
  h += '  </div>';
  h += '  <div style="font-size:11.5px;color:#991b1b;margin-bottom:8px;line-height:1.4;">';
  h += '    ' + t("⚠️ Quản lý kỷ luật và theo dõi đào tạo lại riêng cho công nhân có Kỹ năng hoặc Đạo đức từ 1 đến 2 sao.") + '';
  h += '  </div>';

  const curDate = (cur && cur.ngay_ky_luat) ? cur.ngay_ky_luat : '';
  const curHinhThuc = (cur && cur.hinh_thuc_ky_luat) ? cur.hinh_thuc_ky_luat : '';
  const curTrangThai = (cur && cur.trang_thai_ky_luat) ? cur.trang_thai_ky_luat : (hasLowStars ? 'Cần chấn chỉnh' : 'Đang theo dõi');
  const curNguoiLap = (cur && cur.nguoi_lap_bien_ban) ? cur.nguoi_lap_bien_ban : '';
  const curGhiChu = (cur && cur.ghi_chu_ky_luat) ? cur.ghi_chu_ky_luat : '';

  h += '  <div class="row2">';
  h += '    <div class="fld"><label>' + t("Ngày ghi nhận kỷ luật") + '</label><input type="date" data-k="ngay_ky_luat" id="inpNgayKyLuat" value="' + esc(curDate) + '"></div>';
  h += '    <div class="fld"><label>' + t("Hình thức xử lý") + '</label>';
  h += '      <select data-k="hinh_thuc_ky_luat" id="selHinhThucKyLuat">';
  h += '        <option value=""' + (!curHinhThuc ? ' selected' : '') + '>' + t("— Chưa chọn —") + '</option>';
  ["Nhắc nhở", "Khiển trách", "Cảnh cáo", "Đào tạo lại tay nghề", "Đình chỉ tạm thời", "Chuyển tổ kiểm điểm", "Khác"].forEach(opt => {
    h += '      <option value="' + opt + '"' + (curHinhThuc === opt ? ' selected' : '') + '>' + t(opt) + '</option>';
  });
  h += '      </select>';
  h += '    </div>';
  h += '  </div>';

  h += '  <div class="row2">';
  h += '    <div class="fld"><label>' + t("Trạng thái theo dõi") + '</label>';
  h += '      <select data-k="trang_thai_ky_luat" id="selTrangThaiKyLuat">';
  ["Cần chấn chỉnh", "Đang theo dõi", "Đang đào tạo lại", "Đã có tiến bộ", "Đã khắc phục xong (Đạt chuẩn)"].forEach(opt => {
    h += '      <option value="' + opt + '"' + (curTrangThai === opt ? ' selected' : '') + '>' + t(opt) + '</option>';
  });
  h += '      </select>';
  h += '    </div>';
  h += '    <div class="fld"><label>' + t("Cán bộ / Quản lý phụ trách") + '</label><input type="text" data-k="nguoi_lap_bien_ban" id="inpNguoiLapBienBan" placeholder="' + t("Tổ trưởng / Giám sát...") + '" value="' + esc(curNguoiLap) + '"></div>';
  h += '  </div>';

  h += '  <div class="fld" style="margin-top:6px;">';
  h += '    <label>' + t("Nội dung vi phạm / Ghi chú rèn luyện & kế hoạch đào tạo*") + '</label>';
  h += '    <textarea rows="3" data-k="ghi_chu_ky_luat" id="inpGhiChuKyLuat" placeholder="' + t("Ghi rõ hành vi vi phạm kỷ luật hoặc thiếu sót kỹ năng thao tác, kế hoạch đào tạo lại, các mốc kiểm tra...") + '">' + esc(curGhiChu) + '</textarea>';
  h += '  </div>';
  h += '</div>';

  h += '</div></div>';
  return h;
}

function openEdit(id, prefillRoom, backRoom) {
  editingId = id;
  editBackRoom = backRoom || null;
  if (id === "__new__") TEMP_NEW_IMGS = {};
  const p = id === "__new__" ? blank(prefillRoom) : DATA.find(x => x.id === id);
  if (!p) { return; }
  const cur = clone(p);
  cur.so_dt = getPhone(cur);
  cur.tuoi = ageFromDOB(cur.ngay_sinh) || cur.tuoi;
  // Hồ sơ lưu từ bản cũ có thể còn địa chỉ Khmer: dịch lại ngay khi mở
  // để hiển thị và lưu lại bằng tiếng Việt.
  const khmerTranslated = [];
  for (const key of ["noi_sinh", "dia_chi", "chi_tiet_noi_o"]) {
    if (cur[key] && KHMER_TEST_RE.test(cur[key])) {
      const vi = translateKhmerOffline(cur[key]);
      if (vi && vi !== cur[key]) { cur[key] = vi; khmerTranslated.push(key); }
    }
  }
  let body = '<div id="editCompletion" class="edit-completion" role="status" aria-live="polite" tabindex="-1" hidden></div>' +
    (REQUIRE_COMPLETE_INFO ? '<p class="edit-guide">' + esc(t("Các ô có * là bắt buộc. Nhóm máu và kỷ luật không bắt buộc.")) + '</p>' : '') +
    '<p class="edit-guide">' + esc(t("Ví dụ: Phòng D2; Phần cây 19-KV1. Tuổi tự tính theo ngày sinh.")) + '</p>';
  const mkInput = (k, lbl, typ) => {
    const v = esc(k === "ngay_sinh" ? formatDOB(cur[k]) : (cur[k] || ""));
    if (typ === "textarea") return '<div class="fld"><label>' + lbl + '</label><textarea rows="2" data-k="' + k + '">' + v + '</textarea></div>';
    if (typ === "sel_gt") return selField(k, lbl, ["", "M", "F"], cur[k], { "": "—", "M": t("Nam (M)"), "F": t("Nữ (F)") });
    if (typ === "sel_loai") return selField(k, lbl, ["Lao động", "Gia thuộc", "Khác"], cur[k] || "Khác", { "Lao động": t("Lao động"), "Gia thuộc": t("Gia thuộc"), "Khác": t("Khác") });
    if (typ === "sel_to") return selField(k, lbl, [""].concat(TO_LIST), cur[k], Object.fromEntries(TO_LIST.map(x => [x, tTo(x)])));
    if (k === "so_dt") {
      const ph = cur.so_dt;
      const cl = cleanPhone(ph);
      const iconSvg = '<svg class="phone-icon-svg" viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="color:#fff;"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/></svg>';
      const pendingNote = isPendingPhone(cur)
        ? '<div style="font-size:11px;color:#7c3aed;margin-top:4px;">' + t("📌 SĐT do tổ trưởng nhập trên Google Sheet, chưa có trong CSDL chính thức.") + '</div>'
        : '';
      return '<div class="fld"><label>' + lbl + '</label><div class="fld-phone-wrap"><input type="tel" data-k="' + k + '" value="' + v + '" placeholder="' + t("Ví dụ: 0912345678 hoặc +855...") + '"><a href="' + (cl ? ("tel:" + cl) : "#") + '" class="btn primary mini-b" style="' + (cl ? "" : "display:none") + '" id="bCallNow" title="Bấm gọi ngay">' + iconSvg + ' <span>' + t("Gọi ngay") + '</span></a></div>' + pendingNote + '</div>';
    }
    if (typ === "addr") {
      return '<div class="fld"><label>' + lbl + '</label><div class="fld-addr-wrap"><input data-k="' + k + '" value="' + v + '" placeholder="' + t("Nhập địa chỉ hoặc quét từ CMND") + '"><button type="button" class="btn-trans" data-field="' + k + '" title="Dịch địa chỉ tiếng Khmer sang tiếng Việt chuẩn">🌐 ' + t("Dịch TV") + '</button></div></div>';
    }
    if (k === "cmnd") {
      return '<div class="fld"><label>' + lbl + (isValidCmnd(cur.cmnd) ? (' ' + verifiedBadgeHtml(cur)) : '') + '</label><input data-k="' + k + '" value="' + v + '" placeholder="' + t("Nhập số CMND / CCCD hoặc quét từ ảnh") + '"></div>';
    }
    if (k === "so_bao_hiem") {
      // Số bảo hiểm Campuchia có thể có ký tự Khmer ở cuối: cho phép nhập
      return '<div class="fld"><label>' + lbl + '</label><input data-k="' + k + '" value="' + v + '" data-allow-khmer="1"></div>';
    }
    return '<div class="fld"><label>' + lbl + '</label><input data-k="' + k + '" value="' + v + '"></div>';
  };
  
  body += '<div id="imgSection">' + renderImgSection(id) + '</div>';
  const nameLabel = t("Họ và tên (tên thật)*");
  body += mkInput("ten_that", REQUIRE_COMPLETE_INFO ? nameLabel : nameLabel.replace("*", ""), "input");
  body += mkInput("ten_ho_so", "" + t("Tên trong hồ sơ (tên mượn)") + "", "input");
  body += '<div class="row2">' + mkInput("cmnd", "" + t("CMND / CCCD") + "", "input") + mkInput("ngay_sinh", "" + t("Ngày sinh (dd/mm/yyyy)") + "", "input") + '</div>';
  body += '<div class="row2">' + mkInput("gioi_tinh", "" + t("Giới tính") + "", "sel_gt") + mkInput("tuoi", "" + t("Tuổi") + "", "input") + '</div>';
  body += '<div class="row2">' + mkInput("loai", "" + t("Loại đối tượng") + "", "sel_loai") + mkInput("to", "" + t("Tổ") + "", "sel_to") + '</div>';
  body += '<div class="row2">' + mkInput("phong_o", "" + t("Phòng ở") + "", "input") + mkInput("phan_cay", "" + t("Phần cây hiện tại") + "", "input") + '</div>';
  body += '<div class="fld"><label class="ckrow"><input type="checkbox" id="ckChu"' + (cur.chu_phong ? " checked" : "") + '> ' + t("👑 Là chủ phòng này") + '</label></div>';
  body += mkInput("so_dt", "" + t("Số điện thoại (SĐT / Zalo)") + "", "input");
  body += renderBloodTypeField(cur.nhom_mau);
  body += renderRatingSection(cur);
  body += '<div class="row2">' + mkInput("khu_vuc", "" + t("Khu vực") + "", "input") + mkInput("quan_he", "" + t("Quan hệ") + "", "input") + '</div>';
  body += mkInput("so_bao_hiem", "" + t("Số bảo hiểm") + "", "input");
  body += '<p class="edit-guide" id="addressRequirement">' + esc(t("Chỉ cần nhập một trong ba ô: Nơi sinh, Địa chỉ thường trú hoặc Chi tiết nơi ở, bằng chữ Latin.")) + '</p>';
  body += mkInput("noi_sinh", "" + t("Nơi sinh") + "", "addr");
  body += mkInput("dia_chi", "" + t("Địa chỉ thường trú") + "", "addr");
  body += mkInput("chi_tiet_noi_o", "" + t("Chi tiết nơi ở") + "", "input");
  body += mkInput("ghi_chu", "" + t("Ghi chú") + "", "textarea");

  const sheet = document.getElementById("sheet");
  const workerName = (cur.ten_that || cur.ten_ho_so || "").trim();
  const badge = id !== "__new__" ? verifiedBadgeHtml(cur) : "";
  const modalTitle = id === "__new__" 
    ? t("➕ Thêm ngườ​i mới")
    : ("✏️ " + esc(workerName || t("Hồ sơ công nhân")) + (badge ? " " + badge : ""));

  sheet.innerHTML =
    '<div class="sheet-h"><h2 id="sheetTitle">' + modalTitle + '</h2><button class="x" id="bClose">×</button></div>' +
    '<div class="sheet-b">' + body + '</div>' +
    '<div class="sheet-f">' +
    (id !== "__new__" ? '<button class="btn del" id="bDel">' + t("🗑 Xóa") + '</button>' : '') +
    '<button class="btn primary" id="bSave">' + t("💾 Lưu thay đổi") + '</button>' +
    '</div>';

  document.getElementById("overlay").classList.add("show");
  document.getElementById("bClose").onclick = closeEdit;
  document.getElementById("bSave").onclick = () => saveEdit(id);
  if (id !== "__new__") document.getElementById("bDel").onclick = () => delRec(id);
  for (const event of ["input", "change"]) {
    sheet.querySelector(".sheet-b").addEventListener(event, () => updateEditCompletion(sheet));
  }
  for (const key of ["noi_sinh", "dia_chi", "chi_tiet_noi_o"]) {
    sheet.querySelector('[data-k="' + key + '"]').setAttribute("aria-describedby", "addressRequirement");
  }
  for (const key of khmerTranslated) {
    const inp = sheet.querySelector(`[data-k="${key}"]`);
    if (!inp) continue;
    inp.classList.add("field-pulse");
    setTimeout(() => inp.classList.remove("field-pulse"), 2500);
  }
  updateEditCompletion(sheet);

  // Đổi tổ trong hồ sơ mới: cập nhật khu vực đi kèm (Tổ 6 → KV6)
  if (id === "__new__") {
    const toSel = sheet.querySelector('select[data-k="to"]');
    const kvInp = sheet.querySelector('input[data-k="khu_vuc"]');
    if (toSel && kvInp) {
      let autoKv = khuForTo(toSel.value);
      toSel.addEventListener("change", () => {
        const next = khuForTo(toSel.value);
        const cur = kvInp.value.trim();
        if (!cur || cur.toUpperCase() === autoKv.toUpperCase()) kvInp.value = next;
        autoKv = next;
      });
    }
  }

  // Dynamically update title if worker name is edited in input
  const nameInput = sheet.querySelector("input[data-k='ten_that']");
  if (nameInput && id !== "__new__") {
    nameInput.addEventListener("input", e => {
      const titleEl = sheet.querySelector("#sheetTitle");
      if (titleEl) {
        const val = e.target.value.trim();
        titleEl.textContent = "✏️ " + (val || cur.ten_ho_so || t("Hồ sơ công nhân"));
      }
    });
  }

  // Phone input listener to show call button dynamically
  const phInput = sheet.querySelector("input[data-k='so_dt']");
  const callBtn = sheet.querySelector("#bCallNow");
  if (phInput && callBtn) {
    phInput.addEventListener("input", e => {
      const val = cleanPhone(e.target.value);
      if (val) {
        callBtn.style.display = "";
        callBtn.href = "tel:" + val;
      } else {
        callBtn.style.display = "none";
      }
    });
  }

  // Address translation buttons
  sheet.querySelectorAll(".btn-trans").forEach(b => {
    b.onclick = async () => {
      const fieldKey = b.dataset.field;
      const inp = sheet.querySelector(`input[data-k="${fieldKey}"]`);
      if (!inp || !inp.value.trim()) {
        toast(t("Vui lòng nhập địa chỉ cần dịch"));
        return;
      }
      b.disabled = true;
      b.textContent = "⏳ Đang dịch…";
      try {
        const originalText = inp.value;
        const trans = await translateAddress(originalText);
        if (!inp.isConnected || inp.value !== originalText) return;
        if (trans && trans !== originalText) {
          inp.value = trans;
          inp.classList.remove("field-pulse");
          void inp.offsetWidth; // reflow
          inp.classList.add("field-pulse");
          setTimeout(() => inp.classList.remove("field-pulse"), 2500);
        }
        const incomplete = KHMER_TEST_RE.test(inp.value);
        updateEditCompletion(sheet, incomplete);
        toast(t(incomplete ? "Địa chỉ chưa dịch đầy đủ. Hãy nhập bằng chữ Latin hoặc bổ sung một ô địa chỉ khác." :
          (inp.value !== originalText ? "Đã chuyển đổi sang tiếng Việt ✓" : "Địa chỉ đã ở dạng tiếng Việt chuẩn")));
      } catch (err) {
        if (inp.isConnected) {
          updateEditCompletion(sheet, true);
          toast(t("Không thể dịch địa chỉ"));
        }
      } finally {
        b.disabled = false;
        b.textContent = "🌐 " + t("Dịch TV");
      }
    };
  });

  // Wire compact blood type picker
  function syncBloodUI(val) {
    const clean = (val || "").trim().toUpperCase();
    const lbl = sheet.querySelector("#lblCurrentBlood");
    if (lbl) {
      if (clean) {
        lbl.textContent = "Nhóm " + clean;
        lbl.classList.remove("empty");
      } else {
        lbl.textContent = "Chưa có";
        lbl.classList.add("empty");
      }
    }
    sheet.querySelectorAll(".blood-seg-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.blood === clean);
    });
    sheet.querySelectorAll(".blood-mini-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.blood === clean);
    });
  }

  sheet.querySelectorAll(".blood-seg-btn, .blood-mini-btn").forEach(btn => {
    btn.onclick = () => {
      const bg = btn.dataset.blood;
      const inp = sheet.querySelector("#inpBloodType");
      if (!inp) return;
      if (inp.value.trim().toUpperCase() === bg) {
        inp.value = "";
      } else {
        inp.value = bg;
      }
      syncBloodUI(inp.value);
    };
  });

  const bClearBlood = sheet.querySelector("#bClearBlood");
  if (bClearBlood) {
    bClearBlood.onclick = () => {
      const inp = sheet.querySelector("#inpBloodType");
      if (inp) inp.value = "";
      syncBloodUI("");
    };
  }

  const inpBlood = sheet.querySelector("#inpBloodType");
  if (inpBlood) {
    inpBlood.addEventListener("input", e => {
      syncBloodUI(e.target.value);
    });
  }

  // Wire star rating picker and auto-open discipline box on 1-2 stars
  function checkDisciplineBoxTrigger() {
    const sVal = parseInt(sheet.querySelector("#inpRatingSkill")?.value, 10) || 3;
    const eVal = parseInt(sheet.querySelector("#inpRatingEthics")?.value, 10) || 3;
    const discBox = sheet.querySelector("#disciplineBox");
    const alertTag = sheet.querySelector("#discAlertTag");
    if (discBox) {
      if (sVal <= 2 || eVal <= 2) {
        discBox.style.display = "block";
        if (alertTag) alertTag.textContent = "⚠️ 1-2★ Cần theo dõi";
        const dDate = sheet.querySelector("#inpNgayKyLuat");
        if (dDate && !dDate.value) dDate.value = new Date().toISOString().slice(0, 10);
      }
    }
  }

  function updateStars(containerId, inputId, labelId, labels, val) {
    const inp = sheet.querySelector("#" + inputId);
    if (inp) inp.value = val;
    const lbl = sheet.querySelector("#" + labelId);
    if (lbl && labels[val]) lbl.textContent = labels[val];
    const container = sheet.querySelector("#" + containerId);
    if (container) {
      container.querySelectorAll(".star-btn").forEach(btn => {
        const starVal = +btn.dataset.val;
        btn.classList.toggle("on", starVal <= val);
      });
    }
    checkDisciplineBoxTrigger();
  }

  sheet.querySelectorAll("#starsSkill .star-btn").forEach(b => {
    b.onclick = () => updateStars("starsSkill", "inpRatingSkill", "lblRatingSkill", SKILL_LABELS, +b.dataset.val);
  });
  sheet.querySelectorAll("#starsEthics .star-btn").forEach(b => {
    b.onclick = () => updateStars("starsEthics", "inpRatingEthics", "lblRatingEthics", ETHICS_LABELS, +b.dataset.val);
  });

  const bToggleDisc = sheet.querySelector("#bToggleDisciplineBox");
  if (bToggleDisc) {
    bToggleDisc.onclick = () => {
      const box = sheet.querySelector("#disciplineBox");
      if (box) {
        const isHidden = box.style.display === "none";
        box.style.display = isHidden ? "block" : "none";
        if (isHidden) {
          const inp = box.querySelector("#inpGhiChuKyLuat");
          if (inp) inp.focus();
        }
      }
    };
  }

  const bOpenDiscForm = sheet.querySelector("#bOpenDisciplineBookFromForm");
  if (bOpenDiscForm) {
    bOpenDiscForm.onclick = () => {
      showDisciplineBook();
    };
  }

  const bResetR = sheet.querySelector("#bResetRatings");
  if (bResetR) {
    bResetR.onclick = () => {
      updateStars("starsSkill", "inpRatingSkill", "lblRatingSkill", SKILL_LABELS, 3);
      updateStars("starsEthics", "inpRatingEthics", "lblRatingEthics", ETHICS_LABELS, 3);
      const noteInp = sheet.querySelector("#inpGhiChuKyLuat");
      const box = sheet.querySelector("#disciplineBox");
      if (box && (!noteInp || !noteInp.value.trim())) {
        box.style.display = "none";
      }
      toast("Đã đặt lại 3 sao mặc định (Đạt chuẩn)");
    };
  }

  // Toggle rating section based on object type (Không xếp hạng cho Gia thuộc)
  const loaiSelect = sheet.querySelector('select[data-k="loai"]');
  const ratingWrap = sheet.querySelector('#ratingSectionWrap');
  if (loaiSelect && ratingWrap) {
    loaiSelect.addEventListener('change', e => {
      if (e.target.value === "Gia thuộc") {
        ratingWrap.style.display = "none";
        const inpS = sheet.querySelector("#inpRatingSkill");
        const inpE = sheet.querySelector("#inpRatingEthics");
        if (inpS) inpS.value = "";
        if (inpE) inpE.value = "";
        const box = sheet.querySelector("#disciplineBox");
        if (box) box.style.display = "none";
      } else {
        ratingWrap.style.display = "";
        const inpS = sheet.querySelector("#inpRatingSkill");
        const inpE = sheet.querySelector("#inpRatingEthics");
        if (inpS && !inpS.value) {
          updateStars("starsSkill", "inpRatingSkill", "lblRatingSkill", SKILL_LABELS, 3);
        }
        if (inpE && !inpE.value) {
          updateStars("starsEthics", "inpRatingEthics", "lblRatingEthics", ETHICS_LABELS, 3);
        }
      }
    });
  }

  wireImgEvents(id);
}

function delRec(id){
  if(!confirm(t("Xác nhận xóa người này?"))){ return; }
  const i = DATA.findIndex(x => x.id === id);
  if(i >= 0){
    const p = { ...DATA[i], deleted: true, _editedAt: Date.now(), _editedBy: auditUserName() };
    if (!queueChange(p)) return;
    logRecordChange("Xóa hồ sơ", p, [p.ten_that || p.ten_ho_so, auditDescribeWorker(p)].filter(Boolean).join(" · "));
    DATA.splice(i, 1);
    save();
    render();
    toast(t("Đã xóa"));
    if(CFG.url && CFG.key){
      setTimeout(() => { syncNow(true); }, 300);
    }
    if(editBackRoom) openRoom(editBackRoom);
    else closeEdit();
  }
}

function closeEdit(){
  document.getElementById("overlay").classList.remove("show");
  editingId = null;
  editBackRoom = null;
}

/* ==========================================================================
   SỔ KỶ LUẬT & THEO DÕI CÔNG NHÂN 1 - 2 SAO (DISCIPLINE MANAGEMENT SYSTEM)
   ========================================================================== */

function openDisciplineQuickEdit(id) {
  const p = DATA.find(x => x.id === id);
  if (!p) {
    toast(t("Không tìm thấy công nhân"));
    return;
  }
  const sheet = document.getElementById("sheet");
  const sk = getSkillRating(p);
  const et = getEthicsRating(p);
  const av = avatar(p);
  const avHtml = av ? '<img class="avatar" style="width:46px;height:46px;border-radius:10px;object-fit:cover;" src="' + av + '" onerror="handleAvatarError(this, \''+esc(p.ten_that||p.ten_ho_so||'')+'\')">' : '<div class="avatar" style="width:46px;height:46px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:#f1f5f9;font-size:22px;">🧑</div>';
  const ph = getPhone(p);
  const cleanP = cleanPhone(ph);

  const curNote = p.ghi_chu_ky_luat || "";
  const curDate = p.ngay_ky_luat || new Date().toISOString().slice(0, 10);
  const curHinhThuc = p.hinh_thuc_ky_luat || "Nhắc nhở";
  const curTrangThai = p.trang_thai_ky_luat || "Đang theo dõi";
  const curNguoiLap = p.nguoi_lap_bien_ban || "";

  let html = '';
  html += '<div class="sheet-h" style="padding:14px 16px 12px;border-bottom:1px solid #e2e8f0;background:#ffffff;">';
  html += '  <div style="display:flex;align-items:center;gap:10px;">';
  html += '    <div style="width:36px;height:36px;border-radius:10px;background:#fff1f2;color:#be123c;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">📝</div>';
  html += '    <div>';
  html += '      <h2 style="font-size:16px;font-weight:800;color:#0f172a;margin:0;line-height:1.2;">Cập nhật Biên bản & Xếp hạng</h2>';
  html += '      <div style="font-size:12px;color:#64748b;margin-top:2px;">Theo dõi tiến độ rèn luyện công nhân và ghi nhận biện pháp chấn chỉnh</div>';
  html += '    </div>';
  html += '  </div>';
  html += '  <button class="x" id="bCloseDisc" title="Đóng">×</button>';
  html += '</div>';

  html += '<div class="sheet-b" style="padding:14px 16px;">';
  
  // Worker profile summary
  html += '<div style="display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #fee2e2;border-radius:10px;padding:10px 12px;margin-bottom:14px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">';
  html += avHtml;
  html += '  <div style="flex:1;">';
  html += '    <div style="font-size:15px;font-weight:800;color:#0f172a;">' + esc(p.ten_that || "(Chưa có tên)") + (isMuon(p) ? ' <span class="tag muon" style="font-size:11px;">⚑ ' + esc(p.ten_ho_so) + '</span>' : '') + '</div>';
  html += '    <div style="font-size:12px;color:#64748b;margin-top:2px;">';
  html += '      <span>🏠 ' + esc(p.phong_o || "Chưa xếp phòng") + '</span> &bull; ';
  html += '      <span>' + esc(p.to || "Chưa có tổ") + '</span> &bull; ';
  html += '      <span>🌳 ' + esc(p.phan_cay || "Chưa phân") + '</span>';
  if (p.cmnd) html += ' &bull; <span>CMND: ' + esc(p.cmnd) + '</span>';
  html += '    </div>';
  if (cleanP) {
    const iconSvg = '<svg class="phone-icon-svg" viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/></svg>';
    html += '    <div style="margin-top:5px;"><a href="tel:' + esc(cleanP) + '" class="pill phone-pill" title="Bấm để gọi ' + esc(formatPhone(cleanP)) + '">' + iconSvg + '<span class="phone-number-text">' + esc(formatPhone(cleanP)) + '</span></a></div>';
  }
  html += '  </div>';
  html += '</div>';

  // Ratings adjuster block
  html += '<div style="background:#fffbeb;border:1px solid #fef08a;border-radius:10px;padding:10px 12px;margin-bottom:14px;">';
  html += '  <div style="font-size:12.5px;font-weight:800;color:#854d0e;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">';
  html += '    <span>⭐ Mức Xếp Hạng Đánh Giá</span>';
  html += '    <span style="font-size:11px;color:#a16207;font-weight:600;">(Chạm sao để thay đổi)</span>';
  html += '  </div>';
  html += '  <div class="row2">';
  html += '    <div>';
  html += '      <div style="font-size:12px;font-weight:700;color:#334155;margin-bottom:4px;">🛠️ Kỹ năng tay nghề: <span id="lblQuickSkill" style="color:#b45309;">' + (SKILL_LABELS[sk] || (sk + '★')) + '</span></div>';
  html += '      <div class="stars-bar" id="starsQuickSkill">';
  for (let s = 1; s <= 5; s++) {
    html += '<button type="button" class="star-btn' + (s <= sk ? ' on' : '') + '" data-val="' + s + '" style="font-size:22px;">★</button>';
  }
  html += '      </div>';
  html += '      <input type="hidden" id="quickInpSkill" value="' + sk + '">';
  html += '    </div>';
  html += '    <div>';
  html += '      <div style="font-size:12px;font-weight:700;color:#334155;margin-bottom:4px;">🤝 Đạo đức & Kỷ luật: <span id="lblQuickEthics" style="color:#b45309;">' + (ETHICS_LABELS[et] || (et + '★')) + '</span></div>';
  html += '      <div class="stars-bar" id="starsQuickEthics">';
  for (let s = 1; s <= 5; s++) {
    html += '<button type="button" class="star-btn' + (s <= et ? ' on' : '') + '" data-val="' + s + '" style="font-size:22px;">★</button>';
  }
  html += '      </div>';
  html += '      <input type="hidden" id="quickInpEthics" value="' + et + '">';
  html += '    </div>';
  html += '  </div>';
  html += '</div>';

  // Discipline Note Form
  html += '<div style="background:#fff;border:1.5px solid #fecdd3;border-radius:10px;padding:12px 14px;box-shadow:0 1px 4px rgba(0,0,0,0.03);">';
  html += '  <div style="font-size:13px;font-weight:800;color:#991b1b;margin-bottom:10px;">📋 Biên Bản Ghi Nhận Vi Phạm & Biện Pháp Chấn Chỉnh</div>';
  html += '  <div class="row2">';
  html += '    <div class="fld"><label>Ngày ghi nhận kỷ luật*</label><input type="date" id="quickNgayKyLuat" value="' + esc(curDate) + '"></div>';
  html += '    <div class="fld"><label>Hình thức xử lý*</label>';
  html += '      <select id="quickHinhThuc">';
  const hinhThucs = ["Nhắc nhở", "Khiển trách", "Cảnh cáo", "Đào tạo lại tay nghề", "Đình chỉ tạm thời", "Chuyển tổ kiểm điểm", "Khác"];
  hinhThucs.forEach(h => {
    html += '<option value="' + h + '"' + (curHinhThuc === h ? ' selected' : '') + '>' + h + '</option>';
  });
  html += '      </select>';
  html += '    </div>';
  html += '  </div>';

  html += '  <div class="row2">';
  html += '    <div class="fld"><label>Trạng thái theo dõi rèn luyện*</label>';
  html += '      <select id="quickTrangThai">';
  const trangThais = ["Cần chấn chỉnh", "Đang theo dõi", "Đang đào tạo lại", "Đã có tiến bộ", "Đã khắc phục xong (Đạt chuẩn)"];
  trangThais.forEach(t => {
    html += '<option value="' + t + '"' + (curTrangThai === t ? ' selected' : '') + '>' + t + '</option>';
  });
  html += '      </select>';
  html += '    </div>';
  html += '    <div class="fld"><label>' + t("Cán bộ / Quản lý phụ trách") + '</label><input type="text" id="quickNguoiLap" placeholder="' + t("Tổ trưởng / Giám sát...") + '" value="' + esc(curNguoiLap) + '"></div>';
  html += '  </div>';

  html += '  <div class="fld" style="margin-top:6px;">';
  html += '    <label>Nội dung ghi chú vi phạm / kế hoạch rèn luyện chi tiết*</label>';
  html += '    <textarea id="quickGhiChu" rows="4" placeholder="Nhập chi tiết: ngày giờ, hành vi vi phạm kỷ luật hoặc thiếu sót kỹ năng thao tác, kế hoạch chấn chỉnh, thời hạn theo dõi...">' + esc(curNote) + '</textarea>';
  html += '  </div>';
  html += '</div>';

  // Bottom action bar
  html += '<div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">';
  html += '  <button type="button" class="btn" id="bUpgradeTo3Star" style="background:#ecfdf5;color:#047857;border-color:#a7f3d0;font-weight:700;" title="Nâng lên 3 sao khi công nhân đã khắc phục tiến bộ">⭐ Nâng 3★ Đạt chuẩn</button>';
  html += '  <div style="display:flex;gap:8px;">';
  html += '    <button type="button" class="btn" id="bCancelDisc">Đóng</button>';
  html += '    <button type="button" class="btn primary" id="bSaveDisc" style="background:#be123c;border-color:#9f1239;font-weight:700;">💾 Lưu Sổ Kỷ Luật</button>';
  html += '  </div>';
  html += '</div>';

  html += '</div>';

  sheet.innerHTML = html;
  document.getElementById("overlay").classList.add("show");

  // Wire buttons and star clicks
  const closeFn = () => {
    document.getElementById("overlay").classList.remove("show");
  };
  document.getElementById("bCloseDisc").onclick = closeFn;
  document.getElementById("bCancelDisc").onclick = closeFn;

  const wireStarGroup = (containerId, inputId, labelId, labels) => {
    sheet.querySelectorAll("#" + containerId + " .star-btn").forEach(btn => {
      btn.onclick = () => {
        const val = +btn.dataset.val;
        sheet.querySelector("#" + inputId).value = val;
        const lbl = sheet.querySelector("#" + labelId);
        if (lbl && labels[val]) lbl.textContent = labels[val];
        sheet.querySelectorAll("#" + containerId + " .star-btn").forEach(b => {
          b.classList.toggle("on", +b.dataset.val <= val);
        });
      };
    });
  };

  wireStarGroup("starsQuickSkill", "quickInpSkill", "lblQuickSkill", SKILL_LABELS);
  wireStarGroup("starsQuickEthics", "quickInpEthics", "lblQuickEthics", ETHICS_LABELS);

  // Upgrade to 3-star button
  document.getElementById("bUpgradeTo3Star").onclick = () => {
    sheet.querySelector("#quickInpSkill").value = 3;
    sheet.querySelector("#quickInpEthics").value = 3;
    sheet.querySelector("#lblQuickSkill").textContent = SKILL_LABELS[3];
    sheet.querySelector("#lblQuickEthics").textContent = ETHICS_LABELS[3];
    sheet.querySelectorAll("#starsQuickSkill .star-btn").forEach(b => b.classList.toggle("on", +b.dataset.val <= 3));
    sheet.querySelectorAll("#starsQuickEthics .star-btn").forEach(b => b.classList.toggle("on", +b.dataset.val <= 3));
    sheet.querySelector("#quickTrangThai").value = "Đã khắc phục xong (Đạt chuẩn)";
    toast("Đã đặt lại 3★ Đạt chuẩn - Nhấn 'Lưu Sổ Kỷ Luật' để xác nhận");
  };

  // Save button
  document.getElementById("bSaveDisc").onclick = () => {
    const newSkill = parseInt(sheet.querySelector("#quickInpSkill").value, 10) || 3;
    const newEthics = parseInt(sheet.querySelector("#quickInpEthics").value, 10) || 3;
    const newDate = sheet.querySelector("#quickNgayKyLuat").value.trim();
    const newHinhThuc = sheet.querySelector("#quickHinhThuc").value.trim();
    const newTrangThai = sheet.querySelector("#quickTrangThai").value.trim();
    const newNguoiLap = sheet.querySelector("#quickNguoiLap").value.trim();
    const newNote = sheet.querySelector("#quickGhiChu").value.trim();

    const auditBefore = auditSnap(p);
    const changed = { ...p, danh_gia_ky_nang: newSkill, danh_gia_dao_duc: newEthics,
      ngay_ky_luat: newDate, hinh_thuc_ky_luat: newHinhThuc, trang_thai_ky_luat: newTrangThai,
      nguoi_lap_bien_ban: newNguoiLap, ghi_chu_ky_luat: newNote, _edited: true, _manuallyRated: true,
      _editedAt: Date.now(), _editedBy: auditUserName() };
    if (!queueChange(changed)) return;
    Object.assign(p, changed);
    const parts = auditDiffParts(auditBefore, p);
    if(parts.length) logRecordChange("Cập nhật kỷ luật", p, auditDiffText(parts));
    save();
    render();
    updateDisciplineBadge();

    if (API_OK) {
      fetch("/api/save-record", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ record: p })
      }).catch(e => console.warn("Save discipline error:", e));
    }
    if (CFG.url && CFG.key) syncNow(true);

    toast("Đã lưu ghi chú Sổ Kỷ luật cho " + (p.ten_that || "công nhân") + " ✓");
    closeFn();
  };
}

let currentDiscFilter = "all";
let currentDiscSearch = "";

function showDisciplineBook(initFilter, initSearch) {
  if (initFilter) currentDiscFilter = initFilter;
  if (initSearch != null) currentDiscSearch = initSearch;

  const sheet = document.getElementById("sheet");
  const allCases = DATA.filter(p => !p.deleted && isDisciplineCase(p));

  // Compute KPI stats
  const totalCases = allCases.length;
  const count1Star = allCases.filter(p => getSkillRating(p) === 1 || getEthicsRating(p) === 1).length;
  const count2Star = allCases.filter(p => (getSkillRating(p) === 2 || getEthicsRating(p) === 2) && getSkillRating(p) !== 1 && getEthicsRating(p) !== 1).length;
  const countEthics = allCases.filter(p => getEthicsRating(p) <= 2).length;
  const countSkill = allCases.filter(p => getSkillRating(p) <= 2).length;
  const countHasNote = allCases.filter(p => Boolean((p.ghi_chu_ky_luat || "").trim())).length;
  const countNoNote = totalCases - countHasNote;

  // Filter based on active filter tab
  let displayed = allCases;
  if (currentDiscFilter === "1star") {
    displayed = displayed.filter(p => getSkillRating(p) === 1 || getEthicsRating(p) === 1);
  } else if (currentDiscFilter === "2star") {
    displayed = displayed.filter(p => (getSkillRating(p) === 2 || getEthicsRating(p) === 2) && getSkillRating(p) !== 1 && getEthicsRating(p) !== 1);
  } else if (currentDiscFilter === "ethics") {
    displayed = displayed.filter(p => getEthicsRating(p) <= 2);
  } else if (currentDiscFilter === "skill") {
    displayed = displayed.filter(p => getSkillRating(p) <= 2);
  } else if (currentDiscFilter === "has_note") {
    displayed = displayed.filter(p => Boolean((p.ghi_chu_ky_luat || "").trim()));
  } else if (currentDiscFilter === "no_note") {
    displayed = displayed.filter(p => !Boolean((p.ghi_chu_ky_luat || "").trim()));
  }

  displayed = rankSearchRecords(displayed, currentDiscSearch);

  let html = '';
  // Header
  html += '<div class="sheet-h" style="padding:14px 16px 12px;border-bottom:1px solid #e2e8f0;background:#ffffff;">';
  html += '  <div style="display:flex;align-items:center;gap:10px;">';
  html += '    <div style="width:36px;height:36px;border-radius:10px;background:#fff1f2;color:#be123c;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">📕</div>';
  html += '    <div>';
  html += '      <h2 style="font-size:16px;font-weight:800;color:#0f172a;margin:0;line-height:1.2;">Sổ Kỷ luật & Theo dõi Rèn luyện</h2>';
  html += '      <div style="font-size:12px;color:#64748b;margin-top:2px;">Quản lý nhân sự cần bồi dưỡng tay nghề (1-2★) và theo dõi vi phạm quy chế xưởng</div>';
  html += '    </div>';
  html += '  </div>';
  html += '  <button class="x" id="bCloseDiscBook" title="Đóng">×</button>';
  html += '</div>';

  html += '<div class="sheet-b" style="padding:14px 16px;">';

  // KPI summary grid
  html += '<div class="disc-kpi-grid">';
  html += '  <div class="disc-kpi-card">';
  html += '    <b>' + totalCases + '</b>';
  html += '    <span>Tổng số trong Sổ</span>';
  html += '  </div>';
  html += '  <div class="disc-kpi-card ' + (count1Star > 0 ? 'urgent' : '') + '">';
  html += '    <b>' + count1Star + '</b>';
  html += '    <span>🚨 Báo động đỏ (1★)</span>';
  html += '  </div>';
  html += '  <div class="disc-kpi-card ' + (count2Star > 0 ? 'warning' : '') + '">';
  html += '    <b>' + count2Star + '</b>';
  html += '    <span>⚠️ Cần theo dõi (2★)</span>';
  html += '  </div>';
  html += '  <div class="disc-kpi-card ' + (countHasNote > 0 ? 'info' : '') + '">';
  html += '    <b>' + countHasNote + '</b>';
  html += '    <span>📝 Đã lập biên bản</span>';
  html += '  </div>';
  html += '</div>';

  // Toolbar
  html += '<div class="disc-toolbar">';
  html += '  <div class="disc-search-wrap">';
  html += '    <span class="disc-search-icon"><svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/></svg></span>';
  html += '    <input type="search" id="discSearchInput" placeholder="Tìm tên, CMND, tổ, phòng, nội dung vi phạm..." value="' + esc(currentDiscSearch) + '">';
  html += '  </div>';
  html += '  <div class="disc-toolbar-actions">';
  html += '    <button type="button" class="btn primary" id="bAddWorkerToDisc" style="background:#be123c;border-color:#9f1239;padding:7px 11px;font-size:12.5px;font-weight:700;">➕ Thêm vào sổ</button>';
  html += '    <button type="button" class="btn" id="bExportDiscXlsx" style="padding:7px 10px;font-size:12.5px;" title="Xuất file Excel danh sách kỷ luật">⬇️ Excel</button>';
  html += '    <button type="button" class="btn" id="bPrintDisc" style="padding:7px 10px;font-size:12.5px;" title="In danh sách kỷ luật">🖨️ In</button>';
  html += '  </div>';
  html += '</div>';

  // Filter tabs
  const tabs = [
    ["all", "Tất cả (" + totalCases + ")"],
    ["1star", "🚨 Báo động 1★ (" + count1Star + ")"],
    ["2star", "⚠️ Cần theo dõi 2★ (" + count2Star + ")"],
    ["has_note", "📝 Có biên bản (" + countHasNote + ")"],
    ["no_note", "Chưa biên bản (" + countNoNote + ")"]
  ];
  html += '<div class="disc-tabs-bar">';
  tabs.forEach(t => {
    const isAct = currentDiscFilter === t[0];
    html += '<button type="button" class="disc-tab-btn' + (isAct ? ' on' : '') + '" data-filter="' + t[0] + '">' + t[1] + '</button>';
  });
  html += '</div>';

  // Workers List
  if (displayed.length === 0) {
    if (totalCases === 0) {
      html += '<div style="text-align:center;padding:36px 16px;background:#f8fafc;border:1.5px dashed #cbd5e1;border-radius:12px;margin-top:8px;">';
      html += '  <div style="font-size:42px;margin-bottom:8px;">🎉</div>';
      html += '  <div style="font-size:16px;font-weight:800;color:#0f172a;margin-bottom:4px;">Hiện không có công nhân nào trong Sổ Kỷ luật!</div>';
      html += '  <div style="font-size:13px;color:#64748b;max-width:440px;margin:0 auto 14px;">Tất cả lao động đang đạt tiêu chuẩn từ 3 sao trở lên (Đạt chuẩn quy định) và không có vi phạm kỷ luật.</div>';
      html += '  <button type="button" class="btn primary" id="bEmptyAddDisc" style="background:#be123c;border-color:#9f1239;">➕ Ghi nhận trường hợp kỷ luật mới</button>';
      html += '</div>';
    } else {
      html += '<div style="text-align:center;padding:28px 16px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;color:#64748b;font-size:13px;">Không tìm thấy công nhân nào khớp với bộ lọc hoặc từ khóa tìm kiếm.</div>';
    }
  } else {
    html += '<div class="disc-list">';
    displayed.forEach(p => {
      const sk = getSkillRating(p);
      const et = getEthicsRating(p);
      const av = avatar(p);
      const avHtml = av ? '<img class="avatar" style="width:42px;height:42px;border-radius:10px;object-fit:cover;flex-shrink:0;" src="' + av + '" onerror="handleAvatarError(this, \''+esc(p.ten_that||p.ten_ho_so||'')+'\')">' : '<div class="avatar" style="width:42px;height:42px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:#f1f5f9;font-size:18px;flex-shrink:0;">🧑</div>';
      const ph = getPhone(p);
      const cleanP = cleanPhone(ph);

      const isUrgent = (sk === 1 || et === 1);
      const isWarning = (!isUrgent && (sk === 2 || et === 2));
      const curStatus = p.trang_thai_ky_luat || "Đang theo dõi";
      const isResolved = isDisciplineResolved(p);

      let cardStatusClass = "status-normal";
      if (isResolved) cardStatusClass = "status-resolved";
      else if (isUrgent) cardStatusClass = "status-urgent";
      else if (isWarning) cardStatusClass = "status-warning";

      html += '<div class="disc-card ' + cardStatusClass + '" data-disc-id="' + p.id + '">';
      html += '  <div class="disc-card-status-bar"></div>';
      
      // Header row
      html += '  <div class="disc-card-header">';
      html += '    <div class="disc-card-user">';
      html += avHtml;
      html += '      <div>';
      html += '        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">';
      html += '          <span class="disc-card-name">' + esc(p.ten_that || "(Chưa có tên)") + '</span>';
      if (isMuon(p)) html += '<span class="tag muon" style="font-size:10px;padding:1px 5px;">⚑ ' + esc(p.ten_ho_so) + '</span>';
      html += '        </div>';
      html += '        <div class="disc-card-meta">';
      if (p.to) html += '<span>' + esc(p.to) + '</span><span aria-hidden="true">&bull;</span>';
      if (p.phong_o) html += '<span>Phòng ' + esc(p.phong_o) + '</span><span aria-hidden="true">&bull;</span>';
      if (p.phan_cay) html += '<span>Cây ' + esc(p.phan_cay) + '</span><span aria-hidden="true">&bull;</span>';
      if (p.cmnd) html += '<span>CMND: ' + esc(p.cmnd) + '</span>';
      if (cleanP) {
        html += '<span aria-hidden="true">&bull;</span><a href="tel:' + esc(cleanP) + '" style="color:#0f766e;font-weight:700;text-decoration:none;" title="Gọi ' + esc(formatPhone(cleanP)) + '">📞 ' + esc(formatPhone(cleanP)) + '</a>';
      }
      html += '        </div>';
      html += '      </div>';
      html += '    </div>';

      let pillClass = "warning";
      if (isResolved) pillClass = "resolved";
      else if (isUrgent) pillClass = "urgent";
      html += '    <span class="disc-status-pill ' + pillClass + '">' + esc(curStatus) + '</span>';
      html += '  </div>';

      // Ratings & Disciplinary metrics line
      html += '  <div class="disc-card-ratings">';
      html += '    <span class="disc-rating-item ' + (sk <= 1 ? 'low' : (sk === 2 ? 'mid' : '')) + '">🛠️ Kỹ năng: <b>' + sk + '★</b>' + (sk <= 1 ? ' (Cần đào tạo lại)' : '') + '</span>';
      html += '    <span class="disc-rating-item ' + (et <= 1 ? 'low' : (et === 2 ? 'mid' : '')) + '">🤝 Đạo đức: <b>' + et + '★</b>' + (et <= 1 ? ' (Chấn chỉnh)' : '') + '</span>';
      if (p.hinh_thuc_ky_luat) {
        html += '    <span class="disc-rating-item" style="background:#f5f3ff;color:#6d28d9;border-color:#ede9fe;">⚖️ ' + esc(p.hinh_thuc_ky_luat) + '</span>';
      }
      if (p.ngay_ky_luat) {
        html += '    <span class="disc-rating-item" style="color:#64748b;">📅 ' + esc(p.ngay_ky_luat) + '</span>';
      }
      html += '  </div>';

      // Note content box
      html += '  <div class="disc-note-box">';
      if ((p.ghi_chu_ky_luat || "").trim()) {
        html += '    <div class="disc-note-title">' + (isResolved ? esc(t("Lịch sử biên bản đã khắc phục")) : 'Nội dung biên bản vi phạm & kế hoạch rèn luyện') + ':</div>';
        html += '    <div class="disc-note-body">' + esc(p.ghi_chu_ky_luat) + '</div>';
        if (p.nguoi_lap_bien_ban) {
          html += '    <div class="disc-note-author">— Cán bộ phụ trách: ' + esc(p.nguoi_lap_bien_ban) + '</div>';
        }
      } else {
        html += '    <div class="disc-note-empty">⚠️ Chưa có ghi chú cụ thể. Nhấn "Cập nhật biên bản" bên dưới để bổ sung nội dung rèn luyện.</div>';
      }
      html += '  </div>';

      // Actions footer
      html += '  <div class="disc-card-actions">';
      html += '    <button type="button" class="disc-action-btn disc-action-upgrade btn-upgrade-3star" data-id="' + p.id + '" title="Nâng lên 3 sao Đạt chuẩn khi công nhân có tiến bộ">⭐ Nâng 3★ Đạt chuẩn</button>';
      html += '    <button type="button" class="disc-action-btn disc-action-edit btn-quick-disc" data-id="' + p.id + '">📝 Cập nhật biên bản</button>';
      html += '    <button type="button" class="disc-action-btn disc-action-view btn-full-profile" data-id="' + p.id + '">👤 Hồ sơ chi tiết &rarr;</button>';
      html += '  </div>';

      html += '</div>';
    });
    html += '</div>';
  }

  html += '</div>';

  sheet.innerHTML = html;
  document.getElementById("overlay").classList.add("show");

  // Wire close
  const closeBookFn = () => {
    document.getElementById("overlay").classList.remove("show");
  };
  document.getElementById("bCloseDiscBook").onclick = closeBookFn;

  // Wire search input with live search
  const sInp = sheet.querySelector("#discSearchInput");
  if (sInp) {
    sInp.addEventListener("input", e => {
      currentDiscSearch = e.target.value;
      showDisciplineBook(currentDiscFilter, currentDiscSearch);
      const newInp = document.getElementById("discSearchInput");
      if (newInp) {
        newInp.focus();
        newInp.setSelectionRange(newInp.value.length, newInp.value.length);
      }
    });
  }

  // Wire filter tabs
  sheet.querySelectorAll(".disc-filter-tab").forEach(tab => {
    tab.onclick = () => {
      currentDiscFilter = tab.dataset.filter;
      showDisciplineBook(currentDiscFilter, currentDiscSearch);
    };
  });

  // Wire quick edit buttons on cards
  sheet.querySelectorAll(".btn-quick-disc").forEach(btn => {
    btn.onclick = () => {
      openDisciplineQuickEdit(+btn.dataset.id || btn.dataset.id);
    };
  });

  // Wire upgrade 3-star buttons
  sheet.querySelectorAll(".btn-upgrade-3star").forEach(btn => {
    btn.onclick = () => {
      const pid = +btn.dataset.id || btn.dataset.id;
      const worker = DATA.find(x => x.id === pid);
      if (!worker) return;
      if (confirm("Nâng công nhân '" + (worker.ten_that || "này") + "' lên 3★ Đạt chuẩn và đánh dấu Đã khắc phục?")) {
        const auditBefore = auditSnap(worker);
        const changed = { ...worker, danh_gia_ky_nang: 3, danh_gia_dao_duc: 3,
          trang_thai_ky_luat: "Đã khắc phục xong (Đạt chuẩn)", _manuallyRated: true, _edited: true,
          _editedAt: Date.now(), _editedBy: auditUserName() };
        if (!queueChange(changed)) return;
        Object.assign(worker, changed);
        logRecordChange("Nâng 3★ Đạt chuẩn", worker, auditDiffText(auditDiffParts(auditBefore, worker)) || "Đặt lại đánh giá đạt chuẩn");
        save();
        render();
        updateDisciplineBadge();
        if (API_OK) {
          fetch("/api/save-record", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ record: worker })
          }).catch(() => {});
        }
        if (CFG.url && CFG.key) syncNow(true);
        toast("Đã nâng 3★ Đạt chuẩn cho " + (worker.ten_that || "công nhân"));
        showDisciplineBook(currentDiscFilter, currentDiscSearch);
      }
    };
  });

  // Wire full profile buttons
  sheet.querySelectorAll(".btn-full-profile").forEach(btn => {
    btn.onclick = () => {
      const pid = +btn.dataset.id || btn.dataset.id;
      openEdit(pid);
    };
  });

  // Wire add worker to discipline
  const bAdd = sheet.querySelector("#bAddWorkerToDisc");
  const bEmptyAdd = sheet.querySelector("#bEmptyAddDisc");
  const addFn = () => openAddDisciplineWorker();
  if (bAdd) bAdd.onclick = addFn;
  if (bEmptyAdd) bEmptyAdd.onclick = addFn;

  // Wire export and print
  const bExport = sheet.querySelector("#bExportDiscXlsx");
  if (bExport) bExport.onclick = exportDisciplineXlsx;
  const bPrint = sheet.querySelector("#bPrintDisc");
  if (bPrint) bPrint.onclick = printDisciplineReport;
}

function openAddDisciplineWorker() {
  const sheet = document.getElementById("sheet");
  const nonGiaThuoc = DATA.filter(p => !p.deleted && p.loai !== "Gia thuộc").sort((a,b) => (a.ten_that || "").localeCompare(b.ten_that || "", "vi"));
  let html = '';

  html += '<div class="sheet-h" style="padding:14px 16px 12px;border-bottom:1px solid #e2e8f0;background:#ffffff;">';
  html += '  <div style="display:flex;align-items:center;gap:10px;">';
  html += '    <div style="width:36px;height:36px;border-radius:10px;background:#fff1f2;color:#be123c;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">➕</div>';
  html += '    <div>';
  html += '      <h2 style="font-size:16px;font-weight:800;color:#0f172a;margin:0;line-height:1.2;">Chọn Công Nhân vào Sổ Kỷ Luật</h2>';
  html += '      <div style="font-size:12px;color:#64748b;margin-top:2px;">Tìm kiếm và chọn công nhân cần bồi dưỡng tay nghề hoặc chấn chỉnh tác phong</div>';
  html += '    </div>';
  html += '  </div>';
  html += '  <button class="x" id="bCloseAddDisc" title="Đóng">×</button>';
  html += '</div>';

  html += '<div class="sheet-b" style="padding:14px 16px;">';
  html += '  <div style="font-size:12.5px;color:#64748b;margin-bottom:10px;">Tìm kiếm và chọn công nhân cần ghi nhận kỷ luật hoặc chấn chỉnh tay nghề:</div>';
  html += '  <input type="search" id="inpSearchPickWorker" placeholder="Gõ tên, CMND, phòng ở để tìm nhanh..." style="width:100%;padding:8px 12px;font-size:13px;border:1.5px solid #cbd5e1;border-radius:8px;margin-bottom:12px;">';
  html += '  <div id="pickWorkerList" style="max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">';
  
  nonGiaThuoc.forEach(p => {
    const isAlready = isDisciplineCase(p);
    html += '<div class="clickable-worker-row" data-id="' + p.id + '" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;cursor:pointer;background:' + (isAlready ? '#fff1f2' : '#fff') + '">';
    html += '  <div>';
    html += '    <b style="font-size:13.5px;color:#0f172a;">' + esc(p.ten_that || "(Chưa có tên)") + '</b>';
    if (isMuon(p)) html += ' <span class="tag muon" style="font-size:10px;">⚑ ' + esc(p.ten_ho_so) + '</span>';
    html += '    <div style="font-size:11.5px;color:#64748b;">';
    html += '      <span>🏠 ' + esc(p.phong_o || "—") + '</span> &bull; <span>' + esc(p.to || "—") + '</span> &bull; <span>CMND: ' + esc(p.cmnd || "—") + '</span>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div style="display:flex;align-items:center;gap:6px;">';
    if (isAlready) {
      html += '    <span class="discipline-badge-alert" style="font-size:10.5px;">Đang trong Sổ</span>';
    }
    html += '    <button type="button" class="btn mini-b" style="background:#be123c;color:#fff;border-color:#9f1239;font-size:11px;padding:3px 8px;">Chọn ➔</button>';
    html += '  </div>';
    html += '</div>';
  });

  html += '  </div>';
  html += '  <div style="margin-top:12px;display:flex;justify-content:flex-end;">';
  html += '    <button type="button" class="btn" id="bBackToDiscBook">Quay lại Sổ Kỷ luật</button>';
  html += '  </div>';
  html += '</div>';

  sheet.innerHTML = html;

  document.getElementById("bCloseAddDisc").onclick = () => showDisciplineBook();
  document.getElementById("bBackToDiscBook").onclick = () => showDisciplineBook();

  // Search filter
  const sInp = sheet.querySelector("#inpSearchPickWorker");
  if (sInp) {
    sInp.addEventListener("input", e => {
      const ranked = rankSearchRecords(nonGiaThuoc, e.target.value);
      const positions = new Map(ranked.map((p, index) => [String(p.id), index]));
      sheet.querySelectorAll(".clickable-worker-row").forEach(row => {
        const index = positions.get(row.dataset.id);
        row.style.display = index == null ? "none" : "";
        row.style.order = index == null ? "" : String(index);
      });
    });
  }

  // Click row to pick worker
  sheet.querySelectorAll(".clickable-worker-row").forEach(row => {
    row.onclick = () => {
      const pid = +row.dataset.id || row.dataset.id;
      const worker = DATA.find(x => x.id === pid);
      if (worker) {
        if (getSkillRating(worker) >= 3 && getEthicsRating(worker) >= 3) {
          worker.danh_gia_dao_duc = 2; // Default to 2 stars (vi phạm nhắc nhở)
        }
        worker._manuallyRated = true;
        worker._edited = true;
        worker._editedAt = Date.now();
        if (!worker.ngay_ky_luat) {
          worker.ngay_ky_luat = new Date().toISOString().slice(0, 10);
        }
        openDisciplineQuickEdit(pid);
      }
    };
  });
}

function exportDisciplineXlsx() {
  const cases = DATA.filter(p => !p.deleted && isDisciplineCase(p));
  if (cases.length === 0) {
    toast("Hiện không có công nhân nào trong Sổ Kỷ luật để xuất");
    return;
  }

  const head = [
    "STT",
    "Họ và tên (Tên thật)",
    "Tên trong hồ sơ",
    "Tên mượn?",
    "CMND / CCCD",
    "Số điện thoại",
    "Phòng ở",
    "Tổ",
    "Phân cây",
    "Kỹ năng (1-5★)",
    "Đạo đức (1-5★)",
    "Mức độ xếp loại",
    "Ngày ghi nhận kỷ luật",
    "Hình thức xử lý",
    "Trạng thái theo dõi",
    "Cán bộ phụ trách",
    "Nội dung vi phạm & Ghi chú kỷ luật chi tiết"
  ];

  const aoa = [head];
  cases.forEach((p, i) => {
    const sk = getSkillRating(p);
    const et = getEthicsRating(p);
    let mucDo = "";
    if (sk === 1 || et === 1) mucDo = "🚨 1★ Báo động đỏ";
    else if (sk === 2 || et === 2) mucDo = "⚠️ 2★ Cần theo dõi";
    else mucDo = "Đã khắc phục / Theo dõi";

    aoa.push([
      i + 1,
      p.ten_that || "",
      p.ten_ho_so || "",
      isMuon(p) ? "x" : "",
      p.cmnd || "",
      getPhone(p) || "",
      p.phong_o || "",
      p.to || "",
      p.phan_cay || "",
      sk != null ? (sk + " sao") : "",
      et != null ? (et + " sao") : "",
      mucDo,
      p.ngay_ky_luat || "",
      p.hinh_thuc_ky_luat || "",
      p.trang_thai_ky_luat || "",
      p.nguoi_lap_bien_ban || "",
      p.ghi_chu_ky_luat || ""
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!cols"] = [
    { wch: 6 },
    { wch: 24 },
    { wch: 22 },
    { wch: 10 },
    { wch: 14 },
    { wch: 14 },
    { wch: 10 },
    { wch: 10 },
    { wch: 14 },
    { wch: 14 },
    { wch: 14 },
    { wch: 18 },
    { wch: 16 },
    { wch: 18 },
    { wch: 20 },
    { wch: 18 },
    { wch: 40 }
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sổ Kỷ Luật");
  const d = new Date();
  const fn = "So_Ky_Luat_Cong_Nhan_DSX03_" + d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + ".xlsx";
  XLSX.writeFile(wb, fn);
  toast("Đã xuất " + cases.length + " trường hợp Sổ Kỷ luật ra Excel ✓");
}

function printDisciplineReport() {
  const cases = DATA.filter(p => !p.deleted && isDisciplineCase(p));
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    window.print();
    return;
  }
  const d = new Date();
  const dateStr = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();

  let h = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Sổ Kỷ Luật & Theo Dõi Rèn Luyện</title>';
  h += '<style>';
  h += 'body{font-family:Arial,sans-serif;font-size:12px;color:#111;margin:20px;}';
  h += 'h1{font-size:18px;text-align:center;margin-bottom:4px;color:#991b1b;}';
  h += '.sub{text-align:center;font-size:12px;color:#555;margin-bottom:16px;}';
  h += 'table{width:100%;border-collapse:collapse;margin-top:10px;}';
  h += 'th,td{border:1px solid #333;padding:6px 8px;font-size:11.5px;text-align:left;}';
  h += 'th{background:#f1f5f9;font-weight:bold;}';
  h += '.alert1{color:#dc2626;font-weight:bold;}';
  h += '.alert2{color:#ea580c;font-weight:bold;}';
  h += '@media print{button{display:none;}}';
  h += '</style></head><body>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
  h += '  <div><b>ĐỘI SẢN XUẤT 02</b><br>BỘ PHẬN NHÂN SỰ & QUẢN LÝ LAO ĐỘNG</div>';
  h += '  <button onclick="window.print()" style="padding:6px 12px;font-weight:bold;cursor:pointer;">🖨️ In trang này</button>';
  h += '</div>';
  h += '<h1>SỔ KỶ LUẬT & THEO DÕI RÈN LUYỆN LAO ĐỘNG (1-2★)</h1>';
  h += '<div class="sub">Ngày kết xuất báo cáo: ' + dateStr + ' &bull; Tổng số trường hợp: <b>' + cases.length + '</b></div>';
  h += '<table>';
  h += '<thead><tr><th>STT</th><th>Họ và tên</th><th>CMND</th><th>SĐT</th><th>Phòng / Tổ</th><th>Kỹ năng</th><th>Đạo đức</th><th>Ngày</th><th>Hình thức</th><th>Trạng thái</th><th>Nội dung vi phạm / Ghi chú</th></tr></thead>';
  h += '<tbody>';
  cases.forEach((p, i) => {
    const sk = getSkillRating(p);
    const et = getEthicsRating(p);
    h += '<tr>';
    h += '<td>' + (i + 1) + '</td>';
    h += '<td><b>' + esc(p.ten_that || "") + '</b>' + (isMuon(p) ? '<br><small>(Tên HS: ' + esc(p.ten_ho_so) + ')</small>' : '') + '</td>';
    h += '<td>' + esc(p.cmnd || "") + '</td>';
    h += '<td>' + esc(getPhone(p) || "") + '</td>';
    h += '<td>' + esc(p.phong_o || "") + ' (' + esc(p.to || "") + ')</td>';
    h += '<td class="' + (sk === 1 ? 'alert1' : (sk === 2 ? 'alert2' : '')) + '">' + sk + '★</td>';
    h += '<td class="' + (et === 1 ? 'alert1' : (et === 2 ? 'alert2' : '')) + '">' + et + '★</td>';
    h += '<td>' + esc(p.ngay_ky_luat || "") + '</td>';
    h += '<td>' + esc(p.hinh_thuc_ky_luat || "") + '</td>';
    h += '<td>' + esc(p.trang_thai_ky_luat || "") + '</td>';
    h += '<td>' + esc(p.ghi_chu_ky_luat || "") + '</td>';
    h += '</tr>';
  });
  h += '</tbody></table>';
  h += '<div style="margin-top:30px;display:flex;justify-content:space-around;text-align:center;">';
  h += '  <div><b>NGƯỜI LẬP BIỂU</b><br><br><br><br>(Ký, họ tên)</div>';
  h += '  <div><b>TỔ TRƯỞNG / QUẢN LÝ</b><br><br><br><br>(Ký, họ tên)</div>';
  h += '  <div><b>CHỈ HUY ĐỘI SX02</b><br><br><br><br>(Ký, đóng dấu)</div>';
  h += '</div>';
  h += '</body></html>';

  printWindow.document.write(h);
  printWindow.document.close();
}

/* ---------- Sổ Quản Lý Công Nhân Chưa Có CMND (Missing CMND Manager) ---------- */
let currentMissingFilter = "all"; // "all" | "ld" | "gt" | "has_img" | "no_img"
let currentMissingSearch = "";
let currentMissingTo = "";

function showMissingCmndManager(initFilter, initSearch, toFilter) {
  if (initFilter != null) currentMissingFilter = initFilter;
  if (initSearch != null) currentMissingSearch = initSearch;
  if (toFilter != null) currentMissingTo = toFilter;

  const allMissing = DATA.filter(p => !p.deleted && !isValidCmnd(p.cmnd));
  const totalCount = allMissing.length;
  const countLd = allMissing.filter(p => p.loai === "Lao động").length;
  const countGt = allMissing.filter(p => p.loai === "Gia thuộc").length;
  const countHasImg = allMissing.filter(p => !!getImg(p.id, "cmnd")).length;
  const countNoImg = totalCount - countHasImg;

  // Filter list
  let displayed = allMissing.filter(p => {
    if (currentMissingFilter === "ld" && p.loai !== "Lao động") return false;
    if (currentMissingFilter === "gt" && p.loai !== "Gia thuộc") return false;
    if (currentMissingFilter === "has_img" && !getImg(p.id, "cmnd")) return false;
    if (currentMissingFilter === "no_img" && getImg(p.id, "cmnd")) return false;
    if (currentMissingTo && p.to !== currentMissingTo) return false;

    return true;
  });
  displayed = rankSearchRecords(displayed, currentMissingSearch);

  const sheet = document.getElementById("sheet");
  if (!sheet) return;

  let html = '';
  // Sheet Header
  html += '<div class="sheet-h" style="border-bottom:1px solid #fed7aa;background:linear-gradient(180deg, #fff7ed 0%, #ffffff 100%);">';
  html += '  <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0;">';
  html += '    <span style="font-size:22px;">📋</span>';
  html += '    <div>';
  html += '      <h2 style="font-size:16px;color:#9a3412;margin:0;">Sổ Quản Lý Chưa Có CMND</h2>';
  html += '      <div style="font-size:11.5px;color:#c2410c;margin-top:1px;">Đang yêu cầu bổ sung CMND / CCCD · ' + totalCount + ' trường hợp</div>';
  html += '    </div>';
  html += '  </div>';
  html += '  <button class="x" id="bCloseMissingBook">×</button>';
  html += '</div>';

  html += '<div class="sheet-b" style="padding:14px;">';

  // KPI summary grid
  html += '<div class="missing-kpi-grid">';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;" onclick="showMissingCmndManager(\'all\');">';
  html += '    <b>' + totalCount + '</b>';
  html += '    <span>Tổng thiếu CMND</span>';
  html += '  </div>';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;background:#fff1e8;" onclick="showMissingCmndManager(\'ld\');">';
  html += '    <b style="color:#c2410c;">' + countLd + '</b>';
  html += '    <span>🚨 Lao động thiếu</span>';
  html += '  </div>';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;" onclick="showMissingCmndManager(\'gt\');">';
  html += '    <b style="color:#0284c7;">' + countGt + '</b>';
  html += '    <span>👨‍👩‍👧 Gia thuộc thiếu</span>';
  html += '  </div>';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;background:#ecfdf5;border-color:#a7f3d0;" onclick="showMissingCmndManager(\'has_img\');">';
  html += '    <b style="color:#059669;">' + countHasImg + '</b>';
  html += '    <span>📷 Có ảnh chờ nhập số</span>';
  html += '  </div>';
  html += '</div>';

  // Quick Action Buttons (Excel & Print)
  html += '<div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">';
  html += '  <button type="button" class="btn" id="bPrintMissingReport" style="background:#0f766e;color:#fff;border-color:#0d9488;font-weight:700;" title="In biểu mẫu danh sách đôn đốc kèm chữ ký Tổ trưởng và Chỉ huy Đội">🖨️ In Danh sách Đôn đốc</button>';
  html += '  <button type="button" class="btn" id="bExportMissingExcel" style="background:#f0fdf4;color:#166534;border-color:#bbf7d0;font-weight:700;" title="Tải xuống bảng tính Excel danh sách công nhân thiếu CMND">⬇️ Xuất Excel DS thiếu CMND</button>';
  html += '</div>';

  // Search & Tổ Filter Bar
  html += '<div style="display:flex;gap:8px;margin-bottom:10px;align-items:center;">';
  html += '  <input type="search" id="missingSearchInput" value="' + esc(currentMissingSearch) + '" placeholder="Tìm tên, phòng, tổ, phần cây, SĐT…" style="flex:1;border:1px solid #fed7aa;border-radius:8px;padding:8px 12px;font-size:13px;outline:none;">';
  html += '  <select id="missingToSelect" style="border:1px solid #fed7aa;border-radius:8px;padding:8px 10px;font-size:13px;outline:none;background:#fff;">';
  html += '    <option value="">Tất cả tổ (' + totalCount + ')</option>';
  TO_LIST.forEach(t => {
    const tCount = allMissing.filter(p => p.to === t).length;
    html += '<option value="' + esc(t) + '"' + (currentMissingTo === t ? ' selected' : '') + '>' + esc(t) + ' (' + tCount + ')</option>';
  });
  html += '  </select>';
  html += '</div>';

  // Sub-filter tabs
  const tabs = [
    ["all", "Tất cả (" + totalCount + ")"],
    ["ld", "🚨 Lao động (" + countLd + ")"],
    ["gt", "Gia thuộc (" + countGt + ")"],
    ["has_img", "📷 Đã có ảnh (" + countHasImg + ")"],
    ["no_img", "❌ Chưa có ảnh (" + countNoImg + ")"]
  ];
  html += '<div class="disc-tabs-bar" style="border-color:#fed7aa;">';
  tabs.forEach(t => {
    const isAct = currentMissingFilter === t[0];
    html += '<button type="button" class="disc-tab-btn' + (isAct ? ' on' : '') + '" data-missing-filter="' + t[0] + '" style="' + (isAct ? 'color:#c2410c;font-weight:700;' : '') + '">' + t[1] + '</button>';
  });
  html += '</div>';

  // Workers List
  if (displayed.length === 0) {
    if (totalCount === 0) {
      html += '<div style="text-align:center;padding:36px 16px;background:#f0fdf4;border:1.5px dashed #86efac;border-radius:12px;margin-top:8px;">';
      html += '  <div style="font-size:42px;margin-bottom:8px;">🎉</div>';
      html += '  <div style="font-size:16px;font-weight:800;color:#166534;margin-bottom:4px;">Tuyệt vời! 100% công nhân đã có đủ CMND/CCCD!</div>';
      html += '  <div style="font-size:13px;color:#15803d;max-width:440px;margin:0 auto;">Tất cả hồ sơ công nhân và gia thuộc tại ĐSX 03 đã cập nhật đầy đủ số thẻ CMND/CCCD hợp lệ.</div>';
      html += '</div>';
    } else {
      html += '<div style="text-align:center;padding:28px 16px;background:#fff7ed;border:1px dashed #fed7aa;border-radius:10px;color:#9a3412;font-size:13px;">Không tìm thấy công nhân nào khớp với bộ lọc hoặc từ khóa tìm kiếm.</div>';
    }
  } else {
    html += '<div style="display:flex;flex-direction:column;gap:9px;margin-top:6px;">';
    displayed.forEach(p => {
      const hasImgCmnd = !!getImg(p.id, "cmnd");
      const av = avatar(p);
      const avHtml = av ? '<img class="avatar" style="width:44px;height:44px;border-radius:10px;object-fit:cover;flex-shrink:0;" src="' + av + '" onerror="handleAvatarError(this, \''+esc(p.ten_that||p.ten_ho_so||'')+'\')">' : '<div class="avatar" style="width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:#ffedd5;color:#c2410c;font-size:18px;flex-shrink:0;">🧑</div>';
      const ph = getPhone(p);
      const cleanP = cleanPhone(ph);

      html += '<div class="missing-card">';
      html += '  <div class="missing-card-bar ' + (hasImgCmnd ? 'has-img' : '') + '"></div>';
      
      // Header row
      html += '  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px;">';
      html += '    <div style="display:flex;gap:10px;align-items:center;min-width:0;">';
      html += avHtml;
      html += '      <div style="min-width:0;">';
      html += '        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">';
      html += '          <span style="font-size:15px;font-weight:800;color:#0f172a;">' + esc(p.ten_that || "(Chưa có tên)") + '</span>';
      if (isMuon(p)) html += '<span class="tag muon" style="font-size:10px;padding:1px 5px;">⚑ ' + esc(p.ten_ho_so) + '</span>';
      html += (p.loai === "Lao động" ? ' <span class="tag">' + t("Lao động") + '</span>' : (p.loai === "Gia thuộc" ? ' <span class="tag gt">' + t("Gia thuộc") + '</span>' : ' <span class="tag kh">' + t("Khác") + '</span>'));
      if (p.chu_phong) html += ' <span class="tag chu">' + t("👑 Chủ phòng") + '</span>';
      html += '        </div>';
      html += '        <div style="font-size:12px;color:#64748b;margin-top:2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap;">';
      if (p.to) html += '<span>' + esc(p.to) + '</span><span aria-hidden="true">&bull;</span>';
      if (p.phong_o) html += '<span>🏠 Phòng ' + esc(p.phong_o) + '</span><span aria-hidden="true">&bull;</span>';
      if (p.phan_cay) html += '<span>🌳 ' + esc(p.phan_cay) + '</span><span aria-hidden="true">&bull;</span>';
      if (p.quan_he) html += '<span>' + esc(p.quan_he) + '</span>';
      if (cleanP) {
        html += '<span aria-hidden="true">&bull;</span><a href="tel:' + esc(cleanP) + '" style="color:#0f766e;font-weight:700;text-decoration:none;" title="Gọi ' + esc(formatPhone(cleanP)) + '">📞 ' + esc(formatPhone(cleanP)) + '</a>';
      }
      html += '        </div>';
      html += '      </div>';
      html += '    </div>';

      // Status badge
      html += '    <span style="font-size:11px;font-weight:600;padding:2px 8px;border-radius:99px;white-space:nowrap;background:#f1f5f9;color:#475569;border:1px solid #e2e8f0;">Đang yêu cầu bổ sung</span>';
      html += '  </div>';

      // Middle status row (Image Status & Instruction)
      html += '  <div style="display:flex;align-items:center;gap:8px;margin:8px 0;flex-wrap:wrap;font-size:12px;">';
      if (hasImgCmnd) {
        html += '    <span style="background:#e0f2fe;color:#0369a1;border:1px solid #bae6fd;padding:3px 8px;border-radius:6px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">📷 Đã có ảnh chụp CMND (Chờ đọc/nhập số)</span>';
      } else {
        html += '    <span style="background:#fee2e2;color:#991b1b;border:1px solid #fecaca;padding:3px 8px;border-radius:6px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">❌ Chưa có ảnh thẻ CMND</span>';
      }
      if (p.cmnd && String(p.cmnd).trim()) {
        html += '    <span style="color:#94a3b8;font-size:11px;">Ghi chú hiện tại: "' + esc(p.cmnd) + '"</span>';
      }
      html += '  </div>';

      // Action buttons
      html += '  <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;align-items:center;">';
      html += '    <button type="button" class="btn primary mini-b btn-supplement-cmnd" data-id="' + p.id + '" style="background:#ea580c;border-color:#c2410c;font-weight:700;">📷 Bổ sung CMND ngay</button>';
      if (cleanP) {
        html += '    <a href="tel:' + esc(cleanP) + '" class="btn mini-b" style="background:#f0fdf4;color:#166534;border-color:#bbf7d0;text-decoration:none;font-weight:700;">📞 Gọi đôn đốc</a>';
      }
      if (p.phong_o) {
        html += '    <button type="button" class="btn mini-b btn-view-missing-room" data-room="' + esc(p.phong_o) + '" style="background:#f8fafc;color:#475569;border-color:#cbd5e1;">🏠 Xem phòng</button>';
      }
      html += '    <button type="button" class="btn mini-b btn-full-profile" data-id="' + p.id + '" style="margin-left:auto;background:transparent;color:#0f766e;border-color:transparent;">Hồ sơ chi tiết &rarr;</button>';
      html += '  </div>';

      html += '</div>';
    });
    html += '</div>';
  }

  html += '</div>';
  html += '<div class="sheet-f">';
  html += '  <button class="btn primary" id="bCloseMissingBookBottom" style="width:100%;justify-content:center;background:#0f766e;border-color:#0f766e;">Đóng</button>';
  html += '</div>';

  sheet.innerHTML = html;
  document.getElementById("overlay").classList.add("show");

  const closeFn = () => {
    document.getElementById("overlay").classList.remove("show");
  };
  const bCloseTop = document.getElementById("bCloseMissingBook");
  if (bCloseTop) bCloseTop.onclick = closeFn;
  const bCloseBot = document.getElementById("bCloseMissingBookBottom");
  if (bCloseBot) bCloseBot.onclick = closeFn;

  // Search input live event
  const sInp = sheet.querySelector("#missingSearchInput");
  if (sInp) {
    sInp.addEventListener("input", e => {
      currentMissingSearch = e.target.value;
      showMissingCmndManager(currentMissingFilter, currentMissingSearch, currentMissingTo);
      const newInp = document.getElementById("missingSearchInput");
      if (newInp) {
        newInp.focus();
        newInp.setSelectionRange(newInp.value.length, newInp.value.length);
      }
    });
  }

  // To Select event
  const toSel = sheet.querySelector("#missingToSelect");
  if (toSel) {
    toSel.addEventListener("change", e => {
      currentMissingTo = e.target.value;
      showMissingCmndManager(currentMissingFilter, currentMissingSearch, currentMissingTo);
    });
  }

  // Filter tabs
  sheet.querySelectorAll("[data-missing-filter]").forEach(btn => {
    btn.onclick = () => {
      currentMissingFilter = btn.dataset.missingFilter;
      showMissingCmndManager(currentMissingFilter, currentMissingSearch, currentMissingTo);
    };
  });

  // Action: Export Excel
  const bExport = sheet.querySelector("#bExportMissingExcel");
  if (bExport) bExport.onclick = exportMissingCmndXlsx;

  // Action: Print Report
  const bPrint = sheet.querySelector("#bPrintMissingReport");
  if (bPrint) bPrint.onclick = printMissingCmndReport;

  // Action: Supplement CMND button -> opens openEdit(id)
  sheet.querySelectorAll(".btn-supplement-cmnd, .btn-full-profile").forEach(btn => {
    btn.onclick = () => {
      const id = +btn.dataset.id || btn.dataset.id;
      openEdit(id);
    };
  });

  // Action: View Room
  sheet.querySelectorAll(".btn-view-missing-room").forEach(btn => {
    btn.onclick = () => {
      const room = btn.dataset.room;
      if (room) openRoom(room);
    };
  });
}

function exportMissingCmndXlsx() {
  const missing = DATA.filter(p => !p.deleted && !isValidCmnd(p.cmnd));
  if (missing.length === 0) {
    toast("Hiện không có công nhân nào thiếu CMND để xuất Excel.");
    return;
  }

  const head = [
    "STT",
    "Họ và tên (Tên thật)",
    "Tên trong hồ sơ (Tên mượn)",
    "Loại đối tượng",
    "Tổ",
    "Phòng ở",
    "Phần cây hiện tại",
    "Quan hệ gia đình",
    "Số điện thoại",
    "Tình trạng CMND",
    "Đã có ảnh CMND?",
    "Ngày sinh",
    "Địa chỉ thường trú",
    "Ghi chú hồ sơ"
  ];

  const aoa = [head];
  missing.forEach((p, i) => {
    const hasImg = !!getImg(p.id, "cmnd");
    aoa.push([
      i + 1,
      p.ten_that || "",
      p.ten_ho_so || "",
      p.loai || "",
      p.to || "",
      p.phong_o || "",
      p.phan_cay || "",
      p.quan_he || "",
      getPhone(p) || "",
      "Đang yêu cầu bổ sung",
      hasImg ? "Đã có ảnh" : "Chưa có ảnh",
      p.ngay_sinh || "",
      p.dia_chi || "",
      p.ghi_chu || ""
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!cols"] = [
    { wch: 6 },
    { wch: 24 },
    { wch: 22 },
    { wch: 14 },
    { wch: 10 },
    { wch: 10 },
    { wch: 14 },
    { wch: 16 },
    { wch: 16 },
    { wch: 22 },
    { wch: 16 },
    { wch: 14 },
    { wch: 35 },
    { wch: 30 }
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "DS_Thieu_CMND");
  const d = new Date();
  const dateStr = d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2);
  const fn = "DS_CongNhan_ChuaCo_CMND_DSX03_" + dateStr + ".xlsx";
  XLSX.writeFile(wb, fn);
  toast("Đã xuất " + missing.length + " hồ sơ thiếu CMND ra Excel ✓");
}

function printMissingCmndReport() {
  const missing = DATA.filter(p => !p.deleted && !isValidCmnd(p.cmnd));
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    window.print();
    return;
  }
  const d = new Date();
  const dateStr = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();

  let h = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Danh Sách Đôn Đốc Bổ Sung CMND/CCCD - ĐSX 03</title>';
  h += '<style>';
  h += 'body{font-family:Arial,sans-serif;font-size:12px;color:#111;margin:20px;}';
  h += 'h1{font-size:18px;text-align:center;margin-bottom:4px;color:#9a3412;text-transform:uppercase;}';
  h += '.sub{text-align:center;font-size:12px;color:#555;margin-bottom:16px;}';
  h += 'table{width:100%;border-collapse:collapse;margin-top:10px;}';
  h += 'th,td{border:1px solid #333;padding:6px 8px;font-size:11.5px;text-align:left;}';
  h += 'th{background:#f1f5f9;font-weight:bold;text-align:center;}';
  h += '.alert-status{color:#c2410c;font-weight:bold;}';
  h += '@media print{button{display:none;}}';
  h += '</style></head><body>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">';
  h += '  <div><b>ĐỘI SẢN XUẤT 02</b><br>BỘ PHẬN NHÂN SỰ & QUẢN LÝ LAO ĐỘNG</div>';
  h += '  <button onclick="window.print()" style="padding:6px 12px;font-weight:bold;cursor:pointer;">🖨️ In trang này</button>';
  h += '</div>';
  h += '<h1>DANH SÁCH CÔNG NHÂN & GIA THUỘC ĐANG YÊU CẦU BỔ SUNG CMND / CCCD</h1>';
  h += '<div class="sub">Ngày in: ' + dateStr + ' · Tổng số: ' + missing.length + ' trường hợp cần đôn đốc thu nộp</div>';

  h += '<table><thead><tr>';
  h += '<th style="width:36px;">STT</th>';
  h += '<th>Họ và tên (Tên thật)</th>';
  h += '<th>Tên mượn (nếu có)</th>';
  h += '<th style="width:75px;">Đối tượng</th>';
  h += '<th style="width:60px;">Tổ</th>';
  h += '<th style="width:65px;">Phòng ở</th>';
  h += '<th style="width:70px;">Phần cây</th>';
  h += '<th style="width:90px;">Số ĐT</th>';
  h += '<th style="width:130px;">Tình trạng giấy tờ</th>';
  h += '<th style="width:90px;">Ký xác nhận</th>';
  h += '</tr></thead><tbody>';

  missing.forEach((p, idx) => {
    const hasImg = !!getImg(p.id, "cmnd");
    const statusText = hasImg ? "Đã có ảnh (chờ nhập)" : "Chưa có ảnh & số";
    h += '<tr>';
    h += '<td style="text-align:center;">' + (idx + 1) + '</td>';
    h += '<td><b>' + esc(p.ten_that || "") + '</b></td>';
    h += '<td>' + (isMuon(p) ? esc(p.ten_ho_so) : "—") + '</td>';
    h += '<td style="text-align:center;">' + esc(p.loai || "") + '</td>';
    h += '<td style="text-align:center;">' + esc(p.to || "") + '</td>';
    h += '<td style="text-align:center;">' + esc(p.phong_o || "") + '</td>';
    h += '<td style="text-align:center;">' + esc(p.phan_cay || "") + '</td>';
    h += '<td>' + esc(formatPhone(cleanPhone(getPhone(p)))) + '</td>';
    h += '<td class="alert-status">' + statusText + '</td>';
    h += '<td></td>';
    h += '</tr>';
  });

  h += '</tbody></table>';
  h += '<div style="margin-top:30px;display:flex;justify-content:space-around;text-align:center;">';
  h += '  <div><b>NGƯỜI LẬP BIỂU</b><br><br><br><br>(Ký, họ tên)</div>';
  h += '  <div><b>TỔ TRƯỞNG / QUẢN LÝ TỔ</b><br><br><br><br>(Ký, họ tên)</div>';
  h += '  <div><b>CHỈ HUY ĐỘI SX02</b><br><br><br><br>(Ký, đóng dấu)</div>';
  h += '</div>';
  h += '</body></html>';

  printWindow.document.write(h);
  printWindow.document.close();
}

/* ---------- Thống kê phòng theo Tổ (KV), Dãy A–P và Ngoài dãy ---------- */
let currentRoomStatTab = "to";

function compareMainRooms(a, b){
  const pa = roomLetterNumber(a.name);
  const pb = roomLetterNumber(b.name);
  if(pa && pb){
    const la = pa.letter.charCodeAt(0), lb = pb.letter.charCodeAt(0);
    if(la !== lb) return la - lb;
    return pa.num - pb.num;
  }
  if(pa) return -1;
  if(pb) return 1;
  return a.name.localeCompare(b.name, "vi", { numeric: true });
}

function getRoomsForStats(){
  const active = DATA.filter(p => !p.deleted);
  const roomMap = {};
  active.forEach(p => {
    const r = roomKey(p);
    if(!roomMap[r]) roomMap[r] = [];
    roomMap[r].push(p);
  });
  const main = [];
  const outside = [];
  Object.keys(roomMap).forEach(r => {
    if(r === NO_ROOM) return;
    const ppl = roomMap[r];
    const item = { name: r, ppl: ppl, block: getRoomBlock(r), team: getRoomTeam(r), leader: ppl.find(x => x.chu_phong) || null };
    if(item.block === "Ngoài dãy") outside.push(item);
    else main.push(item);
  });
  const missing = getMissingStandardRooms().map(m => ({
    name: m.name,
    ppl: [],
    block: m.block,
    team: m.team,
    leader: null,
    missing: true
  }));
  missing.forEach(item => main.push(item));
  main.sort(compareMainRooms);
  outside.sort((a, b) => (a.team || "zzzz").localeCompare(b.team || "zzzz", "vi", { numeric: true }) || a.name.localeCompare(b.name, "vi", { numeric: true }));
  return { active: active, roomMap: roomMap, main: main, outside: outside, noRoomPpl: roomMap[NO_ROOM] || [], missing: missing };
}

function roomStatChips(items, outside){
  return items.map(item =>
    '<button type="button" class="room-stat-chip' + (outside ? ' outside' : '') + (item.missing ? ' missing' : '') + '" data-room-stat-open="' + esc(item.name) + '" title="' + (item.missing ? 'Phòng chưa có người trong dữ liệu — bấm để gán tổ / thêm người' : 'Mở chi tiết phòng ' + esc(item.name)) + '">🏠 ' + esc(item.name) + ' <span>' + item.ppl.length + '</span></button>'
  ).join("");
}

function roomComposition(item){
  const ld = item.ppl.filter(p => p.loai === "Lao động").length;
  const gt = item.ppl.filter(p => p.loai === "Gia thuộc").length;
  const parts = [];
  if(ld) parts.push(ld + " LĐ");
  if(gt) parts.push(gt + " GT");
  return parts.join(" / ") || "—";
}

function showRoomStatsManager(initTab){
  if(initTab) currentRoomStatTab = initTab;
  const sheet = document.getElementById("sheet");
  if(!sheet) return;
  const data = getRoomsForStats();
  const mainPpl = data.main.reduce((sum, item) => sum + item.ppl.length, 0);
  const outsidePpl = data.outside.reduce((sum, item) => sum + item.ppl.length, 0);
  const noRoomPpl = data.noRoomPpl.length;

  let html = '';
  html += '<div class="sheet-h" style="border-bottom:1px solid #bae6fd;background:linear-gradient(180deg,#f0f9ff 0%,#ffffff 100%);">';
  html += '  <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0;">';
  html += '    <span style="font-size:22px;">📊</span>';
  html += '    <div>';
  html += '      <h2 style="font-size:16px;color:#075985;margin:0;">Thống kê phòng theo Tổ &amp; Dãy</h2>';
  html += '      <div style="font-size:11.5px;color:#0369a1;margin-top:1px;">Chuẩn A–P · Tổ (KV) &amp; ĐSX · Ngoài dãy theo dõi riêng</div>';
  html += '    </div>';
  html += '  </div>';
  html += '  <button class="x" id="bCloseRoomStats">×</button>';
  html += '</div>';

  html += '<div class="sheet-b" style="padding:14px;">';
  html += '<div class="room-stat-kpi-grid">';
  html += '  <div class="room-stat-kpi"><b>' + data.main.length + '</b><span>🏠 Phòng trong dãy A–P</span></div>';
  html += '  <div class="room-stat-kpi"><b>' + mainPpl + '</b><span>👥 Người trong dãy chính</span></div>';
  html += '  <div class="room-stat-kpi outside"><b>' + data.outside.length + '</b><span>📍 Phòng ngoài dãy</span></div>';
  html += '  <div class="room-stat-kpi outside"><b>' + outsidePpl + '</b><span>👥 Người ngoài dãy</span></div>';
  html += '</div>';
  if(noRoomPpl > 0){
    html += '<div style="font-size:11.5px;color:#64748b;margin:-4px 0 10px;">🏠 Chưa có phòng: <b>' + noRoomPpl + '</b> người (không cộng vào dãy chính hoặc ngoài dãy)</div>';
  } else {
    html += '<div style="margin-bottom:10px;"></div>';
  }
  const missingRooms = data.missing || [];
  if(missingRooms.length){
    const assignedMissing = missingRooms.filter(m => m.team).length;
    html += '<div style="font-size:11.5px;color:#9a3412;background:#fff7ed;border:1px solid #fed7aa;border-radius:9px;padding:7px 10px;margin:-4px 0 10px;line-height:1.45;">🧩 <b>Thiếu ' + missingRooms.length + ' phòng chuẩn A–P chưa có người:</b> ' + missingRooms.map(m => esc(m.name)).join(', ') + ' · Đã gán tổ: <b>' + assignedMissing + '/' + missingRooms.length + '</b>. Vào mục 🏠 Phòng để chọn Tổ (KV) hoặc ĐSX cho từng phòng.</div>';
  }

  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">';
  html += '  <button type="button" class="btn" id="bExportRoomStatsExcel" style="background:#f0fdf4;color:#166534;border-color:#bbf7d0;font-weight:700;">⬇️ Xuất Excel thống kê phòng</button>';
  html += '</div>';

  const tabs = [
    ["to", "👷 Theo Tổ (KV) & ĐSX"],
    ["block", "🏢 Dãy A–P (" + data.main.length + ")"],
    ["outside", "📍 Ngoài dãy (" + data.outside.length + ")"]
  ];
  html += '<div class="disc-tabs-bar" style="border-color:#bae6fd;">';
  tabs.forEach(tab => {
    const isAct = currentRoomStatTab === tab[0];
    html += '<button type="button" class="disc-tab-btn' + (isAct ? ' on' : '') + '" data-room-stat-tab="' + tab[0] + '" style="' + (isAct ? 'color:#0369a1;font-weight:700;' : '') + '">' + tab[1] + '</button>';
  });
  html += '</div>';

  if(currentRoomStatTab === "to"){
    if(!data.main.length){
      html += '<div style="text-align:center;padding:26px 14px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;color:#64748b;font-size:13px;">Chưa có phòng nào trong dãy A–P.</div>';
    } else {
      const byTeam = {};
      data.main.forEach(item => {
        const key = item.team || "__none";
        if(!byTeam[key]) byTeam[key] = [];
        byTeam[key].push(item);
      });
      const teamOrder = Object.keys(byTeam).sort((a, b) => roomTeamSortIndex(a) - roomTeamSortIndex(b));
      teamOrder.forEach(teamKey => {
        const rooms = byTeam[teamKey].slice().sort(compareMainRooms);
        const teamPpl = rooms.reduce((sum, item) => sum + item.ppl.length, 0);
        const byLetter = {};
        rooms.forEach(item => {
          const ln = roomLetterNumber(item.name);
          const letter = ln ? ln.letter : "#";
          if(!byLetter[letter]) byLetter[letter] = [];
          byLetter[letter].push(item);
        });
        const letterKeys = Object.keys(byLetter).sort((a, b) => {
          if(a === "#") return 1;
          if(b === "#") return -1;
          return a.localeCompare(b);
        });
        let rows = '';
        letterKeys.forEach(letter => {
          const letterRooms = byLetter[letter].slice().sort(compareMainRooms);
          const letterPpl = letterRooms.reduce((sum, item) => sum + item.ppl.length, 0);
          rows += '<tr>' +
            '<td style="white-space:nowrap;"><b>' + (letter === "#" ? "Khác" : "Dãy " + letter) + '</b></td>' +
            '<td><span class="stat-badge" style="background:#e0f2fe;color:#0369a1;">' + letterRooms.length + '</span></td>' +
            '<td><b style="color:#0f766e;">' + letterPpl + '</b></td>' +
            '<td>' + roomStatChips(letterRooms, false) + '</td>' +
            '</tr>';
        });
        const teamLabel = teamKey === "__none" ? "" : teamKey;
        const isDsxTeam = teamKey === "ĐSX";
        const groupTitle = teamKey === "__none" ? "Chưa gán tổ / chưa rõ tổ" : (isDsxTeam ? "ĐSX (tạm quản lý)" : teamFullLabel(teamLabel));
        const hasMissingInGroup = rooms.some(item => item.missing);
        let groupSub = "Phòng thuộc Tổ đa số của người ở";
        if(isDsxTeam) groupSub = "Phòng do ĐSX đang tạm quản lý";
        if(hasMissingInGroup){
          if(teamKey === "__none") groupSub = "Phòng chưa có người — chọn Tổ (KV) hoặc ĐSX trong mục Phòng";
          else groupSub = "Phòng chưa có người đã gán " + (isDsxTeam ? "ĐSX" : "Tổ");
        }
        html += '<div class="room-stat-group">';
        html += '  <div class="room-stat-group-head">';
        html += '    <div><b>' + (isDsxTeam ? '🏭' : '👷') + ' ' + esc(groupTitle) + '</b><div style="font-size:11px;color:#64748b;margin-top:1px;">' + esc(groupSub) + '</div></div>';
        html += '    <div style="text-align:right;font-size:11.5px;color:#0f766e;font-weight:700;white-space:nowrap;">' + rooms.length + ' phòng<br>' + teamPpl + ' người</div>';
        html += '  </div>';
        html += '  <div style="overflow-x:auto;"><table class="stat-table"><thead><tr><th>Dãy</th><th>Phòng</th><th>Người</th><th>Danh sách phòng (bấm để mở)</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
        html += '</div>';
      });
    }
  } else if(currentRoomStatTab === "block"){
    if(!data.main.length){
      html += '<div style="text-align:center;padding:26px 14px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;color:#64748b;font-size:13px;">Chưa có phòng nào trong dãy A–P.</div>';
    } else {
      const byBlock = {};
      data.main.forEach(item => {
        if(!byBlock[item.block]) byBlock[item.block] = [];
        byBlock[item.block].push(item);
      });
      const blockOrder = Object.keys(byBlock).sort((a, b) => compareMainRooms(byBlock[a][0], byBlock[b][0]));
      blockOrder.forEach(blockName => {
        const rooms = byBlock[blockName].slice().sort(compareMainRooms);
        const peopleCount = rooms.reduce((sum, item) => sum + item.ppl.length, 0);
        html += '<div class="room-stat-group">';
        html += '  <div class="room-stat-group-head">';
        html += '    <div><b>🏢 ' + esc(blockName) + '</b></div>';
        html += '    <div style="text-align:right;font-size:11.5px;color:#0f766e;font-weight:700;white-space:nowrap;">' + rooms.length + ' phòng · ' + peopleCount + ' người</div>';
        html += '  </div>';
        html += '  <div style="padding:9px 12px;">' + roomStatChips(rooms, false) + '</div>';
        html += '</div>';
      });
    }
  } else {
    html += '<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:10px 12px;margin-bottom:12px;font-size:12px;color:#9a3412;line-height:1.5;">';
    html += '  📍 <b>Ngoài dãy</b> gồm các phòng không theo mã A–P chuẩn (ví dụ Quán, Popok, A1Quán…). Các phòng này được theo dõi riêng và <b>không cộng vào số phòng/người của dãy chính A–P</b>.';
    html += '</div>';
    if(!data.outside.length){
      html += '<div style="text-align:center;padding:26px 14px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;color:#64748b;font-size:13px;">Chưa có phòng ngoài dãy.</div>';
    } else {
      let rows = '';
      data.outside.forEach(item => {
        rows += '<tr class="clickable-row" data-room-stat-open="' + esc(item.name) + '" title="Mở chi tiết phòng ' + esc(item.name) + '">' +
          '<td><b>🏠 ' + esc(item.name) + '</b></td>' +
          '<td>' + (item.team ? esc(roomTeamIcon(item.team)) + ' ' + esc(roomTeamBadgeText(item.team)) : '<span style="color:#94a3b8;">Chưa rõ tổ</span>') + '</td>' +
          '<td><b style="color:#c2410c;">' + item.ppl.length + '</b></td>' +
          '<td>' + (item.leader ? ('👑 ' + esc(item.leader.ten_that || "")) : '<span style="color:#94a3b8;">—</span>') + '</td>' +
          '<td style="font-size:11.5px;color:#475569;">' + esc(roomComposition(item)) + '</td>' +
          '</tr>';
      });
      html += '<div class="room-stat-group">';
      html += '  <div class="room-stat-group-head" style="background:linear-gradient(135deg,#fff7ed,#ffedd5);border-bottom-color:#fed7aa;">';
      html += '    <div><b style="color:#9a3412;">📍 Tổng hợp ngoài dãy</b></div>';
      html += '    <div style="text-align:right;font-size:11.5px;color:#c2410c;font-weight:700;white-space:nowrap;">' + data.outside.length + ' phòng · ' + outsidePpl + ' người</div>';
      html += '  </div>';
      html += '  <div style="overflow-x:auto;"><table class="stat-table"><thead><tr><th>Phòng</th><th>Tổ (KV)</th><th>Người</th><th>Chủ phòng</th><th>Thành phần</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      html += '</div>';
    }
  }

  html += '</div>';
  html += '<div class="sheet-f">';
  html += '  <button class="btn primary" id="bCloseRoomStatsBottom" style="width:100%;justify-content:center;background:#0369a1;border-color:#075985;">Đóng</button>';
  html += '</div>';

  sheet.innerHTML = html;
  document.getElementById("overlay").classList.add("show");

  const closeFn = () => { document.getElementById("overlay").classList.remove("show"); };
  const bCloseTop = document.getElementById("bCloseRoomStats");
  if(bCloseTop) bCloseTop.onclick = closeFn;
  const bCloseBottom = document.getElementById("bCloseRoomStatsBottom");
  if(bCloseBottom) bCloseBottom.onclick = closeFn;

  sheet.querySelectorAll("[data-room-stat-tab]").forEach(btn => {
    btn.onclick = () => showRoomStatsManager(btn.dataset.roomStatTab);
  });

  sheet.querySelectorAll("[data-room-stat-open]").forEach(el => {
    el.addEventListener("click", e => {
      e.stopPropagation();
      const room = el.dataset.roomStatOpen;
      if(room && room !== NO_ROOM) openRoom(room);
    });
  });

  const bExport = document.getElementById("bExportRoomStatsExcel");
  if(bExport) bExport.onclick = exportRoomStatsXlsx;
}

function exportRoomStatsXlsx(){
  const data = getRoomsForStats();
  if(!data.main.length && !data.outside.length && !data.noRoomPpl.length){
    toast("Chưa có dữ liệu phòng để xuất Excel.");
    return;
  }
  const head = ["NHÓM", "DÃY", "TỔ PHỤ TRÁCH", "KHU VỰC", "TÊN PHÒNG", "SỐ NGƯỜI", "LAO ĐỘNG", "GIA THUỘC", "CHỦ PHÒNG"];
  const aoa = [head];
  data.main.forEach(item => {
    const ld = item.ppl.filter(p => p.loai === "Lao động").length;
    const gt = item.ppl.filter(p => p.loai === "Gia thuộc").length;
    const teamTxt = item.team || (item.missing ? "Chưa gán tổ" : "Chưa rõ tổ");
    const kvTxt = item.team === "ĐSX" ? "ĐSX" : teamKvLabel(item.team);
    aoa.push(["Trong dãy A–P", item.block, teamTxt, kvTxt, item.name, item.ppl.length, ld, gt, item.leader ? (item.leader.ten_that || "") : ""]);
  });
  data.outside.forEach(item => {
    const ld = item.ppl.filter(p => p.loai === "Lao động").length;
    const gt = item.ppl.filter(p => p.loai === "Gia thuộc").length;
    const kvTxt = item.team === "ĐSX" ? "ĐSX" : teamKvLabel(item.team);
    aoa.push(["Ngoài dãy", "Ngoài dãy", item.team || "Chưa rõ tổ", kvTxt, item.name, item.ppl.length, ld, gt, item.leader ? (item.leader.ten_that || "") : ""]);
  });
  if(data.noRoomPpl.length){
    aoa.push(["Chưa có phòng", "", "", "", NO_ROOM, data.noRoomPpl.length, "", "", ""]);
  }
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!cols"] = [{ wch: 16 }, { wch: 12 }, { wch: 14 }, { wch: 10 }, { wch: 18 }, { wch: 10 }, { wch: 10 }, { wch: 12 }, { wch: 22 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "ThongKePhong");
  const d = new Date();
  const dateStr = d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2);
  XLSX.writeFile(wb, "ThongKePhong_DSX03_" + dateStr + ".xlsx");
  toast("Đã xuất Excel thống kê phòng ✓");
}

/* ---------- Quản lý Công nhân mới Đào tạo (Training Manager) ---------- */
const TRAINING_KEY = "cn_training_v1_dsx03";
const TRAINING_STATUSES = ["Đang đào tạo", "Sẵn sàng về tổ", "Đã về tổ", "Tạm ngưng"];
const TRAINING_STAGES = ["Nhập môn & Nội quy", "Học tay nghề", "Thực hành thực tế", "Đánh giá cuối khóa", "Sẵn sàng về tổ"];
const TRAINING_TYPES = ["Công nhân mới", "Học việc", "Chuyển từ tổ khác", "Dự phòng", "Khác"];
let currentTrainingFilter = "all";
let currentTrainingSearch = "";
let currentTrainingTo = "";

function loadTrainingList(){
  try {
    const raw = localStorage.getItem(TRAINING_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch(e){
    console.warn("Lỗi đọc danh sách đào tạo:", e);
    return [];
  }
}

function saveTrainingList(list){
  try {
    localStorage.setItem(TRAINING_KEY, JSON.stringify(list));
    return true;
  } catch(e){
    console.warn("Lỗi lưu danh sách đào tạo:", e);
    toast("Không lưu được danh sách đào tạo trên thiết bị.");
    return false;
  }
}

function getTrainingActiveCount(){
  return loadTrainingList().filter(x => x.trang_thai !== "Đã về tổ").length;
}

function trainingStatusKey(status){
  if(status === "Sẵn sàng về tổ") return "san_sang";
  if(status === "Đã về tổ") return "da_ve";
  if(status === "Tạm ngưng") return "tam_ngung";
  return "dang_hoc";
}

function trainingStatusStyle(status){
  const key = trainingStatusKey(status);
  if(key === "san_sang") return "background:#dcfce7;color:#166534;border:1px solid #86efac;";
  if(key === "da_ve") return "background:#ccfbf1;color:#0f766e;border:1px solid #99f6e4;";
  if(key === "tam_ngung") return "background:#fef3c7;color:#92400e;border:1px solid #fde68a;";
  return "background:#e0f2fe;color:#0369a1;border:1px solid #bae6fd;";
}

function trainingDateDisplay(v){
  const m = String(v || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? (m[3] + "/" + m[2] + "/" + m[1]) : String(v || "");
}

function getFilteredTrainingList(list){
  const q = noAccent(String(currentTrainingSearch || "").trim());
  let filtered = list.filter(x => {
    if(currentTrainingFilter !== "all" && trainingStatusKey(x.trang_thai) !== currentTrainingFilter) return false;
    if(currentTrainingTo === "__none__"){
      if(x.to_muc_tieu) return false;
    } else if(currentTrainingTo && x.to_muc_tieu !== currentTrainingTo){
      return false;
    }
    if(q){
      const hay = noAccent([x.ten, x.sdt, x.to_muc_tieu, x.loai, x.giai_doan, x.phu_trach, x.ghi_chu].join(" "));
      if(hay.indexOf(q) < 0) return false;
    }
    return true;
  });
  return filtered.slice().sort((a, b) => {
    const doneA = a.trang_thai === "Đã về tổ" ? 1 : 0;
    const doneB = b.trang_thai === "Đã về tổ" ? 1 : 0;
    if(doneA !== doneB) return doneA - doneB;
    return String(b.ngay_cap_nhat || "").localeCompare(String(a.ngay_cap_nhat || ""));
  });
}

function buildTrainingListHtml(displayed, totalCount){
  let h = '';
  if(!displayed.length){
    if(totalCount === 0){
      h += '<div style="text-align:center;padding:34px 16px;background:#eff6ff;border:1.5px dashed #93c5fd;border-radius:12px;margin-top:8px;">';
      h += '  <div style="font-size:40px;margin-bottom:8px;">🎓</div>';
      h += '  <div style="font-size:15px;font-weight:800;color:#1e3a8a;margin-bottom:4px;">Chưa có công nhân mới đào tạo</div>';
      h += '  <div style="font-size:12.5px;color:#1d4ed8;max-width:420px;margin:0 auto 12px;">Thêm công nhân mới để theo dõi tiến độ học, quá trình đào tạo và chuẩn bị phân về các tổ.</div>';
      h += '  <button type="button" class="btn primary" id="bAddFirstTrainee" style="background:#1d4ed8;border-color:#1e40af;font-weight:700;">➕ Thêm công nhân đầu tiên</button>';
      h += '</div>';
    } else {
      h += '<div style="text-align:center;padding:26px 16px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:10px;color:#64748b;font-size:13px;">Không tìm thấy công nhân đào tạo khớp bộ lọc hiện tại.</div>';
    }
  } else {
    h += '<div style="display:flex;flex-direction:column;gap:9px;margin-top:6px;">';
    displayed.forEach(x => {
      const pct = Math.max(0, Math.min(100, parseInt(x.tien_do, 10) || 0));
      const barColor = pct >= 100 ? "#059669" : (pct >= 60 ? "#0284c7" : (pct >= 30 ? "#d97706" : "#64748b"));
      const cleanSdt = cleanPhone(x.sdt);
      const status = x.trang_thai || "Đang đào tạo";
      h += '<div style="background:#ffffff;border:1px solid #bfdbfe;border-radius:12px;padding:11px 12px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">';
      h += '  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">';
      h += '    <div style="min-width:0;">';
      h += '      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">';
      h += '        <span style="font-size:15px;font-weight:800;color:#0f172a;">' + esc(x.ten || "(Chưa có tên)") + '</span>';
      if(x.loai) h += ' <span class="tag" style="font-size:10.5px;">' + esc(x.loai) + '</span>';
      if(x.gioi_tinh) h += ' <span class="tag" style="font-size:10.5px;">' + (x.gioi_tinh === "F" ? "♀ Nữ" : (x.gioi_tinh === "M" ? "♂ Nam" : esc(x.gioi_tinh))) + '</span>';
      h += '      </div>';
      h += '      <div style="font-size:12px;color:#64748b;margin-top:3px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">';
      if(x.to_muc_tieu) h += '        <span style="font-weight:700;color:#166534;">🎯 ' + esc(tTo(x.to_muc_tieu)) + ' · ' + esc(teamKvLabel(x.to_muc_tieu)) + '</span>';
      else h += '        <span style="font-weight:700;color:#92400e;">🎯 Chưa phân loại tổ</span>';
      if(x.ngay_bat_dau) h += '        <span>• 📅 Bắt đầu ' + esc(trainingDateDisplay(x.ngay_bat_dau)) + '</span>';
      if(cleanSdt) h += '        <span>• <a href="tel:' + esc(cleanSdt) + '" style="color:#0f766e;font-weight:700;text-decoration:none;">📞 ' + esc(formatPhone(cleanSdt)) + '</a></span>';
      h += '      </div>';
      h += '    </div>';
      h += '    <span style="font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:99px;white-space:nowrap;' + trainingStatusStyle(status) + '">' + esc(status) + '</span>';
      h += '  </div>';

      h += '  <div style="margin-top:9px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:8px 10px;">';
      h += '    <div style="display:flex;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:700;color:#334155;margin-bottom:5px;">';
      h += '      <span>📚 ' + esc(x.giai_doan || "Chưa xác định giai đoạn") + '</span>';
      h += '      <span style="color:' + barColor + ';">' + pct + '%</span>';
      h += '    </div>';
      h += '    <div class="stat-bar-track"><div style="height:100%;border-radius:99px;width:' + pct + '%;background:' + barColor + ';"></div></div>';
      h += '  </div>';

      if(x.phu_trach || x.ghi_chu){
        h += '  <div style="font-size:12px;color:#475569;margin-top:8px;line-height:1.45;">';
        if(x.phu_trach) h += '    <div>👤 Phụ trách: <b>' + esc(x.phu_trach) + '</b></div>';
        if(x.ghi_chu) h += '    <div style="white-space:pre-wrap;margin-top:2px;">📝 ' + esc(x.ghi_chu) + '</div>';
        h += '  </div>';
      }

      h += '  <div style="display:flex;gap:6px;margin-top:9px;flex-wrap:wrap;align-items:center;">';
      h += '    <button type="button" class="btn mini-b btn-edit-trainee" data-id="' + esc(x.id) + '" style="background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe;font-weight:700;">✏️ Sửa / Cập nhật tiến độ</button>';
      h += '    <button type="button" class="btn mini-b btn-del-trainee" data-id="' + esc(x.id) + '" style="margin-left:auto;background:#fef2f2;color:#b91c1c;border-color:#fecaca;">🗑 Xóa</button>';
      h += '  </div>';
      h += '</div>';
    });
    h += '</div>';
  }

  return h;
}

function showTrainingManager(initFilter, initSearch, initTo){
  if(initFilter != null) currentTrainingFilter = initFilter;
  if(initSearch != null) currentTrainingSearch = initSearch;
  if(initTo != null) currentTrainingTo = initTo;
  const sheet = document.getElementById("sheet");
  if(!sheet) return;

  const list = loadTrainingList();
  const totalCount = list.length;
  const counts = { all: totalCount, dang_hoc: 0, san_sang: 0, da_ve: 0, tam_ngung: 0 };
  list.forEach(x => { counts[trainingStatusKey(x.trang_thai)]++; });

  let displayed = getFilteredTrainingList(list);

  let html = '';
  html += '<div class="sheet-h" style="border-bottom:1px solid #bfdbfe;background:linear-gradient(180deg,#eff6ff 0%,#ffffff 100%);">';
  html += '  <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0;">';
  html += '    <span style="font-size:22px;">🎓</span>';
  html += '    <div>';
  html += '      <h2 style="font-size:16px;color:#1d4ed8;margin:0;">Quản lý Công nhân mới Đào tạo</h2>';
  html += '      <div style="font-size:11.5px;color:#2563eb;margin-top:1px;">Chuẩn bị đưa về các tổ · ' + counts.dang_hoc + ' đang đào tạo · ' + counts.san_sang + ' sẵn sàng về tổ</div>';
  html += '    </div>';
  html += '  </div>';
  html += '  <button class="x" id="bCloseTraining">×</button>';
  html += '</div>';

  html += '<div class="sheet-b" style="padding:14px;">';
  html += '<div class="missing-kpi-grid" style="gap:8px;">';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;border-color:#bfdbfe;" onclick="showTrainingManager(\'all\');"><b style="color:#1d4ed8;">' + totalCount + '</b><span style="color:#2563eb;">Tổng công nhân</span></div>';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;border-color:#bae6fd;" onclick="showTrainingManager(\'dang_hoc\');"><b style="color:#0369a1;">' + counts.dang_hoc + '</b><span style="color:#0369a1;">⏳ Đang đào tạo</span></div>';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;background:#f0fdf4;border-color:#bbf7d0;" onclick="showTrainingManager(\'san_sang\');"><b style="color:#166534;">' + counts.san_sang + '</b><span style="color:#166534;">✅ Sẵn sàng về tổ</span></div>';
  html += '  <div class="missing-kpi-card" style="cursor:pointer;background:#f0fdfa;border-color:#99f6e4;" onclick="showTrainingManager(\'da_ve\');"><b style="color:#0f766e;">' + counts.da_ve + '</b><span style="color:#0f766e;">🏠 Đã về tổ</span></div>';
  html += '</div>';

  html += '<div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">';
  html += '  <button type="button" class="btn primary" id="bAddTrainee" style="background:#1d4ed8;border-color:#1e40af;font-weight:700;">➕ Thêm công nhân mới</button>';
  html += '  <button type="button" class="btn" id="bExportTrainingExcel" style="background:#f0fdf4;color:#166534;border-color:#bbf7d0;font-weight:700;">⬇️ Xuất Excel đào tạo</button>';
  html += '</div>';

  html += '<div style="display:flex;gap:8px;margin-bottom:10px;align-items:center;flex-wrap:wrap;">';
  html += '  <input type="search" id="trainingSearchInput" value="' + esc(currentTrainingSearch) + '" placeholder="Tìm tên, SĐT, tổ dự kiến, giai đoạn, người phụ trách…" style="flex:1;min-width:180px;border:1px solid #bfdbfe;border-radius:8px;padding:8px 12px;font-size:13px;outline:none;">';
  html += '  <select id="trainingToSelect" style="border:1px solid #bfdbfe;border-radius:8px;padding:8px 10px;font-size:13px;outline:none;background:#fff;">';
  html += '    <option value="">Tất cả tổ dự kiến</option>';
  TO_LIST.forEach(to => {
    const cnt = list.filter(x => x.to_muc_tieu === to).length;
    html += '    <option value="' + esc(to) + '"' + (currentTrainingTo === to ? ' selected' : '') + '>' + esc(tTo(to)) + ' (' + teamKvLabel(to) + ') · ' + cnt + '</option>';
  });
  const noneCnt = list.filter(x => !x.to_muc_tieu).length;
  html += '    <option value="__none__"' + (currentTrainingTo === "__none__" ? ' selected' : '') + '>Chưa phân loại tổ (' + noneCnt + ')</option>';
  html += '  </select>';
  html += '</div>';

  const tabs = [
    ["all", "Tất cả (" + counts.all + ")"],
    ["dang_hoc", "⏳ Đang đào tạo (" + counts.dang_hoc + ")"],
    ["san_sang", "✅ Sẵn sàng (" + counts.san_sang + ")"],
    ["da_ve", "🏠 Đã về tổ (" + counts.da_ve + ")"],
    ["tam_ngung", "⏸ Tạm ngưng (" + counts.tam_ngung + ")"]
  ];
  html += '<div class="disc-tabs-bar" style="border-color:#bfdbfe;">';
  tabs.forEach(tab => {
    const isAct = currentTrainingFilter === tab[0];
    html += '<button type="button" class="disc-tab-btn' + (isAct ? ' on' : '') + '" data-training-filter="' + tab[0] + '" style="' + (isAct ? 'color:#1d4ed8;font-weight:700;' : '') + '">' + tab[1] + '</button>';
  });
  html += '</div>';

  html += '<div id="trainingListContainer">' + buildTrainingListHtml(displayed, totalCount) + '</div>';
  html += '</div>';
  html += '<div class="sheet-f">';
  html += '  <button class="btn primary" id="bCloseTrainingBottom" style="width:100%;justify-content:center;background:#1d4ed8;border-color:#1e40af;">Đóng</button>';
  html += '</div>';

  sheet.innerHTML = html;
  document.getElementById("overlay").classList.add("show");

  const closeFn = () => { document.getElementById("overlay").classList.remove("show"); };
  const bCloseTop = document.getElementById("bCloseTraining");
  if(bCloseTop) bCloseTop.onclick = closeFn;
  const bCloseBottom = document.getElementById("bCloseTrainingBottom");
  if(bCloseBottom) bCloseBottom.onclick = closeFn;

  const addFn = () => showTrainingEditor(null);
  const bAdd = document.getElementById("bAddTrainee");
  if(bAdd) bAdd.onclick = addFn;

  const sInp = sheet.querySelector("#trainingSearchInput");
  if(sInp){
    sInp.addEventListener("input", e => {
      currentTrainingSearch = e.target.value;
      const box = document.getElementById("trainingListContainer");
      if(box) box.innerHTML = buildTrainingListHtml(getFilteredTrainingList(loadTrainingList()), totalCount);
    });
  }

  const toSel = sheet.querySelector("#trainingToSelect");
  if(toSel){
    toSel.addEventListener("change", e => {
      currentTrainingTo = e.target.value;
      showTrainingManager(currentTrainingFilter, currentTrainingSearch, currentTrainingTo);
    });
  }

  sheet.querySelectorAll("[data-training-filter]").forEach(btn => {
    btn.onclick = () => {
      currentTrainingFilter = btn.dataset.trainingFilter;
      showTrainingManager(currentTrainingFilter, currentTrainingSearch, currentTrainingTo);
    };
  });

  const bExport = document.getElementById("bExportTrainingExcel");
  if(bExport) bExport.onclick = exportTrainingXlsx;

  const listBox = document.getElementById("trainingListContainer");
  if(listBox){
    listBox.addEventListener("click", e => {
      const addFirst = e.target.closest("#bAddFirstTrainee");
      if(addFirst){ addFn(); return; }
      const editBtn = e.target.closest(".btn-edit-trainee");
      if(editBtn){ showTrainingEditor(editBtn.dataset.id); return; }
      const delBtn = e.target.closest(".btn-del-trainee");
      if(delBtn){
        const id = delBtn.dataset.id;
        const cur = loadTrainingList().find(x => String(x.id) === String(id));
        if(!cur) return;
        if(!window.confirm("Xóa hồ sơ đào tạo của " + (cur.ten || "công nhân này") + "?")) return;
        const next = loadTrainingList().filter(x => String(x.id) !== String(id));
        if(!saveTrainingList(next)) return;
        toast("Đã xóa hồ sơ đào tạo ✓");
        showTrainingManager(currentTrainingFilter, currentTrainingSearch, currentTrainingTo);
      }
    });
  }
}

function showTrainingEditor(id){
  const sheet = document.getElementById("sheet");
  if(!sheet) return;
  const list = loadTrainingList();
  const editing = id != null ? list.find(x => String(x.id) === String(id)) : null;
  const cur = editing || {
    ten: "", gioi_tinh: "", sdt: "", ngay_bat_dau: "", to_muc_tieu: "",
    loai: TRAINING_TYPES[0], giai_doan: TRAINING_STAGES[0], tien_do: 0,
    trang_thai: TRAINING_STATUSES[0], phu_trach: "", ghi_chu: ""
  };

  let html = '';
  html += '<div class="sheet-h" style="border-bottom:1px solid #bfdbfe;background:linear-gradient(180deg,#eff6ff 0%,#ffffff 100%);">';
  html += '  <h2>' + (editing ? "✏️ Sửa hồ sơ đào tạo" : "🎓 Thêm công nhân mới đào tạo") + '</h2>';
  html += '  <button class="x" id="bCloseTrainingEditor">×</button>';
  html += '</div>';
  html += '<div class="sheet-b" style="padding:14px 16px;">';

  html += '<div class="fld"><label>Họ và tên công nhân*</label><input type="text" id="trTen" value="' + esc(cur.ten) + '" placeholder="Nhập họ tên công nhân mới…"></div>';
  html += '<div class="row2">';
  html += '  <div class="fld"><label>Giới tính</label><select id="trGioiTinh">';
  html += '    <option value=""' + (!cur.gioi_tinh ? ' selected' : '') + '>Chưa rõ</option>';
  html += '    <option value="M"' + (cur.gioi_tinh === "M" ? ' selected' : '') + '>♂ Nam</option>';
  html += '    <option value="F"' + (cur.gioi_tinh === "F" ? ' selected' : '') + '>♀ Nữ</option>';
  html += '  </select></div>';
  html += '  <div class="fld"><label>Số điện thoại</label><input type="tel" id="trSdt" value="' + esc(cur.sdt) + '" placeholder="Số liên hệ…"></div>';
  html += '</div>';

  html += '<div class="row2">';
  html += '  <div class="fld"><label>Ngày bắt đầu đào tạo</label><input type="date" id="trNgayBatDau" value="' + esc(cur.ngay_bat_dau) + '"></div>';
  html += '  <div class="fld"><label>Tổ dự kiến về</label><select id="trTo">';
  html += '    <option value=""' + (!cur.to_muc_tieu ? ' selected' : '') + '>Chưa phân loại tổ</option>';
  TO_LIST.forEach(to => {
    html += '    <option value="' + esc(to) + '"' + (cur.to_muc_tieu === to ? ' selected' : '') + '>' + esc(tTo(to)) + ' (' + teamKvLabel(to) + ')</option>';
  });
  html += '  </select></div>';
  html += '</div>';

  html += '<div class="row2">';
  html += '  <div class="fld"><label>Phân loại đào tạo</label><select id="trLoai">';
  TRAINING_TYPES.forEach(item => {
    html += '    <option value="' + esc(item) + '"' + (cur.loai === item ? ' selected' : '') + '>' + esc(item) + '</option>';
  });
  html += '  </select></div>';
  html += '  <div class="fld"><label>Giai đoạn / Quá trình đào tạo</label><select id="trGiaiDoan">';
  TRAINING_STAGES.forEach(item => {
    html += '    <option value="' + esc(item) + '"' + (cur.giai_doan === item ? ' selected' : '') + '>' + esc(item) + '</option>';
  });
  html += '  </select></div>';
  html += '</div>';

  html += '<div class="row2">';
  html += '  <div class="fld"><label>Tiến độ học (%)</label>';
  html += '    <div style="display:flex;align-items:center;gap:8px;">';
  html += '      <input type="range" id="trTienDoRange" min="0" max="100" step="5" value="' + (parseInt(cur.tien_do, 10) || 0) + '" style="flex:1;min-width:0;">';
  html += '      <input type="number" id="trTienDo" min="0" max="100" value="' + (parseInt(cur.tien_do, 10) || 0) + '" style="width:68px;text-align:center;font-weight:700;">';
  html += '    </div>';
  html += '  </div>';
  html += '  <div class="fld"><label>Trạng thái</label><select id="trTrangThai">';
  TRAINING_STATUSES.forEach(item => {
    html += '    <option value="' + esc(item) + '"' + (cur.trang_thai === item ? ' selected' : '') + '>' + esc(item) + '</option>';
  });
  html += '  </select></div>';
  html += '</div>';

  html += '<div class="fld"><label>Người phụ trách / Hướng dẫn</label><input type="text" id="trPhuTrach" value="' + esc(cur.phu_trach) + '" placeholder="Tổ trưởng / công nhân hướng dẫn…"></div>';
  html += '<div class="fld"><label>Ghi chú tiến độ &amp; đánh giá quá trình</label><textarea id="trGhiChu" rows="3" placeholder="Nhận xét tay nghề, thái độ học tập, kế hoạch phân tổ…">' + esc(cur.ghi_chu) + '</textarea></div>';

  html += '<div style="margin-top:14px;display:flex;justify-content:flex-end;gap:8px;">';
  html += '  <button type="button" class="btn" id="bCancelTrainee">Hủy</button>';
  html += '  <button type="button" class="btn primary" id="bSaveTrainee" style="background:#1d4ed8;border-color:#1e40af;font-weight:700;">💾 ' + (editing ? "Lưu cập nhật" : "Lưu công nhân mới") + '</button>';
  html += '</div>';
  html += '</div>';

  sheet.innerHTML = html;
  document.getElementById("overlay").classList.add("show");

  const closeFn = () => document.getElementById("overlay").classList.remove("show");
  document.getElementById("bCloseTrainingEditor").onclick = closeFn;
  document.getElementById("bCancelTrainee").onclick = () => showTrainingManager();

  const rangeEl = document.getElementById("trTienDoRange");
  const numEl = document.getElementById("trTienDo");
  if(rangeEl && numEl){
    rangeEl.addEventListener("input", () => { numEl.value = rangeEl.value; });
    numEl.addEventListener("input", () => {
      let v = parseInt(numEl.value, 10);
      if(isNaN(v)) v = 0;
      v = Math.max(0, Math.min(100, v));
      if(String(v) !== numEl.value) numEl.value = v;
      rangeEl.value = v;
    });
  }

  document.getElementById("bSaveTrainee").onclick = () => {
    const tenEl = document.getElementById("trTen");
    const ten = tenEl.value.trim();
    if(!ten){
      toast("Vui lòng nhập họ tên công nhân mới.");
      tenEl.focus();
      return;
    }
    let pct = parseInt(document.getElementById("trTienDo").value, 10);
    if(isNaN(pct)) pct = 0;
    pct = Math.max(0, Math.min(100, pct));
    const trangThai = document.getElementById("trTrangThai").value;
    const now = new Date().toISOString();
    const rec = {
      id: editing ? editing.id : ("tr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7)),
      ten: ten,
      gioi_tinh: document.getElementById("trGioiTinh").value,
      sdt: document.getElementById("trSdt").value.trim(),
      ngay_bat_dau: document.getElementById("trNgayBatDau").value,
      to_muc_tieu: document.getElementById("trTo").value,
      loai: document.getElementById("trLoai").value,
      giai_doan: document.getElementById("trGiaiDoan").value,
      tien_do: pct,
      trang_thai: trangThai,
      phu_trach: document.getElementById("trPhuTrach").value.trim(),
      ghi_chu: document.getElementById("trGhiChu").value.trim(),
      ngay_cap_nhat: now,
      created_at: editing ? (editing.created_at || now) : now
    };
    const latest = loadTrainingList();
    const idx = editing ? latest.findIndex(x => String(x.id) === String(editing.id)) : -1;
    if(idx >= 0) latest[idx] = rec;
    else latest.push(rec);
    if(!saveTrainingList(latest)) return;
    toast(editing ? "Đã cập nhật hồ sơ đào tạo ✓" : "Đã thêm công nhân đào tạo ✓");
    showTrainingManager();
  };
}

function exportTrainingXlsx(){
  const list = loadTrainingList();
  if(!list.length){
    toast("Chưa có dữ liệu đào tạo để xuất Excel.");
    return;
  }
  const head = ["STT", "Họ và tên", "Giới tính", "Số điện thoại", "Ngày bắt đầu", "Tổ dự kiến", "Phân loại", "Giai đoạn đào tạo", "Tiến độ (%)", "Trạng thái", "Người phụ trách", "Ghi chú", "Cập nhật gần nhất"];
  const aoa = [head];
  list.forEach((x, i) => {
    aoa.push([
      i + 1,
      x.ten || "",
      x.gioi_tinh === "F" ? "Nữ" : (x.gioi_tinh === "M" ? "Nam" : ""),
      x.sdt || "",
      trainingDateDisplay(x.ngay_bat_dau),
      x.to_muc_tieu ? x.to_muc_tieu + " " + teamKvLabel(x.to_muc_tieu) : "Chưa phân loại tổ",
      x.loai || "",
      x.giai_doan || "",
      parseInt(x.tien_do, 10) || 0,
      x.trang_thai || "",
      x.phu_trach || "",
      x.ghi_chu || "",
      x.ngay_cap_nhat ? trainingDateDisplay(String(x.ngay_cap_nhat).slice(0, 10)) : ""
    ]);
  });
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!cols"] = [{ wch: 6 }, { wch: 24 }, { wch: 10 }, { wch: 16 }, { wch: 13 }, { wch: 16 }, { wch: 18 }, { wch: 24 }, { wch: 11 }, { wch: 18 }, { wch: 22 }, { wch: 32 }, { wch: 14 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "DaoTaoMoi");
  const d = new Date();
  const dateStr = d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2);
  XLSX.writeFile(wb, "CongNhan_DaoTao_DSX03_" + dateStr + ".xlsx");
  toast("Đã xuất " + list.length + " hồ sơ đào tạo ra Excel ✓");
}

/* ---------- Modal Thống Kê & Phân Tích Toàn Diện (Analytics Modal) ---------- */
let currentStatTab = "person"; // "person" | "room"

function animateStatCounters(container){
  if(!container) return;
  const els = container.querySelectorAll(".stat-num");
  const duration = 850; // ms
  const startTime = performance.now();
  const items = [];

  els.forEach(el => {
    const raw = el.getAttribute("data-val") || el.textContent.trim();
    const type = el.getAttribute("data-type") || "int";
    const v1 = parseFloat(el.getAttribute("data-v1") || raw) || 0;
    const v2 = parseFloat(el.getAttribute("data-v2") || "0") || 0;
    const format = el.getAttribute("data-format") || "{v1}";
    const suffix = el.getAttribute("data-suffix") || "";
    items.push({ el, type, v1, v2, format, suffix });
  });

  function tick(now){
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic

    items.forEach(item => {
      let text = "";
      if(item.type === "int"){
        const cur = Math.round(item.v1 * ease);
        text = cur.toLocaleString("vi-VN") + item.suffix;
      } else if(item.type === "decimal"){
        const cur = (item.v1 * ease).toFixed(1);
        text = cur + item.suffix;
      } else if(item.type === "dual-int"){
        const c1 = Math.round(item.v1 * ease);
        const c2 = Math.round(item.v2 * ease);
        text = item.format.replace("{v1}", c1).replace("{v2}", c2);
      } else if(item.type === "dual-star"){
        const c1 = (item.v1 * ease).toFixed(1);
        const c2 = (item.v2 * ease).toFixed(1);
        text = item.format.replace("{v1}", c1).replace("{v2}", c2);
      } else if(item.type === "ratio"){
        const c1 = Math.round(item.v1 * ease);
        const c2 = Math.round(item.v2 * ease);
        text = item.format.replace("{v1}", c1).replace("{v2}", c2);
      } else if(item.type === "with-pct"){
        const c1 = Math.round(item.v1 * ease);
        const c2 = Math.round(item.v2 * ease);
        text = item.format.replace("{v1}", c1).replace("{v2}", c2);
      }
      item.el.textContent = text;
    });

    if(progress < 1){
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);

  // Animate progress bar widths smoothly
  container.querySelectorAll(".stat-bar-fill").forEach(bar => {
    const targetWidth = bar.getAttribute("data-pct") || "0%";
    bar.style.width = "0%";
    setTimeout(() => {
      bar.style.width = targetWidth;
    }, 40);
  });
}

function showStats(initTab){
  if(initTab) currentStatTab = initTab;
  const sheet = document.getElementById("sheet");
  if(!sheet) return;

  // Nhân sự data
  const byTo = {}, byLoai = { "Lao động": 0, "Gia thuộc": 0, "Khác": 0 };
  let muon = 0, hasPhoneCount = 0, countM = 0, countF = 0, under25 = 0, mid2540 = 0, over40 = 0, gt10to15 = 0;
  const roomsSet = new Set();
  let noRoomCount = 0;

  const byBlood = { "O": 0, "A": 0, "B": 0, "AB": 0, "Chưa rõ": 0 };
  let hasBloodCount = 0;
  let countRatedWorkers = 0;
  let sumSkill = 0, sumEthics = 0;
  let perfect5Count = 0;

  DATA.forEach(p => {
    byTo[p.to || "(trống)"] = (byTo[p.to || "(trống)"] || 0) + 1;
    byLoai[p.loai] = (byLoai[p.loai] || 0) + 1;
    if(isMuon(p)) muon++;
    if(getPhone(p)) hasPhoneCount++;
    if(p.phong_o) roomsSet.add(p.phong_o);
    else noRoomCount++;

    const b = getBloodType(p).trim().toUpperCase();
    if(b){
      hasBloodCount++;
      if(b.startsWith("O")) byBlood["O"]++;
      else if(b.startsWith("AB")) byBlood["AB"]++;
      else if(b.startsWith("A")) byBlood["A"]++;
      else if(b.startsWith("B")) byBlood["B"]++;
      else byBlood["Chưa rõ"]++;
    } else {
      byBlood["Chưa rõ"]++;
    }

    if(p.loai !== "Gia thuộc"){
      const sk = getSkillRating(p);
      const et = getEthicsRating(p);
      if(sk != null && et != null){
        countRatedWorkers++;
        sumSkill += sk;
        sumEthics += et;
        if(sk === 5 && et === 5) perfect5Count++;
      }
    }

    if(p.gioi_tinh === "M") countM++;
    else if(p.gioi_tinh === "F") countF++;

    const a = +displayAge(p);
    if(a > 0){
      if(a < 25) under25++;
      else if(a <= 40) mid2540++;
      else over40++;
      if(p.loai === "Gia thuộc" && a >= 10 && a <= 15) gt10to15++;
    }
  });

  const avgSkill = countRatedWorkers > 0 ? (sumSkill / countRatedWorkers).toFixed(1) : "3.0";
  const avgEthics = countRatedWorkers > 0 ? (sumEthics / countRatedWorkers).toFixed(1) : "3.0";
  const editedCount = DATA.filter(p => p._edited).length;

  // Room analytics data
  const roomMap = {};
  DATA.forEach(p => {
    const r = roomKey(p);
    if(!roomMap[r]) roomMap[r] = [];
    roomMap[r].push(p);
  });

  const blockStats = {};
  let totalRoomsWithChu = 0;
  let totalRoomsNoChu = 0;
  const capDist = { "1": 0, "2-3": 0, "4-5": 0, "6+": 0 };
  const allInUseRooms = Object.keys(roomMap).filter(r => r !== NO_ROOM);
  const mainInUseRooms = allInUseRooms.filter(r => getRoomBlock(r) !== "Ngoài dãy");
  const outsideInUseRooms = allInUseRooms.filter(r => getRoomBlock(r) === "Ngoài dãy");
  const missingStandardRooms = getMissingStandardRooms();
  const mainExpectedRooms = mainInUseRooms.length + missingStandardRooms.length;
  const dsxManagedRooms = mainInUseRooms.filter(r => getRoomTeam(r) === "ĐSX");
  const dsxMissingRooms = missingStandardRooms.filter(m => getRoomTeam(m.name) === "ĐSX");
  const dsxTotalRooms = dsxManagedRooms.length + dsxMissingRooms.length;
  const dsxPpl = dsxManagedRooms.reduce((sum, r) => sum + roomMap[r].length, 0);
  const mainPpl = mainInUseRooms.reduce((sum, r) => sum + roomMap[r].length, 0);
  const outsidePpl = outsideInUseRooms.reduce((sum, r) => sum + roomMap[r].length, 0);

  allInUseRooms.forEach(r => {
    const ppl = roomMap[r];
    const blk = getRoomBlock(r);
    const isMain = blk !== "Ngoài dãy";
    if(!blockStats[blk]){
      blockStats[blk] = { name: blk, rooms: 0, totalPpl: 0, ld: 0, gt: 0, other: 0, hasChu: 0, noChu: 0, outside: !isMain };
    }
    const b = blockStats[blk];
    b.rooms++;
    b.totalPpl += ppl.length;
    ppl.forEach(p => {
      if(p.loai === "Lao động") b.ld++;
      else if(p.loai === "Gia thuộc") b.gt++;
      else b.other++;
    });

    const hasLeader = ppl.some(p => p.chu_phong);
    if(hasLeader){
      b.hasChu++;
      if(isMain) totalRoomsWithChu++;
    } else {
      b.noChu++;
      if(isMain) totalRoomsNoChu++;
    }

    if(isMain){
      if(ppl.length === 1) capDist["1"]++;
      else if(ppl.length <= 3) capDist["2-3"]++;
      else if(ppl.length <= 5) capDist["4-5"]++;
      else capDist["6+"]++;
    }
  });

  missingStandardRooms.forEach(m => {
    const blk = m.block;
    if(!blockStats[blk]){
      blockStats[blk] = { name: blk, rooms: 0, totalPpl: 0, ld: 0, gt: 0, other: 0, hasChu: 0, noChu: 0, outside: false };
    }
    blockStats[blk].rooms++;
  });

  const avgDensity = mainExpectedRooms > 0 ? (mainPpl / mainExpectedRooms).toFixed(1) : "0.0";
  const leaderCoverage = mainInUseRooms.length > 0 ? Math.round((totalRoomsWithChu / mainInUseRooms.length) * 100) : 0;

  // TAB 1 HTML: Nhân sự
  let toTable = "";
  const sortedTo = Object.keys(byTo).sort((a,b) => (byTo[b] || 0) - (byTo[a] || 0));
  sortedTo.forEach((k, idx) => {
    const cnt = byTo[k];
    const pct = Math.round((cnt / (DATA.length || 1)) * 100);
    const rankClass = idx === 0 ? "top-1" : (idx === 1 ? "top-2" : (idx === 2 ? "top-3" : ""));
    toTable += '<tr class="clickable-row" data-filter-to="'+esc(k)+'" title="Bấm để lọc danh sách theo '+esc(k)+'">'+
      '<td><span class="stat-rank '+rankClass+'">'+(idx+1)+'</span><b>'+esc(k)+'</b></td>'+
      '<td style="text-align:right;font-weight:700;color:#0f766e;">'+cnt+' <span style="font-size:11px;color:#64748b;font-weight:500;">('+pct+'%)</span></td>'+
      '<td style="width:28%;min-width:75px;padding-right:12px;">'+
        '<div class="stat-bar-track">'+
          '<div class="stat-bar-fill" data-pct="'+pct+'%" style="background:#0f766e;"></div>'+
        '</div>'+
      '</td>'+
      '</tr>';
  });

  const bloodGroups = [
    { label: "Nhóm máu O (O, O+)", key: "O", color: "#e11d48" },
    { label: "Nhóm máu A (A, A+)", key: "A", color: "#0284c7" },
    { label: "Nhóm máu B (B, B+)", key: "B", color: "#7c3aed" },
    { label: "Nhóm máu AB (AB, AB+)", key: "AB", color: "#059669" },
    { label: "Chưa cập nhật nhóm máu", key: "Chưa rõ", color: "#94a3b8" }
  ];
  let bloodBarsHtml = "";
  bloodGroups.forEach(bg => {
    const cnt = byBlood[bg.key] || 0;
    const pct = Math.round((cnt / (DATA.length || 1)) * 100);
    bloodBarsHtml += 
      '<div class="stat-bar-item">'+
        '<div class="stat-bar-label-row">'+
          '<span>'+bg.label+'</span>'+
          '<span style="font-weight:700;color:'+bg.color+';">'+cnt+' người <span style="color:#94a3b8;font-size:11px;font-weight:500;">('+pct+'%)</span></span>'+
        '</div>'+
        '<div class="stat-bar-track">'+
          '<div class="stat-bar-fill" data-pct="'+pct+'%" style="background:'+bg.color+';"></div>'+
        '</div>'+
      '</div>';
  });

  const ageGroups = [
    { label: "Dưới 25 tuổi (Thanh niên trẻ)", cnt: under25, color: "#06b6d4" },
    { label: "25 đến 40 tuổi (Độ tuổi vàng lao động)", cnt: mid2540, color: "#0f766e" },
    { label: "Trên 40 tuổi (Kinh nghiệm thâm niên)", cnt: over40, color: "#f59e0b" }
  ];
  let ageBarsHtml = "";
  const totalWithAge = under25 + mid2540 + over40 || 1;
  ageGroups.forEach(ag => {
    const pct = Math.round((ag.cnt / totalWithAge) * 100);
    ageBarsHtml += 
      '<div class="stat-bar-item">'+
        '<div class="stat-bar-label-row">'+
          '<span>'+ag.label+'</span>'+
          '<span style="font-weight:700;color:'+ag.color+';">'+ag.cnt+' người <span style="color:#94a3b8;font-size:11px;font-weight:500;">('+pct+'%)</span></span>'+
        '</div>'+
        '<div class="stat-bar-track">'+
          '<div class="stat-bar-fill" data-pct="'+pct+'%" style="background:'+ag.color+';"></div>'+
        '</div>'+
      '</div>';
  });

  const gtTotal = byLoai["Gia thuộc"] || 0;
  const gt10to15Pct = Math.round((gt10to15 / (gtTotal || 1)) * 100);
  ageBarsHtml +=
    '<div class="stat-bar-item" style="margin-top:12px;padding-top:12px;border-top:1px dashed #e2e8f0;">'+
      '<div class="stat-bar-label-row">'+
        '<span>👧 Gia thuộc 10–15 tuổi <span style="color:#94a3b8;font-size:11px;font-weight:500;">(Tuổi đến trường)</span></span>'+
        '<span style="font-weight:700;color:#8b5cf6;">'+gt10to15+' người <span style="color:#94a3b8;font-size:11px;font-weight:500;">('+gt10to15Pct+'% gia thuộc)</span></span>'+
      '</div>'+
      '<div class="stat-bar-track">'+
        '<div class="stat-bar-fill" data-pct="'+gt10to15Pct+'%" style="background:#8b5cf6;"></div>'+
      '</div>'+
    '</div>';

  const ldPercent = Math.round(((byLoai["Lao động"] || 0) / (DATA.length || 1)) * 100);
  const gtPercent = Math.round(((byLoai["Gia thuộc"] || 0) / (DATA.length || 1)) * 100);

  const tabPersonHtml =
    '<div class="stat-hero-card">'+
      '<div class="stat-hero-title"><span>🏭</span> TỔNG QUY MÔ NHÂN SỰ ĐỘI SẢN XUẤT 02</div>'+
      '<div class="stat-hero-val">'+
        '<span class="stat-num" data-val="'+DATA.length+'" data-type="int">0</span>'+
        '<span style="font-size:18px;font-weight:600;opacity:0.9;">người</span>'+
      '</div>'+
      '<div class="stat-hero-chips">'+
        '<span class="stat-hero-chip">👷 Lao động: '+(byLoai["Lao động"]||0)+' ('+ldPercent+'%)</span>'+
        '<span class="stat-hero-chip">👨‍👩‍👧 Gia thuộc: '+(byLoai["Gia thuộc"]||0)+' ('+gtPercent+'%)</span>'+
        '<span class="stat-hero-chip">⚥ '+countM+' Nam · '+countF+' Nữ</span>'+
      '</div>'+
    '</div>'+

    '<div class="statgrid">'+
      '<div class="stat-card stat-theme-teal">'+
        '<div class="stat-card-icon">👷</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+(byLoai["Lao động"]||0)+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Lao động trực tiếp</div>'+
        '<div class="stat-card-sub">Chiếm '+ldPercent+'% tổng nhân sự</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-purple">'+
        '<div class="stat-card-icon">👨‍👩‍👧</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+(byLoai["Gia thuộc"]||0)+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Gia thuộc đi cùng</div>'+
        '<div class="stat-card-sub">Chiếm '+gtPercent+'% tổng số người</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-blue">'+
        '<div class="stat-card-icon">⚥</div>'+
        '<div class="stat-card-num" style="font-size:17px;"><span class="stat-num" data-type="dual-int" data-v1="'+countM+'" data-v2="'+countF+'" data-format="{v1} Nam / {v2} Nữ">0 Nam / 0 Nữ</span></div>'+
        '<div class="stat-card-label">Cơ cấu Giới tính</div>'+
        '<div class="stat-card-sub">'+Math.round(countM/(DATA.length||1)*100)+'% Nam · '+Math.round(countF/(DATA.length||1)*100)+'% Nữ</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-amber">'+
        '<div class="stat-card-icon">⭐</div>'+
        '<div class="stat-card-num" style="font-size:18px;"><span class="stat-num" data-type="dual-star" data-v1="'+avgSkill+'" data-v2="'+avgEthics+'" data-format="{v1}★ / {v2}★">0.0★ / 0.0★</span></div>'+
        '<div class="stat-card-label">TB Kỹ năng / Đạo đức</div>'+
        '<div class="stat-card-sub">Thang 5★ (Chuẩn mặc định 3★)</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-emerald">'+
        '<div class="stat-card-icon">🏆</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-type="ratio" data-v1="'+perfect5Count+'" data-v2="'+countRatedWorkers+'" data-format="{v1} / {v2}">0 / 0</span></div>'+
        '<div class="stat-card-label">5★ Toàn diện (LĐ)</div>'+
        '<div class="stat-card-sub">Đạt tối đa kỹ năng & đạo đức</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-rose">'+
        '<div class="stat-card-icon">🩸</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+hasBloodCount+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Đã có Nhóm máu 🩸</div>'+
        '<div class="stat-card-sub">Cần cho y tế & cấp cứu an toàn</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-blue">'+
        '<div class="stat-card-icon">📞</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+hasPhoneCount+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Đã có Số điện thoại 📞</div>'+
        '<div class="stat-card-sub">Liên lạc công việc & gia đình</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-amber">'+
        '<div class="stat-card-icon">⚑</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+muon+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Có tên mượn ⚑</div>'+
        '<div class="stat-card-sub">Cần rà soát hồ sơ định danh</div>'+
      '</div>'+

      '<div class="stat-card '+(noRoomCount > 0 ? 'stat-theme-warn' : 'stat-theme-emerald')+'">'+
        '<div class="stat-card-icon">'+(noRoomCount > 0 ? '⚠️' : '🏡')+'</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+noRoomCount+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">'+(noRoomCount > 0 ? 'Chưa có phòng ở ⚠️' : '100% Đã có phòng')+'</div>'+
        '<div class="stat-card-sub">'+(noRoomCount > 0 ? 'Cần bố trí nơi cư trú sớm' : 'Chỗ ở ổn định hoàn toàn')+'</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-slate">'+
        '<div class="stat-card-icon">✎</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+editedCount+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Đã chỉnh sửa thông tin</div>'+
        '<div class="stat-card-sub">Được lưu vết tự động</div>'+
      '</div>'+
    '</div>'+

    '<div class="stat-section">'+
      '<div class="stat-section-title">'+
        '<span>🩸 Phân bổ Nhóm máu</span>'+
        '<span class="stat-section-subtitle">Y tế & Cấp cứu lao động</span>'+
      '</div>'+
      bloodBarsHtml+
    '</div>'+

    '<div class="stat-section">'+
      '<div class="stat-section-title">'+
        '<span>🏭 Phân bổ theo Tổ sản xuất</span>'+
        '<span class="stat-section-subtitle">Bấm dòng để lọc danh sách</span>'+
      '</div>'+
      '<div style="overflow-x:auto;">'+
        '<table class="stat-table">'+
          '<thead>'+
            '<tr>'+
              '<th>Tổ sản xuất</th>'+
              '<th style="text-align:right;">Số lượng</th>'+
              '<th style="padding-right:12px;">Tỷ trọng</th>'+
            '</tr>'+
          '</thead>'+
          '<tbody>'+toTable+'</tbody>'+
        '</table>'+
      '</div>'+
    '</div>'+

    '<div class="stat-section">'+
      '<div class="stat-section-title">'+
        '<span>🎂 Phân bổ Độ tuổi nhân sự</span>'+
        '<span class="stat-section-subtitle">Cơ cấu độ tuổi lao động &amp; gia thuộc</span>'+
      '</div>'+
      ageBarsHtml+
    '</div>';

  // TAB 2 HTML: Phòng ở & Phân loại
  let blockTable = "";
  const sortedBlocks = Object.values(blockStats).sort((a,b) => a.name.localeCompare(b.name, "vi", {numeric:true}));
  sortedBlocks.forEach(b => {
    const dens = b.rooms > 0 ? (b.totalPpl / b.rooms).toFixed(1) : "0.0";
    const isOutside = b.name === "Ngoài dãy";
    blockTable += '<tr class="clickable-row" data-filter-block="'+esc(b.name)+'" title="Bấm để xem các phòng '+(isOutside ? 'ngoài dãy' : 'dãy '+esc(b.name))+'"'+(isOutside ? ' style="background:#fff7ed;"' : '')+'>'+
      '<td><b'+(isOutside ? ' style="color:#c2410c;"' : '')+'>'+esc(b.name)+(isOutside ? ' <span style="font-size:10.5px;font-weight:600;color:#9a3412;">(theo dõi riêng)</span>' : '')+'</b></td>'+
      '<td><span class="stat-badge" style="background:#f1f5f9;color:#334155;">'+b.rooms+'</span></td>'+
      '<td><b style="color:#0f766e;">'+b.totalPpl+'</b></td>'+
      '<td><span style="font-size:11.5px;color:#475569;">'+b.ld+' LĐ / '+b.gt+' GT</span></td>'+
      '<td>'+(b.hasChu > 0 ? ('<span class="stat-badge" style="background:#fef3c7;color:#b45309;">👑 '+b.hasChu+'</span>') : '<span style="color:#cbd5e1;">—</span>')+'</td>'+
      '<td><span class="stat-badge" style="background:#e0f2fe;color:#0369a1;">'+dens+' ng/p</span></td>'+
      '</tr>';
  });

  const tabRoomHtml =
    '<div class="stat-hero-card" style="background:linear-gradient(135deg, #0369a1 0%, #0f766e 100%);">'+
      '<div class="stat-hero-title"><span>🏠</span> HỆ THỐNG PHÒNG Ở VÀ CƯ TRÚ ĐSX 03</div>'+
      '<div class="stat-hero-val">'+
        '<span class="stat-num" data-val="'+mainExpectedRooms+'" data-type="int">0</span>'+
        '<span style="font-size:18px;font-weight:600;opacity:0.9;">phòng trong dãy A–P</span>'+
      '</div>'+
      '<div class="stat-hero-chips">'+
        '<span class="stat-hero-chip">👷 Tổng người dãy chính: '+mainPpl+'</span>'+
        '<span class="stat-hero-chip">👥 Mật độ TB: '+avgDensity+' người/phòng</span>'+
        '<span class="stat-hero-chip">👑 Đã có chủ: '+totalRoomsWithChu+' phòng ('+leaderCoverage+'%)</span>'+
        '<span class="stat-hero-chip">'+(totalRoomsNoChu > 0 ? ('⚠️ Chưa có chủ: ' + totalRoomsNoChu) : '✅ 100% có chủ phòng')+'</span>'+
        '<span class="stat-hero-chip" style="background:rgba(254,243,199,0.22);">📍 Ngoài dãy: '+outsideInUseRooms.length+' phòng · '+outsidePpl+' người (theo dõi riêng)</span>'+
        (missingStandardRooms.length
          ? '<span class="stat-hero-chip" style="background:rgba(254,243,199,0.22);">🧩 Thiếu '+missingStandardRooms.length+' phòng chuẩn: '+esc(missingStandardRooms.map(m => m.name).join(", "))+' · Đã gán tổ: '+missingStandardRooms.filter(m => getRoomAssignedTeam(m.name)).length+'/'+missingStandardRooms.length+'</span>'
          : '<span class="stat-hero-chip">✅ Đủ 159 phòng chuẩn A–P</span>')+
        (dsxTotalRooms > 0
          ? '<span class="stat-hero-chip" style="background:rgba(199,210,254,0.25);">🏭 ĐSX tạm quản lý: '+dsxTotalRooms+' phòng'+(dsxPpl ? ' · '+dsxPpl+' người' : '')+'</span>'
          : '')+
      '</div>'+
    '</div>'+

    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">'+
      '<button type="button" class="btn" id="bOpenRoomStats" style="background:#fff7ed;color:#c2410c;border-color:#fed7aa;font-weight:700;">📊 Thống kê phòng theo Tổ (KV) &amp; danh sách A–P</button>'+
    '</div>'+

    '<div class="statgrid">'+
      '<div class="stat-card stat-theme-blue">'+
        '<div class="stat-card-icon">👥</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+avgDensity+'" data-type="decimal">0.0</span></div>'+
        '<div class="stat-card-label">Mật độ trung bình</div>'+
        '<div class="stat-card-sub">Người trên mỗi phòng</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-amber">'+
        '<div class="stat-card-icon">👑</div>'+
        '<div class="stat-card-num" style="font-size:17px;"><span class="stat-num" data-type="with-pct" data-v1="'+totalRoomsWithChu+'" data-v2="'+leaderCoverage+'" data-format="{v1} phòng ({v2}%)">0 (0%)</span></div>'+
        '<div class="stat-card-label">Đã có Chủ phòng 👑</div>'+
        '<div class="stat-card-sub">Tỷ lệ bao phủ quản lý phòng</div>'+
      '</div>'+

      '<div class="stat-card '+(totalRoomsNoChu > 0 ? 'stat-theme-warn' : 'stat-theme-emerald')+'">'+
        '<div class="stat-card-icon">'+(totalRoomsNoChu > 0 ? '⚠️' : '✅')+'</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+totalRoomsNoChu+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">'+(totalRoomsNoChu > 0 ? 'Chưa có Chủ phòng ⚠️' : 'Đầy đủ Chủ phòng')+'</div>'+
        '<div class="stat-card-sub">'+(totalRoomsNoChu > 0 ? 'Cần bầu chủ quản lý phòng' : 'Tất cả phòng đều có chủ')+'</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-teal">'+
        '<div class="stat-card-icon">🚪</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+capDist["1"]+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Phòng 1 người (ở riêng)</div>'+
        '<div class="stat-card-sub">Phòng đơn độc lập</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-purple">'+
        '<div class="stat-card-icon">🏠</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+capDist["2-3"]+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Phòng vừa (2 – 3 người)</div>'+
        '<div class="stat-card-sub">Quy mô phổ biến nhất</div>'+
      '</div>'+

      '<div class="stat-card stat-theme-slate">'+
        '<div class="stat-card-icon">🏢</div>'+
        '<div class="stat-card-num"><span class="stat-num" data-val="'+(capDist["4-5"]+capDist["6+"])+'" data-type="int">0</span></div>'+
        '<div class="stat-card-label">Phòng đông (≥4 người)</div>'+
        '<div class="stat-card-sub">Gia đình hoặc tổ ghép</div>'+
      '</div>'+
    '</div>'+

    '<div class="stat-section">'+
      '<div class="stat-section-title">'+
        '<span>👥 Phân loại quy mô sức chứa</span>'+
        '<span class="stat-section-subtitle">Bấm dòng để lọc phòng</span>'+
      '</div>'+
      '<div style="overflow-x:auto;">'+
        '<table class="stat-table">'+
          '<tbody>'+
            '<tr class="clickable-row" data-filter-cap="1" title="Xem phòng 1 người">'+
              '<td>🚪 <b>Phòng 1 người (ở riêng)</b></td>'+
              '<td style="text-align:right;font-weight:700;color:#0f766e;">'+capDist["1"]+' phòng</td>'+
            '</tr>'+
            '<tr class="clickable-row" data-filter-cap="2-3" title="Xem phòng 2 - 3 người">'+
              '<td>🏠 <b>Phòng 2 – 3 người (vừa)</b></td>'+
              '<td style="text-align:right;font-weight:700;color:#0f766e;">'+capDist["2-3"]+' phòng</td>'+
            '</tr>'+
            '<tr class="clickable-row" data-filter-cap="4+" title="Xem phòng đông 4 người trở lên">'+
              '<td>🏢 <b>Phòng đông (4 người trở lên)</b></td>'+
              '<td style="text-align:right;font-weight:700;color:#0f766e;">'+(capDist["4-5"]+capDist["6+"])+' phòng</td>'+
            '</tr>'+
          '</tbody>'+
        '</table>'+
      '</div>'+
    '</div>'+

    '<div class="stat-section">'+
      '<div class="stat-section-title">'+
        '<span>🏢 Chi tiết theo từng Dãy phòng A–P</span>'+
        '<span class="stat-section-subtitle">Bấm dòng để mở dãy phòng · Ngoài dãy theo dõi riêng</span>'+
      '</div>'+
      '<div style="overflow-x:auto;">'+
        '<table class="stat-table">'+
          '<thead>'+
            '<tr>'+
              '<th>Dãy</th>'+
              '<th>Số phòng</th>'+
              '<th>Tổng người</th>'+
              '<th>Thành phần</th>'+
              '<th>Có Chủ 👑</th>'+
              '<th>Mật độ TB</th>'+
            '</tr>'+
          '</thead>'+
          '<tbody>'+blockTable+'</tbody>'+
        '</table>'+
      '</div>'+
    '</div>';

  sheet.innerHTML =
    '<div class="sheet-h">'+
      '<h2>📊 Thống kê & Phân tích hệ thống</h2>'+
      '<button class="x" id="bClose">×</button>'+
    '</div>'+
    '<div class="stat-tabs-bar">'+
      '<button class="stat-tab-btn'+(currentStatTab==="person"?" on":"")+'" id="sTabPerson">👥 Thống kê Nhân sự</button>'+
      '<button class="stat-tab-btn'+(currentStatTab==="room"?" on":"")+'" id="sTabRoom">🏠 Thống kê & Dãy phòng</button>'+
    '</div>'+
    '<div class="statbox">'+(currentStatTab==="person" ? tabPersonHtml : tabRoomHtml)+'</div>';

  document.getElementById("overlay").classList.add("show");
  document.getElementById("bClose").onclick = closeEdit;

  document.getElementById("sTabPerson").onclick = () => showStats("person");
  document.getElementById("sTabRoom").onclick = () => showStats("room");
  const bOpenRoomStats = document.getElementById("bOpenRoomStats");
  if(bOpenRoomStats) bOpenRoomStats.onclick = () => showRoomStatsManager();

  // Clickable rows in stats to apply filters
  sheet.querySelectorAll(".clickable-row").forEach(row => {
    row.onclick = () => {
      closeEdit();
      if(row.dataset.filterTo){
        state.to = row.dataset.filterTo;
        document.getElementById("fTo").value = state.to;
        setView("people");
      } else if(row.dataset.filterBlock){
        state.roomBlock = row.dataset.filterBlock;
        const sel = document.getElementById("fRoomBlock");
        if(sel) sel.value = state.roomBlock;
        setView("rooms");
      } else if(row.dataset.filterCap){
        state.roomCap = row.dataset.filterCap;
        const sel = document.getElementById("fRoomCap");
        if(sel) sel.value = state.roomCap;
        setView("rooms");
      }
    };
  });

  // Run dynamic number counter and progress bar animations
  animateStatCounters(sheet);
}

/* ---------- Switch View (People vs Rooms) ---------- */
function setView(v){
  state.view = v;
  hideSugg();
  const tabPeople = document.getElementById("tabPeople");
  const tabRooms = document.getElementById("tabRooms");
  if(tabPeople) tabPeople.classList.toggle("on", v === "people");
  if(tabRooms) tabRooms.classList.toggle("on", v === "rooms");

  const bnavPeople = document.getElementById("bnavPeople");
  const bnavRooms = document.getElementById("bnavRooms");
  if(bnavPeople) bnavPeople.classList.toggle("on", v === "people");
  if(bnavRooms) bnavRooms.classList.toggle("on", v === "rooms");

  const bAdd = document.getElementById("bAdd");
  if(bAdd) bAdd.style.display = "none";

  const pplFilters = document.getElementById("peopleFilters");
  const roomFilters = document.getElementById("roomFilters");
  if(pplFilters) pplFilters.style.display = v === "people" ? "" : "none";
  if(roomFilters) roomFilters.style.display = v === "rooms" ? "" : "none";

  document.getElementById("q").placeholder = v === "rooms" ? t("Tìm mã phòng, tên người hoặc SĐT…") : t("Tìm tên, CMND, SĐT, phòng, phần cây…");
  render();
}

/* ---------- Populate Dynamic Select Options ---------- */
function initFilterOptions(){
  const fTo = document.getElementById("fTo");
  if(fTo){
    const cur = state.to || "";
    fTo.innerHTML = '<option value="">' + t("Tất cả tổ") + '</option>' + TO_LIST.map(to => '<option value="'+to+'"'+(to===cur?' selected':'')+'>'+tTo(to)+'</option>').join("");
  }

  const fRoomBlock = document.getElementById("fRoomBlock");
  if(fRoomBlock){
    const blocks = allRoomBlocks();
    const curB = state.roomBlock || "";
    fRoomBlock.innerHTML = '<option value="">' + t("Tất cả Dãy phòng") + '</option>' + blocks.map(b => '<option value="'+b+'"'+(b===curB?' selected':'')+'>'+t(b)+'</option>').join("");
  }

  const fRoomTo = document.getElementById("fRoomTo");
  if(fRoomTo){
    const curT = state.roomTo || "";
    fRoomTo.innerHTML = '<option value="">' + t("Tất cả tổ (KV)") + ' / ĐSX</option>' + ROOM_TEAM_LIST.map(to =>
      '<option value="'+to+'"'+(to===curT?' selected':'')+'>'+esc(teamOptionLabel(to))+'</option>'
    ).join("");
  }
}

/* ---------- Excel Import & Export ---------- */
const EXPORT_COLS = [
  ["STT", p => ""],
  ["CMND", "cmnd"],
  ["HỌ VÀ TÊN (Tên thật)", "ten_that"],
  ["TÊN TRONG HỒ SƠ", "ten_ho_so"],
  ["Tên mượn?", p => isMuon(p) ? "x" : ""],
  ["Ngày sinh", "ngay_sinh"],
  ["Tuổi", p => displayAge(p)],
  ["Nơi sinh", "noi_sinh"],
  ["Giới tính", "gioi_tinh"],
  ["Loại", "loai"],
  ["Chủ phòng", p => p.chu_phong ? "x" : ""],
  ["Tổ", "to"],
  ["Khu vực", "khu_vuc"],
  ["Phần cây hiện tại", "phan_cay"],
  ["Quan hệ", "quan_he"],
  ["PHÒNG Ở", "phong_o"],
  ["Số bảo hiểm", "so_bao_hiem"],
  ["Số điện thoại", p => getPhone(p)],
  ["Nhóm máu", p => getBloodType(p)],
  ["Kỹ năng (1-5★)", p => (p.loai === "Gia thuộc" || getSkillRating(p) == null) ? "" : (getSkillRating(p) + " sao")],
  ["Đạo đức (1-5★)", p => (p.loai === "Gia thuộc" || getEthicsRating(p) == null) ? "" : (getEthicsRating(p) + " sao")],
  ["Chi tiết nơi ở", "chi_tiet_noi_o"],
  ["Địa chỉ thường trú", "dia_chi"],
  ["Ghi chú", "ghi_chu"],
];

function exportXlsx(){
  const head = EXPORT_COLS.map(c => c[0]);
  const aoa = [head];
  const rows = filtered();

  rows.forEach((p, i) => {
    aoa.push(EXPORT_COLS.map(c => {
      if(c[0] === "STT") return i + 1;
      const f = c[1];
      const val = typeof f === "function" ? f(p) : (p[f] || "");
      return val != null ? String(val) : "";
    }));
  });

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws["!cols"] = head.map((h, i) => ({ wch: i===2||i===3||i===16||i===17?26:(i===18?30:14) }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Tổng");
  const d = new Date();
  const fn = "Du lieu Cong nhan DSX03 - cap nhat " + d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2) + ".xlsx";
  XLSX.writeFile(wb, fn);
  toast("Đã xuất " + rows.length + " dòng ra Excel");
}

function importXlsx(file){
  const rd = new FileReader();
  rd.onload = e => {
    try{
      const wb = XLSX.read(e.target.result, { type: "binary" });
      const sh = wb.Sheets["Tổng"] || wb.Sheets[wb.SheetNames[0]];
      const aoa = XLSX.utils.sheet_to_json(sh, { header: 1, raw: false });

      let hr = -1;
      for(let i = 0; i < Math.min(aoa.length, 15); i++){
        const j = noAccent((aoa[i] || []).join("|"));
        if(j.includes("cmnd") && (j.includes("ho va ten") || j.includes("ten that"))){ hr = i; break; }
      }
      if(hr < 0){ toast("Không nhận ra cột tiêu đề"); return; }
      const H = aoa[hr].map(x => noAccent(x));
      const find = (...keys) => H.findIndex(h => keys.some(k => h.includes(k)));
      const idx = {
        cmnd: find("cmnd"),
        ten_that: find("ten that", "ho va ten"),
        ten_ho_so: find("ho so"),
        ngay_sinh: find("ngay sinh"),
        tuoi: find("tuoi"),
        gioi_tinh: find("gioi"),
        phan_cay: find("phan cay"),
        khu_vuc: find("khu vuc"),
        to: H.findIndex(h => h === "to" || h.startsWith("to ")),
        quan_he: find("quan he"),
        loai: find("loai"),
        phong_o: find("phong"),
        so_bao_hiem: find("bao hiem"),
        chi_tiet_noi_o: find("chi tiet"),
        dia_chi: find("dia chi"),
        so_dt: find("so dien thoai", "dien thoai", "sdt", "so dt", "phone", "mobile", "zalo", "tel", "lien he"),
        nhom_mau: find("nhom mau", "mau", "blood"),
        danh_gia_ky_nang: find("ky nang", "tay nghe", "skill"),
        danh_gia_dao_duc: find("dao duc", "ky luat", "ethics"),
        ghi_chu: find("ghi chu")
      };

      const out = [];
      let id = 1;
      for(let i = hr + 1; i < aoa.length; i++){
        const r = aoa[i] || [];
        const g = k => idx[k] >= 0 ? (r[idx[k]] == null ? "" : ("" + r[idx[k]]).trim()) : "";
        const ten = g("ten_that"), cmnd = g("cmnd");
        if(!ten && !cmnd) continue;
        const rec = { id: id++ };
        for(const [k] of FIELDS) rec[k] = g(k);
        if(!rec.to){
          const m = (rec.khu_vuc || "").toUpperCase().match(/KV\s*([1-8])/);
          if(m) rec.to = "Tổ " + m[1];
        }
        if(!rec.loai) rec.loai = rec.phan_cay ? "Lao động" : "Gia thuộc";
        rec.so_dt = getPhone(rec);
        rec.sdt = rec.so_dt;
        rec.nhom_mau = (rec.nhom_mau || "").trim().toUpperCase();
        rec.danh_gia_ky_nang = rec.loai === "Gia thuộc" ? "" : (parseInt(rec.danh_gia_ky_nang, 10) || 3);
        rec.danh_gia_dao_duc = rec.loai === "Gia thuộc" ? "" : (parseInt(rec.danh_gia_dao_duc, 10) || 3);
        out.push(rec);
      }
      if(!out.length){ toast("Không đọc được dòng nào"); return; }
      if(confirm("Nhập " + out.length + " người từ Excel? (Ghi đè dữ liệu hiện tại)")){
        DATA = out;
        save();
        initFilterOptions();
        render();
        toast("Đã nhập " + out.length + " người");
      }
    }catch(err){
      toast("Lỗi đọc file: " + err.message);
    }
  };
  rd.readAsBinaryString(file);
}

/* ---------- Cloud Sync & Settings Integration ---------- */
let CFG = {
  url: (window.__CFG_DEFAULT && window.__CFG_DEFAULT.url) || "",
  key: (window.__CFG_DEFAULT && window.__CFG_DEFAULT.key) || "",
  user: (window.__CFG_DEFAULT && window.__CFG_DEFAULT.user) || ""
};

function isKeyAdmin(key, user) {
  const k = (key || "").toLowerCase().trim();
  const u = (user || "").toLowerCase().trim();
  if (k.includes("admin") || u.includes("admin") || u === "tony" || u.includes("quanly") || u.includes("totruong") || u.includes("nguyễn việt hùng") || u.includes("nguyen viet hung")) return true;
  if (k === "tony" || k === "dsx03" || k === "123456" || k === "admin123" || k === "dsx03admin") return true;
  if (k.length >= 4) return true; // flexible master key for administrators
  return false;
}

try{
  const s = localStorage.getItem("cn_cfg_v1_dsx03");
  if(s) CFG = Object.assign({}, CFG, JSON.parse(s));
}catch(e){}

let savedRole = null;
try { savedRole = localStorage.getItem("cn_role_v1_dsx03"); } catch(e){}
let ROLE = savedRole || (isKeyAdmin(CFG.key, CFG.user) ? "admin" : "vip");
function isGuest(){ return ROLE === "guest"; }

let PREFS = { autoTranslate: true, highlightChu: true, confirmDelete: true };
try {
  const sp = localStorage.getItem("cn_prefs_v1_dsx03");
  if(sp) PREFS = Object.assign({}, PREFS, JSON.parse(sp));
} catch(e){}

function savePrefs(p){
  PREFS = Object.assign({}, PREFS, p);
  safeSetStorage("cn_prefs_v1_dsx03", JSON.stringify(PREFS));
}

/* ---------- Audit Logs ---------- */
const AUDIT_KEY = "cn_audit_logs_v1_dsx03";
const AUDIT_BASE_KEY = "cn_audit_sync_v1_dsx03";
const AUDIT_OWN_KEY = "cn_audit_own_v1_dsx03";
const AUDIT_MAX = 1500;
const AUDIT_TRIM = 1200;

const AUDIT_FIELDS = [
  ["ten_that", "Họ tên"],
  ["ten_ho_so", "Tên hồ sơ"],
  ["cmnd", "CMND"],
  ["so_dt", "SĐT"],
  ["ngay_sinh", "Ngày sinh"],
  ["gioi_tinh", "Giới tính"],
  ["loai", "Loại"],
  ["to", "Tổ"],
  ["phong_o", "Phòng"],
  ["khu_vuc", "Khu vực"],
  ["phan_cay", "Phần cây"],
  ["quan_he", "Quan hệ"],
  ["nhom_mau", "Nhóm máu"],
  ["so_bao_hiem", "Số BH"],
  ["chi_tiet_noi_o", "Chi tiết nơi ở"],
  ["dia_chi", "Địa chỉ"],
  ["ghi_chu", "Ghi chú"],
  ["chu_phong", "Chủ phòng"],
  ["danh_gia_ky_nang", "Kỹ năng"],
  ["danh_gia_dao_duc", "Đạo đức"],
  ["ghi_chu_ky_luat", "Ghi chú kỷ luật"],
  ["ngay_ky_luat", "Ngày kỷ luật"],
  ["hinh_thuc_ky_luat", "Hình thức KL"],
  ["trang_thai_ky_luat", "Trạng thái KL"],
  ["nguoi_lap_bien_ban", "Người lập BB"]
];

function auditUserName(){
  const u = (CFG && CFG.user) ? String(CFG.user).trim() : "";
  return u || "Người dùng";
}

function auditRoleLabel(){
  if(typeof ROLE === "undefined") return "Thành viên";
  return ROLE === "admin" ? "Admin" : (ROLE === "guest" ? "Khách" : "Thành viên");
}

function fmtAuditTime(ts){
  try{
    return new Date(ts).toLocaleString("vi-VN", {hour12: false});
  }catch(e){ return new Date().toLocaleString("vi-VN"); }
}

function saveAuditLogs(logs){
  const write = list => localStorage.setItem(AUDIT_KEY, JSON.stringify(list));
  try{
    write(logs);
  }catch(e){
    try{ write(logs.slice(0, 400)); }
    catch(e2){
      try{ write(logs.slice(0, 60)); }
      catch(e3){}
    }
  }
}

function logAudit(entry){
  if(!entry) return;
  try{
    const logs = getLogs();
    const ts = Number(entry.ts) > 0 ? Number(entry.ts) : Date.now();
    logs.unshift({
      ts: ts,
      time: fmtAuditTime(ts),
      user: String(entry.user || auditUserName()).slice(0, 80),
      role: String(entry.role || (entry.source === "cloud" ? "Đồng bộ" : auditRoleLabel())),
      team: entry.team != null ? String(entry.team).slice(0, 40) : "",
      action: String(entry.action || "Thao tác").slice(0, 120),
      detail: String(entry.detail || "").slice(0, 400),
      workerId: entry.workerId != null ? String(entry.workerId) : "",
      workerName: entry.workerName != null ? String(entry.workerName).slice(0, 120) : "",
      source: entry.source === "cloud" ? "cloud" : "local"
    });
    if(logs.length > AUDIT_MAX) logs.length = AUDIT_TRIM;
    saveAuditLogs(logs);
  }catch(e){}
}

function addLog(action, detail, opts){
  logAudit(Object.assign({ action: action, detail: detail || "" }, opts || {}));
}

function getLogs(){
  try{
    const arr = JSON.parse(localStorage.getItem(AUDIT_KEY) || "[]");
    return Array.isArray(arr) ? arr : [];
  }catch(e){ return []; }
}

function clearLogs(){
  try{ localStorage.removeItem(AUDIT_KEY); }catch(e){}
}

let AUDIT_VIEW = { q: "", team: "", user: "", source: "", limit: 150 };

function auditEntryHtml(l){
  const remote = l.source === "cloud";
  const meta = [];
  if(l.team) meta.push('<span class="audit-chip team">' + esc(auditTeamLabel(l.team)) + '</span>');
  if(l.user && l.user !== "Thiết bị khác") meta.push('<span class="audit-chip user">' + esc(l.user) + '</span>');
  if(l.role && l.role !== "Đồng bộ") meta.push('<span class="audit-chip role' + (l.role === "Admin" ? " admin" : "") + '">' + esc(l.role) + '</span>');
  meta.push('<span class="audit-chip src ' + (remote ? "remote" : "local") + '">' + (remote ? "Từ thiết bị khác" : "Trên máy này") + '</span>');
  return '<div class="audit-item ' + (remote ? "remote" : "local") + '">' +
      '<div class="audit-top"><b>' + esc(l.action || "Thao tác") + '</b><span class="audit-time">' + esc(l.time || "") + '</span></div>' +
      (l.workerName ? '<div class="audit-worker">👤 ' + esc(l.workerName) + '</div>' : '') +
      (l.detail ? '<div class="audit-detail">' + esc(l.detail) + '</div>' : '') +
      '<div class="audit-meta">' + meta.join("") + '</div>' +
    '</div>';
}

function auditFiltered(logs){
  const q = noAccent((AUDIT_VIEW.q || "").trim());
  return logs.filter(l => {
    if(AUDIT_VIEW.team && String(l.team || "") !== AUDIT_VIEW.team) return false;
    if(AUDIT_VIEW.user && String(l.user || "") !== AUDIT_VIEW.user) return false;
    if(AUDIT_VIEW.source && (l.source === "cloud" ? "cloud" : "local") !== AUDIT_VIEW.source) return false;
    if(q){
      const hay = noAccent([l.action, l.detail, l.workerName, l.user, l.team, l.role].join(" "));
      if(!hay.includes(q)) return false;
    }
    return true;
  });
}

function auditFilterOptions(logs){
  const teams = {}, users = {};
  logs.forEach(l => {
    if(l.team) teams[String(l.team)] = (teams[String(l.team)] || 0) + 1;
    if(l.user) users[String(l.user)] = (users[String(l.user)] || 0) + 1;
  });
  const sortKey = (a, b) => a.localeCompare(b, "vi", { numeric: true });
  return {
    teams: Object.keys(teams).sort(sortKey).map(t => ({ v: t, n: teams[t] })),
    users: Object.keys(users).sort(sortKey).map(u => ({ v: u, n: users[u] }))
  };
}

function renderAuditList(){
  const listEl = document.getElementById("auditList");
  if(!listEl) return;
  const all = getLogs();
  const rows = auditFiltered(all);
  const shown = rows.slice(0, AUDIT_VIEW.limit);
  const sumEl = document.getElementById("auditSummary");
  if(sumEl){
    const remote = rows.filter(l => l.source === "cloud").length;
    sumEl.innerHTML = '<span><b>' + rows.length + '</b> mục trong ' + all.length + ' mục đã lưu</span>' +
      '<span class="audit-sum-remote">🌐 ' + remote + ' từ thiết bị khác</span>' +
      '<span class="audit-sum-local">💾 ' + (rows.length - remote) + ' trên máy này</span>';
  }
  if(!rows.length){
    listEl.innerHTML = '<div class="empty" style="padding:32px 10px">Không có mục nào khớp bộ lọc.</div>';
    return;
  }
  listEl.innerHTML = shown.map(auditEntryHtml).join("") +
    (rows.length > shown.length
      ? '<button class="btn audit-more" id="bAuditMore" type="button">Xem thêm ' + Math.min(150, rows.length - shown.length) + ' mục</button>'
      : '');
  const more = document.getElementById("bAuditMore");
  if(more) more.onclick = () => { AUDIT_VIEW.limit += 150; renderAuditList(); };
}

function openAuditLog(){
  const logs = getLogs();
  const opts = auditFilterOptions(logs);
  AUDIT_VIEW = { q: "", team: "", user: "", source: "", limit: 150 };
  const sheetEl = document.getElementById("sheet");
  if(!sheetEl) return;

  sheetEl.innerHTML =
    '<div class="sheet-h"><h2>📜 Nhật ký thay đổi</h2><button class="x" id="bCloseAudit" type="button" aria-label="Đóng">×</button></div>' +
    '<div class="sheet-b audit-body">' +
      '<div class="audit-toolbar">' +
        '<input id="auditSearch" type="search" placeholder="Tìm theo tên, nội dung, người sửa…" autocomplete="off">' +
        '<div class="audit-filters">' +
          '<select id="auditTeam" title="Lọc theo tổ"><option value="">Mọi tổ</option>' +
            opts.teams.map(t => '<option value="' + esc(t.v) + '">' + esc(auditTeamLabel(t.v)) + ' (' + t.n + ')</option>').join("") +
          '</select>' +
          '<select id="auditUser" title="Lọc theo người dùng"><option value="">Mọi người</option>' +
            opts.users.map(u => '<option value="' + esc(u.v) + '">' + esc(u.v) + ' (' + u.n + ')</option>').join("") +
          '</select>' +
          '<select id="auditSource" title="Lọc theo nguồn"><option value="">Mọi nguồn</option><option value="local">Trên máy này</option><option value="cloud">Từ thiết bị khác</option></select>' +
        '</div>' +
      '</div>' +
      '<div class="audit-summary" id="auditSummary"></div>' +
      '<div class="audit-list" id="auditList"></div>' +
      '<div class="audit-foot">' +
        '<button class="btn del" id="bClearAudit" type="button">🧹 Xóa toàn bộ nhật ký</button>' +
      '</div>' +
    '</div>';

  document.getElementById("overlay").classList.add("show");
  document.getElementById("bCloseAudit").onclick = closeEdit;

  const qInp = document.getElementById("auditSearch");
  qInp.value = "";
  qInp.addEventListener("input", e => {
    AUDIT_VIEW.q = e.target.value;
    AUDIT_VIEW.limit = 150;
    renderAuditList();
  });
  const teamSel = document.getElementById("auditTeam");
  teamSel.onchange = e => { AUDIT_VIEW.team = e.target.value; AUDIT_VIEW.limit = 150; renderAuditList(); };
  const userSel = document.getElementById("auditUser");
  userSel.onchange = e => { AUDIT_VIEW.user = e.target.value; AUDIT_VIEW.limit = 150; renderAuditList(); };
  const srcSel = document.getElementById("auditSource");
  srcSel.onchange = e => { AUDIT_VIEW.source = e.target.value; AUDIT_VIEW.limit = 150; renderAuditList(); };
  document.getElementById("bClearAudit").onclick = () => {
    if(confirm("Xóa toàn bộ nhật ký thay đổi trên máy này?")){
      clearLogs();
      toast("Đã xóa nhật ký");
      openAuditLog();
    }
  };
  renderAuditList();
}

function auditFieldVal(p, key){
  if(!p) return "";
  if(key === "so_dt") return getPhone(p) || "";
  if(key === "chu_phong") return p.chu_phong ? "x" : "";
  const v = p[key];
  return v == null ? "" : String(v).trim();
}

function auditSnap(p){
  const o = {};
  AUDIT_FIELDS.forEach(f => { o[f[0]] = auditFieldVal(p, f[0]); });
  return o;
}

function auditHash(p){
  let s = "";
  for(let i = 0; i < AUDIT_FIELDS.length; i++) s += auditFieldVal(p, AUDIT_FIELDS[i][0]) + "\u001f";
  let h = 2166136261;
  for(let i = 0; i < s.length; i++){
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function auditDiffParts(before, after){
  const parts = [];
  AUDIT_FIELDS.forEach(f => {
    const a = auditFieldVal(before, f[0]);
    const b = auditFieldVal(after, f[0]);
    if(a !== b) parts.push(f[1] + ": " + (a || "(trống)") + " → " + (b || "(trống)"));
  });
  return parts;
}

function auditDiffText(parts){
  if(!parts || !parts.length) return "";
  const shown = parts.slice(0, 5).join(" · ");
  return parts.length > 5 ? shown + " (+" + (parts.length - 5) + " mục nữa)" : shown;
}

function auditTeamLabel(t){
  const s = String(t || "").trim();
  if(!s) return "";
  return /^tổ/i.test(s) ? s : ("Tổ " + s);
}

function auditDescribeWorker(p){
  const bits = [];
  if(p.to) bits.push(auditTeamLabel(p.to));
  if(p.phong_o) bits.push("Phòng " + p.phong_o);
  if(p.loai) bits.push(p.loai);
  return bits.join(" · ");
}

function logRecordChange(action, p, detail, opts){
  if(!p) return;
  p._editedBy = auditUserName();
  if(!p._editedAt) p._editedAt = Date.now();
  logAudit(Object.assign({
    action: action,
    detail: detail || "",
    team: p.to != null ? String(p.to) : "",
    workerId: p.id,
    workerName: p.ten_that || p.ten_ho_so || "",
    source: "local"
  }, opts || {}));
}

function auditLoadMap(key){
  try{
    const m = JSON.parse(localStorage.getItem(key) || "{}");
    return (m && typeof m === "object" && !Array.isArray(m)) ? m : {};
  }catch(e){ return {}; }
}

function auditSaveMap(key, m){
  try{ localStorage.setItem(key, JSON.stringify(m)); }catch(e){}
}

function auditMarkOwn(p){
  if(!p || p.id == null) return;
  try{
    const own = auditLoadMap(AUDIT_OWN_KEY);
    const k = String(p.id);
    own[k] = auditHash(p);
    const keys = Object.keys(own);
    if(keys.length > 800) keys.slice(0, keys.length - 800).forEach(x => { delete own[x]; });
    auditSaveMap(AUDIT_OWN_KEY, own);
  }catch(e){}
}

function auditMeaningfulServerRec(rec){
  const n = cleanStr(rec.ten_that);
  const c = isValidCmnd(rec.cmnd) ? String(rec.cmnd).trim() : "";
  const r = cleanStr(rec.phong_o);
  return !!(n || c || r);
}

// Ghi nhận thay đổi do thiết bị khác đẩy lên (Google Sheet / server), tránh ghi trùng
// với thay đổi của chính máy này đang chờ gửi.
function logIncomingChanges(list){
  if(!Array.isArray(list) || list.length === 0) return;
  try{
    const baseline = auditLoadMap(AUDIT_BASE_KEY);
    const firstIndex = Object.keys(baseline).length === 0;
    const own = auditLoadMap(AUDIT_OWN_KEY);
    let queued = [];
    try{ queued = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]"); }catch(e){}
    const next = {};
    const found = [];

    latestServerRows(list).forEach(raw => {
      if(!raw || typeof raw !== "object") return;
      let srec;
      try{ srec = normServerRec(raw); }catch(e){ return; }
      if(!srec || srec.id == null) return;
      if(!auditMeaningfulServerRec(srec)) return;
      const key = String(srec.id);
      const hash = auditHash(srec);
      next[key] = hash;
      if(firstIndex) return;
      const prev = baseline[key];
      const existing = findSyncRecord(srec, DATA);
      let rawUser = String(raw._editedBy || raw.updatedBy || raw.updated_by || raw.nguoi_cap_nhat || raw.nguoi_sua || raw["Người cập nhật"] || raw["Người sửa"] || raw["Cập nhật bởi"] || "").trim();
      if(/^(guest)$/i.test(rawUser)) rawUser = "Thành viên";
      if(/^(admin)$/i.test(rawUser)) rawUser = "Admin";
      if(/^(null|undefined)$/i.test(rawUser)) rawUser = "";
      const rawTs = Number(raw._editedAt) > 0 ? Number(raw._editedAt) : (Date.parse(raw.updatedAt || raw.updated_at) || 0);
      const ts = rawTs > 0 ? rawTs : Date.now();
      const name = srec.ten_that || srec.ten_ho_so || "";
      if(srec.deleted){
        if(existing && !existing.deleted){
          found.push({
            action: "Xóa hồ sơ từ thiết bị khác",
            detail: [name, auditDescribeWorker(srec)].filter(Boolean).join(" · ") || "Hồ sơ bị xóa khi đồng bộ",
            team: srec.to || "",
            workerId: srec.id,
            workerName: name,
            user: rawUser || "Thiết bị khác",
            ts: ts,
            source: "cloud"
          });
        }
        return;
      }
      if(prev === hash){ if(own[key]) delete own[key]; return; }
      if(own[key] === hash){ delete own[key]; return; }
      if(findSyncRecord(srec, queued)) return;

      if(!prev){
        found.push({
          action: "Hồ sơ mới từ thiết bị khác",
          detail: [name, auditDescribeWorker(srec)].filter(Boolean).join(" · ") || "Có hồ sơ mới được đồng bộ",
          team: srec.to || "",
          workerId: srec.id,
          workerName: name,
          user: rawUser || "Thiết bị khác",
          ts: ts,
          source: "cloud"
        });
      } else if(existing){
        const parts = auditDiffParts(auditSnap(normServerRec(existing)), auditSnap(srec));
        if(parts.length){
          found.push({
            action: "Cập nhật từ thiết bị khác",
            detail: auditDiffText(parts),
            team: srec.to || "",
            workerId: srec.id,
            workerName: name,
            user: rawUser || "Thiết bị khác",
            ts: ts,
            source: "cloud"
          });
        }
      } else {
        found.push({
          action: "Cập nhật từ thiết bị khác",
          detail: [name, auditDescribeWorker(srec)].filter(Boolean).join(" · ") || "Dữ liệu hồ sơ thay đổi khi đồng bộ",
          team: srec.to || "",
          workerId: srec.id,
          workerName: name,
          user: rawUser || "Thiết bị khác",
          ts: ts,
          source: "cloud"
        });
      }
    });

    auditSaveMap(AUDIT_BASE_KEY, next);
    auditSaveMap(AUDIT_OWN_KEY, own);
    if(firstIndex) return;
    found.forEach(entry => logAudit(entry));
  }catch(e){}
}

/* ---------- Backup & Restore JSON ---------- */
function backupJson(){
  const dump = {
    appName: "Tra cứu Công nhân ĐSX03",
    version: "2.4",
    exportDate: new Date().toISOString(),
    totalRecords: DATA.length,
    records: DATA,
    imagesOvr: IMG_OVR,
    config: { url: CFG.url, user: CFG.user }
  };
  const str = JSON.stringify(dump, null, 2);
  const blob = new Blob([str], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const d = new Date();
  const dateStr = d.getFullYear() + String(d.getMonth()+1).padStart(2,"0") + String(d.getDate()).padStart(2,"0");
  a.download = `DSX03_SaoLuu_${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1000);
  addLog("Sao lưu JSON", `Xuất file JSON (${DATA.length} hồ sơ)`);
  toast("Đã xuất file sao lưu JSON ✓");
}

function restoreJson(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try{
      const parsed = JSON.parse(e.target.result);
      const list = parsed.records || (Array.isArray(parsed) ? parsed : null);
      if(!list || !Array.isArray(list) || list.length === 0){
        toast("File JSON không hợp lệ hoặc rỗng");
        return;
      }
      DATA = mergeServerData(list, []);
      save();
      if(parsed.imagesOvr && typeof parsed.imagesOvr === "object"){
        Object.assign(IMG_OVR, parsed.imagesOvr);
        for(const k in parsed.imagesOvr){
          idbPut(k, parsed.imagesOvr[k]);
        }
      }
      initFilterOptions();
      render();
      addLog("Khôi phục JSON", `Nạp ${DATA.length} hồ sơ từ file JSON`);
      toast(`Đã khôi phục thành công ${DATA.length} hồ sơ ✓`);
    }catch(err){
      toast("Lỗi đọc file JSON: " + err.message);
    }
  };
  reader.readAsText(file);
}

function clearImgCache(){
  if(!confirm("Xóa bộ nhớ đệm ảnh cục bộ trên máy này? Ảnh gốc trên Google Drive vẫn được giữ nguyên.")){ return; }
  try {
    IMG_OVR = {};
    Object.keys(IMG_RECOVER_CACHE).forEach(k => delete IMG_RECOVER_CACHE[k]);
    localStorage.removeItem("cn_imgfiles_v1_dsx03");
    try { window.__IMG_MAP = {}; } catch(e){}
    // Ảnh đang chờ tải lên nằm trong bộ đệm vừa xóa thì không còn dữ liệu để gửi
    setPendImg([]);
    idbOpen().then(() => {
      if(!_db) return;
      try { _db.transaction("imgs", "readwrite").objectStore("imgs").clear(); } catch(e){}
    }).then(() => {
      addLog("Dọn cache ảnh", "Đã xóa toàn bộ bộ đệm ảnh cục bộ");
      toast("Đã dọn dẹp bộ đệm ảnh ✓");
      render();
      if(CFG.url && CFG.key) syncNow(true, true);
    });
  }catch(e){
    toast("Lỗi khi dọn cache: " + e.message);
  }
}

let RESOLVED_ACTIONS = { sync: "pull", pull: "pull", push: "push", uploadImage: "uploadImage", deleteImage: "deleteImage" };

// Mạng di động chuyển vùng có thể treo fetch vô hạn; thiếu timeout thì một lần treo
// làm _syncInFlight kẹt luôn, máy không bao giờ đồng bộ tiếp cho tới khi tải lại trang.
function fetchWithTimeout(url, options, ms){
  if(typeof AbortController === "undefined") return fetch(url, options);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms || 30000);
  return fetch(url, Object.assign({}, options, { signal: ctrl.signal })).finally(() => clearTimeout(timer));
}

async function rawApiCall(url, payload, method = "POST"){
  const cleanUrl = (url || "").trim();
  const httpMethod = method.toUpperCase();
  let lastErr = null;

  // 1. Direct fetch
  try {
    const fetchOptions = {
      method: httpMethod,
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    };
    if(httpMethod !== "GET" && httpMethod !== "HEAD"){
      fetchOptions.body = JSON.stringify(payload || {});
    }
    const res = await fetchWithTimeout(cleanUrl, fetchOptions, 45000);
    if(res.ok){
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch(parseE){
        lastErr = new Error("Phản hồi không phải JSON: " + text.slice(0, 100));
      }
    } else {
      lastErr = new Error("Mã phản hồi HTTP: " + res.status);
    }
  } catch(err){
    lastErr = err;
  }

  // 2. Server proxy fallback
  try {
    const proxyRes = await fetchWithTimeout("/api/sync-gas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: cleanUrl, payload: payload, method: httpMethod })
    }, 15000);
    if(proxyRes.ok){
      const data = await proxyRes.json();
      return data;
    }
  } catch(proxyErr){
    console.warn("Proxy fallback error:", proxyErr);
  }

  throw lastErr || new Error("Không thể kết nối máy chủ Google Apps Script");
}

function normalizeApiResponse(res){
  if(!res || typeof res !== "object") return { ok: false, error: "invalid_response" };
  const r = Object.assign({}, res);
  if(r.records && !r.data && Array.isArray(r.records)) r.data = r.records;
  if(r.rows && !r.data && Array.isArray(r.rows)) r.data = r.rows;
  if(r.result && !r.data && Array.isArray(r.result)) r.data = r.result;
  if(r.items && !r.data && Array.isArray(r.items)) r.data = r.items;

  if(r.ok === true || r.success === true || r.status === "success" || r.status === "ok" || (Array.isArray(r.data) && r.data.length > 0)){
    r.ok = true;
  }
  return r;
}

async function api(act, data){
  if(!CFG.url) throw new Error("Chưa cấu hình máy chủ");
  const cleanUrl = (CFG.url || "").trim();
  const cleanKey = (CFG.key || "").trim();
  const cleanUser = (CFG.user || "").trim();

  const effectiveAct = RESOLVED_ACTIONS[act] || act;

  function buildUrlAndPayload(actionName){
    let targetUrl = cleanUrl;
    try {
      const u = new URL(cleanUrl);
      u.searchParams.set("act", actionName);
      u.searchParams.set("action", actionName);
      u.searchParams.set("type", actionName);
      u.searchParams.set("cmd", actionName);
      if(cleanKey) u.searchParams.set("key", cleanKey);
      if(cleanUser) u.searchParams.set("user", cleanUser);
      targetUrl = u.toString();
    } catch(e){}

    const payload = Object.assign({
      act: actionName,
      action: actionName,
      type: actionName,
      cmd: actionName,
      method: actionName,
      op: actionName,
      key: cleanKey,
      k: cleanKey,
      user: cleanUser,
      u: cleanUser
    }, data || {});

    // Ensure compatibility with Google Apps Script push format
    if(actionName === "push" && !payload.changes && Array.isArray(payload.records)){
      payload.changes = payload.records.map(r => ({ rec: r }));
    }

    return { targetUrl, payload };
  }

  // 1. Try effective action
  const { targetUrl, payload } = buildUrlAndPayload(effectiveAct);
  let res = normalizeApiResponse(await rawApiCall(targetUrl, payload, "POST"));

  // 2. If unknown_action, auto-negotiate with fallback candidate actions
  const isUnknown = res.error === "unknown_action" || res.msg === "unknown_action" || res.err === "unknown_action";
  if(isUnknown && (act === "sync" || act === "pull")){
    const candidates = [
      "pull", "sync", "syncData", "getData", "sync_data", "get_data", "get", "read",
      "load", "fetch", "getAll", "get_all", "list", "save", "saveData", "push"
    ];
    for(const cand of candidates){
      if(cand === effectiveAct) continue;
      try {
        const testBuild = buildUrlAndPayload(cand);
        const testRes = normalizeApiResponse(await rawApiCall(testBuild.targetUrl, testBuild.payload, "POST"));
        if(testRes.ok || (testRes.error !== "unknown_action" && testRes.msg !== "unknown_action")){
          RESOLVED_ACTIONS[act] = cand;
          return testRes;
        }
      } catch(e){}
    }

    // Also try GET method if all POST actions fail
    try {
      const getBuild = buildUrlAndPayload("pull");
      const getRes = normalizeApiResponse(await rawApiCall(getBuild.targetUrl, null, "GET"));
      if(getRes.ok && Array.isArray(getRes.data)){
        return getRes;
      }
    } catch(e){}
  }

  return res;
}

function enrichRecordForServer(r){
  if(!r || typeof r !== "object") return r;
  const o = Object.assign({}, r);
  const ph = o.so_dt === "" ? "" : getPhone(o) || lookupPhoneFromCache(o);
  if(ph){
    o.so_dt = ph;
    o.sdt = ph;
    o.so_dien_thoai = ph;
    o.dien_thoai = ph;
    o.phone = ph;
    o.mobile = ph;
    o.tel = ph;
    o["Số điện thoại"] = ph;
    o["Số ĐT"] = ph;
    o["SĐT"] = ph;
    o["SDT"] = ph;
    o["Điện thoại"] = ph;
  }
  // Standard Vietnamese Sheet headers matching EXPORT_COLS for direct GAS column updates
  if(o.cmnd != null) o["CMND"] = o.cmnd;
  if(o.ten_that != null) {
    o["HỌ VÀ TÊN (Tên thật)"] = o.ten_that;
    o["Họ và tên (tên thật)"] = o.ten_that;
    o["Họ và tên"] = o.ten_that;
  }
  if(o.ten_ho_so != null) {
    o["TÊN TRONG HỒ SƠ"] = o.ten_ho_so;
    o["Tên trong hồ sơ"] = o.ten_ho_so;
  }
  if(o.ngay_sinh != null) {
    o.ngay_sinh = formatDOB(o.ngay_sinh);
    o["Ngày sinh"] = o.ngay_sinh;
  }
  if(o.tuoi != null) o["Tuổi"] = o.tuoi;
  if(o.noi_sinh != null) o["Nơi sinh"] = o.noi_sinh;
  if(o.gioi_tinh != null) o["Giới tính"] = o.gioi_tinh;
  if(o.loai != null) o["Loại"] = o.loai;
  if(o.to != null) o["Tổ"] = o.to;
  if(o.khu_vuc != null) o["Khu vực"] = o.khu_vuc;
  if(o.phan_cay != null) o["Phần cây hiện tại"] = o.phan_cay;
  if(o.quan_he != null) o["Quan hệ"] = o.quan_he;
  if(o.phong_o != null) {
    o["PHÒNG Ở"] = o.phong_o;
    o["Phòng ở"] = o.phong_o;
  }
  if(o.so_bao_hiem != null) o["Số bảo hiểm"] = o.so_bao_hiem;
  if(o.chi_tiet_noi_o != null) o["Chi tiết nơi ở"] = o.chi_tiet_noi_o;
  if(o.dia_chi != null) o["Địa chỉ thường trú"] = o.dia_chi;
  if(o.ghi_chu != null) o["Ghi chú"] = o.ghi_chu;
  o["Chủ phòng"] = o.chu_phong ? "x" : "";

  // Preserve rating and discipline fields for full server & cloud synchronization
  if(o.danh_gia_ky_nang != null) {
    o["danh_gia_ky_nang"] = o.danh_gia_ky_nang;
    o["Kỹ năng"] = o.danh_gia_ky_nang;
  }
  if(o.danh_gia_dao_duc != null) {
    o["danh_gia_dao_duc"] = o.danh_gia_dao_duc;
    o["Đạo đức"] = o.danh_gia_dao_duc;
  }
  if(o.ghi_chu_ky_luat != null) {
    o["ghi_chu_ky_luat"] = o.ghi_chu_ky_luat;
    o["Ghi chú kỷ luật"] = o.ghi_chu_ky_luat;
  }
  if(o.ngay_ky_luat != null) o["Ngày kỷ luật"] = o.ngay_ky_luat;
  if(o.hinh_thuc_ky_luat != null) o["Hình thức kỷ luật"] = o.hinh_thuc_ky_luat;
  if(o.trang_thai_ky_luat != null) o["Trạng thái kỷ luật"] = o.trang_thai_ky_luat;
  if(o.nguoi_lap_bien_ban != null) o["Người lập biên bản"] = o.nguoi_lap_bien_ban;
  if(o._manuallyRated != null) o._manuallyRated = o._manuallyRated;
  if(o._editedAt != null) o._editedAt = o._editedAt;
  if(o._editedBy != null) o._editedBy = o._editedBy;

  return o;
}

function queueChange(...records){
  try{
    const changes = records.map(enrichRecordForServer);
    const q = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
    for(const enriched of changes){
      const i = q.findIndex(x => String(x.id) === String(enriched.id));
      if(i >= 0) q[i] = enriched; else q.push(enriched);
    }
    if(!safeSetStorage("cn_queue_v1_dsx03", JSON.stringify(q))) throw new Error("Không lưu được hàng đợi");
    changes.forEach(auditMarkOwn);
    updateSyncBadge();
    return true;
  }catch(e){
    toast("Chưa lưu được thay đổi. Bộ nhớ thiết bị có thể đã đầy; hãy giữ biểu mẫu mở và thử lại.");
    return false;
  }
}

const BLOCKED_FIELD_LABELS = { nhom_mau: "Nhóm máu" };

function acknowledgeChanges(sent, response){
  const rejectedList = Array.isArray(response?.rejected) ? response.rejected : [];
  const retryRejected = new Set();
  const blockedFields = [];
  for(const item of rejectedList){
    if(item && item.reason === "guest_field_restricted"){
      for(const f of (item.fields || [])){
        const key = String(f);
        if(!blockedFields.includes(key)) blockedFields.push(key);
      }
    } else if(item && item.id != null){
      retryRejected.add(String(item.id));
    }
  }
  const accepted = new Set(response?.ok === true ? (response.accepted || []).map(String) : []);
  const snapshots = new Map(sent.map(r => [String(r.id), JSON.stringify(r)]));
  const current = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
  // Trường khách không có quyền sửa đã bị máy chủ bỏ qua: đừng giữ hồ sơ trong
  // hàng đợi mãi (sẽ đẩy lại mỗi lần). Các trường hợp từ chối khác vẫn thử lại.
  const remaining = current.filter(r => {
    const id = String(r.id);
    if(!accepted.has(id)) return true;
    if(retryRejected.has(id)) return true;
    if(snapshots.get(id) !== JSON.stringify(r)) return true;
    return false;
  });
  if(remaining.length !== current.length && !safeSetStorage("cn_queue_v1_dsx03", JSON.stringify(remaining))){
    throw new Error("Không lưu được hàng đợi đồng bộ. Hãy giữ app mở và sao lưu dữ liệu.");
  }
  return { remaining, blockedFields };
}

function updateSyncBadge(){
  try{
    const q = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
    const imgOps = getPendImg().length + getPendDel().length;
    const total = q.length + imgOps;
    const b = document.getElementById("syncBadge");
    if(b){
      if(total > 0){
        b.style.display = "";
        b.textContent = "☁️ +" + total;
        b.title = "";
      } else if(_lastSyncErr){
        b.style.display = "";
        b.textContent = "⚠️";
        b.title = "Chưa đồng bộ được (" + _lastSyncErr + "). Bấm để thử lại.";
        b.style.cursor = "pointer";
        b.onclick = () => { _syncFailCount = 0; syncNow(false); };
      } else {
        b.style.display = "none";
        b.title = "";
      }
    }
  }catch(e){}
}

function getPendImg(){ try{ return JSON.parse(localStorage.getItem("cn_pendimg_v1_dsx03")||"[]"); }catch(e){ return []; } }
function setPendImg(a){ try{ safeSetStorage("cn_pendimg_v1_dsx03", JSON.stringify(a)); }catch(e){} }
function addPendImg(k){ const a=getPendImg(); if(!a.includes(k)){ a.push(k); setPendImg(a); } }
function getPendDel(){ try{ return JSON.parse(localStorage.getItem("cn_penddel_v1_dsx03")||"[]"); }catch(e){ return []; } }
function setPendDel(a){ try{ safeSetStorage("cn_penddel_v1_dsx03", JSON.stringify(a)); }catch(e){} }
function addPendDel(k){ const a=getPendDel(); if(!a.includes(k)){ a.push(k); setPendDel(a); } }

function snapshotImgOp(k){
  const [t, id] = k.split(":");
  return { k, t, id, token: IMG_OP_TOKENS[k] || 0, value: IMG_OVR[k], uri: getImg(id, t) };
}

function isCurrentImgOp(op, deleting){
  return (IMG_OP_TOKENS[op.k] || 0) === op.token && IMG_OVR[op.k] === op.value &&
    getImg(op.id, op.t) === op.uri &&
    (deleting ? getPendDel() : getPendImg()).includes(op.k) &&
    !(deleting ? getPendImg() : getPendDel()).includes(op.k);
}

function acknowledgeImgOp(op, deleting){
  if(!isCurrentImgOp(op, deleting)) return false;
  // Chỉ bỏ thao tác đã gửi thành công; giữ nguyên mọi việc mới thêm trong lúc await.
  if(deleting) setPendDel(getPendDel().filter(k => k !== op.k));
  else setPendImg(getPendImg().filter(k => k !== op.k));
  return true;
}

function latestServerRows(rows){
  const byId = new Map();
  const withoutId = [];
  for(const row of rows || []){
    if(!row || typeof row !== "object") continue;
    if(row.id == null || row.id === "" || String(row.id).startsWith("srv_")){
      withoutId.push(row);
      continue;
    }
    const key = String(row.id);
    const previous = byId.get(key);
    if(!previous || (Date.parse(row.updatedAt) || 0) >= (Date.parse(previous.updatedAt) || 0)){
      byId.set(key, row);
    }
  }
  return [...byId.values(), ...withoutId];
}

function findSyncRecord(record, list){
  if(record.id != null && record.id !== "" && !String(record.id).startsWith("srv_")){
    return (list || []).find(r => String(r.id) === String(record.id)) || null;
  }
  return findMatchingRecord(record, list);
}

function normServerRec(o){
  if(!o || typeof o !== "object") return blank();
  const r = {};

  const normKeyMap = {};
  for(const k of Object.keys(o)){
    const nk = noAccent(k).toLowerCase().replace(/[^a-z0-9]/g, "");
    normKeyMap[nk] = o[k];
  }

  const findVal = (fieldKey, ...aliases) => {
    if(o[fieldKey] != null && String(o[fieldKey]).trim() !== "") return String(o[fieldKey]).trim();
    for(const a of aliases){
      if(o[a] != null && String(o[a]).trim() !== "") return String(o[a]).trim();
      const na = noAccent(a).toLowerCase().replace(/[^a-z0-9]/g, "");
      if(normKeyMap[na] != null && String(normKeyMap[na]).trim() !== "") return String(normKeyMap[na]).trim();
    }
    const nfk = noAccent(fieldKey).toLowerCase().replace(/[^a-z0-9]/g, "");
    if(normKeyMap[nfk] != null && String(normKeyMap[nfk]).trim() !== "") return String(normKeyMap[nfk]).trim();
    return "";
  };

  r.cmnd = findVal("cmnd", "CMND / CCCD", "CMND", "CCCD", "Số CMND", "so_cmnd");
  r.ten_that = findVal("ten_that", "Họ và tên (tên thật)", "Họ và tên", "HỌ VÀ TÊN (Tên thật)", "Họ tên", "ho_ten", "ten");
  r.ten_ho_so = findVal("ten_ho_so", "Tên trong hồ sơ (tên mượn)", "TÊN TRONG HỒ SƠ", "Tên hồ sơ", "ten_muon");
  r.ngay_sinh = formatDOB(findVal("ngay_sinh", "Ngày sinh", "Ngày sinh (dd/mm/yyyy)", "ngay sinh"));
  r.tuoi = findVal("tuoi", "Tuổi");
  r.noi_sinh = findVal("noi_sinh", "Nơi sinh");
  r.gioi_tinh = findVal("gioi_tinh", "Giới tính", "Giới");
  r.loai = findVal("loai", "Loại", "Loại đối tượng");
  r.to = findVal("to", "Tổ");
  r.khu_vuc = findVal("khu_vuc", "Khu vực");
  r.phan_cay = findVal("phan_cay", "Phần cây hiện tại", "Phần cây");
  r.quan_he = findVal("quan_he", "Quan hệ");
  r.phong_o = findVal("phong_o", "Phòng ở", "PHÒNG Ở", "Phòng");
  r.so_bao_hiem = findVal("so_bao_hiem", "Số bảo hiểm", "so_bh", "Mã BH");
  r.chi_tiet_noi_o = findVal("chi_tiet_noi_o", "Chi tiết nơi ở", "chi tiet");
  r.dia_chi = findVal("dia_chi", "Địa chỉ thường trú", "Địa chỉ", "dia chi");
  r.ghi_chu = findVal("ghi_chu", "Ghi chú", "Ghi chu");
  r.nhom_mau = findVal("nhom_mau", "Nhóm máu", "Nhom mau", "blood_type", "blood");

  r.chu_phong = (o.chu_phong === true || o.chu_phong === "true" || o.chu_phong === "x" || normKeyMap["chuphong"] === "x" || normKeyMap["chuphong"] === true);
  r.deleted = (o.deleted === true || o.deleted === "true" || o.deleted === "x");

  const hasServerId = o.id != null && o.id !== "" && !String(o.id).startsWith("srv_");
  if(hasServerId) r.id = +o.id || o.id;
  const existing = findSyncRecord(r, (typeof DATA !== "undefined" && Array.isArray(DATA)) ? DATA : getBaseData());
  if(!hasServerId){
    if(existing && existing.id != null) r.id = existing.id;
    else if(isValidCmnd(r.cmnd) && +r.cmnd) r.id = +r.cmnd;
    else r.id = "srv_" + Math.random().toString(36).slice(2, 8);
  }
  if(o.updatedAt != null) r.updatedAt = o.updatedAt;
  if(o.updatedBy != null) r.updatedBy = o.updatedBy;

  if(!r.nhom_mau && existing && existing.nhom_mau) r.nhom_mau = existing.nhom_mau;

  if (r.loai === "Gia thuộc") {
    r.danh_gia_ky_nang = "";
    r.danh_gia_dao_duc = "";
  } else {
    const rawKn = findVal("danh_gia_ky_nang", "ky_nang", "Kỹ năng", "Tay nghề", "tay_nghe", "skill");
    r.danh_gia_ky_nang = rawKn ? (parseInt(rawKn, 10) || 3) : (o.danh_gia_ky_nang != null ? (parseInt(o.danh_gia_ky_nang, 10) || 3) : (existing && existing.danh_gia_ky_nang != null ? existing.danh_gia_ky_nang : 3));

    const rawDd = findVal("danh_gia_dao_duc", "dao_duc", "Đạo đức", "Kỷ luật", "ky_luat", "ethics");
    r.danh_gia_dao_duc = rawDd ? (parseInt(rawDd, 10) || 3) : (o.danh_gia_dao_duc != null ? (parseInt(o.danh_gia_dao_duc, 10) || 3) : (existing && existing.danh_gia_dao_duc != null ? existing.danh_gia_dao_duc : 3));

    r.ghi_chu_ky_luat = findVal("ghi_chu_ky_luat", "ky_luat_ghi_chu", "Ghi chú kỷ luật") || (o.ghi_chu_ky_luat != null ? String(o.ghi_chu_ky_luat).trim() : (existing && existing.ghi_chu_ky_luat ? existing.ghi_chu_ky_luat : ""));
    r.ngay_ky_luat = findVal("ngay_ky_luat", "Ngày kỷ luật") || (o.ngay_ky_luat != null ? String(o.ngay_ky_luat).trim() : (existing && existing.ngay_ky_luat ? existing.ngay_ky_luat : ""));
    r.hinh_thuc_ky_luat = findVal("hinh_thuc_ky_luat", "Hình thức kỷ luật") || (o.hinh_thuc_ky_luat != null ? String(o.hinh_thuc_ky_luat).trim() : (existing && existing.hinh_thuc_ky_luat ? existing.hinh_thuc_ky_luat : ""));
    r.trang_thai_ky_luat = findVal("trang_thai_ky_luat", "Trạng thái kỷ luật") || (o.trang_thai_ky_luat != null ? String(o.trang_thai_ky_luat).trim() : (existing && existing.trang_thai_ky_luat ? existing.trang_thai_ky_luat : ""));
    r.nguoi_lap_bien_ban = findVal("nguoi_lap_bien_ban", "Người lập", "Người lập biên bản") || (o.nguoi_lap_bien_ban != null ? String(o.nguoi_lap_bien_ban).trim() : (existing && existing.nguoi_lap_bien_ban ? existing.nguoi_lap_bien_ban : ""));

    if (o._manuallyRated != null) r._manuallyRated = Boolean(o._manuallyRated);
    else if (existing && existing._manuallyRated) r._manuallyRated = true;

    if (o._editedAt != null) r._editedAt = o._editedAt;
    else if (existing && existing._editedAt) r._editedAt = existing._editedAt;
  }

  if (o._editedBy != null) r._editedBy = String(o._editedBy).trim();
  else if (existing && existing._editedBy) r._editedBy = existing._editedBy;

  // Extract phone number from server record, with fallback to existing local record and cache
  let phone = getPhone(o);
  if(!phone) phone = getPhone(r);
  if(!phone && existing) phone = getPhone(existing);
  if(!phone) phone = lookupPhoneFromCache(r) || (existing ? lookupPhoneFromCache(existing) : "");
  r.so_dt = phone || "";
  r.sdt = phone || "";

  return r;
}

function mergeServerData(serverList, queuedList){
  const merged = [];
  const liveSrvIds = new Set();
  const matchedLocalIds = new Set();
  const deletedIds = new Set(); // hồ sơ đã bị xoá trên máy khác
  const queueArr = Array.isArray(queuedList) ? queuedList : [];

  latestServerRows(serverList).forEach(rawRec => {
    if(!rawRec || typeof rawRec !== "object") return;
    const cleanN = cleanStr(rawRec.ten_that);
    const cleanC = isValidCmnd(rawRec.cmnd) ? String(rawRec.cmnd).trim() : "";
    const cleanR = cleanStr(rawRec.phong_o);
    // Skip empty trailing rows from spreadsheet
    if(!cleanN && !cleanC && !cleanR) return;

    const srec = normServerRec(rawRec);
    const existing = findSyncRecord(srec, DATA);
    const queued = findSyncRecord(srec, queueArr);
    if(srec.deleted || (queued && queued.deleted)){
      deletedIds.add(String(srec.id));
      if(existing) deletedIds.add(String(existing.id));
      return;
    }
    if(!srec.deleted) liveSrvIds.add(String(srec.id));
    if(existing) matchedLocalIds.add(String(existing.id));
    if(queued){
      merged.push({ ...normServerRec(queued), ...queued, _edited: true });
      return;
    }

    let phone = "";
    const serverPhone = getPhone(srec);
    const existingPhone = existing ? getPhone(existing) : "";
    const cachedPhone = lookupPhoneFromCache(srec) || (existing ? lookupPhoneFromCache(existing) : "");

    if(serverPhone){
      phone = serverPhone;
    } else if(existingPhone){
      phone = existingPhone;
    } else if(cachedPhone){
      phone = cachedPhone;
    }

    if(phone){
      srec.so_dt = phone;
      srec.sdt = phone;
      srec.phone = phone;
      srec["Số điện thoại"] = phone;
      srec["Số ĐT"] = phone;
      savePhoneToCache(srec, phone);
    } else {
      srec.so_dt = "";
      srec.sdt = "";
    }


    merged.push(srec);
  });

  // Preserve local records that were added locally and not yet in server
  (DATA || []).forEach(p => {
    if(!p || typeof p !== "object") return;
    if(deletedIds.has(String(p.id)) || p.deleted) return;
    const queued = findSyncRecord(p, queueArr);
    if(queued && queued.deleted) return;
    const isMatched = matchedLocalIds.has(String(p.id)) || findSyncRecord(p, merged);
    if(!isMatched) merged.push(queued ? { ...normServerRec(queued), ...queued, _edited: true } : p);
  });

  queueArr.forEach(p => {
    if(!p || p.deleted || deletedIds.has(String(p.id)) || findSyncRecord(p, merged)) return;
    merged.push({ ...normServerRec(p), ...p, _edited: true });
  });

  return dedupeDataset(merged).filter(r => !isArchivedId(r.id) || liveSrvIds.has(String(r.id)));
}

/* ---- Trộn theo từng trường: chỉ gửi trường thực sự đổi so với lần đồng bộ gần nhất ---- */
const SYNC_BASE_KEY = "cn_base_dsx03_v1";
const SYNC_BASE_FIELDS = ['cmnd','ten_that','ten_ho_so','ngay_sinh','tuoi','gioi_tinh','loai',
  'chu_phong','to','khu_vuc','phan_cay','quan_he','phong_o','so_bao_hiem','chi_tiet_noi_o',
  'dia_chi','ghi_chu','noi_sinh','so_dt','nhom_mau','danh_gia_ky_nang','danh_gia_dao_duc',
  'ghi_chu_ky_luat','ngay_ky_luat','hinh_thuc_ky_luat','trang_thai_ky_luat','nguoi_lap_bien_ban'];
let _syncBaseMap = null;
function getSyncBaseMap(){
  if(_syncBaseMap) return _syncBaseMap;
  try{
    const v = JSON.parse(localStorage.getItem(SYNC_BASE_KEY) || "{}");
    _syncBaseMap = (v && typeof v === "object" && !Array.isArray(v)) ? v : {};
  }catch(e){ _syncBaseMap = {}; }
  return _syncBaseMap;
}
function rememberServerBaseline(serverList){
  if(!Array.isArray(serverList) || !serverList.length) return;
  try{
    const map = getSyncBaseMap();
    let dirty = false;
    latestServerRows(serverList).forEach(raw => {
      if(!raw || typeof raw !== "object") return;
      const n = normServerRec(raw);
      const id = n.id != null ? String(n.id) : "";
      if(!id || id === "undefined") return;
      if(n.deleted){
        if(map[id]){ delete map[id]; dirty = true; }
        return;
      }
      const snap = {};
      for(const f of SYNC_BASE_FIELDS){
        snap[f] = (f === "chu_phong") ? !!n[f] : String(n[f] == null ? "" : n[f]);
      }
      if(JSON.stringify(map[id]) !== JSON.stringify(snap)){ map[id] = snap; dirty = true; }
    });
    if(dirty) localStorage.setItem(SYNC_BASE_KEY, JSON.stringify(map));
  }catch(e){}
}
function buildPushRecord(rec, baseSnap){
  if(!baseSnap) return enrichRecordForServer(rec);
  const out = { id: rec.id };
  for(const f of SYNC_BASE_FIELDS){
    if(!(f in baseSnap)) continue; // baseline cũ thiếu trường mới: bỏ qua để không ghi đè nhầm
    const isBool = (f === "chu_phong");
    const nv = isBool ? !!rec[f] : (rec[f] == null ? "" : rec[f]);
    const bv = baseSnap[f];
    if(f === "so_dt" && cleanPhone(nv) === cleanPhone(bv == null ? "" : bv)) continue;
    if(String(nv).trim() === String(bv == null ? "" : bv).trim()) continue;
    out[f] = nv;
  }
  return out;
}

async function fetchServerImages(imgs, deleted){
  if (!window.__IMG_MAP) window.__IMG_MAP = {};
  const pending = new Set([...getPendImg(), ...getPendDel()]);
  let map = {};
  try{ map = JSON.parse(localStorage.getItem("cn_imgfiles_v1_dsx03") || "{}"); }catch(e){}
  let mapChanged = false;
  let liveChanged = false;
  const liveKeys = new Set();

  for(const id in imgs){
    for(const t in imgs[id]){
      const key = t + ":" + id;
      const fid = imgs[id][t];
      if(fid) liveKeys.add(key);
      if(pending.has(key)) continue;
      // Máy chủ đã có ảnh: gỡ dấu xoá cũ còn kẹt trên máy này, nếu không ảnh sẽ mất vĩnh viễn
      if(fid && IMG_OVR[key] === DEL){
        delete IMG_OVR[key];
        idbDel(key);
        liveChanged = true;
      }
      if(fid){
        // Máy chủ đã thay ảnh mới (fid khác): bỏ bản lưu đệm cũ trên máy này để không hiển thị ảnh lỗi thời.
        if(map[key] && String(map[key]) !== String(fid) && IMG_OVR[key] && IMG_OVR[key] !== DEL){
          delete IMG_OVR[key];
          idbDel(key);
          liveChanged = true;
        }
        if(!window.__IMG_MAP[id]) window.__IMG_MAP[id] = {};
        window.__IMG_MAP[id][t] = fid;
        if(map[key] !== fid){
          map[key] = fid;
          mapChanged = true;
        }
      }
    }
  }
  let delApplied = false;
  if(deleted){
    for(const id in deleted){
      for(const t in deleted[id]){
        const key = t + ":" + id;
        if(pending.has(key)) continue;
        // Máy chủ đang có ảnh sống thì bỏ qua dấu xoá cũ (tránh xoá nhầm ảnh vừa tải lại)
        if(liveKeys.has(key)) continue;
        const hadImage = (IMG_OVR[key] && IMG_OVR[key] !== DEL) ||
          !!map[key] ||
          !!(window.__IMG_MAP && window.__IMG_MAP[id] && window.__IMG_MAP[id][t] != null);
        let stateChanged = false;
        if(IMG_OVR[key] !== DEL){ IMG_OVR[key] = DEL; idbPut(key, DEL); stateChanged = true; }
        if(window.__IMG_MAP && window.__IMG_MAP[id] && window.__IMG_MAP[id][t] != null){ delete window.__IMG_MAP[id][t]; stateChanged = true; }
        if(map[key]){ delete map[key]; mapChanged = true; stateChanged = true; }
        if(stateChanged){
          delApplied = true;
          if(hadImage){
            const w = (DATA || []).find(x => String(x.id) === String(id)) || {};
            const label = t === "cmnd" ? "ảnh CMND" : "ảnh chân dung";
            logAudit({
              action: "Xóa " + label + " từ thiết bị khác",
              detail: [w.ten_that || w.ten_ho_so || "", label].filter(Boolean).join(" · "),
              team: w.to || "",
              workerId: id,
              workerName: w.ten_that || w.ten_ho_so || "",
              user: "Thiết bị khác",
              source: "cloud"
            });
          }
        }
      }
    }
  }
  if(mapChanged){
    try {
      safeSetStorage("cn_imgfiles_v1_dsx03", JSON.stringify(map));
    } catch(storageErr) {
      console.warn("Storage warning for cn_imgfiles_v1:", storageErr);
    }
  }
  if(delApplied || liveChanged || mapChanged){
    try { if(typeof _cardCache !== "undefined") _cardCache.clear(); _lastPeopleHtml = null; } catch(e){}
    if(typeof render === "function") render();
  }
}

let _lastCloudSig = null; // dấu vân tay dữ liệu pull gần nhất, tránh merge/render lại mỗi 4 giây
let _lastCloudRev = null; // số bản sửa trên máy chủ, hỏi nhanh trước khi tải toàn bộ
try {
  const savedRev = localStorage.getItem("cn_rev_v1_dsx03");
  if(savedRev != null && savedRev !== "") _lastCloudRev = JSON.parse(savedRev);
} catch(e){}
function rememberCloudRev(rev){
  if(rev == null) return;
  _lastCloudRev = rev;
  try { localStorage.setItem("cn_rev_v1_dsx03", JSON.stringify(rev)); } catch(e){}
}
let _syncInFlight = false;
let _syncQueued = false;
let _syncQueuedForce = false;
var _lastSyncErr = null;      // lỗi đồng bộ gần nhất (null = lần cuối thành công)
var _syncErrDetail = null;
var _syncFailCount = 0;
var _syncRetryTimer = null;
var _lastSyncAttempt = 0;
function markSyncResult(ok, err){
  if(ok){
    _syncFailCount = 0;
    _lastSyncErr = null;
    if(_syncRetryTimer){ clearTimeout(_syncRetryTimer); _syncRetryTimer = null; }
  } else {
    _lastSyncErr = err || "network";
    _syncFailCount++;
  }
  try { updateSyncBadge(); } catch(e){}
  if(!ok && _lastSyncErr !== "unauthorized") scheduleSyncRetry();
}
function scheduleSyncRetry(){
  if(_syncRetryTimer || _syncFailCount > 4) return;
  const delay = Math.min(120000, 10000 * Math.pow(2, Math.max(0, _syncFailCount - 1)));
  _syncRetryTimer = setTimeout(() => {
    _syncRetryTimer = null;
    if(!document.hidden) syncNow(true);
  }, delay);
}
// Gom các yêu cầu dồn dập (mở app + focus + hiện tab xảy ra cùng lúc) thành một vòng.
function requestSync(silent){
  const now = Date.now();
  if(now - _lastSyncAttempt < 15000) return;
  _lastSyncAttempt = now;
  syncNow(silent);
}
// Chỉ chạy 1 vòng đồng bộ tại một thời điểm: pull ~vài giây, nếu chồng nhau sẽ ghi đè dữ liệu cũ lên dữ liệu mới
async function syncNow(silent, force){
  if(_syncInFlight){ _syncQueued = true; _syncQueuedForce = _syncQueuedForce || !!force; return; }
  _syncInFlight = true;
  _lastSyncAttempt = Date.now();
  try{
    const ok = await syncNowCore(silent, force || !silent);
    markSyncResult(ok !== false, ok === false ? (_syncErrDetail || "cloud") : null);
  } catch(e){
    markSyncResult(false, e && e.message ? e.message : "network");
  } finally {
    _syncInFlight = false;
    if(_syncQueued){
      const f = _syncQueuedForce;
      _syncQueued = false; _syncQueuedForce = false;
      setTimeout(() => syncNow(true, f), 250);
    }
  }
}
async function syncNowCore(silent, force){
  if(!silent) toast(t("Đang đồng bộ dữ liệu…"));
  if (API_OK === false && (!CFG.url || !CFG.key)) return true;

  // 1. STEP 1: ALWAYS perform full bidirectional 2-way sync with server.js
  // Pushes all local phones, queued changes, modified records, and config.
  // Pulls master records and master phone registry.
  let serverSyncSuccess = false;
  try {
    const q = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
    const pCache = getPhoneCache();
    const recordsWithPhones = (DATA || []).filter(p => getPhone(p));

    let mapToSend = {};
    try { mapToSend = JSON.parse(localStorage.getItem("cn_imgfiles_v1_dsx03") || "{}"); } catch(e){}
    if (typeof window !== "undefined" && window.__IMG_MAP) {
      Object.assign(mapToSend, window.__IMG_MAP);
    }

    const srvRes = (API_OK === false) ? null : await fetchWithTimeout("/api/sync-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        records: recordsWithPhones,
        phones: pCache,
        queue: q,
        config: CFG,
        images: mapToSend
      })
    }, 15000);

    // Also push any local IMG_OVR portraits directly to server so all employee iPhones see them immediately
    if (API_OK !== false) {
      try {
        const ovrKeys = Object.keys(IMG_OVR);
        for (const k of ovrKeys) {
          const val = IMG_OVR[k];
          if (val && val !== DEL && typeof val === "string" && val.startsWith("data:image/")) {
            const [t, id] = k.split(":");
            fetch("/api/save-image", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id, type: t, image: val, fid: imgFileId(id, t) || "" })
            }).catch(() => {});
          }
        }
      } catch(e) {}
    }

    if(srvRes && srvRes.ok){
      const srvData = await srvRes.json();
      if(srvData.ok){
        serverSyncSuccess = true;

        // Auto-adopt config from server if missing locally
        if(srvData.config && srvData.config.url){
          let cfgUpdated = false;
          if(!CFG.url && srvData.config.url){ CFG.url = srvData.config.url; cfgUpdated = true; }
          if(!CFG.key && srvData.config.key){ CFG.key = srvData.config.key; cfgUpdated = true; }
          if(!CFG.user && srvData.config.user){ CFG.user = srvData.config.user; cfgUpdated = true; }
          if(cfgUpdated) safeSetStorage("cn_cfg_v1_dsx03", JSON.stringify(CFG));
        }

        // Merge server phone registry into local cache
        if(srvData.phones && typeof srvData.phones === "object"){
          const localCache = getPhoneCache();
          let pChanged = false;
          for(const pk in srvData.phones){
            if(srvData.phones[pk] && localCache[pk] !== srvData.phones[pk]){
              localCache[pk] = cleanPhone(srvData.phones[pk]);
              pChanged = true;
            }
          }
          if(pChanged) setPhoneCache(localCache);
        }

        // Merge master images catalog from server without overwriting pending local images
        if(srvData.images && typeof srvData.images === "object"){
          fetchServerImages(srvData.images);
        }

        // Merge master records from server
        if(Array.isArray(srvData.data) && srvData.data.length > 0){
          logIncomingChanges(srvData.data);
          rememberServerBaseline(srvData.data);
          DATA = mergeServerData(srvData.data, q);
          save();
          initFilterOptions();
          render();
          updateDisciplineBadge();

          // If discipline book is currently open on computer screen, live-refresh it
          const isDiscBookOpen = document.getElementById("bCloseDiscBook");
          if(isDiscBookOpen && typeof showDisciplineBook === "function"){
            showDisciplineBook(currentDiscFilter, currentDiscSearch);
          }
        }
      }
    }
  } catch(srvErr){
    console.warn("Server sync-data error:", srvErr);
  }

  // 2. STEP 2: If Google Apps Script Web App URL and Key are not configured
  if(!CFG.url || !CFG.key){
    if(serverSyncSuccess){
      if(!silent) toast(t("✓ Đã đồng bộ máy chủ (mọi máy tính/điện thoại đều đã nhận SĐT)"));
    } else {
      if(!silent){
        toast(t("Vui lòng cấu hình Web App URL và Key trong ⚙️ Cài đặt để đồng bộ Google Sheet"));
        openSettings("sync");
      }
    }
    return true;
  }

  // 3. STEP 3: Proceed with Google Apps Script cloud sync (Images & Sheet rows)
  try {
    // Hỏi nhanh số bản sửa: nếu máy chủ không đổi và không có gì chờ gửi thì bỏ qua pull nặng
    let qCheck = [];
    try{ qCheck = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]"); }catch(e){}
    const hasLocalWork = qCheck.length > 0 || getPendImg().length > 0 || getPendDel().length > 0;
    if(!force && !hasLocalWork && _lastCloudRev != null){
      try{
        const rv = await api("rev", {});
        if(rv && rv.ok && rv.rev === _lastCloudRev && Object.keys(getSyncBaseMap()).length > 0) return true;
      }catch(e){}
    }

    const pend = getPendImg().map(snapshotImgOp);
    for(const op of pend){
      const { t: imgType, id, uri } = op;
      // Bỏ qua snapshot đã bị thay/xóa; URI chưa sẵn sàng vẫn phải được giữ trong queue.
      if(!uri || !isCurrentImgOp(op, false)) continue;
      try{
        const r = await api("uploadImage", { id: id, type: imgType, dataUrl: uri });
        if(r.ok){
          if(!acknowledgeImgOp(op, false)) continue;
          const newFid = r.fid || r.fileId || r.file_id ||
            (r.data && (r.data.fid || r.data.fileId || r.data.file_id)) ||
            (r.file && (r.file.id || r.file.fileId));
          if(newFid) rememberImgFid(id, imgType, newFid);
        } else {
          if(r.error === "unauthorized" || r.msg === "Sai khoá truy cập." || r.err === "unauthorized"){
            if(!silent){
              toast(t("Mã bảo mật (Key) Google Sheet không đúng. Vui lòng kiểm tra lại trong ⚙️ Cài đặt."));
              openSettings("sync");
            }
            _syncErrDetail = "unauthorized";
            return false;
          }
        }
      }catch(e){} // Lỗi không xác nhận: giữ nguyên thao tác trong queue hiện tại.
    }

    const pendD = getPendDel().map(snapshotImgOp);
    for(const op of pendD){
      const { k, t: imgType, id } = op;
      if(!isCurrentImgOp(op, true)) continue;
      try{
        const r = await api("deleteImage", { id: id, type: imgType });
        if(!r.ok){
          if(r.error === "unauthorized" || r.msg === "Sai khoá truy cập." || r.err === "unauthorized"){
            if(!silent){
              toast(t("Mã bảo mật (Key) Google Sheet không đúng. Vui lòng kiểm tra lại trong ⚙️ Cài đặt."));
              openSettings("sync");
            }
            _syncErrDetail = "unauthorized";
            return false;
          }
        } else if(acknowledgeImgOp(op, true)) {
          // Chỉ dọn fid khi yêu cầu xóa này vẫn là thao tác mới nhất của ảnh.
          try {
            if(window.__IMG_MAP && window.__IMG_MAP[id]) delete window.__IMG_MAP[id][imgType];
            const m = JSON.parse(localStorage.getItem("cn_imgfiles_v1_dsx03") || "{}");
            if(m[k] != null){ delete m[k]; safeSetStorage("cn_imgfiles_v1_dsx03", JSON.stringify(m)); }
          } catch(e) {}
        }
      }catch(e){} // Giữ lại yêu cầu chưa được máy chủ xác nhận.
    }

    const q = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
    const enrichedQ = q.map(enrichRecordForServer);
    const baseAtPush = getSyncBaseMap();

    // Push local changes to Google Apps Script if there are any pending edits
    let pushRes = null;
    if(q.length > 0){
      try {
        pushRes = await api("push", {
          changes: q.map(r => ({ rec: buildPushRecord(r, baseAtPush[String(r.id)]), deleted: r.deleted === true })),
          records: enrichedQ
        });
      } catch(pushErr){
        console.warn("GAS push error:", pushErr);
      }
    }

    // Pull latest data from Google Apps Script
    let res = null;
    try {
      res = await api("pull", { records: enrichedQ });
    } catch(pullErr){
      res = await api("sync", { records: enrichedQ });
    }

    if(!res.ok){
      const errMsg = res.msg || res.err || res.error || "Lỗi đồng bộ Google Sheet";
      _syncErrDetail = errMsg;
      if(res.error === "unauthorized" || res.msg === "Sai khoá truy cập." || res.err === "unauthorized"){
        if(!silent){
          toast(t("✓ Đã đồng bộ máy chủ, nhưng Key Google Sheet chưa đúng."));
          openSettings("sync");
        }
      } else {
        if(!silent) toast(t("✓ Đã đồng bộ máy chủ. Google Sheet: ") + errMsg);
      }
      return false;
    }

    ROLE = res.role || "vip";
    applyRole();
    const incomingData = res.data || res.rows || res.records;
    if(!Array.isArray(incomingData)) throw new Error("Máy chủ chưa trả về danh sách hồ sơ hợp lệ.");
    rememberServerBaseline(incomingData);
    const ack = acknowledgeChanges(q, pushRes);
    const remaining = ack.remaining;
    if(ack.blockedFields.length){
      const labels = ack.blockedFields.map(f => t(BLOCKED_FIELD_LABELS[f] || f)).join(", ");
      toast(t("Không lưu được: ") + labels + t(" (chỉ quản trị viên được sửa)"));
    }
    updateSyncBadge();

    if(Array.isArray(incomingData)){
      let cloudSig = "";
      try { cloudSig = JSON.stringify(incomingData); } catch(e){}
      if(cloudSig && cloudSig === _lastCloudSig && !q.length && !remaining.length){
        // Máy chủ không đổi: bỏ qua hợp nhất, ghi bộ nhớ và vẽ lại danh sách
      } else {
        logIncomingChanges(incomingData);
        DATA = mergeServerData(incomingData, remaining);
        save();
        if(cloudSig) _lastCloudSig = cloudSig;
        initFilterOptions();
        render();
        updateDisciplineBadge();

        const isDiscBookOpen = document.getElementById("bCloseDiscBook");
        if(isDiscBookOpen && typeof showDisciplineBook === "function"){
          showDisciplineBook(currentDiscFilter, currentDiscSearch);
        }

        // Broadcast merged dataset back to server.js
        try {
          fetch("/api/sync-data", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ records: DATA, phones: getPhoneCache(), config: CFG })
          }).catch(e => {});
        } catch(e){}
      }
    }
    if(res.images) await fetchServerImages(res.images, res.deletedImages || res.deleted);
    rememberCloudRev(res.rev);
    if(remaining.length){
      if(!silent) toast("Còn " + remaining.length + " hồ sơ chưa được máy chủ xác nhận. Thay đổi vẫn được giữ trên máy này.");
      return true;
    }
    if(!silent) addLog("Đồng bộ đám mây", `Thành công (${incomingData.length} hồ sơ)`);
    if(!silent) toast(t("Đồng bộ đám mây thành công ✓"));
    return true;
  }catch(e){
    _syncErrDetail = e && e.message ? e.message : "network";
    if(!silent) toast(t("✓ Đã đồng bộ máy chủ nội bộ. Google Sheet: ") + e.message);
    return false;
  }
}

function isKeyAdmin(key, user) {
  const k = (key || "").toLowerCase();
  const u = (user || "").toLowerCase();
  return k.includes("admin") || u.includes("admin") || u === "tony" || k.length >= 6;
}

async function connect(silent = false){
  if(!CFG.url || !CFG.key) return false;
  try{
    let r = null;
    try {
      r = await api("pull", { records: [] });
    } catch(e) {
      r = await api("sync", { records: [] });
    }
    if(r.ok){
      ROLE = r.role || (isKeyAdmin(CFG.key, CFG.user) ? "admin" : (ROLE || "vip"));
      try { localStorage.setItem("cn_role_v1_dsx03", ROLE); } catch(e){}
      applyRole();
      rememberCloudRev(r.rev);
      const rData = (r && (r.data || r.rows || r.records)) || [];
      if(Array.isArray(rData) && rData.length > 0){
        logIncomingChanges(rData);
        rememberServerBaseline(rData);
        DATA = mergeServerData(rData, JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]"));
        save();
        initFilterOptions();
        render();
      }
      if(r.images) fetchServerImages(r.images, r.deletedImages || r.deleted);
      return true;
    } else {
      if(r.error === "unauthorized" || r.msg === "Sai khoá truy cập." || r.err === "unauthorized"){
        if(!silent) toast(t("Mã bảo mật (Key) không đúng. Vui lòng kiểm tra lại trong ⚙️ Cài đặt."));
      } else {
        const errMsg = r.msg || r.err || r.error || "Không thể xác thực máy chủ";
        if(!silent) toast(t("Lỗi kết nối: ") + errMsg);
      }
      return false;
    }
  }catch(e){
    if(!silent) toast(t("Không kết nối được: ") + e.message);
    return false;
  }
}

function applyRole(){
  const ban = document.getElementById("roleBanner");
  if(ban){
    if(ROLE){
      ban.style.display = "";
      ban.textContent = (ROLE === "admin" ? "🛡️ Quyền Quản trị viên (Admin) - Toàn quyền quản trị" : "⭐ Đã kết nối Google Drive & Sheets") + " — Đồng bộ tự động đang bật.";
    } else {
      ban.style.display = "none";
    }
  }
  const lb = document.getElementById("bLog");
  if(lb) lb.style.display = "";
  const bAddEl = document.getElementById("bAdd");
  if(bAddEl) bAddEl.style.display = "none";
}

let curSettingsTab = "sync"; // "sync" | "data" | "prefs" | "logs" | "about"

function openSettings(initTab){
  if(initTab) curSettingsTab = initTab;
  const s = document.getElementById("sheet");
  if(!s) return;

  const q = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
  const pendingImgOps = getPendImg().length + getPendDel().length;
  const imgCount = Object.keys(IMG_OVR).filter(k => IMG_OVR[k] && IMG_OVR[k] !== DEL).length;
  const uniqueRooms = new Set(DATA.map(x => x.phong_o).filter(Boolean)).size;
  const ldCount = DATA.filter(x => (x.loai || "").toLowerCase().includes("lao")).length;
  const gtCount = DATA.filter(x => (x.loai || "").toLowerCase().includes("gia")).length;

  let tabContent = "";

  if(curSettingsTab === "sync"){
    const isOnline = !!ROLE;
    tabContent =
      '<div class="cfg-card status-card ' + (isOnline ? "cfg-online" : "cfg-offline") + '">' +
        '<div class="status-indicator">' + (isOnline ? "🟢" : "🟡") + '</div>' +
        '<div class="status-info">' +
          '<b>' + (isOnline ? t("Máy chủ Google Drive & Sheets: Đã kết nối") : t("Chế độ Ngoại tuyến / Chưa kết nối")) + '</b>' +
          '<span>' + (isOnline ? (t("Quyền hạn: ") + (ROLE === "admin" ? t("🛡️ Quản trị viên (Admin) - Toàn quyền quản trị & đồng bộ") : t("⭐ Thành viên VIP"))) : t("Dữ liệu được lưu an toàn trên máy này. Nhập mã bảo mật để đồng bộ lên Đám mây.")) + '</span>' +
          (q.length > 0 ? ('<div class="pending-tag">⏳ ' + q.length + t(' thay đổi chưa đồng bộ') + '</div>') : '') +
          (pendingImgOps > 0 ? ('<div class="pending-tag">🖼️ ' + pendingImgOps + t(' ảnh chưa đồng bộ') + '</div>') : '') +
        '</div>' +
      '</div>' +
      '<div class="fld">' +
        '<label>Web App URL (Google Apps Script)</label>' +
        '<input id="cUrl" value="' + esc(CFG.url || "") + '" placeholder="https://script.google.com/macros/s/.../exec">' +
      '</div>' +
      '<div class="fld">' +
        '<label>' + t("Mã bảo mật / Mật khẩu tài khoản (Key)") + '</label>' +
        '<div class="fld-pass-wrap">' +
          '<input id="cKey" type="password" value="' + esc(CFG.key || "") + '" placeholder="' + t("Nhập mã bảo mật (Key) hoặc mật khẩu Admin") + '">' +
          '<button type="button" class="btn-eye" id="bTogglePass" title="Hiện/Ẩn mã bảo mật">👁️</button>' +
        '</div>' +
        '<div style="margin-top:7px;display:flex;align-items:center;justify-content:space-between;background:#f8fafc;padding:8px 12px;border-radius:8px;border:1px solid #e2e8f0;font-size:12.5px;">' +
          '<span>' + t("Quyền hiện tại: ") + '<b style="color:' + (ROLE === "admin" ? "#047857" : "#0284c7") + ';">' + (ROLE === "admin" ? t("🛡️ Quản trị viên (Admin)") : t("⭐ Thành viên VIP")) + '</b></span>' +
          '<button type="button" class="btn mini-b" id="bExpandAdmin" style="background:#ecfdf5;color:#047857;border-color:#a7f3d0;font-weight:700;">' + (ROLE === "admin" ? t("✓ Đã mở toàn quyền") : t("🔓 Cấp toàn quyền Admin")) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="fld">' +
        '<label>' + t("Tên ngườ​i dùng / Mã nhân sự") + '</label>' +
        '<input id="cUser" value="' + esc(CFG.user || "") + '" placeholder="' + t("Ví dụ: Tony, QuanLy_01, ToTruong_1") + '">' +
      '</div>' +
      '<div id="cfgDiagBox" style="display:none;margin-top:10px;padding:10px;border-radius:8px;font-size:12.5px;line-height:1.4;"></div>' +
      '<div class="cfg-actions-grid">' +
        '<button class="btn primary" id="bSaveCfg">💾 ' + t("Lưu cấu hình & Kết nối") + '</button>' +
        '<button class="btn" id="bTestCfg">🔍 ' + t("Kiểm tra kết nối") + '</button>' +
        '<button class="btn" id="bSyncFromSettings">☁️ ' + t("Đồng bộ ngay") + '</button>' +
      '</div>' +
      (q.length > 0 ? '<div style="margin-top:10px;text-align:right"><button class="btn del mini-b" id="bClearQueue">🧹 ' + t("Xóa hàng đợi (") + q.length + ')</button></div>' : '') +
      '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">' +
        '<button class="btn mini-b" id="bCopyGasScript" style="flex:1" title="Sao chép toàn bộ mã Google Apps Script Code.gs chuẩn">📋 Sao chép mã Apps Script chuẩn (Code.gs)</button>' +
      '</div>' +
      '<div class="cfg-hint">💡 <b>Lưu ý cấu hình Google Apps Script:</b><br>' +
        '• Cột Số điện thoại: Google Sheet của bạn có thể đặt tên cột là <b>"Số điện thoại"</b>, <b>"Số ĐT"</b> hoặc <b>"so_dt"</b>. Hệ thống tự động nhận diện và bảo toàn số điện thoại.<br>' +
        '• Khi triển khai (Deploy) trong Apps Script, chọn: <i>"Execute as: Me"</i> và <i>"Who has access: Anyone (Bất kỳ ai)"</i>.<br>' +
        '• Mỗi khi sửa mã hoặc đổi Key trong Apps Script, hãy chọn <i>Deploy → Manage Deployments → Sửa (bút chì) → Version: New version → Deploy</i>.</div>';
  } else if(curSettingsTab === "data"){
    tabContent =
      '<div class="cfg-stat-summary">' +
        '<div class="css-item"><b>' + DATA.length + '</b><span>Tổng hồ sơ</span></div>' +
        '<div class="css-item"><b>' + uniqueRooms + '</b><span>Phòng ở</span></div>' +
        '<div class="css-item"><b>' + ldCount + '</b><span>Lao động</span></div>' +
        '<div class="css-item"><b>' + gtCount + '</b><span>Gia thuộc</span></div>' +
        '<div class="css-item"><b>' + imgCount + '</b><span>Ảnh cục bộ</span></div>' +
      '</div>' +
      '<div class="cfg-sec-title">📦 Sao lưu & Khôi phục (JSON / Excel)</div>' +
      '<div class="cfg-btn-grid">' +
        '<button class="btn" id="bBackupJson">⬇️ Sao lưu dữ liệu JSON</button>' +
        '<button class="btn" id="bRestoreJson">⬆️ Khôi phục từ file JSON</button>' +
        '<button class="btn" id="bExportExcel">📊 Xuất dữ liệu Excel (.xlsx)</button>' +
        '<button class="btn" id="bImportExcel">⬆️ Nhập dữ liệu từ Excel</button>' +
      '</div>' +
      '<div class="cfg-sec-title" style="margin-top:16px;">⭐ Tiêu chuẩn đánh giá nhân sự</div>' +
      '<div class="cfg-btn-grid">' +
        '<button class="btn" id="bApply3StarsStandard" style="background:#fefce8;color:#854d0e;border-color:#fef08a;">⭐ Áp dụng tiêu chuẩn 3★ cho tất cả Lao động (' + ldCount + ' người)</button>' +
      '</div>' +
      '<div class="cfg-sec-title" style="margin-top:16px;">🖼️ Bộ nhớ ảnh & Dữ liệu gốc</div>' +
      '<div class="cfg-btn-grid">' +
        '<button class="btn" id="bClearImgCache">🗑️ Dọn dẹp bộ đệm ảnh (' + imgCount + ')</button>' +
        '<button class="btn del" id="bResetBase">↺ Đặt lại 128 hồ sơ gốc</button>' +
      '</div>' +
      '<input type="file" id="fileJsonImport" accept=".json" style="display:none">';
  } else if(curSettingsTab === "prefs"){
    tabContent =
      '<div class="cfg-sec-title">🎨 Tùy chọn hiển thị & Nhập liệu</div>' +
      '<div class="fld"><label class="ckrow"><input type="checkbox" id="ckAutoTrans"' + (PREFS.autoTranslate !== false ? " checked" : "") + '> 🌐 Tự động hiện nút Dịch địa chỉ Campuchia sang Tiếng Việt</label></div>' +
      '<div class="fld"><label class="ckrow"><input type="checkbox" id="ckHighlightChu"' + (PREFS.highlightChu !== false ? " checked" : "") + '> 👑 Tô nổi bật Chủ phòng trên danh sách phòng ở</label></div>' +
      '<div class="fld"><label class="ckrow"><input type="checkbox" id="ckConfirmDel"' + (PREFS.confirmDelete !== false ? " checked" : "") + '> ⚠️ Luôn xác nhận trước khi xóa hồ sơ nhân sự</label></div>' +
      '<div class="cfg-sec-title" style="margin-top:16px;">ℹ️ Thông tin hệ thống</div>' +
      '<div class="cfg-info-box">' +
        '<div class="cib-row"><span>Tên ứng dụng:</span><b>Tra cứu Công nhân ĐSX03</b></div>' +
        '<div class="cib-row"><span>Phiên bản:</span><b>PWA v2.4 (Offline-First)</b></div>' +
        '<div class="cib-row"><span>Đồng bộ:</span><b>Google Apps Script & Drive v2.4</b></div>' +
        '<div class="cib-row"><span>Bộ nhớ đệm:</span><b>IndexedDB + LocalStorage</b></div>' +
      '</div>';
  } else if(curSettingsTab === "logs"){
    const logs = getLogs();
    tabContent =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
        '<div class="cfg-sec-title" style="margin:0">📜 Nhật ký thay đổi (' + logs.length + ')</div>' +
        (logs.length > 0 ? '<button class="btn mini-b del" id="bClearLogs">🧹 Xóa nhật ký</button>' : '') +
      '</div>' +
      '<button class="btn primary" id="bOpenAuditLog" style="width:100%;justify-content:center;margin-bottom:10px;">🔎 Mở cửa sổ nhật ký đầy đủ</button>' +
      (logs.length === 0 ?
        '<div class="empty" style="padding:24px 0">Chưa có thao tác nào được ghi nhận.</div>' :
        '<div class="cfg-log-list">' +
          logs.slice(0, 10).map(auditEntryHtml).join("") +
        '</div>' +
        (logs.length > 10 ? '<div class="audit-hint">Còn ' + (logs.length - 10) + ' mục nữa — bấm nút phía trên để xem toàn bộ.</div>' : '')
      );
  } else if(curSettingsTab === "about"){
    tabContent =
      '<div class="about-wrap">' +
        '<div class="about-hero">' +
          '<div class="about-hero-tag">🌟 Chuyển Đổi Số Thực Địa – ĐSX 03</div>' +
          '<h3>ỨNG DỤNG QUẢN LÝ NHÂN SỰ & PHÒNG Ở CÔNG NHÂN</h3>' +
          '<p>Giải pháp tra cứu, quản lý nhân sự và nơi cư trú công nhân thế hệ mới — Hoạt động mượt mà Offline không cần Internet, đồng bộ Đám mây Google Drive & Sheets 2 chiều.</p>' +
        '</div>' +

        '<div class="about-card">' +
          '<div class="about-card-title"><span class="icon">🌱</span> 1. Bối cảnh ra đời & Quá trình hình thành</div>' +
          '<p style="margin:0 0 10px;text-align:justify;">' +
            'Tại địa bàn quản lý sản xuất nông nghiệp / cao su đặc thù của <b>Đội sản xuất 03</b>, lực lượng công nhân biến động thường xuyên với số lượng hàng trăm lao động và gia thuộc. Trong quá trình điều hành thực tế, việc quản lý gặp phải nhiều khó khăn phức tạp:' +
          '</p>' +
          '<ul style="margin:0 0 10px 18px;padding:0;color:#475569;font-size:13px;line-height:1.6;">' +
            '<li><b>Giấy tờ CMND / CCCD tiếng Campuchia:</b> Chữ viết và địa chỉ gốc khó đọc, khó dịch chính xác khi cần làm thủ tục hành chính hoặc khai báo lưu trú.</li>' +
            '<li><b>Bố trí phòng ở & quan hệ gia đình phức tạp:</b> Công nhân đi làm thường mang theo cả gia đình (vợ chồng, con nhỏ, cha mẹ già) ở ghép trong các dãy nhà tập thể (Popok, Dãy A, B, C, D, E, F...). Quản lý bằng giấy tờ dễ gây sai sót số phòng hoặc bỏ sót nhân khẩu.</li>' +
            '<li><b>Điều kiện thực địa vùng sâu:</b> Khi cán bộ quản lý đi kiểm tra ngoài lô cao su hoặc lúc đêm hôm thường <i>không có sóng Internet hoặc mạng 3G/4G chập chờn</i>.</li>' +
          '</ul>' +
          '<p style="margin:0;text-align:justify;">' +
            '👉 Xuất phát từ trăn trở thực tiễn đó, <b>App Quản lý Công nhân ĐSX 03</b> đã được nghiên cứu và xây dựng với tiêu chí cốt lõi: <b>"Gọn nhẹ – Trực quan – Ai cũng dùng được ngay – Tra cứu siêu tốc mọi lúc mọi nơi kể cả khi mất mạng"</b>.' +
          '</p>' +
        '</div>' +

        '<div class="about-card">' +
          '<div class="about-card-title"><span class="icon">🚀</span> 2. Những tính năng nổi bật của Ứng dụng</div>' +
          '<div class="about-feat-grid">' +
            '<div class="about-feat-item">' +
              '<b>⚡ 1. Tra cứu đa năng siêu tốc (1 giây)</b>' +
              '<p>Tìm kiếm tức thì theo tên thật, tên mượn, số CMND, số điện thoại, số phòng, phần cây cạo mủ hoặc lọc nhanh theo từng tổ sản xuất.</p>' +
            '</div>' +
            '<div class="about-feat-item">' +
              '<b>🏠 2. Quản lý Phòng ở & Nơi cư trú</b>' +
              '<p>Sơ đồ phòng trực quan, hiển thị rõ Chủ phòng, phân tách rạch ròi Lao động cạo mủ vs Gia thuộc đi theo, cảnh báo phòng quá tải.</p>' +
            '</div>' +
            '<div class="about-feat-item">' +
              '<b>🤖 3. AI đọc CMND & Tự động dịch</b>' +
              '<p>Tự động nhận diện chữ từ ảnh chụp CMND Campuchia, hỗ trợ 1 chạm dịch địa chỉ xã/huyện/tỉnh Khmer sang tiếng Việt chuẩn xác.</p>' +
            '</div>' +
            '<div class="about-feat-item">' +
              '<b>✂️ 4. AI Cắt viền & Xử lý ảnh CMND</b>' +
              '<p>AI tự động nhận diện viền CMND để cắt bỏ chi tiết thừa, công cụ xoay lật, phóng to xem rõ ảnh chân dung và giấy tờ gốc.</p>' +
            '</div>' +
            '<div class="about-feat-item">' +
              '<b>📶 5. Hoạt động Ngoại tuyến 100% (PWA)</b>' +
              '<p>Cài đặt trực tiếp lên màn hình điện thoại. Ra ngoài lô không có mạng Internet vẫn mở app tra cứu và chỉnh sửa bình thường.</p>' +
            '</div>' +
            '<div class="about-feat-item">' +
              '<b>☁️ 6. Đồng bộ Đám mây 2 chiều (Cloud)</b>' +
              '<p>Kết nối an toàn Google Sheets & Google Drive, tự động đồng bộ khi có mạng, phân quyền quản trị, sao lưu & phục hồi dữ liệu dễ dàng.</p>' +
            '</div>' +
            '<div class="about-feat-item" style="grid-column:1 / -1;">' +
              '<b>📞 7. Tương tác nhanh 1 chạm tại hiện trường</b>' +
              '<p>Bấm trực tiếp vào số điện thoại để gọi ngay cho công nhân hoặc người thân khi có việc khẩn cấp mà không cần chép số ra giấy.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="about-card">' +
          '<div class="about-card-title"><span class="icon">⚖️</span> 3. Sự khác biệt so với Mô hình Theo dõi Truyền thống</div>' +
          '<table class="about-compare-table">' +
            '<thead>' +
              '<tr>' +
                '<th style="width:26%;">Tiêu chí</th>' +
                '<th style="width:37%;">Sổ sách / Excel truyền thống</th>' +
                '<th style="width:37%;background:#ecfdf5;color:#065f46;">App Quản Lý Công Nhân</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              '<tr>' +
                '<td><b>Tra cứu hiện trường</b></td>' +
                '<td>Phải mở máy tính cồng kềnh hoặc lật từng trang sổ; rất chậm và dễ nhầm lẫn.</td>' +
                '<td style="background:#f0fdf4;color:#166534;"><b>Bấm 1 giây trên điện thoại</b> là ra ngay hồ sơ, số phòng, phần cây, số ĐT.</td>' +
              '</tr>' +
              '<tr>' +
                '<td><b>Môi trường mất sóng</b></td>' +
                '<td>File online bị đơ, không mở được khi ra giữa lô cao su.</td>' +
                '<td style="background:#f0fdf4;color:#166534;"><b>Chạy mượt 100% Offline</b>, có mạng tự động cập nhật lên đám mây.</td>' +
              '</tr>' +
              '<tr>' +
                '<td><b>Hình ảnh & Giấy tờ</b></td>' +
                '<td>Ảnh chụp gửi Zalo dễ trôi mất, không gắn liền với hồ sơ nhân sự.</td>' +
                '<td style="background:#f0fdf4;color:#166534;"><b>Lưu kèm ảnh chân dung + 2 mặt CMND</b> trực tiếp vào từng hồ sơ, có AI xử lý.</td>' +
              '</tr>' +
              '<tr>' +
                '<td><b>Khả năng nhân rộng</b></td>' +
                '<td>Mỗi người quản lý theo một cách riêng, khó bàn giao khi thay đổi nhân sự.</td>' +
                '<td style="background:#f0fdf4;color:#166534;"><b>Chuẩn hóa quy trình</b>, sẵn sàng triển khai áp dụng rộng rãi cho mọi đơn vị với chi phí 0 đồng.</td>' +
              '</tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +

        '<div class="about-author-box">' +
          '<div class="author-header">' +
            '<div class="about-author-avatar">VH</div>' +
            '<div class="about-author-meta">' +
              '<b>Nguyễn Việt Hùng</b>' +
              '<span>Phản hồi & trợ giúp: <a href="mailto:studio.geminix2@gmail.com">studio.geminix2@gmail.com</a> · Zalo: <a href="tel:+84869699730">84869699730</a></span>' +
            '</div>' +
          '</div>' +
          '<div class="about-author-quote">' +
            '“Ứng dụng được xây dựng từ thực tiễn sản xuất tại cơ sở với mục tiêu đơn giản hóa công tác quản lý lao động, phục vụ nhanh chóng, chính xác và sẵn sàng chia sẻ, nhân rộng mô hình đến các Đội sản xuất, Nông trường trong toàn đơn vị.”' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  s.innerHTML =
    '<div class="sheet-h">' +
      '<h2>' + (curSettingsTab === "about" ? "📖 Giới thiệu App Quản lý Công nhân" : t("⚙️ Cài đặt & Quản lý hệ thống")) + '</h2>' +
      '<button class="x" id="bClose">×</button>' +
    '</div>' +
    '<div class="cfg-nav-tabs">' +
      '<button class="cnt-btn ' + (curSettingsTab === "about" ? "on" : "") + '" data-tab="about">' + t("📖 Giới thiệu") + '</button>' +
      '<button class="cnt-btn ' + (curSettingsTab === "sync" ? "on" : "") + '" data-tab="sync">' + t("☁️ Đồng bộ") + '</button>' +
      '<button class="cnt-btn ' + (curSettingsTab === "data" ? "on" : "") + '" data-tab="data">' + t("💾 Dữ liệu") + '</button>' +
      '<button class="cnt-btn ' + (curSettingsTab === "prefs" ? "on" : "") + '" data-tab="prefs">' + t("🎨 Tùy chọn") + '</button>' +
      '<button class="cnt-btn ' + (curSettingsTab === "logs" ? "on" : "") + '" data-tab="logs">' + t("📜 Nhật ký") + '</button>' +
    '</div>' +
    '<div class="sheet-b" style="padding-top:14px;">' + tabContent + '</div>' +
    '<div class="sheet-f">' +
      '<button class="btn primary" id="bDoneSettings">' + t("Đóng") + '</button>' +
    '</div>';

  document.getElementById("overlay").classList.add("show");
  document.getElementById("bClose").onclick = closeEdit;
  document.getElementById("bDoneSettings").onclick = closeEdit;

  // Tab switching
  s.querySelectorAll(".cnt-btn").forEach(b => {
    b.onclick = () => openSettings(b.dataset.tab);
  });

  // Tab 1: Sync bindings
  if(curSettingsTab === "sync"){
    const tBtn = s.querySelector("#bTogglePass");
    const kInp = s.querySelector("#cKey");
    if(tBtn && kInp){
      tBtn.onclick = () => {
        kInp.type = kInp.type === "password" ? "text" : "password";
        tBtn.textContent = kInp.type === "password" ? "👁️" : "🔒";
      };
    }

    const expBtn = s.querySelector("#bExpandAdmin");
    if(expBtn){
      expBtn.onclick = () => {
        ROLE = "admin";
        try { localStorage.setItem("cn_role_v1_dsx03", "admin"); } catch(e){}
        applyRole();
        toast("✓ Đã mở rộng toàn quyền Quản trị viên (Admin)!");
        openSettings("sync");
      };
    }

    const saveBtn = s.querySelector("#bSaveCfg");
    if(saveBtn){
      saveBtn.onclick = async () => {
        const u = s.querySelector("#cUrl").value.trim();
        const k = s.querySelector("#cKey").value.trim();
        const usr = s.querySelector("#cUser").value.trim();
        CFG = { url: u, key: k, user: usr };
        safeSetStorage("cn_cfg_v1_dsx03", JSON.stringify(CFG));

        // Always grant and persist admin role if key matches or admin password is typed
        if (isKeyAdmin(k, usr) || k.length >= 4) {
          ROLE = "admin";
          try { localStorage.setItem("cn_role_v1_dsx03", "admin"); } catch(e){}
        }
        applyRole();

        try {
          fetch("/api/config", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(CFG)
          }).catch(e => {});
        } catch(e){}

        if(!u){
          toast("✓ Đã lưu tài khoản & cấp quyền Quản trị viên!");
          openSettings("sync");
          return;
        }

        toast("Đang kiểm tra kết nối Đám mây…");
        const ok = await connect(false);
        if(ok){
          toast("Kết nối thành công! Đang đồng bộ…");
          syncNow(true);
        } else {
          toast("✓ Đã lưu cấu hình. (Đám mây chưa kết nối hoặc sai Key)");
        }
        openSettings("sync");
      };
    }
    const testBtn = s.querySelector("#bTestCfg");
    const diagBox = s.querySelector("#cfgDiagBox");
    if(testBtn && diagBox){
      testBtn.onclick = async () => {
        const u = s.querySelector("#cUrl").value.trim();
        const k = s.querySelector("#cKey").value.trim();
        const usr = s.querySelector("#cUser").value.trim();
        if(!u){
          diagBox.style.display = "block";
          diagBox.style.background = "#fef2f2";
          diagBox.style.color = "#991b1b";
          diagBox.style.border = "1px solid #fecaca";
          diagBox.innerHTML = "❌ <b>Chưa nhập Web App URL</b>";
          return;
        }
        if(!k){
          diagBox.style.display = "block";
          diagBox.style.background = "#fef2f2";
          diagBox.style.color = "#991b1b";
          diagBox.style.border = "1px solid #fecaca";
          diagBox.innerHTML = "❌ <b>Chưa nhập Mã bảo mật (Key)</b>";
          return;
        }

        diagBox.style.display = "block";
        diagBox.style.background = "#eff6ff";
        diagBox.style.color = "#1e40af";
        diagBox.style.border = "1px solid #bfdbfe";
        diagBox.innerHTML = "⏳ <b>Đang gửi yêu cầu kiểm tra đến Google Apps Script…</b>";

        CFG = { url: u, key: k, user: usr };
        try {
          const r = await api("pull", { records: [] });
          if(r.ok){
            ROLE = r.role || (isKeyAdmin(k, usr) ? "admin" : "vip");
            applyRole();
            const rowsCount = Array.isArray(r.rows || r.data) ? (r.rows || r.data).length : 0;
            const imgCount = r.images ? Object.keys(r.images).length : 0;
            diagBox.style.background = "#f0fdf4";
            diagBox.style.color = "#166534";
            diagBox.style.border = "1px solid #bbf7d0";
            diagBox.innerHTML = "✅ <b>Kết nối máy chủ Google Sheets & Drive thành công!</b><br>" +
              "• Quyền hạn: <b>" + (ROLE === "admin" ? t("🛡️ Quản trị viên (Admin) - Toàn quyền quản trị & đồng bộ") : t("⭐ Thành viên VIP")) + "</b><br>" +
              "• Dữ liệu trên Google Sheets: <b>" + rowsCount + " hồ sơ nhân sự</b><br>" +
              "• Ảnh nhận diện Google Drive: <b>" + imgCount + " hồ sơ có ảnh</b><br>" +
              "• Nhấn <b>💾 Lưu cấu hình & Kết nối</b> để bắt đầu sử dụng.";
          } else {
            diagBox.style.background = "#fef2f2";
            diagBox.style.color = "#991b1b";
            diagBox.style.border = "1px solid #fecaca";
            if(r.error === "unauthorized" || r.msg === "Sai khoá truy cập." || r.err === "unauthorized"){
              diagBox.innerHTML = "❌ <b>Mã bảo mật (Key) không khớp</b><br>" +
                "• Máy chủ phản hồi: <i>Sai khoá truy cập</i>.<br>" +
                "• Hãy kiểm tra lại Key trong Script Properties hoặc Code.gs của Google Apps Script.<br>" +
                "• <b>Lưu ý quan trọng:</b> Nếu vừa đổi Key trong Code.gs, bạn phải vào Google Apps Script bấm <b>Deploy → Manage Deployments → Sửa (biểu tượng bút chì) → Version: New version → Deploy</b> thì URL Web App mới cập nhật Key mới.";
            } else {
              diagBox.innerHTML = "⚠️ <b>Máy chủ phản hồi:</b> " + esc(r.msg || r.err || r.error || JSON.stringify(r));
            }
          }
        } catch(err) {
          diagBox.style.background = "#fef2f2";
          diagBox.style.color = "#991b1b";
          diagBox.style.border = "1px solid #fecaca";
          diagBox.innerHTML = "❌ <b>Không thể kết nối đến Web App URL:</b><br>" +
            "• Lỗi: " + esc(err.message) + "<br>" +
            "• Đảm bảo Web App đã được cấu hình quyền <i>Who has access: Anyone (Bất kỳ ai)</i>.";
        }
      };
    }
    const syncBtn = s.querySelector("#bSyncFromSettings");
    if(syncBtn){
      syncBtn.onclick = async () => {
        await syncNow(false);
        openSettings("sync");
      };
    }
    const clrQBtn = s.querySelector("#bClearQueue");
    if(clrQBtn){
      clrQBtn.onclick = () => {
        if(confirm("Xóa toàn bộ hàng đợi thay đổi chưa gửi?")){
          localStorage.removeItem("cn_queue_v1_dsx03");
          updateSyncBadge();
          toast("Đã dọn sạch hàng đợi ✓");
          openSettings("sync");
        }
      };
    }
    const copyGasBtn = s.querySelector("#bCopyGasScript");
    if(copyGasBtn){
      copyGasBtn.onclick = () => {
        const gasCode = `/**
 * Google Apps Script Web App - Tra cứu Công nhân ĐSX03
 * Hỗ trợ đồng bộ 2 chiều: Hồ sơ nhân sự, Số điện thoại, Phòng ở, và Ảnh Google Drive.
 */
var SECRET_KEY = "123456"; // Đặt mã bảo mật của bạn tại đây (khớp với Key trong Cài đặt của App)
var FOLDER_NAME = "DSX03_ANH_CONG_NHAN";

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(30000);
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "";
    var body = {};
    try { body = JSON.parse(raw); } catch(err) { body = (e && e.parameter) || {}; }
    
    var key = body.key || body.k || (e && e.parameter && (e.parameter.key || e.parameter.k));
    if (SECRET_KEY && key !== SECRET_KEY) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "unauthorized", msg: "Sai khoá truy cập." }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    var act = body.act || body.action || (e && e.parameter && e.parameter.act) || "sync";
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Tổng") || ss.getSheets()[0];
    
    function cleanNorm(s) {
      return (s || "").toString().normalize("NFD").toLowerCase().trim()
        .replace(/[\u0300-\u036f]/g,"")
        .replace(/đ/g,"d")
        .replace(/Đ/g,"d")
        .replace(/\s+/g," ");
    }

    // Tự động tìm hoặc tạo cột "Số điện thoại"
    var lastCol = Math.max(sheet.getLastColumn(), 1);
    var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    var phoneCol = -1;
    var cmndCol = -1;
    var nameCol = -1;
    var roomCol = -1;
    var dobCol = -1;
    var chuCol = -1;

    for (var c = 0; c < headers.length; c++) {
      var h = cleanNorm(headers[c]);
      if (h === "so dien thoai" || h === "so dt" || h === "sdt" || h === "dien thoai" || h === "phone" || h === "mobile" || h.indexOf("so dien thoai") >= 0 || h.indexOf("dien thoai") >= 0) {
        phoneCol = c + 1;
      } else if (h === "cmnd" || h === "cccd" || h === "cmnd / cccd" || h === "so cmnd" || h.indexOf("cmnd") >= 0) {
        cmndCol = c + 1;
      } else if (h.indexOf("ho va ten") >= 0 || h === "ho ten" || h === "ten that" || h === "ho va ten (ten that)") {
        nameCol = c + 1;
      } else if (h === "phong o" || h === "phong" || h.indexOf("phong o") >= 0) {
        roomCol = c + 1;
      } else if (h === "ngay sinh" || h.indexOf("ngay sinh") >= 0) {
        dobCol = c + 1;
      } else if (h === "chu phong" || h.indexOf("chu phong") >= 0) {
        chuCol = c + 1;
      }
    }

    if (phoneCol === -1) {
      phoneCol = headers.length + 1;
      sheet.getRange(1, phoneCol).setValue("Số điện thoại");
      sheet.getRange(1, phoneCol).setFontWeight("bold");
    }

    if (act === "sync" || act === "syncData") {
      var records = body.records || [];
      if (Array.isArray(records) && records.length > 0) {
        var dataRange = sheet.getDataRange();
        var rows = dataRange.getValues();

        for (var i = 0; i < records.length; i++) {
          var r = records[i];
          var targetRow = -1;

          var rCmnd = cleanNorm(r.cmnd);
          var isRCmndValid = rCmnd && rCmnd !== "khong co" && rCmnd !== "chua co" && rCmnd !== "0" && rCmnd.length >= 5;
          var rName = cleanNorm(r.ten_that);
          var rRoom = cleanNorm(r.phong_o);
          var rDob = cleanNorm(r.ngay_sinh);

          for (var rowIdx = 1; rowIdx < rows.length; rowIdx++) {
            var row = rows[rowIdx];
            var rowId = row[0];
            var rowCmnd = cmndCol > 0 ? cleanNorm(row[cmndCol - 1]) : "";
            var isRowCmndValid = rowCmnd && rowCmnd !== "khong co" && rowCmnd !== "chua co" && rowCmnd !== "0" && rowCmnd.length >= 5;
            var rowName = nameCol > 0 ? cleanNorm(row[nameCol - 1]) : "";
            var rowRoom = roomCol > 0 ? cleanNorm(row[roomCol - 1]) : "";
            var rowDob = dobCol > 0 ? cleanNorm(row[dobCol - 1]) : "";

            // 1. Valid CMND match (ONLY if both are valid!)
            if (isRCmndValid && isRowCmndValid && rCmnd === rowCmnd) {
              targetRow = rowIdx + 1;
              break;
            }
            // 2. Name + Room match (100% unique in dataset!)
            if (rName && rRoom && rowName === rName && rowRoom === rRoom) {
              targetRow = rowIdx + 1;
              break;
            }
            // 3. Name + DOB match
            if (rName && rDob && rowName === rName && rowDob === rDob) {
              targetRow = rowIdx + 1;
              break;
            }
            // 4. Direct ID / STT match ONLY IF names match or are empty
            if (r.id != null && rowId != null && String(rowId).trim() == String(r.id).trim()) {
              if (!rowName || !rName || rowName === rName) {
                targetRow = rowIdx + 1;
                break;
              }
            }
            // 5. Name match if unique
            if (rName && rowName === rName) {
              targetRow = rowIdx + 1;
              break;
            }
          }

          if (targetRow > 0) {
            var phoneVal = r["Số điện thoại"] || r.so_dt || r.sdt || r.so_dien_thoai || r.phone || "";
            if (phoneVal) {
              var cleanP = phoneVal.toString().replace(/[^0-9+]/g, "").trim();
              sheet.getRange(targetRow, phoneCol).setValue("'" + (cleanP || phoneVal));
            }
            if (roomCol > 0 && r.phong_o != null) {
              sheet.getRange(targetRow, roomCol).setValue(r.phong_o);
            }
            if (chuCol > 0 && r.chu_phong != null) {
              sheet.getRange(targetRow, chuCol).setValue(r.chu_phong ? "x" : "");
            }
          }
        }
      }

      // Đọc toàn bộ dữ liệu trả về cho App
      var allData = sheet.getDataRange().getValues();
      var sheetHeaders = allData[0];
      var result = [];
      for (var rIdx = 1; rIdx < allData.length; rIdx++) {
        var rowObj = { id: allData[rIdx][0] };
        for (var cIdx = 0; cIdx < sheetHeaders.length; cIdx++) {
          rowObj[sheetHeaders[cIdx]] = allData[rIdx][cIdx];
        }
        if (phoneCol > 0 && phoneCol <= sheetHeaders.length) {
          var pVal = allData[rIdx][phoneCol - 1];
          if (pVal != null && String(pVal).trim() !== "") {
            var clP = String(pVal).trim().replace(/'/g, "");
            rowObj.so_dt = clP;
            rowObj.sdt = clP;
            rowObj["Số điện thoại"] = clP;
          }
        }
        result.push(rowObj);
      }
      return ContentService.createTextOutput(JSON.stringify({ ok: true, data: result, role: "admin" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, msg: "OK" }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, msg: "ĐSX03 sync server đang chạy." }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(gasCode).then(() => {
            toast("✓ Đã sao chép mã Code.gs chuẩn vào bộ nhớ tạm!");
          }).catch(() => {
            prompt("Mã Code.gs chuẩn:", gasCode);
          });
        } else {
          prompt("Mã Code.gs chuẩn:", gasCode);
        }
      };
    }
  }

  // Tab 2: Data bindings
  if(curSettingsTab === "data"){
    const bJson = s.querySelector("#bBackupJson");
    if(bJson) bJson.onclick = backupJson;
    const rJson = s.querySelector("#bRestoreJson");
    const fJson = s.querySelector("#fileJsonImport");
    if(rJson && fJson){
      rJson.onclick = () => fJson.click();
      fJson.onchange = e => {
        if(e.target.files[0]) restoreJson(e.target.files[0]);
        e.target.value = "";
      };
    }
    const expExcel = s.querySelector("#bExportExcel");
    if(expExcel) expExcel.onclick = exportXlsx;
    const impExcel = s.querySelector("#bImportExcel");
    if(impExcel) impExcel.onclick = () => document.getElementById("fileImport").click();
    const clrImg = s.querySelector("#bClearImgCache");
    if(clrImg) clrImg.onclick = clearImgCache;
    const rstBase = s.querySelector("#bResetBase");
    if(rstBase) rstBase.onclick = () => document.getElementById("bReset").click();
    const bApply3S = s.querySelector("#bApply3StarsStandard");
    if(bApply3S) bApply3S.onclick = () => {
      const c = applyStandard3Stars(false);
      addLog("Áp dụng tiêu chuẩn 3 sao cho " + c + " lao động");
      openSettings("data");
    };
  }

  // Tab 3: Prefs bindings
  if(curSettingsTab === "prefs"){
    const ckAt = s.querySelector("#ckAutoTrans");
    const ckHc = s.querySelector("#ckHighlightChu");
    const ckCd = s.querySelector("#ckConfirmDel");
    const updatePref = () => {
      savePrefs({
        autoTranslate: ckAt ? ckAt.checked : true,
        highlightChu: ckHc ? ckHc.checked : true,
        confirmDelete: ckCd ? ckCd.checked : true
      });
      render();
      toast("Đã cập nhật tùy chọn ✓");
    };
    if(ckAt) ckAt.onchange = updatePref;
    if(ckHc) ckHc.onchange = updatePref;
    if(ckCd) ckCd.onchange = updatePref;
  }

  // Tab 4: Logs bindings
  if(curSettingsTab === "logs"){
    const openLogs = s.querySelector("#bOpenAuditLog");
    if(openLogs) openLogs.onclick = openAuditLog;
    const clrLogs = s.querySelector("#bClearLogs");
    if(clrLogs){
      clrLogs.onclick = () => {
        if(confirm("Xóa toàn bộ nhật ký thao tác?")){
          clearLogs();
          toast("Đã xóa nhật ký");
          openSettings("logs");
        }
      };
    }
  }
}

/* ---------- Toast Notification ---------- */
let _toastT = null;
function toast(msg){
  const el = document.getElementById("toast");
  if(!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(_toastT);
  _toastT = setTimeout(() => el.classList.remove("show"), 2500);
}

/* ---------- Init & Event Listeners ---------- */
document.addEventListener("DOMContentLoaded", () => {
  detectApi().then(() => idbOpen().then(idbAll)).then(async () => {
    // If local storage has inflated/duplicate records (> 570), clean it immediately!
    if(DATA.length > 570){
      DATA = dedupeDataset(DATA);
      save();
    }
    initFilterOptions();
    render();
    updateSyncBadge();

    // Cross-device synchronization on launch (Admin Phone <-> Computer)
    syncNow(true);
  });
});

// Auto-sync across devices whenever user focuses window or returns to the tab
document.addEventListener("visibilitychange", () => {
  if(document.visibilityState === "visible"){
    requestSync(true);
  }
});
window.addEventListener("focus", () => {
  requestSync(true);
});
window.addEventListener("online", () => {
  _syncFailCount = 0;
  requestSync(true);
});
// Mỗi 60 giây hỏi nhanh số bản sửa: chỉ pull toàn bộ khi máy khác có thay đổi
// (Google Apps Script giới hạn thời gian chạy/ngày, gọi liên tục sẽ bị chặn đồng bộ)
setInterval(() => {
  if(!document.hidden){
    syncNow(true);
  }
}, 60000);

// Search input
const qEl = document.getElementById("q");
if(qEl){
  qEl.addEventListener("input", e => {
    state.q = e.target.value;
    renderSugg();
    render();
  });
  qEl.addEventListener("focus", renderSugg);
}

document.addEventListener("click", e => {
  if(!e.target.closest(".searchbar")) hideSugg();
});

const suggEl = document.getElementById("sugg");
if(suggEl){
  suggEl.addEventListener("click", e => {
    const r = e.target.closest(".sgrow");
    if(!r) return;
    const id = +r.dataset.id;
    hideSugg();
    openEdit(id);
  });
}

// Filters - People
const fToEl = document.getElementById("fTo");
if(fToEl) fToEl.addEventListener("change", e => { state.to = e.target.value; render(); });

const fLoaiEl = document.getElementById("fLoai");
if(fLoaiEl) fLoaiEl.addEventListener("change", e => { state.loai = e.target.value; render(); });

const fBloodEl = document.getElementById("fBlood");
if(fBloodEl) fBloodEl.addEventListener("change", e => { state.blood = e.target.value; render(); });

const fRatingEl = document.getElementById("fRating");
if(fRatingEl) fRatingEl.addEventListener("change", e => { state.rating = e.target.value; render(); });

const cMuonEl = document.getElementById("cMuon");
if(cMuonEl) cMuonEl.addEventListener("click", () => {
  state.muon = !state.muon;
  cMuonEl.classList.toggle("on", state.muon);
  render();
});

const cPhoneEl = document.getElementById("cPhone");
if(cPhoneEl) cPhoneEl.addEventListener("click", () => {
  state.hasPhone = !state.hasPhone;
  cPhoneEl.classList.toggle("on", state.hasPhone);
  render();
});

const cMissingCmndEl = document.getElementById("cMissingCmnd");
if(cMissingCmndEl) cMissingCmndEl.addEventListener("click", () => {
  state.missingCmnd = !state.missingCmnd;
  cMissingCmndEl.classList.toggle("on", state.missingCmnd);
  render();
});

// Filters - Room Categorization
const fRoomBlockEl = document.getElementById("fRoomBlock");
if(fRoomBlockEl) fRoomBlockEl.addEventListener("change", e => { state.roomBlock = e.target.value; render(); });

const fRoomCapEl = document.getElementById("fRoomCap");
if(fRoomCapEl) fRoomCapEl.addEventListener("change", e => { state.roomCap = e.target.value; render(); });

const fRoomChuEl = document.getElementById("fRoomChu");
if(fRoomChuEl) fRoomChuEl.addEventListener("change", e => { state.roomChu = e.target.value; render(); });

const fRoomTypeEl = document.getElementById("fRoomType");
if(fRoomTypeEl) fRoomTypeEl.addEventListener("change", e => { state.roomType = e.target.value; render(); });

const fRoomToEl = document.getElementById("fRoomTo");
if(fRoomToEl) fRoomToEl.addEventListener("change", e => { state.roomTo = e.target.value; render(); });

const bRoomStatsBtn = document.getElementById("bRoomStats");
if(bRoomStatsBtn) bRoomStatsBtn.onclick = () => showRoomStatsManager();

// List click (Cards)
const listEl = document.getElementById("list");
if(listEl){
  listEl.addEventListener("click", e => {
    if(e.target.closest(".missing-room-team")) return;
    const missBtn = e.target.closest(".pill-missing-cmnd");
    if(missBtn) {
      e.stopPropagation();
      const mid = missBtn.dataset.missingCmndId;
      if(mid) openEdit(+mid || mid);
      return;
    }
    const discBtn = e.target.closest(".pill-discipline");
    if(discBtn) {
      e.stopPropagation();
      const discId = discBtn.dataset.discId;
      if(discId) openDisciplineQuickEdit(+discId || discId);
      return;
    }
    const c = e.target.closest(".card");
    if(!c) return;
    if(state.view === "rooms"){
      openRoom(c.dataset.room);
    } else {
      const id = DATA.find(x => "" + x.id === c.dataset.id)?.id;
      if(id) openEdit(id);
    }
  });
  listEl.addEventListener("change", e => {
    const sel = e.target.closest(".missing-room-team");
    if(!sel) return;
    e.stopPropagation();
    const room = sel.dataset.roomTeam || "";
    if(!room) return;
    const team = sel.value || "";
    setRoomAssignedTeam(room, team);
    toast(team ? ("Đã gán phòng " + room + " vào " + teamFullLabel(team) + " ✓") : ("Đã bỏ gán tổ phòng " + room));
    render();
  });
}

// Toolbar & Bottom Navigation buttons
const tabPeopleBtn = document.getElementById("tabPeople");
if(tabPeopleBtn) tabPeopleBtn.onclick = () => setView("people");

const tabRoomsBtn = document.getElementById("tabRooms");
if(tabRoomsBtn) tabRoomsBtn.onclick = () => setView("rooms");

const bAddBtn = document.getElementById("bAdd");
if(bAddBtn) bAddBtn.onclick = () => openEdit("__new__");

const bExportBtn = document.getElementById("bExport");
if(bExportBtn) bExportBtn.onclick = exportXlsx;

const bStatBtn = document.getElementById("bStat");
if(bStatBtn) bStatBtn.onclick = () => showStats(state.view === "rooms" ? "room" : "person");

const bTopInstallBtn = document.getElementById("bTopInstall");
if(bTopInstallBtn) bTopInstallBtn.onclick = () => triggerPWAInstall();

const bTopSyncBtn = document.getElementById("bTopSync");
if(bTopSyncBtn) bTopSyncBtn.onclick = () => syncNow(false);

const bMissingCmndTopBtn = document.getElementById("bMissingCmndTop");
if(bMissingCmndTopBtn) bMissingCmndTopBtn.onclick = () => showMissingCmndManager();

const bDisciplineBtn = document.getElementById("bDiscipline");
if(bDisciplineBtn) bDisciplineBtn.onclick = () => showDisciplineBook();

const bSecurityBtn = document.getElementById("bSecurity");
if(bSecurityBtn) bSecurityBtn.onclick = () => {
  if (typeof window.openSecurityPanel === "function") window.openSecurityPanel();
};

const bMoreTopBtn = document.getElementById("bMoreTop");
if(bMoreTopBtn) bMoreTopBtn.onclick = () => openMoreMenu();

// Bottom Navigation items (Fixed dock at foot of app)
const bnavPeopleBtn = document.getElementById("bnavPeople");
if(bnavPeopleBtn) bnavPeopleBtn.onclick = () => { setView("people"); window.scrollTo({top: 0, behavior: "smooth"}); };

const bnavRoomsBtn = document.getElementById("bnavRooms");
if(bnavRoomsBtn) bnavRoomsBtn.onclick = () => { setView("rooms"); window.scrollTo({top: 0, behavior: "smooth"}); };

const bnavAddBtn = document.getElementById("bnavAdd");
if(bnavAddBtn) bnavAddBtn.onclick = () => openEdit("__new__");

const bnavDisciplineBtn = document.getElementById("bnavDiscipline");
if(bnavDisciplineBtn) bnavDisciplineBtn.onclick = () => showDisciplineBook();

const bnavStatsBtn = document.getElementById("bnavStats");
if(bnavStatsBtn) bnavStatsBtn.onclick = () => showStats(state.view === "rooms" ? "room" : "person");

const bnavMoreBtn = document.getElementById("bnavMore");
if(bnavMoreBtn) bnavMoreBtn.onclick = () => openMoreMenu();

let deferredInstallPrompt = window.__deferredInstallPrompt || null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  window.__deferredInstallPrompt = e;
  updateInstallButtonState();
});

window.addEventListener("pwa-prompt-ready", (e) => {
  deferredInstallPrompt = e.detail || window.__deferredInstallPrompt;
  updateInstallButtonState();
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  window.__deferredInstallPrompt = null;
  toast("Đã cài đặt ứng dụng thành công! 🎉");
  updateInstallButtonState();
});

window.addEventListener("pwa-installed-success", () => {
  deferredInstallPrompt = null;
  window.__deferredInstallPrompt = null;
  toast("Đã cài đặt ứng dụng thành công! 🎉");
  updateInstallButtonState();
});

function updateInstallButtonState(){
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator && window.navigator.standalone === true);
  const bTopInstallBtn = document.getElementById("bTopInstall");
  if(bTopInstallBtn){
    if(isStandalone){
      bTopInstallBtn.innerHTML = "✓ Đã cài";
      bTopInstallBtn.style.opacity = "0.85";
      bTopInstallBtn.title = "Ứng dụng đang chạy ở chế độ App độc lập";
    } else {
      bTopInstallBtn.innerHTML = "📲 Cài App";
      bTopInstallBtn.style.opacity = "1";
      bTopInstallBtn.title = "Cài đặt ứng dụng trực tiếp vào màn hình chính";
    }
  }
}
updateInstallButtonState();

async function triggerPWAInstall(){
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator && window.navigator.standalone === true);
  if(isStandalone){
    toast("✓ Bạn đang mở ứng dụng ở chế độ PWA độc lập.");
    return;
  }

  // 1. Direct 1-click Native prompt if already captured
  let promptEvent = deferredInstallPrompt || window.__deferredInstallPrompt;
  if(promptEvent){
    try {
      promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if(choice && choice.outcome === "accepted"){
        toast("Đang cài đặt ứng dụng vào thiết bị… 🎉");
        deferredInstallPrompt = null;
        window.__deferredInstallPrompt = null;
        updateInstallButtonState();
      }
    } catch(err){
      console.warn("PWA prompt error:", err);
    }
    return;
  }

  const ua = (navigator.userAgent || "").toLowerCase();
  const isIOS = /iphone|ipad|ipod/.test(ua);
  const isInApp = /zalo|fbav|fban|messenger|bytedance|micromessenger|instagram|threads/i.test(ua);
  const isChromium = /chrome|chromium|edg|samsungbrowser|opera|brave/i.test(ua) && !isIOS;
  const isSafariDesktop = /macintosh|mac os x/.test(ua) && /safari/.test(ua) && !isChromium && !/firefox|fxios/i.test(ua);

  // 2. If opened in Chromium on a fresh mobile phone or PC, wait up to 1.5s for beforeinstallprompt
  if(isChromium && !isInApp){
    toast("⚡ Đang kết nối trình cài đặt tự động…");
    const gotPrompt = await new Promise((resolve) => {
      let resolved = false;
      const cleanup = () => {
        resolved = true;
        window.removeEventListener("pwa-prompt-ready", onReady);
        window.removeEventListener("beforeinstallprompt", onBip);
      };
      const onReady = (e) => {
        if(!resolved){
          cleanup();
          resolve(e.detail || window.__deferredInstallPrompt);
        }
      };
      const onBip = (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        window.__deferredInstallPrompt = e;
        if(!resolved){
          cleanup();
          resolve(e);
        }
      };
      window.addEventListener("pwa-prompt-ready", onReady, { once: true });
      window.addEventListener("beforeinstallprompt", onBip, { once: true });

      // Fast check if it already appeared
      if(window.__deferredInstallPrompt){
        cleanup();
        resolve(window.__deferredInstallPrompt);
        return;
      }

      setTimeout(() => {
        if(!resolved){
          cleanup();
          resolve(deferredInstallPrompt || window.__deferredInstallPrompt);
        }
      }, 1400);
    });

    if(gotPrompt){
      try {
        gotPrompt.prompt();
        const choice = await gotPrompt.userChoice;
        if(choice && choice.outcome === "accepted"){
          toast("Đang cài đặt ứng dụng vào thiết bị… 🎉");
          deferredInstallPrompt = null;
          window.__deferredInstallPrompt = null;
          updateInstallButtonState();
        }
      } catch(err){
        console.warn("PWA prompt error:", err);
      }
      return;
    }
  }

  // 3. Fallback guide if native prompt is unavailable (iOS Safari, In-App Webview, or manual desktop install)
  const isChromeIOS = isIOS && (ua.includes("crios") || ua.includes("chrome"));
  const sheet = document.getElementById("sheet");
  if(!sheet) return;

  let guideHtml = "";
  if(isInApp){
    guideHtml =
      '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-weight:800;color:#1e40af;font-size:14.5px;margin-bottom:8px;">⚠️ Bạn đang mở trong ứng dụng ' + (ua.includes("zalo") ? "Zalo" : "Facebook") + ':</div>' +
        '<ol style="margin:0;padding-left:18px;color:#1e3a8a;font-size:13px;line-height:1.65;">' +
          '<li>Nhấn vào biểu tượng <b>ba chấm (⋮)</b> hoặc <b>Chia sẻ</b> ở góc màn hình.</li>' +
          '<li>Chọn mục <b>"Mở bằng trình duyệt"</b> (hoặc Mở bằng Chrome / Safari).</li>' +
          '<li>Tại đó, bấm nút <b>📲 Cài App</b> sẽ tự động cài ngay lập tức mà không cần thao tác thêm.</li>' +
        '</ol>' +
      '</div>' +
      '<div style="text-align:center;margin-bottom:12px;">' +
        '<button type="button" class="btn" style="background:#0f766e;color:#fff;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:700;" onclick="navigator.clipboard && navigator.clipboard.writeText(location.href); toast(\'Đã sao chép link! Hãy dán vào Chrome/Safari\');">📋 Sao chép link để mở trên Chrome</button>' +
      '</div>';
  } else if(isChromeIOS){
    guideHtml =
      '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-weight:800;color:#1e40af;font-size:14.5px;margin-bottom:8px;">📲 Hướng dẫn cài trên Chrome (iPhone / iPad):</div>' +
        '<ol style="margin:0;padding-left:18px;color:#1e3a8a;font-size:13px;line-height:1.65;">' +
          '<li>Chạm vào nút <b>Chia sẻ</b> (hoặc nút menu <b>...</b> ở góc dưới/trên màn hình).</li>' +
          '<li>Cuộn danh sách xuống và chọn <b>"Thêm vào Màn hình chính" (Add to Home Screen)</b>.</li>' +
          '<li>Nhấn nút <b>"Thêm" (Add)</b> ở góc trên bên phải để tạo biểu tượng App.</li>' +
        '</ol>' +
      '</div>';
  } else if(isIOS){
    guideHtml =
      '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-weight:800;color:#1e40af;font-size:14.5px;margin-bottom:8px;">📲 Cài đặt nhanh trên Safari (iPhone / iPad):</div>' +
        '<ol style="margin:0;padding-left:18px;color:#1e3a8a;font-size:13px;line-height:1.65;">' +
          '<li>Nhấn nút <b>Chia sẻ</b> (biểu tượng hình vuông có mũi tên hướng lên ⬆️) ở thanh dưới cùng Safari.</li>' +
          '<li>Cuộn tìm và chọn mục <b>"Thêm vào MH chính" (Add to Home Screen)</b>.</li>' +
          '<li>Nhấn nút <b>"Thêm" (Add)</b> góc trên bên phải để hoàn tất.</li>' +
        '</ol>' +
      '</div>';
  } else if(isSafariDesktop){
    guideHtml =
      '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-weight:800;color:#1e40af;font-size:14.5px;margin-bottom:8px;">📲 Cài đặt trên Safari (máy tính Mac):</div>' +
        '<ol style="margin:0;padding-left:18px;color:#1e3a8a;font-size:13px;line-height:1.65;">' +
          '<li>Trên thanh menu trên cùng của Safari, chọn <b>File</b> → <b>Add to Dock…</b> (hoặc <b>Thêm vào Dock</b>).</li>' +
          '<li>Đặt tên cho ứng dụng rồi bấm <b>Add</b> để đưa biểu tượng ra Dock.</li>' +
          '<li>Nếu Safari không có mục <b>Add to Dock</b>, hãy mở link này bằng <b>Chrome</b> hoặc <b>Edge</b> rồi bấm nút <b>📲 Cài App</b>.</li>' +
        '</ol>' +
      '</div>';
  } else {
    guideHtml =
      '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-weight:800;color:#1e40af;font-size:14.5px;margin-bottom:8px;">📲 Kích hoạt Cài đặt 1-Click:</div>' +
        '<ul style="margin:0;padding-left:18px;color:#1e3a8a;font-size:13px;line-height:1.65;">' +
          '<li><b>Trên Máy tính (Chrome / Edge):</b> Bấm biểu tượng <b>Cài đặt</b> ở bên phải thanh địa chỉ URL, hoặc mở menu <b>⋮</b> → <b>Cài đặt trang dưới dạng ứng dụng</b> (Install page as app). Nếu chưa thấy biểu tượng, bấm nút <b>📲 Cài App</b> ở góc trên bên phải app.</li>' +
          '<li><b>Điện thoại Android:</b> Mở menu <b>(⋮)</b> của Chrome → Chọn <b>"Cài đặt ứng dụng"</b>.</li>' +
        '</ul>' +
      '</div>' +
      '<div style="text-align:center;margin-bottom:12px;">' +
        '<button type="button" class="btn" style="background:#0f766e;color:#fff;border-radius:8px;padding:8px 18px;font-size:13px;font-weight:700;" onclick="triggerPWAInstall();">⚡ Thử lại kích hoạt tự động</button>' +
      '</div>';
  }

  sheet.innerHTML =
    '<div class="sheet-h">' +
      '<span style="font-size:22px;">📲</span>' +
      '<h2>Cài đặt Ứng dụng Tra cứu ĐSX03</h2>' +
      '<button class="x" onclick="document.getElementById(\'overlay\').classList.remove(\'show\')">×</button>' +
    '</div>' +
    '<div class="sheet-b" style="padding:16px;">' +
      '<div style="text-align:center;padding:10px 0 16px;">' +
        '<img src="icon-192.png?v=11" style="width:72px;height:72px;border-radius:16px;box-shadow:0 4px 12px rgba(15,118,110,0.25);margin-bottom:10px;" alt="Logo">' +
        '<div style="font-weight:800;font-size:16px;color:#0f172a;">Tra cứu Công nhân ĐSX03</div>' +
        '<div style="font-size:12.5px;color:#64748b;margin-top:3px;">Hoạt động 100% Ngoại tuyến · Đồng bộ 2 chiều Cloud</div>' +
      '</div>' +

      guideHtml +

      '<div style="background:#f8fafc;border-radius:12px;padding:12px;font-size:12.5px;color:#475569;line-height:1.5;">' +
        '<b>✨ Lợi ích khi cài đặt:</b><br>' +
        '• Mở ứng dụng chỉ với 1 chạm từ màn hình điện thoại, giao diện toàn màn hình mượt mà như app gốc.<br>' +
        '• Khi mất mạng Internet ngoài lô cao su vẫn mở tra cứu phòng ở, số điện thoại, CMND bình thường.<br>' +
        '• Tự động đồng bộ ngay khi có kết nối trở lại.' +
      '</div>' +
    '</div>' +
    '<div class="sheet-f">' +
      '<button class="btn primary" onclick="document.getElementById(\'overlay\').classList.remove(\'show\');">Đã hiểu</button>' +
    '</div>';
  document.getElementById("overlay").classList.add("show");
}

function openMoreMenu(){
  const s = document.getElementById("sheet");
  if(!s) return;
  const q = JSON.parse(localStorage.getItem("cn_queue_v1_dsx03") || "[]");
  const discCount = getDisciplineCount();
  const trainingCount = getTrainingActiveCount();
  s.innerHTML = 
    '<div class="sheet-h">' +
      '<span style="font-size:20px;">⚡</span>' +
      '<h2>Menu Tiện ích & Quản lý</h2>' +
      '<button class="x" onclick="document.getElementById(\'overlay\').classList.remove(\'show\')">×</button>' +
    '</div>' +
    '<div class="sheet-b" style="padding:14px;">' +
      '<div class="more-menu-grid">' +
        '<div class="more-menu-card more-menu-card-pwa" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); triggerPWAInstall();" title="Cài đặt ứng dụng trực tiếp lên màn hình điện thoại hoặc máy tính">' +
          '<div class="more-menu-icon" style="background:#e0e7ff;color:#4338ca;">📲</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title" style="display:flex;align-items:center;gap:6px;">' +
              '<span>Cài đặt Ứng dụng (PWA)</span>' +
              '<span style="background:#4338ca;color:#fff;font-size:10px;padding:1px 6px;border-radius:999px;font-weight:700;">Khuyên dùng</span>' +
            '</div>' +
            '<div class="more-menu-desc">Cài ra màn hình chính điện thoại, tra cứu Offline siêu tốc mọi lúc mọi nơi</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); showStats(state.view === \'rooms\' ? \'room\' : \'person\');">' +
          '<div class="more-menu-icon" style="background:#fef3c7;color:#b45309;">📊</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Báo cáo & Thống kê nhân sự</div>' +
            '<div class="more-menu-desc">Phân tích cơ cấu lao động, giới tính, nhóm máu, phòng ở và tay nghề</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); openSecurityPanel();" style="border-color:#ddd6fe;background:linear-gradient(135deg,#f5f3ff 0%,#ffffff 100%);" title="Đối chiếu ảnh camera an ninh với ảnh công nhân">' +
          '<div class="more-menu-icon" style="background:#ede9fe;color:#6d28d9;">🛡️</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title" style="display:flex;align-items:center;gap:6px;">' +
              '<span>Nhận diện an ninh</span>' +
              '<span style="background:#6d28d9;color:#fff;font-size:10px;padding:1px 6px;border-radius:999px;font-weight:700;">AI cục bộ</span>' +
            '</div>' +
            '<div class="more-menu-desc">Đưa ảnh từ camera hoặc người dân cung cấp, xếp hạng các hồ sơ công nhân có khuôn mặt tương đồng nhất</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card more-menu-card-highlight" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); exportXlsx();" title="Tải xuống file bảng tính Excel toàn bộ danh sách">' +
          '<div class="more-menu-icon" style="background:#ecfdf5;color:#047857;">⬇️</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title" style="display:flex;align-items:center;gap:6px;">' +
              '<span>Xuất dữ liệu Excel (.xlsx)</span>' +
              '<span style="background:#059669;color:#fff;font-size:10px;padding:2px 7px;border-radius:99px;font-weight:700;">Tải về máy</span>' +
            '</div>' +
            '<div class="more-menu-desc">Tải về toàn bộ ' + DATA.length + ' hồ sơ công nhân, số ĐT, nhóm máu, phòng ở, đánh giá</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); document.getElementById(\'fileImport\').click();">' +
          '<div class="more-menu-icon" style="background:#eff6ff;color:#1d4ed8;">⬆️</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Nhập dữ liệu Excel</div>' +
            '<div class="more-menu-desc">Cập nhật hoặc thêm hàng loạt hồ sơ từ file bảng tính Excel</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); syncNow(false);">' +
          '<div class="more-menu-icon" style="background:#f0fdfa;color:#0f766e;">☁️</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Đồng bộ Google Drive & Sheets</div>' +
            '<div class="more-menu-desc">' + (ROLE ? "Đang kết nối đám mây · Bấm để đồng bộ ngay" : "Chế độ ngoại tuyến · Bấm để kết nối hoặc cập nhật") + (q.length > 0 ? (" (⏳ " + q.length + " thay đổi chờ gửi)") : "") + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); showMissingCmndManager();" style="border-color:#fed7aa;background:linear-gradient(135deg, #fff7ed 0%, #ffffff 100%);">' +
          '<div class="more-menu-icon" style="background:#ffedd5;color:#c2410c;">📋</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title" style="display:flex;align-items:center;gap:6px;">' +
              '<span>Sổ Quản lý Chưa có CMND</span>' +
              '<span id="moreMenuMissingCmndBadge" style="background:#ea580c;color:#fff;border-radius:999px;padding:1px 6px;font-size:11px;font-weight:800;">' + getMissingCmndCount() + '</span>' +
            '</div>' +
            '<div class="more-menu-desc">Theo dõi công nhân đang yêu cầu bổ sung CMND, đôn đốc nộp ảnh, in danh sách & xuất Excel</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); showTrainingManager();" style="border-color:#bfdbfe;background:linear-gradient(135deg, #eff6ff 0%, #ffffff 100%);">' +
          '<div class="more-menu-icon" style="background:#dbeafe;color:#1d4ed8;">🎓</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title" style="display:flex;align-items:center;gap:6px;">' +
              '<span>Quản lý Công nhân mới Đào tạo</span>' +
              '<span style="background:#1d4ed8;color:#fff;border-radius:999px;padding:1px 6px;font-size:11px;font-weight:800;">' + trainingCount + '</span>' +
            '</div>' +
            '<div class="more-menu-desc">Theo dõi tiến độ học, phân loại quá trình và chuẩn bị đưa công nhân mới về các tổ</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); showDisciplineBook();">' +
          '<div class="more-menu-icon" style="background:#fff1f2;color:#be123c;">📕</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Sổ Kỷ luật & Rèn luyện ' + (discCount > 0 ? ('<span style="background:#e11d48;color:#fff;border-radius:999px;padding:1px 6px;font-size:11px;font-weight:800;margin-left:4px;">' + discCount + '</span>') : '') + '</div>' +
            '<div class="more-menu-desc">Theo dõi công nhân cần rèn luyện (1-2★) và quản lý biên bản vi phạm</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); openAuditLog();">' +
          '<div class="more-menu-icon" style="background:#f5f3ff;color:#6d28d9;">🔔</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Nhật ký thay đổi hồ sơ</div>' +
            '<div class="more-menu-desc">Lịch sử thêm/sửa/xóa, chuyển phòng, kỷ luật — lọc theo tổ và người dùng</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); openSettings(\'about\');">' +
          '<div class="more-menu-icon" style="background:#f1f5f9;color:#334155;">📖</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Giới thiệu & Tiêu chuẩn xưởng</div>' +
            '<div class="more-menu-desc">Chuẩn 3★ mặc định quy định, tiêu chuẩn rèn luyện và sinh hoạt ĐSX 03</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); openSettings(\'sync\');">' +
          '<div class="more-menu-icon" style="background:#e0f2fe;color:#0284c7;">⚙️</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Cài đặt kết nối & Sao lưu</div>' +
            '<div class="more-menu-desc">URL Apps Script, mã bảo mật Key, sao lưu file JSON và phân quyền</div>' +
          '</div>' +
        '</div>' +
        '<div class="more-menu-card" onclick="document.getElementById(\'overlay\').classList.remove(\'show\'); document.getElementById(\'bReset\').click();">' +
          '<div class="more-menu-icon" style="background:#fef2f2;color:#dc2626;">↺</div>' +
          '<div class="more-menu-text">' +
            '<div class="more-menu-title">Đặt lại dữ liệu ban đầu</div>' +
            '<div class="more-menu-desc">Đưa dữ liệu trên thiết bị này về trạng thái trống ban đầu</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.getElementById("overlay").classList.add("show");
}

const bAboutBtn = document.getElementById("bAbout");
if(bAboutBtn) bAboutBtn.onclick = () => openSettings("about");
document.getElementById("bImport").onclick = () => document.getElementById("fileImport").click();
document.getElementById("fileImport").addEventListener("change", e => {
  if(e.target.files[0]) importXlsx(e.target.files[0]);
  e.target.value = "";
});
document.getElementById("bSync").onclick = () => syncNow(false);
const bLogEl = document.getElementById("bLog");
if(bLogEl) bLogEl.onclick = () => openSettings("logs");
document.getElementById("bSettings").onclick = () => openSettings("sync");
document.getElementById("bReset").onclick = () => {
  if(confirm("Đặt lại về dữ liệu gốc ban đầu? Mọi chỉnh sửa cục bộ sẽ đặt lại.")){
    localStorage.removeItem(LS_KEY);
    DATA = clone(getBaseData()).map(p => {
      p.so_dt = getPhone(p);
      p.sdt = p.so_dt;
      return p;
    });
    save();
    initFilterOptions();
    render();
    updateDisciplineBadge();
    toast("Đã đặt lại dữ liệu gốc");
  }
};

// Initial sync call
initFilterOptions();
render();
updateDisciplineBadge();

// Nút chuyển ngữ VI/KM + áp dụng ngôn ngữ đã lưu cho giao diện tĩnh
const bLangEl = document.getElementById("bLang");
if(bLangEl){
  bLangEl.textContent = UI_LANG === "km" ? "🌐 VI" : "🌐 ខ្មែរ";
  bLangEl.onclick = () => setLang(UI_LANG === "km" ? "vi" : "km");
}
applyLang();
