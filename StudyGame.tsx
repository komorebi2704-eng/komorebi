import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronRight, Shuffle } from "lucide-react";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";

interface Question { q: string; options: string[]; answer: number; explain: string; }

const SUBJECTS = [
  { id:"toan", label:"Toán", emoji:"📐", color:"#4A90D0" },
  { id:"ly", label:"Vật lý", emoji:"⚡", color:"#D4A017" },
  { id:"hoa", label:"Hóa học", emoji:"🧪", color:"#5BAD6F" },
  { id:"su", label:"Lịch sử", emoji:"📜", color:"#C85020" },
  { id:"dia", label:"Địa lý", emoji:"🌏", color:"#B060C0" },
];

function shuffle<T>(arr: T[]): T[] { return [...arr].sort(()=>Math.random()-0.5); }

const QUESTIONS: Record<string, Question[]> = {
  toan: [
    {q:"Phương trình x²-5x+6=0 có tổng hai nghiệm là?",options:["3","5","-5","6"],answer:1,explain:"Theo Viète: x₁+x₂ = -b/a = 5."},
    {q:"Đạo hàm của y=sin(2x) là?",options:["cos(2x)","2cos(2x)","-cos(2x)","-2cos(2x)"],answer:1,explain:"y'=cos(2x)·2=2cos(2x) theo quy tắc hàm hợp."},
    {q:"∫₀¹ 2x dx = ?",options:["0","1","2","4"],answer:1,explain:"∫₀¹2x dx=[x²]₀¹=1."},
    {q:"log₂(8) = ?",options:["2","3","4","6"],answer:1,explain:"log₂(8)=log₂(2³)=3."},
    {q:"Số phức z=3+4i có modulus là?",options:["3","4","5","7"],answer:2,explain:"|z|=√(9+16)=5."},
    {q:"Hàm y=x³-3x đồng biến trên?",options:["(-1;1)","(1;+∞)","(-∞;-1)","(-∞;-1)∪(1;+∞)"],answer:3,explain:"y'=3x²-3>0 ⟺ x<-1 hoặc x>1."},
    {q:"lim(x→0) sinx/x = ?",options:["0","1","∞","Không tồn tại"],answer:1,explain:"Đây là giới hạn nổi tiếng bằng 1."},
    {q:"Diện tích hình tròn r=5cm là?",options:["10π","25π","50π","100π"],answer:1,explain:"S=πr²=25π cm²."},
    {q:"(a+b)²-(a-b)² rút gọn là?",options:["2a²","2b²","4ab","2ab"],answer:2,explain:"(a+b)²-(a-b)²=4ab."},
    {q:"Số hạng thứ 4 của cấp số nhân u₁=2, q=3 là?",options:["18","27","54","162"],answer:2,explain:"u₄=2·3³=54."},
    {q:"Tổ hợp C(5,2) = ?",options:["10","20","5","15"],answer:0,explain:"C(5,2)=5!/(2!·3!)=10."},
    {q:"Xác suất tung một đồng xu ra mặt ngửa là?",options:["1/4","1/3","1/2","2/3"],answer:2,explain:"Đồng xu có 2 mặt bằng nhau, P=1/2."},
    {q:"Hàm số y=e^x có đạo hàm là?",options:["xe^(x-1)","e^x","1/e^x","0"],answer:1,explain:"Đạo hàm đặc biệt: (eˣ)'=eˣ."},
    {q:"Phương trình đường tròn tâm O(0,0) bán kính 3 là?",options:["x²+y²=3","x²+y²=9","x²+y²=6","x+y=3"],answer:1,explain:"Phương trình đường tròn: x²+y²=r²=9."},
    {q:"Công thức nghiệm phương trình ax²+bx+c=0: x=?",options:["(-b±√Δ)/(2a)","(-b±√Δ)/a","(b±√Δ)/(2a)","-b/(2a)"],answer:0,explain:"Công thức nghiệm bậc hai: x=(-b±√(b²-4ac))/(2a)."},
    {q:"Giá trị lớn nhất của hàm y=-x²+4x trên ℝ là?",options:["2","3","4","8"],answer:2,explain:"y=-x²+4x=-(x-2)²+4, giá trị lớn nhất là 4 tại x=2."},
    {q:"Tổng cấp số cộng S₅ với u₁=1, d=2 là?",options:["9","25","15","21"],answer:1,explain:"S₅=5/2·(2·1+4·2)=5/2·10=25."},
    {q:"∫ eˣdx = ?",options:["eˣ+C","eˣ/x+C","xeˣ+C","e^(x+1)+C"],answer:0,explain:"Tích phân cơ bản: ∫eˣdx=eˣ+C."},
    {q:"Côsin của góc 60° là?",options:["√3/2","1/2","√2/2","1"],answer:1,explain:"cos60°=1/2."},
    {q:"Nếu f(x)=x³ thì f'(2)=?",options:["6","8","12","4"],answer:2,explain:"f'(x)=3x², f'(2)=3·4=12."},
  ],
  ly: [
    {q:"F=ma với m=2kg, a=5m/s² → F=?",options:["2.5N","10N","0.4N","7N"],answer:1,explain:"F=ma=2×5=10N (Định luật II Newton)."},
    {q:"Công thức động năng là?",options:["Eđ=mv²","Eđ=½mv²","Eđ=2mv²","Eđ=mv²/4"],answer:1,explain:"Động năng: Eđ=½mv²."},
    {q:"Sóng EM λ=300m có f=?",options:["1MHz","10MHz","100kHz","1GHz"],answer:0,explain:"f=c/λ=3×10⁸/300=10⁶Hz=1MHz."},
    {q:"Điện trở R tỉ lệ thuận với?",options:["Chiều dài dây","Tiết diện dây","Điện áp","Cường độ dòng điện"],answer:0,explain:"R=ρl/S → tỉ lệ thuận với chiều dài l."},
    {q:"T=1/f là công thức gì?",options:["Liên hệ chu kỳ-tần số","Định luật Hooke","Định luật Ohm","Công thức vận tốc"],answer:0,explain:"T=1/f, đây là định nghĩa chu kỳ và tần số."},
    {q:"Ánh sáng trắng tán sắc qua lăng kính vì?",options:["Chiết suất phụ thuộc bước sóng","Phản xạ toàn phần","Giao thoa","Nhiễu xạ"],answer:0,explain:"Chiết suất phụ thuộc bước sóng nên các màu lệch góc khác nhau."},
    {q:"x=Acos(ωt+φ): biên độ dao động là?",options:["ω","φ","t","A"],answer:3,explain:"Biên độ là A — hệ số của cosine."},
    {q:"E=mc² — c là?",options:["Tốc độ âm thanh","Tốc độ ánh sáng","Khối lượng","Gia tốc"],answer:1,explain:"c=3×10⁸ m/s là tốc độ ánh sáng trong chân không."},
    {q:"Hiện tượng quang điện chứng tỏ ánh sáng có?",options:["Tính chất sóng","Tính chất hạt","Vừa sóng vừa hạt","Tính điện từ"],answer:1,explain:"Quang điện chứng tỏ photon — tính hạt."},
    {q:"Tai người nghe được âm từ?",options:["0-20Hz","20Hz-20kHz","20kHz-200kHz","1Hz-1kHz"],answer:1,explain:"Vùng nghe của người: 20Hz đến 20.000Hz."},
    {q:"Vận tốc ánh sáng trong chân không là?",options:["3×10⁶ m/s","3×10⁸ m/s","3×10¹⁰ m/s","3×10⁴ m/s"],answer:1,explain:"c=3×10⁸ m/s — hằng số vật lý cơ bản."},
    {q:"Định luật Ohm: U=?",options:["I·R","I/R","R/I","I²·R"],answer:0,explain:"U=I·R — điện áp bằng cường độ nhân điện trở."},
    {q:"Hiệu điện thế 12V, R=4Ω → I=?",options:["3A","48A","0.33A","8A"],answer:0,explain:"I=U/R=12/4=3A."},
    {q:"Gia tốc trọng trường g≈?",options:["10 m/s²","9.8 m/s²","Cả A và B","1 m/s²"],answer:2,explain:"g≈9.8 m/s² (hay dùng 10 m/s² để tính toán)."},
    {q:"Thấu kính hội tụ có tiêu cự f>0, tia sáng song song với trục chính sẽ?",options:["Phân kỳ","Hội tụ tại tiêu điểm","Đi thẳng","Phản xạ"],answer:1,explain:"Thấu kính hội tụ làm tia song song hội tụ tại tiêu điểm F."},
    {q:"Nhiệt lượng Q=mcΔt — m là?",options:["Nhiệt dung riêng","Khối lượng","Môi trường","Mật độ"],answer:1,explain:"m là khối lượng vật chất trong công thức nhiệt lượng."},
    {q:"Công thức tính công A=?",options:["F·t","F·s·cosα","F·v","F²·s"],answer:1,explain:"A=F·s·cosα, với α là góc giữa lực và đường dịch chuyển."},
    {q:"Áp suất p=F/S — đơn vị là?",options:["Joule","Pascal","Newton","Watt"],answer:1,explain:"Đơn vị áp suất là Pascal (Pa=N/m²)."},
    {q:"Công suất P=A/t — đơn vị là?",options:["Joule","Pascal","Newton","Watt"],answer:3,explain:"Công suất đo bằng Watt (W=J/s)."},
    {q:"Trong dao động cơ, khi vật ở vị trí biên thì vận tốc là?",options:["Cực đại","Bằng 0","Không đổi","Âm"],answer:1,explain:"Tại biên, vật dừng lại để đổi chiều → v=0."},
  ],
  hoa: [
    {q:"Nguyên tử khối của C (carbon) là?",options:["6","12","14","16"],answer:1,explain:"C có nguyên tử khối 12 đvC."},
    {q:"NaOH + HCl → ? + H₂O",options:["NaCl","Na₂Cl","NaOH₂","Na₂O"],answer:0,explain:"NaOH+HCl→NaCl+H₂O (phản ứng trung hòa)."},
    {q:"Công thức glucozơ là?",options:["C₁₂H₂₂O₁₁","C₆H₁₂O₆","C₂H₅OH","CH₃COOH"],answer:1,explain:"Glucozơ: C₆H₁₂O₆."},
    {q:"Số oxi hóa của S trong H₂SO₄ là?",options:["+2","+4","+6","-2"],answer:2,explain:"2(+1)+S+4(-2)=0 → S=+6."},
    {q:"Phản ứng este hóa tạo ra?",options:["Muối","Este","Ankan","Anken"],answer:1,explain:"Axit+Ancol→Este+H₂O."},
    {q:"Ion nào là cation trong NaCl?",options:["Cl⁻","Na⁺","OH⁻","H⁺"],answer:1,explain:"NaCl→Na⁺+Cl⁻; Na⁺ là cation."},
    {q:"Axit mạnh trong các axit sau là?",options:["CH₃COOH","H₂CO₃","HCl","H₂SO₃"],answer:2,explain:"HCl là axit mạnh, phân ly hoàn toàn."},
    {q:"H₂O có liên kết gì?",options:["Liên kết ion","Cộng hóa trị có cực","Cộng hóa trị không cực","Kim loại"],answer:1,explain:"H₂O có liên kết cộng hóa trị có cực (O âm điện hơn H)."},
    {q:"Công thức amoniac là?",options:["NO₂","NH₃","N₂O","NO"],answer:1,explain:"Amoniac: NH₃."},
    {q:"Phản ứng CH₄+Cl₂ → CH₃Cl+HCl là loại?",options:["Cộng","Thế","Tách","Oxi hóa-khử"],answer:1,explain:"Phản ứng thế halogen (substitution) của ankan."},
    {q:"Kim loại kiềm nào hoạt động hóa học mạnh nhất?",options:["Li","Na","K","Cs"],answer:3,explain:"Cs (Caesium) hoạt động mạnh nhất trong nhóm kim loại kiềm."},
    {q:"pH của dung dịch axit HCl 0.1M là?",options:["0","1","7","14"],answer:1,explain:"pH=-log[H⁺]=-log(0.1)=1."},
    {q:"Công thức phân tử của benzen là?",options:["C₆H₁₂","C₆H₆","C₆H₁₄","C₅H₆"],answer:1,explain:"Benzen: C₆H₆ (vòng thơm)."},
    {q:"Al₂O₃ là oxit gì?",options:["Oxit axit","Oxit bazơ","Oxit lưỡng tính","Oxit trung tính"],answer:2,explain:"Al₂O₃ là oxit lưỡng tính, phản ứng cả với axit và bazơ."},
    {q:"Phân bón KNO₃ cung cấp nguyên tố nào cho cây?",options:["K và P","K và N","N và P","K, N và P"],answer:1,explain:"KNO₃ cung cấp K (kali) và N (đạm) cho cây."},
    {q:"Phản ứng nào sau đây tạo ra kết tủa trắng?",options:["NaCl+KNO₃","BaCl₂+H₂SO₄","KOH+HCl","NaOH+HCl"],answer:1,explain:"BaCl₂+H₂SO₄→BaSO₄↓(trắng)+2HCl."},
    {q:"Etanol (C₂H₅OH) có nhóm chức gì?",options:["Aldehyde","Ketone","Hydroxyl -OH","Carboxyl -COOH"],answer:2,explain:"Etanol có nhóm hydroxyl -OH → ancol."},
    {q:"Trong phản ứng oxi hóa-khử, chất khử là chất?",options:["Nhận electron","Nhường electron","Không thay đổi số oxi hóa","Tạo ra oxi"],answer:1,explain:"Chất khử là chất nhường electron (bị oxi hóa)."},
    {q:"Nguyên tố nào có ký hiệu Fe?",options:["Fluorine","Sắt","Đồng","Vàng"],answer:1,explain:"Fe là ký hiệu hóa học của Sắt (Iron)."},
    {q:"Nhiệt phân CaCO₃ tạo ra?",options:["CaO+CO₂","Ca+CO₃","Ca(OH)₂+CO₂","CaO+CO"],answer:0,explain:"CaCO₃→CaO+CO₂ (phản ứng nhiệt phân đá vôi)."},
  ],
  su: [
    {q:"Chiến dịch Điện Biên Phủ kết thúc ngày?",options:["7/5/1953","7/5/1954","20/7/1954","2/9/1945"],answer:1,explain:"Chiến thắng Điện Biên Phủ ngày 7/5/1954."},
    {q:"Đảng Cộng sản Việt Nam thành lập năm?",options:["3/2/1930","19/8/1945","2/9/1945","30/4/1975"],answer:0,explain:"Đảng CSVN thành lập 3/2/1930 tại Hương Cảng."},
    {q:"Hiệp định Paris ký kết năm?",options:["1968","1972","1973","1975"],answer:2,explain:"Hiệp định Paris ký 27/1/1973."},
    {q:"Chiến dịch Hồ Chí Minh thắng lợi ngày?",options:["28/4/1975","30/4/1975","1/5/1975","2/9/1975"],answer:1,explain:"Giải phóng miền Nam 30/4/1975."},
    {q:"Khởi nghĩa tháng Tám 1945 bùng nổ ở Hà Nội vào?",options:["15/8/1945","18/8/1945","19/8/1945","20/8/1945"],answer:2,explain:"Tổng khởi nghĩa ở Hà Nội ngày 19/8/1945."},
    {q:"Chiến lược 'Chiến tranh đặc biệt' thực hiện từ?",options:["1954-1960","1961-1965","1965-1968","1969-1973"],answer:1,explain:"Chiến tranh đặc biệt: 1961-1965."},
    {q:"Phong trào Đồng khởi nổ ra mạnh nhất năm?",options:["1957","1959","1960","1961"],answer:2,explain:"Đồng khởi bùng nổ 1960, khởi đầu từ Bến Tre."},
    {q:"Quân Pháp đổ bộ Đà Nẵng mở đầu xâm lược VN năm?",options:["1857","1858","1859","1860"],answer:1,explain:"1/9/1858 — mở đầu chiến tranh xâm lược."},
    {q:"Tuyên ngôn Độc lập 2/9/1945 do ai đọc?",options:["Trường Chinh","Võ Nguyên Giáp","Hồ Chí Minh","Phạm Văn Đồng"],answer:2,explain:"Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập."},
    {q:"Mặt trận Việt Minh thành lập năm?",options:["1939","1940","1941","1945"],answer:2,explain:"Việt Minh thành lập 19/5/1941 tại Pac Bó."},
    {q:"Hội nghị Genève về Đông Dương ký kết năm?",options:["1953","1954","1955","1956"],answer:1,explain:"Hiệp định Genève ký 20/7/1954."},
    {q:"Cách mạng Tháng Mười Nga (1917) lật đổ chế độ nào?",options:["Phát xít","Sa hoàng","Cộng hòa","Phong kiến"],answer:1,explain:"Cách mạng Tháng Mười lật đổ chế độ Sa hoàng Nga."},
    {q:"Chiến tranh thế giới thứ nhất kết thúc năm?",options:["1916","1917","1918","1919"],answer:2,explain:"WW1 kết thúc 11/11/1918."},
    {q:"Liên Hợp Quốc thành lập năm?",options:["1944","1945","1946","1947"],answer:1,explain:"LHQ thành lập 24/10/1945."},
    {q:"Chiến tranh Việt Nam-Mỹ 1965-1973 gọi là chiến lược?",options:["Chiến tranh đặc biệt","Chiến tranh cục bộ","Chiến tranh Mỹ hóa","Việt Nam hóa chiến tranh"],answer:1,explain:"1965-1968 là 'Chiến tranh cục bộ' (Mỹ đổ quân trực tiếp)."},
    {q:"Phong trào Cần Vương (1885) lãnh đạo bởi?",options:["Hoàng Hoa Thám","Tôn Thất Thuyết","Phan Đình Phùng","Phan Bội Châu"],answer:1,explain:"Tôn Thất Thuyết và vua Hàm Nghi khởi xướng Cần Vương."},
    {q:"Hiệp ước Nhâm Tuất (1862) nhường cho Pháp?",options:["Bắc Kỳ","Nam Kỳ (3 tỉnh)","Trung Kỳ","Toàn Đông Dương"],answer:1,explain:"1862: nhường 3 tỉnh miền Đông Nam Kỳ."},
    {q:"Trận Bạch Đằng năm 938 do ai chỉ huy?",options:["Lý Thường Kiệt","Ngô Quyền","Trần Hưng Đạo","Đinh Bộ Lĩnh"],answer:1,explain:"Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng năm 938."},
    {q:"Nhà Lý dời đô về Thăng Long (Hà Nội) năm?",options:["968","979","1009","1010"],answer:3,explain:"Lý Thái Tổ dời đô từ Hoa Lư ra Thăng Long năm 1010."},
    {q:"Chiến thắng Ngọc Hồi-Đống Đa (1789) chống quân nào?",options:["Minh","Thanh","Mông Cổ","Pháp"],answer:1,explain:"Quang Trung đại phá 29 vạn quân Thanh năm 1789."},
  ],
  dia: [
    {q:"Đỉnh núi cao nhất Việt Nam là?",options:["Pu Si Lung","Phan Si Pan","Ngọc Linh","Tây Côn Lĩnh"],answer:1,explain:"Fansipan (Phan Si Pan) cao 3.143m."},
    {q:"Việt Nam nằm trong múi giờ nào?",options:["GMT+5","GMT+6","GMT+7","GMT+8"],answer:2,explain:"Việt Nam: GMT+7 (Indochina Time)."},
    {q:"Sông dài nhất chảy qua lãnh thổ Việt Nam là?",options:["Sông Đà","Sông Hồng","Sông Mê Kông","Sông Đồng Nai"],answer:2,explain:"Sông Mê Kông dài nhất chảy qua VN."},
    {q:"Thủ đô Hà Nội nằm bên bờ sông nào?",options:["Sông Đáy","Sông Đuống","Sông Hồng","Sông Cầu"],answer:2,explain:"Hà Nội nằm bên bờ sông Hồng."},
    {q:"Đồng bằng sông Cửu Long có diện tích khoảng?",options:["20.000km²","40.000km²","60.000km²","80.000km²"],answer:1,explain:"ĐBSCL khoảng 40.000km²."},
    {q:"Khí hậu miền Nam VN thuộc loại?",options:["Nhiệt đới ẩm gió mùa","Cận nhiệt đới","Nhiệt đới cận xích đạo","Ôn đới"],answer:2,explain:"Miền Nam: khí hậu nhiệt đới cận xích đạo, 2 mùa mưa-khô."},
    {q:"Tỉnh có diện tích lớn nhất Việt Nam là?",options:["Gia Lai","Đắk Lắk","Nghệ An","Thanh Hóa"],answer:2,explain:"Nghệ An lớn nhất (~16.487km²)."},
    {q:"Đường bờ biển VN dài khoảng?",options:["1.000km","2.000km","3.260km","4.000km"],answer:2,explain:"Đường bờ biển VN khoảng 3.260km."},
    {q:"Cao nguyên nào lớn nhất ở Tây Nguyên?",options:["Cao nguyên Đắk Lắk","Cao nguyên Di Linh","Cao nguyên Lâm Viên","Cao nguyên Mộc Châu"],answer:0,explain:"Cao nguyên Đắk Lắk rộng nhất Tây Nguyên."},
    {q:"Vùng kinh tế trọng điểm phía Bắc có trung tâm là?",options:["Hải Phòng","Hà Nội","Bắc Ninh","Vĩnh Phúc"],answer:1,explain:"Hà Nội là trung tâm vùng KTTĐ phía Bắc."},
    {q:"Dân số Việt Nam năm 2023 khoảng?",options:["80 triệu","90 triệu","98 triệu","105 triệu"],answer:2,explain:"Dân số VN khoảng 98-99 triệu người (2023)."},
    {q:"Biển Đông nằm ở phía nào của Việt Nam?",options:["Phía Bắc","Phía Tây","Phía Đông và Nam","Phía Tây Nam"],answer:2,explain:"Biển Đông tiếp giáp phía Đông và Nam Việt Nam."},
    {q:"Đồng bằng sông Hồng chịu ảnh hưởng của khí hậu nào?",options:["Nhiệt đới ẩm gió mùa","Cận nhiệt đới","Xích đạo","Ôn đới"],answer:0,explain:"ĐBSH có khí hậu nhiệt đới ẩm gió mùa, có 4 mùa rõ rệt."},
    {q:"Cảng biển lớn nhất Việt Nam (lưu lượng hàng hóa) là?",options:["Cảng Hải Phòng","Cảng Đà Nẵng","Cảng Cát Lái (TPHCM)","Cảng Cần Thơ"],answer:2,explain:"Cảng Cát Lái có lưu lượng hàng hóa lớn nhất."},
    {q:"Rừng ngập mặn Cần Giờ thuộc tỉnh/thành phố nào?",options:["Cần Thơ","Tiền Giang","TP. Hồ Chí Minh","Đồng Nai"],answer:2,explain:"Rừng Cần Giờ thuộc TP. Hồ Chí Minh, được UNESCO công nhận."},
    {q:"Hồ nước ngọt lớn nhất Việt Nam là?",options:["Hồ Tây","Hồ Ba Bể","Hồ Hoàn Kiếm","Biển Hồ Pleiku"],answer:1,explain:"Hồ Ba Bể (Bắc Kạn) là hồ nước ngọt lớn nhất VN."},
    {q:"Quần đảo nào xa nhất của Việt Nam?",options:["Hoàng Sa","Trường Sa","Côn Đảo","Phú Quốc"],answer:1,explain:"Quần đảo Trường Sa nằm xa nhất trong các quần đảo của VN."},
    {q:"Đường Hồ Chí Minh trên biển phục vụ vận chuyển trong chiến tranh, đi qua vùng biển nào?",options:["Biển Đông","Thái Bình Dương","Ấn Độ Dương","Biển Đỏ"],answer:0,explain:"Đường mòn Hồ Chí Minh trên biển đi qua Biển Đông vào miền Nam."},
    {q:"Nước láng giềng phía Bắc của Việt Nam là?",options:["Lào","Campuchia","Trung Quốc","Thái Lan"],answer:2,explain:"Việt Nam giáp Trung Quốc ở phía Bắc, Lào và Campuchia ở phía Tây."},
    {q:"Mũi Cà Mau là điểm cực nào của Việt Nam?",options:["Cực Bắc","Cực Nam","Cực Đông","Cực Tây"],answer:1,explain:"Mũi Cà Mau là điểm cực Nam của lãnh thổ đất liền VN."},
  ],
};

export function StudyGame() {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const questions = useMemo(() => {
    if (!selectedSubject) return [];
    return shuffle(QUESTIONS[selectedSubject] ?? []);
  }, [selectedSubject]);

  const currentQ = questions[qIdx] ?? null;

  const handleAnswer = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
  };

  const handleNext = () => {
    setQIdx(i => (i + 1) % questions.length);
    setSelected(null);
    setShowResult(false);
  };

  const handleRandom = () => {
    const next = Math.floor(Math.random() * questions.length);
    setQIdx(next === qIdx ? (next + 1) % questions.length : next);
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-4">
        <button onClick={() => selectedSubject ? setSelectedSubject(null) : navigate(-1)}
          className="text-xs text-foreground/40 hover:text-foreground/70 border border-border rounded-full px-3 py-1 transition-all"
          style={{ fontFamily: G }}>
          ← {selectedSubject ? "chọn môn khác" : "quay về"}
        </button>
        <h2 className="text-lg font-bold" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>
          📚 Chăm ngoan học giỏi
        </h2>
        <div className="w-20" />
      </div>

      {!selectedSubject ? (
        <div className="w-full">
          <p className="text-center italic text-sm text-foreground/50 mb-6" style={{ fontFamily: G }}>chọn môn muốn ôn tập</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
            {SUBJECTS.map(s => (
              <motion.button key={s.id}
                onClick={() => { setSelectedSubject(s.id); setQIdx(0); setSelected(null); setShowResult(false); }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card/80 p-5 cursor-pointer hover:border-[var(--color-pastel-dark)] transition-all">
                <span className="text-4xl">{s.emoji}</span>
                <span className="font-bold text-sm md:text-base text-foreground" style={{ fontFamily: P }}>{s.label}</span>
                <span className="text-[10px] text-foreground/40" style={{ fontFamily: G }}>{QUESTIONS[s.id]?.length ?? 0} câu hỏi</span>
              </motion.button>
            ))}
          </div>
        </div>
      ) : currentQ ? (
        <div className="w-full flex flex-col gap-4">
          {/* Progress + controls */}
          <div className="flex items-center justify-between text-xs text-foreground/40" style={{ fontFamily: G }}>
            <span>{SUBJECTS.find(s=>s.id===selectedSubject)?.emoji} {SUBJECTS.find(s=>s.id===selectedSubject)?.label}</span>
            <div className="flex items-center gap-2">
              <span>câu {qIdx + 1} / {questions.length}</span>
              {/* Skip button — visible BEFORE answering */}
              {!showResult && (
                <button onClick={handleRandom}
                  className="flex items-center gap-1 px-2 py-1 rounded-full border border-border hover:border-[var(--color-pastel-dark)] transition-all text-[10px]"
                  style={{ fontFamily: G }}>
                  <Shuffle size={9} /> random câu
                </button>
              )}
            </div>
          </div>

          {/* Question card */}
          <motion.div key={qIdx}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border bg-card/80 p-5 shadow-md">
            <p className="text-sm md:text-base font-bold text-foreground leading-relaxed mb-5" style={{ fontFamily: P }}>
              {currentQ.q}
            </p>

            {/* Options */}
            <div className="flex flex-col gap-2">
              {currentQ.options.map((opt, i) => {
                let bg = "var(--background)"; let border = "var(--border)";
                if (showResult) {
                  if (i === currentQ.answer) { bg="rgba(91,173,111,0.2)"; border="rgba(91,173,111,0.6)"; }
                  else if (i === selected && selected !== currentQ.answer) { bg="rgba(200,80,32,0.15)"; border="rgba(200,80,32,0.4)"; }
                } else if (i === selected) { bg="rgba(212,160,20,0.15)"; border="rgba(212,160,20,0.5)"; }
                return (
                  <button key={i} onClick={() => handleAnswer(i)} disabled={showResult}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all disabled:cursor-default"
                    style={{ background: bg, borderColor: border }}>
                    <span className="flex-shrink-0 w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold text-foreground/60">
                      {["A","B","C","D"][i]}
                    </span>
                    <span className="text-sm text-foreground" style={{ fontFamily: G }}>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Result */}
            <AnimatePresence>
              {showResult && (
                <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} className="mt-4 overflow-hidden">
                  <div className="rounded-xl p-4 border" style={{
                    background: selected===currentQ.answer ? "rgba(91,173,111,0.1)" : "rgba(200,80,32,0.08)",
                    borderColor: selected===currentQ.answer ? "rgba(91,173,111,0.4)" : "rgba(200,80,32,0.3)",
                  }}>
                    <p className="text-xs font-bold mb-1" style={{ fontFamily: P, color: selected===currentQ.answer ? "#5BAD6F":"#C85020" }}>
                      {selected===currentQ.answer ? "✓ Chính xác!" : "✗ Chưa đúng!"}
                    </p>
                    <p className="text-xs text-foreground/75" style={{ fontFamily: G }}>
                      <strong>Đáp án: {["A","B","C","D"][currentQ.answer]}. {currentQ.options[currentQ.answer]}</strong>
                    </p>
                    <p className="text-xs text-foreground/60 mt-1 leading-relaxed" style={{ fontFamily: G }}>{currentQ.explain}</p>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={handleRandom}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-border text-xs font-bold text-foreground/70 hover:border-[var(--color-pastel-dark)] transition-all"
                      style={{ fontFamily: G }}>
                      <Shuffle size={12} /> Random câu khác
                    </button>
                    <button onClick={handleNext}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all"
                      style={{ fontFamily: G, background:"linear-gradient(135deg,#C8920A,#E8B86D)", color:"#1C0A00" }}>
                      Câu tiếp <ChevronRight size={12} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      ) : null}
    </div>
  );
}
