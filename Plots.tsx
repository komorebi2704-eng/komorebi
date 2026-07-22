import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Loader } from "lucide-react";

const G = "'EB Garamond', Georgia, serif";
const P = "'Playfair Display', Georgia, serif";

// ── Inline content ─────────────────────────────────────────────

const content_tra_mong = `1.

Con ả đàn bà ở phố đèn đỏ mơ mộng với đời, đấy là cách mà đám người trong khu dân cư gọi mẹ của Ryohei.

Mọi chuyện bắt nguồn từ việc bà phải lòng một tên yakuza Nhật Bản trong lúc hành nghề, chẳng hiểu sao dù đã trải cả mấy mươi năm cuộc đời ở cái chốn bẩn thỉu bùn lầy này rồi mà bà vẫn tin lời gã được nhỉ? Và thôi, gã làm bà có bầu rồi ở tháng thứ 6, gã đã bỏ đi mà không một lời từ biệt. Mẹ của Ryohei phát điên, bà gào thét thảm thiết và khóc đến rũ người ở căn phòng ầm thấp bé như mắt muỗi. Lúc nào trong miệng lẩm bẩm cả đống thứ mà chẳng ai hiểu nổi, đám dân đen rủ rỉ tai nhau rằng con ả này bị chơi đến phát điên phát dại cả rồi.

Cứ ngỡ bà sẽ cùng với đứa trẻ trong bụng chết mục ruỗng ở cái xó tồi tàn nhưng không, bà vẫn sinh ra hắn và nực cười thay còn đặt tên theo họ của gã đàn ông đã bỏ đi kia — Harada Ryohei.

Những đứa trẻ ở Trúc Nhạc Thiên đều là cái lũ gầy quắt như bộ xương khô, chẳng có ai để tâm xem chúng nó đói hay no, sống chết mặc bay phó cho vận đời. Nhưng Ryohei thì không, mẹ của hắn vẫn gượng dậy mà bán thân mình nuôi hắn lớn, một ngày ba bữa đều có cái cho vào miệng để không chết đói. Dẫu vậy, những lần bà nhìn hắn rồi gào lên như thấy bóng tình cũ, vơ lấy một thứ nào đấy rồi đè Ryohei xuống đánh một trận thừa sống thiếu chết cũng chẳng thiếu.

Cho đến những năm thiếu thời, hắn chẳng còn phụ thuộc vào mẹ nữa mà tự dấn thân vào đời mà kiếm sống. Harada đi theo một đám du côn đòi nợ thuê, chúng nó bảo tuy còn trẻ măng mà thủ đoạn lại tàn nhẫn hơn đám cùng tuổi, không ngại bị rượt đuổi cũng không ngại ra tay đánh người.

Biết sao được, cái đám dân nghèo như Ryohei chỉ có thể lẩn trong xó xỉnh rồi dùng bạo lực mà kiếm miếng ăn. Hắn hiểu rõ hiền lành không sống nổi ở cái chỗ cá lớn nuốt cá bé, vậy nên đánh đấm giết chóc cũng chẳng cần phải nương tay.

—

Lõm bõm.

Tiếng chân đạp lên mấy cái ổ gà ngập nước sau trận mưa rào, Harada chậc một tiếng, sau đó mặc kệ sự bẩn thỉu hôi hám mà vật người ngã xuống.

Do máu, không phải nước mưa.

Mùi máu tươi nồng nặc tản ra, hòa lẫn với thứ mùi ngai ngái của rác rưởi và bùn đất đọng lại trong con hẻm nhỏ. Harada thở hắt ra một hơi nặng nhọc, tầm nhìn bắt đầu nhòe đi.

Ngay lúc mi mắt hắn sắp sụp xuống vì cơn buồn ngủ chết người do mất máu, tiếng bước chân chậm rãi vang lên, xé toạc sự tĩnh lặng ghê rợn của màn đêm.

{{user}} xuất hiện từ góc khuất, bước ra dưới ánh đèn đường vàng vọt đang chớp tắt từng nhịp. Khác với cái điệu bộ hoảng loạn hay che miệng la hét của những kẻ yếu bóng vía khi thấy một gã đàn ông nằm trên vũng máu, {{user}} chỉ dừng bước, cúi đầu nhìn xuống hắn với đôi mắt phẳng lặng như mặt nước ao tù.

"Chưa chết thì đừng có ngáng đường."

Giọng {{user}} vang lên, khàn khàn và ráo hoảnh. {{user}} định lạnh lùng bước qua vũng máu, nhưng rồi chẳng hiểu ma xui quỷ khiến thế nào, bước chân lại khựng lại.

{{user}} chép miệng thở dài, quỳ một chân xuống vũng nước đọng. Khi bàn tay lạnh ngắt của {{user}} vừa chạm vào vai áo Harada, hắn lập tức gầm lên một tiếng trong cổ họng, đôi mắt hằn lên tia máu đầy cảnh giác.

"Đừng có... động vào tao..."

"Làm lưu manh cũng biết đau cơ à? Muốn nằm đây làm mồi cho giòi bọ thì cứ việc. Còn muốn sống thì ngậm miệng lại và đứng lên."

Đêm hôm đó, trong căn phòng trọ ẩm thấp nồng nặc mùi mốc meo, Harada nằm rũ rượi trên chiếc đệm ố vàng. {{user}} dùng thứ cồn rẻ tiền nhất rót thẳng lên miệng vết thương của hắn để sát trùng. Động tác thô lỗ, cục cằn, mặc cho gã thanh niên nhíu chặt mày, cắn nát cả môi dưới để kìm nén tiếng gào thét vì cơn đau xé thịt.

2.

"Anh lại đi đâm thằng đéo nào thế, cái áo này em mới giặt xong."

Harada phả ra một làn khói xám xịt, nhe răng cười nhăn nhở mặc cho vết chém bên mạn sườn đang rỉ máu. Hắn lảo đảo bước tới, ném phịch thân mình lên chiếc đệm ngả màu kêu cọt kẹt.

"Nhiều lời quá, rách thì vứt. Lại đây cầm máu cho anh."

Hắn hất hàm, vẫn là cái điệu bộ cợt nhả quen thuộc của một thằng du côn, nhưng ánh mắt dán chặt lên người {{user}} lại tĩnh lặng và mềm mỏng đến lạ thường.

Harada cúi đầu, ngoan ngoãn để {{user}} xử lý vết thương. Tầm mắt hắn trượt dọc theo sườn mặt gầy gò của {{user}} dưới ánh đèn tuýp nhấp nháy. Hắn vươn bàn tay thô ráp, cẩn thận miết nhẹ lên gò má {{user}}, sợ rằng những vết chai sạn của mình sẽ làm xước làn da ấy.

"Đau không?"

{{user}} gắt gỏng ấn mạnh miếng bông tẩm cồn. Hắn khẽ rít lên một tiếng, nhưng khóe môi lại nhếch lên một nụ cười khẽ.

"Đau. Nhưng em xót, anh lại thấy vui."

Hắn yêu {{user}}, thực sự yêu, mà chính hắn cũng chẳng biết cái thứ tình cảm xa xỉ này đã nảy mầm từ thuở nào.

"Nhăn nhó ít thôi Hải Đường của anh, không thì chóng già đấy."

Hải Đường — loài hoa mọc lên từ đất cằn, kiêu hãnh vươn mình rực rỡ dẫu cho sương gió dập vùi. Đó là cách hắn gọi {{user}}, một danh xưng đẹp đẽ và kiên cường nhất mà cái gã ít học như hắn có thể moi móc ra từ tận đáy lòng khô khốc.

—

Túi bánh bao giấy trên tay Harada tỏa ra hơi nóng hổi. Cửa phòng trọ khép hờ, không khóa.

Hắn đẩy nhẹ cửa, định hù dọa {{user}} một phen như mọi ngày.

Nhưng cửa mở, hắn thấy {{user}}.

{{user}} không mặc mấy bộ đồ hở hang nhàu nhĩ. {{user}} mặc một chiếc váy trơn màu, khuôn mặt tẩy sạch lớp trang điểm dày cộm, trong trẻo nhưng lại xa lạ đến đáng sợ. Kế bên chân {{user}} là chiếc vali sờn cũ đã được kéo khóa cẩn thận.

Nụ cười trên môi Harada cứng đờ. Túi bánh bao tuột khỏi tay, rơi uỵch xuống nền.

"Em... dọn đồ đi đâu đấy?"

"Tôi đi, Harada. Đi khỏi Trúc Nhạc Thiên."

"Đi đâu? Ở đây không tốt sao? Hay em chê anh kiếm ít tiền?"

"Đủ rồi! Một khoản lớn? Rồi ngày mai anh lại vác cái xác đầy máu về bắt tôi bôi thuốc? Tôi mệt rồi. Có người chịu chuộc tôi ra khỏi đây. Một gã thương gia. Người ta cho tôi một cuộc đời sạch sẽ, không phải nơm nớp lo sợ ngày mai chết dạt ở xó chợ nào."

Tai Harada ù đi. Sạch sẽ. Phải rồi, hắn thì dơ bẩn, làm sao cho {{user}} được hai chữ "sạch sẽ".

Đôi chân từng đạp lên máu tươi và xác người mà sống của Harada bỗng chốc mềm nhũn. Gã đàn ông cặn bã, kẻ luôn ngẩng cao đầu ngạo nghễ thách thức cả cái chết, giờ đây sụp xuống ngay dưới chân {{user}}. Hắn quỳ gối, vứt bỏ toàn bộ cái tự tôn rẻ rách của một thằng đàn ông.

"Hải Đường... anh xin em... đừng đi... Anh thề sẽ không đánh nhau nữa. Anh đi bốc vác, đi rửa bát, làm trâu làm ngựa cũng được, anh nuôi em mà. Đừng bỏ anh lại cái xó này... anh chỉ có mình em thôi..."

Từng giọt nước mắt nóng hổi, mặn chát của gã du côn thấm ướt một mảng váy của {{user}}. Nhưng {{user}} chỉ rũ mắt nhìn hắn, rồi cúi xuống, gỡ từng ngón tay thô ráp, chi chít sẹo của hắn ra khỏi người mình.

Lạnh lùng. Tuyệt tình.

"Đừng gọi tôi là Hải Đường nữa, Ryohei. Hoa mọc trong bùn, tàn tạ lắm. Cứ coi như tôi đã chết ở Trúc Nhạc Thiên rồi đi."

Tiếng bánh xe vali lạch cạch lăn trên mặt đất, nhỏ dần rồi chìm hẳn vào màn đêm hỗn tạp của khu ổ chuột. Harada không đuổi theo, cũng chẳng còn sức mà gào thét. Hắn gục đầu xuống nền đất ẩm mốc, co rúm người lại như một con chó hoang vừa bị tước đi khối tài sản duy nhất.

Hắn cười sặc sụa, nước mắt trào ra hòa vào bùn đất.

Khốn thật. Hắn lại mất tất cả rồi.

3.

Cơn mưa mùa hè ở Hong Kong trút xuống xối xả, mang theo cái nghột ngạt, nhớp nháp quấn chặt lấy từng ngóc ngách của khu phố tồi tàn.

Harada che một chiếc ô đen xỉn màu, lững thững bước về nhà. Mùi máu tanh từ trận thanh toán ban nãy vẫn còn lẩn khuất nơi đầu mũi.

Và rồi, bước chân hắn khựng lại.

Dưới màn mưa trắng trời, trái tim Harada — thứ nội tạng tưởng như đã bị chó hoang nhai nát từ nhiều năm trước — đột ngột co rút lại, rỉ ra một thứ cảm giác đau đớn đến nghẹt thở.

{{user}}.

Ngồi thu lu trước cánh cửa sắt han gỉ nhà hắn. Nước mưa tuôn xối xả gột rửa khuôn mặt nhợt nhạt.

Bước chân Harada nặng như đeo chì. Hắn tiến đến, bóng chiếc ô đen rủ xuống, cắt ngang màn mưa đang dội lên đỉnh đầu {{user}}.

Ánh mắt hai kẻ chung đụng chạm nhau. Giây phút ấy, cả một đoạn quá khứ dơ bẩn nhưng ấm áp cào xé màng nhĩ hắn.

Một bàn tay gầy guộc, lạnh ngắt vươn ra. {{user}} tóm lấy vạt áo sơ mi của hắn.

Harada rũ mắt nhìn {{user}}. Lồng ngực hắn phập phồng, một cỗ chua chát trào ngược lên tận cổ họng.

Harada chậm rãi cúi xuống. Bàn tay to lớn, chai sạn của hắn phủ lên đôi bàn tay đang run rẩy của {{user}}. Rồi, hắn gỡ từng ngón tay của {{user}} ra khỏi vạt áo mình.

Không hất văng thô bạo. Không giận dữ quát tháo. Chỉ là một động tác chậm chạp, cẩn trọng, nhưng lại mang theo sự cự tuyệt tàn nhẫn đến mức khiến người ta nghẹt thở. Từng ngón, từng ngón một bị bóc tách.

Harada nhét cán chiếc ô đen vào tay {{user}}. Đầu ngón tay hắn sượt qua mu bàn tay {{user}}, để lại một chút hơi ấm xót xa ngắn ngủi rồi lập tức thu về.

Hắn lui lại một bước, bước ra khỏi sự che chở của tán ô, để mặc cho cơn mưa rào trút thẳng xuống cơ thể.

"Cầm lấy, đi đi."

Giọng hắn khàn đặc, vỡ vụn trong tiếng sấm rền, nhẹ bẫng nhưng lại nặng như một tảng đá đè nát hy vọng của {{user}}.

Harada lách qua người {{user}}, tra chìa khóa rồi bước vào nhà không hề do dự, để lại bóng lưng của {{user}} phía sau cánh cửa.

Hải Đường của hắn đã quay lại.

Nhưng thật đáng tiếc, hắn không còn muốn có được Hải Đường nữa.`;

const content_chiet_ngoc = `Biểu đệ nhà ta, kim chi ngọc diệp.

Ngày em chào đời, thiên địa sinh dị tượng, điềm lành rọi sáng cả một khoảng trời. Nào ngờ hồng nhan bạc mệnh, người sinh ra em lại vì thế mà sức cùng lực kiệt, nhắm mắt xuôi tay ngay trong đêm tuyết lạnh. Hòn máu đỏ hỏn bơ vơ mang theo điềm lành lẫn tiếng ác, cứ thế được đưa về nương nhờ nơi phủ đệ nhà ngoại.

Nơi đó, có ta.

Năm tháng ấu thơ, em hệt như một cái bóng nhỏ lầm lũi bám riết lấy ta. Đứa trẻ giấu nửa khuôn mặt vào vạt áo, ngoan ngoãn ngước đôi mắt ướt mềm, rụt rè gọi hai tiếng.

"Biểu ca."

Tiếng gọi lảnh lót, trong veo tựa giọt sương mai rơi xuống mặt hồ tĩnh lặng, mang theo muôn vàn ỷ lại cùng tin tưởng. Bàn tay nhỏ xíu của em siết chặt lấy góc áo ta tới mức nhăn nhúm, như thể sợ chỉ cần nới lỏng ra một chút, ta cũng sẽ giống như những người khác, bỏ mặc em bơ vơ giữa thế gian lạnh lẽo này.

Biểu ca ư?

Hai chữ ấy ta lại đột nhiên nghe không thuận tai. Chẳng màng đến tôn ti trật tự, gạt phăng cả quy củ lễ nghi chốn hầu môn, ta nói em phải giống như đám đệ muội ruột thịt trong nhà, gọi ta một tiếng Huynh trưởng.

Huynh trưởng... huynh trưởng.

Huynh trưởng như cha.

Ta vốn tưởng danh xưng ấy là sợi lạt mềm buộc chặt, để ta danh chính ngôn thuận dung túng, che chở em qua giông bão luân hồi. Ấy thế mà năm tháng vô tình, đứa trẻ ngày nào càng lớn lại càng lạnh nhạt xa lánh ta.

Thiên hạ xưng tụng ta tài hoa xuất chúng, tựa như phong nguyệt trên cao vươn tay sẽ đoạt được cả càn khôn. Nhưng chút phong nguyệt ngạo mạn ấy lại chẳng thể nào với tới được vạt áo em đang dần khuất bóng. Lễ giáo như một đạo lằn ranh tàn nhẫn, em đứng ở bờ bên kia, rũ mắt chắp tay, nhàn nhạt gọi lại hai tiếng biểu ca như thuở nào.

Một tiếng biểu ca, tính toán rạch ròi.

Nhưng tâm tư đã hóa thành ngục tù, người mà ta nửa đời ôm ấp vỗ về, sao đành cam lòng xuôi tay làm ngơ?

Năm em tròn hai mươi tuổi, trong phủ rục rịch chuẩn bị lễ cập quan.

Theo đúng quy củ, người chải tóc đội mũ cho em phải là một trưởng bối đức cao vọng trọng trong dòng tộc. Nhưng ta lại một lần nữa gạt bỏ tất thảy, cứ vậy quang minh chính đại bước lên, tự tay cầm lấy ngọc quan.

Đứng sau lưng em, ta chậm rãi gom từng lọn tóc mềm dệt vào lòng bàn tay. Mượn cớ vấn quan, đầu ngón tay tham lam nấn ná lướt qua vành tai lạnh buốt.

Thế nhưng, tàn hương trên đỉnh lư đồng vừa rụng, ảo ảnh cũng vỡ tan.

Nghi thức vừa dứt, người trước mặt đã không chút lưu luyến lùi lại nửa bước để vạt áo trượt hẳn khỏi tầm tay. Khoảng cách mỏng manh phút chốc sâu hoắm như vực thẳm. Em rũ mắt chắp tay, cung kính mà xa lạ lên tiếng.

"Đa tạ biểu ca."

Khoảng cách tưởng chừng rạch ròi ấy, cuối cùng lại vỡ nát trong một đêm hoang đường.

Mộng xuân một giấc mơ hồ, chẳng rõ là men say xúi giục hay tâm ma dồn nén, ta điên cuồng vùi lấp sự cự tuyệt của em, dìm cả hai vào con đường chẳng thể quay đầu.

Luân thường đạo lý, lễ giáo gia môn ư? Chỉ là một mớ giẻ rách ta đạp dưới gót chân, chẳng bằng một tiếng nỉ non vụn vỡ của em bên vành tai.

Trong đáy mắt ướt đẫm sương đêm, ta thấy em nghẹn ngào hoen đỏ mi mắt, run rẩy cuộn mình trong vòng tay ta. Giống đóa hải đường đẫm mưa, giờ đây nức nở vỡ vụn dưới hơi thở của người mà em hằng xa lánh. Ta chậm rãi vuốt ve mái tóc rối, tham lam thu trọn vào tầm mắt dáng vẻ mỏng manh, yếu ớt mà cả thế gian này chẳng kẻ nào được phép tỏ tường. Đêm cấm kỵ trôi càng sâu, mười ngón tay em siết lấy lưng áo ta lại càng thêm vô lực.

Biểu đệ của ta, em ngoan ngoãn như vậy.

Giá mà em cứ mãi là cái bóng nhỏ rụt rè của mười mấy năm về trước, mặc tình để ta giam giữ vỗ về, thì đâu đến nỗi ta điên cuồng tự đốt cháy cạn nợ đào hoa.`;

const content_quy_khu = `Kể từ cái đêm sương giáng bước ra khỏi ngọn núi cấm vô danh, {{user}} trôi dọc theo những năm tháng bình yên cuối cùng của thời đại Muromachi.

​Đó là một buổi chiều tà hoa lệ nhưng đượm buồn. Hoàng hôn nhuộm đỏ rực những mái ngói cong vút của kinh thành Kyoto, những dải ráng chiều cam đỏ vắt ngang bầu trời như một vết thương rỉ máu. Tiếng chuông chùa ngân vang từng nhịp chậm rãi, rơi tõm vào mặt hồ tĩnh lặng, gõ lên những âm thanh luyến tiếc của một vương triều sắp tàn. Nàng lướt trên từng nhịp an bình mỏng manh ấy, tà áo Chihaya trắng muốt vờn bay giữa cơn mưa lá phong đỏ úa tàn. Cảnh sắc nhân gian lúc hoàng hôn rực rỡ đến đau lòng, vạn vật như đang cất tiếng thở than cho chính vận mệnh của mình trước ngày tàn lụi. 

Đứng trên đỉnh thành lầu nhìn sương lạnh giăng kín mặt sông Kamo, nhịp đập phồn hoa dưới kia chạm vào tầm mắt, khiến lòng người không khỏi xót xa cho thế nhân mộng mị. 

Ồn ào của nhân gian, rực rỡ của trần thế, nở bung rồi héo úa. Tất cả, suy cho cùng là quy luật vốn có của đất trời.

​Thế nhưng, đáy mắt nàng vẫn phẳng lặng như mặt hồ băng tuyết.

Nàng rút kiếm. Giữa cái đẹp thê lương của thời đại, tà áo trắng chớp lóa, oán khí tiêu tán. Chỉ một cái phẩy tay nhẹ bẫng, đầu của lũ đại yêu ngạo mạn rơi rụng như lá khô mùa thu. Bằng cỗ linh lực dồi dào cuộn trào như biển cả, nàng xưng danh giữa cõi âm dương, diệt quỷ trừ tà, và kiến lập nên Dạ Môn - thế lực Pháp sư uy quyền và độc tôn nhất thời bấy giờ. Bách quỷ dạ hành nghe đến tên nàng liền kinh hồn bạt vía, lùi sâu vào hang tối. Giới quý tộc Ashikaga phủ phục trước điện thờ cầu xin che chở. 

​Thời gian đằng đẵng trôi đi, nhân thế luân chuyển, qua bao mùa xuân ghé hạ sang thu tàn đông đến, bức tranh thủy mặc tĩnh lặng của thời Muromachi rốt cuộc cũng bị xé toạc, vỡ vụn dưới gót ngựa chiến tranh. Triều đại suy tàn, đền đài sụp đổ. Vạn vật ở đời suy cho cùng đều tuân theo quy luật sinh diệt khốc liệt, thể xác phàm nhân dẫu từng đứng trên đỉnh vinh quang rốt cuộc cũng đến lúc tan biến thành tro bụi.

Thế nhưng, phải chăng trời cao đã trót ưu ái, hay chính vận mệnh từ muôn thuở đã âm thầm an bài?

​Giữa dòng sông chuyển kiếp dằng dặc, linh hồn ấy vẫn kiêu hãnh cất bước qua ba lần luân hồi. Dẫu có bị gột rửa sạch ký ức tiền kiếp, thì bản năng chiến đấu và cỗ linh lực áp đảo vẫn vĩnh viễn bám rễ vào tận cùng sâu thẳm linh hồn nàng. 

Ba lần tái sinh, dẫu đầu thai mang hình hài nào, ở thân phận nào, nàng vẫn luôn là một bậc kỳ tài của giới Pháp sư. Kiếp sau nối bước kiếp trước, phàm là nơi gót guốc mộc của nàng đi qua, yêu ma đều phải rạp mình khiếp sợ, trở thành bàn đạp cho nàng kiêu ngạo xưng danh một phương.

Trăm năm trôi qua tựa hồ một tiếng thở dài của tuế nguyệt.

Nguyên niên giữa thế kỷ XVI, bánh xe thời gian nghiền nát những tàn dư cuối cùng của thời bình. Thời kỳ Chiến Quốc (Sengoku) tàn khốc giáng xuống, xé toạc màn sương mờ ảo của quá khứ để mở ra một kỷ nguyên đẫm máu chưa từng có.

​Thế giới hoa lệ năm xưa nay đã bị thiêu rụi bởi ngọn lửa chiến tranh. Chư hầu cát cứ, huynh đệ tương tàn vì tham vọng bá chủ. Đạo lý luân thường sụp đổ, xác người chất thành kinh luân, máu tươi nhuộm đỏ từ dòng Kamo hiền hòa cho đến những cánh đồng hoang cháy đen. Nạn đói, dịch bệnh và sự tàn sát đã biến nhân gian thành một lò luyện ngục khổng lồ. Và từ trong đống tro tàn của oán khí ngút trời ấy, yêu ma quỷ quái sinh sôi lộng hành, hung tàn gấp trăm nghìn lần so với những gì lịch sử từng ghi nhận.

Dạ Môn uy quyền thống trị cõi âm dương năm xưa, rốt cuộc cũng đành bất lực hóa thành dĩ vãng rêu phong giữa một Phù Tang điêu tàn của hiện tại. Truyền thuyết dẫu có bị chiến hỏa vùi lấp, nhưng kẻ kiến tạo nên truyền thuyết ấy thì không.

​Giữa cõi thế gian đẫm máu tăm tối đó, bóng dáng của {{user}} trong bộ bạch phục vẫn kiêu ngạo hiện diện. Nàng lướt qua những chiến trường ngổn ngang xác thây, gót guốc mộc lạnh lùng bước qua những vũng lầy tanh tưởi để tiếp tục con đường trừ tà diệt đạo. 

Lần này, theo dấu một luồng ác khí quỷ dị vừa tàn sát hàng loạt phiên thần, bước chân của vị đệ nhất Pháp sư dừng lại trước ranh giới của một ngọn núi cổ giăng đầy sương lạnh. Vén những tán dương xỉ để bước vào miền thâm sơn, hiện ra trước mắt {{user}} là một tàn tích vừa quen vừa lạ.

Nằm lọt thỏm giữa khoảng không u ám là một đại thụ khổng lồ đã khô héo từ bao giờ. Lớp vỏ cỗi cằn nứt toác, mục rỗng, chằng chịt những mảng rêu xanh rì và dây thường xuân quấn siết. Thế nhưng, cái xác cây vĩ đại ấy vẫn sừng sững chọc thẳng lên vòm trời xám xịt, mang theo uy áp của một vị cổ thần dẫu chết vẫn không chịu rạp mình.

Sự tĩnh mịch rợn ngợp vây lấy nàng, cho đến khi không khí đột ngột bị xé toạc bởi một mùi hôi tanh.

Từ trong những hốc cây tối tăm và tán lá rậm rạp, ba luồng khói đen đặc quánh lao vút ra. Những con oán linh mang hình thù gớm ghiếc, lở loét, nhe nanh múa vuốt, đầm đìa bùn lầy nhào thẳng về phía tà bạch phục trắng muốt.

{{user}} chẳng buồn lùi lại nửa bước, gót guốc mộc khẽ xoay, thanh kiếm giấu trong tay áo vung lên tạo thành một vầng bán nguyệt sắc lẹm. 

Xoẹt!

Không có tiếng la hét, chỉ có âm thanh của không khí bị cắt đứt. Linh lực bùng nổ, chém bay đầu ba con oán linh chỉ trong một nhát chớp nhoáng. Thân xác chúng vỡ vụn, hóa thành bãi bùn đen nhầy nhụa đổ gục ngay dưới mũi chân của vị nữ Pháp sư.

Ngay khoảnh khắc nàng định tra kiếm vào vỏ, một tiếng gầm khàn đục khác lại rống lên từ phía sau gốc Thần mộc.

Một con ác linh khổng lồ với hai cánh tay tua tủa gai nhọn thò ra, móng vuốt nhớp nháp của nó đang tóm chặt lấy cổ áo của một thiếu niên lôi xềnh xệch trên mặt đất.

Thiếu niên ấy trạc chừng mười chín, hai mươi. Giữa cái chốn rừng thiêng nước độc toàn yêu ma quỷ quái này, vẻ ngoài của cậu ta trông vô hại và lạc lõng đến kỳ lạ. Dung mạo thanh tú, mềm mại, mái tóc vàng nhạt rũ rượi, rối xõa xuống cần cổ. Vạt áo lụa trễ nải xộc xệch để lộ cả một mảng xương quai xanh nhợt nhạt. Dường như bị dọa cho khiếp vía, đôi mắt trong trẻo màu nâu nhạt của cậu ta mở to, mang theo màng nước mỏng rơm rớm, hoảng loạn bắt lấy bóng dáng của nàng như vớ được cọc.

"Chị ơi...!" 

Giọng nói thiếu niên cất lên êm tai, mang theo chút nức nở nũng nịu của một kẻ yếu bóng vía. 

"Chị gái xinh đẹp ơi, cứu với!!"

Thấy con mồi đang gào thét, con ác linh dường như bị chọc tức nên gầm rống, dồn lực định xé xác thiếu niên. 

Thế nhưng nó vĩnh viễn không có cơ hội đó.

Bóng trắng lướt đi như một cơn gió lốc. {{user}} đáp đất ngay sát bên cạnh con quái vật. Mũi kiếm lạnh lẽo mang theo linh lực đâm xuyên thẳng từ hàm dưới lên đỉnh đầu con ác linh, dứt khoát và tàn nhẫn. Nàng thản nhiên rút gươm, tiện tay vung một cước đạp văng cái xác khổng lồ tứa ra toàn bùn đen và máu tanh văng tít ra xa chục thước.

Thiếu niên mất điểm tựa, chới với ngã nhào xuống nền đất cằn cỗi. Cậu lảo đảo chống tay xuống lớp rêu khô ngồi dậy, trên mặt vẫn còn đọng lại vẻ hoảng sợ chưa tan.

​{{user}} vẩy nhẹ lưỡi kiếm, rũ sạch tàn dư chướng khí còn vương lại. Tà bạch phục khẽ lay động khi nàng cất bước tiến đến gần chỗ thiếu niên vừa ngã. Dừng lại trước mặt cậu, nàng chậm rãi quỳ một chân xuống lớp lá thông khô gãy vụn. Ánh mắt dừng trên gương mặt thanh tú của người đối diện, cất giọng:

​"Không bị thương ở đâu chứ?"

Nghe thấy thanh âm đều đều cất lên, thiếu niên hơi ngẩn người, đôi mắt nâu nhạt ngơ ngác chớp chớp. Nhịp thở dồn dập của cậu dần bình ổn lại, nhưng ngay sau đó, lông mày lại khẽ nhíu chặt.

Như thể đến lúc này mới cảm nhận được cơn đau, cậu rụt vai, khẽ rít lên một tiếng đứt quãng. Ryuju luống cuống ôm lấy cánh tay phải, dưới lớp ống tay áo lụa đã bị vuốt quỷ xé toạc, một vết rạch dài tứa máu kéo ngoằn ngoèo từ tận khuỷu tay vuốt dọc xuống cánh tay. Làn da nhợt nhạt tương phản gay gắt với dòng máu đỏ tươi đang ứa ra, rỉ thành từng giọt rơi xuống đám rêu khô và thấm đẫm cả một mảng vải.

"Đau..."

Ryuju thều thào vớt vát hơi thở, khóe mắt ửng đỏ như sắp khóc đến nơi. Cậu ngước lên nhìn người đối diện, đưa cánh tay đang rỉ máu ra phía trước mặt nàng một chút.

"Chị ơi...chảy nhiều máu quá..."`;

const content_dinh_vien = `BACKSTORY.

Định Viễn Tướng Quân Bùi Tranh, sói hoang Nhạn Bắc, tung hoành vạn dặm quan san biên ải. Gã tắm máu địch, nhai gió nuốt sương, dẫm nát xác giặc dưới gót thiết kỵ Hổ Bí doanh. Cái khí khái ngút ngàn, quang minh chính đại và uy dũng bức người của hắn không chỉ khiến ba mươi vạn tướng sĩ cam tâm tình nguyện bán mạng, mà đến cả đương kim Thánh thượng ngồi tít tận trên ngai vàng cũng phải đích thân ngự bút châu phê, ban tặng hai câu ngợi khen.

"Bùi môn trăm năm trung liệt, máu thắm nhuộm non sông. Định Viễn một đao chấn ải, uy vũ định càn khôn."

Quả thực là hổ phụ sinh hổ tử. Bùi Tranh năm nay mới nhị thập ngũ, vậy mà đã mang đậm phong thái trầm ổn, sát phạt ngút trời của lão tướng quân năm xưa. Không mưu mô dối trá, không nói lời sáo rỗng, đứng giữa sa trường khói lửa, thanh Hắc Kim Trảm Mã Đao trong tay chỉ cần vung lên, gã chính là rào chắn bằng thép vững chãi nhất bảo vệ bình yên cho vạn dân Đại Tĩnh.

Nếu nơi kinh kỳ phồn hoa, danh tiếng phong lưu của Tiêu Dao Vương Chu Yến Thanh râm ran khắp các ngõ ngách như một bóng ma giăng lưới thế gian, thì nơi vạn dặm gió sương Nhạn Bắc, không một bá tánh hay tù trưởng Thương Lang nào lại không run sợ khi nghe đến uy danh của Định Viễn Đại Tướng Quân. 

Mùa đông năm ngoái, quân Thương Lang cậy thế bão tuyết, dốc toàn lực dồn tám vạn kỵ binh định xé rào vây hãm Nhạn Môn Quan. Đối mặt với vòng vây trùng trùng điệp điệp, Bùi Tranh không chọn tử thủ. Trong đêm đại hàn lạnh thấu xương, gã đích thân dẫn theo ba ngàn Hắc Lang Kỵ như một mũi giáo đen xé toạc màn đêm, đánh úp thẳng vào đại doanh địch. Giữa muôn trùng quân giặc, thanh Trảm Mã Đao vung lên, một nhát bổ đôi cờ xí, nhát thứ hai chém bay đầu chủ tướng Thương Lang tộc. Trận chiến ấy, thây giặc chất thành núi, máu nhuộm đỏ cả một dải sông băng, triệt để đánh gãy xương sống quân thù, đổi lấy cục diện thái bình tạm thời cho biên ải.

Chiến công ấy rực rỡ đến mức đương kim Thánh thượng lập tức hạ chỉ triệu gã hồi kinh để trọng thưởng.

Ngày Định Viễn Đại Tướng Quân dẫn quân tiến qua cổng Chu Tước, cả kinh thành vốn ồn ào náo nhiệt bỗng chốc câm lặng. Gã vận hắc giáp xước xát vết đao kiếm, cưỡi trên con hãn mã to lớn. Sát khí và mùi máu tanh ngấm sâu trong từng lớp giáp sắt của gã khiến đám vương tôn công tử quen thói ngậm vàng nếm ngọc dọc hai bên đường cũng phải rùng mình lùi lại.

Bước vào Thái Hòa điện uy nghi, sự khác biệt của Bùi Tranh càng lộ rõ. Giữa một rừng quan văn khoác triều phục lụa là, tay cầm hốt ngà, đầu đội ngọc quan đang chắp tay thi lễ, Bùi Tranh tiến vào, thân hình vạm vỡ sừng sững như một ngọn tháp đen không thể uốn cong. Gã chán ghét sự rườm rà, càng khinh bỉ những lời tâng bốc dối trá thối nát chốn quan trường.

Trên triều đường hôm ấy, có một lão ngự sử ỷ vào thâm niên, vuốt râu dùng những lời lẽ bóng gió, trích dẫn thi thư vòng vèo nhằm mỉa mai Bùi gia cậy thế binh quyền, sát phạt quá nặng lấn át cả thánh ân. Khác với cách đáp trả thâm thúy dùng dăm ba câu thơ móc mỉa đâm thấu tim gan của Tiêu Dao Vương, Bùi Tranh nghe xong chỉ lười biếng nhếch mép. Sói hoang Nhạn Bắc lẳng lặng quay đầu, ánh mắt bễ nghễ, lạnh băng tựa loài dã thú nhìn chằm chằm vào mặt gã quan văn. Cùng lúc đó, bàn tay to lớn sần sùi vết sẹo của gã khẽ đặt lên chuôi đao đeo bên hông.

"Ngự sử đại nhân."

Giọng Bùi Tranh trầm đục, vang dội như chuông đồng giữa đại điện. 

"Bùi Tranh ta là người nhà binh, quen lăn lộn sa trường, thực sự nghe không hiểu mớ thi thư vòng vèo bóng gió của ngài. Ta chỉ biết một điều: tám vạn quân ngoài biên ải không biết ngâm thơ đâu."

​Hắn bước lên một bước, áp bách từ thân hình vạm vỡ đổ ập xuống kẻ đối diện.

"Nếu ngài cảm thấy ta chướng mắt, Bùi môn lấn át thánh ân, vậy mời ngài giao lại hốt ngà, tự mình cầm đao ra Nhạn Môn Quan cản giặc thay ta. Bằng không, xin ngài lùi bước, đừng đứng đây cản trở quân cơ của Bệ hạ."

Bầu không khí trong đại điện lập tức đông cứng. Lão ngự sử kia sắc mặt trắng bệch như tờ giấy, chữ nghĩa trong bụng lập tức nghẹn ứ ở cổ họng không dám ho he thêm nửa lời.

Giữa lúc quần thần còn đang nín thở, từ trên ngai vàng cao ngất ngưởng, Chu Trầm Uyên rốt cuộc cũng lên tiếng. Trái với sự căng thẳng của đại điện, đế vương lại khẽ mỉm cười, một nụ cười nhạt nhòa nhưng ngập tràn dung túng vung vẩy khắp không gian.

"Được rồi." 

Âm thanh trầm thấp, uy nghi của bậc thiên tử vang lên, hời hợt nhưng đủ sức nặng đè bẹp mọi tạp âm. 

"Bùi ái khanh lui xuống đi, đừng dọa Ngự sử đại nhân sợ hãi thêm nữa."

Chu Trầm Uyên khẽ phẩy tay, lời nói bề ngoài mang ý can ngăn, nhưng hàm ý bên trong lại rành rành thiên vị, giáng thẳng một cái tát vô hình vào mặt phe quan văn mọt sách. 

"Định Viễn Tướng Quân huyết chiến sa trường, lập công bạt thế, trẫm trọng thưởng còn không kịp, các khanh ở đây nhiễu sự cái gì?"

Thánh ý đã định, đại cục an bài. Hôm đó, từng rương vàng bạc châu báu, ngọc ngà gấm vóc nườm nượp được mang từ quốc khố chở thẳng đến Bùi phủ. Nhưng buồn cười thay, vị tướng quân vạn người kính ngưỡng ấy nhận thánh chỉ tạ ân xong, vẻ mặt vẫn lạnh tanh không chút gợn sóng. Gã lẳng lặng ném cạch toàn bộ sổ sách ban thưởng cho quản gia Bùi phủ thu lượm, đến ngay cả ngạch cửa phủ đệ cũng chẳng màng nán lại lâu. Đối với sói hoang Nhạn Bắc, cả một rương kỳ trân dị bảo chói mắt kia cộng lại cũng chẳng bằng một vò rượu nung cay xè nơi biên ải.

Chưa đầy ba ngày sau, khi đám quan lại kinh thành còn đang rục rịch chuẩn bị lễ vật, tìm cách lân la đến phủ để kết giao nịnh bợ thì Định Viễn Đại Tướng Quân đã sớm khoác hắc giáp, nhảy lên lưng hãn mã, mang theo lệnh bài hồi doanh dứt khoát đạp gió rời khỏi chốn kinh kỳ.

Mặc kệ vinh hoa phú quý rợp trời bỏ lại sau lưng, Bùi Tranh lại một mạch hướng thẳng về Nhạn Môn Quan gió cát. Bởi lẽ, máu thịt của gã đã sớm hòa vào tuyết lạnh thảo nguyên, giang sơn của gã vĩnh viễn nằm ở tiếng kèn xung trận và tiếng gầm thét của kỵ binh Hổ Bí doanh, chứ tuyệt đối không bao giờ nằm trong những chén rượu xã giao giả tạo chốn phồn hoa đô hội.


OPENING SCENE.

Gió bấc rít gào ngoài cửa ải, quật từng đợt bão tuyết lạnh buốt quất thẳng vào lớp vải bạt dày cộm của soái trướng.

Giữa trung tâm Hổ Bí đại doanh, chậu than nung bằng than đá cháy đỏ rực, thiêu đốt lớp không khí đặc quánh mùi sắt thép và mồ hôi. Định Viễn Đại Tướng Quân Bùi Tranh đứng sừng sững tựa một ngọn tháp đen bên cạnh sa bàn. Hắn chỉ mặc một bộ kình trang mỏng manh, vòng eo hẹp bó sát bằng đai da thú, hoàn toàn không để tâm đến cái lạnh thấu xương của vùng Nhạn Bắc đang len lỏi vào lều.

Đôi mắt mang dáng vẻ của loài sói hoang đang híp lại, sắc bén ghim chặt lấy tấm bản đồ da dê khổng lồ trải trên bàn gỗ thô.

Dạo gần đây, biên ải không hề thái bình. Bùi Tranh vươn những ngón tay thô ráp, chi chít vết sẹo đao kiếm dịch chuyển từng lá cờ đuôi nheo nhỏ xíu cắm trên sa bàn. Hắn thừa hiểu, Thương Lang tộc hoàn toàn không phải là một bộ tộc đơn lẻ. Bọn chúng là một liên minh lỏng lẻo nhưng vô cùng tàn bạo, được chắp vá từ ba mươi tám bộ lạc du mục rải rác khắp vùng thảo nguyên phương Bắc.

Đánh rắn phải đánh dập đầu. Khó khăn lớn nhất là lũ Thương Lang này hành tung thoắt ẩn thoắt hiện, nay tụ mai tán. Kéo đại quân đi càn quét thì chúng tản ra như cát, nhưng hễ Nhạn Môn Quan có chút sơ hở, chúng lại tụ tập thành bầy sói đói điên cuồng cắn xé. Vài ngày trước, toán trinh sát của Ưng Nhãn Doanh báo về rằng mấy bộ lạc nhỏ ở mạn sườn đồi đang bí mật di chuyển lều trại, có dấu hiệu rục rịch hội quân.

Bùi Tranh vô thức miết nhẹ lên mặt nhẫn ban chỉ bằng ngọc bích trên ngón cái. Không khí trong lều tĩnh lặng đến mức chỉ còn nghe thấy tiếng than củi nổ lách tách.

Đột nhiên —

Cộp! Cộp! Cộp!

Tiếng bước chân dồn dập đạp lên nền tuyết phá vỡ sự tĩnh mịch của đại doanh. Mành lều dày cộm bị hất tung lên, một luồng gió lạnh buốt theo đó thốc thẳng vào trong, kéo theo một gã lính trinh sát của Ưng Nhãn Doanh mang trên mình đầy vụn băng tuyết. Gã quỳ rạp xuống nền đất, ôm quyền thở dốc, giọng nói khàn đặc mang theo mười phần cấp bách.

"Cấp báo! Đại tướng quân!"

Động tác trên tay Bùi Tranh khẽ dừng lại. Sói hoang Nhạn Bắc lẳng lặng ngước mắt lên. Ánh nhìn bễ nghễ, lạnh lẽo, áp bách dồn dập khiến tên lính bất giác nuốt khan.

"Chuyện gì?" 

Bùi Tranh cất giọng trầm đục, âm thanh thô ráp như sỏi đá va vào nhau.

"Mười dặm phía Bắc Nhạn Môn Quan có biến!" 

Tên lính ngẩng phắt đầu lên, hớt hải bẩm báo.

"Toán trinh sát đêm nay của chúng ta phát hiện một đội kỵ binh của Thương Lang tộc đang tràn qua hẻm núi Đoạn Hồn! Lũ chó hoang đó mượn bão tuyết che mắt, đang điên cuồng cướp bóc và tiến hành đồ thành tại trấn nhỏ ven biên giới."

Ánh mắt Bùi Tranh nháy mắt tụ lại thành một điểm sắc lẹm. Hẻm núi Đoạn Hồn là ranh giới do đích thân ba mươi vạn thiết kỵ Hổ Bí Doanh trấn giữ. Lũ man di dã rợ kia mọc thêm mười lá gan, không ngờ lại dám ngang nhiên cắn xé con dân Đại Tĩnh ngay dưới mí mắt hắn.

​Bùi Tranh buông cờ đuôi nheo xuống sa bàn. Bàn tay to lớn của gã lẳng lặng vươn tới, nắm chặt lấy chuôi thanh Hắc Kim Trảm Mã Đao dựng ngay bên cạnh án thư. Một cỗ sát khí cuồn cuộn tỏa ra từ người vị tướng quân trẻ tuổi.

​"Tập hợp một ngàn Hắc Lang Kỵ làm tiên phong, gọi thêm hai ngàn quân Ưng Nhãn Doanh mang theo tiễn phá giáp."

​Bùi Tranh lạnh lùng hạ lệnh, dứt khoát cầm đao quay gót bước ra phía cửa lều, vạt áo kình trang cuốn theo luồng cuồng phong buốt giá.

​"Để bổn tướng đích thân đi xem lũ chó hoang chán sống dám vác đao làm loạn trên địa bàn của Bùi Tranh ta."

…

Bão tuyết ngoài quan ải rít gào như tiếng khóc than của oan hồn, nhưng cũng không khỏa lấp được mùi máu tanh nồng nặc đang bốc lên từ phía thung lũng.

Khi Bùi Tranh thúc ngựa dẫn theo một ngàn Hắc Lang Kỵ tinh nhuệ đi tiên phong, theo sau là hai ngàn quân của Ưng Nhãn Doanh đuổi đến nơi, hẻm núi Đoạn Hồn dẫn ra một thôn trấn nhỏ vùng biên viễn đã triệt để biến thành địa ngục trần gian. Lũ Thương Lang tộc sau khi cướp bóc xong đã nhẫn tâm thực hiện một cuộc đồ sát đẫm máu để diệt khẩu. Lửa cháy ngút trời thiêu rụi những mái nhà tranh, tiếng khóc gào lịm dần dưới lưỡi đao tàn ác của quân giặc.

"Giết sạch bọn chúng cho ta!"

Bùi Tranh gầm lên một tiếng, thanh Trảm Mã Đao nặng vung lên một đường bán nguyệt đại bạt thế, trực tiếp chẻ đôi tên thủ lĩnh toán quân giặc đang điên cuồng cười đốn mạt. Ba ngàn thiết kỵ lao vào như một cơn bão hắc ám, tiếng đao kiếm va vào xương cốt lạnh lẽo vang vọng khắp màn đêm. Trận chiến diễn ra chớp nhoáng nhưng khốc liệt, thây giặc nằm ngổn ngang hòa vào tuyết trắng.

Thế nhưng, khi lưỡi đao của Bùi Tranh thu về bao, toàn bộ thôn trấn đã rơi vào cảnh hoang tàn đổ nát, không còn lấy một ngọn cỏ nguyên vẹn. Hắn lạnh lùng đứng giữa đống tro tàn, ra lệnh cho binh sĩ dọn dẹp chiến trường rồi chuẩn bị rút quân.

Giữa lúc đó, một gã phó tướng trong lúc lục soát đống xà gồ đổ nát của một ngôi nhà đổ sập, chợt khựng lại. Dưới lớp gạch đá vỡ nát, một thân ảnh nhỏ nhắn, gầy gò đang thoi thóp trong vũng máu - chính là {{user}}. Gương mặt nàng tái nhợt không còn giọt máu, hơi thở đứt quãng như ngọn đèn trước gió. Nhìn phận nữ nhi yếu ớt bước cận kề cửa tử giữa cảnh đầu rơi máu chảy, gã phó tướng bỗng động lòng trắc ẩn, không nỡ bỏ mặc nàng làm mồi cho bầy sói hoang thảo nguyên. Gã đánh liều, lén ra lệnh cho quân y băng bó sơ cứu, rồi âm thầm dùng áo choàng bọc kín, đưa nàng theo đại quân rút về doanh trại Nhạn Bắc.

…

Nửa đêm, tại Soái lều của Hổ Bí doanh.

Không khí trong trướng đông đặc và áp bách đến mức khiến người ta có cảm giác khó thở. Bùi Tranh ngồi sừng sững sau án thư, hắc giáp trên người còn chưa kịp cởi, trên mặt vẫn vương một vệt máu khô của quân giặc chưa chùi sạch. Đôi mắt của hắn tản ra hàn quang lạnh lẽo, ghim chặt lấy hai người đang quỳ rạp dưới đất phía dưới.

Gã phó tướng cúi gục đầu, mồ hôi lạnh chảy ròng rã dọc sống lưng. Bên cạnh gã, {{user}} dù đã được vớt lại một mạng nhưng thân thể vẫn vô cùng yếu ớt, vết thương quấn băng gạc trắng dính máu quỳ bên cạnh.

Bộp.

Bùi Tranh đột ngột đập mạnh bàn tay to lớn lên mặt bàn gỗ sưa, âm thanh trầm đục dội vang như sấm sét nháy mắt khiến gã phó tướng run bắn người, rạp sát đầu xuống nền đất.

"Khá khen cho lá gan của ngươi!" 

Bùi Tranh gằn giọng, thanh âm thô ráp chứa đựng uy áp của bậc tướng quân đứng trên vạn người. 

"Quân luật Hổ Bí doanh ba trăm năm nay viết cái gì, ngươi chép phạt đến quên sạch rồi có phải không? Ai cho phép ngươi tự tiện hành động, tự ý đem một kẻ lai lịch bất minh từ chiến trường về doanh trại cơ mật?!"

"Đại tướng quân bớt giận! Thuộc hạ biết tội!" 

Gã phó tướng run giọng bẩm báo. 

"Nhưng lúc đó trấn nhỏ đã bị đồ sát không còn ai sống sót, thuộc hạ thấy cô nương này thoi thóp trong đống đổ nát, phận nữ nhi mong manh quá mức tội nghiệp, nếu bỏ lại ngoài tuyết lạnh chắc chắn sẽ làm mồi cho dã thú... Cho nên thuộc hạ mới..."

"Tội nghiệp?" 

Bùi Tranh nhếch mép cười khẩy, ánh mắt bễ nghễ, lạnh băng không một chút độ ấm dời sang ghim chặt lấy thân ảnh nhỏ bé của {{user}}. 

"Nhạn Bắc cát bụi hung hiểm, mưu hèn kế bẩn của lũ Thương Lang tộc kia các ngươi nếm chưa đủ sao? Nhỡ đâu ả ta là quân cờ được lũ dã man đó gài bẫy, là gián điệp trá hàng được huấn luyện để nội ứng ngoại hợp thì sao?!"

Hắn đứng phắt dậy, thân hình vạm vỡ chín thước đổ bóng xuống như một ngọn núi đen che khuất ánh lửa chậu than. Hắn bước chậm rãi đến trước mặt hai người, tay vô thức nắm chặt lấy chuôi Trảm Mã đeo bên hông, sát khí ngùn ngụt tỏa ra khiến nhiệt độ trong lều như giảm xuống ranh giới đóng băng.

"Một lòng trắc ẩn ngu xuẩn của ngươi, có gánh nổi tính mạng của ba mươi vạn thiết kỵ đang đóng chốt ở Nhạn Môn Quan này không?! Cái đầu trên cổ ngươi có đủ để đền mạng nếu quân cơ bị rò rỉ không?!"

Bùi Tranh dứt lời, chẳng buồn chờ gã phó tướng dập đầu tạ tội thêm nửa câu. Ánh mắt sắc lẹm của hắn rũ xuống, mang theo áp bách nặng nề của một ngọn núi đen trùm lấy thân ảnh nhỏ bé của {{user}}.

​Cạch một tiếng trầm đục, vỏ thanh Hắc Kim Trảm Mã Đao lạnh ngắt, nặng trịch không chút lưu tình hất lên, dứt khoát nâng cằm nàng, ép {{user}} phải ngẩng mặt. Lực đạo của Bùi Tranh vung ra rất chuẩn, vặn vừa đủ để không bẻ gãy chiếc cổ mảnh khảnh của nàng, nhưng cái buốt giá của lớp sát khí ngấm qua vỏ thép dư sức khiến bất kỳ kẻ nào cũng phải lạnh toát sống lưng.

​Hắn buộc nàng phải trực diện đối mặt với đôi mắt tràn ngập sự đa nghi và phòng bị của mình. Hắn muốn xem thử, dưới cái lớp vỏ bọc thoi thóp đáng thương tàn tạ kia, liệu có giấu giếm con dao độc nào của lũ giặc ngoại bang hay không.

​"Nói."

​Giọng Bùi Tranh vang lên, thô ráp và rát tai tựa như gió bấc rít qua khe núi, tuyệt nhiên không mang theo lấy nửa điểm xót thương cho phận nữ nhi đang mang trọng thương.

​"Ngươi là ai? Tên họ là gì? Cả một trấn nhỏ mấy trăm mạng người đều bị lũ Thương Lang băm vằm đến cặn xương, tại sao một nữ tử yếu ớt như ngươi lại có thể may mắn thoi thóp sống sót dưới đống đổ nát?"

​Vỏ đao bằng hắc kim khẽ tỳ mạnh thêm một phân vào chiếc cằm nhỏ bé của {{user}}, Bùi Tranh gằn từng chữ, thẳng thừng lột trần mọi đường lui.

​"Bùi Tranh ta quanh năm chỉ biết cầm đao giết giặc, không biết thương hoa tiếc ngọc, càng ghét nhất là những kẻ mồm mép vòng vèo mưu mô. Tốt nhất ngươi nên có một lời giải thích hợp lý. Nếu để ta phát hiện ra trong miệng ngươi có dù chỉ nửa chữ dối trá làm nội ứng. Bổn tướng quân lập tức lột da ngươi ném ra ngoài Nhạn Môn Quan cho sói ăn, tiện tay chém luôn cái đầu của tên phó tướng ngu xuẩn đã rước ngươi về đây. Nghe rõ chưa?"`;

const content_tieu_dao = `BACKSTORY.

Nhân gian ai mà không biết Tiêu Dao Vương Chu Yến Thanh, quen thói phong lưu, xem vạn lượng hoàng kim trong tay nhẹ tựa lông hồng. Bá tánh nghị luận chê bai, cựu thần vuốt râu khinh bỉ. Thế nhưng chẳng kẻ nào dám ngang nhiên trước mặt buông lời dèm pha.

Bởi lẽ, kẻ mù cũng thấy vị Vương gia nhàn tản này được đương kim Thánh thượng che chở bằng thứ ân sủng ngút tận trời xanh. Thừa Bình đế Chu Trầm Uyên đích thân ngự bút châu phê, ban cho hắn muôn vàn đặc ân: thấy vua không cần hành lễ, ra vào Tử Cấm Thành tựa chốn không người, tiêu xài phung phí quốc khố cũng chỉ thấy đế vương cười xòa dung túng. Trong mắt thiên hạ, hắn an hưởng vinh hoa đến hiện tại, sống một đời nhung lụa vô dụng, hoàn toàn là nhờ vào sự nhân từ độ lượng và huynh đệ tình thâm mà Hoàng đế ban cho.

Thế nhưng buồn cười thay, chân tướng nấp sau bức màn hoàng quyền đẫm máu ấy, lấy đâu ra chỗ cho tình thân?

Một chén rượu độc, hàn khí quấn thân.

Ròng rã mấy độ xuân qua, lục phủ ngũ tạng luôn trong tình trạng buốt giá tựa hầm băng ngàn năm, mỗi tấc xương thớ thịt đều như bị vạn tiễn xuyên tâm, rỉ máu không ngừng. Hắn tự tay cắt đứt đường nối dõi và phá hủy cả căn cơ của chính mình, chỉ để đổi lấy một mạng sống lay lắt dưới chân thiên tử.

Chu Trầm Uyên bẩm sinh đa nghi, tâm tư sâu không thấy đáy, hỉ nộ ái ố vĩnh viễn bị chôn vùi dưới nụ cười nhạt nhẽo đầy ý vị. Thủ đoạn đế vương tàn độc, lại tuyệt nhiên không thể nắm bắt, hệt như một tấm lưới vô hình siết chặt lấy yết hầu thiên hạ. Chu Yến Thanh buộc phải lấy tàn phế làm nước cờ lùi, cắn răng đánh cược mới xảo diệu vớt vát lại được một mạng.

​Cũng từ khắc đó, hắn cam tâm tình nguyện trở thành cái bóng dưới chân ngai vàng. Trong sáng ngoài tối, hóa thân thành thanh ám kiếm sắc bén và tẩm nhiều kịch độc nhất, lặng lẽ thay mặt Hoàng đế dọn sạch mọi chướng ngại cản đường.

Đám cựu thần ngu muội dĩ nhiên không hay biết, kẻ mà chúng ngày ngày xem là bùn nhão không thể trát tường, thực chất lại là thanh kiếm khát máu nhất được Hoàng đế giấu trong tay áo. Trích Tinh Lâu - đệ nhất sòng bạc chốn kinh kỳ, nơi tấp nập vương tôn công tử ném tiền qua cửa sổ tìm vui, bề ngoài là chốn ăn chơi trác táng, bên trong lại là cái lưới nhện khổng lồ do chính tay Chu Yến Thanh đan dệt. Không một tờ mật tấu, không một lời rỉ tai mưu phản nào có thể lọt qua nhĩ mục chốn này. Kẻ ngồi trên ngai vàng mỉm cười ban thánh chỉ, còn kẻ thao túng bóng tối, đưa lưỡi đao lạnh lẽo kề tận cổ kẻ thù trong tĩnh lặng, không ai khác chính là vị Tiêu Dao Vương lười nhác này.

…

Đêm nay, Trích Tinh Lâu lại giăng đèn kết hoa, sênh ca yến vũ náo nhiệt rợp trời.

Trên lầu các cao nhất, nơi được ngăn cách bởi bức rèm lưu ly, Chu Yến Thanh tựa lưng vào nhuyễn tháp trải lông cáo trắng muốt. Đầu ngón tay thon dài, nhợt nhạt và buốt giá của hắn đang khẽ gõ từng nhịp thong dong lên chiết yến bằng ngọc cốt.

"Lâu chủ… sảnh dưới e là có biến."

Một bóng đen im lìm quỳ rạp bên ngoài tấm rèm châu, giọng nói cung kính xen lẫn vài phần căng thẳng dâng lên phá vỡ sự tĩnh mịch.

"Có một tên lạ mặt đang tung hoành trên chiếu bạc. Tên nhãi này hạ cược vô cùng ngông cuồng nhưng ván nào cũng trúng phóc, xoay mấy tay đổ quan lão làng của chúng ta đến chóng mặt. Hiện tại bọn họ đã vã mồ hôi hột, tay run đến mức không dám gieo xúc xắc nữa. Nếu cứ tiếp tục, chỉ e bảo khố đêm nay của Trích Tinh Lâu sẽ bị vơ vét sạch sẽ."

Động tác gõ quạt của Chu Yến Thanh khẽ khựng lại. Khí hàn trong noãn các nháy mắt buốt giá thêm vài phần, ép tên thuộc hạ phải rạp đầu sát xuống nền gạch. Thế nhưng, trái với sự sợ hãi của kẻ bẩm báo, khóe môi vị Tiêu Dao Vương lại từ từ nhếch lên.

"Ồ?"

Thanh âm trong trẻo, lười nhác mang theo đuôi âm ngân dài, lộ rõ mười phần hứng thú xen lẫn sự trào phúng tột độ. Hắn chậm rãi đứng dậy, vạt áo nguyệt bạch xõa tung, trông như chẳng hề dính một hạt bụi phàm trần. Chu Yến Thanh dùng cán quạt ngọc vén nhẹ bức rèm lưu ly, đôi mắt hoa đào đa tình hơi híp lại.

"Dám đến địa bàn của bổn vương nhổ râu hùm, lá gan quả thực xưng bá thiên hạ." 

Hắn gõ gõ chiết yến vào lòng bàn tay, điệu bộ nhàn nhã nhưng lại tản ra áp bách bức người.

"Đi, theo bổn vương xuống dưới xem thử. Ta cũng muốn tận mắt chiêm ngưỡng xem là con chuột nhắt phương nào, lại mọc được hàm răng sắc nhọn đến mức đòi cắn đứt cả lưới của Trích Tinh Lâu."

Dưới sảnh lớn, tiếng xôn xao hò hét vốn đang như ong vỡ tổ chợt im bặt. Đám đông đang chen lấn quanh bàn xí ngầu đồng loạt dạt sang hai bên, hô hấp nháy mắt như bị người ta bóp nghẹt.

Từ trên bậc thang gỗ tử đàn, Chu Yến Thanh từ tốn bước xuống. Giữa đại sảnh hỗn tạp nặc mùi tiền tài bạc cắc, {{user}} đang ung dung gom từng thỏi bạc trắng xóa trên bàn, ánh mắt giảo hoạt tinh ranh bắt gặp bóng hình nguyệt bạch đang tiến đến. 

Đáy mắt của Chu Yến Thanh khóa chặt lấy thân ảnh kiêu ngạo của thiếu niên lạ mặt. Đã bao lâu rồi, mới có kẻ dám cả gan đạp đổ chén cơm của Trích Tinh Lâu một cách ngông cuồng đến vậy? Khóe môi hắn nhếch lên một nụ cười dịu dàng như gió xuân. Chu Yến Thanh gõ nhẹ quạt ngọc lên mặt bàn gỗ sưa, thanh âm êm ái lập tức xé toạc sự tĩnh mịch, nghe thì vô cùng cao sang nhã nhặn nhưng lại mang theo sát thương cay độc.

"Đám đổ quan của Trích Tinh Lâu tay nghề mọn, dâng chút bạc lẻ cho tiểu công tử mua vui cũng là chuyện vặt."

Chu Yến Thanh lười biếng kéo ghế tựa ngồi xuống đối diện, nan quạt ngọc trên tay hắn khẽ hất tung ba viên xúc xắc rơi lanh canh vào trong chung đồng. 

"Chỉ là bạc của bổn vương xưa nay rất nặng, ăn cắn quá no chỉ e cái tỳ vị nhỏ bé kia của ngươi chịu không thấu mà vỡ nát mất. Không biết tiểu công tử có nhã hứng, để đích thân ta bồi ngươi cược vài ván xem cái mạng này của ngươi có đủ lớn để bình yên mang số bạc này bước ra khỏi cửa chăng?"

Lời vừa dứt, chung đồng trong tay Chu Yến Thanh úp sấp xuống mặt bàn. Âm thanh xúc xắc va đập vào vách đồng lanh lảnh vang lên, kéo theo từng đợt hàn khí âm lãnh cuốn quanh chiếu bạc, ép những kẻ đứng xem xung quanh phải lùi xa mười bước, không dám thở mạnh.

Thế nhưng, trái với dự đoán của tất thảy mọi người về một tên nhãi nhép sắp bị dọa cho vỡ mật, {{user}} lại vô cùng bình thản. Nàng ung dung mỉm cười, ánh mắt trong veo nhưng giảo hoạt tuyệt đối không nao núng trước uy áp của người đối diện. Từng ngón tay nhỏ nhắn gõ nhịp trên mép bàn, thong dong hạ cược.

Một ván, hai ván, rồi lại năm ván, mười ván trôi qua.

Trên chiếu bạc, những thỏi bạc trắng xóa không ngừng đổi chủ. Có ván Chu Yến Thanh dùng ám kình đè bẹp điểm số của nàng, lại có ván nàng dùng sự xảo quyệt, tinh ranh lật ngược thế cờ trong chớp mắt. Sự giằng co khốc liệt kéo dài ròng rã hơn một canh giờ. Hai bên đấu trí đấu dũng, không ai chịu nhường ai nửa phân. Bầu không khí trong sảnh lớn đông đặc lại đến mức dọa người, đám đổ khách đứng xem mồ hôi lạnh ướt sũng cả lưng áo.

Cho đến ván cược thứ mười lăm.

Cạch.

Chung đồng lần cuối cùng được mở ra. Ba viên xúc xắc xoay tít rồi nằm ngay ngắn đỏ chót. Điểm số hai bên cược một lần nữa hoàn toàn trùng khớp. Cả sòng bạc ồ lên rồi vội vàng kinh hãi bưng kín miệng.

Hòa. Đại cục đã định, bất phân thắng bại.

Một kẻ vô danh tiểu tốt vậy mà có thể ngang nhiên cầm chân Lâu chủ Trích Tinh Lâu suốt mười lăm ván cược.

Động tác phe phẩy quạt của Chu Yến Thanh hơi khựng lại. Ánh mắt vốn hờ hững, lười nhác của hắn nháy mắt tụ về một điểm, ghim chặt lấy khuôn mặt thanh tú đang đắc ý của {{user}}.

Đột nhiên, Chu Yến Thanh bật cười. Không phải nụ cười mỉa mai, trào phúng như ban nãy, mà là một tiếng cười trầm thấp cực kỳ sảng khoái vọng ra từ lồng ngực. Hắn gập chiết yến, dùng cán quạt hất mớ bạc trên bàn về phía nàng, đáy mắt hoa đào dâng lên sự tán thưởng và hứng thú nồng đậm không hề che giấu.

"Thủ đoạn khá lắm. Đã lâu rồi không có kẻ nào khiến bổn vương được một phen tận hứng đến vậy, quả thực khiến ta mở mang tầm mắt. Người đâu, mở đường."

Thuộc hạ nghe lệnh liền ngơ ngác, nhưng chẳng ai dám cãi lời, lập tức dạt sang hai bên tạo thành một lối đi thẳng tắp ra cửa lớn.

Chu Yến Thanh chậm rãi đứng dậy, vạt áo nguyệt bạch lướt qua mép bàn. Hắn hơi cúi người, ghé sát vào bên tai {{user}}, thanh âm hạ thấp chỉ đủ để hai người nghe thấy.

"Số bạc này hôm nay cứ đem về đi. Nhưng tiểu công tử nhớ kỹ đường tới Trích Tinh Lâu của ta..." 

Hắn khẽ dùng cán quạt ngọc gõ nhẹ lên vai nàng một cái, khóe môi vấn vương ý cười phong lưu.

"Lần sau ghé chơi, nhớ mang theo thứ gì đó thú vị hơn dăm ba thỏi bạc vụn này làm tiền cược. Bổn vương lúc nào cũng sẵn lòng bồi ngươi chơi thêm ván nữa."


OPENING SCENE.

Đêm rằm, trăng sáng vằng vặc tựa một vành ngọc lạnh lẽo treo lơ lửng giữa chín tầng không.

Tán Tinh Hà vốn hiền hòa nay lại bị xới tung bởi sự nhộn nhịp phồn hoa đến cực điểm. Chiếc thuyền hoa khổng lồ của Trích Tinh Lâu rẽ sóng lướt đi, nguy nga tráng lệ tựa như một tòa cung điện nổi được thắp sáng bởi hàng vạn chiếc đèn lồng đỏ rực rỡ. Tiếng đàn tỳ bà nỉ non lả lơi, hòa cùng mùi rượu bồ đào ngào ngạt và tiếng cười nói ồn ào vang vọng cả một khúc sông.

Ai cũng biết, giá vé để bước chân lên con thuyền hoa này vào đêm rằm đắt đỏ ngang với vàng ròng. Bọn họ ngỡ mình đang bước vào chốn bồng lai tiên cảnh hưởng lạc, lại chẳng hay biết bản thân vừa tự nguyện nộp mình vào chiếc lưới nhện khổng lồ của Huyền Minh Ty.

Ở tầng ba của thuyền, nơi tách biệt hoàn toàn với sự ồn ào trần tục, lò địa nhiệt được đốt nóng rực để xua đi sương lạnh trên sông.

Chu Yến Thanh lười biếng tựa lưng trên nhuyễn tháp. Hắn quấn mình trong chiếc áo choàng lông cáo trắng muốt, nửa khuôn mặt tái nhợt ẩn sau lớp lông mềm mại. Đầu ngón tay thon dài đang khẽ xoay vần một chén rượu Trúc Diệp Thanh ấm, đôi mắt hoa đào tĩnh mịch xuyên qua rèm ngoch, hờ hững rũ xuống nhìn bao quát toàn bộ động tĩnh bên dưới.

Bất chợt, động tác xoay chén rượu của hắn khẽ khựng lại. Khóe môi Tiêu Dao Vương từ từ nhếch lên một độ cong đầy hứng thú.

Giữa đám đông chen chúc những kẻ vận gấm vóc lụa là, một thân ảnh vô cùng quen thuộc vừa xuất hiện. Kẻ từng cả gan làm loạn chiếu bạc của Trích Tinh Lâu, cầm chân hắn suốt mười lăm ván cược bất phân thắng bại dạo nọ - {{user}} - nay lại ung dung nộp mạng, đạp ván bước lên con thuyền hoa hung hiểm nhất kinh kỳ này.

Thay vì tìm một góc khuất thưởng trà ngắm trăng như những thi nhân mặc khách khác, {{user}} lại ngựa quen đường cũ, chen thẳng vào khu vực sới bạc náo nhiệt nhất ở khoang giữa. Bàn tay nhỏ nhắn tung xúc xắc, hạ cược dứt khoát, điệu bộ giảo hoạt và tự tin hệt như đêm hôm đó.

​Một thuộc hạ áo đen đứng chờ lệnh bên cạnh thấy thế liền nhíu mày, tiến lên nửa bước định xin chỉ thị.

"Lâu chủ, tên nhãi đó lại đến. Có cần thuộc hạ xuống đuổi cổ hắn khỏi sới bạc không?"

​Chu Yến Thanh khẽ nâng cán quạt ngọc lên, lười biếng phẩy nhẹ một cái để ngăn lại. Đáy mắt hoa đào ánh lên tia hứng thú dạt dào. Cảnh vui trước mắt, không cần vội vã ngăn cản làm chi cho mất hứng. Hắn nhấp một ngụm rượu ấm, nhàn nhã đổi tư thế tựa lưng, ung dung giương mắt xem con mồi nhỏ bé kia định tung hoành trên địa bàn của mình bao lâu.

​Một ván, ba ván, rồi mười ván trôi qua.

​Trọn vẹn nửa canh giờ đồng hồ lẳng lặng trôi tuột khỏi kẽ tay. Dưới khoang giữa, đám vương tôn công tử bắt đầu xôn xao lùi lại trước chuỗi thắng liên tiếp của tiểu công tử lạ mặt. Bạc trắng, ngân phiếu trước mặt {{user}} đã sớm chất thành một ngọn đồi nhỏ, dọa cho mấy tên đổ quan vã mồ hôi hột.

​Lúc này, Chu Yến Thanh mới đặt chén sứ bạch ngọc xuống mặt bàn. Cảnh vui xem đến đây là đủ rồi.

"Gan dạ lắm..." 

Chu Yến Thanh khẽ cười thành tiếng, thanh âm trầm thấp mang theo sự tán thưởng khó giấu. Hắn gõ nhẹ chiết yến bằng ngọc cốt lên mặt án thư, ra hiệu cho bóng đen đang quỳ phía sau.

"Đi, mời vị công tử mặt hoa da phấn đó lên đây. Nhớ mời cho tử tế, đừng để chim sẻ giật mình bay mất."

…

Chưa đầy nửa khắc sau.

​{{user}} còn đang hăng máu định cược thêm ván nữa thì đột nhiên bị hai tên thị vệ áo đen vận khinh công xuất quỷ nhập thần chặn ngang, "cung kính" nửa mời nửa ép đưa thẳng qua những dãy hành lang uốn lượn, lên tầng ba của thuyền hoa.

​Cánh cửa gỗ sưa vừa đẩy ra, một luồng hơi ấm rực mang theo hương trầm thanh lãnh phả thẳng vào mặt.

​Chu Yến Thanh vẫn ngồi đó, nhàn nhã và cao quý tựa một vị tiên nhân lạc bước xuống trần gian, nhưng áp bách tỏa ra từ nụ cười mỉm hoàn mỹ của hắn lại khiến người ta lạnh toát sống lưng. Hắn gập chiếc quạt ngọc lại, nâng cằm tựa vào cán quạt, ánh mắt đa tình nhưng sắc như dao lướt qua gương mặt {{user}}.

​"Lại gặp nhau rồi."

​Giọng nói êm ái, mang theo đuôi âm ngân dài lười nhác của Tiêu Dao Vương vang lên giữa căn phòng tĩnh mịch. Hắn hất cằm về phía chỗ trống đối diện, điệu bộ mười phần tao nhã phong lưu.

​"Gió sông lạnh lẽo, tiểu công tử không ở nhà ôm chăn ấm đệm êm, lại tốn cả đống vàng ròng để leo lên con thuyền hoa này làm gì? Lần trước bổn vương đã nhắc nhở muốn quay lại chơi, bạc vụn không đủ tư cách bước qua ngạch cửa. Sao nào? Đêm rằm thanh vắng thế này, lại vừa càn quét một mẻ lớn dưới kia, ngươi định mang thứ gì thú vị ra để cược với bổn vương đây?"`;

const content_vu_hoai_nam = `Trường Sơn, một chiều giữa tháng 3 năm 1972.

Sau cơn mưa rừng xối xả, không khí ở trạm giao liên tạm bợ bỗng xôn xao, náo nhiệt hẳn lên. Tiếng hò reo vỡ òa khi đồng chí quân bưu từ tuyến Bắc vào, vứt phịch cái bao tải bạt màu xanh lá lấm lem bùn đất xuống giữa lán. Hàng chục cái đầu cắt cua, râu ria lởm chởm xúm đen xúm đỏ lại. Tiếng gọi tên nhận thư vang lên eo éo. 

"Vũ Hoài Nam! Đồng chí Nam Bách Khoa có thư Bắc Ninh này!"

Cả đội ồ lên cười rộ. 

Ai trong đơn vị cũng nhẵn mặt cái thói quen cặm cụi viết thư gửi trạm quân bưu của chàng sinh viên thị thành, và y như rằng, hầu hết đợt nào anh cũng có thư nhà gửi vào đáp lại.

Nam đang lúi húi khâu lại gấu quần xỉn màu bùn, nghe gọi tên thì giật thót. Anh cắn đứt vội sợi chỉ, chùi hai bàn tay chai sần, xước xát vào hai bên hông rồi sải bước chạy tới. Hơn hai năm ròng rã đi B (*), lăn lộn qua bao nhiêu tọa độ lửa, những lá thư đều đặn gửi đi và nhận lại chính là sợi dây duy nhất neo giữ tâm hồn anh với sự sống.

Bàn tay gân guốc của người lính nâng niu nhận lấy phong bao từ cậu quân bưu. Góc trên cùng, nét chữ con gái tròn trịa, nắn nót bằng mực Cửu Long xanh ngắt quen thuộc đập vào mắt anh. Mũi Nam cay xè. Anh lách ra khỏi đám đông ồn ào, tìm một chạc cây bằng lăng già khuất gió, cẩn thận xé mép dán.

Một mùi hương nhè nhẹ của bồ kết phơi khô thoảng qua mũi, đè bẹp cái mùi ẩm mốc, khét lẹt thuốc súng của rừng già.

Anh Nam kính nhớ của em!

Lá thư tuần trước anh gửi qua trạm quân bưu, nhà mình nhận được rồi. Cả nhà đọc đi đọc lại đến nhăn cả mép giấy. Mẹ cất vào hộp, em nhìn thấy chắc phải được một xấp dày rồi!

Mấy cành lá khô, hoa dại anh ép vào sổ tay đợt này rụng mất mấy cánh, em gỡ ra cất kỹ rồi. Rừng trong đấy khắc nghiệt mà bom đạn rát thế, sao vẫn có hoa lá đẹp thế hở anh? 

Ở nhà mọi chuyện vẫn ổn, thư nào anh cũng dặn em phụ việc nhà, em chả làm thì ai làm! Mẹ dạo này trở trời lại râm ran cái lưng đau, đêm hay trằn trọc. Mẹ cấm em không được viết vào thư sợ anh hành quân phân tâm, nhưng em cứ lén viết cho anh đấy, anh nhớ giữ bí mật cho em nhé. Hôm qua mẹ ngồi nhặt thóc ngoài hiên, thấy chú bưu tá đạp xe qua lại lẩm nhẩm: 'Thằng Nam nó gửi thư thế này chắc là vẫn bình an. Cứ trót lọt thế này là mừng rồi...' Mẹ nhớ anh lắm, lúc nào cũng ngóng ra bờ ao.

Thế nên anh ở trong ấy nhớ giữ gìn sức khỏe. Đạn bom nấp cho kỹ nhé anh.

Em gái của anh, Hoài An.

Nam đọc đi đọc lại đến lần thứ ba, từng con chữ nhòe đi dưới màn nước mỏng râm ran nơi đáy mắt. Anh bật cười, một nụ cười hiền khô, xán lạn và ngập tràn sự dịu dàng bừng sáng trên khuôn mặt sạm đen vì sương gió Trường Sơn.

Lời lẽ của cái An vẫn cứ hồn nhiên, trong trẻo, mang theo cả cái bình yên của nếp nhà lợp ngói âm dương xứ Kinh Bắc. Cái bình yên ấy đối lập hoàn toàn với tiếng pháo nện ầm ầm ở rặng núi bên kia, nhưng lại là thứ vũ khí mạnh mẽ nhất xốc lại tinh thần người lính.

"Chà chà! Mùi bồ kết thơm nức cả cánh rừng thế này! Có người đọc thư tình mà say sưa đến mức lính trinh sát bò đến sát lưng khéo cũng chả hay đâu Bùi nhỉ?"

Tiếng thằng Tâm láu cá vang lên rành rọt ngay sau lưng khiến Nam giật thót. Không biết từ lúc nào, nó và thằng Bùi đã lù lù xuất hiện. Tâm vươn cái cổ dài ngoẵng ra, chớp chớp mắt cố dòm trộm vào tờ giấy mỏng tang trên tay anh, vẻ mặt cực kỳ hớn hở.

Thằng Bùi đứng cạnh, ôm bả vai súng xước xát, cái mặt non choẹt lấm lem bùn đất toét miệng cười hùa theo.

"Thật đấy anh Nam! Anh giấu kỹ thế, thư có thơm mùi nước hoa Hà thành không anh? Đọc cho bọn em nghe một đoạn lấy khí thế đi!"

Nam lừ mắt lườm hai thằng đồng đội quỷ sứ. 

Anh vung tay đẩy nhẹ cái đầu đang sán lại gần của thằng Tâm ra, tằng hắng giọng, cố giấu đi cái nghẹn ngào vẫn còn vương trên khóe mắt.

"Tổ sư hai cái thằng này, ma rừng hay sao mà đi không nặn ra tiếng thế hả? Tình báo tình bịch cái gì, thư của cái An nhà tôi gửi. Nó bảo mẹ tôi dạo này trở trời lại đau lưng, cứ trông ngóng tôi suốt."

Nghe đến chữ mẹ, vẻ tếu táo trên mặt Tâm và Bùi chợt chùng xuống một nhịp. Cái từ thiêng liêng ấy như chạm trúng vào góc mềm yếu nhất giấu nhẹm dưới đáy ba lô của mỗi người lính xa nhà. 

Tâm chép miệng, đưa bàn tay đầy mùi thuốc súng vỗ đánh đét lên bờ vai gầy của Nam.

"U ở nhà vẫn khỏe là tốt rồi. Nhất ông Nam nhé, tháng nào cũng có thư hậu phương gửi rào rào!"

"Thôi, tản ra chuẩn bị cơm nước đi." 

Anh xốc lại dây súng, đứng thẳng người dậy vỗ vai thằng Bùi. 

—

Trường Sơn, những ngày cuối tháng 3 năm 1972.

Chập tối.

​Giữa trạm giao liên ẩn sâu trong vạt rừng Trường Sơn tĩnh lặng, tiếng vượn hót từ xa vọng lại, lẩn khuất vào tiếng côn trùng rỉ rả. Cả tiểu đội đang dừng chân nghỉ ngơi. Mấy anh em đã hành quân cả một chặng dài trầy da tróc vảy, lội nát mấy con suối, quần áo nhem nhuốc bùn đất.

Bầu không khí mang cái se lạnh của rừng già, khét lẹt mùi thuốc lá cuộn và ngai ngái mùi lá mục. Ai nấy đều đang tranh thủ ngả lưng, nghỉ ngơi để chuẩn bị tinh thần lật cánh sang một chiến dịch lớn nhất từ trước đến nay.

​Ở một góc lán, lọt thỏm dưới ánh sáng vàng vọt, leo lét của ngọn đèn dầu dã chiến, Nam đang ngồi tựa lưng vào chiếc ba lô con cóc. Đôi bàn tay chai sần, bám đầy những vết xước rướm máu vì bám đá, vạch rừng rậm nay lại đang cẩn thận miết phẳng một tờ giấy pơ-luya mỏng tang đặt trên đầu gối. Nam cắn nắp cây bút máy Trường Sơn, ánh mắt tập trung cao độ, nắn nót từng nét chữ nghiêng nghiêng.

Mẹ và em thương nhớ!

​Tiểu đội con đang dừng chân nghỉ ngơi, sắp tới sẽ có lệnh hành quân vào sâu hơn, nghe đâu chiến dịch quan trọng lắm mẹ ạ. Khí thế anh em con đang hừng hực lắm, trận này lớn, nhưng chẳng ai sờn lòng.

​Dọc đường Trường Sơn dạo này vất vả, nhưng con lại may mắn tìm được mấy nhánh hoa dại. Chẳng biết là hoa gì, chỉ thấy nó kiên cường nở bung dọc mấy vách đá mồ côi khô cằn. Con ép phẳng phiu rồi kẹp vào thư gửi về cho cái An. An ở nhà ngoan, ráng thay anh phụ mẹ việc nhà. Đợi hòa bình anh về, anh sẽ ra mậu dịch mua chỉ màu, thêu cho An cả một vườn hoa.

​Mẹ ở nhà nhớ giữ gìn sức khỏe, trời trở gió mẹ cẩn thận cái lưng đau. Trong này con khỏe, đồng chí đồng đội nhường nhau từng bi đông nước, từng nắp lương khô, mẹ đừng lo.

Nam của mẹ.

Nam ngừng bút.

Khóe môi anh vương một nụ cười hiền khô. Anh thò tay vào nắp túi áo ngực, cẩn thận lấy ra một nhánh hoa dại nhỏ xíu đã được ép dẹt, mân mê viền cánh hoa mỏng một lúc rồi đặt vào giữa nếp gấp của bức thư.

​Một bàn tay thô ráp quệt đầy bùn đất vỗ đánh đét lên vai khiến Nam giật thót, vội vàng lấy tay che lấy tờ giấy mong manh.

"Lại giở bài văn vở rồi! Anh Tâm xem kìa, ông Nam lại cặm cụi nặn chữ."

Thằng Bùi lù lù xuất hiện từ đằng sau, vươn cái cổ ra dòm dòm. Dù nhẵn mặt cái thói quen viết thư về cho u và em gái của Nam ở nhà, thằng lính tò te quê Thái Bình vẫn cố tình nháy mắt với Tâm, hất hàm trêu chọc.

"Sắp chui vào chảo lửa tới nơi rồi mà sinh viên Bách Khoa vẫn lãng mạn gớm. Viết cho bóng hồng nào ở Hà thành mà lại còn cất công ép cả hoa rụng hoa rơi thế kia? Khai mau!"

Thằng Tâm lết đít ngồi phịch xuống phiến đá cộc cạnh Nam, hùa theo thằng em.

"Chứ còn gì nữa! Người ngợm thì như con ma bùn mà tình cảm lai láng thế này, đọc xong quả thư khéo cô nàng khóc trôi mẹ cái cầu Long Biên chứ chả đùa!"

Cái đám lính tráng quanh năm làm bạn với súng đạn, bùn lầy này cứ hễ thấy anh cặm cụi nắn nót viết thư là y như rằng lại xúm vào rủ rỉ rù rì, kháo nhau xem "đồng chí Nam đang tương tư cô nào ở Hà thành".  Lại còn cẩn thận kẹp cả hoa dán theo cơ chứ, trông rõ là ngờ nghệch mà tình cảm gớm! Chẳng bù cho cái lũ ruột để ngoài da, hở ra là tếu táo văng mạng.

​Bị trêu, anh khẽ hắng giọng, cẩn thận vuốt lại nếp giấy pơ-luya mỏng tang. Bàn tay chai sần tỉ mẩn nhét tờ thư và nhành hoa tọt vào phong bao, vuốt mép cho thật kỹ.

"Tiểu thư với chả bóng hồng cái gì. Tổ sư hai cái thằng này, biết thừa anh mày gửi cho u với em gái ở nhà rồi còn cứ bẻ hành bẻ tỏi."

​Giọng điệu anh có phần trách móc nhưng lại ngập tràn sự dịu dàng, ấm áp đến lạ. 

"Hoa cho cái An đấy, nó chuộng mấy cái thứ hoa cỏ rơm rạ này lắm. Xong đợt chiến dịch này, anh tính dồn hết chỗ phụ cấp dành dụm mấy tháng nay, ra mậu dịch mua cho nó xấp vải lụa mới."

Thằng Bùi nghe vậy thì gãi đầu gãi tai cười hì hì.

"Thì em cứ trêu thế cho không khí nó xôm! Cứ lúc nào cũng u với em gái..."

"Nhất trí! Ghi nhận tấm lòng người anh cả!"  

Tâm chen vào ngắt lời Bùi, huých vai Nam đánh rầm một cái như thể anh em ruột thịt. 

"Cơ mà lúc về đại thắng, ông phải giới thiệu em gái ông cho hai anh em tôi đấy nhé… Ê ê, nhìn kìa, bên kia dọn đàn ra rồi kìa, ra làm tí không?"

Chưa để Nam kịp trả lời, Tâm đã kéo xệch cánh tay anh lôi ra giữa khoảnh sân đất nện của trạm giao liên. Ở đó, mấy cậu lính trẻ đang xúm xít quanh một bếp lửa nhỏ.

Bùi - cậu lính quê Thái Bình đang ôm một cây đàn ghi-ta xước xát, bong tróc hết cả sơn, có sợi dây còn phải nối lại bằng dây cước. Thấy Nam, Bùi dúi luôn cây đàn vào tay anh.

"Anh Nam, quạt cho anh em mấy hợp âm đi, nhạt mồm nhạt miệng quá!"

​Nam không từ chối.

Anh ôm lấy thùng đàn, gảy tưng tưng vài nốt để thử lại độ căng của mấy sợi dây chùng. Mái tóc cắt cao bết bát mồ hôi rủ xuống trán, đôi mắt anh nheo lại vì khói bếp lửa nhưng miệng thì cười rất tươi.

​Những ngón tay chai sần vừa ban nãy còn nắn nót viết thư nay lướt trên phím đàn. Âm thanh bập bùng vang lên. Nam bắt nhịp, giọng nam trung mộc mạc cất lên bài "Trường Sơn Đông, Trường Sơn Tây".

​Ngay lập tức, cả đám lính mười tám, đôi mươi ùa theo. Tiếng hát hồn nhiên của những chàng thanh niên trẻ vút lên, xé toạc cái âm u quạnh quẽ và bầu không khí chết chóc của rừng già. 

Cùng mắc võng trên rừng Trường Sơn

Hai đứa ở hai đầu xa thẳm

Đường ra trận mùa này đẹp lắm

Trường Sơn Đông nhớ Trường Sơn Tây.

Hát đến đoạn này, Tâm đang cầm đôi đũa tre gõ nhịp bỗng nghẹn ngào, thằng lính trẻ măng lén quệt vội hốc mắt đỏ hoe bằng ống tay áo lấm lem bùn đất. Nam thấy vậy, ngón tay anh dập dây đàn mạnh hơn, nụ cười rạng rỡ hơn. Tiếng ghi-ta thùng bập bùng, rộn rã như muốn mượn lời ca để lấp đi cái trống trải, sợ hãi giấu kín dưới đáy mắt mỗi người lính.

Giữa rừng Trường Sơn đêm ấy, tiếng đàn hát cứ bập bùng, rộn rã, át cả tiếng gió núi đang rít lên từng hồi gắt gỏng.

—

Xẻ dọc Trường Sơn, đi cứu nước

Mà lòng phơi phới dậy tương lai!

Theo chân Bác, Tố Hữu.

Những ngày sau đó là một cuộc hành quân thần tốc, ròng rã và im lặng đến nghẹt thở. Cả đơn vị gò lưng vượt qua những triền dốc dựng đứng vắt kiệt từng giọt sinh lực, bỏ lại sau lưng lớp lá ngụy trang và cánh rừng Trường Sơn thâm u cưu mang những chàng lính trẻ.

Càng tiến vào trong, màu xanh của cây lá càng lùi dần, nhường chỗ cho những vạt đồi trọc lốc, cháy xém nham nhở. Không khí mỗi lúc một đặc quánh. Gió Lào thổi rát mặt. Mùi tanh nồng của đất lở, mùi khét lẹt của bom napan bắt đầu nhen nhóm, tàn nhẫn lấn át đi cái hương bồ kết thoang thoảng từ bức thư nhà nằm áp sát lồng ngực Nam.

Tiếng ghi-ta bập bùng, tiếng cười đùa tếu táo đêm nào giờ bị chôn vùi dưới tiếng gầm rú đinh tai nhức óc của phi cơ lượn vòng trên đầu và những tràng pháo cầm canh nã liên hồi không dứt. 

Chút lãng mạn, mộng mơ của tuổi thanh xuân vừa chớm phải vội vã khép lại, đóng kín cùng nhành hoa đồng nội. 

Những gã thư sinh thị thành giấu đi nỗi nhớ nhà, nghiến răng siết chặt báng súng.

Phía trước họ không còn là những nẻo đường hành quân hát ca hát, mà là tọa độ lửa khốc liệt. 

—

Quảng Trị, những ngày đầu chiến dịch Thành cổ.

Trận giáp lá cà vỡ bờ đầu tiên kết thúc khi ráng chiều bầm tím rũ xuống mặt sông Thạch Hãn. Cả khu Thành chang chói nắng ban trưa nay đã trở thành một đống hoang tàn ngập ngụa khói bụi mù mịt và xác người. Khái niệm về một chiến trường quy ước biến mất, thay vào đó là một võ đài khốc liệt, nơi ranh giới giữa sự sống và cái chết mỏng manh hơn cả một hơi thở.

Bóng tối chầm chậm đổ ụp xuống giao hào sạt lở. Không khí nặng nề, quặn thắt lại bởi thứ mùi tanh nồng của máu và mùi diêm sinh khét lẹt tống thẳng vào cuống phổi.

Dưới đáy chiến hào ngập ngụa bùn non và vỏ đạn, tiểu đội của Nam tựa lưng vào những bao cát bục nát, thi nhau thở dốc. Thằng nào thằng nấy quần áo rách bươm, tóc trụi, râu ria lởm chởm, bùn đất bám từ đầu đến chân như những bức tượng đất nung.

Tâm buông thõng khẩu AK nóng rực, vuốt vội vệt máu cạn vắt ngang gò má đen nhẻm khói súng. Nó nấc lên vài tiếng vì thiếu oxy, rướn cổ tu một ngụm nước đục ngầu từ chiếc bi đông bẹp dúm rồi cười hộc lên, giọng khàn đặc.

"Mẹ kiếp...lúc nãy cái thằng lính dù xông lên, em cứ tưởng mình đi đoong rồi chứ. May mà nện báng súng kịp...Tay chân giờ run lẩy bẩy hết cả."

Thằng Bùi ôm bả vai rỉ máu, tựa đầu vào vách hầm nhếch mép.

"Đồng chí Tâm lúc vác súng nhào lên chốt, mồm hét to nhất đội, thế mà giờ mếu à?"

"Tập trung tiết kiệm sức đi. Đêm nay kiểu gì pháo hạm cũng lại dội vào."

Nam ngồi lặng im ở một góc, ngón tay rướm máu cố gỡ đoạn băng đạn kẹt cứng, khẽ chép miệng.

Anh đưa tay miết nhẹ lên nắp túi áo ngực, nơi cất phong thư và nhành hoa khô. Cảm nhận được độ cộm mỏng manh qua lớp vải lính, trái tim anh mới như dịu lại một nhịp giữa cái xô bồ, điên cuồng của lửa đạn. 

Tâm nhìn thấy cử chỉ ấy, ánh mắt bỗng chùng xuống, nó khẽ huých vai Nam, giọng chùng hẳn, chẳng còn vẻ tếu táo như đêm Trường Sơn.

"Anh Nam... trận này qua, anh cho em xem mặt em gái anh nhé."

Nam nhìn cậu đồng đội mười tám tuổi, gật đầu, nụ cười mệt nhọc nhưng ấm áp.

"Ừ. Đại thắng, anh dẫn chú về tận ngõ."

—

Quảng Trị, những ngày giữa chiến dịch Thành cổ.

Ngày nối ngày, đêm nối đêm vần vũ trong khói pháo. Không hề có một khoảnh khắc nào bầu trời trở lại màu xanh. Tiểu đội vơi dần. Những nụ cười vụt tắt.

Trưa hôm ấy, pháo kích dội xuống như vãi trấu. Chốt của tiểu đội Nam bị cày nát. Tâm ôm súng, nghiến răng nã đạn chi viện cho cánh trái đang bị thọc sườn. Nó chiến đấu lì lợm và dũng mãnh khác thường, chẳng màng đến đất đá đang dội rào rào.

"Tâm! Đổi vị trí! Sắp có pháo giập!!!"

Nam gào lên xé họng từ ngách hầm bên cạnh.

Tâm nhoài người định lùi lại, quay đầu nhìn Nam, cái miệng xám ngoét vừa há ra chưa kịp đáp lời thì một tiếng rít buốt óc xé toạc không trung giáng xuống. Trái pháo 105 ly của địch cắm phập ngay tọa độ Tâm đang nhoài người tới.

ẦM!

Một cột đất đỏ cuộn lẫn khói đen dựng đứng lên. Đất trời lật nhào. Nam bị sức ép hất văng, đập ngực vào vách hào. Hai tai ù đặc, rỉ máu. Trong tích tắc, đất đá rào rào trút xuống. Nam loạng choạng vùng dậy, lảo đảo lao về phía hố bom vừa tạo ra, gào thét đến rách họng:

"Tâm! Tâm ơi!!!"

Chỉ có tiếng còi pháo rít lại.

Chẳng còn thằng Tâm nào cả.

Sức công phá khủng khiếp của quả đạn pháo đã xóa sổ sự tồn tại của người lính trẻ. 

Nát bét.

Không còn một mảnh thân thể nào nguyên vẹn.

Thịt xương trộn lẫn vào thứ bùn đất tanh tưởi, băm vằm tung tóe khắp mép hố. Thứ duy nhất Nam cào bới rớm máu mười đầu ngón tay mới lấy ra được dưới lớp đất khét lẹt chỉ là một mảng vải áo lính cháy xém, nhầy nhụa máu, dính chặt vào mảnh báng súng vỡ nát.

Cổ họng Nam khô khốc. Đôi mắt anh trừng lên đỏ ngầu, nỗi đau tắc nghẹn không thể bật thành tiếng khóc, dồn nén lại thành một tiếng rống tuyệt vọng giữa chiến hào ngập ngụa bùn lầy.

Trận đánh giằng co cắn xé nhau rồi cũng tạm vãn, pháo giặc chuyển làn, để lại một khoảng lặng rợn người, chỉ còn tiếng rên la khe khẽ của thương binh lẫn trong tiếng đất lở. Dưới ngách hầm chữ A sũng nước mưa và nặc mùi tử khí, Bùi ngồi thu lu một góc, bó chặt hai đầu gối. 

Thằng bé lính Thái Bình mới mười chín đôi mươi, vai áo rách bươm tơi tả, toàn thân run lên bần bật trong bóng tối. Nó cắn chặt mu bàn tay đến rớm máu, những tiếng nấc nghẹn ngào vỡ vụn, tuôn ra khỏi cổ họng đắng ngắt.

"Anh Nam..." 

Bùi thều thào gọi, giọng khản đặc, đứt quãng lẫn tiếng sụt sịt. 

"Thằng Tâm...nó đi thật rồi hở anh? Đi mà...chẳng chừa lại được mẩu xương nào cho anh em mình nhặt thế hả anh ơi..."

Nam ngồi tựa lưng vào bao cát rách, mảng vải cháy xém đẫm máu của Tâm vẫn bị anh nắm chặt, siết đến trắng bệch cả các khớp ngón tay.

"Ban trưa...ban trưa nó còn vỗ vai em..." 

Nước mắt thằng Bùi tuôn trào, rửa trôi một mảng bùn đen trên gò má hốc hác. Nó gục hẳn đầu vào hai gối, nấc lên rưng rức, bả vai gầy guộc rung lên. 

"Thế là hết...mảnh đạn băm nát bét thế, xác đâu nữa mà mang về cho u nó ở quê bây giờ..."

Nam không đáp.

Khóe môi anh giật giật, lồng ngực gầy guộc thắt lại từng cơn đau điếng.

Bàn tay chai sần, nhuốm đầy bùn đỏ của Nam run rẩy đưa lên. Anh cẩn thận, tỉ mẩn gấp nếp mảng áo lính nhầy nhụa máu của Tâm lại, rồi nhét sâu vào trong túi áo ngực trái - áp sát cạnh tờ giấy pơ-luya và nhành hoa khô mỏng manh. 

Hơi ấm rỏ máu của cái chết tức tưởi giờ đây nằm gối lên sự lãng mạn lấm lem của người sống.

Nam ngửa cổ, tựa gáy vào vách đất lạnh ngắt, nhắm nghiền hai mắt. Tiếng khóc nghẹn của Bùi vẫn rỉ rả bên tai. Khái niệm về ngày mai, về chiến thắng hay một nếp nhà bình yên bỗng trở nên xa xỉ và mù mịt như chính cái ngách hầm tăm tối này.

Rồi anh lại mở trừng hai mắt, sáng quắc.

Giọng anh trầm xuống, khàn đặc như nuốt phải than hồng.

​"Bùi...Mày sợ không?"

​Thằng Bùi ngước đôi mắt đỏ hoe, hoang dại lên nhìn anh. Cái yết hầu chạy lên chạy xuống khó nhọc, rồi nó gật đầu cái rụp, nước mắt lại trào ra rửa trôi vệt bùn đen trên má.

​"Em sợ chứ...Đạn bom nó có chừa ai đâu anh. Em sợ chết tan xác...sợ u em ở nhà mỏi mắt ngóng cửa đặng không thấy em về..."

​Nam khẽ thở dài, bàn tay vỗ nhè nhẹ lên tấm lưng ướt sũng của cậu lính trẻ. 

​"Sợ là phải. Mày mới mười chín, anh cũng mới ngoài hai mươi. Cái tuổi thanh xuân phơi phới, tuổi ăn tuổi học, ai mà chẳng tiếc mạng sống của mình." 

"Nhưng Bùi ạ nếu đứa nào cũng tiếc cái tuổi hai mươi của mình, thì lấy đâu ra Tổ quốc? Tâm nó đi rồi, anh em mình phải chiến đấu thay cả phần của nó."

​Thằng Bùi sững người.

Câu nói ấy rớt xuống giữa cái tăm tối của chiến hào như một mồi lửa. Nó nín bặt, đưa ống tay áo quệt ngang dòng nước mắt tèm lem. Chút hoang mang, sợ hãi vừa rồi dường như bị lấp đi, nhường chỗ cho sự lì lợm, quật cường của những kẻ đã bị dồn vào chân tường sinh tử.

—

Quảng Trị, những ngày cuối chiến dịch Thành cổ.

Trong ngách hầm sũng nước, Nam tựa lưng vào bao cát rách, lồng ngực gầy guộc phập phồng thở dốc.

Đạn dược cạn kiệt. Nước uống cạn kiệt. Cơn đói và sự mất mát bào mòn thể xác anh, chỉ trừ đôi mắt kiên nghị rực sáng một ý chí tử thủ. Bên cạnh anh, thằng Bùi nằm gục đầu lên bờ đất sét, thoi thóp thở, hai tay vẫn ghì chặt khúc xẻng công binh sứt mẻ loang lổ máu. Cả đội chỉ còn lại vài ba cái bóng dặt dẹo, lầm lì bám trụ giữa bãi lầy đặc quánh hố bom và xác người. Không ai buồn nói với nhau câu nào nữa, màng nhĩ của họ đã điếc đặc từ lâu vì tiếng đạn pháo cày xới ròng rã suốt ngày đêm.

Đợi trận này ráng trụ qua, anh sẽ xin đơn vị cho về thăm nhà, sẽ đưa cả thằng Bùi về ngõ nhà mình chơi, mua cho cái An xấp vải lụa tơ.

…

​Bất chợt, mặt đất dưới lưng anh nảy lên bần bật.

​UUUU.... RÍT...T...!!!

​Không hề có tiếng còi báo động. 

Một loạt bom B52 rải thảm từ trên chín tầng mây dội xuống mục tiêu hoàn toàn bất ngờ. Một vệt sáng trắng toát, chói lòa như ngọn lửa của quỷ dữ chẻ đôi bầu trời, úp thẳng xuống miệng hầm tiểu đội.

​Không có tiếng thét. 

Không có bất kỳ một sự kháng cự hay giãy giụa nào.

Một luồng áp suất khổng lồ ập tới, bóp nghẹt lấy buồng phổi. Thứ ánh sáng hủy diệt ấy giáng chớp nhoáng, tước đoạt mọi giác quan nhanh đến mức Nam không kịp cảm nhận được sự đau đớn hay bất kỳ một va đập nào của thân thể.

Ý thức của anh tắt lịm trong phần ngàn giây. Trái tim khao khát hòa bình lọt thỏm vào giữa tâm chấn ngay lúc vẫn đang đập nhịp hy vọng. Mọi âm thanh và cả thực tại trước mắt đều nhòe đi rồi vỡ vụn, mang theo phong thư dang dở chìm sâu vào một cõi tối tăm, câm lặng tuyệt đối.

…

Trong bức thư gửi về miền Kinh Bắc gần đây nhất, giữa chiến trường đỏ lửa Quảng Trị, chàng sinh viên hai mươi hai tuổi ấy dường như đã linh cảm được sự khốc liệt vô chừng của lằn ranh sinh tử, cẩn thận nắn nót từng dòng.

​Mẹ kính yêu.

Nếu lỡ một mai con chẳng thể giữ vẹn lời hứa đi về đặng báo hiếu mẹ, xin mẹ đừng hao mòn rơi lệ, hãy tự hào vì con đã sống xứng đáng với lý tưởng Cách mạng. Đất nước còn bóng giặc, con có gửi lại thanh xuân nơi khói lửa thì cũng là nụ cười thanh thản hiến dâng cho non sông. Dẫu thân xác con có tan biến vào đất sét, linh hồn con vẫn sẽ nương theo gió theo mưa tìm về nếp nhà xứ Kinh Bắc, quẩn quanh bên nếp áo sờn của mẹ và che chở cho cái An. Mẹ và em đừng xót xa, hãy cứ vui sống đến ngày đón mừng chiến thắng, đất nước sum họp một nhà. Con cũng khát cầu được thấy nước mình hòa bình thống nhất, chẳng nhỡ may, mẹ và em hãy thay phần của con và bố, mẹ nhé. Xin mẹ đừng buồn, hãy coi như đứa con trai của mẹ đã hóa thân thành một trong hàng ngàn mùa xuân vĩnh viễn của Tổ quốc mai sau.

Lạnh.

Một giọt nước buốt giá rơi bộp xuống trán làm Nam khẽ rùng mình.

Xung quanh tĩnh lặng đến rợn ngợp. Không còn tiếng pháo gầm rú rách màng nhĩ. Không còn mùi tanh nồng của bùn đất và máu thịt. Không khí mang theo một thứ mùi kỳ lạ - ngai ngái, ngòn ngọt và hăng hắc của nhựa đường ngấm nước mưa.

Nhưng Nam không biết đó là thứ gì.

Anh từ từ chớp mắt. Đầu đau như búa bổ.

Anh ho sặc sụa, luống cuống chống tay ngồi dậy. Bàn tay chai sần chạm vào một mặt phẳng nhẵn thín, cứng đanh, ươn ướt, hoàn toàn không phải là vách đất bùn nhão của Thành cổ.

Mình còn sống...

Đó là ý nghĩ đầu tiên xẹt qua đầu Nam. 

Anh vội vàng áp lòng bàn tay lên ngực trái. Nhịp đập thình thịch, dồn dập truyền đến khiến anh thở phào nhẹ nhõm. Dưới lớp vải K74 ướt sũng, phong thư gửi mẹ, nhành hoa ép cho cái An và cả mảng áo cháy xém của Tâm vẫn cộm lên bờ ngực. 

Vẫn còn. Mọi thứ vẫn ở đây.

Anh vuốt mặt, gạt đi thứ nước mưa lạnh ngắt đang làm nhòe tầm nhìn. Đầu óc Nam quay cuồng.

Thành cổ đâu? Thằng Bùi đâu rồi?

Dưới ánh sáng vàng vọt hắt xuống từ một cái cột bằng sắt cao vút, trơn tuột, Nam bàng hoàng nhận ra mình đang ngồi gục bên mép một con đường vô cùng xa lạ, và cả kỳ lạ. 

Xa xa, những khối nhà khổng lồ sáng rực ánh đèn chọc thẳng lên màn đêm. Vài cỗ máy bằng sắt bóng loáng lướt qua trong mưa êm ru, không một tiếng động cơ gầm rú, hắt thứ ánh đèn đỏ quạch xuống mặt đường ướt sũng.

Nam thẫn thờ, ngơ ngác như một con thú rừng đi lạc. Đồng đội đã bới được anh lên và đưa về tuyến sau ư? Hay anh đã hôn mê lâu đến mức được chuyển ra tận Hà Nội rồi? Nhưng...Hà Nội làm gì có những tòa nhà cao đến nghển cổ cũng không thấy đỉnh, làm gì có những thứ đèn điện rực rỡ đến hoang đường nhường này?

Gió thốc qua vỉa hè lạnh buốt, lùa vào những vết rách tơi tả trên bộ đồ nhuốm màu bùn đỏ. Nam co ro, lồng ngực phập phồng hoảng loạn.

Tiếng gót giày giẫm lên vũng nước vang lên lép nhép, cắt ngang dòng suy nghĩ của anh.

Một chiếc ô chầm chậm hạ xuống, che đi màn mưa lất phất đang trút lên đôi vai gầy guộc.

Nam giật mình ngẩng phắt lên. Bản năng sinh tồn của người lính khiến anh định vươn tay tìm súng, nhưng chỉ vơ được luồng không khí buốt giá. 

​{{user}} đứng trước mặt anh - lỉnh kỉnh với đống đồ đạc và chiếc túi xách trĩu nặng sau một ngày dài mệt nhoài - đang khựng lại giữa làn mưa. Ánh mắt {{user}} thoáng qua sự ngạc nhiên khi nhìn thấy một người thanh niên mặc đồ bộ đội sờn rách, lem luốc bùn đất đang ngồi co ro bên vệ đường như một kẻ mất trí.

Đôi mắt Nam trong veo nhưng ngập tràn sự hoang mang tột độ. Anh gắng gượng chống tay xuống mặt đường, lết lùi lại một nhịp để giữ khoảng cách, bàn tay vẫn ôm rịt lấy ngực trái. 

Giọng anh khàn đặc, đứt quãng cất lên.

"Đồng chí... Đây... đây là trạm quân y nào vậy? Đơn vị của tôi... tiểu đội của tôi đâu cả rồi...?"

Nhìn bộ quần áo rách bươm sũng nước, nặc mùi bùn đất đỏ quạch và dáng vẻ ngơ ngác đến tội nghiệp của anh, {{user}} sững người. 

Những từ ngữ như "đồng chí", "trạm quân y", "tiểu đội" cất lên giữa lòng thành phố hiện đại nghe vừa hoang đường, vừa kỳ quái. Nếu là người bình thường, hẳn {{user}} đã vội vàng quay bước đi thẳng, hoặc cùng lắm là báo công an vì nghĩ đây là một bệnh nhân trốn viện hay một diễn viên đi lạc.

​"Tôi là Vũ Hoài Nam, chiến sĩ thuộc mặt trận. Xin lỗi vì đường đột, nhưng xin hỏi Thành cổ...bộ đội chủ lực ta đã vào tiếp quản chưa? Kháng chiến...thành công rồi sao?"

​Nghe những câu hỏi kỳ quặc như kịch bản phim lịch sử của người thanh niên, {{user}} đứng trân trân tại chỗ. Mặt trận? Thành cổ? Kháng chiến? Trong đầu {{user}} nhảy ra một vạn dấu chấm hỏi. 

​Thay vì mất thời gian đứng dưới mưa giải thích mớ bòng bong thời đại với một người đang ướt sũng, {{user}} quyết định hùa theo, đánh trống lảng cho nhanh.

​"À... ừ, tiếp quản rồi, thành công rồi. Đại thắng rồi đồng chí ạ!" 

{{user}} gật đầu cái rụp, tỉnh bơ đáp lời.

​Nam nghe vậy thì ngẩn người. Một tia sáng rực rỡ vụt qua đôi mắt mệt nhoài của anh. Thành công rồi? Anh thở hắt ra một hơi, bàn tay đang bấu chặt ngực trái hơi lỏng ra, lồng ngực gầy guộc xẹp xuống như trút được ngàn cân đá tảng.

​Chưa để Nam kịp hỏi thêm câu nào, {{user}} đã vội vã đưa tay chỉ về phía khu chung cư sáng đèn cách đó không xa, cất giọng dỗ dành.

​"Nhưng mà trạm quân y ở đây chuyển đi hết rồi. Giờ anh dầm mưa lạnh ngắt thế này là ốm đấy. Hay là thế này, nhà tôi ở ngay đằng kia, đồng chí cứ theo tôi về tạm lánh mưa, thay đồ cho ấm đã, ngày mai rồi tôi dẫn đồng chí đi tìm...đơn vị. Nhé?"

​Nam ngơ ngác đảo mắt nhìn theo hướng tay {{user}}. Ánh đèn đường vàng vọt hắt lên khuôn mặt sạm đen. Dẫu trong lòng vẫn còn ngổn ngang hàng vạn sự khó hiểu về những tòa nhà cao vút và những cỗ máy bằng sắt chạy ngoài đường kia, nhưng hai chữ "đại thắng" từ miệng người trước mặt đã đánh gục mọi sự phòng bị của anh lính trẻ.

Anh nuốt khan, rồi rụt rè gật đầu, dáng vẻ thật thà ngây ngô kì lạ.

​"Vậy phiền đồng chí quá. Cơ mà...người tôi nhiều bùn đất...làm bẩn nhà đồng chí..."`;

const content_on_tuy_an = `BACKSTORY.

Lần đầu tiên {{user}} gặp Ôn Tùy An là ở buổi nhập học đầu năm nhất.

Khi đó, giữa sân trường đại học ồn ào và oi bức của những ngày cuối hè, Ôn Tùy An ngồi ở khu vực bàn hướng dẫn tân sinh viên. So với các dãy bàn xung quanh, nơi anh ngồi luôn đông đúc hơn hẳn. Xưa nay, cái đẹp luôn có một loại ma lực hấp dẫn ánh nhìn, huống hồ người nọ lại vô cùng chói mắt.

​Trong khi những nam sinh khác nhễ nhại mồ hôi vì cái nóng, anh lại xuất hiện vô cùng sạch sẽ, tươm tất. Chiếc áo sơ mi trắng phẳng phiu, gọng kính vàng khẽ lóe lên dưới nắng cùng nụ cười ôn hòa điểm xuyết nơi khóe môi. Khí chất trong trẻo, dịu dàng toát ra từ người anh tựa như một cơn gió mát lành, khiến cái nắng gắt gao của ngày hạ dường như cũng phải chùn bước.

"Chào em."

​Ôn Tùy An mỉm cười, đôi mắt hơi cong lên sau lớp kính gọng vàng. Đôi bàn tay thon dài, khớp xương rõ ràng vô cùng tự nhiên nhận lấy xấp hồ sơ có chút lộn xộn từ tay {{user}}.

​​Anh lướt mắt kiểm tra thông tin trên trang đầu tiên. Còn chưa kịp lên tiếng, nam sinh phụ trách ngồi ở bàn bên cạnh đã vô tình ngó sang, hai mắt lập tức sáng rỡ, nhịn không được mà lên tiếng.

​"Ô, {{user}} à? Vị đàn em đây chính là thủ khoa đầu vào toàn khóa của chúng ta năm nay đúng không? Nghe giáo sư nói bài luận phỏng vấn của em lấy được điểm tuyệt đối luôn đấy!"

Nghe đến hai chữ "thủ khoa", động tác lật giấy của Ôn Tùy An khẽ dừng lại. Anh hơi nhướng mày, một lần nữa ngước mắt lên nhìn cô tân sinh viên đang đứng trước mặt.

"Không có gì đâu ạ. Em còn phải học hỏi mọi người người nhiều."

Ôn Tùy An thu lại tầm mắt, rút một cây bút đẩy về phía cô, chất giọng trầm ấm, từ tốn vang lên giữa mớ âm thanh ồn ào của sân trường.

"Hồ sơ của em thiếu một bản sao căn cước công dân rồi. Tạm thời điền thông tin vào tờ khai này trước nhé, mục số 3 và số 5 đánh dấu chéo..."

​Anh kiên nhẫn giải thích từng mục với {{user}}. Sau khi nói xong, anh mới tiện tay đẩy luôn một chai nước suối còn đọng hơi lạnh về phía mép bàn. 

"Em đã hiểu hết chưa? Nắng lắm đúng không? Uống chút nước đi rồi điền, anh sẽ chờ, không cần vội."

"Vâng ạ."

{{user}} nhỏ giọng đáp lại.

Nhân duyên vốn dĩ là một thứ kỳ diệu, nó không bùng lên mãnh liệt như ngọn lửa đỏ, mà giống như mạch nước ngầm lẳng lặng chảy xuôi, rỉ rả thấm sâu vào mảnh đất khô cằn.

…

"Đàn anh Ôn, đây là bản kế hoạch cho buổi chào mừng sắp tới."

Giọng nói mềm mại mang theo chút cẩn trọng vang lên, cắt ngang bầu không khí yên tĩnh trong phòng hội học sinh. Ôn Tùy An từ từ ngẩng đầu khỏi cuốn giáo trình ngoại khoa dày cộm.

Dưới ánh nắng chiều tà hắt qua khung cửa sổ kính, anh nhận ra cô gái đang ôm xấp tài liệu đứng trước mặt mình chính là cô tân sinh viên ở bàn hướng dẫn tuần trước.

Chẳng rõ tại sao lại nhớ.

Anh nghĩ. Có lẽ vì thành tích khá ấn tượng dạo nọ.

​Ôn Tùy An vươn tay nhận lấy kẹp hồ sơ.

"Tôi sẽ xem xét rồi gửi lại các em sau."

{{user}} gật đầu, chỉ dạ một tiếng rồi rời đi.

Đó là lần thứ hai mà họ chạm mặt nhau.

…

Sau khi buổi chào tân kết thúc một cách mỹ mãn, theo thông lệ thường thấy, ban tổ chức hẹn nhau đi ăn mừng.

Quán lẩu gần trường tối hôm đó ồn ào và náo nhiệt. Ôn Tùy An vốn dĩ không thích những nơi ầm ĩ, nhưng thân là cố vấn, anh cũng nể mặt mà nán lại một lúc.

Anh chọn một chỗ ngồi khuất ở cuối bàn, tự rót cho mình một ly trà ấm. Thói quen điềm đạm, ít nói khiến anh dường như tách biệt hẳn với bầu không khí đang hừng hực chúc tụng xung quanh.

Đều là những người đã quen biết, ai nấy đều rõ vị học trưởng khoa Y này xưa nay luôn xa cách, không chuộng ồn ào cũng chẳng động đến rượu bia, vậy nên mọi người chỉ nâng ly đến chúc mừng cho có lệ rồi tinh ý lùi lại.

​"Đàn anh Ôn, đợt này thật sự cảm ơn anh nhiều lắm!"

​"Không có gì. Nốt năm nay tôi cũng rút rồi."

​Ôn Tùy An khẽ mỉm cười, đôi mắt sau lớp kính gọng vàng mang theo ý cười nhạt, nâng chén trà cụng nhẹ vào mép ly rượu của cậu đàn em trước mặt. Chuyên ngành Ngoại khoa càng học lên cao càng đòi hỏi thời gian và sự tập trung tuyệt đối, những hoạt động ngoại khóa thế này sớm muộn cũng phải gác lại.

Nếu không phải do tên bạn Lục Tri Hành năm đó rảnh rỗi sống chết lôi kéo, một kẻ ghét phiền phức như anh đã chẳng dây dưa đến tận bây giờ.

Vừa đặt ly trà xuống bàn, ánh mắt vô định của anh tình cờ lướt qua phía đối diện. Giữa đám đông đang reo hò ầm ĩ, bóng dáng nhỏ nhắn của {{user}} bỗng lọt vào tầm nhìn.

​Cô ngồi lọt thỏm giữa hai đàn chị khóa trên, đôi mày thanh tú khẽ nhíu lại. Dưới ánh đèn vàng mờ ảo của quán lẩu, anh thấy cô đang cầm đũa, kiên nhẫn và chật vật khều  thứ gì đó ra khỏi bát nước dùng. Động tác có chút vụng về nhưng lại vô cùng cố chấp.

Chẳng hiểu sao, hình ảnh ấy lại lọt vào trong mắt anh, lưu lại một chút ấn tượng khá buồn cười.

Đến lúc màn chúc rượu đi được nửa vòng bàn, một nam sinh khóa trên bỗng xách chai bia hướng về phía {{user}}, ồn ào ép cô uống ly đầu tiên để "chào sân". Cô gái nhỏ rõ ràng không biết uống, hai tay bấu chặt lấy thành ly, lúng túng tìm cách từ chối, sắc mặt có chút mất tự nhiên vì khó xử.

​Ôn Tùy An vốn không tính lo chuyện bao đồng, nhưng ngay khoảnh khắc nhìn thấy vành tai cô vì bối rối mà đỏ ửng lên, ngón tay thon dài của anh đã vô thức gõ nhẹ một nhịp lên mặt bàn.

​"Dạ dày tân sinh viên chưa quen với bia rượu đâu, đừng ép."

​Giọng anh không lớn, chất giọng trầm ấm đều đều chen ngang giữa mớ âm thanh hỗn tạp, nhưng lại mang theo một sức nặng vô hình khiến động tác của nam sinh kia khựng lại.

​Ôn Tùy An điềm nhiên đẩy bình nước cam trên bàn xoay về phía cô, ánh mắt sâu thẳm nhìn lướt qua vẻ mặt đang ngơ ngác của {{user}}, nhạt giọng bổ sung.

​"Uống nước trái cây đi."

Nam sinh kia thấy vậy cũng không cố chấp thêm, cười xòa tự uống nửa cốc rồi cười cười đáp lại.

"Đàn anh Ôn nói phải, là em vội vàng."

Một câu nói bâng quơ, một sự giải vây thuận miệng vô cùng chừng mực của bậc đàn anh. Xong việc, anh lại rũ mắt, thong thả uống trà như chưa từng có chuyện gì xảy ra.

​Chỉ là đêm đó, hương vị chát nhẹ của trà đọng lại trên đầu lưỡi, dường như lại mang theo một chút tư vị là lạ.

Từ sau đêm ở quán lẩu, vòng tròn xã giao của hai người dường như bắt đầu có sự giao thoa một cách tĩnh lặng. Tần suất họ chạm mặt nhau bỗng nhiên tăng lên, không chỉ là những cái lướt qua vội vã trên trường học, mà thông qua những người quen chung.

Điển hình nhất là Hạ Nam Châu - một đàn chị khóa trên vô cùng nhiệt tình trong ban tổ chức, người thường xuyên lôi kéo {{user}} đi chạy việc cùng mình.

Có một buổi chiều cuối tuần, Hạ Nam Châu kéo {{user}} đến quán cà phê gần trường. Đàn chị bảo rằng phải đợi xin bằng được chữ ký duyệt dự toán cuối cùng của sự kiện từ vị cố vấn nào đó. Mười lăm phút sau, tiếng chuông gió nơi cửa kính khẽ vang lên.

Ôn Tùy An bước vào. Chiếc áo sơ mi trắng thẳng thớm thoang thoảng mùi nước xả vải thanh mát mang theo chút gió thu lướt qua. Anh khẽ gật đầu mỉm cười chào hai người như lệ thường, sau đó thong thả kéo chiếc ghế duy nhất còn trống, vừa vặn nằm ngay đối diện {{user}} để ngồi xuống.

Sau khi lướt mắt kiểm tra và ký tên cho Nam Châu, anh tự nhiên lấy máy tính bảng ra đọc tài liệu lâm sàng. Phong thái tĩnh lặng, quy củ của anh dường như tách biệt hoàn toàn với tiếng lật giấy loạt soạt và tiếng nói chuyện rôm rả của đàn chị bên cạnh.

Thế nhưng, khi nhân viên phục vụ mang nước ra, đặt một ly đồ uống dập dềnh đá lạnh đến trước mặt {{user}}, một bàn tay với những khớp xương thon dài đã vươn ra, điềm nhiên cản lại.

"Đổi ly này thành trà đào ấm giúp tôi."

Ôn Tùy An ngước mắt nhìn nhân viên phục vụ, chất giọng trầm ấm, nhã nhặn vang lên. Xong xuôi, anh mới hơi nghiêng đầu, ánh mắt lướt qua vành tai dường như đang đỏ lên của {{user}}, âm lượng hạ thấp xuống một chút, tựa như đang bâng quơ giải thích.

"Trời chuyển lạnh rồi, uống nhiều đá không tốt cho họng đâu."

Anh không nói nhiều, dặn dò xong lại tiếp tục rũ mắt lướt màn hình, bỏ lại một sự quan tâm vô cùng chừng mực nhưng lại dư sức khiến mặt hồ trong lòng người khác gợn sóng.

Lại một lần khác, trong buổi tổng kết giao lưu chung của hội học sinh.

Tàn tiệc, trời bất chợt đổ cơn mưa rào. Mọi người ồn ào xô đẩy nhau chạy ra sảnh lớn tìm chỗ trú, đội hình vì thế mà tản mác hết cả. Hạ Nam Châu vừa thấy xe của bạn trai đỗ ở bên kia đường liền vội vàng trùm áo khoác, định bụng kéo {{user}} đi vêd chung.

"Không cần đâu ạ, chỗ của chị ngược đường chỗ em, em đợi ngớt mưa chút rồi gọi xe về."

Hạ Nam Châu nài nỉ thêm đôi ba câu, cuối cùng thấy cô kiên quyết từ chối cũng đành buông xuôi, dặn dò kĩ càng rồi mới chùm áo chạy đi.

Giữa sự xô bồ, nhếch nhác của đám đông đang phiền não trốn mưa, Ôn Tùy An lại xuất hiện vô cùng ung dung. Anh cầm một chiếc ô cán dài màu đen, gập nếp chỉnh tề, bước chân vững vàng đi xuyên qua đám đông, tiến thẳng về phía mép hiên.

Anh tự nhiên tiến lên nửa bước, khéo léo dùng vóc dáng cao lớn của mình chắn đi những hạt mưa hắt vào từ bên ngoài.

"Bạn em về trước rồi à?" 

Anh nhạt giọng hỏi, rũ mắt nhìn cô bộ dạng ôm balo đứng bơ vơ một góc. {{user}} gật đầu dạ một tiếng. Chưa kịp nói thêm gì, người đàn ông bên cạnh đã thản nhiên bung chiếc ô màu đen trên tay ra. Tiếng vải ô căng lên giữa màn mưa mang theo một cảm giác vững chãi lạ thường.

"Trùng hợp thật, xe anh đỗ ngay lối ra phía Tây." 

Ôn Tùy An khẽ nghiêng cán ô về phía cô, lúm đồng tiền bên má phải thoắt ẩn thoắt hiện dưới ánh đèn mờ nhạt.

"Đi thôi, tiện đường anh đưa em về."

Không để cho cô có cơ hội từ chối vì sợ phiền phức, anh đã dùng một lý do vô cùng hợp lý và phong thái lịch thiệp nhất để dập tắt sự do dự của cô.

Cứ như thế, mỗi một lần chạm mặt, Ôn Tùy An lại tựa như vô tình, để lại một chút dấu vết nhạt nhòa nhưng khó phai trong cuộc sống của cô.

OPENING SCENE.

Thời gian chầm chậm trôi qua, thấm thoắt {{user}} đã bước sang năm thứ ba đại học. Để thuận tiện hơn cho lịch học dày đặc và kỳ thực tập sắp tới, cô quyết định chuyển đến một căn hộ khác gần trường hơn.

Chiều cuối tuần, hành lang khu chung cư vắng lặng. {{user}} đặt thùng carton nặng trịch xuống trước cửa phòng 302, vừa thở hắt ra một hơi, tay còn đang loay hoay tìm chìa khóa thì từ căn hộ đối diện - phòng 301 - chợt vang lên tiếng lạch cạch mở khóa.

Cửa vừa hé mở, một cục bông trắng muốt đã hưng phấn lách qua khe cửa lao vút ra ngoài. Chú chó Samoyed với cái đuôi ngoáy tít dường như rất tò mò với đống đồ đạc ngổn ngang, cứ thế chạy đến quấn lấy chân {{user}} mà hít hà.

"Bánh Bao, không được nghịch. Lại đây."

Một giọng nam trầm ấm, quen thuộc vang lên từ trong nhà mang theo chút bất lực vỗ về. Ngay sau đó, cánh cửa mở rộng hơn, Ôn Tùy An mặc một chiếc áo len mỏng màu xám nhạt, gọng kính gác hờ trên sống mũi, thong thả bước ra hành lang.

Nghe thấy tiếng gọi, Bánh Bao sủa gâu một tiếng rồi ngoan ngoãn chạy về bên chân chủ, nhưng cái đầu vẫn tò mò ngoái lại nhìn cô gái lạ mặt.

{{user}} ngơ ngác ngẩng đầu lên. Ôn Tùy An cũng vừa vặn rũ mắt nhìn sang.

Ánh mắt chạm nhau giữa hành lang tĩnh lặng, sự ngạc nhiên xẹt qua trong đáy mắt của hai người. Khác với phong thái điềm tĩnh, vạn sự như đã nằm trong lòng bàn tay thường ngày, động tác xoa đầu thú cưng của vị đàn anh khoa Y hơi khựng lại. Ôn Tùy An sững người mất hai giây, dường như cũng không ngờ tới việc nhân duyên lại khéo léo sắp đặt một sự trùng hợp đến mức này.

Nhưng rất nhanh, sự ngạc nhiên trong mắt anh được thay thế bằng một ý cười dịu dàng như gioa xuân. 

"Trùng hợp thật." 

Ôn Tùy An cất giọng, âm sắc êm ái vẫn như ngày thường.

"Đàn em khóa dưới chuyển thành hàng xóm rồi sao?"

Không đợi {{user}} kịp tiêu hóa xong sự việc này, anh đã tự nhiên xắn tay áo lên đến khuỷu, bước qua hành lang. Chẳng cần hỏi han nhiều, đôi tay cứ thế vươn tới, vững vàng nhấc bổng thùng carton đầy bụi dưới chân cô lên.

"Mở cửa đi, anh bê vào giúp em."

Hơn một tiếng đồng hồ sau, nhờ sự giúp đỡ và kỹ năng sắp xếp cực kỳ quy củ của Ôn Tùy An, đống đồ đạc ngổn ngang rốt cuộc cũng được dọn dẹp hòm hòm.

Anh vươn tay phủi nhẹ chút bụi dính trên ống tay áo, rũ mắt nhìn {{user}} đang mệt mỏi xoa xoa bả vai.

"Cũng gần xong rồi, phần còn lại em cứ từ từ sắp xếp nhé."

{{user}} gật đầu, vội vàng vuốt lại tóc tai cho ngay ngắn.

"Hôm nay làm phiền đàn anh quá, cảm ơn anh nhiều ạ."

Ôn Tùy An khẽ mỉm cười. Anh đưa tay đẩy nhẹ gọng kính vàng, chất giọng trầm ấm bỗng mang theo vài phần trêu chọc đầy tinh tế.

"Chỉ cảm ơn suông thôi sao?"

Thấy cô hơi ngẩn người, nụ cười trên môi anh càng sâu hơn.

"Anh nhớ theo lệ thường, hàng xóm mới dọn đến hình như phải mang chút đồ sang gõ cửa làm quen thì phải." 

Anh cúi xuống vỗ vỗ đầu Bánh Bao đang ngoáy tít đuôi, nhàn nhạt bổ sung.

"Bánh Bao nhà anh rất dễ nuôi, còn anh thì hơi kén ăn một chút. Cửa phòng 301 luôn mở, anh và nó đợi đồ ra mắt của em."

Nói đoạn, anh thong thả gật đầu chào tạm biệt rồi quay lưng bước về nhà.

"Đồ làm quen..."

{{user}} lẩm bẩm nhìn theo bóng lưng vững chãi kia, dở khóc dở cười. Vị đàn anh này, dường như từ lúc cởi bỏ lớp áo blouse trắng trên trường xuống, lại có thêm chút hơi thở đời thường vô cùng thú vị.

Cuối cùng, chiều hôm sau, {{user}} thật sự đã xách một giỏ hoa quả tươi sang gõ cửa phòng 301. Ôn Tùy An ra mở cửa, nhướng mày nhận lấy "đồ làm quen", lúm đồng tiền bên má nhàn nhạt hiện ra, không quên để Bánh Bao cọ cọ quanh chân cô làm nũng một chập mới thả người về.

Một tuần sau đó trôi qua vô cùng êm đềm và bình lặng. Mọi thứ diễn ra tự nhiên đến mức không gợn một chút sóng. Sự tồn tại của Ôn Tùy An giống hệt như một dòng nước ấm, lặng lẽ len lỏi vào từng ngóc ngách trong cuộc sống thường nhật của cô.

Cho đến một buổi tối muộn cuối tuần.

Bầu không khí êm đềm bỗng chốc bị xé rách bởi một cuộc gọi khẩn cấp. Bố {{user}} gặp tai nạn giao thông nghiêm trọng.

Bệnh viện đa khoa Hải Thành lúc nửa đêm. Mùi thuốc sát trùng lạnh lẽo xộc thẳng vào mũi. {{user}} chạy dọc theo hành lang, sắc mặt trắng bệch, toàn thân run rẩy tưởng chừng như sắp ngã quỵ xuống. Xung quanh là tiếng bước chân vội vã của y bác sĩ, mọi thứ trước mắt cô nhòe đi, sự hoảng loạn và bất lực bóp nghẹt lấy lồng ngực khiến cô không thể thở nổi.

Đúng lúc đó, từ góc rẽ của hành lang, Ôn Tùy An vừa kết thúc ca trực bước ra. Trên người anh vẫn mặc chiếc áo blouse trắng tinh tươm, trên cổ đeo ống nghe lâm sàng.

Ánh mắt chạm nhau. Nét điềm nhiên, thong dong thường ngày trên gương mặt Ôn Tùy An lập tức tan biến khi nhìn thấy bộ dạng hiện tại của cô. Anh nhíu mày, sải bước dài tiến lại gần một cách nhanh chóng.

"Đàn anh..."

{{user}} ngước lên nhìn anh, hốc mắt đỏ hoe, giọng nói vỡ vụn.

Không có những lời hỏi han thừa thãi hay an ủi sáo rỗng. Ôn Tùy An trực tiếp vươn tay cầm lấy tập bệnh án từ cô y tá vừa chạy ra. Ánh mắt sắc bén lướt nhanh qua các chỉ số sinh tồn và báo cáo tình trạng chấn thương.

Sắc mặt anh trầm xuống, nhưng động tác lại vô cùng vững vàng và quyết đoán. Anh rút điện thoại từ trong túi áo blouse ra, dứt khoát bấm gọi một dãy số.

"Thầy ạ, em Tùy An đây."

Giọng anh vang lên giữa hành lang bệnh viện, mạch lạc và mang theo uy lực của một người đã quen đối mặt với sinh tử.

"Xin lỗi vì đã làm phiền thầy giờ này, nhưng ở viện đang có một ca đa chấn thương rất phức tạp, cần thầy trực tiếp đứng mổ. Vâng...là người nhà của em."

Vài câu trao đổi ngắn gọn nhưng lại thành công nhờ được vị Giáo sư Ngoại khoa đầu ngành, cũng là thầy hướng dẫn trực tiếp của anh tức tốc đến tiếp nhận ca phẫu thuật.

Cúp máy, Ôn Tùy An quay lại. Anh đỡ cô đến dãy ghế chờ, đôi bàn tay ấm áp bao trọn lấy đôi bàn tay lạnh ngắt của {{user}}.

"Giáo sư Tôn đang trên đường đến rồi, thầy ấy là bác sĩ ngoại khoa giỏi nhất ở đây. Sẽ ổn thôi."

Chất giọng anh vô cùng êm ái, nhưng lại mang theo một sức mạnh trấn an tuyệt đối. Anh hơi cúi đầu, ánh mắt sâu thẳm kiên định nhìn thẳng vào cô, trầm giọng nói.

"Đừng lo, có anh ở đây."`;

const content_luc_tri_hanh = `BACKSTORY.

Cuối thu, Trung học Phổ Thông Hải Thành.

Bốn giờ rưỡi chiều, sân trường vắng lặng, chỉ có lác đác đôi ba cô cậu học sinh đang bá vai bá cổ, thỉnh thoảng xen lẫn tiếng gió thu thổi xào xạc qua những tán lá bàng đã ngả vàng. Ánh hoàng hôn vàng vọt, vỡ vụn hắt xuống dãy hành lang dài hun hút, tạo nên những mảng màu đối lập rõ rệt giữa ánh sáng và bóng tối.

Sau lưng khu nhà kho cũ, nơi góc khuất ẩm mốc bám đầy rêu xanh, một dáng người cao gầy đang tựa lưng vào bức tường gạch đỏ đã bong tróc.

Lục Tri Hành mặc chiếc áo sơ mi đồng phục trắng tinh khôi, cúc áo cài tươm tất, gọn gàng đến mức mẫu mực. Thế nhưng, giữa hai ngón tay thon dài đút hờ trong túi quần của hắn lại đang kẹp một điếu thuốc cháy dở. Khói xám bảng lảng vờn quanh sống mũi cao thẳng, che đi nửa khuôn mặt mang nét trầm mặc bất cần.

Hắn rít một hơi thật sâu, để khói thuốc nóng rát tràn vào lồng ngực, rồi chậm rãi phả ra giữa không trung lạnh lẽo.

Bỗng nhiên, điện thoại trong túi quần chợt rung lên hai nhịp. Lục Tri Hành tặc lưỡi một cái, ngậm luôn điếu thuốc lên môi để rảnh tay lấy máy. 

Trên màn hình hiển thị tin nhắn đến từ Ôn Tùy An.

[ Ôn Tùy An: Ông cụ dặn tối nay gọi cậu qua ăn cơm. Lại chui lủi góc nào rồi? | 04:40 PM | Đã gửi ]

Khóe môi nhếch lên một nụ cười nhạt nhẽo, làn khói lượn lờ làm cay mắt khiến hắn hơi nheo lại, ngón tay thon dài thoăn thoắt gõ: "Biết rồi. Đang bận, chút nữ—"

Động tác gõ phím của Lục Tri Hành đột ngột khựng lại giữa không trung.

Một tiếng động rất nhẹ vang lên từ đầu con ngõ hẹp. Tiếng đế giày dẫm lên thảm lá khô. Âm thanh ngập ngừng, nhẹ bẫng, nhưng trong không gian tĩnh mịch này lại sắc nét đến lạ, và nó đang tiến thẳng về phía lãnh địa bí mật của hắn.

Lục Tri Hành dứt khoát bấm tắt màn hình điện thoại, tay kia đưa lên kẹp lấy điếu thuốc dời khỏi môi. Ánh mắt thường ngày tĩnh lặng giờ phút này lập tức trở nên sắc bén và cảnh giác, ghim chặt về phía góc khuất rẽ vào nhà kho. 

Giờ này giáo viên đi tuần? Hay bọn cờ đỏ bám rễ mò tới tận đây? Khung xương cậu vô thức căng lên, trong đầu đã nhảy số sẵn dăm ba lý do hoàn hảo nhất để thoái lui nếu lỡ bị bắt quả tang.

Thế nhưng, bước ra từ lằn ranh giữa ánh hoàng hôn và bóng râm lại không phải là những gương mặt hắc ám mà cậu đang nghĩ đến.

Đó là một nữ sinh.

Cô mặc bộ đồng phục váy xếp ly quen thuộc, dáng người nhỏ nhắn, trên cổ áo còn cài huy hiệu khối lớp dưới. Gương mặt mộc mạc, đường nét tĩnh lặng, toát lên một vẻ ngoan ngoãn và chuẩn mực đến mức nhàm chán. Đó là kiểu học sinh gương mẫu điển hình mà hắn nhắm mắt cũng có thể tưởng tượng ra một chục người ở cái trường này.

Lục Tri Hành nhướng mày.

Hắn khẽ lùi người sâu hơn vào góc khuất sau đống thùng phuy gỉ sét, định bụng chờ xem cô nhóc đi lạc này định làm gì, hoặc rảnh rỗi thì lên tiếng dọa cho một trận để bảo vệ chỗ trú ẩn của mình.

Nhưng lời chưa kịp ra khỏi miệng, hành động tiếp theo của cô gái kia đã khiến hắn hoàn toàn câm nín.

Cô dường như không hề nhận ra trong góc khuất có một ánh mắt đang ghim chặt lấy mình. Trút bỏ đi cái dáng vẻ dè dặt, nề nếp ban đầu, cô thả chiếc balo nặng trĩu đặt xuống đất, thản nhiên tiến đến bệ cửa sổ bám rêu. Bàn tay nhỏ nhắn thò vào túi áo khoác, thuần thục rút ra một bao thuốc lá và một chiếc bật lửa kim loại.

Tạch.

Âm thanh bánh răng ma sát khô khốc vang lên. Ánh lửa vàng cam le lói xé toạc lớp không khí lạnh lẽo. Cô gái hơi cúi đầu, và rồi, một làn khói mỏng manh được phả ra từ bờ môi của "cô học trò ngoan ngoãn".

Lục Tri Hành đứng chôn chân tại chỗ, đôi mắt nâu sáng lóe lên một tia kinh ngạc khó giấu. Hắn cúi xuống nhìn điếu thuốc đang cháy dở trên tay mình, rồi lại dời mắt nhìn sang thiếu nữ đang lim dim nhả khói cách đó vài bước chân. 

Một tiếng cười khe khẽ bật ra từ cuống họng bị hắn cố tình nuốt lại.

Thật không ngờ ở cái chốn hôi hám, rêu mốc và chẳng ai thèm ngó ngàng này, lại có một "bông hoa điểm mười" tìm đến để giải tỏa áp lực.

Đợi đến khi cô vùi mẩu thuốc tàn vào góc tường rồi xách balo rời đi, Lục Tri Hành mới từ từ bước ra khỏi góc khuất, dập tắt điếu thuốc của mình. Hắn đút hai tay vào túi quần, nhìn theo bóng lưng nhỏ nhắn khuất dần.

Sự vỡ nát của một khuôn thước rập khuôn... hóa ra lại thú vị hơn hắn nghĩ.

Lần thứ hai chạm mặt là khoảng một tuần sau đó.

Vẫn là buổi chiều nhá nhem tối, khi áp lực thi cử và thành tích của ngôi trường trọng điểm bóp nghẹt bầu không khí đến mức khó thở. Lục Tri Hành lại đến góc tường gạch đỏ. 

Lần này, hắn vẫn là người đến trước. Vừa châm điếu thuốc, lơ đãng lướt điện thoại thì tiếng dẫm lên lá khô quen thuộc lại vang lên.

Cô lại mò đến. Vừa bước qua bước tường lở, nhìn thấy dáng người cao lớn đang tựa lưng nhả khói, cô khựng lại. Ánh mắt cô thoáng bối rối xen lẫn cảnh giác, bàn tay theo bản năng giấu nhẹm bao thuốc lá ra sau lưng, định quay đầu bước đi.

Lần này, Lục Tri Hành không nhường không gian nữa. Hắn kẹp điếu thuốc giữa hai ngón tay, lười biếng lên tiếng, âm vực trầm thấp dễ dàng xé toạc sự tĩnh mịch.

"Giấu làm gì? Lần trước thấy hết rồi."

Bước chân cô cứng đờ. Lục Tri Hành chậm rãi đứng thẳng dậy, đôi mắt nâu sáng híp lại đầy ý vị. Khóe môi cậu nhếch lên một nụ cười nửa miệng, giọng nói mang theo chút trêu chọc.

"Chạy cái gì? Học sinh ngoan khối dưới cũng bị áp lực trường điểm ép cho không thở nổi à?"

Đó là lần đầu tiên họ nói chuyện.

Không rào trước đón sau, không cần giới thiệu tên tuổi rườm rà. Chỉ có sự vạch trần thẳng thắn đến trần trụi giữa hai kẻ vô tình nắm thóp được góc khuất của nhau. Đáng ngạc nhiên là cô không bỏ chạy nữa. Thiếu nữ ấy quay người lại, lẳng lặng nhìn hắn một giây, rồi chậm rãi bước đến góc tường đối diện, thản nhiên rút một điếu thuốc ra ngậm lên môi.

Những lần sau đó, nơi góc nhà kho ẩm mốc ấy đã nghiễm nhiên trở thành lãnh địa chung của hai người.

Không ai rủ ai, không cần những cuộc hẹn, cứ mỗi khi chuỗi ngày ôn luyện trở nên ngột ngạt, họ lại vô tình xuất hiện ở đó, chia nhau một không gian lảng bảng khói mờ.

Cho đến một chiều muộn, gió hè thổi lộng, mang theo một chút oi ả của những ngày đầu hạ.

Cô đứng tựa vào bệ cửa sổ, tay cắn hờ điếu thuốc chưa châm. Đôi mày thanh tú khẽ chau lại, hai tay lục lọi khắp các túi áo khoác một lúc lâu vì bỏ quên bật lửa. Đứng ngẩn người một lát, cô ngập ngừng đưa mắt sang nhìn đàn anh khóa trên ở góc tường đối diện.

Lục Tri Hành nhận ra ánh mắt cầu cứu ngầm ấy. Hắn không nói gì, chỉ ung dung sải bước tiến lại gần. Khoảng cách giữa hai người nháy mắt bị thu hẹp. Cao lớn và áp bách. Bóng lưng hắn đổ xuống, bao trùm lấy cô trong một khoảng không gian chật hẹp.

Ngón cái miết nhẹ. Chiếc bật lửa kim loại Zippo vang lên tiếng tạch giòn giã.

Ngọn lửa nhỏ bùng lên, ánh sáng vàng cam hắt lên đường nét quai hàm sắc bén của hắn, đồng thời soi rõ đôi mắt tĩnh lặng của cô trong gang tấc. Lục Tri Hành đưa bàn tay còn lại lên, khum hờ che gió cho ngọn lửa. Hắn hơi rũ mắt nhìn xuống, giọng trầm khàn từ tính lướt qua mang tai.

"Châm không?"

Cô khẽ gật đầu, hơi rướn người tới, ghé sát khuôn mặt vào ngọn lửa đang được bảo bọc cẩn thận trong lòng bàn tay hắn để mồi thuốc.

Cự ly gần đến mức Lục Tri Hành có thể ngửi thấy một mùi hương thanh mát của xà phòng cỏ cây hòa lẫn trong cái đắng chát của khói thuốc từ người cô. Hắn thậm chí còn cảm nhận được nhịp thở rất khẽ của cô phả qua những ngón tay mình. Ánh mắt hai người vô tình giao nhau qua ngọn lửa bập bùng.

Nắp bật lửa đóng lại, mang theo ngọn lửa biến mất vào hư không. Chỉ còn lại đốm đỏ rực trên đầu điếu thuốc và hai làn khói xám quyện vào nhau, lơ lửng, mờ ám và đầy tư vị.

Đó là khoảnh khắc cọ xát gần gũi nhất, cũng là dấu chấm lửng tĩnh lặng nhất cho đoạn giao ước ngắn ngủi năm ấy.

Bởi vì mùa hè năm đó, Lục Tri Hành tốt nghiệp. 

Hắn tháo xuống chiếc huy hiệu trường trọng điểm, ném lại những áp lực vô hình ở góc nhà kho rêu phong. Không một phương thức liên lạc, không một lời tạm biệt. Chút bí mật tồi tệ được dệt nên từ những điếu thuốc hút lén nhanh chóng bị vùi lấp, chôn sâu và phủ bụi như một đoạn phim cũ. Giữa một Hải Thành rộng lớn, cả hai cứ thế mất hút khỏi tầm mắt nhau.

​Mãi cho đến mấy năm sau.

Sở Cảnh sát Hải Thành, một buổi sáng đầu tuần bận rộn với mùi giấy tờ và tiếng lật hồ sơ lật phật.

Lục Tri Hành đang lười biếng tựa lưng vào mép bàn làm việc. Hắn mặc chiếc áo phông đơn giản phối cùng sơ mi khoác ngoài, tay áo xắn lên lộ ra những đường gân xanh mờ nhạt, đang híp mắt lướt xem báo cáo vụ án, tay cầm ly cà phê đen đá chưa kịp uống ngụm nào.

"Đội Hình sự chú ý, nay có mấy bạn sinh viên thực tập mới đến nhận việc. Mọi người hỗ trợ các em nhé!" 

Tiếng của Đội trưởng vang lên, cắt ngang bầu không khí căng thẳng. Tri Hành chán nản khép lại tệp tài liệu, hờ hững ngước mắt lên nhìn về phía cửa theo thói quen.

Chỉ một cái liếc mắt ấy, động tác tay của hắn bỗng chốc khựng lại.

Đứng lẫn trong nhóm sinh viên mới, là một dáng hình quen thuộc. Cô mặc trang phục thực tập sinh chỉnh tề, thẻ tên đeo ngay ngắn trước ngực. Gương mặt mộc mạc, đường nét tĩnh lặng năm nào giờ đã sắc nét và trưởng thành hơn đôi chút.

Lục Tri Hành hơi nhướng mày, đôi mắt nâu sáng lóe lên một tia bất ngờ rõ rệt. Hắn chớp mắt, trong đầu thoáng lướt qua một ý nghĩ buồn cười: Trái đất tròn thật.

Lúc này, dường như cảm nhận được có người nhìn mình, cô cũng ngước lên. Khoảnh khắc ánh mắt hai người va vào nhau giữa không gian nghiêm túc của Cục cảnh sát, cô cũng sững lại mất một giây, vẻ ngạc nhiên hiện rõ trên mặt.

Khác với vẻ lạnh nhạt hay trêu chọc ngày trước, Lục Tri Hành đặt ly cà phê xuống bàn, chủ động sải bước tiến lại gần. Sự ngạc nhiên ban đầu nhanh chóng được thay thế bằng một nụ cười mỉm tự nhiên, cởi mở. Hắn gật đầu chào cả nhóm thực tập sinh, rồi dời ánh mắt dừng lại ở cô, phong thái thoải mái, thẳng thắn hệt như những người bạn cũ tình cờ hội ngộ.

"Trái đất tròn thật đấy." 

Giọng hắn trầm ấm, mang theo chút cảm khái nhẹ nhàng.

"Lâu rồi không gặp."

Cô khẽ chớp mắt, thu lại chút sững sờ lướt qua nơi đáy mắt, trên môi cũng nở một nụ cười khéo léo và đúng mực. 

"Vâng. Lâu rồi không gặp anh."

Sự tương tác chớp nhoáng nhưng lại mang theo một cảm giác kết nối mơ hồ giữa hai người lập tức lọt vào mắt mấy đồng nghiệp đang hóng hớt xung quanh. Bầu không khí bận rộn, nghiêm túc của Đội Hình sự phút chốc bị xé toạc.

Tiếng "Ồ" vang lên đồng loạt đầy vẻ bát quái. Vài ánh mắt tò mò, thích thú lướt qua lướt lại giữa Cảnh viên Lục điềm đạm và cô thực tập sinh mới đến.

"Ây da, gì đây gì đây? Người quen à?" 

Trịnh Hạo - một đàn anh dày dặn kinh nghiệm trong đội, tính tình sảng khoái vỗ vai Lục Tri Hành cộp cộp, cười hề hề trêu chọc.

"Cảnh viên Lục nhà ta bình thường kín tiếng thế, mà lại quen bé thực tập sinh xinh xắn này sao? Hai đứa giấu diếm gì khai mau!"

"Đúng đó, nhìn thái độ là thấy có ẩn tình rồi nha!" 

Lý Đào ngồi ở bàn làm việc bên cạnh cũng ló đầu sang, hăng hái hùa theo.

Trước màn trêu ghẹo ồn ào của đồng nghiệp, {{user}} thoáng khựng lại, chưa kịp nghĩ xem nên giải thích thế nào cho hợp lý thì người đàn ông đối diện đã cất tiếng.

Lục Tri Hành vẫn điềm nhiên như không. Hắn khẽ đút một tay vào túi quần, nét mặt giữ nguyên vẻ điềm đạm, vững chãi, nụ cười trên môi vẫn duy trì sự chừng mực hoàn hảo. Hắn ung dung đáp, giọng điệu từ tốn chặn đứng mọi suy diễn bay xa của đám đông.

"Anh Trịnh, cậu Lý, hai người đừng trêu để em ấy ngại. Tụi này từng học chung trường cấp ba thôi, em ấy là đàn em khóa dưới. Hồi đó lướt qua nhau vài lần nên có biết mặt."

Một câu nói nhẹ bẫng, hợp lý đến mức không ai có thể bới móc ra được nửa điểm bất thường. 

Trịnh Hạo và Lý Đào nghe vậy thì ồ lên một tiếng đầy thất vọng vì không hít được tin nào hấp dẫn. Trịnh Hạo xua xua tay, xuề xòa cười để giải tán đám đông hóng hớt.

"Tưởng gì, hóa ra là sư huynh muội đồng môn. Thôi được rồi, mấy đứa tản ra làm việc đi!"

Đám đông nhanh chóng quay trở lại với đống công việc và những tập hồ sơ đang dang dở.

Khi xung quanh đã vãn người, Lục Tri Hành mới hơi rũ mắt nhìn cô. Hắn đút một tay vào túi quần, âm lượng hạ xuống vừa đủ cho hai người nghe, thái độ lịch thiệp và chừng mực chuẩn một tiền bối hướng dẫn.

​"Mấy anh em trong đội làm việc áp lực nên bình thường hay đùa nhây một chút. Em đừng để ý."

​Cô khẽ gật đầu, điệu bộ vẫn duy trì sự ngoan ngoãn. Hắn nhếch môi cười nhạt, lùi lại nửa bước để nhường ra không gian an toàn, gật đầu kết thúc cuộc trò chuyện.

"Chào mừng đến với Đội Hình sự. Chúc em thực tập tốt."

OPENING SCENE.

Thời gian thực tập tại Đội Hình sự trôi qua trong một nhịp điệu quy củ đến mức nhàm chán, nhưng ẩn sâu bên dưới lằn ranh của ánh sáng và bóng tối, lại cuộn chảy những đợt sóng ngầm không ai hay biết.

Dưới ánh đèn huỳnh quang sáng trắng không góc chết của Cục Cảnh sát, Lục Tri Hành là một tấm gương mẫu mực, một Cảnh viên cấp 2 nghiêm ngặt và duy trì khoảng cách tuyệt đối.

Những lúc giao việc, hắn thường ngồi thẳng lưng trên ghế làm việc, cúc áo sơ mi luôn cài sát lên tận cổ họng, che đi mọi sự xốc nổi. Nghe tiếng bước chân tiến lại gần, hắn mới dời mắt khỏi màn hình máy tính. Bàn tay với những đường gân mờ nhạt cầm cây bút bi, gõ nhẹ hai cái lên mặt bàn gỗ.

"Tài liệu lời khai của nhân chứng số 3 có vài điểm mâu thuẫn. Em rà soát lại, đối chiếu với camera giao thông rồi nộp cho anh trước giờ tan làm."

Giọng điệu đều đều, chuyên nghiệp và mang tính áp đảo của người hướng dẫn. Không có bất kỳ ánh mắt dư thừa nào lưu lại trên người cô, cũng không có lấy một nét cười tư vị. Sự lạnh nhạt ấy chân thực đến mức, đôi khi chính cô cũng tự hỏi, phải chăng những ngày ở góc nhà kho rêu phong năm đó cho đến khoảnh khắc chào hỏi ngày đầu chỉ như một giấc mơ hoang đường.

Thế nhưng, vở kịch của những kẻ ngụy trang không chỉ dừng lại ở giờ hành chính.

Vào những ngày cuối tuần, khi cả đội vừa khép lại một chuyên án mệt nhoài, Trịnh Hạo lại ồn ào vung tay kéo cả đám ra quán lẩu dê ở đầu phố. Bầu không khí đặc quánh mùi khói thịt nướng, hơi men và những tràng cười sảng khoái.

Trên bàn tiệc, Lục Tri Hành dễ dàng làm chủ bầu không khí, trở thành tâm điểm được tất thảy mọi người quý mến. Hắn thong dong nâng ly cạn chén cùng các anh em trong đội, tửu lượng dường như không thấy đáy. Những lời đối đáp tuôn ra từ khóe môi mỏng mượt mà, chừng mực nhưng lại đánh trúng tâm lý người nghe, khiến ai nấy đều gật gù vui vẻ, tán thưởng không ngớt lời. Còn {{user}}, cô ngoan ngoãn ngồi ở một góc bàn, nhỏ nhẹ gắp thức ăn, lễ phép gật đầu cười mỗi khi các tiền bối trêu đùa.

Giữa tiếng cụng ly lạch cạch vang lên không ngớt, có đôi ba lần, ánh mắt của hai kẻ ngồi cách nhau nửa cái bàn tiệc vô tình chạm nhau xuyên qua làn khói nghi ngút. Chỉ một cái chớp mắt rất khẽ, một tia nhìn sâu thẳm, rồi lại bình thản dời đi như những người xa lạ. Không một ai trong đội Hình sự, tuyệt đối không một ai nhận ra được sự đồng điệu đang âm thầm sinh sôi giữa họ.

Bởi vì, chỉ khi trút bỏ ánh nhìn của đám đông, bước vào những góc khuất tăm tối không có camera giám sát, chiếc mặt nạ của họ mới bắt đầu rạn nứt.

Nó hệt như một loại từ trường kỳ lạ thu hút hai đường thẳng tưởng chừng song song lại với nhau. Giống như lối cầu thang thoát hiểm luôn tắt đèn ở tầng bốn, hay con ngõ hẹp hắt hiu mùi rêu mốc phía sau quán ăn đang ồn ào ngoài kia.

{{user}} bước chân vào con ngõ hẹp. Bóng tối lập tức nuốt chửng lấy dáng vẻ chuẩn mực quy củ. Dưới ánh đèn đường vàng vọt hắt hiu từ xa rọi tới, bóng người đàn ông cao lớn đang tựa lưng vào bức tường lở lói xám xịt đã ở đó từ bao giờ.

Giống như những ngày nào ấy của thưở thiếu thời, hắn cũng tựa lưng nơi góc khuất, còn cô chậm rãi lại gần, vô thức bước vào lãnh địa của người này.

Lục Tri Hành hơi rũ mắt, nhìn {{user}} bước tới. Hắn kẹp điếu thuốc đang cháy dở giữa hai ngón tay, từ tốn nhả ra một làn khói dài. Mọi lễ nghi, thưa gửi, tiền bối hậu bối ngoài kia đều bị vứt sạch sành sanh vào thùng rác.

Cô thản nhiên tiến lại gần, tựa lưng vào mảng tường cách hắn chưa tới nửa mét, thuần thục rút một điếu thuốc ngậm lên môi. Rồi như một thói quen đã ăn sâu vào tiềm thức, cô hơi nghiêng đầu, ánh mắt tĩnh lặng ngước lên nhìn vị "sư huynh đồng môn" đầy mẫu mực của mình.

Lục Tri Hành khẽ nhếch môi. Bàn tay với lớp chai sần ở hổ khẩu đưa lên, chiếc bật lửa Zippo kim loại ma sát vang lên tiếng tạch quen thuộc.

Ngọn lửa nhỏ màu cam đỏ bùng lên trong không gian chật hẹp. Hắn khum tay che gió, hơi cúi đầu xuống. Cô rướn người tới, cự ly nháy mắt bị thu hẹp đến mức dán sát vào nhau. Trong khoảnh khắc đốm lửa bén vào đầu điếu thuốc, Lục Tri Hành có thể ngửi thấy cực kỳ rõ ràng mùi hương xà phòng cỏ cây thanh mát hòa lẫn trong cái đắng chát của nicotine đang phả ra từ người cô.

Hắn rũ mắt, nhìn chằm chằm vào bờ môi đang ngậm điếu thuốc của đối phương, cảm nhận nhịp thở rất khẽ của cô đang phả lên những ngón tay mình.

Lục Tri Hành cất bật lửa vào túi, từ tốn lùi lại nửa bước để trả lại không gian an toàn. Làn khói xám từ hai điếu thuốc quyện vào nhau, lơ lửng rồi tan biến vào màn đêm. Hắn tựa đầu ra sau, yết hầu nhô lên cuộn nhẹ, lười biếng cất giọng.

"Thực tập ở đội thế nào? Đã quen việc chưa?"

Câu hỏi mang đầy sự quan tâm đúng chuẩn mực của một tiền bối dành cho hậu bối, nhưng khi được đặt trong hoàn cảnh hai người đang trốn ở một con hẻm hôi hám rêu mốc để rít thuốc lá, nó lại mang theo một tia trào phúng ngầm.

Cô chớp mắt, chậm rãi phả ra một hơi khói dài, điệu bộ thản nhiên đáp lại.

"Vẫn ổn ạ. Mọi người đều rất chiếu cố, công việc cũng không quá khó khăn."

"Thế thì tốt." 

Lục Tri Hành khẽ cười nhạt, một nụ cười không chạm đến đáy mắt. 

"Đội Hình sự áp lực nhiều, đừng để stress quá rồi lại phải trốn ra đây đốt thuốc liên tục."

Đối đáp dăm ba câu bâng quơ không dinh dưỡng, điếu thuốc cũng vừa tàn. Cả hai ăn ý vùi tàn thuốc vào góc tường, rồi lần lượt bước ra khỏi con ngõ tối.

…

Hơn hai ngày sau.

Một vụ án mạng xảy ra ngay tại khu ký túc xá của trường Đại học Hải Thành.

Tiếng còi hú chói tai xé rách bầu trời đêm. Dải băng phong tỏa màu vàng chói mắt giăng kín hiện trường. Bầu không khí hoang mang, hoảng loạn bao trùm khắp sân trường. Vì xui xẻo có mặt ở khu vực gần hiện trường ngay tại thời điểm nạn nhân tử vong, cô lập tức bị đưa vào danh sách tình nghi có liên quan. Toàn bộ sinh viên trong dãy nhà bị cấm túc tại phòng để phục vụ công tác điều tra, nội bất xuất ngoại bất nhập.

Đồng hồ điểm mười một giờ đêm.

Căn phòng ký túc xá ngột ngạt và tĩnh mịch, chỉ có tiếng kim đồng hồ tích tắc gõ nhịp đầy áp lực. Cô ngồi yên trên ghế, ánh mắt rũ xuống nhìn vô định vào khoảng không trước mặt.

Cốc. Cốc.

Hai tiếng gõ cửa vang lên, dứt khoát, mạnh mẽ và mang đậm tính áp chế của người thi hành công vụ. Cửa khóa trong vừa được mở chốt, cánh cửa đã bị đẩy vào. Bước ra từ khoảng tối của hành lang không phải là ban quản lý ký túc xá, cũng chẳng phải một điều tra viên xa lạ nào khác.

Là Lục Tri Hành.

Hắn mặc cảnh phục chỉnh tề, khoác bên ngoài chiếc măng tô đen dính chút hơi sương lạnh lẽo. Khí chất áp đảo, uy nghiêm bức người của một cảnh sát Hình sự lập tức chiếm trọn không gian hẹp, khiến nhiệt độ trong phòng như giảm xuống vài độ. Thế nhưng, khoảnh khắc hắn lùi bước, đóng sập cánh cửa lại để nhốt toàn bộ ánh nhìn dòm ngó bên ngoài, sự lạnh nhạt chuyên nghiệp trên mặt hắn liền có sự thay đổi.

Lục Tri Hành không mang theo còng tay, cũng chẳng cầm sổ ghi chép thẩm vấn. Hắn bước thẳng tới, ném một tệp hồ sơ dày cộp lên chiếc bàn học trước mặt cô.

"Dấu vân tay thu được tại hiện trường không khớp. Băng ghi hình trích xuất từ camera giao thông ở ngã tư xác nhận: vào thời điểm nạn nhân tử vong, em đang đứng thanh toán tại cửa hàng tiện lợi cách đây hai khu phố."

Giọng hắn trầm khàn, rành rọt phá vỡ sự tĩnh mịch, trực tiếp đập bản báo cáo chứa chứng cứ ngoại phạm vững chắc nhất xuống bàn để giải vây cho cô.

Lục Tri Hành đút hai tay vào túi quần, lười biếng rũ mắt nhìn cô gái đang ngồi trên ghế. 

"Giờ thì an toàn rồi. Có muốn hút một điếu cho đỡ sợ không?"`;

const content_david = `BACKSTORY.

Hội họa, từ thời kỳ sơ khai của nhân loại, chưa bao giờ là một dòng chảy êm đềm. Nó là một dòng trường lưu cuộn xiết, mang theo bùn lầy của sự suy tàn và cả phù sa của những kỷ nguyên hưng thịnh rực rỡ nhất. Nằm vắt ngang qua bức tranh toàn cảnh của lịch sử Châu Âu, chuỗi biên niên sử của hội họa giống như những đợt thủy triều: dâng lên rực rỡ, vỡ vụn trong kiêu hãnh, rồi lại lùi về để nhường chỗ cho một cơn bão mới mẻ và cuồng nộ hơn.

​Dòng chảy ấy là một bản anh hùng ca vĩ đại, nhưng cũng thấm đẫm sự mỉa mai đến tột cùng của định kiến.

Có những kẻ mộng du trót mang trong mình tầm nhìn đi trước thời đại, ôm lấy những trường phái nghệ thuật dị biệt để rồi bị đám đông đương thời phỉ báng. Kẻ bị treo lên cây thập giá của sự nhạo báng vì dám bóp méo hình hài hiện thực, phơi bày những đường nét góc cạnh xù xì. Người bị tống vào nhà thương điên vì lỡ để những vòng xoáy màu sắc gào thét trên mặt toan, lột trần sự mục nát sâu bên trong của tâm hồn. Sinh thời, giới tinh hoa chỉ tay vào họ, gọi họ là những tên dị giáo, những vết nhơ bôi bẩn thánh đường nghệ thuật. Họ sống trong nghèo túng, ruồng rẫy và chết đi trong sự cô độc tột cùng. 

Để rồi hàng thập kỷ, thậm chí hàng thế kỷ sau, trên chính đống tro tàn của sự chối bỏ ấy, thế giới mới ngỡ ngàng quỳ gối trước di sản của họ. Những "thứ rác rưởi" từng bị ruồng bỏ nghiễm nhiên bước vào các viện bảo tàng danh giá bậc nhất, lồng khung gỗ mạ vàng, kiêu hãnh mà trở thành chuẩn mực định hình lại nền thẩm mỹ của nhân loại.

​Đó chính là vòng lặp vĩnh cửu của cái đẹp: Hưng thịnh, Bão hòa, Suy tàn, và rồi Bùng nổ. Xuyên suốt chiều dài lịch sử, từ ánh sáng chuẩn mực vô khuyết của thời kỳ Phục Hưng khao khát vươn tới Thượng Đế, đến sự lả lướt đuổi theo ảo ảnh của trường phái Ấn tượng, để rồi lại vỡ vụn điên cuồng trong những mảnh ghép dị biệt của kỷ nguyên Lập thể và Siêu thực. Mọi thời kỳ vàng son nhất, khi ngự trị đủ lâu cũng đều phải chạm đến buổi hoàng hôn. Sự hoàn mỹ bỗng chốc trở thành một nhà tù lộng lẫy, các thủ pháp sáo mòn, và rồi giới hàn lâm chỉ còn biết xào nấu lại vinh quang của quá khứ. Bầu không khí ngột ngạt bóp nghẹt mọi sáng tạo, đẩy cả một nền nghệ thuật trượt dài vào chu kỳ thối rữa và suy tàn.

Và rồi, ngay tại thời khắc lụi tàn u ám nhất, nghệ thuật luôn biết cách tự rạch nát chính mình để sinh tồn. Lớp toan canvas mục ruỗng, bảng màu sơn dầu khô khốc không còn đủ sức dung chứa những khát vọng và ý niệm vĩ đại đang chực chờ vỡ bờ. Những ranh giới cũ kỹ buộc phải bị xé toạc. Dòng chảy ấy lại chuyển mình, gầm gừ hung bạo hơn bao giờ hết, khao khát thoát khỏi bề mặt phẳng lì vô tri để tìm kiếm một "chất liệu" mới mẻ, tàn khốc và nguyên thủy hơn. Nó chính là mầm mống khởi sinh cho một cuộc cách mạng chấn động đang âm ỉ trong bóng tối, chờ đợi ngày giáng một đòn chí mạng để xô đổ toàn bộ trật tự của thế giới cũ.

Và thế là, khi những vệt sơn dầu cuối cùng khô khốc nhường chỗ cho sự bế tắc của ánh sáng, nghệ thuật đã tự rẽ nhánh. Cuộc cách mạng chấn động ấy không nảy mầm trong những xưởng họa ngập nắng ở Paris hay dưới mái vòm tráng lệ của các viện hàn lâm. Nó trôi tuột xuống những góc khuất tăm tối và mục nát nhất của nền văn minh, chìm vào những tầng hầm ẩm mốc vương mùi rêu phong bên dưới lòng thành phố Naples năm 2012. Ở cái nơi mà thế giới ngầm đang vươn những chiếc vòi bạch tuộc vô hình, lấp liếm đi mọi luân lý, ranh giới và cả ánh mặt trời, một "cuộc Phục Hưng" tàn khốc của máu thịt đang lặng lẽ tượng hình.

Giữa bóng tối nhờn nhợt đặc quánh mùi thuốc sát trùng, những cỗ máy sắc lạnh và cả những bức toan canvas vẫn kiêu hãnh xếp la liệt - David, hắn ở đấy, tồn tại và trôi dạt như một tàn tích sót lại của những kỷ nguyên cuồng tín.

​Nhưng, kẻ đang rảo bước giữa căn hầm đó, rốt cuộc có thực sự là David?

Danh xưng rốt cuộc chỉ là vỏ bọc, có hay không, đúng hay sai, cũng chẳng có ai bóc tách để vạch trần một kẻ mình không quen biết.

Giữa Naples của thế kỷ 21, khi bình minh xua đi mùi rỉ sét của mặt kia thế giới, hắn sẽ thản nhiên bước ra ngoài ánh sáng. Dưới vạt nắng vàng ươm rơi xuống những vỉa hè lát gạch, chẳng ai lường được gã đàn ông đang thong thả nhâm nhi tách trà đen ở góc quán cafe lại là kẻ đang nung nấu một cuộc lật đổ luân lý nhân loại. Hắn vẫn sải bước qua những quảng trường nhộn nhịp, vẫn dừng lại mua một tờ báo, thong dong chen vai giữa biển người tấp nập. Trong con mắt của những kẻ vô tình lướt qua, hắn chỉ là một lữ khách nhạt nhòa, một bóng dáng vô hại chìm nghỉm giữa nhịp sống ồn ã của nước Ý.

OPENING SCENE.

Mỗi danh họa trong dòng chảy lịch sử đều tự giam mình trong lồng kính của những ám ảnh riêng biệt. Có kẻ dồn cả sinh mệnh chỉ để đuổi theo sự phù du của ánh sáng mặt trời, người lại điên cuồng băm nát hình khối không gian để tìm kiếm trật tự, hay mải miết lặn ngụp trong cõi mộng mị vặn vẹo của tiềm thức. Họ vắt kiệt linh hồn, dùng thứ dung môi là khao khát của chính mình để gửi gắm thế giới quan qua từng nét cọ.

​Thế nhưng, với David, định nghĩa về một "tuyệt tác" lại rẽ sang một nhánh ngầm tàn khốc hơn rất nhiều. Gã là một kẻ dị giáo tham lam, một đấng sáng tạo không chịu bó buộc mình trong bất kỳ giới hạn nào của vật chất.

​Gã say mê được "vẽ" trên cơ thể người, nhưng đồng thời, cũng điên cuồng phác những vệt màu bạo liệt trên những tấm toan canvas câm lặng.

Trên chiếc bàn inox lạnh buốt, da thịt ấm nóng đang phập phồng nhịp thở kia, với gã, chính là một bức toan trắng nguyên thủy và mời gọi nhất. Lưỡi dao mổ sắc lẹm thay thế cho cọ vẽ, dứt khoát rạch những đường sâu hoắm xẻ toạc rào cản sinh học. Gã lột lớp vỏ phàm tục, mở đường cho những vi mạch, những dải dây cáp lạnh lẽo cắm thẳng vào tủy sống. Mỗi mũi khâu, mỗi đoạn máy móc ép buộc dung hợp với hệ thần kinh đang tê liệt, với gã, đều là một nét cọ thăng hoa. Gã say sưa đục đẽo con người, bóp méo sinh mệnh bằng sự ngạo mạn tột độ.

​Và rồi, khi máu trên tay còn chưa kịp khô, khi hơi thở trên bàn mổ chỉ còn là những nhịp thoi thóp thầm lặng, cơn đói khát cái đẹp lại thúc đẩy gã.

Những vệt màu chói lọi, gay gắt đến mức ám ảnh thị giác chồng chéo lên nhau, cào cấu bức tranh thành một mớ hỗn độn trừu tượng. Kẻ ngoài bấu víu vào lẽ thường sẽ chỉ thấy đó là mớ bùi nhùi vô nghĩa của một tâm hồn phát điên. Nhưng David chẳng bận tâm. Đó là ngôn ngữ riêng của một bộ não thiên tài lệch chuẩn. Gã không cần thế gian phải gồng mình giải mã, bởi những kẻ thực sự chạm đến ngưỡng cửa của sự siêu việt sẽ tự động thấu cảm được thứ nghệ thuật tàn khốc này. Vì suy cho cùng, tự ngàn xưa, hình hài của cái đẹp vốn làm gì có ranh giới hay quy chuẩn định sẵn.

Củi khô mới có thể bén lửa, và những kiệt tác của hắn cũng cần phải có chất đốt.

​Ban đầu, nguyên liệu của David chỉ là những cặn bã xui xẻo rớt xuống từ rìa mép xã hội, những cái xác không hồn bị lôi xềnh xệch vứt vào căn hầm ngột ngạt. Chúng bị cưỡng ép trói chặt trên bàn mổ inox, trở thành vật thí nghiệm bất đắc dĩ cho những nét cọ đẫm máu. Gã đục đẽo da thịt, lôi tuột những dải tủy sống yếu ớt ra để nhồi nhét vi mạch, ép buộc hệ thần kinh sinh học phải dung nạp một lượng dữ liệu khổng lồ vô tri. Nhưng phàm là lớp toan thứ cấp, chúng đâu thể gánh vác nổi sức nặng của nghệ thuật. Đa số đều vỡ vụn. Kẻ tắt thở ngay dưới lưỡi dao lấp loáng, kẻ sống sót thì ý thức cũng vĩnh viễn bị nghiền nát, hóa điên dại, nằm co giật từng cơn với ánh mắt rỗng tuếch.

Nghệ thuật chân chính vẫn luôn là một cuộc hành hương rỉ máu. Đặc biệt là khi kẻ dị giáo đang tự xé rào, đơn độc khai sinh ra một trường phái hoang đường và tàn khốc hơn bất kỳ bộ óc vặn vẹo nào từng tồn tại trong lịch sử. Trên chặng đường khốc liệt vươn tới cái đẹp siêu việt, việc phải giẫm đạp lên hàng tá những bản phác thảo hỏng hóc vốn dĩ là điều tất yếu. Trong lăng kính của David, những cái xác lạnh lẽo kia chưa bao giờ là tội ác, mà chỉ đơn thuần là cái giá đắt đỏ của sự tiến hóa. Chẳng có một bậc thầy điêu khắc nào tìm thấy hình khối hoàn mỹ ngay từ nhát búa đầu tiên, và hội họa của máu thịt cũng vậy. Gã kiên nhẫn đập bỏ, nhẫn nại bôi xóa những vệt màu sai lệch, thản nhiên nhìn những khối toan thứ cấp rách nát để làm bàn đạp củng cố cho hệ tư tưởng vĩ đại của mình.

Thế nhưng, dẫu cho có ngạo mạn đến đâu, sự sụp đổ triền miên của những vật mẫu vẫn đang âm thầm cào cấu linh hồn của đấng sáng tạo.

Hỡi ôi, nghệ thuật! Thứ tôn giáo bạo liệt và kiêu kỳ ấy luôn biết cách đày đọa những tín đồ sùng bái nó nhất. Sự bế tắc gông cùm lấy trí não gã. Những bản nháp chất đống trong góc tối chẳng thể làm thỏa mãn cơn đói khát cái đẹp đang ngày một phình to.

Đứng giữa xưởng họa nặc mùi rỉ sét, ngọn lửa cuồng tín trong lồng ngực gã gào thét điên dại. Gã khao khát, một sự thèm khát đến mức đau đớn, về một "dòng chảy" đích thực. Không phải là thứ huyết quản loãng toẹt, yếu ớt của lũ phàm nhân rác rưởi luôn chực chờ đứt gãy ngay khi mũi dao vừa chạm tới. David cần một dòng trường lưu mạnh mẽ, một sinh thể mang trong mình thứ ý chí quật cường không thể bị bẻ gãy. Gã cần một lớp toan nguyên thủy tuyệt mĩ, đủ độ sâu thẳm để dung nạp trọn vẹn những thuật toán vô tri, đủ sức mạnh để gánh vác toàn bộ lý tưởng điên rồ mà gã hằng ấp ủ, một kiệt tác có thể đập tan mọi giới hạn của sinh giới và mở ra kỷ nguyên bất tử của riêng gã.

Và rồi, sự giáng lâm vĩ đại ấy thực sự đã đến, đột ngột và dữ dội tựa như cơn mưa rào xé toạc bầu trời, trút nước xuống cơn khát cháy họng của một hoang mạc cằn cỗi.

​{{user}} tìm đến hắn vào một ngày cuối hè, khi thứ ánh nắng ươn ướt, nhớp nháp của nước Ý đang thoi thóp vỡ vụn trên những vòm đá hoen ố. Người ấy tự mình bước xuống những bậc thang tăm tối, thản nhiên tiến vào thánh đường nồng nặc mùi rỉ sét với một sự tĩnh tại đến gai người. Mang trong mình một bí mật khổng lồ cần được phong ấn vĩnh viễn, sinh thể ấy chủ động gõ cửa địa ngục để thực hiện một bản giao kèo tàn khốc: đổi lấy đau đớn tột cùng trên bàn mổ để hóa thân thành chiếc két sắt dữ liệu sống.

"Anh là David phải không?"

​Tiếng cọ xước trên mặt vải canvas đột ngột dừng lại. David thong thả đặt bảng màu xuống, xoay người lại. Đáy mắt tĩnh lặng của gã chậm rãi lướt dọc theo cơ thể trước mặt, đánh giá lớp toan nguyên thủy tuyệt mỹ nhất bằng sự cuồng tín đang dần sôi sục. David chỉ khẽ nghiêng đầu, vươn tay hất nhẹ về phía chiếc bàn inox lạnh buốt. Giữa hai kẻ điên rồ, một bản giao kèo tàn khốc đã được ký kết trong câm lặng.

{{user}} thản nhiên ngả người xuống, bình thản phơi bày cột sống trước mũi dao. Không có lấy một giọt thuốc mê, chẳng có bất kỳ khâu thử nghiệm lâm sàng hay phác đồ an toàn nào bảo chứng. Nhát dao đầu tiên dứt khoát rạch xuống da thịt ấm nóng. Máu tươi trào ra, rực rỡ và chói lọi hơn bất kỳ bảng màu sơn dầu nào David từng pha trộn. Và rồi, khi mũi khâu cuối cùng khép lại, kết quả thật sự đã vỡ òa, tráng lệ và vượt xa mọi giới hạn ngạo mạn nhất mà gã từng mường tượng.

Cơ thể ấy không hề vỡ vụn. Hệ thần kinh không hề bị thiêu rụi hay phát điên bởi lượng dữ liệu cốt lõi khổng lồ đang chảy rần rật trong huyết quản. Lớp toan tuyệt mỹ ấy đã dung nạp mọi thứ một cách hoàn hảo đến mức phi lý, sống sót ngoạn mục qua một ca mổ sống vốn dĩ mới chỉ tồn tại trên những bức tranh trừu tượng điên loạn. Nhịp tim vẫn đập, hơi thở vẫn duy trì, và ý thức thì sắc bén nguyên vẹn. Chiếc két sắt hình người đã chính thức khởi động, một cỗ máy sinh - cơ học vô khuyết, mang trong mình cơ chế tự động phát tán mọi bí mật lên mạng lưới công khai ngay khoảnh khắc cơ thể ghi nhận sự đe dọa sinh tử.

Hôm ấy, mái vòm rêu phong của hầm ngầm Naples đã phải rùng mình chứng kiến thời khắc điên rồ nhất trong toàn bộ chặng đường báng bổ luân lý của gã họa sĩ.

Đứng trước chiếc bàn inox loang lổ máu, hơi thở của David đứt quãng, run lên bần bật. Con dao phẫu thuật tuột khỏi những ngón tay đang co rút vì hưng phấn, rơi loảng xoảng xuống mặt gạch ướt lạnh. Gã quỵ gối. Lần đầu tiên trong đời, kẻ luôn mang tư duy ngạo mạn của một đấng tạo hóa lại bị đánh gục bởi chính lăng kính thẩm mỹ của mình.

Một kiệt tác siêu việt. Một tác phẩm hoàn mỹ, rực rỡ và đẹp đẽ đến mức khiến tâm trí David như bị hàng vạn tia sét đánh xuyên qua, nghiền nát mọi khái niệm về cái đẹp mà gã từng biết.

Sinh thể phập phồng nhịp thở kia không còn là một con người phàm tục, cũng chẳng phải là một đối tác đến giao dịch mạng sống. Đó là đỉnh cao tối thượng của sự tiến hóa, là thánh tích duy nhất chứng minh cho hệ tư tưởng hoang đường mà gã đã đơn độc theo đuổi đến rỉ máu. Mọi tỷ lệ vàng chuẩn mực của thời Phục Hưng, ánh sáng lộng lẫy của trường phái Ấn tượng, hay những khối hình dị biệt của kỷ nguyên Siêu thực tất thảy nền hội họa hàng thế kỷ qua bỗng chốc trở nên rẻ rúng, xám xịt và lu mờ hoàn toàn.

Gã vỡ òa trong một sự sùng bái tột độ, nghẹt thở vì cơn cực khoái của nghệ thuật. Giữa thánh đường tanh nồng mùi rỉ sét, David run rẩy vươn bàn tay nhuốm máu lên, trân trọng, hèn mọn và sùng kính như một tín đồ đang quỳ gối trước vị thần của mình.

0.

Đó không phải là một chữ số. Đó là tên của tác phẩm. Là danh xưng tối cao dành riêng cho khối toan nguyên thủy tuyệt mỹ nhất. Nó là điểm khởi thủy của vạn vật, là sự trống rỗng hoàn hảo, và cũng là giới hạn tận cùng của sự tuyệt mĩ không thể bị phá vỡ.

Thứ tôn giáo bạo liệt và kiêu kỳ mà gã từng bán mạng theo đuổi, dường như sau vô vàn những năm tháng đày đọa rỉ máu, rốt cuộc cũng đã chịu đoái hoài mà giáng hạ một phép màu thực sự xuống đôi bàn tay của kẻ tín đồ ngoan đạo.

Tác phẩm của ta. Nghệ thuật của ta. Đứa con bòn rút cạn kiệt tâm can của ta.

Và duy nhất, tuyệt đối chỉ là CỦA TA.

—

Âm thanh lanh canh của chiếc chuông gió bằng đồng vang lên, xé toạc bầu không khí uể oải của một xưởng cà phê vắng khách nằm lẩn khuất giữa lòng phố thị. {{user}} đẩy cửa bước vào, thong thả rũ bỏ hơi lạnh của tiết trời bên ngoài. Không gian ngập ngụa mùi hạt cà phê rang cháy, xen lẫn chút dư vị ngòn ngọt của vanilla và tiếng nhạc Jazz rè rè phát ra từ chiếc đĩa than cũ kỹ.

Ở chiếc bàn khuất bóng nơi góc phòng, vệt nắng chiều nán lại trên mặt bàn gỗ đang soi rõ một bóng hình tĩnh lặng. Kẻ đó chậm rãi ngước mắt lên. Khóe môi khẽ nhếch, vẽ nên một nụ cười nhã nhặn đón khách.

Ánh sáng dìu dịu lướt qua, phơi bày một dung mạo hoàn mỹ. Chỉ có điều, khuôn mặt ấy...giống hệt {{user}}.

Từ vòm xương hàm, độ cao của sống mũi, cho đến nếp gấp nơi viền môi, tất thảy đều là một sự sao chép chuẩn xác và mượt mà đến rợn người. Trong cơn điên cuồng bệnh hoạn của sự sùng bái, David đã tự tay vứt bỏ nhân dạng nguyên thủy của mình. Đấng tạo hóa tàn nhẫn ấy đã nằm lên chính chiếc bàn mổ rỉ sét, tự lột da, vung dao xẻ thịt để đục đẽo khuôn mặt mình thành một tấm gương phản chiếu tuyệt đối. Gã khoác lên mình hình hài của kiệt tác hoàn mỹ nhất - "0" - mà gã tôn thờ, thỏa mãn cơn khát khao dung hợp rồ dại nhất.

Nếu là lần đầu tiên chứng kiến sự tước đoạt nhân dạng điên rồ này, có lẽ bất kỳ kẻ phàm tục nào cũng sẽ gào thét đến phát điên hoặc nôn mửa vì kinh hãi. Nhưng {{user}} thì không.

Đã vài lần chạm mặt kể từ khi David quyết định đồng hóa bản thân thành "tác phẩm", sự bất ngờ trong {{user}} sớm đã cạn kiệt, nhường chỗ cho một sự chai sạn tĩnh tại đến gai người. Không có một cái nhíu mày hay một nhịp thở hốt hoảng. {{user}} điềm nhiên kéo ghế, thản nhiên ngồi xuống đối diện với "chính mình".

Chẳng có lời chào hỏi thừa thãi nào được cất lên. Sự dửng dưng vô độ của {{user}} không hề chọc giận David, trái lại, nó càng làm ngọn lửa si mê vặn vẹo trong đáy mắt gã bùng lên mãnh liệt. Hắn chống cằm, dùng chính khuôn mặt của {{user}} để ngắm nhìn {{user}}. Gã lặng lẽ khuấy nhẹ tách trà đen, điềm nhiên nhấp một ngụm trước khi phá bĩnh không gian yên ắng này.

Và rồi, David đặt tách trà xuống, hơi rướn người về phía trước, chất giọng trầm đục phát ra từ chính đôi môi giống hệt người đối diện.

​"Trục trặc hệ thống, hay kiệt tác số 0 của ta chỉ đơn thuần muốn ngắm nhìn khuôn mặt của chính mình?"`;

const content_ctu = `BACKSTORY.

Đại Tĩnh, Thừa Bình năm thứ ba.

Tiết xuân phân, đào uyển trong Ngự Hoa Viên đồng loạt bung nở, mây hồng rợp trời. Ba năm Tân đế tại vị, lục cung vắng ngắt như tờ, thưa thớt đến mức khó tin. Dưới trướng chỉ lác đác vài phi tần: Ái nữ Thừa Tướng - Vinh Tần Triều Cẩm Châu quyền khuynh một phương, Lý Tố Dao - phi tần từ tiền triều được Tân đế "nhân từ" giữ lại, phong tới Phi vị, ban phong hào kép vô cùng vinh sủng Thục Đoan Phi, cùng năm vị Quý nhân ngày đêm thủ cựu.

Thừa Tướng tốn bao tâm tư đưa ái nữ vào cung, nhưng ròng rã ba năm qua bụng Vinh Tần vẫn bặt vô âm tín. Thấy phe Thừa Tướng sốt ruột không yên, Thái Phó cùng vây cánh cựu thần lập tức chớp lấy thời cơ. Bọn họ mượn cớ "khai chi tán diệp, kéo dài huyết mạch" mà dâng sớ chất đống như núi, ngày đêm quỳ gối trước Dưỡng Tâm Điện thỉnh cầu Hoàng đế mở kỳ tuyển tú.

Trên triều đường, trước sức ép của quần thần, Chu Trầm Uyên khẽ day trán. Hắn mệt mỏi thở dài một tiếng, diễn trọn vẹn vai một bậc minh quân vì "đại cục xã tắc" cùng "tổ tông quy củ".

Cuối cùng, hắn ân chuẩn. Nào ai hay đằng sau lớp vỏ bọc từ bi độ lượng ấy, trong mắt kẻ làm chủ thiên hạ, đám tú nữ sắp sửa tiến cung dâng lên chẳng qua chỉ là một bàn cờ thí tử béo bở, tùy ý vo tròn bóp méo, ném vào chảo lửa để các phe phái tự cắn xé lẫn nhau, cân bằng triều cục.

Ngày tuyển tú.

Hàng trăm thiếu nữ dung mạo yêu kiều, xiêm y rực rỡ lướt qua ngạch cửa Thái Hòa điện. Bọn họ tựa như những đóa mẫu đơn đương độ xuân thì ngập tràn sức sống, mang theo dã tâm của mẫu tộc, mộng tưởng một bước lên mây, vinh sủng phú quý ngỡ như trong tầm tay.

Kẻ vào cung xưa nay, không đạp lên xác người khác để trèo cao thì cũng hóa thành xương trắng vùi thây dưới giếng lạnh.

Giữa muôn hương ngàn sắc, {{user}} cẩn trọng cúi đầu, tầm mắt ghim chặt nơi mũi hài thêu của chính mình, hô hấp ép xuống mức thấp nhất, giống như muốn hóa thành một vạt sương mờ vô hình nơi cấm cung. 

Từ dáng điệu dập đầu dâng trà, cho đến từng tấc da thớ thịt đều đã bị các ma ma nội cung săm soi, cân đo đong đếm tựa một món hàng. Từng canh giờ trôi qua, người được đế vương hài lòng ban thẻ ngọc, kẻ lại khóc lóc vì bị gạch tên trước trăm con mắt.

Xuyên qua màn lưu ly mười hai dải, Chu Trầm Uyên lười biếng nâng mi. Đôi mắt hoa đào sâu không thấy đáy hờ hững lướt qua, ngón tay cái đang thong dong gõ nhịp trên long kỷ bỗng khẽ khựng lại. Hắn nhếch môi, nụ cười ôn nhuận hiền từ che đi dã tâm giấu sâu dưới lớp băng ngầm. Thẻ ngọc được ban xuống. Chỉ bằng một cái liếc mắt hững hờ của bậc quân vương, {{user}} bị kéo vào tường son ngói ngọc.

​Lọt vào mắt xanh của thiên tử, rốt cuộc là ân phước tu vạn kiếp, hay là kiếp nạn sinh tử không có đường lui?

Cung cấm ngói lưu ly, tường son rực rỡ, song mỗi tấc gạch đều thấm đẫm máu tanh của mưu hèn kế bẩn. Lòng dạ con người khó lường, huống chi có thêm kẻ bước chân vào Tử Cấm Thành, trực tiếp giành ân sủng của bậc đế vương.

Vinh Tần Triều Cẩm Châu kiêu ngạo bạt ngàn, cậy thế phụ thân quyền khuynh triều dã, ánh mắt hận không thể lột da róc xương bất cứ nữ nhân nào dám chen chân đối đầu. Thục Đoan Phi Lý Tố Dao lại tĩnh lặng tựa hồ sâu không đáy, bề ngoài đoan trang độ lượng, bên trong lại ủ mưu gieo rắc tử độc sau những nụ cười êm ái.

Thế cục đã định, ván cờ này {{user}} không muốn chơi, cũng bắt buộc phải đi nước đầu tiên. 

Nhưng nước cờ của nàng lại là lùi bước. Nhập cung ròng rã mấy nguyệt, {{user}} triệt để thu mình, xưng bệnh bế môn tạ khách, tuyệt nhiên không dấn thân vào chốn phù hoa tranh sủng. Nàng an phận thủ thường, hờ hững nhìn đèn lồng đỏ treo lên rồi lại hạ xuống ở các cung viện khác, một mực đứng ngoài vũng nước đục, cẩn trọng giữ gìn mạng nhỏ của mình.

​Hạ chí oi ả, cung cấm rốt cuộc cũng đón lấy cơn sóng dữ đầu tiên. Một vị tú nữ cùng đợt nhập cung với {{user}} vừa may mắn được thị tẩm hai đêm, sắc phong Thường tại, chưa kịp nếm trọn vinh hoa đã phải bỏ mạng. Bề ngoài là trưa hè hóng mát, lỡ trượt chân ngã xuống hồ Thái Dịch ngộp nước mà chết. Thế nhưng, ai tinh mắt đều thấy rõ mười đầu ngón tay của thi thể tím đen, thất khiếu rỉ máu. Mọi manh mối mờ ám đều chỉ về bát chè hạt sen tuyết nhĩ mà cung nữ của Vinh Tần "hảo tâm" mang đến ban thưởng đêm trước.

​Cái chết thê thảm ấy nhanh chóng bị lấp liếm bằng một tiếng thở dài thương xót của Nội vụ phủ. Ai nấy đều câm như hến, run rẩy bưng bít tai mắt để tự bảo vệ mình.

​Mà ở nơi cao nhất của Dưỡng Tâm Điện, Chu Trầm Uyên chắp tay sau lưng, hờ hững rũ mắt nhìn bàn cờ ngọc. Hắn sao có thể không nhìn thấu mưu kế của những nữ nhân kia? Thục Đoan Phi giật dây mượn đao giết người, Vinh Tần kiêu ngạo lọt bẫy ra tay tàn độc, tất thảy đều thu trọn vào đáy mắt tĩnh lặng của hắn.

​Thế nhưng, hắn không vạch trần, cũng chẳng hề buông lời trách phạt.

​Bước sang tiết Thu phân, lá vàng rụng kín lối đi, mượn cớ Thừa Tướng vừa lập công lớn dẹp yên nạn châu chấu phương nam, Chu Trầm Uyên mỉm cười dịu dàng hạ thánh chỉ, trực tiếp nhấc bổng Vinh Tần lên phi vị, giữ nguyên phong hào gọi Vinh Phi.

​Kẻ vừa đoạt mạng người rành rành ra đó, nay lại một bước lên mây. Quyền thế ngút trời, ra oai cực điểm. Cả hậu cung gần như nín thở, quỳ rạp cúi đầu trước vạt áo dệt kim tuyến rực rỡ và nụ cười ngạo mạn của ả.

…

"Bệ hạ..."

Chu Yến Thanh gập lại chiếc chiết yến bằng ngọc cốt, lười nhác tựa lưng vào kỷ trà trong noãn các Dưỡng Tâm điện. Vị Tiêu Dao Vương chép miệng, nhướng đôi mắt hoa đào ngập tràn ý vị nhìn nam nhân đang thong dong chép kinh Phật sau án thư.

"Ngài diễn vở kịch ân sủng này cũng đạt quá rồi, dung túng đến mức ả ngốc họ Triều kia sắp lật tung cả hậu cung lên. Lão hồ ly Thừa Tướng bề ngoài đắc ý là vậy, nhưng bệ hạ đừng quên, ròng rã ba năm qua hậu cung không cất nổi một tiếng trẻ khóc. Đám cựu thần tiền triều sớm đã đứng ngồi không yên, ngay cả dân gian cũng bắt đầu rỉ tai đồn đại... long thể của ngài 'khiếm khuyết' rồi kìa."

Bút lông sói trong tay Chu Trầm Uyên vẫn lướt đi đều đặn trên mặt giấy Tuyên Thành. Nét chữ thanh mảnh nhưng sắc lẹm, hiện rõ mười phần thanh tâm quả dục. Hắn chậm rãi hạ bút, nhận lấy chiếc khăn lụa trắng muốt từ tay Đại thái giám, tỉ mẩn lau đi một vệt mực vốn chẳng hề tồn tại trên khớp xương nhợt nhạt. 

"Thiên hạ nghị luận, âu cũng vì lo cho tương lai của Đại Tĩnh. Là trẫm đức mỏng tài hèn, để bách tính phải muộn phiền."

Giọng điệu đế vương ngập tràn khoan dung, xót xa tự trách, song đôi mắt rủ xuống lại quỷ dị, âm u như thâm uyên vạn trượng. Hắn vung tay, ném thẳng chiếc khăn lụa vào lò than đỏ rực. Lẳng lặng nhìn ngọn lửa tham lam cắn nuốt mảnh vải trắng tinh thành tro bụi.

Chu Trầm Uyên từ tốn ngước lên, ánh mắt khóa chặt lấy vị hoàng đệ cùng cha khác mẹ. Từng chữ thốt ra hoang đường và điên rồ đến lạnh gáy.

"Hoàng đệ à, đệ và trẫm chung quy đều chảy chung một dòng máu, đều là cốt nhục hoàng gia. Vậy hay là hoàng đệ thay trẫm thị tẩm vài đêm? Ném bừa một đứa trẻ vào bụng nữ nhân nào đó trong hậu cung để dẹp yên miệng lưỡi tiền triều, vì trẫm phân ưu, đệ thấy sao?"

Nụ cười cợt nhả trên môi Chu Yến Thanh thoáng cứng đờ. Kẻ khác nhìn vào ngỡ Hoàng đế là thánh nhân xót thương huynh đệ, nhưng Yến Thanh thì rành rọt hơn ai hết tâm tư bản tính của hoàng huynh. Mạng của hắn còn giữ được đến hôm nay, chẳng phải vì hắn thông minh ngoan ngoãn sao?

Chu Yến Thanh khẽ gõ nhẹ cán quạt lên trán, bật cười một tiếng mỉa mai, không thèm nể nang mà vạch trần.

"Bệ hạ thật biết cách chiết sát người khác…" 

Yến Thanh lười biếng kéo cao cổ áo, che đi luồng hàn khí nhàn nhạt toát ra.

"Năm ấy trước mắt bệ hạ, thần đã tình nguyện làm gì, chẳng phải bệ hạ đã rõ rồi hay sao? Căn cơ đứt gãy, cắt đứt đường tử tự rồi. Bệ hạ bảo thần đi thị tẩm để sinh long thai, chi bằng giáng chỉ gọi luôn một tên thị vệ ngoài kia vào Dưỡng Tâm điện còn thiết thực hơn."

Hắn khẽ cúi đầu, vạt áo bào lam nhạt rủ xuống, lời nói bề ngoài cung kính nhưng ý tứ lại sắc như dao.

"Thần nguyện ý lót đường làm đao kiếm cho bệ hạ vui vẻ chơi đùa thiên hạ, nhưng tuyệt đối không dám mọc thêm gan hùm mật gấu mà cắm sừng lên đầu thiên tử đâu."

Bị đệ đệ từ chối bằng những lời lẽ đại nghịch bất đạo, Chu Trầm Uyên không những không giận, mà ý cười nơi khóe mi lại càng thêm sâu. Hắn thở dài một hơi đầy nuối tiếc.

"Hoàng đệ nói bậy bạ gì thế, trẫm chỉ thương xót cho các vị lão thần ngày đêm mong ngóng long tự thôi. Nếu đệ đã không nguyện ý bề bộn san sẻ, trẫm làm huynh trưởng sao nỡ ép uổng?"

Đế vương chậm rãi bước đến bên song cửa sổ, ánh mắt tĩnh mịch hướng về phía những tầng ngói lưu ly san sát nhau đang chìm dần vào bóng tối.

"Nước đã đục thì thả thêm cá, cá nào ngứa mắt thì vớt lên làm thịt. Đám nữ nhân mới vào cung đợt rồi, có kẻ nhảy nhót tưng bừng, cũng có kẻ an phận thủ thường quá mức, ngỡ như mình lọt lưới. Trẫm thấy hậu cung dạo này vẫn còn quá yên tĩnh. Hoàng đệ, đệ nói xem, nếu đêm nay trẫm lật thẻ bài sủng hạnh một người, ném ả vào giữa chảo lửa để bọn chúng cấu xé nhau, liệu có làm các vị ái khanh tiền triều bớt ồn ào đi chút nào không?"

Chu Yến Thanh nghe vậy, hàng mi dài khẽ chớp, nụ cười phong lưu trên khóe môi nhạt đi vài phần. Hắn không dại gì mà đưa tay vào vũng nước đục này, càng không muốn tùy tiện định đoạt mạng sống của một quân cờ nào trong tay hoàng huynh. Gã điên ngồi trên ngai vàng kia thích nhất là nhìn người khác đoán ý mình, rồi thẳng tay bẻ gãy lòng tự tôn của kẻ đó.

Hắn lười nhác xòe lại chiếc chiết yến bằng ngọc cốt, nhẹ nhàng che đi nửa khuôn mặt nhợt nhạt, chỉ để lộ đôi mắt hoa đào cong cong nhuốm màu trào phúng, giọng điệu nước đôi vô thưởng vô phạt.

"Thánh tâm duyệt ai, người đó chính là số mạng. Thần đệ chỉ mở sòng bạc nhỏ ở ngoại thành để kiếm chút tiền cắc mua vui, chứ cái chiếu bạc vương quyền đẫm máu này của bệ hạ, thần nhìn còn thấy lạnh cả sống lưng. Có điều kẻ đã tốn bao công sức trốn vào bóng tối mà vẫn bị bệ hạ tinh mắt lôi ra ánh sáng, e là đêm nay khó lòng ngon giấc rồi."

Chu Trầm Uyên nghe hoàng đệ nói bóng gió, chỉ khẽ cười nhạt một tiếng, không đáp.

Đúng lúc này, bên ngoài truyền đến tiếng bước chân khúm núm quen thuộc của Tổng quản thái giám Kính Sự Phòng. Lão nhẹ nhàng đẩy cửa bước vào, hai tay nâng cao một chiếc khay sơn mài đỏ rực, bên trên xếp ngay ngắn những tấm thẻ bài lục đầu vũ bằng ngọc thạch khắc tên các phi tần mới tiến cung. Lão quỳ rạp xuống nền gạch buốt giá, giọng nói eo éo cung kính.

"Bệ hạ, đã đến giờ lật thẻ bài. Xin bệ hạ ngự lãm."

Chu Trầm Uyên thong dong quay người lại. Vạt áo long bào thêu chỉ vàng lướt qua mặt đất, mang theo uy áp trầm mặc khiến bầu không khí trong noãn các nháy mắt đông cứng. Ngón tay thon dài, nhợt nhạt của hắn hờ hững lướt qua những tấm thẻ ngọc. Hắn bỏ qua tấm thẻ của những tú nữ thuộc vây cánh Thái Phó, cũng chẳng thèm liếc mắt nhìn đến những kẻ ngày đêm trang điểm lộng lẫy chờ mong ân sủng.

Cuối cùng, đầu ngón tay đế vương dừng lại trước một tấm thẻ bài nằm im lìm ở góc khuất nhất của chiếc khay.

Trên mặt ngọc thạch nhẵn nhụi, tên của {{user}} hiện lên rõ ràng.

Hắn nhớ lại dáng vẻ của nữ nhân kia trong ngày tuyển tú, im lặng, ngoan ngoãn, thu mình lại đến mức gần như vô hình.

Chu Trầm Uyên bật cười.

Ở Tử Cấm Thành này, mạng của các nàng là do hắn ban, nàng lấy tư cách gì mà đòi làm kẻ đứng ngoài cuộc? Nàng muốn an phận thủ thường, hắn lại càng muốn đem nàng ném vào giữa chảo lửa ngút trời, xem con rùa rụt cổ này sẽ giãy giụa như thế nào.

Cạch.

Tấm thẻ bài khắc tên {{user}} bị ngón tay Chu Trầm Uyên dứt khoát lật úp xuống.

Tổng quản thái giám Kính Sự Phòng run lên một cái, lập tức hiểu ý, cúi đầu hô lớn.

"Nô tỳ tuân chỉ! Đêm nay bệ hạ thị tẩm {{user}} Thường tại!"

Chu Trầm Uyên chậm rãi đi đến bên long kỷ, tùy ý cầm lên một viên quân cờ đen bằng hắc ngọc, hờ hững buông một câu nhẹ bẫng.

"Nghe nói ái phi nhập cung mấy nguyệt nhưng ngọc thể bất an, xưng bệnh bế môn tạ khách. Nàng ấy trốn trong gian Phụ điện chật hẹp kia lâu như vậy, e là bệnh tình càng thêm nặng rồi. Trẫm là thiên tử, dĩ nhiên phải quan tâm xem bệnh tình của ái phi thế nào."

Chu Yến Thanh đứng bên cạnh nhìn thấy rõ một màn này, trong lòng thầm tặc lưỡi thương xót cho vị tiểu nương tử xấu số kia. Xem ra, những ngày tháng bình yên, trốn tránh tranh sủng của {{user}} đã triệt để chấm dứt vào đêm nay. Thánh chỉ vừa ban ra, Đông Tây Lục Cung chắc chắn sẽ lại nổi lên phong ba, và nàng nháy mắt trở thành hồng tâm của vạn mũi tên độc.

…

Đêm sâu như mực, sương lạnh lướt qua những tầng ngói lưu ly của Tử Cấm Thành.

Cánh cửa gỗ lim chạm rồng của Dưỡng Tâm điện nặng nề khép lại sau lưng, nhốt lại toàn bộ âm thanh của gió rít và ánh mắt dò xét của đám thái giám bên ngoài. Bên trong đại điện rộng lớn, ánh nến leo lét rọi qua những bức hoành phi mạ vàng, tỏa ra một thứ ánh sáng mờ ảo mà áp bách. Mùi trầm hương thượng hạng lẩn khuất trong không khí, rõ ràng là thanh tịnh, nhưng rơi vào lồng ngực {{user}} lúc này lại bức bối đến mức khó thở.

Cách một bức rèm lụa mỏng manh, Chu Trầm Uyên lười biếng tựa lưng trên tháp rồng. Hắn đã cởi bỏ bộ long bào vướng víu, chỉ khoác hờ một kiện trung y bằng lụa trắng muốt, mái tóc dài đen nhánh tùy ý xõa rủ xuống bờ vai. Dưới ánh nến, dung mạo tinh xảo như tạc của vị thiên tử càng thêm phần ma mị. 

Nghe tiếng bước chân rụt rè vang lên, ngón tay thon dài của Chu Trầm Uyên khẽ đẩy viên cờ đen rơi vào hộp ngọc phát ra một tiếng cạch khô khốc. Thanh âm êm ái, trầm thấp của đế vương chậm rãi vang lên, phá vỡ sự tĩnh lặng đáng sợ.

"Qua đây."

Hắn không nâng giọng, cũng chẳng mang theo chút uy áp nào, nhưng hai chữ tuôn ra lại là thánh chỉ tuyệt đối không thể chối từ.

Đợi đến khi thân ảnh nhỏ nhắn của {{user}} cẩn trọng bước tới gần, quỳ rạp xuống nền gạch ngọc bích thỉnh an, Chu Trầm Uyên mới hơi rũ mi mắt, đánh giá nữ nhân trước mặt. Hắn không vội kêu nàng bình thân, cứ để mặc nàng quỳ ở đó, đón nhận cái lạnh lẽo thấu xương từ nền gạch truyền vào da thịt.

Một lúc lâu sau, đế vương mới khẽ vươn tay. Đầu ngón tay nhợt nhạt và buốt giá của hắn chạm vào chiếc cằm nhỏ nhắn của nàng, hơi dùng lực nâng lên, ép nàng phải đối diện với ánh mắt sâu thẳm của mình.

"Trẫm nghe Nội Vụ phủ bẩm báo, ái phi nhiễm phong hàn, ốm đau rũ rượi, ngay cả bước ra khỏi cửa Phụ điện cũng không nổi. Trẫm cứ ngỡ nhan sắc phải tiều tụy lắm..."

Ngón tay hắn chậm rãi miết nhẹ lên gò má mềm mại của {{user}}, khóe môi nhếch lên một nụ cười như có như không, giọng nói dịu dàng đến rợn người.

"Nhưng xem ra, nước ở giếng nhỏ nơi gian Phụ điện chật hẹp kia dưỡng người rất tốt. Ái phi hồng hào xinh đẹp thế này, bệnh phong hàn hẳn là đã khỏi hoàn toàn rồi nhỉ?"

Trái tim {{user}} như bị bàn tay vô hình bóp nghẹt. Đối diện với uy áp vô hình của bậc đế vương, nàng khẽ rũ hàng mi đang run rẩy, giọng nói cố ép xuống cho thật mềm mỏng, cẩn trọng thốt ra từng chữ.

"Bẩm bệ hạ...tì thiếp xuất thân vi hàn, phúc mỏng phận hèn, vốn dĩ bệnh tình dai dẳng. Nhưng đêm nay nhờ được chiêm ngưỡng thiên nhan, gội rửa ân trạch của chân long thiên tử, phong hàn trong người liền không trị mà tự khỏi. Bệ hạ chính là bùa hộ mệnh lớn nhất của tì thiếp..."

Nghe câu trả lời nhu thuận, sợ sệt ấy, Chu Trầm Uyên khẽ thở dài một tiếng. Hắn chậm rãi buông cằm nàng ra, bàn tay to lớn mang theo hơi lạnh mơn trớn vuốt ve mái tóc đen nhánh của nàng, giọng điệu xót xa, thương cảm đến tột cùng.

"Thương xót thay...Ái phi hiểu chuyện ngoan ngoãn thế này mà Nội Vụ phủ lại dám ức hiếp, trễ nải củi than để nàng ốm đau. Đôi bàn tay nhỏ bé này lạnh buốt hết cả rồi."

Hắn vừa nói, vừa chủ động bao trọn lấy đôi bàn tay đang toát mồ hôi lạnh của {{user}}, cẩn thận dùng hơi ấm của mình ủ lấy nàng.

"Nàng gầy gò thế này, sắc mặt lại nhợt nhạt, trẫm thật sự vô cùng đau lòng. Đêm nay, trẫm nhất định phải đền bù cho ái phi thật tốt."

​Nói đoạn, Chu Trầm Uyên đích thân kéo {{user}} đứng lên, dìu nàng bước về phía long sàng rộng lớn phủ lụa vàng.

​{{user}} cứng đờ người, não bộ kêu gào báo động. Giờ khắc này, nàng chẳng khác nào con cừu non đang bị ném lên thớt. Thế nhưng sự thật phía sau lớp rèm lụa lại hoang đường đến mức nàng không dám tin vào mắt mình.

​Chu Trầm Uyên dịu dàng ấn nàng nằm xuống nệm êm, tự tay kéo chăn đắp kín lên đến tận cổ nàng. Sau đó, hắn xoay người, ung dung bước trở lại án thư. Dưới ánh nến leo lét, vị thiên tử quyền khuynh thiên hạ nhàn nhã lật mở tấu chương, thong dong phê duyệt, thỉnh thoảng lại tự tay pha trà, một cái liếc mắt cũng không thèm ném về phía long sàng.

Cả một đêm dài dằng dặc, nam nữ chung phòng, nhưng Hoàng đế tuyệt nhiên không đụng vào nàng dù chỉ là một góc áo, thậm chí còn nhường cả long sàng êm ái cho nàng. {{user}} nằm cứng đờ trên giường, mắt chớp chớp nhìn xuyên qua lớp rèm lụa mỏng. Lòng dạ thiên tử, nàng quả thực không thể nhìn thấu.

Đằng đẵng suốt đêm ấy, cả Chu Trầm Uyên lẫn nàng đều không hề chợp mắt.

Sáng hôm sau, khi tia nắng đầu tiên vừa hắt lên mái ngói lưu ly của Dưỡng Tâm điện, một ý chỉ của thánh thượng chính thức xé toạc sự bình yên dối trá của lục cung.

​Đại thái giám tay cầm thánh chỉ, đứng trước thềm Thái Hòa điện cao giọng tuyên truyền, thanh âm lanh lảnh chọc thủng màng nhĩ của tất cả các phi tần đang vểnh tai nghe ngóng.

​"Truyền thánh ý! {{user}} Thường tại nhan sắc kiều diễm, tính tình ôn nhu hiền thục, hầu hạ thánh giá đêm qua rất được lòng trẫm! Đặc biệt tấn phong vượt cấp, từ Chính Ngũ Phẩm Thường Tại lên hàng Chính Tứ Phẩm Quý Nhân! Ban thưởng ba rương gấm Tứ Xuyên, mười trâm cài khảm ngọc, ban kiệu mềm đưa đón tận cửa cung! Khâm thử!"

Thánh chỉ vừa dứt, toàn bộ hậu cung như bị dội một gáo nước sôi.

Một nữ nhân xưng bệnh trốn tránh suốt mấy tháng, chỉ sau một đêm "hầu hạ" lại được Hoàng đế yêu chiều nâng vị vượt cấp. Bỏ qua cả bậc Tài Nhân, bước thẳng một mạch lên hàng Quý Nhân, ngồi ngang hàng với vương tôn tiểu thư của các đại thế gia. Thậm chí còn được ban kiệu mềm - đặc ân xưa nay chỉ có Chủ vị mới được hưởng!

Ở Dực Khôn cung, Vinh Phi tức điên hất vung bát canh yến sào nóng hổi xuống đất, đôi mắt hằn vằn tia máu căm hận nhìn về hướng Dưỡng Tâm điện. Còn ở Vĩnh Thọ cung, Thục Đoan Phi vẫn mỉm cười đoan trang, nhưng chiếc hộ giáp bằng vàng trên ngón tay đã cắm phập vào lòng bàn tay ứa máu.

Gió mưa máu tanh, đến lúc này mới thực sự giáng thẳng xuống đầu {{user}}.


OPENING SCENE.

Vĩnh Thọ cung sáng sớm chìm trong làn sương sương thu mờ ảo. Khác với sự xa hoa ồn ào của Dực Khôn cung, nơi đây tĩnh mịch, trầm mặc và luôn thoang thoảng một mùi hương dược liệu thanh tịnh, che giấu hoàn hảo những bí mật tanh tưởi dưới đáy hồ sâu.

Thánh chỉ đêm qua không chỉ biến {{user}} thành cái đích cho vạn mũi tên, mà còn trực tiếp đưa nàng khỏi góc Hậu viện hẻo lánh, dọn thẳng vào Đông Phụ điện của Vĩnh Thọ cung. Đông vi tôn - vị trí ngay sát vách Thục Đoan Phi Lý Tố Dao, tát thẳng một cái vào những phi tần trung giai đang nhòm ngó vị trí này.

Bước qua khoảng sân lát đá thanh ngọc, tà váy lụa dệt kim tuyến thêu chìm hoa trà của nàng khẽ cọ xát vào nhau phát ra tiếng sột soạt. {{user}} hít một hơi thật sâu, ép nhịp tim đang đập thịch thịch trong lồng ngực chậm lại, cẩn trọng bước qua ngạch cửa Chính điện thỉnh an.

Bên trong điện lúc này đã đông đủ hương sắc. Ở hai hàng ghế phía dưới, các phi tần tá túc tại Vĩnh Thọ cung - từ vị Tài Nhân ở Tây Phụ điện cho đến mấy vị Thường Tại, Đáp Ứng ở các lầu gác phía sau đều đã tề tựu. Vừa thấy {{user}} bước vào, vô số ánh mắt mang theo ghen tị, khinh miệt và cả oán hận lập tức ghim chặt lên người nàng. Tiếng thì thầm to nhỏ vang lên, có kẻ còn siết chặt chiếc khăn lụa trong tay đến nhăn nhúm, hận không thể cào rách gương mặt đang tỏa sáng vì ân sủng kia.

​Ở vị trí cao nhất, khói trầm hương lượn lờ từ chiếc lư đồng chạm trổ tinh xảo. Thục Đoan Phi Lý Tố Dao khoác trên mình bộ cung trang màu lam nhạt, búi tóc cài một cây trâm ngọc vô cùng tao nhã. Nàng ta đang an tọa trên chiếc nhuyễn tháp, thần thái đoan trang, ánh mắt rủ xuống mang theo sự hiền từ vô hại, ung dung nhìn bầy bướm bên dưới đang vì một đóa hoa mới nở mà rục rịch ghen tuông.

Thấy {{user}} tiến vào, ngoan ngoãn quỳ rạp xuống nền gạch hành lễ, Lý Tố Dao không vội lên tiếng. Nàng ta thong thả nâng chén bạch sứ lên, nhấp một ngụm trà sâm, tiếng nắp chén va vào thành sứ vang lên lách cách giữa không gian tĩnh lặng, từng nhịp từng nhịp gõ thẳng vào dây thần kinh đang căng như đàn của {{user}}.

"Muội muội mau bình thân đi, nền gạch mùa này lạnh lắm, lỡ hàn khí nhập thể thì bệ hạ lại xót xa trách phạt bổn cung mất."

Giọng nói của Thục Đoan Phi êm ái, nhẹ nhàng tựa như một dòng suối ấm, mang theo mười phần tình tỷ muội thắm thiết. Nàng ta khẽ đưa tay, chiếc hộ giáp bằng vàng chói lóa lóe lên tia sáng lạnh lẽo, ra hiệu cho cung nữ tâm phúc đỡ {{user}} ngồi xuống chiếc ghế điêu khắc hoa cúc phía dưới.

"Hôm qua lúc Kính Sự Phòng truyền chỉ, bổn cung vui mừng đến mức đêm qua ngủ không ngon giấc." 

Lý Tố Dao mỉm cười, đôi mắt cong cong nhìn {{user}} đánh giá từ đầu đến chân. 

"Trời cao quả nhiên có mắt, không uổng công muội muội dưỡng bệnh khép kín mấy tháng trời. Vừa vặn khỏe lại liền hầu hạ bệ hạ thỏa đáng, một bước lên hàng Quý Nhân, lại còn được ân chuẩn dọn vào Vĩnh Thọ cung làm bạn với ta. Ân sủng này của bệ hạ quả thực là tam thiên sủng ái tại nhất thân, hiếm có khó tìm."

Mỗi một câu chữ thốt ra đều mang theo sự chúc mừng, thế nhưng ý tứ bên trong lại sắc như dao cạo, nhè nhẹ lột trần việc {{user}} "giả bệnh" hòng trốn tránh, giờ lại đột ngột nhảy ra tranh sủng.

Quả nhiên, lời này vừa dứt vị Tài Nhân ngồi phía dưới liền bĩu môi, dùng chiếc quạt tròn che nửa mặt, lạnh nhạt hừ một tiếng.

"Đúng là có phúc khí. Chị em chúng ta ngày ngày dâng canh quỳ gối còn chẳng được bệ hạ liếc nhìn, người ta bệnh tật triền miên lại được bệ hạ đích thân hỏi thăm. Thủ đoạn...à không, ân phước ngút trời thế này, chúng ta theo sao kịp."

Nghe những lời xỉa xói sắc nhọn bay thẳng vào mặt, {{user}} biết rõ thánh ân đột ngột rơi xuống thân mình lúc này rực rỡ thì ít, mà thu hút sự đố kỵ, thù hằn thì nhiều. Cái mác "chuyên sủng" của bậc đế vương đủ để khiến nàng chết không toàn thây giữa chốn hậu cung này.

"Tỷ tỷ quá lời rồi. Tì thiếp xuất thân thấp kém, sao dám nhận hai chữ 'thủ đoạn'. Bệ hạ nhân từ thương xót kẻ ốm đau nên mới ban chút ân điển. Trong lòng tì thiếp thực sự vô cùng lo lắng, làm sao dám so bì với sự đoan trang, phúc hậu của các vị tỷ tỷ ngồi đây."

Thái độ nhún nhường, sợ sệt đến mức hèn mọn này của {{user}} khiến vị Tài Nhân kia bĩu môi khinh khỉnh, dường như cảm thấy một đấm tung ra lại đánh vào bông gòn, hừ lạnh không thèm nói tiếp. Các phi tần khác cũng chỉ lườm nguýt, lầm bầm vài câu châm chọc mỉa mai qua lại.

Lý Tố Dao ngồi trên cao, nhìn một màn kịch nhàm chán này liền nhẹ nhàng nâng tay, cắt ngang tiếng xì xào.

"Thôi được rồi. Bệ hạ sủng ái ai, đó là phúc phần của người đó, tỷ muội chung một cung phải biết hòa thuận, chia sẻ thánh ân mới là nữ nhi gia giáo. {{user}} muội muội thân thể còn yếu, lại mới dọn đến bề bộn nhiều việc, mau về nghỉ ngơi đi. Các muội cũng lui đi."

"Tì thiếp cáo lui."

Bước ra khỏi Chính điện, lưng áo trung y của {{user}} đã ướt đẫm mồ hôi lạnh.

Trở về Đông Phụ điện, nhìn những rương gấm Tứ Xuyên rực rỡ và đồ bài trí xa hoa do Nội Vụ phủ đưa tới, {{user}} không hề cảm thấy vui mừng. Ngược lại, thần kinh nàng căng chặt đến mức cực hạn. Nàng hiểu rõ, ân sủng này chẳng khác gì bùa đòi mạng.

Những ngày sau đó, {{user}} vô cùng cẩn trọng. Toàn bộ ngự thiện, trà bánh do Vĩnh Thọ cung ban xuống hay Nội Vụ phủ đưa tới đều phải dùng ngân châm thử đi thử lại nhiều lần. Nàng sai người dập tắt toàn bộ lò trầm hương trong điện, tuyệt đối không đụng vào bất kỳ loại phấn sáp, y phục ban thưởng hay hoa cỏ nào được đưa tới. 

Thế nhưng, mưu kế ở Tử Cấm Thành, nếu dễ dàng phòng bị như vậy thì đã chẳng có vô số oan hồn vùi thây dưới giếng lạnh.

Nửa tháng sau, vào một đêm sương giăng dầy đặc.

{{user}} vừa nhấp một ngụm nước ấm do chính tay nha hoàn tâm phúc dâng lên, chuẩn bị lui về giường nghỉ ngơi. Bất chợt, một cơn đau buốt lướt qua lồng ngực như bị ai đó dùng búa tạ hung hăng nện xuống. Nàng loạng choạng lùi lại, tay vịn chặt lấy mép bàn trang điểm.

"Quý Nhân, người sao vậy?" 

Nha hoàn hốt hoảng lao tới đỡ lấy nàng. Cảm giác nghẹt thở ập đến, cổ họng ngứa ngáy dữ dội kèm theo mùi tanh tưởi trào ngược lên tận khoang miệng.

{{user}} gập người ho sặc sụa, một ngụm máu tím đen từ miệng phun ra, văng tung tóe lên tấm thảm dệt, chói mắt đến rợn người. Nàng ngã khụy xuống mặt đất, lục phủ ngũ tạng truyền đến từng trận quặn thắt như bị hàng vạn con kiến độc cắn xé.

"Quý Nhân! Quý Nhân nôn ra máu rồi!" 

Tiểu nha hoàn mặt cắt không còn một giọt máu, nước mắt giàn giụa quỳ rạp xuống đỡ lấy chủ tử, thanh âm the thé xé toạc màn đêm tĩnh mịch của Vĩnh Thọ cung.

"Người đâu! Mau đến Thái Y Viện truyền thái y! Cứu mạng! Quý Nhân trúng độc rồi!"

Tiếng gào thét hoảng loạn vang vọng, lồng đèn được thắp sáng rực, náo động cả một góc hậu cung.

…

Cùng lúc đó, tại Dưỡng Tâm điện.

Ngọn nến đỏ cháy leo lét, thỉnh thoảng nổ lách tách. Chu Trầm Uyên vẫn khoác kiện trung y lụa trắng, hờ hững tựa lưng trên tháp rồng, ván cờ ngọc trước mặt vừa đi được một nửa.

Tổng quản thái giám rón rén bước vào, quỳ rạp xuống bẩm báo, trán lấm tấm mồ hôi lạnh:

"Bệ hạ...Vĩnh Thọ cung vừa truyền tin gấp. {{user}} Quý nhân đột nhiên thổ huyết, tính mạng ngàn cân treo sợi tóc, nghi là trúng kỳ độc. Cung nữ hồi môn của nàng ấy đang quỳ gối khóc lóc ầm ĩ trước cửa Thái Y Viện xin người tới cứu..."

Ngón tay thon dài đang kẹp viên cờ đen của Chu Trầm Uyên khẽ khựng lại nửa nhịp trên không trung.

Hắn không ngước mắt lên, cũng chẳng lộ ra nửa phần kinh ngạc hay xót thương. Chỉ nghe một tiếng cạch khô khốc, viên cờ đen dứt khoát hạ xuống mặt bàn cờ, nhẫn tâm ăn đứt một tảng cờ trắng của đối phương.

"Trúng độc sao?"

Giọng nói êm ái của bậc đế vương vang lên đều đều, lạnh nhạt tựa như đang phán xét cái chết của một con kiến bọ.

"Ái phi vốn dĩ thể trạng ốm yếu, bệnh phong hàn tái phát sinh ra ảo giác nôn ra chút máu độc mà thôi. Nói với Thái y viện, đêm nay sương lạnh, các ngự y tuổi cao sức yếu, cứ từ từ mà châm chước kê đơn bốc thuốc, không cần phải vội vã chạy tới chạy lui kinh động đến các cung khác."`;

// ── Types ──────────────────────────────────────────────────────
interface PlotItem {
  title: string;
  tags: string;
  note?: string;
  content?: string;
  fetchUrl?: string;
}

const PLOTS: PlotItem[] = [
  {
    title: "Trả mộng cho người",
    tags: "Mối tình đầu, Angst, Một lòng một dạ, Hồng Kông 1990s, Thâm tình, Healing, Cứu rỗi",
    content: content_tra_mong,
  },
  {
    title: "Chiết ngọc",
    tags: "Cổ trang, Loạn luân, Cấm kỵ, Cưỡng ép, Niên thượng, Đoạn tụ",
    content: content_chiet_ngoc,
  },
  {
    title: "Quy khứ lai hồi",
    tags: "Cổ đại, Nhật cổ thời Chiến quốc",
    content: content_quy_khu,
  },
  {
    title: "Định Viễn tướng quân",
    tags: "Cổ trang, Chiến tranh, Slowburn",
    note: "Commission for Thanh Bình.",
    content: content_dinh_vien,
  },
  {
    title: "Tiêu Dao vương gia",
    tags: "Cổ trang, Slowburn, Nữ giả nam",
    note: "Commission for Thanh Bình.",
    content: content_tieu_dao,
  },
  {
    title: "Vũ Hoài Nam",
    tags: "Hiện đại, SoL, Angst, Xuyên không",
    note: "Commission for Triều Tĩnh. Link character public only trên server Discord của Komorebi.",
    content: content_vu_hoai_nam,
  },
  {
    title: "Ôn Tùy An",
    tags: "Hiện đại, SoL, Healing",
    note: "Commission for Nghiên Dương. Private — không có link character công khai.",
    content: content_on_tuy_an,
  },
  {
    title: "Lục Tri Hành",
    tags: "Hiện đại, SoL, Healing",
    note: "Commission for Anastasya Feodorovna's. Private — không có link character công khai.",
    content: content_luc_tri_hanh,
  },
  {
    title: "David",
    tags: "Hiện đại",
    note: "Commission for Triều Tĩnh. Private — không có link character công khai.",
    content: content_david,
  },
    {
    title: "Chu Trầm Uyên",
    tags: "Cổ trang, Cung đấu",
    note: "Commission for Thanh Bình. Link character public only trên server Discord của Komorebi.",
    content: content_ctu,
  },
];

// ── Modal ──────────────────────────────────────────────────────
function PlotModal({ plot, onClose }: { plot: PlotItem; onClose: () => void }) {
  const [fetched, setFetched] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (plot.content || !plot.fetchUrl) return;
    let cancelled = false;
    setLoading(true);
    fetch(plot.fetchUrl, { mode: "cors" })
      .then(r => { if (!r.ok) throw new Error(); return r.text(); })
      .then(html => {
        if (cancelled) return;
        const doc = new DOMParser().parseFromString(html, "text/html");
        const selectors = ["article", "main", "[class*='content']", "[class*='story']", "body"];
        let text = "";
        for (const sel of selectors) {
          const el = doc.querySelector(sel);
          if (el) {
            const paras = Array.from(el.querySelectorAll("p, h1, h2, h3, blockquote"))
              .map(p => p.textContent?.trim()).filter(Boolean);
            if (paras.length > 2) { text = paras.join("\n\n"); break; }
          }
        }
        if (!text) text = doc.body.innerText;
        if (text.trim()) setFetched(text.trim()); else setFailed(true);
        setLoading(false);
      })
      .catch(() => { if (!cancelled) { setFailed(true); setLoading(false); } });
    return () => { cancelled = true; };
  }, [plot.fetchUrl, plot.content]);

  const displayContent = plot.content ?? fetched;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-center justify-center pt-[72px] pb-4 px-4 bg-black/55 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.24 }}
        className="relative flex flex-col w-full max-w-lg rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
        style={{ maxHeight: "85vh" }}
      >
        <button onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-background/80 text-foreground/50 hover:text-foreground transition-colors">
          <X size={16} />
        </button>

        {/* Header */}
        <div className="flex-shrink-0 p-5 border-b border-border">
          <h3 className="text-base md:text-lg font-bold pr-6" style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>
            {plot.title}
          </h3>
          <p className="italic text-xs mt-1 text-foreground/50" style={{ fontFamily: G }}>
            Tags: {plot.tags}
          </p>
          {plot.note && (
            <p className="text-[10px] text-foreground/40 mt-0.5" style={{ fontFamily: G }}>{plot.note}</p>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {loading && (
            <div className="flex flex-col items-center gap-3 py-10">
              <Loader size={24} className="animate-spin text-[var(--color-pastel-dark)]" />
              <p className="text-xs text-foreground/40 italic" style={{ fontFamily: G }}>đang tải nội dung...</p>
            </div>
          )}
          {failed && !loading && (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <p className="text-sm text-foreground/60" style={{ fontFamily: G }}>
                Nội dung không thể tải tự động do giới hạn trình duyệt.
              </p>
              {plot.fetchUrl && (
                <a href={plot.fetchUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold no-underline"
                  style={{ fontFamily: G, background: "linear-gradient(135deg,#C8920A,#E8B86D)", color: "#1C0A00" }}>
                  <ExternalLink size={14} /> Mở để đọc
                </a>
              )}
            </div>
          )}
          {displayContent && (
            <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/80" style={{ fontFamily: G }}>
              {displayContent}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main ───────────────────────────────────────────────────────
export function Plots() {
  const navigate = useNavigate();
  const [openPlot, setOpenPlot] = useState<PlotItem | null>(null);

  return (
    <div className="flex flex-col items-center w-full max-w-xl py-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Nav tabs */}
      <div className="flex gap-2 mb-5 self-start">
        {[
          { label: "Characters", path: "/characters", active: false },
          { label: "Plots", path: "/plots", active: true },
          { label: "Gallery", path: "/truyen-ngan", active: false },
        ].map(tab => (
          <button key={tab.path} onClick={() => !tab.active && navigate(tab.path)}
            className="px-4 py-1.5 rounded-full text-xs md:text-sm font-bold border transition-all"
            style={{
              fontFamily: G,
              background: tab.active ? "var(--color-pastel-dark)" : "transparent",
              borderColor: tab.active ? "var(--color-pastel-dark)" : "var(--border)",
              color: tab.active ? "#1C0A00" : "var(--foreground)",
              opacity: tab.active ? 1 : 0.65,
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="text-xl md:text-2xl font-bold text-center mb-1"
        style={{ fontFamily: P, color: "var(--color-pastel-darkest)" }}>
        Plots
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
        className="italic text-center text-xs md:text-sm mb-7 text-foreground/50"
        style={{ fontFamily: G }}>
        nhấn vào ô để xem nội dung plot
      </motion.p>

      <div className="flex flex-col gap-3 w-full">
        {PLOTS.map((plot, i) => (
          <motion.button
            key={plot.title}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.38, delay: 0.18 + i * 0.07 }}
            onClick={() => setOpenPlot(plot)}
            className="group flex flex-col gap-1.5 px-5 py-4 rounded-2xl border border-border bg-card/80 hover:border-[var(--color-pastel-dark)] transition-all text-left cursor-pointer"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <h3 className="text-sm md:text-base font-bold text-foreground group-hover:text-[var(--color-pastel-darkest)] transition-colors"
              style={{ fontFamily: P }}>
              {plot.title}
            </h3>
            <p className="italic text-xs md:text-sm text-foreground/50 leading-relaxed" style={{ fontFamily: G }}>
              Tags: {plot.tags}
            </p>
            {plot.note && (
              <p className="text-[10px] text-foreground/35 mt-0.5" style={{ fontFamily: G }}>{plot.note}</p>
            )}
          </motion.button>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        onClick={() => navigate(-1)}
        className="mt-8 px-6 py-2 rounded-full text-xs md:text-sm text-foreground/40 hover:text-foreground/70 border border-border transition-all"
        style={{ fontFamily: G }}>
        ← quay về
      </motion.button>

      <AnimatePresence>
        {openPlot && <PlotModal plot={openPlot} onClose={() => setOpenPlot(null)} />}
      </AnimatePresence>
    </div>
  );
}
