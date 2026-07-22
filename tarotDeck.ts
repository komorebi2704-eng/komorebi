export interface TarotCard {
  id: number;
  name: string;
  image: string;
  keyword: string;
  meaning: string;
  story: string;
}

export const tarotDeck: TarotCard[] = [
  {
    id: 0,
    name: "0. Kẻ Khờ (The Fool)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar00.jpg",
    keyword: "Khởi đầu mới, ngây thơ, tự do, phiêu lưu",
    meaning: "The Fool đại diện cho sự khởi đầu, sự hồn nhiên và khao khát tự do tuyệt đối. Đây là lúc bạn bước vào một hành trình mới mà không cần tính toán quá nhiều. Hãy tin tưởng vào bản năng và lòng dũng cảm của mình.",
    story: "Một chàng trai trẻ đứng ở rìa vách đá, đầu ngẩng cao, ánh mắt hướng về bầu trời mà không mảy may quan tâm đến vực thẳm dưới chân. Cậu đại diện cho linh hồn tự do chưa bị ràng buộc bởi thế gian."
  },
  {
    id: 1,
    name: "I. Pháp Sư (The Magician)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar01.jpg",
    keyword: "Sáng tạo, tập trung, kỹ năng, ý chí",
    meaning: "Bạn đã có sẵn mọi nguồn lực trong tay để hiện thực hóa ước mơ. Sức mạnh, trí tuệ và sự sáng tạo đang ở đỉnh cao. Đây là thời điểm tuyệt vời để hành động và biến ý tưởng thành hiện thực.",
    story: "Vị Pháp sư đứng trước chiếc bàn chứa đủ bốn biểu tượng: Gậy, Cốc, Kiếm và Tiền. Một tay chỉ lên trời, một tay chỉ xuống đất, kết nối sức mạnh vô hạn của vũ trụ vào thế giới trần gian."
  },
  {
    id: 2,
    name: "II. Nữ Tư Tế (The High Priestess)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar02.jpg",
    keyword: "Trực giác, bí ẩn, tiềm thức, sự tĩnh lặng",
    meaning: "Hãy lắng nghe tiếng nói bên trong mình thay vì tìm kiếm câu trả lời từ bên ngoài. Những gì bạn cần biết đã có sẵn trong trực giác sâu thẳm. Hãy tĩnh tâm và cho phép sự hiểu biết nổi lên tự nhiên.",
    story: "Nữ Tư Tế ngồi tĩnh lặng giữa hai cột trụ Ánh sáng và Bóng tối. Trên đùi nàng là cuộn giấy TORA ẩn chứa những bí mật sâu kín của vũ trụ, dành cho ai biết dùng trái tim để thấu hiểu."
  },
  {
    id: 3,
    name: "III. Nữ Hoàng (The Empress)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar03.jpg",
    keyword: "Nuôi dưỡng, phong phú, nữ tính, thiên nhiên",
    meaning: "Giai đoạn của sự sinh sôi nảy nở, tình yêu thương và sự chăm sóc. Bạn đang được bao bọc bởi năng lượng ấm áp. Hãy trân trọng cái đẹp xung quanh và nuôi dưỡng tâm hồn lẫn những mối quan hệ quý giá.",
    story: "Một nữ hoàng mang thai ngồi trên ngai vàng giữa cánh đồng lúa mì tươi tốt. Nàng là hiện thân của Đất Mẹ, mang đến sự sống và tình yêu vô điều kiện cho muôn loài sinh sống trên mặt đất."
  },
  {
    id: 4,
    name: "IV. Hoàng Đế (The Emperor)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar04.jpg",
    keyword: "Quyền lực, cấu trúc, logic, tính cha",
    meaning: "Đại diện cho sự ổn định, kỷ luật và khả năng lãnh đạo. Đây là lúc bạn cần dùng lý trí, đặt ra những nguyên tắc rõ ràng để bảo vệ và xây dựng thành tựu vững chắc trước thử thách.",
    story: "Hoàng đế ngồi vững chãi trên ngai vàng bằng đá chạm khắc hình đầu cừu đực. Ánh mắt ông kiên định, toát lên sự uy quyền của một người cai trị nắm giữ trật tự và vận mệnh thế giới."
  },
  {
    id: 5,
    name: "V. Đại Tư Tế (The Hierophant)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar05.jpg",
    keyword: "Tôn giáo, truyền thống, niềm tin, học hỏi",
    meaning: "Hãy tuân theo các quy tắc truyền thống hoặc tìm kiếm lời khuyên từ một người đi trước. Sự kết nối với cộng đồng hoặc niềm tin tâm linh sẽ giúp bạn tìm thấy con đường đúng đắn.",
    story: "Đại Tư Tế ngồi trong ngôi đền thiêng, tay ban phép lành cho hai vị tu sĩ đang quỳ dưới chân. Ông là cầu nối giữa thế giới phàm trần và những chân lý thiêng liêng cao cả nhất."
  },
  {
    id: 6,
    name: "VI. Tình Nhân (The Lovers)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar06.jpg",
    keyword: "Tình yêu, sự hòa hợp, sự lựa chọn, giá trị",
    meaning: "Đại diện cho một mối quan hệ đồng điệu, một tình yêu đẹp hoặc một sự lựa chọn mang tính ngã rẽ. Hãy chọn con đường phù hợp với giá trị sâu thẳm trong trái tim bạn.",
    story: "Thiên thần Raphael ban phước cho Adam và Eva trong Vườn Địa Đàng. Bức tranh tượng trưng cho tình yêu thuần khiết và sự cân bằng hài hòa giữa tiềm thức và ý thức con người."
  },
  {
    id: 7,
    name: "VII. Cỗ Xe (The Chariot)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar07.jpg",
    keyword: "Ý chí, chiến thắng, kiểm soát, quyết tâm",
    meaning: "Mọi thử thách đều có thể bị chinh phục nếu bạn duy trì sự tập trung và ý chí sắt đá. Đừng để cảm xúc lấn át lý trí. Hãy cầm chắc dây cương cuộc đời và tiến về phía trước.",
    story: "Chiến binh mặc áo giáp oai vệ điều khiển cỗ xe được kéo bởi hai con nhân sư đen trắng đối nghịch. Anh không dùng dây cương mà dùng chính sức mạnh ý chí thuần túy để định hướng chúng."
  },
  {
    id: 8,
    name: "VIII. Sức Mạnh (Strength)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar08.jpg",
    keyword: "Sức mạnh nội tâm, lòng can đảm, nhẫn nại, nhân ái",
    meaning: "Sức mạnh thực sự đến từ sự dịu dàng, kiên nhẫn và bao dung chứ không phải bạo lực. Bạn có đủ bản lĩnh để đối mặt và thuần hóa những thử thách khó khăn nhất trước mắt.",
    story: "Người phụ nữ nhẹ nhàng vuốt ve hàm của một con sư tử dữ tợn. Sự bình tĩnh và tình yêu thương của cô đã hoàn toàn khuất phục được bản năng hoang dã nguyên thủy của mãnh thú."
  },
  {
    id: 9,
    name: "IX. Ẩn Sĩ (The Hermit)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar09.jpg",
    keyword: "Cô đơn, suy ngẫm, hướng nội, tìm kiếm chân lý",
    meaning: "Đã đến lúc lùi lại một bước, tránh xa ồn ào để dành không gian cho sự tĩnh tâm. Ánh sáng của sự thấu hiểu đang chờ bạn ở nơi tâm trí yên lặng nhất.",
    story: "Ông lão khoác áo choàng xám đứng trên đỉnh núi tuyết, cầm chiếc lồng đèn tỏa ra ánh sáng Ngôi sao sáu cánh. Một mình ông tự đi tìm con đường chân lý tối thượng cho riêng mình."
  },
  {
    id: 10,
    name: "X. Bánh Xe Số Phận (Wheel of Fortune)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar10.jpg",
    keyword: "Định mệnh, sự thay đổi, chu kỳ, may mắn",
    meaning: "Cuộc sống luôn có lúc thăng lúc trầm theo chu kỳ. Một sự thay đổi bước ngoặt đang đến. Hãy thuận theo tự nhiên và tin rằng vòng quay luôn mang lại cơ hội mới.",
    story: "Bánh xe khổng lồ xoay vần giữa bầu trời, được bao quanh bởi các sinh vật huyền thoại và ký tự thiêng liêng. Dù muốn hay không, bánh xe vẫn tiếp tục vòng lặp luân hồi bất tận."
  },
  {
    id: 11,
    name: "XI. Công Lý (Justice)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar11.jpg",
    keyword: "Công bằng, sự thật, nhân quả, cân bằng",
    meaning: "Mọi hành động đều có hệ quả. Đây là thời điểm nhìn nhận sự thật một cách khách quan và đưa ra phán quyết công bằng. Hãy hành động với sự chính trực và trách nhiệm.",
    story: "Nữ thần Công Lý ngồi ngai, tay trái cầm cân vàng cân đo thiện ác, tay phải cầm gươm sắc. Đôi mắt mở to nhìn thẳng, biểu trưng cho sự thật không thể che giấu và công lý không vị nể."
  },
  {
    id: 12,
    name: "XII. Người Bị Treo (The Hanged Man)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar12.jpg",
    keyword: "Từ bỏ, chờ đợi, góc nhìn mới, hy sinh",
    meaning: "Đôi khi phải dừng lại và từ bỏ để có được cái nhìn mới. Thế giới nhìn từ góc ngược lại sẽ tiết lộ những sự thật mà bình thường bạn không thể thấy. Hãy buông bỏ để nhận được.",
    story: "Người đàn ông bị treo ngược trên cây bằng một chân, nét mặt bình thản thanh thản. Vầng hào quang quanh đầu cho thấy đây là sự hy sinh tự nguyện để đổi lấy trí tuệ giác ngộ tối thượng."
  },
  {
    id: 13,
    name: "XIII. Thần Chết (Death)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar13.jpg",
    keyword: "Kết thúc, chuyển hóa, thay đổi, sự tái sinh",
    meaning: "Đây không phải cái chết theo nghĩa đen mà là sự kết thúc của một giai đoạn để nhường chỗ cho sự khởi đầu mới. Hãy dũng cảm buông tay những gì đã qua để bước vào chương tiếp theo.",
    story: "Bộ xương kỵ sĩ mặc giáp đen cưỡi ngựa trắng tiến qua, mang theo lá cờ hoa hồng trắng tượng trưng cho sự thuần khiết. Đằng sau là mặt trời mọc, hứa hẹn một bình minh mới tươi sáng hơn."
  },
  {
    id: 14,
    name: "XIV. Điều Độ (Temperance)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar14.jpg",
    keyword: "Cân bằng, kiên nhẫn, điều độ, hòa hợp",
    meaning: "Sự hài hòa và cân bằng là chìa khóa lúc này. Hãy pha trộn các yếu tố đối lập một cách khéo léo, không thái quá không thiếu hụt. Kiên nhẫn và điều độ sẽ dẫn bạn đến thành công.",
    story: "Thiên thần đứng một chân trên đất một chân dưới nước, rót dòng chất lỏng giữa hai chiếc cốc vàng không bao giờ tràn. Sự cân bằng hoàn hảo giữa đối lập là bí quyết của mọi sự hài hòa."
  },
  {
    id: 15,
    name: "XV. Ác Quỷ (The Devil)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar15.jpg",
    keyword: "Trói buộc, ảo tưởng, vật chất, sự cám dỗ",
    meaning: "Bạn đang bị giam cầm bởi những thói quen, nỗi sợ hay ham muốn vật chất. Nhưng hãy nhìn kỹ hơn — xiềng xích quanh cổ bạn thực ra rất lỏng, bạn có thể tháo ra bất cứ lúc nào.",
    story: "Baphomet cánh dơi ngồi trên ngai tối tăm, bên dưới là đôi tình nhân bị xích vào đế. Kỳ lạ thay, vòng xích rất lỏng lẻo — họ bị nhốt không phải vì không thể thoát mà vì không muốn thoát."
  },
  {
    id: 16,
    name: "XVI. Tòa Tháp (The Tower)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar16.jpg",
    keyword: "Biến loạn, sụp đổ, mặc khải, giải phóng",
    meaning: "Sự hỗn loạn đột ngột đang đến nhưng đây là cơ hội để phá vỡ những nền tảng sai lầm. Tòa tháp xây trên cát phải sụp để nhường chỗ cho công trình vĩnh cửu được xây trên đá chắc.",
    story: "Sét đánh thẳng xuống đỉnh tháp kiêu ngạo giữa đêm tối, hai người rơi xuống vực thẳm. Ngọn lửa soi sáng bầu trời là ánh sáng của sự thật đang bóc trần những ảo tưởng từng được che giấu."
  },
  {
    id: 17,
    name: "XVII. Ngôi Sao (The Star)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar17.jpg",
    keyword: "Hy vọng, cảm hứng, chữa lành, sự thanh thản",
    meaning: "Sau cơn bão là bầu trời trong xanh. Đây là giai đoạn chữa lành và phục hồi. Hãy để hy vọng dẫn đường, tin rằng vũ trụ đang sắp xếp mọi thứ theo cách tốt nhất cho bạn.",
    story: "Thiếu nữ khỏa thân quỳ bên dòng suối, tay rót nước xuống đất và xuống hồ. Trên bầu trời là tám ngôi sao tỏa sáng, biểu trưng cho hy vọng và sự hướng dẫn tinh tế của vũ trụ."
  },
  {
    id: 18,
    name: "XVIII. Mặt Trăng (The Moon)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar18.jpg",
    keyword: "Ảo giác, tiềm thức, sợ hãi, trực giác",
    meaning: "Không phải mọi thứ đều như bề ngoài. Những nỗi sợ tiềm thức và ảo giác đang che khuất sự thật. Hãy tin vào trực giác hơn là những gì mắt thấy để không lạc đường trong màn đêm.",
    story: "Trăng rằm soi bóng trên mặt hồ tối, một con tôm ngoi lên từ nước sâu thẳm trong khi chó sói và chó nhà hú vang hai bên. Con đường giữa hai tòa tháp mờ ảo dẫn vào nơi bí ẩn vô định."
  },
  {
    id: 19,
    name: "XIX. Mặt Trời (The Sun)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar19.jpg",
    keyword: "Hạnh phúc, thành công, tích cực, sự sống",
    meaning: "Ánh sáng và niềm vui đang chiếu rọi vào cuộc đời bạn. Đây là một trong những lá bài tốt lành nhất — nó mang đến sức khỏe, hạnh phúc và sự rõ ràng trong tâm trí. Hãy tỏa sáng!",
    story: "Đứa trẻ nhỏ cưỡi ngựa trắng tung tăng dưới ánh mặt trời rực rỡ, tay vẫy lá cờ đỏ chiến thắng. Xung quanh là vườn hướng dương nở rộ, tượng trưng cho sự sinh sôi và niềm vui thuần khiết nhất."
  },
  {
    id: 20,
    name: "XX. Phán Xét (Judgement)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar20.jpg",
    keyword: "Thức tỉnh, xét xử bản thân, tái sinh, kêu gọi",
    meaning: "Một lời kêu gọi thức tỉnh vang lên — đây là thời điểm nhìn lại cuộc đời, tha thứ cho bản thân và người khác, rồi bước sang trang mới với tâm hồn được thanh tẩy hoàn toàn.",
    story: "Thiên thần Gabriel thổi kèn vàng từ trên mây, bên dưới những linh hồn từ quan tài vươn lên đáp lời. Đây là khoảnh khắc của sự thức tỉnh tối thượng — không ai có thể trốn tránh tiếng gọi của vũ trụ."
  },
  {
    id: 21,
    name: "XXI. Thế Giới (The World)",
    image: "https://sacred-texts.com/tarot/pkt/img/ar21.jpg",
    keyword: "Hoàn thành, tích hợp, thành tựu, toàn vẹn",
    meaning: "Bạn đã hoàn thành một hành trình dài và đạt đến sự viên mãn. Đây là lúc ăn mừng thành tựu và chuẩn bị cho vòng hành trình mới cao hơn và phong phú hơn sắp bắt đầu.",
    story: "Người phụ nữ nhảy múa trong vòng nguyệt quế với hai cây đũa phép trong tay, được bao bọc bởi bốn linh vật của bốn nguyên tố. Nàng là hiện thân của sự toàn vẹn và hợp nhất hoàn hảo."
  },
   { 
     id: 22,
     name: "Ace of Wands (1 Gậy)",
     image: "https://www.sacred-texts.com/tarot/pkt/img/waac.jpg",
     keyword: "Khởi đầu mới, đam mê, cảm hứng",
     meaning: "Dấu hiệu của những cơ hội mới mẻ tràn đầy năng lượng.",
     story: "Một bàn tay đưa ra từ đám mây, cầm chặt cây gậy đang nảy lộc."
  },
   {
     id: 23,
     name: "Two of Wands (2 Gậy)",
     image: "https://sacred-texts.com/tarot/pkt/img/wa02.jpg",
     keyword: "Tầm nhìn, lập kế hoạch, lựa chọn",
     meaning: "Đã đến lúc bước ra khỏi vùng an toàn và nhìn về tương lai lớn hơn.",
     story: "Người đàn ông cầm quả địa cầu, đứng trên lâu đài ngắm nhìn ra biển khơi."
  },
    { id: 24, name: "Three of Wands (3 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa03.jpg", keyword: "Mở rộng, tiến về phía trước, tầm nhìn xa", meaning: "Những nỗ lực ban đầu của bạn đang mang lại kết quả tích cực.", story: "Một người tựa vào cây gậy, điềm tĩnh nhìn những con tàu của mình vươn ra khơi xa." },
    { id: 25, name: "Four of Wands (4 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa04.jpg", keyword: "Ăn mừng, ổn định, sum vầy, niềm vui", meaning: "Khoảnh khắc bình yên và ăn mừng thành quả cùng gia đình hoặc bạn bè.", story: "Hai người phụ nữ giơ cao hoa chúc mừng dưới cổng vòm làm từ bốn cây gậy." },
    { id: 26, name: "Five of Wands (5 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa05.jpg", keyword: "Cạnh tranh, xung đột, thử thách", meaning: "Bạn đang gặp phải những tranh cãi hoặc cạnh tranh nhỏ, hãy bình tĩnh giải quyết.", story: "Năm thanh niên đang dùng gậy giao chiến với nhau một cách hỗn loạn." },
    { id: 27, name: "Six of Wands (6 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa06.jpg", keyword: "Chiến thắng, thành công, sự công nhận", meaning: "Sự nỗ lực của bạn đã được đền đáp và được mọi người ngợi khen.", story: "Người hiệp sĩ đội vòng nguyệt quế, cưỡi ngựa trắng trong sự reo hò của đám đông." },
    { id: 28, name: "Seven of Wands (7 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa07.jpg", keyword: "Phòng thủ, kiên trì, bảo vệ quan điểm", meaning: "Đối mặt với nhiều áp lực, nhưng bạn có đủ lợi thế để bảo vệ lập trường của mình.", story: "Một người đàn ông đứng trên vùng đất cao, dùng gậy chống trả sáu cây gậy khác." },
    { id: 29, name: "Eight of Wands (8 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa08.jpg", keyword: "Tốc độ, thay đổi nhanh chóng, tin tức", meaning: "Mọi thứ đang diễn ra rất nhanh, những trở ngại đã bị phá vỡ.", story: "Tám cây gậy bay vút qua bầu trời quang đãng, hướng thẳng về đích." },
    { id: 30, name: "Nine of Wands (9 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa09.jpg", keyword: "Kiệt sức, cảnh giác, sự bền bỉ cuối cùng", meaning: "Dù mệt mỏi và tổn thương, bạn vẫn không bỏ cuộc. Chỉ còn một chút nữa thôi.", story: "Người lính bị thương với băng gạc trên đầu, vẫn đứng vững dựa vào cây gậy của mình." },
    { id: 31, name: "Ten of Wands (10 Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa10.jpg", keyword: "Gánh nặng, áp lực, làm việc quá sức", meaning: "Bạn đang ôm đồm quá nhiều trách nhiệm, hãy biết san sẻ để không bị gục ngã.", story: "Một người cúi rạp người, cõng trên lưng mười cây gậy nặng trĩu tiến về phía trước." },
    { id: 32, name: "Page of Wands (Tiểu Đồng Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa11.jpg", keyword: "Tin tức mới, sự tò mò, ý tưởng tự do", meaning: "Một nguồn cảm hứng mới đang vẫy gọi, hãy mạnh dạn khám phá.", story: "Một chàng trai trẻ tự tin đứng trên sa mạc, ngước nhìn cây gậy như nhìn vào tương lai." },
    { id: 33, name: "Knight of Wands (Kỵ Sĩ Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa12.jpg", keyword: "Hành động, bốc đồng, đam mê, phiêu lưu", meaning: "Một sự thay đổi mạnh mẽ, nhưng hãy cẩn thận kẻo hành động quá vội vàng.", story: "Kỵ sĩ cưỡi trên con ngựa đang chồm lên, sẵn sàng lao vào mọi cuộc chiến." },
    { id: 34, name: "Queen of Wands (Nữ Hoàng Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa13.jpg", keyword: "Tự tin, ấm áp, quyền lực nữ tính, năng động", meaning: "Sự quyến rũ, mạnh mẽ và độc lập. Bạn có khả năng truyền cảm hứng cho người khác.", story: "Nữ hoàng tự tin ngồi trên ngai vàng có sư tử, cầm đóa hoa hướng dương và cây gậy." },
    { id: 35, name: "King of Wands (Vua Gậy)", image: "https://sacred-texts.com/tarot/pkt/img/wa14.jpg", keyword: "Lãnh đạo, tầm nhìn xa, sức hút cá nhân", meaning: "Một nhà lãnh đạo bẩm sinh, đầy quyền lực nhưng cũng rất công bằng và sáng tạo.", story: "Vua gậy ngồi hiên ngang, chiếc áo choàng hình sa giông cắn đuôi tượng trưng cho sự vô tận." },
    { id: 36, name: "Ace of Cups (1 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu01.jpg", keyword: "Tình cảm mới, cảm xúc dâng trào, trực giác", meaning: "Một khởi đầu tuyệt vời cho tình yêu hoặc một cảm xúc đong đầy sự chữa lành.", story: "Bàn tay đưa ra nâng chiếc cốc tràn trề dòng nước, chú chim bồ câu trắng thả đồng xu vào trong." },
    { id: 37, name: "Two of Cups (2 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu02.jpg", keyword: "Kết nối, tình yêu đồng điệu, hợp tác", meaning: "Sự thấu hiểu và gắn kết mạnh mẽ giữa hai tâm hồn, có thể là tình yêu hoặc đối tác.", story: "Một nam một nữ nâng cốc trao đổi với nhau, phía trên là biểu tượng Caduceus thiêng liêng." },
    { id: 38, name: "Three of Cups (3 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu03.jpg", keyword: "Tình bạn, ăn mừng, niềm vui cộng đồng", meaning: "Thời điểm để bạn chia sẻ niềm vui cùng những người bạn thân thiết.", story: "Ba cô gái nhảy múa, cùng nhau nâng cao chiếc cốc trong không khí hân hoan mùa thu hoạch." },
    { id: 39, name: "Four of Cups (4 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu04.jpg", keyword: "Khép kín, thờ ơ, chán nản, bỏ lỡ cơ hội", meaning: "Bạn đang chìm trong suy tư và từ chối những lời mời gọi từ bên ngoài.", story: "Chàng trai ngồi khoanh tay dưới gốc cây, lờ đi chiếc cốc đang được đưa ra từ đám mây." },
    { id: 40, name: "Five of Cups (5 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu05.jpg", keyword: "Tiếc nuối, mất mát, đau buồn", meaning: "Chìm đắm trong nỗi buồn quá khứ khiến bạn không thấy được những điều tốt đẹp còn lại.", story: "Một người khoác áo đen buồn bã cúi nhìn ba chiếc cốc đổ, quên mất hai chiếc vẫn đang đứng nguyên phía sau." },
    { id: 41, name: "Six of Cups (6 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu06.jpg", keyword: "Kỷ niệm tuổi thơ, sự trong sáng, hoài niệm", meaning: "Một sự kết nối với quá khứ, những người bạn cũ hoặc cảm giác bình yên, hồn nhiên.", story: "Cậu bé tử tế trao một chiếc cốc chứa đầy hoa cho một bé gái trong khu vườn thân thuộc." },
    { id: 42, name: "Seven of Cups (7 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu07.jpg", keyword: "Ảo mộng, nhiều lựa chọn, cám dỗ", meaning: "Có quá nhiều thứ đang mời gọi bạn, hãy cẩn thận phân biệt giữa thực tế và ảo ảnh.", story: "Bảy chiếc cốc hiện lên từ đám mây, mỗi chiếc chứa một biểu tượng khác nhau đầy cám dỗ." },
    { id: 43, name: "Eight of Cups (8 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu08.jpg", keyword: "Bỏ lại, rời đi, tìm kiếm ý nghĩa sâu hơn", meaning: "Bạn chọn cách quay lưng lại với những thứ không còn mang lại giá trị tinh thần.", story: "Người đàn ông khoác áo choàng đỏ quay lưng lại với 8 chiếc cốc được xếp gọn, đi về phía ngọn núi hoang vu." },
    { id: 44, name: "Nine of Cups (9 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu09.jpg", keyword: "Mãn nguyện, phần thưởng, điều ước thành sự thật", meaning: "Sự tự hào và hạnh phúc cá nhân, những mong muốn của bạn sắp được đền đáp.", story: "Một người đàn ông béo tốt, mỉm cười tự mãn ngồi trước vòng cung gồm 9 chiếc cốc xếp ngay ngắn." },
    { id: 45, name: "Ten of Cups (10 Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu10.jpg", keyword: "Hạnh phúc gia đình, sự viên mãn trọn vẹn", meaning: "Niềm vui tuyệt đối, sự bình yên và tình yêu thương bao trùm mọi mối quan hệ.", story: "Gia đình nhỏ đứng dưới chiếc cầu vồng tuyệt đẹp được tạo nên từ 10 chiếc cốc sáng rực." },
    { id: 46, name: "Page of Cups (Tiểu Đồng Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu11.jpg", keyword: "Trí tưởng tượng, tin tức tình cảm, ngây thơ", meaning: "Bạn sắp nhận được một thông điệp tình cảm ngọt ngào hoặc một sự bất ngờ đầy sáng tạo.", story: "Chàng trai ngạc nhiên nhìn một con cá nhỏ ngộ nghĩnh thò đầu ra từ trong chiếc cốc." },
    { id: 47, name: "Knight of Cups (Kỵ Sĩ Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu12.jpg", keyword: "Lãng mạn, duy tâm, người mang thông điệp", meaning: "Một người hoặc một hành động đầy sự quyến rũ, nhẹ nhàng và lãng mạn đang đến.", story: "Kỵ sĩ ôn hòa cưỡi chú ngựa bạch đi chầm chậm qua dòng suối, trên tay nâng niu chiếc cốc." },
    { id: 48, name: "Queen of Cups (Nữ Hoàng Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu13.jpg", keyword: "Trực giác, lòng trắc ẩn, dịu dàng, đồng cảm", meaning: "Sự thấu hiểu sâu sắc từ trái tim. Bạn cần dùng sự bao dung để chữa lành chính mình và người khác.", story: "Nữ hoàng ngồi trên ngai vàng bên bờ biển, chăm chú nhìn vào chiếc cốc có nắp đậy tinh xảo." },
    { id: 49, name: "King of Cups (Vua Cốc)", image: "https://sacred-texts.com/tarot/pkt/img/cu14.jpg", keyword: "Trưởng thành cảm xúc, cân bằng, thông thái", meaning: "Bạn có khả năng kiểm soát cảm xúc rất tốt nhưng không đánh mất đi sự nhân ái và yêu thương.", story: "Vua cốc ngồi uy nghi trên ngai vàng giữa biển cả, đại diện cho sự tĩnh lặng giữa sóng gió." },
    { id: 50, name: "Ace of Swords (1 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw01.jpg", keyword: "Sự thật, cái nhìn sáng suốt, chiến thắng lý trí", meaning: "Một sự đột phá trong nhận thức, cắt đứt những sự giả dối để nhìn rõ sự thật.", story: "Bàn tay cầm thanh kiếm sắc bén giơ cao, xuyên qua vương miện của vinh quang." },
    { id: 51, name: "Two of Swords (2 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw02.jpg", keyword: "Trốn tránh, khó quyết định, bế tắc", meaning: "Bạn đang chối bỏ sự thật và không muốn đưa ra một lựa chọn khó khăn.", story: "Cô gái bị bịt mắt ngồi cầm hai thanh kiếm bắt chéo trước ngực, phía sau là vùng nước đầy đá ngầm." },
    { id: 52, name: "Three of Swords (3 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw03.jpg", keyword: "Đau buồn, tổn thương, sự chia cắt", meaning: "Một sự thất vọng hoặc nỗi đau tình cảm đâm xuyên qua trái tim, nhưng nó giúp bạn mạnh mẽ hơn.", story: "Ba thanh kiếm đâm xuyên qua một trái tim đỏ rực giữa bầu trời mây mù và mưa giông." },
    { id: 53, name: "Four of Swords (4 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw04.jpg", keyword: "Nghỉ ngơi, phục hồi, tĩnh tâm", meaning: "Sau một khoảng thời gian dài kiệt sức, hãy lùi lại để dưỡng thương và suy ngẫm.", story: "Hiệp sĩ nằm chắp tay nghỉ ngơi trên ngôi mộ trong nhà thờ, một thanh kiếm nằm bên dưới và ba thanh treo trên tường." },
    { id: 54, name: "Five of Swords (5 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw05.jpg", keyword: "Xung đột, mâu thuẫn, cái giá của chiến thắng", meaning: "Đôi khi chiến thắng bằng mọi giá lại khiến bạn đánh mất đi những mối quan hệ quan trọng.", story: "Một người đàn ông mỉm cười thu nhặt những thanh kiếm trong khi hai kẻ bại trận ôm mặt quay đi." },
    { id: 55, name: "Six of Swords (6 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw06.jpg", keyword: "Rời đi, vượt qua bão giông, chuyển tiếp", meaning: "Bạn đang bước ra khỏi hoàn cảnh khó khăn để tiến tới một bến bờ bình yên hơn.", story: "Một người lái đò chở theo phụ nữ và trẻ em, lặng lẽ chèo con thuyền cắm sáu thanh kiếm rời xa vùng nước động." },
    { id: 56, name: "Seven of Swords (7 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw07.jpg", keyword: "Lén lút, sự dối trá, rút lui chiến thuật", meaning: "Hãy cẩn thận với sự không trung thực xung quanh, hoặc có thể bạn cần dùng mưu trí thay vì đối đầu.", story: "Một gã trộm đang ôm năm thanh kiếm rón rén lẻn đi khỏi lều trại, bỏ lại hai thanh phía sau." },
    { id: 57, name: "Eight of Swords (8 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw08.jpg", keyword: "Mắc kẹt, hạn chế, nhà tù tâm lý", meaning: "Bạn cảm thấy bế tắc, nhưng rào cản thực chất lại do chính suy nghĩ của bạn tạo ra.", story: "Một cô gái bị bịt mắt và trói quanh người, xung quanh cắm tám thanh kiếm tạo thành vòng vây lỏng lẻo." },
    { id: 58, name: "Nine of Swords (9 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw09.jpg", keyword: "Ám ảnh, lo âu, tuyệt vọng, mất ngủ", meaning: "Những lo lắng đen tối đang giày vò bạn mỗi đêm, dù sự thật có thể không tồi tệ đến thế.", story: "Một người ngồi dậy trên giường, ôm mặt khóc đau khổ, trên bức tường treo 9 thanh kiếm nặng nề." },
    { id: 59, name: "Ten of Swords (10 Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw10.jpg", keyword: "Đáy vực, sự kết thúc đau đớn, phản bội", meaning: "Trạng thái tồi tệ nhất đã đến, nhưng tin tốt là mọi thứ sẽ không thể tệ hơn nữa, một bình minh mới sắp bắt đầu.", story: "Một người nằm xõa tay trên đất, lưng bị ghim chặt bởi mười thanh kiếm, nhưng phía xa mặt trời đang dần mọc." },
    { id: 60, name: "Page of Swords (Tiểu Đồng Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw11.jpg", keyword: "Đề phòng, ý tưởng sắc bén, thông tin mới", meaning: "Luôn tò mò và sẵn sàng quan sát, bạn cần dùng sự thông minh của mình để xử lý vấn đề mới.", story: "Cậu bé cầm thanh kiếm đứng trên vùng đất nhấp nhô, tư thế cảnh giác với những cơn gió." },
    { id: 61, name: "Knight of Swords (Kỵ Sĩ Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw12.jpg", keyword: "Quyết liệt, tham vọng, hành động vội vã", meaning: "Bạn đang lao vào mục tiêu với một ý chí sắc bén, nhưng đừng quá bất chấp mọi thứ.", story: "Kỵ sĩ thúc ngựa phi nước đại bất chấp gió bão, giương cao thanh kiếm sẵn sàng chém tan mọi thứ." },
    { id: 62, name: "Queen of Swords (Nữ Hoàng Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw13.jpg", keyword: "Lý trí, độc lập, rõ ràng, đánh giá khách quan", meaning: "Một người rạch ròi, thẳng thắn. Dùng trí tuệ và sự logic thay vì cảm xúc để giải quyết mọi rắc rối.", story: "Nữ hoàng ngồi nghiêm nghị trên ngai vàng, một tay giơ thanh kiếm thẳng tắp, ánh mắt nhìn xuyên thấu." },
    { id: 63, name: "King of Swords (Vua Kiếm)", image: "https://sacred-texts.com/tarot/pkt/img/sw14.jpg", keyword: "Uy quyền trí tuệ, sự thật, logic sắc bén", meaning: "Sự phán đoán công tâm, kỷ luật nghiêm ngặt. Bạn cần làm chủ cuộc chơi bằng bộ não tỉnh táo.", story: "Vị vua quyền lực ngồi cầm thanh kiếm hơi nghiêng về một bên, tượng trưng cho trí tuệ sẵn sàng hành động." },
    { id: 64, name: "Ace of Pentacles (1 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe01.jpg", keyword: "Cơ hội mới, sự thịnh vượng, nền tảng vật chất", meaning: "Báo hiệu một cơ hội tài chính, công việc hoặc sức khỏe rất hứa hẹn đang đến.", story: "Bàn tay đưa ra từ đám mây nâng một đồng tiền vàng lớn lấp lánh, phía dưới là một khu vườn tươi tốt." },
    { id: 65, name: "Two of Pentacles (2 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe02.jpg", keyword: "Cân bằng, xoay xở, khả năng thích nghi", meaning: "Bạn đang cố gắng điều hòa nhiều khía cạnh trong cuộc sống (tiền bạc, thời gian, công việc).", story: "Một thanh niên đang tung hứng hai đồng xu được bao bọc bởi dải ruy băng hình số 8 vô cực." },
    { id: 66, name: "Three of Pentacles (3 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe03.jpg", keyword: "Làm việc nhóm, sự tinh thông, xây dựng", meaning: "Thành công sẽ đến thông qua việc hợp tác và tận dụng kỹ năng chuyên môn của từng người.", story: "Một người thợ điêu khắc đang trao đổi bản vẽ thiết kế với một vị linh mục và một vị quý tộc trong tu viện." },
    { id: 67, name: "Four of Pentacles (4 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe04.jpg", keyword: "Sự giữ gìn, bảo thủ, an toàn vật chất", meaning: "Sự bảo vệ tài sản quá mức có thể khiến bạn trở nên ích kỷ và bỏ lỡ những cơ hội phát triển.", story: "Một người đàn ông ngồi ôm khư khư một đồng tiền trước ngực, hai chân đạp lên hai đồng và một đồng đặt trên đầu." },
    { id: 68, name: "Five of Pentacles (5 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe05.jpg", keyword: "Khó khăn tài chính, cô lập, sự nghèo khổ", meaning: "Giai đoạn chật vật về mặt vật chất hoặc thiếu thốn tình cảm. Dù vậy, sự trợ giúp vẫn luôn ở gần.", story: "Hai kẻ hành khất đi dưới trời tuyết lạnh giá, bước ngang qua khung cửa kính tỏa ánh sáng ấm áp nhưng không hề nhận ra." },
    { id: 69, name: "Six of Pentacles (6 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe06.jpg", keyword: "Cho và nhận, hào phóng, chia sẻ, từ thiện", meaning: "Sự luân chuyển của sự thịnh vượng. Hãy rộng lượng giúp đỡ người khác hoặc biết cách đón nhận sự trợ giúp.", story: "Một thương gia giàu có cầm chiếc cân trên tay, rải những đồng tiền vàng cho những người nghèo khổ quỳ dưới chân." },
    { id: 70, name: "Seven of Pentacles (7 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe07.jpg", keyword: "Đầu tư, chờ đợi, kiên nhẫn, đánh giá lại", meaning: "Những hạt giống bạn gieo trồng đang lớn lên, hãy kiên nhẫn và đừng bỏ cuộc giữa chừng.", story: "Một người nông dân mệt mỏi chống gậy nhìn vào bụi cây trĩu nặng bảy đồng tiền, chờ đợi ngày thu hoạch." },
    { id: 71, name: "Eight of Pentacles (8 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe08.jpg", keyword: "Chăm chỉ, học nghề, tập trung, trau dồi", meaning: "Sự cống hiến hết mình cho công việc hoặc học tập. Nỗ lực bền bỉ sẽ tạo ra thành tựu lớn.", story: "Một người thợ mộc ngồi tập trung chạm khắc những đồng tiền, một công việc đòi hỏi sự tỉ mỉ tột độ." },
    { id: 72, name: "Nine of Pentacles (9 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe09.jpg", keyword: "Độc lập, hưởng thụ, sự viên mãn cá nhân", meaning: "Bạn đã đạt được sự độc lập tài chính và tự do. Đã đến lúc tận hưởng những thành quả sang trọng do mình tạo ra.", story: "Một quý bà mặc áo choàng đắt tiền, đứng tự tin trong khu vườn nho trĩu quả, tay vuốt ve một con chim ưng." },
    { id: 73, name: "Ten of Pentacles (10 Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe10.jpg", keyword: "Của cải, di sản gia đình, truyền thống", meaning: "Sự hưng thịnh vững chắc kéo dài nhiều thế hệ. Sự gắn kết trọn vẹn cả về vật chất lẫn tình thân.", story: "Khung cảnh gia đình nhiều thế hệ tụ họp bình yên dưới mái vòm của một trang viên lộng lẫy được xếp 10 đồng xu." },
    { id: 74, name: "Page of Pentacles (Tiểu Đồng Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe11.jpg", keyword: "Tham vọng thực tế, học hỏi, tin tức tài chính", meaning: "Bạn đang bắt đầu một kỹ năng mới hoặc kế hoạch thực tế hứa hẹn mang lại lợi nhuận lâu dài.", story: "Một chàng trai điềm tĩnh đứng giữa cánh đồng hoa, say sưa ngắm nhìn đồng xu trên tay như một báu vật." },
    { id: 75, name: "Knight of Pentacles (Kỵ Sĩ Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe12.jpg", keyword: "Kiên trì, cẩn trọng, làm việc chăm chỉ", meaning: "Tiến chậm nhưng chắc. Sự kiên nhẫn và đáng tin cậy sẽ là chìa khóa dẫn đến chiến thắng.", story: "Kỵ sĩ cưỡi con ngựa đen to lớn bước đi một cách vững chãi, kiên định bảo vệ đồng xu trên tay." },
    { id: 76, name: "Queen of Pentacles (Nữ Hoàng Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe13.jpg", keyword: "Nuôi dưỡng, thực tế, an toàn, người mẹ hiền", meaning: "Một người phụ nữ ấm áp, biết cách quản lý tài chính và chăm sóc tổ ấm tuyệt vời.", story: "Nữ hoàng hiền hậu ngồi trên ngai vàng giữa thiên nhiên phong phú, ngắm nhìn đồng xu bằng ánh mắt trìu mến." },
    { id: 78, name: "King of Pentacles (Vua Tiền)", image: "https://sacred-texts.com/tarot/pkt/img/pe14.jpg", keyword: "Thịnh vượng, quyền lực vật chất, ổn định", meaning: "Đỉnh cao của sự thành công về vật chất. Bạn có đủ năng lực bảo vệ và phát triển đế chế của mình.", story: "Vị vua mặc áo choàng thêu hình chùm nho, ngự trị uy nghiêm trên ngai vàng với lâu đài vững chãi phía sau." }
];
