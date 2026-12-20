const legacyRoutes = {
 'co-so-binh-thanh':'co-so/0',
 'co-so-quan-12':'co-so',
 'co-so-tp-thu-duc':'co-so',
 'tai-nguyen-thong-tin-thu-vien':'tai-nguyen',
 'tai-nguyen-thong-tin-thu-vien/nguon-tai-nguyen-mo':'tai-nguyen-mo',
 'dich-vu-thu-vien/tra-cuu-tai-lieu-va-tim-kiem-thong-tin':'tra-cuu-sach',
 'dich-vu-thu-vien/huong-dan-su-dung-tai-nguyen-thu-vien':'tai-nguyen-so',
 'dich-vu-thu-vien/phuc-vu-muon-tra-tai-lieu':'muon-tra',
 'dich-vu-thu-vien/phuc-vu-phong-doc':'phong-doc',
 'dich-vu-thu-vien/su-dung-may-tinh-internet':'may-tinh',
 'dich-vu-thu-vien/photo-scan-tai-lieu':'tap-huan',
 'dich-vu-thu-vien/xuat-ban-phat-hanh-tai-lieu':'xuat-ban',
 'nghiep-vu-thu-vien':'nghiep-vu',
 'phat-trien-tai-nguyen-thong-tin':'bo-sung',
 'dich-vu-thu-vien/ho-tro-nhanh':'ho-tro',
 'dich-vu-cong-nghe-thong-tin':'cntt',
 'dich-vu-cong-nghe-thong-tin/phan-mem-quan-ly-truong-hoc':'phan-mem',
 'dich-vu-cong-nghe-thong-tin/he-thong-dao-tao-truc-tuyen':'truc-tuyen',
 'dich-vu-cong-nghe-thong-tin/giai-phap-cntt':'giai-phap',
 'dich-vu-cong-nghe-thong-tin/website-va-lap-trinh-phan-mem':'website',
 'dich-vu-cong-nghe-thong-tin/quan-tri-tai-khoan-he-thong-thong-tin':'quan-tri',
 'dich-vu-cong-nghe-thong-tin/dich-vu-quet-trung-lap':'kiem-tra',
 'quan-ly-phong-lab-phong-hoc-phong-hop-truc-tuyen':'phong-lab',
 'quan-tri-mang-du-lieu-website-csdl':'du-lieu',
 'trung-tam-thong-tin-thu-vien':'gioi-thieu',
 'lich-su-hinh-thanh':'lich-su',
 'noi-quy-thu-vien-2':'noi-quy',
 'quy-dinh-muon-tra-tai-lieu':'noi-quy',
 'category/thong-bao':'thong-bao',
 'category/tin-tuc':'tin-tuc',
 'gioi-thieu-ve-truong':'uth',
 'he-thong-mang-may-tinh':'giai-phap',
 'phuc-vu-ban-doc':'ban-doc',
 'xuat-ban-phat-hanh':'xuat-ban',
 'quan-ly-he-thong-hoc-thi-va-ho-tro-truc-tuyen':'truc-tuyen'
}
const types = ['Tất cả','Sách in','Giáo trình số','Luận văn','Tạp chí']
const fields = ['Tất cả trường','Nhan đề','Tác giả','Chủ đề','Mã tài liệu']
const siteInfo = {
 email:'lic@ut.edu.vn',
 phone:'(028) 35.126.169',
 phoneHref:'02835126169',
 supportPhone:'(028) 38 035 654',
 supportPhoneHref:'02838035654',
 supportUrl:'support.ut.edu.vn/',
 coursesUrl:'courses.ut.edu.vn/',
 licFacebook:'www.facebook.com/Trung-tâm-Thông-tin-Thư-viện-ĐH-GTVT-TPHCM-112032271545859/',
 facebookUrl:'www.facebook.com/TruongDHGiaothongvantaiTPHCM',
 youtubeUrl:'www.youtube.com/TruongDHGiaothongvantaiTPHCM',
 hoursNote:'Lịch minh họa, chờ trường xác nhận giờ từng buổi và ngày nghỉ. Không dùng để hẹn bạn đọc.',
 policyNote:'Hạn mượn, số lượng và mức phạt đang chờ trường xác nhận văn bản hiện hành. Thao tác đặt mượn và gia hạn 7 ngày chỉ dùng để thử giao diện.',
 sources:{
  rules:'lic.ut.edu.vn/noi-quy-thu-vien-2/',
  borrowing:'lic.ut.edu.vn/dich-vu-thu-vien/phuc-vu-muon-tra-tai-lieu/',
  borrowingOld:'lic.ut.edu.vn/quy-dinh-muon-tra-tai-lieu/',
  hours:'lic.ut.edu.vn/thu-vien-dien-tu/',
  turnitin:'lic.ut.edu.vn/dich-vu-cong-nghe-thong-tin/dich-vu-quet-trung-lap/',
  quickSupport:'lic.ut.edu.vn/dich-vu-thu-vien/ho-tro-nhanh/',
  contact:'lic.ut.edu.vn/lien-he/',
  history:'lic.ut.edu.vn/lich-su-hinh-thanh/',
  center:'lic.ut.edu.vn/trung-tam-thong-tin-thu-vien/'
 }
}
const campuses = [
 {
  name:'Võ Oanh',
  address:'Số 2, đường Võ Oanh, P. Thạnh Mỹ Tây, TP. HCM',
  room:'Phòng B301A, lầu 3, khu B',
  start:'07:30',end:'19:00',sat:'16:30',
  counters:['Quầy mượn – trả giáo trình và sách tham khảo','Phòng đọc tự học','Khu tra cứu OPAC và máy tính','Quầy phát hành giáo trình'],
  facilities:['Khu tự học','Máy tính tra cứu','Mượn giáo trình','Hỗ trợ nghiệp vụ'],
  desc:'Khu tự học, khu máy tính tra cứu và quầy mượn giáo trình tại cơ sở Võ Oanh.',
  note:'Vị trí phòng và giờ phục vụ cần đối chiếu với thông báo hiện hành của Trung tâm.'
 },
 {
  name:'An Khánh',
  address:'Số 10 đường số 12, P. An Khánh, TP. HCM',
  room:'Phòng P003, khu P',
  start:'07:30',end:'17:00',sat:'11:30',
  counters:['Quầy mượn – trả tài liệu','Phòng đọc','Khu tra cứu điện tử và học nhóm'],
  facilities:['Phòng đọc','Khu học nhóm','Tra cứu điện tử'],
  desc:'Phòng đọc, khu tra cứu điện tử và khu học nhóm.',
  note:'Nhãn tên cơ sở và ghim bản đồ cần đối chiếu với trường (trang cũ LIC từng trỏ nhãn An Khánh sang trang Quận 12).'
 },
 {
  name:'Trung Mỹ Tây',
  address:'Số 70 đường Tô Ký, P. Trung Mỹ Tây, TP. HCM',
  room:'Lầu 1, khu K',
  start:'07:30',end:'17:00',sat:'',
  counters:['Quầy mượn – trả sách về nhà','Phòng đọc','Khu máy tính tra cứu','Quầy phát hành giáo trình'],
  facilities:['Phòng đọc','Máy tính tra cứu','Mượn sách về nhà'],
  desc:'Khu mượn sách về nhà, phòng đọc và máy tính tra cứu.',
  note:'Nhãn tên cơ sở và ghim bản đồ cần đối chiếu với trường (trang cũ LIC từng trỏ nhãn Trung Mỹ Tây sang trang TP Thủ Đức).'
 }
]
// Keep the original IDs for saved items and loans from older demos.
const demoBooks = [
 ['Quản trị Logistics và chuỗi cung ứng','Đoàn Thị Hồng Vân',2026,1,'b0','Logistics','Tổ chức mạng lưới cung ứng, quản lý tồn kho và phân phối hàng hóa qua các tình huống tại doanh nghiệp Việt Nam.','Quản trị|Logistics|và chuỗi cung ứng'],
 ['Designing Data-Intensive Applications','Martin Kleppmann',2017,1,'c4','Công nghệ thông tin','Các nguyên lý lưu trữ, nhân bản và phân vùng dữ liệu trong hệ thống phân tán.'],
 ['Kỹ thuật xây dựng cầu đường','Nguyễn Viết Trung',2025,1,'b7','Xây dựng','Từ khảo sát địa hình đến thiết kế kết cấu chịu lực và lựa chọn vật liệu cho công trình giao thông.','Kỹ thuật|Xây dựng|cầu đường'],
 ['Kinh tế vận tải biển','Phạm Văn Cương',2026,1,'b14','Hàng hải','Phân tích thị trường vận tải, cách hình thành giá cước và các chỉ tiêu khai thác đội tàu.','Giáo trình|Kinh tế|vận tải biển'],
 ['Clean Code','Robert C. Martin',2008,1,'c0','Công nghệ thông tin','Kỹ thuật đặt tên, tách hàm, xử lý lỗi và viết kiểm thử để duy trì chất lượng mã nguồn.'],
 ['Quy hoạch giao thông đô thị','Nguyễn Khải',2025,2,'b12','Xây dựng','Khảo sát nhu cầu đi lại và xây dựng mạng lưới đường đô thị kết nối vận tải công cộng.','Chuyên khảo|Quy hoạch|giao thông đô thị'],
 ['Thiết kế mạng lưới Logistics tại TP.HCM','Trần Minh Hà',2025,3,'b1','Logistics','Phân tích luồng hàng qua cảng, lựa chọn vị trí trung tâm phân phối và mô hình hóa chi phí vận chuyển.','Luận văn|Logistics|tại TP.HCM'],
 ['Introducing Python','Bill Lubanovic',2019,1,'c1','Công nghệ thông tin','Lập trình Python từ kiểu dữ liệu cơ bản, hàm, lớp đến xử lý dữ liệu và xây dựng ứng dụng.'],
 ['Điện tử cơ bản','Nguyễn Thanh Tuấn',2024,1,'b4','Điện – Điện tử','Nguyên lý hoạt động của linh kiện bán dẫn và phương pháp kiểm tra mạch điện tử.','Giáo trình|Điện tử|cơ bản'],
 ['Tạp chí Khoa học và Công nghệ Giao thông vận tải','Ban biên tập JTST',2026,4,'b2','Vận tải','Chuyên đề giao nhận hàng hóa, chuyển đổi số và phát triển logistics bền vững.','Số 04 • 2026|JTST|Khoa học & công nghệ giao thông vận tải'],
 ['Cấu tạo ô tô','Trần Hữu Quế',2024,1,'b8','Ô tô','Cấu tạo, vận hành và bảo trì hệ thống truyền động, hệ thống lái và các thiết bị an toàn.','Giáo trình|Cấu tạo|ô tô'],
 ['Introduction to Algorithms','Thomas H. Cormen và cộng sự',2022,1,'c7','Công nghệ thông tin','Giải thuật sắp xếp, cấu trúc dữ liệu, quy hoạch động và tối ưu trên đồ thị.'],
 ['Vận tải đa phương thức','Lê Thu Hương',2024,2,'b2','Logistics','Kết hợp các phương thức vận tải đường bộ, đường biển và đường sắt trong một hành trình giao nhận.','Giáo trình|Vận tải|đa phương thức'],
 ['Kết cấu thép','Phạm Văn Hội',2023,1,'b3','Xây dựng','Tính toán cấu kiện chịu kéo, chịu nén và liên kết trong kết cấu công trình thép.','Giáo trình|Kết cấu|thép'],
 ['Effective Java','Joshua Bloch',2018,1,'c2','Công nghệ thông tin','Sử dụng kiểu dữ liệu, thiết kế API và tổ chức chương trình với Java.'],
 ['Ứng dụng AI trong điều phối vận tải','Lê Hoài Nam',2026,3,'b5','Công nghệ thông tin','Đánh giá thuật toán dự đoán thời gian hành trình và điều phối xe giao hàng.','Luận văn|Ứng dụng AI|trong vận tải'],
 ['Hải dương học đại cương','Vũ Thanh Hải',2022,2,'b11','Hàng hải','Dòng chảy, sóng và thủy triều trong khai thác các tuyến hàng hải ven biển.','Giáo trình|Hải dương|học đại cương'],
 ['The C Programming Language','Brian Kernighan và Dennis Ritchie',1988,1,'c3','Công nghệ thông tin','Ngôn ngữ lập trình C, quản lý bộ nhớ và tổ chức dữ liệu trong môi trường hệ thống.'],
 ['Kinh tế vi mô','Nguyễn Văn Ngọc',2024,1,'b10','Kinh tế','Cung cầu, hành vi người tiêu dùng và quyết định của doanh nghiệp trong các cấu trúc thị trường.','Giáo trình|Kinh tế|vi mô'],
 ['Tạp chí Logistics Việt Nam','Ban biên tập VLR',2026,4,'b1','Logistics','Chuyên đề về khai thác cảng và cơ hội kết nối các tuyến vận tải nội địa.','Số 06 • 2026|Logistics|Việt Nam'],
 ['Python Without Fear','Brian Overland',2018,1,'c6','Công nghệ thông tin','Bài tập thực hành Python qua ví dụ từ điều kiện, vòng lặp đến xử lý tệp.'],
 ['Hệ thống thông tin địa lý','Hoàng Anh',2025,2,'b9','Công nghệ thông tin','Dữ liệu không gian và bản đồ số trong các bài toán phân tích giao thông.','Học liệu số|GIS|Hệ thống thông tin địa lý'],
 ['Clean Architecture','Robert C. Martin',2017,1,'c5','Công nghệ thông tin','Các nguyên tắc phân tách trách nhiệm và thiết kế kiến trúc ứng dụng.'],
 ['Đánh giá an toàn đường bộ','Phạm Anh Thư',2025,3,'b6','Vận tải','Đánh giá các yếu tố hình học và mật độ phương tiện trên đoạn tuyến liên tỉnh.','Luận văn|An toàn|đường bộ'],
 ['The Pragmatic Programmer','Andrew Hunt và David Thomas',1999,1,'c9','Công nghệ thông tin','Nguyên tắc thực hành nghề lập trình, kiểm thử và cải tiến phần mềm.']
].map(([title,author,year,type,img,subject,summary,design],id)=>({
 id,title,author,year,type,img,subject,summary,design,code:'MAU-'+(id+1),campus:id%3,qty:type===1?(id%7===4?0:2+id%5):0
}))
// Public UTH OPAC snapshot. Subjects and descriptions are editorial.
const catalogueDate = '19/12/2026'
const pickupById={
 27292:2,27291:1,27290:1,27289:2,27288:2,27287:2,27286:2,27285:2,
 27282:2,27281:1,27280:2,27279:2,27276:2,27274:0,27273:0,27272:0,
 27270:2,27269:2,27268:2,27267:1,27266:1,27265:0,27264:0,27263:0
}
const printBooks = [
 [27292, "Giáo trình Quản trị học : Dùng cho sinh viên bậc đại học", "TS. Nguyễn Thị Hồng (Chủ biên), TS. Phạm Thái Hoàng, ThS. Nguyễn Tiến Đạt", "Nguyễn Thị Hồng", 2026, "Đại học Giao thông vận tải TP. Hồ Chí Minh", 171, "658", "KS1V, KS2V, KS3V", 94, 100, "Quản trị", "Các trường phái quản trị và cách nhà quản lý ra quyết định."],
 [27291, "Giáo trình Tổng quan Logistics và chuỗi cung ứng : Dành cho các chuyên ngành Logistics", "PGS.TS. Đinh Gia Huy (Chủ biên), TS. Phạm Thái Hoàng", "Đinh Gia Huy", 2026, "Giao thông vận tải", 175, "380", "KS1V, KS2V", 50, 50, "Logistics", "Mối liên hệ giữa logistics, chuỗi cung ứng và các phương thức vận tải."],
 [27290, "Giáo trình Quản trị Logistics", "PGS.TS. Nguyễn Hoàng Phương (Chủ biên), TS. Phạm Thái Hoàng, ThS. Bùi Việt Đức", "Nguyễn Hoàng Phương", 2026, "Giao thông vận tải", 228, "380.1", "KS1V, KS2V", 50, 50, "Logistics", "Quản lý chi phí, vận tải, giao nhận, kho bãi và tồn kho trong một hệ thống logistics."],
 [27289, "Giáo trình mạng máy tính : Dành cho ngành Công nghệ thông tin", "TS. Lê Quốc Tuấn (Chủ biên), ThS. Trần Đức Doanh", "Lê Quốc Tuấn", 2026, "Giao thông vận tải", 156, "004.6", "KS1V, KS3V", 50, 50, "Công nghệ thông tin", "Cách mạng máy tính truyền dữ liệu qua các tầng ứng dụng, giao vận, mạng và liên kết."],
 [27288, "Giáo trình công nghệ sửa chữa và bảo trì ô tô : Dành cho ngành kỹ thuật ô tô", "TS. Trần Việt Dũng (Chủ biên), TS. Cao Đào Nam, TS. Nguyễn Đình Tuyển", "Trần Việt Dũng", 2026, "Giao thông vận tải", 208, "629.2", "KS1V, KS3V", 50, 50, "Ô tô", "Cơ chế phát sinh hư hỏng trên ô tô và quy trình sửa chữa, bảo trì."],
 [27287, "Introduction to High-Speed Railway", "Linya Liu, Zifeng Zhong", "Linya Liu", 2024, "Springer, Singapore; Southwest Jiaotong University Press", 345, "625.1", "KS1N, KS3N", 5, 5, "Đường sắt", "Hạ tầng, cấp điện, thông tin tín hiệu và tổ chức vận tải hành khách trên đường sắt tốc độ cao."],
 [27286, "Communications-Based Train Control (CBTC) : Automation of metros and urban rapid transit systems", "Lars Schnieder", "Lars Schnieder", 2025, "Springer, Berlin, Heidelberg", 177, "625.1", "KS1N, KS3N", 5, 5, "Đường sắt", "Các thành phần của hệ thống điều khiển tàu bằng truyền thông và ứng dụng trong tự động hóa đường sắt đô thị."],
 [27285, "High Speed Railway Track Dynamics : Models, Algorithms and Applications", "Xiaoyan Lei", "Xiaoyan Lei", 2026, "Springer Nature Singapore; Science Press Beijing", 496, "625.14", "KS1N, KS3N", 5, 5, "Đường sắt", "Mô hình và phương pháp tính toán động lực học đường ray tốc độ cao."],
 [27282, "Giáo trình dựng mô hình hệ thống điện bằng phần mềm Autodesk Revit : Dành cho ngành kỹ thuật điện", "TS. Trần Thanh Vũ (Chủ biên), ThS. Dương Thùy Liên", "Trần Thanh Vũ", 2026, "Giao thông vận tải", 312, "621.319", "KS1V, KS3V", 51, 51, "Điện – Điện tử", "Dựng thư viện phần tử và thiết lập dự án hệ thống điện trong Autodesk Revit."],
 [27281, "Bài giảng quản lý Khai thác hệ động lực tàu thủy : Dành cho ngành khai thác máy tàu thủy và quản lý kỹ thuật", "ThS. MTr. Trần Hồng Thanh, TS. MTr. Lê Văn Vang, ThS. Lê Văn Đồng", "Trần Hồng Thanh", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 175, "623.872", "KS1V, KS2V", 50, 50, "Hàng hải", "Đặc tính vận hành của động cơ diesel và các yếu tố ảnh hưởng đến hệ động lực tàu thủy."],
 [27280, "Bài giảng hình họa vẽ kỹ thuật : Dành cho ngành Kỹ thuật cơ khí, Kỹ thuật ô tô", "ThS. Võ Đình Hiếu (Chủ biên), ThS. Trần Thị Thanh Trà, ThS. Trần Thị Thu Thanh", "Võ Đình Hiếu", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 196, "516.5", "KS1V, KS3V", 48, 52, "Cơ khí", "Cách dùng dụng cụ vẽ, biểu diễn vật thể bằng hình chiếu vuông góc và trình bày bản vẽ kỹ thuật."],
 [27279, "Bài giảng khai thác vận chuyển Container : Dành cho ngành Công nghệ kỹ thuật cơ khí", "ThS. Thái Bá Đức, ThS. Trần Thị Tuyết Trinh", "Thái Bá Đức", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 166, "621.86", "KS1V, KS3V", 50, 50, "Logistics", "Các bước đóng hàng, rút hàng và tổ chức vận chuyển bằng container."],
 [27276, "An toàn và bảo mật thông tin trong kỷ nguyên số", "TS. Bùi Hải Phong, ThS. Trương Minh Đức", "Bùi Hải Phong", 2026, "Khoa học - Công nghệ - Truyền thông", 218, "005.8", "KS1V, KS3V", 3, 3, "Công nghệ thông tin", "Các nguyên tắc bảo vệ thông tin trong môi trường số."],
 [27274, "Báo cáo Logistics Việt Nam 2025 - Logistics thông minh", "Bộ Công Thương", "Bộ Công Thương", 2025, "Công thương", 191, "380.1", "KS1V", 4, 5, "Logistics", "Báo cáo thường niên của Bộ Công Thương về thị trường logistics Việt Nam, với chuyên đề logistics thông minh."],
 [27273, "Đắc Nhân Tâm = How to win friends and influence people", "Dale Carnegie, Lê Minh Ngọc (dịch)", "Dale Carnegie", 2026, "Dân Trí", 368, "650", "KS1V", 1, 1, "Kỹ năng sống", "Những tình huống ứng xử, lắng nghe và thuyết phục trong giao tiếp."],
 [27272, "Quẳng gánh lo đi và vui sống = How to stop worrying and start living", "Dale Carnegie, Nguyễn Văn Phước (dịch)", "Dale Carnegie", 2023, "Tổng hợp TP. Hồ Chí Minh", 359, "650", "KS1V", 1, 1, "Kỹ năng sống", "Các cách nhìn nhận và xử lý nỗi lo trong cuộc sống hằng ngày."],
 [27270, "Giáo trình Khai thác dữ liệu : Dành cho ngành Khoa học máy tính", "TS. Lê Văn Quốc Anh", "Lê Văn Quốc Anh", 2026, "Giao thông vận tải", 184, "005.75", "KS1V, KS3V", 51, 52, "Công nghệ thông tin", "Nhập môn khai thác dữ liệu và các bước chuẩn bị dữ liệu để phân tích."],
 [27269, "Giáo trình nhập môn ngành Công nghệ thông tin : Dành cho ngành Công nghệ thông tin", "TS. Lê Văn Quốc Anh (Chủ biên), ThS. Trần Thị Mỹ Tiên", "Lê Văn Quốc Anh", 2026, "Giao thông vận tải", 176, "004", "KS1V, KS3V", 52, 52, "Công nghệ thông tin", "Cách tiếp cận bài toán trên máy tính dành cho sinh viên mới vào ngành."],
 [27268, "Giáo trình mô hình thông tin công trình - BIM : Dành cho học viên Cao học ngành Kỹ thuật xây dựng", "TS. Đặng Thị Trang (Chủ biên)", "Đặng Thị Trang", 2026, "Giao thông vận tải", 152, "690", "KS1V, KS3V", 28, 30, "Xây dựng", "Khái niệm BIM và yêu cầu về mức độ thông tin trong mô hình công trình."],
 [27267, "Giáo trình quản lý rủi ro xây dựng : Dành cho chương trình đào tạo thạc sỹ ngành Quản lý xây dựng", "TS. Huỳnh Thị Yến Thảo (Chủ biên), PGS. TS. Nguyễn Văn Tiếp (Đồng chủ biên), TS. Vương Thị Thùy Dương", "Huỳnh Thị Yến Thảo", 2026, "Giao thông vận tải", 256, "658", "KS1V, KS2V", 30, 30, "Xây dựng", "Nhận diện và quản lý rủi ro trong quá trình đầu tư xây dựng."],
 [27266, "Giáo trình Ổn định tàu : Dành cho chuyên ngành Điều khiển và Quản lý tàu biển", "TS. Phạm Ngọc Hà", "Phạm Ngọc Hà", 2026, "Giao thông vận tải", 144, "623.88", "KS1V, KS2V", 50, 50, "Hàng hải", "Các trạng thái nghiêng tàu và cách đánh giá ổn định của tàu thủy."],
 [27265, "Trên đường băng", "Tony Buổi Sáng", "Tony Buổi Sáng", 2021, "Trẻ", 308, "650", "KS1V", 0, 1, "Kỹ năng sống", "Những câu chuyện về hành trang của người trẻ trước khi bước vào đời."],
 [27264, "Hễ nói là thắng : Mẹo hay chinh phục mọi cuộc đàm phán", "Instant Research Institute, Đỗ Thu Thủy (dịch)", "Instant Research Institute", 2022, "Thanh niên", 223, "650", "KS1V", 1, 1, "Kỹ năng sống", "Các nguyên tắc đàm phán và cách diễn đạt khi trao đổi với đối tác."],
 [27263, "Hệ thống bài tập và câu hỏi trắc nghiệm nguyên lý kế toán", "PGS. TS. Võ Văn Nhị (Chủ biên)", "Võ Văn Nhị", 2025, "Tài chính", 137, "657", "KS1V", 1, 1, "Kế toán", "Bài tập theo chương và câu hỏi trắc nghiệm để ôn lại nguyên lý kế toán."]
].map(([id,title,author,lead,year,publisher,pages,ddc,stock,qty,total,subject,summary])=>({
 id,title,author,lead,year,publisher,pages,ddc,stock,qty,total,subject,summary,
 type:1,opac:true,code:String(id),img:'opac-'+id,
 // Select a demo pickup point. Show the actual OPAC storage codes separately.
 campus:pickupById[id]
}))
// DSpace handle suffixes are distinct from print and legacy IDs in this snapshot.
const digitalBooks = [
 [3869, "69377599-b348-4104-9e3a-1773e1f68578", "ds204", "Giáo trình Kiến trúc máy tính", "TS. Lê Văn Quốc Anh (Chủ biên), TS. Trần Thiên Thanh (Đồng chủ biên), ThS. Phan Thị Hồng Nhung", "Lê Văn Quốc Anh", 2023, "Khoa học Kỹ thuật", 2, "VIỆN CÔNG NGHỆ THÔNG TIN, ĐIỆN, ĐIỆN TỬ", "", "Công nghệ thông tin", "Từ cấu trúc bộ nhớ, bộ xử lý và thiết bị vào ra đến lập trình hợp ngữ với EMU."],
 [5495, "6acb5a45-2f39-4609-b99e-b60188f8fdca", "ds401", "Nghiên cứu một số giải pháp xanh hóa cảng biển khu vực TP. Hồ Chí Minh", "Trương Thị Hoàng Phương", "Trương Thị Hoàng Phương", 2025, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 3, "LV KHOA HỌC HÀNG HẢI", "TS. Phạm Ngọc Hà, TS. Trương Thanh Hải", "Hàng hải", "Nghiên cứu các giải pháp để chuyển đổi hoạt động của cảng biển tại TP.HCM theo hướng xanh hơn."],
 [6248, "30251594-b7de-4deb-b87c-728b7290d01c", "ds012", "Railway Dynamics: Global research trends and applications in high-speed railway operation in Vietnam", "Nguyen Huu Phuoc, Ngo Duy Nam", "Nguyen Huu Phuoc", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 4, "TC KHOA HỌC CÔNG NGHỆ GIAO THÔNG VẬN TẢI", "", "Đường sắt", "Tổng quan nghiên cứu động lực học đường sắt và khả năng ứng dụng khi vận hành tàu tốc độ cao ở Việt Nam."],
 [3777, "6104a292-3641-42c2-9a55-0454ad6fbef8", "ds229", "Giáo trình luật Hàng hải và Công ước quốc tế", "TS. Đinh Gia Huy (Chủ biên)", "Đinh Gia Huy", 2025, "Giao thông vận tải", 2, "VIỆN HÀNG HẢI", "", "Hàng hải", "Mối liên hệ giữa luật quốc gia, luật quốc tế và các công ước của Tổ chức Hàng hải Quốc tế (IMO)."],
 [3873, "c9e1a4de-30d7-43c8-ab68-743f7e190c2d", "ds203", "Giáo trình điện khí hóa đường sắt", "TS. Lê Xuân Hồng (Chủ biên), ThS. Nguyễn Thái", "Lê Xuân Hồng", 2023, "Giao thông vận tải", 2, "VIỆN CÔNG NGHỆ THÔNG TIN, ĐIỆN, ĐIỆN TỬ", "", "Đường sắt", "Các loại hình đường sắt chạy điện và những thành phần của hệ thống điện khí hóa."],
 [5721, "9dbba12d-29dd-4836-978c-de8f2598e7e6", "ds440", "Đánh giá khả năng áp dụng nhiên liệu thay thế cho tàu thủy nhằm giảm phát thải và hướng tới chiến lược hàng hải xanh tại Việt Nam", "Phạm Công Minh Toàn", "Phạm Công Minh Toàn", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 3, "LV QUẢN LÝ HỆ THỐNG CÔNG NGHIỆP VÀ LOGISTICS", "PGS. TS. Lê Hữu Sơn, TS. Trương Thanh Hải", "Logistics", "Khả năng giảm phát thải của tàu thủy tại Việt Nam thông qua việc thay đổi nhiên liệu."],
 [6224, "09b6a2ee-ecb8-49e2-95d8-fde693c9c760", "ds018", "Hệ thống thực nghiệm số (Digital Testbed) phục vụ nghiên cứu điều khiển tàu thủy: Ứng dụng trong phát triển máy lái tự động", "Nguyễn Công Vịnh", "Nguyễn Công Vịnh", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 4, "TC KHOA HỌC CÔNG NGHỆ GIAO THÔNG VẬN TẢI", "", "Hàng hải", "Ứng dụng môi trường thử nghiệm số để nghiên cứu điều khiển và phát triển máy lái tự động cho tàu thủy."],
 [3863, "5f1f9435-cc68-4189-82a2-8cfb3b59e2b0", "ds207", "Bài giảng cấu trúc dữ liệu và giải thuật", "ThS. Bùi Văn Thượng", "Bùi Văn Thượng", 2023, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 2, "VIỆN CÔNG NGHỆ THÔNG TIN, ĐIỆN, ĐIỆN TỬ", "", "Công nghệ thông tin", "Các giải thuật tìm kiếm, sắp xếp và cách tổ chức dữ liệu bằng danh sách liên kết, cây và bảng băm."],
 [3866, "3a044b7d-2bfd-4bbd-a4d8-ca9b20228862", "ds206", "Bài giảng kỹ thuật lập trình", "ThS. Nguyễn Văn Huy (Chủ biên), ThS. Nguyễn Ngọc Thạch", "Nguyễn Văn Huy", 2023, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 2, "VIỆN CÔNG NGHỆ THÔNG TIN, ĐIỆN, ĐIỆN TỬ", "", "Công nghệ thông tin", "Cấu trúc điều khiển, hàm, mảng, chuỗi và con trỏ trong C/C++."],
 [5491, "4131bf48-d026-4369-8d60-2adb02ce69c6", "ds402", "Chuyển đổi số trong quản lý nguồn nhân lực tại Trung tâm điều hành khai thác tàu lai dắt, Công ty Cổ phần Cảng Sài Gòn", "Phan Trung Hải", "Phan Trung Hải", 2025, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 3, "LV KHOA HỌC HÀNG HẢI", "TS. Nguyễn Phước Quý Phong, TS. Đặng Nhân Cách", "Hàng hải", "Trường hợp áp dụng công nghệ số vào quản lý nhân sự tại đơn vị điều hành tàu lai dắt của Cảng Sài Gòn."],
 [6255, "4e10b78d-9767-4657-bb64-2d76f80fce7a", "ds010", "Phân tích tiêu chuẩn thiết kế kết cấu mặt đường mềm theo chỉ số kết cấu (SN) của Florida và Arizona (Hoa Kỳ) và đề xuất cải tiến TCCS 37:2022", "Nguyễn Huệ Chi, Đặng Thu Hương, Phạm Duy Anh", "Nguyễn Huệ Chi", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 4, "TC KHOA HỌC CÔNG NGHỆ GIAO THÔNG VẬN TẢI", "", "Xây dựng", "Đối chiếu cách thiết kế mặt đường mềm ở hai bang của Hoa Kỳ để đề xuất điều chỉnh tiêu chuẩn Việt Nam."],
 [3853, "942cd694-5182-4c92-8c2d-203b289c7245", "ds223", "Bài giảng quản lý nguồn lực buồng máy", "ThS. MTr. Nguyễn Phúc Hải (Chủ biên), ThS. MTr. Trần Hồng Thanh, ThS. MTr. Nguyễn Văn Quí", "Nguyễn Phúc Hải", 2023, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 2, "VIỆN HÀNG HẢI", "", "Hàng hải", "Tài liệu giảng dạy của Viện Hàng hải về quản lý nguồn lực trong buồng máy tàu."],
 [3819, "63a031cc-a1e3-47bf-b095-ca95bb8a8979", "ds235", "Giáo trình quản trị chất lượng", "TS. Lê Thị Linh Giang (Chủ biên), ThS. Lã Thu Thủy, ThS. Bùi Thị Bích Liên", "Lê Thị Linh Giang", 2023, "Giao thông vận tải", 2, "VIỆN KINH TẾ VÀ PHÁT TRIỂN GIAO THÔNG VẬN TẢI", "", "Quản trị", "Cách đo lường và đánh giá chất lượng trong hoạt động quản trị."],
 [5720, "85ab8fcd-9921-4247-984f-ac0de97c32e0", "ds441", "Giải pháp nâng cao hiệu quả và phát triển bền vững vận tải xăng dầu tại tập đoàn xăng dầu Việt Nam (Petrolimex)", "Phạm Văn Bình", "Phạm Văn Bình", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 3, "LV QUẢN LÝ HỆ THỐNG CÔNG NGHIỆP VÀ LOGISTICS", "TS. Lê Văn Vang, TS. Phạm Văn Chiến", "Logistics", "Nghiên cứu hoạt động vận tải xăng dầu của Petrolimex dưới góc độ hiệu quả vận hành và phát triển bền vững."],
 [6217, "807b6770-097c-4833-aa10-8897cf35ad46", "ds019", "Mô hình và thuật toán tối ưu quản lý vận hành container trong tổ hợp cảng Models and Optimization Algorithms for Container Management in Port Complex", "Đặng Thị Bích Hoài", "Đặng Thị Bích Hoài", 2026, "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh", 4, "TC KHOA HỌC CÔNG NGHỆ GIAO THÔNG VẬN TẢI", "", "Logistics", "Dùng mô hình toán học và thuật toán tối ưu để điều phối container trong một tổ hợp cảng."],
 [3802, "56b2123d-f86c-4e37-b0e0-5d9cdcbebc30", "ds238", "Giáo trình tài chính tiền tệ", "PGS. TS. Trần Quang Phú (Chủ biên), ThS. Hà Thị Trúc Lan", "Trần Quang Phú", 2024, "Giao thông vận tải", 2, "VIỆN KINH TẾ VÀ PHÁT TRIỂN GIAO THÔNG VẬN TẢI", "", "Kinh tế", "Hệ thống ngân hàng, lãi suất tín dụng và quan hệ cung cầu tiền tệ."]
].map(([id,uuid,img,title,author,lead,year,publisher,type,collection,advisor,subject,summary])=>({
 id,img,title,author,lead,year,publisher,type,collection,advisor,subject,summary,
 source:'thuvienso.ut.edu.vn/items/'+uuid,code:'123456789/'+id
}))
const books = [...printBooks,...digitalBooks]
const bookById = new Map([...demoBooks,...books].map(b=>[b.id,b]))
const featuredIds = [27290,27287,27265,27276,27292,27274,27289,27273]
const featuredBooks = [...featuredIds.map(id=>bookById.get(id)),...printBooks.filter(b=>!featuredIds.includes(b.id))]
const notices = [
 {"id": "hoi-thao-5g-6g-duong-sat-2026", "legacyId": 0, "date": "18/12/2026", "title": "Hội thảo về hạ tầng thông tin và mạng 5G/6G cho đường sắt tốc độ cao", "lead": "Ngày 26/12/2026, UTH và Hội Vô tuyến – Điện tử Việt Nam tổ chức hội thảo về thông tin liên lạc trong điều hành chạy tàu.", "body": "Chương trình dành cho các nhà nghiên cứu, doanh nghiệp và cơ quan quản lý. Các phiên thảo luận sẽ đề cập đến quy hoạch phổ tần và ứng dụng 5G, 6G trong vận hành đường sắt.", "source": "ut.edu.vn/thong-bao-moi/ha-tang-thong-tin-va-5g6g-se-dong-vai-tro-gi-voi-duong-sat-toc-do-cao-29703.html"},
 {"id": "moi-viet-bai-ctst-2027", "legacyId": 1, "date": "11/12/2026", "title": "Mời viết bài cho Hội thảo Khoa học và Công nghệ Giao thông vận tải CTST 2027", "lead": "UTH nhận bài toàn văn đến ngày 31/03/2027. Ban tổ chức dự kiến công bố kết quả phản biện vào ngày 30/04/2027.", "body": "Hạn đăng ký tham dự là 30/04/2027. Hội thảo dự kiến diễn ra ngày 15/05/2027. Tác giả xem yêu cầu trình bày và địa chỉ gửi bài trong thông báo của trường.", "source": "ut.edu.vn/thong-bao-moi/thong-bao-vv-moi-viet-bai-cho-hoi-thao-khoa-hoc-chu-de:-khoa-hoc-va-cong-nghe-giao-thong-van-tai---ctst-2027-29696.html"},
 {"id": "le-vinh-danh-2026", "legacyId": 2, "date": "27/11/2026", "title": "Đăng ký dự Lễ vinh danh tân tiến sĩ, thạc sĩ, kỹ sư và cử nhân năm 2026", "lead": "Trường nhận đăng ký đến hết ngày 23/12/2026. Buổi lễ diễn ra lúc 15 giờ ngày 27/12/2026 tại khu giảng đường Võ Oanh.", "body": "Người tham dự có thể quét mã QR trong thông báo của trường hoặc đăng ký trực tiếp tại phòng B.1, cổng số 1, khu giảng đường Võ Oanh.", "source": "ut.edu.vn/thong-bao-moi/thong-bao-ve-viec-to-chuc-le-vinh-danh-tan-tien-si-thac-si-ky-su-va-cu-nhan-nam-2026-29687.html"},
 {"id": "ngay-sach-van-hoa-doc-2026", "legacyId": 3, "date": "21/04/2026", "title": "Ngày Sách và Văn hóa đọc Việt Nam lần thứ 5 tại UTH", "lead": "Ngày Sách và Văn hóa đọc Việt Nam lần thứ 5 tại UTH có hoạt động giới thiệu sách bằng bản thu âm.", "body": "Trung tâm Thông tin – Thư viện phối hợp với Câu lạc bộ Sách và Hành động UTH tổ chức cuộc thi “Trang sách khởi đầu – Tương lai cất cánh”.", "source": "lic.ut.edu.vn/to-chuc-ngay-sach-va-van-hoa-doc-viet-nam-lan-thu-5-nam-2026/", "archive": true, "pdf": "lic.ut.edu.vn/wp-content/uploads/2026/04/20260417-KE-HOACH-TO-CHUC-NGAY-SACH-VN.pdf"},
 {"id": "muon-lien-thu-vien-bach-khoa", "legacyId": 4, "date": "13/08/2025", "title": "Triển khai dịch vụ mượn liên thư viện với Trường Đại học Bách khoa TP.HCM", "lead": "Từ ngày 01/07/2025, thư viện UTH và thư viện Trường Đại học Bách khoa, ĐHQG TP.HCM triển khai dịch vụ mượn tài liệu giữa hai trường.", "body": "Bạn đọc tra cứu sách ở thư viện đối tác rồi gửi yêu cầu qua thư viện nơi mình có tài khoản. Xem văn bản của hai trường để phân biệt điều kiện mượn liên thư viện với mượn sách tại UTH.", "source": "lic.ut.edu.vn/v-v-trien-khai-dich-vu-muon-lien-thu-vien-giua-trung-tam-thong-tin-thu-vien-truong-dh-giao-thong-van-tai-tp-hcm-va-thu-vien-truong-dh-bach-khoa-dhqg-hcm/", "pdf": "lic.ut.edu.vn/wp-content/uploads/2025/08/2025.07.08_TB_Muonlienthuvien-BK-UTH.pdf"},
 {"id": "khao-sat-ban-doc-2024-2025", "legacyId": 5, "date": "01/07/2025", "title": "Khảo sát ý kiến bạn đọc năm học 2024–2025", "lead": "Trung tâm đã lấy ý kiến cán bộ, giảng viên và sinh viên UTH về nhu cầu tài liệu phục vụ học tập và nghiên cứu.", "body": "Đợt khảo sát trực tuyến diễn ra từ ngày 01/07 đến hết ngày 10/07/2025 và đã kết thúc.", "source": "lic.ut.edu.vn/thong-bao-v-v-khao-sat-y-kien-ban-hoc-2024-2025/", "archive": true, "pdf": "lic.ut.edu.vn/wp-content/uploads/2025/07/2025.06.30_Thong-bao-Khao-sat-y-kien-ban-doc.pdf"},
 {"id": "khai-thac-co-so-du-lieu-2022", "legacyId": 6, "date": "06/09/2022", "title": "Hướng dẫn khai thác các cơ sở dữ liệu của thư viện", "lead": "Thông báo ngày 06/09/2022 giới thiệu các nguồn tra cứu phục vụ học tập và nghiên cứu, trong đó có ProQuest Central, VJOL và JTST.", "body": "Danh sách này phản ánh các nguồn được giới thiệu năm 2022. Quyền truy cập từng cơ sở dữ liệu có thể thay đổi theo thời điểm.", "source": "lic.ut.edu.vn/thong-bao-ve-viec-khai-thac-cac-co-so-du-lieu/", "archive": true}
]
const stories = [
 {"id": "olympic-tin-hoc-icpc-2026", "legacyId": 0, "date": "16/12/2026", "title": "Sinh viên UTH lần đầu có giải ở khối Siêu cúp Olympic Tin học", "lead": "Huỳnh Vũ Nhật Linh và Nguyễn Đình Phúc giành giải Khuyến khích ở khối Siêu cúp. Hai đội tuyển UTH cũng giành giải Ba ICPC tại Đà Nẵng.", "body": "Olympic Tin học Sinh viên Việt Nam lần thứ 35 và kỳ thi lập trình ICPC diễn ra từ ngày 7 đến 11/12/2026. Đội UTH.Amateur nhận giải Ba khối Không chuyên, còn UTH.Lastchance đạt giải Ba khu vực miền Nam.", "source": "ut.edu.vn/tin-tuc-su-kien/sinh-vien-uth-ghi-dau-an-tai-olympic-tin-hoc-sinh-vien-viet-nam-va-ky-thi-lap-trinh-icpc-quoc-te-nam-2026-29701.html", "img": "news/story72", "alt": "Đoàn sinh viên UTH cầm giấy chứng nhận tại Olympic Tin học và ICPC 2026"},
 {"id": "van-tai-bien-xanh-wmu-2026", "legacyId": 1, "date": "16/12/2026", "title": "Chuyên gia Đại học Hàng hải Thế giới giảng về vận tải biển xanh tại UTH", "lead": "Ngày 14/12/2026, GS.TS. Aykut I. Ölçer trao đổi cùng sinh viên và học viên sau đại học về giảm phát thải trong hàng hải.", "body": "Viện Đào tạo và Hợp tác quốc tế tổ chức buổi học với hai chủ đề gắn liền nhau là vận tải biển xanh và cảng xanh. Diễn giả đến từ Đại học Hàng hải Thế giới tại Thụy Điển.", "source": "ut.edu.vn/tin-tuc-su-kien/sinh-vien-va-hoc-vien-sau-dai-hoc-uth-tiep-can-xu-huong-chuyen-doi-xanh-trong-nganh-hang-hai-cung-chuyen-gia-quoc-te-29700.html", "img": "news/story74", "alt": "Diễn giả trình bày các giải pháp cho ngành hàng hải trước màn chiếu"},
 {"id": "dang-thi-nguyet-aug-2026", "legacyId": 2, "date": "16/12/2026", "title": "Đặng Thị Nguyệt giành hai huy chương bạc tại Đại hội Thể thao Sinh viên Đông Nam Á", "lead": "Sinh viên UTH Đặng Thị Nguyệt cùng đội tuyển Việt Nam dự kỳ đại hội lần thứ 22 tại Malaysia.", "body": "Nguyệt giành huy chương bạc ở cả hai phần thi quyền tiêu chuẩn dành cho nữ, gồm nội dung cá nhân và đồng đội.", "source": "ut.edu.vn/tin-tuc-su-kien/sinh-vien-uth-gianh-hai-huy-chuong-bac-tai-dai-hoi-the-thao-sinh-vien-dong-nam-a-2026-29702.html", "img": "news/story70", "alt": "Các vận động viên trên bục nhận huy chương tại đại hội ở Malaysia"},
 {"id": "giai-ba-eureka-2026", "legacyId": 3, "date": "14/12/2026", "title": "Đề tài về thời điểm khởi hành của tàu thuyền đoạt giải Ba Euréka 2026", "lead": "Nhóm sinh viên UTH giành giải Ba lĩnh vực Kỹ thuật công nghệ tại kỳ thi nghiên cứu khoa học sinh viên Euréka lần thứ 28.", "body": "Từ thực tế vận tải đường thủy ở Đồng bằng sông Cửu Long, nhóm xây dựng hệ thống giúp người vận hành phương tiện chọn thời điểm khởi hành.", "source": "ut.edu.vn/tin-tuc-su-kien/uth-khep-lai-hanh-trinh-eureka-2026-voi-dau-an-giai-ba-va-nhung-thanh-tich-dang-tu-hao-29698.html", "img": "news/story78", "alt": "Nhóm nghiên cứu UTH và thông tin giải Ba Euréka 2026"},
 {"id": "hop-tac-thu-vien-bach-khoa-2025", "legacyId": 4, "date": "09/07/2025", "title": "Thư viện UTH và Bách khoa TP.HCM hợp tác cho mượn tài liệu", "lead": "Ngày 30/06/2025, đại diện thư viện hai trường ký biên bản ghi nhớ về chia sẻ nguồn tài liệu học tập và nghiên cứu.", "body": "Hai đơn vị phối hợp triển khai dịch vụ mượn liên thư viện và cung cấp thông tin cho bạn đọc của cả hai trường.", "source": "lic.ut.edu.vn/trung-tam-thong-tin-thu-vien-uth-va-thu-vien-truong-dai-hoc-bach-khoa-dai-hoc-quoc-gia-tp-hcm-ky-ket-bien-ban-ghi-nho-hop-tac/", "img": "news/story2", "alt": "Đại diện hai thư viện cầm biên bản hợp tác vừa ký"}
]
const databases=[
 ['OPAC UTH','Mục lục tài liệu của trường','opacthuvien.ut.edu.vn/opac/'],
 ['Thư viện số UTH','Tài liệu số và bộ sưu tập nội sinh','thuvienso.ut.edu.vn/home'],
 ['ProQuest Central','Bài báo và tạp chí đa ngành','www.proquest.com/'],
 ['STINET','Liên kết thông tin khoa học và công nghệ TP.HCM','stinet.gov.vn/'],
 ['STD','Công bố khoa học và công nghệ Việt Nam','nsti.vista.gov.vn/publication.html'],
 ['Nhiệm vụ KH&CN','Tra cứu đề tài nghiên cứu trong nước','nsti.vista.gov.vn/projects.html'],
 ['Ebook UT – XD','Sách điện tử chuyên ngành xây dựng','ebook.ut.edu.vn/'],
 ['Giant Ebook','Sách điện tử tiếng Việt','giantebook.com/'],
 ['VJOL','Tạp chí khoa học Việt Nam trực tuyến','vjol.info.vn/'],
 ['JTST','Tạp chí Khoa học và Công nghệ Giao thông vận tải','jtst.ut.edu.vn/'],
 ['DOAJ','Danh mục tạp chí truy cập mở','doaj.org/'],
 ['OpenStax','Giáo trình mở cho bậc đại học','openstax.org/']
]
const dspaceCommunities=[
 ['Báo cáo thực tập','thuvienso.ut.edu.vn/communities/fe1cb199-949e-4c9a-9258-c64e1dea15cd'],
 ['Khóa luận – Đồ án','thuvienso.ut.edu.vn/communities/652a03c1-b54e-467e-a7a3-c33ab0236b9d'],
 ['Luận án tiến sĩ','thuvienso.ut.edu.vn/communities/f67eefcb-2c4d-49e0-9eeb-44a223702e08'],
 ['Thiết kế môn học','thuvienso.ut.edu.vn/communities/1b34233a-31c5-4e9a-9ee6-87e7ebe86be8'],
 ['Tài liệu hội thảo – hội nghị','thuvienso.ut.edu.vn/communities/022ffcd1-bc9a-475b-96ec-7a3b6b7e13aa'],
 ['Đề tài nghiên cứu khoa học','thuvienso.ut.edu.vn/communities/063e6192-0991-4e15-a220-ddeb1e6e07cf']
]
const openResources=[
 {lang:'vi',title:'STINET',sub:'Liên kết thông tin khoa học và công nghệ TP.HCM',url:'stinet.gov.vn/',access:'Mở tra cứu · điều kiện toàn văn tùy nguồn'},
 {lang:'vi',title:'STD',sub:'Công bố khoa học và công nghệ Việt Nam',url:'nsti.vista.gov.vn/publication.html',access:'Mở tra cứu · toàn văn tùy bài'},
 {lang:'vi',title:'Nhiệm vụ KH&CN',sub:'Tra cứu đề tài nghiên cứu trong nước',url:'nsti.vista.gov.vn/projects.html',access:'Mở tra cứu thông tin đề tài'},
 {lang:'vi',title:'VJOL',sub:'Tạp chí khoa học Việt Nam trực tuyến',url:'vjol.info.vn/',access:'Truy cập mở theo từng tạp chí'},
 {lang:'vi',title:'JTST',sub:'Tạp chí Khoa học và Công nghệ Giao thông vận tải',url:'jtst.ut.edu.vn/',access:'Truy cập mở của UTH'},
 {lang:'vi',title:'Luận án tiến sĩ – Thư viện Quốc gia Việt Nam',sub:'Bộ sưu tập luận án tiến sĩ toàn văn lưu trữ tại Thư viện Quốc gia',url:'luanan.nlv.gov.vn/',access:'Truy cập mở · xem toàn văn trực tuyến'},
 {lang:'vi',title:'Thư viện số Thư viện Tổng hợp TP.HCM',sub:'Sách điện tử, sách nói, luận văn và tài liệu khoa học kỹ thuật',url:'phucvu.thuvientphcm.org.vn/Home/EBooks',access:'Mở một phần · một số mục cần tài khoản'},
 {lang:'vi',title:'Thư viện số Đại học Quốc gia Hà Nội',sub:'Tài liệu nội sinh, giáo trình và luận văn trong hệ thống ĐHQGHN',url:'repository.vnu.edu.vn/handle/VNU_123/10608',access:'Mở một phần · tùy quyền đơn vị'},
 {lang:'en',title:'DOAJ',sub:'Danh mục tạp chí truy cập mở đa ngành',url:'doaj.org/',access:'Truy cập mở toàn văn'},
 {lang:'en',title:'OpenStax',sub:'Giáo trình mở cho bậc đại học',url:'openstax.org/',access:'Truy cập mở · tải miễn phí'},
 {lang:'en',title:'DOAB',sub:'Thư mục sách học thuật truy cập mở',url:'directory.doabooks.org/',access:'Truy cập mở · tùy nhà xuất bản'},
 {lang:'en',title:'SpringerOpen Journals',sub:'Tạp chí mở về kỹ thuật, máy tính, năng lượng và kinh doanh',url:'www.springeropen.com/journals',access:'Truy cập mở toàn văn'},
 {lang:'en',title:'NDLTD (ETDs Global Search)',sub:'Chỉ mục luận văn, luận án điện tử từ các đại học trên thế giới',url:'search.ndltd.org/',access:'Chỉ mục toàn cầu · toàn văn tùy trường'},
 {lang:'en',title:'Project Gutenberg',sub:'Sách điện tử miễn phí thuộc phạm vi công cộng',url:'www.gutenberg.org/',access:'Miễn phí · phạm vi công cộng'},
 {lang:'en',title:'IG Publishing Library',sub:'Sách điện tử khoa học, kỹ thuật, công nghệ và quản lý',url:'portal.igpublish.com/iglibrary/',access:'Xem tóm tắt · toàn văn cần tài khoản'},
 {lang:'en',title:'ScienceDirect',sub:'Cơ sở dữ liệu sách và tạp chí khoa học kỹ thuật',url:'www.sciencedirect.com/',access:'Hỗn hợp · toàn văn tùy tài khoản'},
 {lang:'en',title:'Energy and AI (ScienceDirect)',sub:'Tạp chí truy cập mở về năng lượng và trí tuệ nhân tạo',url:'www.sciencedirect.com/journal/energy-and-ai',access:'Truy cập mở trên ScienceDirect'}
]
const guideDocs=[
 {group:'Tra cứu OPAC & Thư viện số',guide:'tra-cuu-sach',format:'PDF',date:'10/2024',title:'Hướng dẫn khai thác tài liệu trên OPAC',url:'lic.ut.edu.vn/wp-content/uploads/2024/10/2024.10.16_HD-khai-thac-tai-lieu-tren-OPAC.pdf'},
 {group:'Tra cứu OPAC & Thư viện số',guide:'tai-nguyen-so',format:'PDF',date:'04/2024',title:'Hướng dẫn sử dụng Thư viện số DSpace',url:'lic.ut.edu.vn/wp-content/uploads/2024/04/2024-Huong-dan-su-dung-Thu-vien-so-DSPACE.pdf'},
 {group:'Tìm bài báo, sách điện tử & đề tài KH&CN',guide:'tai-nguyen-so',format:'Video',date:'2019',title:'Hướng dẫn sử dụng CSDL ProQuest Central',url:'www.youtube.com/watch?v=iOXZTtNPDtk'},
 {group:'Tìm bài báo, sách điện tử & đề tài KH&CN',guide:'tai-nguyen-so',format:'PDF',date:'09/2022',title:'Hướng dẫn CSDL Ebook UT – XD và Giant Ebook',url:'lic.ut.edu.vn/wp-content/uploads/2022/09/2.-HDSD-CSDL-EBOOK-UT-XD-ok.pdf'},
 {group:'Tìm bài báo, sách điện tử & đề tài KH&CN',guide:'tai-nguyen-so',format:'PDF',date:'10/2022',title:'Hướng dẫn tìm kiếm và khai thác tài liệu trên STINET',url:'lic.ut.edu.vn/wp-content/uploads/2022/10/5.-HD-tim-kiem-va-khai-thac-TL-tren-STINET.pdf'},
 {group:'Tìm bài báo, sách điện tử & đề tài KH&CN',guide:'tai-nguyen-so',format:'PDF',date:'09/2022',title:'Hướng dẫn CSDL Công bố và Nhiệm vụ KH&CN Việt Nam',url:'lic.ut.edu.vn/wp-content/uploads/2022/09/3.-HDSD-CSDL-cong-bo-nhiem-vu-KH-CN-VN-.pdf'},
 {group:'Tìm bài báo, sách điện tử & đề tài KH&CN',guide:'tai-nguyen-so',format:'PDF',date:'07/2024',title:'Hướng dẫn khai thác tài liệu Viện KH&CN Giao thông vận tải',url:'lic.ut.edu.vn/wp-content/uploads/2024/07/HD-khai-thac-tai-lieu-Vien-KHCN-va-GTVT.pdf'},
 {group:'Tập huấn sử dụng thư viện',guide:'tap-huan',format:'PDF',date:'11/2024',title:'Tập huấn sử dụng thư viện và khai thác các CSDL',url:'lic.ut.edu.vn/wp-content/uploads/2024/11/1.HD-su-dung-thu-vien-va-khai-thac-hieu-qua-cac-CSDL-tai-nguyen-thong-tin-thu-vien.pdf'}
]
const centerHistory=[
 ['1991','Thành lập Thư viện trực thuộc Phòng Đào tạo của Phân hiệu Đại học Hàng hải.'],
 ['1998','Chuyển thành Tổ Thư viện trực thuộc Phòng Khoa học – Công nghệ.'],
 ['2001','Ban hành Quyết định 41/TCCB thành lập Tổ Thư viện trực thuộc Trường Đại học Giao thông vận tải TP.HCM.'],
 ['2011','Quyết định 480/QĐ/ĐH GTVT đổi tên Tổ Thư viện thành Thư viện trường.'],
 ['2014','Quyết định 235/QĐ/ĐH GTVT thành lập Trung tâm Dữ liệu và Công nghệ thông tin.'],
 ['2021','Quyết định 856/QĐ-ĐHGTVT ngày 09/12/2021 sáp nhập Thư viện với Trung tâm Dữ liệu và CNTT thành Trung tâm Thông tin – Thư viện.']
]
const partners=[
 ['Google for Education','edu.google.com/','partners/google-edu.png'],
 ['Microsoft Office 365','www.office.com/','partners/office365.png'],
 ['DEK Technologies','www.dektech.com.au/vietnam/','partners/dek.jpg'],
 ['Lumin','www.luminpdf.com/','partners/lumin.png']
]
const volunteerYears=[
 {year:'2025',members:[
  ['Nguyễn Văn A','VA','Hỗ trợ phòng đọc','Cơ sở 1 · Võ Oanh'],
  ['Trần Thị B','TB','Sắp xếp tài liệu','Cơ sở 1 · Võ Oanh'],
  ['Lê Minh C','MC','Hướng dẫn tân sinh viên','Cơ sở 2 · An Khánh'],
  ['Phạm Thu D','TD','Hỗ trợ tra cứu OPAC','Cơ sở 3 · Trung Mỹ Tây']
 ]},
 {year:'2024',members:[
  ['Hoàng Gia E','GE','Sắp xếp kho sách','Cơ sở 1 · Võ Oanh'],
  ['Võ Thanh F','TF','Truyền thông khuyến đọc','Cơ sở 2 · An Khánh'],
  ['Đặng Quốc G','QG','Hỗ trợ phòng máy','Cơ sở 3 · Trung Mỹ Tây'],
  ['Bùi Ngọc H','NH','Tiếp đón bạn đọc','Cơ sở 1 · Võ Oanh']
 ]},
 {year:'2023',members:[
  ['Đỗ Anh K','AK','Biên mục hỗ trợ','Cơ sở 1 · Võ Oanh'],
  ['Ngô Thảo L','TL','Tổ chức Ngày Sách','Cơ sở 2 · An Khánh'],
  ['Dương Hải M','HM','Hỗ trợ tra cứu số','Cơ sở 3 · Trung Mỹ Tây'],
  ['Huỳnh Mai N','MN','Hỗ trợ quầy mượn trả','Cơ sở 1 · Võ Oanh']
 ]}
]
const routeIcons={
 'tra-cuu':'Search','tra-cuu?type=1':'Book','tra-cuu?type=3':'DocumentText','tra-cuu?type=4':'BookOpen','tra-cuu-sach':'Search',
 'thu-vien-so':'Laptop','tai-nguyen-so':'Laptop','co-so-du-lieu':'Database','tai-nguyen-mo':'Globe','sach-moi':'BookSaved',
 'muon-tra':'BookOpen','dat-phong':'CalendarCheck','phong-doc':'Library','may-tinh':'Monitor','tap-huan':'Teacher',
 'xuat-ban':'Book2','nghiep-vu':'Clipboard','bo-sung':'BookBookmark','ban-doc':'Users','ho-tro':'Headphones',
 'dich-vu':'Grid','huong-dan':'Notebook','cntt':'Sliders','phan-mem':'Monitor','truc-tuyen':'Laptop',
 'giai-phap':'Globe','website':'Link','quan-tri':'UserCircle','kiem-tra':'DocumentText','phong-lab':'CalendarDays',
 'du-lieu':'Database','co-so':'Location','noi-quy':'DocumentText','uth':'Building','lich-su':'ClockCircle',
 'cong-tac-vien':'People','lien-he':'Envelope','gioi-thieu':'InfoCircle','tin-tuc':'Bell','thong-bao':'Bell',
 'ho-tro-nghiep-vu':'Clipboard','ho-tro-tu-van':'Headphones','lap-trinh-phan-mem':'Monitor','thu-vien-dien-tu':'Laptop','quan-tri-he-thong-thong-tin':'Database'
}
const centerUnits=[
 ['Bộ phận Thư viện & Học liệu','Quản lý kho sách in và tài nguyên số, biên mục nghiệp vụ, phát triển nguồn học liệu, tổ chức mượn trả, phòng đọc, phát hành giáo trình và tập huấn bạn đọc.'],
 ['Bộ phận Hạ tầng & Dịch vụ CNTT','Vận hành hạ tầng mạng, phòng máy, website, hệ thống đào tạo trực tuyến, phần mềm quản lý, tài khoản người dùng và dịch vụ quét trùng lặp.']
]
const guides={
 'tra-cuu-sach':['Tra cứu tài liệu','Chọn loại tài liệu hoặc giữ “Tất cả”. Bạn có thể nhập từ khóa không dấu, tên tác giả hoặc mã tài liệu.','Muốn tìm ngoài danh mục mẫu, mở liên kết trực tiếp tới OPAC UTH hoặc Thư viện số DSpace ở trang kết quả. Chọn nhan đề để xem vị trí xếp giá, số bản còn và biểu ghi gốc.','tra-cuu','Tra cứu ngay'],
 'tai-nguyen-so':['Khai thác tài nguyên số','Vào Thư viện số để tìm giáo trình, luận văn và tạp chí. Chọn “Mở tại Thư viện số” trên trang chi tiết để đến biểu ghi của trường.','Để đọc toàn văn, truy cập hệ thống chính thức theo quyền của tài khoản UTH. Các tài liệu hướng dẫn bên dưới đã được kiểm tra liên kết ngày 19/12/2026.','thu-vien-so','Mở thư viện số'],
 'muon-tra':['Mượn, trả và gia hạn sách','Chọn một sách in còn bản tại thư viện, bấm Đặt mượn rồi xác nhận cơ sở nhận. Khi mượn thực tế, mang thẻ sinh viên đến đúng quầy thủ thư.','Các nguồn cũ trên website thư viện đang nêu khác nhau về thời hạn mượn và mức phạt. Mượn liên thư viện với ĐH Bách khoa TP.HCM có chính sách riêng, không áp dụng cho mượn sách nội bộ.','tai-khoan','Xem sách đang mượn'],
 'phong-doc':['Phòng đọc và học nhóm','Xuất trình thẻ tại quầy trước khi vào phòng đọc. Vui lòng để điện thoại ở chế độ im lặng và sử dụng tai nghe.','Để thảo luận nhóm, chọn phòng, ngày và khung giờ còn trống. Lịch đặt phòng trên bản thử chỉ lưu cục bộ.','dat-phong','Đặt phòng học'],
 'may-tinh':['Sử dụng máy tính','Xuất trình thẻ với thủ thư trước khi sử dụng máy. Đăng nhập bằng tài khoản của trường khi được yêu cầu.','Lưu tài liệu cá nhân trước khi kết thúc phiên và đăng xuất khỏi các dịch vụ. Nếu máy hỏng, báo ngay mã máy và tình trạng cho thủ thư.','co-so','Xem các cơ sở'],
 'tap-huan':['Đào tạo và hướng dẫn','Thư viện tổ chức hướng dẫn tìm tài liệu, khai thác cơ sở dữ liệu và quản lý trích dẫn cho cá nhân hoặc nhóm lớp.','Ghi rõ chủ đề cần hướng dẫn, số người tham dự và thời gian dự kiến trong phiếu liên hệ hoặc dùng tài liệu tập huấn bên dưới.','lien-he','Liên hệ thư viện'],
 'xuat-ban':['Xuất bản, phát hành tài liệu','Giảng viên có nhu cầu phát hành giáo trình có thể liên hệ bộ phận nghiệp vụ để được hướng dẫn quy trình tiếp nhận.','Chuẩn bị thông tin tác giả, tên học phần, đề cương và đơn vị phụ trách trước khi liên hệ.','lien-he','Liên hệ nghiệp vụ'],
 'nghiep-vu':['Nghiệp vụ thư viện','Bộ phận nghiệp vụ tiếp nhận tài liệu, biên mục và phân loại theo chủ đề. Mã tài liệu dùng để phân biệt các ấn bản trong kho.','Nếu thông tin trên mục lục chưa đúng với cuốn sách bạn đang cầm, vui lòng gửi tên sách và mã tài liệu cho thủ thư.','lien-he','Báo thông tin cần sửa'],
 'bo-sung':['Phát triển tài nguyên thông tin','Thư viện tiếp nhận đề xuất bổ sung giáo trình, sách tham khảo và nguồn dữ liệu chuyên ngành từ giảng viên và sinh viên.','Tra cứu kho trước khi đề xuất. Ghi rõ nhan đề, tác giả, năm xuất bản và học phần sử dụng trong biểu mẫu liên hệ.','lien-he','Đề xuất bổ sung tài liệu'],
 'ban-doc':['Phục vụ bạn đọc','Quầy thủ thư tại mỗi cơ sở hỗ trợ bạn tìm sách trên giá, làm thủ tục mượn trả và sử dụng trang thiết bị phòng đọc.','Nếu chưa tìm thấy tài liệu, hãy ghi lại mã sách, vị trí kệ và cơ sở hiển thị trên trang chi tiết để thủ thư kiểm tra.','co-so','Tìm quầy thủ thư'],
 'phan-mem':['Phần mềm quản lý trường học','Hỗ trợ sử dụng hệ thống quản lý lớp học, học phần và báo cáo phục vụ đào tạo.','Khi gặp lỗi, hãy ghi lại tên phân hệ, thời điểm và các bước đã thực hiện.'],
 'truc-tuyen':['Hệ thống đào tạo trực tuyến','Hỗ trợ truy cập lớp học, tài liệu môn học và hoạt động kiểm tra trực tuyến.','Kiểm tra đúng học kỳ và mã học phần. Nếu lớp chưa xuất hiện, hãy gửi yêu cầu kèm mã lớp.'],
 'giai-phap':['Giải pháp CNTT và hệ thống mạng','Tư vấn hạ tầng mạng, phòng máy, lưu trữ và kết nối cho các đơn vị trong trường.','Cung cấp tên cơ sở, vị trí phòng và số lượng thiết bị để bộ phận kỹ thuật tiếp nhận.'],
 'website':['Website và lập trình phần mềm','Tiếp nhận nhu cầu xây dựng, cập nhật website và các ứng dụng phục vụ khoa, viện, phòng ban.','Mô tả nhóm người dùng, chức năng cần có và thông tin đầu mối phụ trách.'],
 'quan-tri':['Quản trị tài khoản','Hướng dẫn sử dụng tài khoản sinh viên và các dịch vụ trực tuyến của UTH.','Khi cần khôi phục quyền truy cập, sử dụng cổng hỗ trợ chính thức. Không gửi mật khẩu hay mã xác nhận trong phiếu.'],
 'kiem-tra':['Dịch vụ quét trùng lặp','Hỗ trợ kiểm tra mức độ tương đồng của luận án, luận văn, khóa luận, đồ án, bài báo khoa học, giáo trình bằng phần mềm Turnitin.','Sinh viên, giảng viên và viên chức UTH dùng Turnitin tích hợp trên hệ thống đào tạo trực tuyến của trường. Bạn đọc ngoài trường liên hệ trực tiếp văn phòng Trung tâm tại các cơ sở.'],
 'phong-lab':['Phòng lab và phòng họp trực tuyến','Hỗ trợ kiểm tra đường truyền, máy chiếu, âm thanh và thiết bị hội nghị tại các phòng học và phòng họp.','Gửi địa điểm, khung giờ, số người tham dự và danh sách thiết bị cần dùng đến bộ phận hỗ trợ trước buổi học.'],
 'du-lieu':['Quản trị website và cơ sở dữ liệu','Các đơn vị có thể yêu cầu cập nhật quyền biên tập, điều chỉnh nội dung và hỗ trợ kết nối hệ thống dữ liệu.','Nêu tên đơn vị, địa chỉ trang, thời điểm xuất hiện vấn đề và kết quả mong đợi. Không đính kèm thông tin đăng nhập.'],
 'uth':['Trường Đại học Giao thông vận tải TP.HCM','UTH đào tạo và nghiên cứu các lĩnh vực giao thông vận tải, kỹ thuật, công nghệ và kinh tế.','Thư viện kết nối các chương trình đào tạo với nguồn giáo trình, tài liệu nghiên cứu và không gian học tập tại ba cơ sở.','lich-su','Lịch sử hình thành'],
 'lich-su':['Lịch sử hình thành','Từ năm 1991 đến khi sáp nhập năm 2021 thành Trung tâm Thông tin – Thư viện theo Quyết định 856/QĐ-ĐHGTVT.','Các mốc dưới đây tổng hợp từ trang lịch sử của Trung tâm Thông tin – Thư viện UTH và chờ đơn vị rà soát trước khi công bố.','gioi-thieu','Tìm hiểu về Trung tâm'],
 'cong-tac-vien':['Cộng tác viên thư viện','Cộng tác viên hỗ trợ sắp xếp tài liệu, hướng dẫn tân sinh viên và tổ chức các hoạt động khuyến đọc.','Bản thử hiển thị danh sách ẩn danh để minh họa bố cục khi mở rộng nhiều thành viên; tên và ảnh thật chỉ đưa lên sau khi được đơn vị phê duyệt.','lien-he','Liên hệ đăng ký'],
 'noi-quy':['Nội quy thư viện','Mang theo thẻ sinh viên hoặc thẻ cán bộ, giữ trật tự, để đồ dùng cá nhân đúng nơi quy định và không ghi chú trực tiếp lên sách.','Trả tài liệu đúng hạn, sử dụng phòng đúng khung giờ đã đặt và tôn trọng quyền tác giả khi sao chép tài liệu. Quy định chi tiết về hạn mượn và xử lý vi phạm cần đối chiếu văn bản hiện hành do trường ban hành.','ho-tro','Hỏi đáp']
}
const guideGroups={
 services:['muon-tra','phong-doc','may-tinh','tap-huan','bo-sung','nghiep-vu','xuat-ban','ban-doc'],
 library:['tra-cuu-sach','tai-nguyen-so','muon-tra','phong-doc','may-tinh','tap-huan','xuat-ban','nghiep-vu','bo-sung','ban-doc'],
 it:['phan-mem','truc-tuyen','giai-phap','website','quan-tri','kiem-tra','phong-lab','du-lieu'],
 about:['uth','lich-su','cong-tac-vien','noi-quy']
}
const quick=[['Laptop','Thư viện số','thu-vien-so'],['Database','Cơ sở dữ liệu','co-so-du-lieu'],['BookOpen','Mượn & trả sách','muon-tra'],['CalendarCheck','Đặt phòng học','dat-phong'],['Clock','Giờ mở cửa','co-so']]
const resourceLinks=[['Tra cứu tài liệu','tra-cuu'],['Thư viện số','thu-vien-so'],['Cơ sở dữ liệu','co-so-du-lieu'],['Tài nguyên mở','tai-nguyen-mo'],['Sách in','sach-moi']]
const aboutLinks=[['Về trường UTH','uth'],['Lịch sử hình thành UTH','lich-su'],['Cộng tác viên','cong-tac-vien'],['Cơ sở thư viện','co-so'],['Nội quy','noi-quy']]
const nav=[
 ['Tài nguyên','tai-nguyen',resourceLinks],
 ['Dịch vụ','dich-vu',[['Mượn, trả và gia hạn','muon-tra'],['Đặt phòng học','dat-phong'],['Cơ sở & giờ mở cửa','co-so'],['Dịch vụ CNTT','cntt'],['Quét trùng lặp · Turnitin','kiem-tra'],['Hỗ trợ bạn đọc','ho-tro']]],
 ['Hướng dẫn','huong-dan'],
 ['Giới thiệu','gioi-thieu',aboutLinks]
]
const extraNav=[['Tin tức & sự kiện','tin-tuc'],['Thông báo','thong-bao'],['Liên hệ','lien-he'],['Cơ sở & giờ mở cửa','co-so'],['Hỗ trợ bạn đọc','ho-tro']]
const excerpts={
 5:'Khi khảo sát một nút giao, hãy ghi nhận dòng xe theo từng hướng trong cùng một khoảng thời gian. Tách riêng các chuyển động rẽ giúp nhận ra những xung đột mà tổng lưu lượng có thể che khuất.',
 6:'Khoảng cách ngắn nhất chưa chắc tạo ra tuyến giao hàng có chi phí thấp nhất. Để so sánh hai vị trí đặt kho, cần tính thêm thời gian chờ tại cổng cảng, tải trọng và giờ tiếp nhận của khách hàng.',
 9:'Trong chuỗi vận tải liên vùng, thời gian chuyển tải giữa hai phương thức có thể quyết định độ tin cậy của cả hành trình. Dữ liệu tại từng điểm bàn giao là cơ sở để phân tích độ trễ.',
 12:'Một lô hàng có thể đi từ nhà máy đến cảng bằng xe tải, tiếp tục bằng tàu biển và đến kho cuối bằng đường sắt. Điều cần theo dõi ở mỗi chặng là thời điểm giao nhận, chứng từ và trách nhiệm của từng bên.',
 15:'Dữ liệu đầu vào được chia theo thời gian để mô phỏng quá trình dự báo. Mỗi chuyến được mô tả bằng quãng đường, giờ xuất phát, số điểm dừng và điều kiện lưu thông.',
 16:'Độ cao mực nước tại một vị trí thay đổi theo thời gian. Khi lập kế hoạch hành trình, người đi biển phải đối chiếu thời điểm dự kiến qua luồng với dữ liệu thủy triều tại khu vực.',
 19:'Giờ mở cổng bãi, năng lực xếp dỡ và lịch tàu cần được xem cùng nhau. Khi một mắt xích thay đổi lịch, phương án điều xe cũng cần cập nhật trước khi xe đến điểm tập kết.',
 21:'Bản đồ số có thể mô tả nút giao bằng điểm, đoạn đường bằng đường và vùng phục vụ bằng đa giác. Mỗi lớp dữ liệu gắn với một bảng thuộc tính riêng.',
 23:'Quan sát thực địa được thực hiện ở nhiều thời điểm trong ngày. Nhóm nghiên cứu đối chiếu tầm nhìn, biển báo và luồng xe để nhận diện những vị trí cần khảo sát sâu hơn.'
}
