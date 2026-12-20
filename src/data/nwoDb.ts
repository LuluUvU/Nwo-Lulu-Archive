import type {
  BuilderState,
  CharacterItem,
  ClassItem,
  EraItem,
  GateItem,
  GearItem,
  GuildItem,
  HiddenSkillItem,
  MobItem,
  NpcItem,
  PetItem,
  QuestItem,
  SubJobItem,
  TipItem,
  ZoneItem,
} from '../types/nwo';

export interface NwoDatabase {
  eras: EraItem[];
  zones: ZoneItem[];
  gates: GateItem[];
  guilds: GuildItem[];
  classes: ClassItem[];
  subJobs: SubJobItem[];
  pets: PetItem[];
  characters: CharacterItem[];
  npcs: NpcItem[];
  mobs: MobItem[];
  items: GearItem[];
  quests: QuestItem[];
  rankingE1: [string, string, string, string][];
  econRows: [string, string, string, string][];
  tips: TipItem[];
}

export const NWO_DB: NwoDatabase = {
  eras: [
    { id: 'G0-A', label: 'G0-A · Ngày D001 Sáng Khai Mở', scope: 's1', maxFloor: 'Tầng 1', guildState: 'Chưa thành lập', desc: 'Máy chủ mới mở. Toàn bộ Unique Series còn nguyên vẹn chưa ai chạm tới.' },
    { id: 'G0-B', label: 'G0-B · Ngày D001 Song Song Tập 1', scope: 's1', maxFloor: 'Tầng 1', guildState: 'Chưa thành lập', desc: 'Maple đăng nhập Tầng 1. Sally bận thi ngoài đời Tokyo nên chưa vào game.' },
    { id: 'G1', label: 'G1 · Sau Event 1 (~D007–D014)', scope: 's1', maxFloor: 'Tầng 1 → Tầng 2', guildState: 'Chưa thành lập', desc: 'Event 1 kết thúc, Patch 1 giới hạn Devour (10/ngày). Sally vào game lấy Ocean Set.' },
    { id: 'G2', label: 'G2 · Tầng 2 & Event 2 (~D018–D028)', scope: 's1', maxFloor: 'Tầng 2 & Đảo Event 2', guildState: 'Sắp mở', desc: 'Thủ Đô Đá, Arena & Đấu Giá mở. Sự kiện 20 Huy Chương nén 84:1 & Đêm Trăng Đỏ PvP.' },
    { id: 'G3', label: 'G3 · Lập Guild & Event 3 (~D032–D045)', scope: 's1', maxFloor: 'Tầng 2', guildState: 'Maple Tree thành lập', desc: 'Mở Guild (5M G), Maple Tree ra đời, Event 3 Chuông Bò lộ mặt 2 bang S2.' },
    { id: 'G4', label: 'G4 · Tầng 3 & Đại Chiến Guild Event 4', scope: 's1', maxFloor: 'Tầng 3 Cơ Khí', guildState: 'Hạng 3 Event 4', desc: 'Đại Chiến Bang Hội 5 ngày giành Orb (5 mạng/người), Cơn sốt Maple phủ sóng Shibuya.' },
    { id: 'G5', label: 'G5 · Tầng 4 Edo, Tầng 5 Mây & Event 5–6', scope: 's2', maxFloor: 'Tầng 5 Vương Quốc Mây', guildState: 'Liên kết mở rộng', desc: 'Đêm vĩnh hằng Edo, yêu đao Yukari, Vương Quốc Mây, Giáng Sinh & ghép đôi.' },
    { id: 'G6', label: 'G6 · Tầng 6 Kinh Dị & Tầng 7 Thuần Hóa', scope: 's2', maxFloor: 'Tầng 7 Bảo Tồn Thú', guildState: 'Đầy đủ 8 Pet', desc: 'Đất Nguyền Bóng Ma và mở nhẫn thuần hóa Bridge of Bonds tại Tầng 7.' },
    { id: 'G7', label: 'G7 · Tháp Event 7 & Sinh Tồn Event 8', scope: 's2', maxFloor: 'Tầng 7 & Tháp/Map 8', guildState: 'Liên Minh 3 Bang', desc: 'Tháp 10 Tầng 0 sát thương và Sinh tồn 3 ngày hạ siêu Boss Code Alpha.' },
    { id: 'G8', label: 'G8 · Event 9 & Tầng 8 Đại Dương', scope: 'ln', maxFloor: 'Tầng 8 Vực Sâu 3D', guildState: '5 Bang hợp lực', desc: 'Săn hải quái toàn server & bơi 3D tính Oxy tại Tầng 8.' },
    { id: 'G9', label: 'G9 · Tầng 9 Song Quốc & Event 10', scope: 'ln', maxFloor: 'Tầng 9 Băng Hỏa', guildState: 'Phe Hắc Ám', desc: 'Đại Chiến Song Quốc giữa Hỏa Quốc Long Hậu và Băng Quốc Quang Minh.' },
    { id: 'G10', label: 'G10 · Tầng 10 Ma Vương & Hậu Canon', scope: 'ln', maxFloor: 'Tầng 10 Hợp Thể', guildState: 'Hoàn thành Raid 24 người', desc: 'Chinh phục Ma Vương, Event 11 hòa đôi và mở kỷ nguyên hậu canon tự do.' },
  ],
  zones: [
    { id: 'Z1', cat: 'low', src: 'CANON', title: 'Tầng 1 · Thị Trấn Khởi Đầu & Vùng Xanh', badge: 'Giá x1.0 · Safe Zone', control: 'Sovereign', sec: 'Vệ binh nội thị <30s; ngoại vi rừng 0 tuần tra.', phy: '4 mùa theo 8 pha ngày/đêm. Ra rừng 10–15p, Hồ Ngầm 35p. Quái Đêm sau 20:00.', dna: 'Cột sáng tân thủ, mùi bánh tart dâu Cafe Radish hòa mùi thịt nướng & tiếng đàn hạc.', spots: 'Quảng trường Khởi Đầu, Cafe Radish, Tiệm Khiên, Bãi Câu Sông Bạc, Chợ Đầu Bếp, Rừng Thì Thầm, Hồ Ngầm.' },
    { id: 'Z2', cat: 'low', src: 'CANON', title: 'Tầng 2 · Thủ Đô Đá & Thảo Nguyên', badge: 'Giá x1.2 · Arena/Guild', control: 'Sovereign / Contested', sec: 'Nội đô tuần tra chặt; bãi mỏ Hang Pha Lê hay tranh chấp giữa các Guild.', phy: 'Mở sau Boss G1; ra bờ biển 40p. Trung tâm Đấu Trường Arena & Sàn Đấu Giá.', dna: 'Xe quặng pha lê lăn qua cầu đá, tiếng búa lò rèn & khán đài Arena cá cược.', spots: 'Văn phòng Guild (5M G), Maple Tree HQ, Đấu Trường Arena, Sàn Đấu Giá, Căn hộ thuê, Hang Pha Lê, Động Cá.' },
    { id: 'Z3', cat: 'low', src: 'CANON', title: 'Tầng 3 · Đế Quốc Cơ Khí Steampunk', badge: 'Giá x1.5 · Hơi Nước', control: 'Sovereign / Wild', sec: 'Lính máy tuần tra thành phố; nhà máy bỏ hoang dày bẫy cơ khí.', phy: 'Tàu hơi nước 15–25p; dồi dào linh kiện cho Nghề Cơ Giới Sư.', dna: 'Tiếng pít-tông xả hơi theo giờ chẵn, tàu điện trên không & Chợ Trời Khí Cầu.', spots: 'Thành Phố Bánh Răng, Nhà Ga Trên Không, Chợ Trời Khí Cầu, Xưởng Cơ Giới Chung, Bãi Phế Liệu.' },
    { id: 'Z4', cat: 'mid', src: 'CANON', title: 'Tầng 4 · Kinh Đô Edo Đêm Vĩnh Hằng', badge: 'Giá x1.8 · Đêm Bất Biến', control: 'Sovereign', sec: 'Samurai NPC tuần phố đèn lồng; rừng tre ngoại ô dễ phục kích.', phy: 'Không có ban ngày. Bùa phong ấn & đồ cổ cực đắt.', dna: 'Hoa anh đào rơi dưới ánh trăng, tiếng shamisen, mùi trà xanh & hương trầm.', spots: 'Phố Đèn Lồng, Tiệm Đồ Cổ, Tiệm Bùa, Quán Mèo Fluffy Fluffy, Suối Nước Nóng Quỷ Môn, Đền Tre.' },
    { id: 'Z56', cat: 'mid', src: 'CANON', title: 'Tầng 5 & 6 · Vương Quốc Mây & Đất Nguyền', badge: 'Giá x2.0 · Đối Cực', control: 'Sovereign (T5) / Lawless (T6)', sec: 'T5 thanh bình; T6 hầu như 0 vệ binh, dày đặc vong linh.', phy: 'T5: Mây đàn hồi 0％ rơi. T6: Bóng Ma vô hình miễn vật lý — cần Phép/Thánh/Độc/Bùa!', dna: 'Tương phản cực đại giữa thiên đường mây trắng T5 và dinh thự gothic sương mù T6.', spots: 'Làng Hạt Dẻ, Đền Quang Vương (T5) · Rừng Nguyền, Dinh Thự Bóng Ma, Hầm Mộ Hồng Quỷ (T6).' },
    { id: 'Z7', cat: 'high', src: 'CANON', title: 'Tầng 7 · Bảo Tồn Thú & Đại Thư Viện', badge: 'Giá x2.2 · Thuần Hóa Pet', control: 'Contested', sec: 'Trạm nghỉ an toàn; vùng sâu cạnh tranh săn thú biến dị hiếm.', phy: 'Mở nhẫn Bridge of Bonds (1 thú/người, cho mượn nhẫn được).', dna: 'Đại thư viện sách quái vật & vườn ươm trứng nở sớm.', spots: 'Đại Thư Viện Quái Vật, Thành Phố Thú Ẩn, Vườn Ươm Trứng, Hang Gấu Sao, Đền Xà, Đảo Hồ Bạch Tuộc.' },
    { id: 'Z8', cat: 'high', src: 'CANON', title: 'Tầng 8 · Đại Dương Vực Sâu 3D', badge: 'Giá x2.2 · Thanh Oxy', control: 'Contested', sec: 'Thành Phố Bong Bóng an toàn; rãnh sâu nguy cơ ngạt Oxy & phục kích 360°.', phy: 'Bơi 3D có áp suất & thanh Oxy; giáp nặng tụt tốc x0.3!', dna: 'Khúc xạ ánh sáng đáy biển, xác tàu đắm & bọt khí.', spots: 'Thành Phố Bong Bóng, Xác Tàu Đắm, Vực Ảo Ảnh, bãi câu cá biển sâu.' },
    { id: 'Z910', cat: 'high', src: 'CANON', title: 'Tầng 9 & 10 · Song Quốc Băng Hỏa & Ma Thành', badge: 'Giá x2.5 · Endgame', control: 'Faction-Held / Hostile', sec: 'T9 an toàn theo Danh tiếng phe; T10 hành lang hẹp & quái tinh anh.', phy: 'T9 chia phe Băng/Lửa. T10 hợp thể 9 tầng, Vùng Cấm Bay & thuê thú cưỡi.', dna: 'Không khí tổng động viên Raid 24 người săn Ma Vương.', spots: 'Thành Băng Quang Minh, Đền Dung Nham (T9) · Tháp Thử Thách Vô Tận, Pháo Đài Ma Vương (T10).' },
    { id: 'D8', cat: 'special', src: 'ORIGINAL', title: 'Vùng Xám D8 · Cống Ngầm & Chợ Đen', badge: 'Giá x2–x5 · Lawless', control: 'Lawless (Luật rừng)', sec: '0 vệ binh chính phái; PK tự do 100％.', phy: 'Lối ngầm lách chốt mất 25–45p; chứa vết nứt nối 8 Cổng Ẩn.', dna: 'Đèn tím mờ, áo choàng kín mặt giao dịch bùa cấm, độc dược & đồ 18+.', spots: 'Quán Rượu Bóng Đêm (Madam Vesper), Chợ Đen, Bảng Hợp Đồng Ngầm, Vết Nứt Cổng Ẩn.' },
    { id: 'TOKYO', cat: 'special', src: 'EXPANDED', title: 'Đời Thực Tokyo · 8 Phân Khu (Z1–Z8)', badge: 'Tiền Yên ¥ · R01', control: 'Pháp luật Nhật Bản', sec: 'Cảnh sát, camera đô thị, luật bảo vệ vị thành niên.', phy: '100％ vật lý hiện đại, tàu điện 15–45p, thẩm thấu mỏi thần kinh 84:1.', dna: 'Màn hình Shibuya, tiệm bánh, phố VR Akihabara & quán Izakaya tối muộn.', spots: 'Z1 Marunouchi · Z2 Shibuya · Z3 Akihabara · Z4 Trường · Z5 Bệnh viện VR · Z6 Nhà ở · Z7 Ga · Z8 Izakaya.' },
  ],
  gates: [
    { id: 'GATE_01', cat: 'lore', src: 'EXPANDED', name: 'Tầng 0 Beta (Testbed)', risk: 'Trung bình', mode: 'Giữ Avatar', desc: 'Khu thử nghiệm Closed Beta còn sót lại sau kẽ nứt kết cấu.', rule: 'Khóa đăng xuất tới khi phá lõi cổng; chứa bản vẽ thử nghiệm & quái mẫu sơ khai.' },
    { id: 'GATE_02', cat: 'lore adult', src: 'ORIGINAL', name: 'Tu Tiên / Song Tu Giới', risk: 'Cao · Tâm Ma', mode: 'Đồng bộ AU Tu Tiên', desc: 'Áp quy luật Linh khí & Cảnh giới 0..9.', rule: 'Song Tu / cộng hưởng linh lực CHỈ mở cho nhân vật từ 18 tuổi trở lên.' },
    { id: 'GATE_03', cat: 'lore', src: 'ORIGINAL', name: 'Cyberpunk 2099', risk: 'Cao · TRACE', mode: 'Đồng bộ Cyberware', desc: 'Đô thị neon nơi kỹ năng chuyển hóa thành cấy ghép & hack mạng.', rule: 'Đo tải nhiệt & chỉ số truy vết TRACE 0–100％.' },
    { id: 'GATE_04', cat: 'lethal adult', src: 'ORIGINAL', name: 'Huyết Tộc & Cổ Thần', risk: 'Rất cao · Nguyền', mode: 'Gothic Kinh Dị', desc: 'Lâu đài đêm vĩnh hằng với nghi thức huyết khế.', rule: 'Áp lực tinh thần cao; tuyến huyết khế 18+ chỉ dành cho người lớn.' },
    { id: 'GATE_05', cat: 'lore adult', src: 'ORIGINAL', name: 'Thú Nhân & Sinh Học ABO', risk: 'Trung bình–Cao', mode: 'Chuyển Chủng Tộc', desc: 'Kích hoạt đặc tính khứu giác & bản năng bầy đàn.', rule: 'Khóa cứng <18 SFW; 18+ mở khóa chu kỳ sinh học đặc thù.' },
    { id: 'GATE_06', cat: 'lethal adult', src: 'ORIGINAL', name: 'Red Gate · 100％ Đau & Guideverse', risk: 'CỰC NGUY HIỂM', mode: 'Sinh Tồn Tối Đa', desc: 'Cổng đỏ tắt bộ giới hạn đau 65％ và khóa nút thoát.', rule: 'Đau truyền 100％! Độ khó D có nguy cơ sốc thần kinh ngoài đời; hỗ trợ Guideverse 18+.' },
    { id: 'GATE_07', cat: 'lore', src: 'ORIGINAL', name: 'Cung Đình Quyền Mưu', risk: 'Trung bình', mode: 'Cổ Phong Chính Trị', desc: 'Triều đình dùng trà, cờ & mật chỉ đấu trí thế gia.', rule: 'Tách đơn vị đo lường & lễ nghi cổ phong.' },
    { id: 'GATE_08', cat: 'lore', src: 'ORIGINAL', name: 'Mirror NWO (Thế Giới Gương)', risk: 'Cao · Hỗn Chiến', mode: 'Đảo Ngược Chỉ Số', desc: 'Phản chiếu méo mó đảo ngược quy luật công–thủ cục bộ.', rule: 'Buộc thích nghi lại toàn bộ lối đánh quen thuộc.' },
  ],
  guilds: [
    { id: 'G_MT', src: 'CANON', name: 'Maple Tree (Phong Chi Mộc)', tag: 'G3+ · 8 Thành viên', turf: 'Nhà Guild gỗ 2 tầng T2 (5M G), Xưởng Iz, Phòng Nhật Kasumi (25M G)', rel: 'Kình địch thân thiện với Thánh Kiếm & Viêm Đế; Phe Hắc Ám Event 10.', members: ['C_MAPLE', 'C_SALLY', 'C_KUROMU', 'C_IZ', 'C_KASUMI', 'C_KANADE', 'C_MAI', 'C_YUI'], desc: 'Bang hội nhỏ nhưng toàn lối chơi phá luật cực kỳ đoàn kết.' },
    { id: 'G_HS', src: 'CANON', name: 'Order of the Holy Sword', tag: 'Top 1 · 100+ người', turf: 'Căn cứ lớn T2+, mạng tình báo & ngân quỹ mạnh nhất server', rel: 'Đối thủ số 1 của Viêm Đế; liên minh với Maple Tree ở Event 8 & 10.', members: ['C_PAYNE', 'C_DREAD', 'C_FRED', 'C_DRAG'], desc: 'Đại bang hội đồng phục trắng kỷ luật quân đội chuẩn mực.' },
    { id: 'G_FE', src: 'CANON', name: 'Kingdom of the Flame Emperor', tag: 'Top 2 · 100+ người', turf: 'Thành trì Đỏ T2+, kho bình MP lớn & mạng bẫy Marx', rel: 'Đối thủ truyền kiếp Thánh Kiếm; dẫn Phe Quang Minh ở Event 10.', members: ['C_MII', 'C_SHIN', 'C_MARX', 'C_MISERY'], desc: 'Quân đoàn hỏa lực trăm người xoay quanh Viêm Đế Mii.' },
    { id: 'G_S2', src: 'CANON', name: '「thunder storm」 & Rapid Fire', tag: 'Liên cánh S2 · Top 10', turf: 'Cơ sở T2–T7, sở hữu kỹ năng xuyên giáp & AoE phá tanker', rel: 'Ganh đua 3 đại bang cũ; đứng phe Quang Minh ở Event 10.', members: ['C_VELVET', 'C_HINATA', 'C_LILY', 'C_WILBERT'], desc: 'Hai bang hội trỗi dậy mạnh từ Sự Kiện 3–4 tới Tầng 8–10.' },
    { id: 'G_ADM', src: 'CANON', name: 'Hội Đồng Quản Trị & Tập Đoàn NWO', tag: 'Marunouchi Z1', turf: 'Máy chủ, bản vá, nén 84:1, ngân sách phát triển T1–T10', rel: 'Giám sát toàn server, không khóa nick người chơi dị biệt hợp lệ.', members: [], desc: '5 Admins A–E cùng Thư Ký Mới cân bằng thế giới và thiết kế Boss khắc chế.' },
    { id: 'G_FORGE', src: 'EXPANDED', name: 'Liên Minh Lò Rèn Vàng', tag: 'Trung lập · FAC_06', turf: 'Mỏ quặng, Sàn Đấu Giá T2, gian hàng T1–T4', rel: 'Từ chối phục vụ Red-Name/Wanted.', members: [], desc: 'Hiệp hội thương nhân & thợ rèn điều phối nguồn quặng, đá cường hóa.' },
    { id: 'G_GRAY', src: 'ORIGINAL', name: 'Bạch Ưng & Nghiệp Đoàn Vùng Xám', tag: 'Biên giới & D8', turf: 'Bảng Truy Nã chính phái vs Cống ngầm Chợ Đen D8', rel: 'Thợ săn truy lùng PKer vùng xám.', members: ['P_MEI'], desc: 'Hai cực đối đầu: thợ săn tiền thưởng Reika và chợ đen của Kurogane.' },
    { id: 'G_MAP', src: 'ORIGINAL', name: 'Hội Hải Đồ La Bàn Vô Tận', tag: 'Khám phá · FAC_08', turf: 'Kho bản đồ vẽ tay & tàu thám hiểm T8', rel: 'Cạnh tranh danh hiệu First Discoverer cùng Kanade & Sally.', members: [], desc: 'Chuyên săn tọa độ ẩn, cổ vật chưa định danh và giám định.' },
    { id: 'G_LIFE', src: 'EXPANDED', name: 'Hội Ẩm Thực, Nhạc Công & Công Sở', tag: 'Đời sống · FAC_09', turf: 'Chợ đầu bếp T1, Sân khấu T2, Izakaya Z8 Tokyo', rel: 'Trung lập, hay thuê tanker bảo kê lấy nguyên liệu.', members: ['P_REN'], desc: 'Giữ nhịp sống 60/40, hội chợ món quái và Off-Kai Tokyo.' },
    { id: 'G_T9', src: 'CANON', name: 'Song Quốc NPC Tầng 9 & Bộ Y Tế', tag: 'T9 & Tokyo', turf: 'Thành Băng, Đền Dung Nham T9 & quy chuẩn VR Tokyo', rel: 'Tuyển mộ 5 đại bang tại Event 10.', members: [], desc: 'Long Hậu Hắc Ám đối đầu Quang Minh Vương cùng giám sát y tế VR.' },
  ],
  classes: [
    { id: 'CL_SHIELD', g: 'tank', src: 'CANON', name: '01. Great Shielder (Đại Thuẫn)', loop: 'Khóa thế đứng, gom Aggro, chuyển hóa sát thương thành phản đòn.', buff: '+100％ DEF khiên, miễn khựng mặt trước, mở Cover Move.', nerf: '-50％ tốc chạy, 0 đánh xa cơ bản, yếu Xuyên Giáp / True DMG / Ngủ.', evo: 'Pháo Đài Bất Động · Thánh Vệ · Undead Lord', syn: 'Đầu Bếp / Nhạc Công (giải Ngủ) · Thợ Rèn' },
    { id: 'CL_PALADIN', g: 'tank', src: 'CANON', name: '02. Paladin / Magic Knight', loop: 'Truyền quang/nguyên tố vào kiếm (Spell Blade), phá phòng tuyến.', buff: 'Cân bằng cao, đòn Xuyên Giáp Quang Minh, kháng trạng thái.', nerf: 'Đốt MP nhanh khi chồng buff.', evo: 'Thánh Kiếm Quang Minh · Kỵ Sĩ Phá Giáp', syn: 'Giả Kim (bình MP) · Kim Hoàn' },
    { id: 'CL_DEST', g: 'tank', src: 'CANON', name: '03. Destroyer / Berserker', loop: 'Vung vũ khí siêu nặng phá kết giới & địa hình.', buff: 'Cầm vũ khí 2 tay bằng 1 tay, Destroy Mode.', nerf: 'Vung chậm dễ hụt, hỏng đồ nhanh, bị Boss né đòn trị.', evo: 'Song Phủ Phá Thành · Cuồng Nộ Huyết Chiến', syn: 'Giả Kim (thuốc giảm STR) · Thợ Rèn' },
    { id: 'CL_LANCER', g: 'tank', src: 'EXPANDED', name: '04. Vanguard Lancer (Thương Kỵ)', loop: 'Khống chế cự ly 3–5m bằng trường thương, xung kích lấy đà.', buff: '+35％ đột kích khi chạy đà/cưỡi thú.', nerf: 'Yếu ở vòng áp sát <1m & hang hẹp T6/T10.', evo: 'Long Thương Xung Kích · Vệ Binh Trường Kích', syn: 'Chăm Thú · Thợ Săn' },
    { id: 'CL_ASSASSIN', g: 'melee', src: 'CANON', name: '05. Swashbuckler / Assassin', loop: 'Né thủ công theo quỹ đạo, tích Sword Dance, đánh điểm mù.', buff: '+40％ chí mạng sau lưng, Super Speed, +50％ bơi T8.', nerf: 'Cấm giáp nặng, 0-VIT dính AoE dễ gục, đốt Thể lực nhanh.', evo: 'Ảo Ảnh Thích Khách · Hải Tặc Tốc Độ', syn: 'Môi Giới Truy Vết · Hải Đồ Sư' },
    { id: 'CL_SAMURAI', g: 'melee', src: 'CANON', name: '06. Samurai / Blademaster', loop: 'Iaijutsu rút kiếm bùng tốc, cắt đạn phép, phân kiếm tầm xa.', buff: 'Sát thương đơn & tốc chém bậc nhất 1v1.', nerf: 'Hao độ bền nhanh, hở sườn sau dứt chiêu.', evo: 'Kiếm Thánh · Yêu Đao · Phân Kiếm Sư', syn: 'Thợ Rèn (đá mài) · Trà Sư' },
    { id: 'CL_BRAWLER', g: 'melee', src: 'CANON', name: '07. Brawler / Lightning Striker', loop: 'Liên hoàn quyền tích điện tĩnh rồi xả sạch AoE hủy diệt.', buff: 'Bùng nổ điện xuyên hàng trăm mục tiêu.', nerf: 'Xả chiêu cuối rút cạn 100％ sạc, mất phòng bị ngay sau đó.', evo: 'Bạch Hổ Lôi Đình · Quyền Vương', syn: 'Đầu Bếp · Hỗ trợ khóa chân' },
    { id: 'CL_MONK', g: 'melee', src: 'EXPANDED', name: '08. Monk (Võ Tăng Khí Công)', loop: 'Mượn lực phản đòn (Parry), điều tức tự giải choáng/trói.', buff: 'Không phụ thuộc độ bền vũ khí, kháng đẩy lùi.', nerf: 'Tầm ngắn nhất, cấm giáp kim loại.', evo: 'Kim Cang Bất Hoại · Khí Công Sư', syn: 'Trà Sư · Dược Thảo Sư' },
    { id: 'CL_MAGE', g: 'ranged', src: 'CANON', name: '09. Elemental Mage', loop: 'Giữ cự ly, nhờ đồng đội che chắn hoàn tất câu chú 10–50s.', buff: 'AoE tối thượng (Flame Prison, Inferno).', nerf: 'Đốt MP khủng, đứng yên hát chú dễ bị ngắt giọng.', evo: 'Viêm Đế Hỏa Ngục · Băng Lôi Pháp Vương', syn: 'Giả Kim (kho bình MP) · Nhạc Công' },
    { id: 'CL_REDMAGE', g: 'ranged', src: 'CANON', name: '10. Red Mage / Runic Scholar', loop: 'Nạp trước kho phép Vancian 0 MP hoặc xoay bài kỹ năng.', buff: 'Đa dụng nhất, kiểm soát bằng Multi-Barrier.', nerf: 'Tích phép tốn x2 MP & giờ chuẩn bị.', evo: 'Thủ Thư Vạn Pháp · Đa Trùng Kết Giới', syn: 'Hải Đồ Sư · Khảm Ngọc' },
    { id: 'CL_ARCHER', g: 'ranged', src: 'CANON', name: '11. Archer / Tactical Sniper', loop: 'Ngắm ngoài vùng 30m, đọc gió/quỹ đạo, đổi thế hỗ trợ–công.', buff: 'Xuyên giáp hạng nặng (Fortress Breakthrough), ngắt chú.', nerf: 'Tốn tên, yếu khi sát thủ áp sát kín.', evo: 'Xuyên Pháo Đài · Cung Thủ Ma Đạo', syn: 'Thợ Mộc (tên đặc chủng) · Thợ Săn' },
    { id: 'CL_NECRO', g: 'ranged', src: 'EXPANDED', name: '12. Necromancer (Tử Linh Sư)', loop: 'Thu tàn hồn gọi lính xương/hồn ma đánh xuyên giáp vật lý.', buff: 'Thống trị Tầng 6, đánh xuyên giáp.', nerf: 'Nhận x2 sát thương Quang/Thánh, bị khóa ở T5.', evo: 'Chúa Tể Nghĩa Địa · Khế Ước Vong Hồn', syn: 'Dược Thảo · Giả Kim độc' },
    { id: 'CL_TAMER', g: 'ranged', src: 'EXPANDED', name: '13. Beast Tamer (Ngự Thú Sư)', loop: 'Chiến đấu đồng bộ Chủ–Thú qua nhẫn Bridge of Bonds.', buff: '+20–30％ chỉ số/tiến hóa thú, chia sẻ tầm nhìn.', nerf: 'Bản thể yếu khi thú gục/bị khóa.', evo: 'Vương Thú Cộng Hưởng · Huyền Thú Sư', syn: 'Chăm & Nhân Giống Thú' },
    { id: 'CL_CLERIC', g: 'support', src: 'CANON', name: '14. Cleric / Saint (Mục Sư)', loop: 'Phân bổ hồi máu, giải độc/ngủ, bơm MP & tung kỳ tích hồi sinh.', buff: 'Hồi phục mạnh nhất, Last Prayer bất tử đội.', nerf: '-60％ sát thương đơn, luôn bị săn đầu tiên.', evo: 'Thánh Nữ Từ Bi · Chiến Mục Sư', syn: 'Dược Thảo · Trà Sư' },
    { id: 'CL_TRAP', g: 'support', src: 'CANON', name: '15. Trap Master (Bậc Thầy Bẫy)', loop: 'Đọc hướng di chuyển, giăng mìn/độc/dây trói & kích nổ từ xa.', buff: 'Khống chế diện rộng, ẩn thân trước quái, khóa chiêu 3s.', nerf: 'Yếu khi chạm trán trực diện không chuẩn bị.', evo: 'Ma Trận Từ Xa · Độc Bẫy Sư', syn: 'Giả Kim (bom) · Cơ Giới Sư' },
    { id: 'CL_ONMYO', g: 'support', src: 'EXPANDED', name: '16. Onmyoji (Âm Dương Sư)', loop: 'Dán bùa khóa từng chiêu địch, bùa hộ thân & thức thần trinh sát.', buff: 'Khắc chế chiêu dị biệt (T4), đánh xuyên ma T6.', nerf: 'Tốn giấy bùa đắt, cần rảnh tay 2H-Lock.', evo: 'Đại Âm Dương Sư · Trận Pháp Sư', syn: 'Thương Nhân · Hải Đồ Sư' },
    { id: 'CL_ILLUS', g: 'support', src: 'EXPANDED', name: '17. Illusionist (Ảo Thuật Gia)', loop: 'Dựng phân thân 3D, giả tên chiêu lừa hồi chiêu đối thủ.', buff: 'Đỉnh cao đấu trí PvP, câu chiêu giới hạn ngày.', nerf: '0 giáp phòng ngự, đốt MP liên tục.', evo: 'Kính Hoa Thủy Nguyệt · Tâm Ảnh Sư', syn: 'Nhiếp Ảnh Holo-Cam · Môi Giới' },
    { id: 'CL_FATE', g: 'support', src: 'ORIGINAL', name: '18. Fate Weaver (Cược Vận Mệnh)', loop: 'Đẩy LUK cực đoan rút bài/xúc xắc lấy hiệu ứng biến số.', buff: 'x3 sát thương & drop hiếm cực cao.', nerf: 'Rút trượt dính debuff phản phệ ngay giữa trận.', evo: 'Kẻ Trộm Định Mệnh · Hoàng Đế Sòng Bạc', syn: 'Thương Nhân · Sòng Bài Hang Đá' },
    { id: 'CL_CRAFT', g: 'support', src: 'CANON', name: '00. Thuần Sản Xuất (Bỏ Trống Nghề Chính)', loop: 'Dùng toàn bộ khe cho 18 Nghề Phụ; chế tạo tức thời ngay giữa chiến trường.', buff: 'Không giới hạn nghề phụ, rèn Unique/Mythic; bom/thuốc ném miễn 100％ phạt.', nerf: 'Phạt cứng -70％ sát thương đánh vũ khí trực tiếp.', evo: 'Tông Sư Bách Nghệ · Pháo Đài Di Động Hậu Phương', syn: 'Thợ Rèn + Giả Kim + Cơ Giới' },
  ],
  subJobs: [
    { id: 'SJ01', g: 'craft', name: '01. Thợ Rèn (Blacksmith)', loop: 'Chọn độ tinh khiết quặng → canh nhiệt lò vàng → nhịp búa & tưới nguội.', bonus: 'Rèn vũ khí/khiên, sửa độ bền & cường hóa +1..+10.' },
    { id: 'SJ02', g: 'craft', name: '02. Giả Kim (Alchemist)', loop: 'Phối thảo dược/tuyến độc & kiểm soát áp suất chưng cất (sai công thức dễ nổ vạc!).', bonus: 'Pha bình HP/MP, giải độc, bom khói/axit (miễn -70％), thuốc giảm chỉ số & dược phẩm 18+.' },
    { id: 'SJ03', g: 'craft', name: '03. Thợ May & Thuộc Da', loop: 'Cắt mẫu từ da/tơ quái & khâu sợi ma lực.', bonus: 'May giáp nhẹ, áo kháng nguyên tố, đồ Cosmetic & vá giáp Stage 1–3.' },
    { id: 'SJ04', g: 'craft', name: '04. Thợ Mộc & Kiến Trúc', loop: 'Gom gỗ từng tầng + bản vẽ + thời gian thi công thật.', bonus: 'Nội thất Nhà Guild, dựng pháo đài Event & đóng thuyền T8.' },
    { id: 'SJ05', g: 'craft', name: '05. Cơ Giới Sư (T3+)', loop: 'Ghép lõi hơi nước + mạch truyền động.', bonus: 'Lắp pháo tự động, bẫy bánh răng, Holo-Cam & máy bay cơ khí.' },
    { id: 'SJ06', g: 'craft', name: '06. Thợ Kim Hoàn & Khảm', loop: 'Đòi hỏi DEX cao và bột tinh thể.', bonus: 'Chế nhẫn kháng trạng thái & khảm Lõi Boss vào ổ trang bị.' },
    { id: 'SJ07', g: 'art', name: '07. Đầu Bếp Thực Chiến', loop: 'Độ tươi nguyên liệu + dao + nêm gia vị + canh lửa thật.', bonus: 'Buff 30p–3h (+VIT/MP/Kháng); nấu hỏng tạo Món Ăn Hắc Ám gây độc.' },
    { id: 'SJ08', g: 'art', name: '08. Nhạc Công / Thi Nhân', loop: 'Chiếm 2 tay cầm đàn giữ nhịp; bị khựng là đứt buff.', bonus: 'Hào quang tăng tốc/MP, GIẢI TRẠNG THÁI NGỦ (cứu Tanker Pure VIT) & kiếm tip Gold.' },
    { id: 'SJ09', g: 'art', name: '09. Họa Sĩ / Nhiếp Ảnh VR', loop: 'Canh sáng & màn trập bằng Holo-Cam.', bonus: 'Ảnh độc bán cho báo Tokyo kiếm Yên ¥ hoặc làm bằng chứng truy nã PK.' },
    { id: 'SJ10', g: 'art', name: '10. Trà Sư & Pha Chế Rượu', loop: 'Kiểm soát nhiệt nước / ủ rượu nguyên liệu quái.', bonus: 'Trà hồi Composure/kháng mê hoặc; rượu gây 4 giai đoạn say.' },
    { id: 'SJ11', g: 'gather', name: '11. Thợ Mỏ (Miner)', loop: 'Dò mạch quặng bằng tiếng vang; gõ mạnh dễ kéo quái hang!', bonus: 'Đào quặng sắt, pha lê T2, tinh thể hơi nước T3, đá nham thạch T9.' },
    { id: 'SJ12', g: 'gather', name: '12. Dược Thảo & Làm Vườn', loop: 'Hái đúng cách giữ dược tính; trồng ở vườn căn hộ/Guild.', bonus: 'Cỏ giải độc, hoa đêm T4.' },
    { id: 'SJ13', g: 'gather', name: '13. Ngư Phủ (Angler)', loop: 'Chọn mồi + đọc rung dây câu theo dòng chảy.', bonus: 'Câu cá nấu buff, kéo rương T1/T7/T8 hoặc kéo nhầm Boss Thủy Quái!' },
    { id: 'SJ14', g: 'gather', name: '14. Thợ Săn & Lột Da', loop: 'Thao tác dao trong cửa sổ 60 giây trước khi xác quái tan.', bonus: 'Giữ phẩm chất Hiếm cho vảy rồng, nanh thú, tuyến độc.' },
    { id: 'SJ15', g: 'utility', name: '15. Hải Đồ & Khảo Cổ', loop: 'Dò lối ẩn, giải mã bia cổ & vẽ bản đồ bán.', bonus: 'Mở Giám Định (Appraisal) soi đồ chưa rõ tên/lời nguyền ẩn.' },
    { id: 'SJ16', g: 'utility', name: '16. Thương Nhân & Thẩm Định', loop: 'Dựng sạp di động, quản lý dòng tiền & hợp đồng.', bonus: '+15％ giá bán NPC, giảm phí Sàn Đấu Giá & phát hiện hàng giả.' },
    { id: 'SJ17', g: 'utility', name: '17. Chăm & Nhân Giống Thú', loop: 'Chế bánh thưởng & ấp trứng quái nở sớm.', bonus: 'Mở nhánh tiến hóa ẩn thú đồng hành Tầng 7.' },
    { id: 'SJ18', g: 'utility', name: '18. Môi Giới Tin Đồn & Truy Vết', loop: 'Đọc dấu chân/máu PKer còn mới & lọc nhiễu 3-Hop.', bonus: 'Mở kênh Chợ Đen D8 & hợp đồng săn thưởng Truy Nã.' },
  ],
  pets: [
    { id: 'PET_SYRUP', name: 'Syrup & Oboro', tag: 'Mở G2 · Event 2', owner: 'Maple & Sally', desc: 'Rùa xanh Syrup (Megamorph chở cả bang + Psychokinesis thành pháo đài bay) & Cáo 2 đuôi Oboro (hỏa pháp, Shadow Clone, tàng hình nhóm).' },
    { id: 'PET_MT4', name: 'Haku · Sou · Necro · Fay', tag: 'Mở G6 · Tầng 7', owner: 'Kasumi · Kanade · Kuromu · Iz', desc: 'Bạch Xà Haku (tê liệt), Slime Sou (sao chép 100％ đồng đội), Giáp Sống Necro (đổi Công/Thủ), Tiên Fay (dây nước kích bom).' },
    { id: 'PET_BEARS', name: 'Tsukimi & Yukimi', tag: 'Mở G6 · Tầng 7', owner: 'Mai & Yui', desc: 'Hai Gấu Sao mang kỹ năng Star Step bù hoàn toàn 0 AGI và Power Share cộng hưởng lực đập.' },
    { id: 'PET_HS3', name: 'Ray · Knots · Earth', tag: 'Mở G6 · Tầng 7', owner: 'Payne · Frederica · Drag', desc: 'Thanh Long Ray (không chiến), Chim Knots (chuyền kỹ năng giữa đồng minh), Thổ Linh Earth (dựng tường đá).' },
    { id: 'PET_FE4', name: 'Ignis · Clear · Bell · Nhãn Cầu', tag: 'Mở G6 · Tầng 7', owner: 'Mii · Marx · Misery · Lily/Wilbert', desc: 'Phượng Hoàng Ignis (mưa lửa), Tắc kè Clear (ngụy trang), Mèo Bell (Last Prayer bất tử đội), Nhãn Cầu Tag-Team.' },
    { id: 'PET_MOUNT', name: 'Máy Bay Iz & Thú Thuê T10', tag: 'Phương tiện G8+/G10', owner: 'Liên Tầng', desc: 'Máy bay cơ khí chở tổ đội vượt địa hình & Ngựa/Rồng thuê phi chiến đấu T10 (bị chặn ở Vùng Cấm Bay).' },
  ],
  characters: [
    { id: 'C_MAPLE', g: 'maple-tree sfw', src: 'CANON', age: '15–16t · <18 SFW', name: 'Maple (Honjou Kaede)', guildId: 'G_MT', classId: 'CL_SHIELD', petId: 'PET_SYRUP', zoneId: 'Z1', rank: '#3 Event 1', look: '145cm, tóc bob đen có cọng ahoge rung theo cảm xúc, giáp đen viền đỏ Black Rose.', stats: { VIT: 100, STR: 0, AGI: 0, INT: 0, DEF: 100 }, skills: 'Absolute Defense, Hydra, Devour → Syrup, Loving Sacrifice → Machine God, Atrocity → Throne, Helping Hand.', xh: 'Tớ–Cậu / Em–Anh/Chị · P0', quotes: ['“Ồ, cái khiên này nhìn dễ thương ghê, mà không đau chút nào luôn!”', '“Xin lỗi nhé, đòn đó không có tác dụng với tớ đâu. Hydra!”'] },
    { id: 'C_SALLY', g: 'maple-tree sfw', src: 'CANON', age: '15–16t · <18 SFW', name: 'Sally (Shiromine Risa)', guildId: 'G_MT', classId: 'CL_ASSASSIN', petId: 'PET_SYRUP', zoneId: 'Z1', rank: 'Top Tier PvP', look: '158cm, dáng săn dân bơi, tóc nâu đuôi ngựa cao, áo khoác & khăn Ocean Set.', stats: { VIT: 0, STR: 78, AGI: 100, DEX: 92, INT: 45 }, skills: 'Super Speed, Sword Dance, Empty Vessel, Dive, Oboro, Mirage Set (G8+).', xh: 'Tớ–Cậu / Tôi–Cậu · P1 nhẹ', quotes: ['“Đoán sai rồi. Lúc cậu vừa nhấc vai lên là đã lộ hết góc chém đấy.”'] },
    { id: 'C_KUROMU', g: 'maple-tree adult', src: 'CANON', age: '26t · 18+', name: 'Kuromu', guildId: 'G_MT', classId: 'CL_SHIELD', petId: 'PET_MT4', zoneId: 'Z1', rank: '#9 Event 1', look: '182cm, vai rộng rắn chắc, tóc bạc ngắn rối, giáp xám → giáp xương đỏ Undead Lord.', stats: { VIT: 86, STR: 42, AGI: 25, INT: 20, HP: 95 }, skills: 'Dead or Alive (50％ vô hạn), Soul Sucker, miễn độc/ngủ/choáng, thú Necro (G6+).', xh: 'Anh–Em / Tôi–Cậu · 18+ M-SOFT', quotes: ['“Lùi về sau lưng tôi đi. Chừng nào tấm khiên này còn đứng đây thì đám quái chưa qua nổi đâu.”'] },
    { id: 'C_IZ', g: 'maple-tree adult', src: 'CANON', age: '25t · 18+', name: 'Iz', guildId: 'G_MT', classId: 'CL_CRAFT', petId: 'PET_MT4', zoneId: 'Z2', rank: 'Bậc Thầy Rèn', look: '163cm, tóc nâu mật buộc gọn, mắt hổ phách, tạp dề da đầy túi & kính bảo hộ.', stats: { DEX: 95, INT: 70, STR: 25, VIT: 35, CRAFT: 100 }, skills: 'Rèn/Giả Kim/May bậc thầy, bẫy & bom miễn phạt -70％, thú Fay (G6+).', xh: 'Chị–Em / Tôi–Quý khách · 18+ M-SOFT/POET', quotes: ['“Nguyên liệu này độ tinh khiết cao hiếm thấy đấy. Nếu trả đúng giá công, tôi nhận rèn bộ riêng.”'] },
    { id: 'C_KASUMI', g: 'maple-tree adult', src: 'CANON', age: '20t · 18+', name: 'Kasumi', guildId: 'G_MT', classId: 'CL_SAMURAI', petId: 'PET_MT4', zoneId: 'Z4', rank: '#6 Event 1', look: '166cm, tóc đen dài buộc cao, mắt tím sắc, kimono → trang phục tím Yukari.', stats: { STR: 78, AGI: 92, DEX: 85, VIT: 35, INT: 30 }, skills: 'Iaijutsu, yêu đao Yukari (G5+), Bạch Xà Haku (G6+), Origin of Sword - Void.', xh: 'Tôi–Cậu/Anh (D5 cổ) · 18+ M-POET (CHỈ dạng 20t!)', quotes: ['“Đã rút kiếm thì đừng giữ tay. Xin chỉ giáo.”'] },
    { id: 'C_KANADE', g: 'maple-tree sfw', src: 'CANON', age: '15–16t · <18 SFW', name: 'Kanade', guildId: 'G_MT', classId: 'CL_REDMAGE', petId: 'PET_MT4', zoneId: 'Z7', rank: 'Quân sư Đố', look: '156cm, tóc xám xanh, nụ cười mèo, áo choàng đỏ trắng & khối Akashic Records.', stats: { INT: 92, DEX: 65, AGI: 40, VIT: 18, STR: 10 }, skills: 'Trí nhớ ảnh chụp, Akashic Records (9 chiêu/ngày), Vancian Magic, Slime Sou.', xh: 'Tôi–Cậu / Tớ–Cậu · P0', quotes: ['“À, nước cờ này thú vị đấy. Cậu vừa để hở góc phải mất rồi.”'] },
    { id: 'C_MAI', g: 'maple-tree sfw', src: 'CANON', age: '12–14t · <18 SFW', name: 'Mai', guildId: 'G_MT', classId: 'CL_DEST', petId: 'PET_BEARS', zoneId: 'Z2', rank: 'Pure STR', look: '138cm, tóc đen dài nơ xanh lá, mắt cụp hiền, vác 4–8 đại chùy khổng lồ.', stats: { STR: 100, VIT: 0, AGI: 0, DEX: 30, INT: 0 }, skills: 'Destroyer, Destroy Mode, Gấu Tsukimi (Star Step), 8 đại chùy.', xh: 'Em–Anh/Chị · Chị–Em (Yui) · P0', quotes: ['“Ưm... nếu đứng trong tầm khiên chị Maple thì em đập nát nó được ạ!”'] },
    { id: 'C_YUI', g: 'maple-tree sfw', src: 'CANON', age: '12–14t · <18 SFW', name: 'Yui', guildId: 'G_MT', classId: 'CL_DEST', petId: 'PET_BEARS', zoneId: 'Z2', rank: 'Pure STR', look: '138cm, tóc trắng dài nơ hồng, mắt xếch tự tin, song hành cùng Mai.', stats: { STR: 100, VIT: 0, AGI: 0, DEX: 30, INT: 0 }, skills: 'Đồng bộ 100％ với Mai + Gấu Yukimi (Star Step, Power Share), 8 đại chùy.', xh: 'Em–Anh/Chị · Em–Chị (Mai) · P0', quotes: ['“Đừng lo chị Mai! Lần này tụi mình cứ vung hết cả tám cây búa là xong ngay thôi!”'] },
    { id: 'C_PAYNE', g: 'holy-sword adult', src: 'CANON', age: '24t · 18+', name: 'Payne', guildId: 'G_HS', classId: 'CL_PALADIN', petId: 'PET_HS3', zoneId: 'Z2', rank: '#1 Event 1', look: '180cm, tóc bạch kim, mắt xanh nhạt, áo choàng trắng viền xanh hoàng gia.', stats: { STR: 88, VIT: 82, AGI: 78, INT: 70, DEX: 84 }, skills: 'Holy Sword, Spell Blade, Defense Break, Stout Guardian, Thanh Long Ray.', xh: 'Tôi–Cô/Anh/Cậu · 18+ M-POET', quotes: ['“Đừng bao giờ đánh giá thấp một bang hội chỉ vì quân số ít. Toàn đội, giữ vững đội hình.”'] },
    { id: 'C_DREAD', g: 'holy-sword adult', src: 'CANON', age: '23t · 18+', name: 'Dread', guildId: 'G_HS', classId: 'CL_ASSASSIN', petId: 'PET_HS3', zoneId: 'Z2', rank: '#2 Event 1', look: '176cm, gầy gân guốc, tóc đen rối, khăn tối màu che nửa cổ.', stats: { AGI: 97, STR: 78, DEX: 90, VIT: 20, INT: 25 }, skills: 'Godspeed, Chí mạng Xuyên Giáp, Stout Guardian.', xh: 'Tôi–Cậu/Cô · 18+ M-COLD → M-ROUGH', quotes: ['“Mất một mạng mà lấy đủ tọa độ với bán kính kỹ năng của địch, kèo này lời chán.”'] },
    { id: 'C_FRED', g: 'holy-sword adult', src: 'CANON', age: '21t · 18+', name: 'Frederica', guildId: 'G_HS', classId: 'CL_REDMAGE', petId: 'PET_HS3', zoneId: 'Z1', rank: 'Tình báo', look: '160cm, tóc vàng buộc hai lọn, mắt xanh mèo, váy pháp sư trắng viền vàng.', stats: { INT: 88, DEX: 75, AGI: 55, VIT: 28, STR: 15 }, skills: 'Multi-Barrier, Multi-Sunbeam, chim Knots chuyền kỹ năng (G6+).', xh: 'Tôi–Cậu/Cô/Anh · 18+ M-ROUGH', quotes: ['“Ôi chà, mắt tôi thấy hết góc xoay cổ tay rồi nhé.”'] },
    { id: 'C_DRAG', g: 'holy-sword adult', src: 'CANON', age: '25t · 18+', name: 'Drag', guildId: 'G_HS', classId: 'CL_DEST', petId: 'PET_HS3', zoneId: 'Z2', rank: '#5 Event 1', look: '188cm, cơ bắp cuồn cuộn, tóc nâu dựng, vác đại phủ hai lưỡi.', stats: { STR: 92, VIT: 76, AGI: 45, DEX: 60, INT: 12 }, skills: 'Fissure, Stampede, Ground Lance, Thổ Linh Earth (G6+).', xh: 'Tôi–Cậu/Anh em · 18+ M-ROUGH', quotes: ['“Ha ha! Càng nhìn mấy trò của tụi Maple Tree não tôi càng muốn tan chảy mất thôi!”'] },
    { id: 'C_MII', g: 'flame-emperor adult', src: 'CANON', age: '20t · 18+', name: 'Mii', guildId: 'G_FE', classId: 'CL_MAGE', petId: 'PET_FE4', zoneId: 'Z4', rank: '#4 Event 1', look: '158cm, tóc đỏ rực cài vương miện nhỏ, mắt hổ phách, áo choàng đỏ uy nghi.', stats: { INT: 98, DEX: 70, AGI: 45, VIT: 22, STR: 10 }, skills: 'Flame Prison (50s), Inferno, Flare Accel, Self-Destruct, Phượng Hoàng Ignis.', xh: 'Công khai: Ta–Ngươi · 18+ M-SOFT', quotes: ['“Đừng hòng bước qua bức tường lửa này. Hãy ghi nhớ sức mạnh của Viêm Đế đi!”'] },
    { id: 'C_SHIN', g: 'flame-emperor adult', src: 'CANON', age: '22t · 18+', name: 'Shin', guildId: 'G_FE', classId: 'CL_SAMURAI', petId: 'PET_FE4', zoneId: 'Z2', rank: '#7 Event 1', look: '177cm, tóc nâu đỏ rối, giáp đỏ–đen viền vàng kèm khiên nhỏ.', stats: { STR: 82, AGI: 86, DEX: 85, VIT: 45, INT: 30 }, skills: 'Split-Sword (10–20 kiếm bay), Flechette Storm, nhảy lên kiếm bay.', xh: 'Tôi–Cô/Cậu · 18+ M-ROUGH/SOFT', quotes: ['“Kasumi! Lần tới nhất định tôi sẽ thắng cô một trận sòng phẳng!”'] },
    { id: 'C_MARX', g: 'flame-emperor adult', src: 'CANON', age: '21t · 18+', name: 'Marx', guildId: 'G_FE', classId: 'CL_TRAP', petId: 'PET_FE4', zoneId: 'Z2', rank: '#8 Event 1', look: '157cm, mảnh khảnh, tóc xám che mắt phải, áo choàng đen–trắng.', stats: { DEX: 94, INT: 76, AGI: 60, VIT: 26, STR: 22 }, skills: 'Remote Location, Holy Chains (khóa 3s), Secret Flower, Tắc kè Clear.', xh: 'Tôi–Cậu/Cô · 18+ M-SOFT', quotes: ['“Haiz, nghề đặt bẫy như tôi vốn chẳng ngầu gì đâu... nhưng cậu cứ bước thêm nửa bước nữa xem.”'] },
    { id: 'C_MISERY', g: 'flame-emperor adult', src: 'CANON', age: '23t · 18+', name: 'Misery', guildId: 'G_FE', classId: 'CL_CLERIC', petId: 'PET_FE4', zoneId: 'Z2', rank: '#10 Event 1', look: '167cm, tóc tím nhạt dài mượt, lễ phục mục sư trắng–đỏ mùi oải hương.', stats: { INT: 90, VIT: 55, DEX: 75, AGI: 42, STR: 15 }, skills: 'Kho bình MP khổng lồ, Quang kích, Mèo Bell (Last Prayer G6+).', xh: 'Tôi–Ngài/Cô/Cậu · 18+ M-SOFT/POET', quotes: ['“Đừng nói thế, Marx. Không có mạng bẫy của cậu thì tuyến đầu sao giữ vững nổi.”'] },
    { id: 'C_VELVET', g: 's2-guilds adult', src: 'CANON', age: '21t · 18+', name: 'Velvet', guildId: 'G_S2', classId: 'CL_BRAWLER', petId: '', zoneId: 'Z910', rank: 'Top 10 S2', look: '165cm, tóc vàng uốn lọn, váy quý tộc đỏ–đen phối găng sắt tia điện.', stats: { STR: 88, AGI: 84, INT: 65, DEX: 75, VIT: 32 }, skills: "Byakko (Bạch Hổ), Thor's Hammer (quét AoE, cạn 100％ sạc).", xh: 'Ta/Tôi–Cậu/Ngươi · 18+ M-ROUGH', quotes: ['“Đi thôi nào Hinata! Đã tới lúc cho cả máy chủ biết sức nặng của tia sét thật sự!”'] },
    { id: 'C_HINATA', g: 's2-guilds adult', src: 'CANON', age: '19t · 18+', name: 'Hinata', guildId: 'G_S2', classId: 'CL_REDMAGE', petId: '', zoneId: 'Z910', rank: 'Top 10 S2', look: '154cm, nhỏ nhắn tóc nâu tro, ôm con búp bê nửa thỏ nửa gấu khâu chỉ.', stats: { INT: 89, VIT: 35, DEX: 72, AGI: 30, STR: 12 }, skills: 'Trọng lực khóa góc di chuyển, kéo rút đồng minh.', xh: 'Tôi–Cậu/Anh/Chị · 18+ M-SOFT', quotes: ['“Velvet... cậu lại chạy quá nhanh rồi. Để tớ nén trọng lực phía sau.”'] },
    { id: 'C_LILY', g: 's2-guilds adult', src: 'CANON', age: '22t · 18+', name: 'Lily', guildId: 'G_S2', classId: 'CL_ARCHER', petId: 'PET_FE4', zoneId: 'Z910', rank: 'Top 10 S2', look: '164cm, đổi màu tóc theo thế: tím đậm (Ninja Maid) ↔ hồng rực (Nữ Hoàng).', stats: { INT: 82, DEX: 88, AGI: 76, VIT: 38, STR: 45 }, skills: 'Tag-Team Maid/Queen, triệu hồi Nhãn Cầu Không Mặt cùng Wilbert.', xh: 'Tôi–Cậu/Quý khách · 18+ M-ROUGH/POET', quotes: ['“Đổi thế thôi, Wilbert. Tới lúc kết thúc màn dạo đầu này rồi.”'] },
    { id: 'C_WILBERT', g: 's2-guilds adult', src: 'CANON', age: '24t · 18+', name: 'Wilbert', guildId: 'G_S2', classId: 'CL_ARCHER', petId: 'PET_FE4', zoneId: 'Z910', rank: 'Top 10 S2', look: '181cm, vest đen quản gia chuẩn mực, tóc xám bạc, găng trắng cầm cung dài.', stats: { DEX: 96, STR: 82, AGI: 74, INT: 68, VIT: 36 }, skills: 'Fortress Breakthrough (xuyên cả VIT Maple!), Chiến Quản Gia ↔ Xạ Thủ.', xh: 'Tôi–Cậu/Cô/Ngài · 18+ M-COLD/POET', quotes: ['“Mục tiêu lệch ba bước sang trái. Tôi sẽ bắn xuyên từ góc này.”'] },
    { id: 'P_REN', g: 'player adult', src: 'ORIGINAL', age: '20t · 18+', name: 'Takahashi Ren (Mẫu 1)', guildId: 'G_LIFE', classId: 'CL_CRAFT', petId: '', zoneId: 'Z1', rank: 'Starter Preset', look: '172cm, tạp dề da nâu buộc túi gia vị; Tokyo làm ca đêm Z7.', stats: { DEX: 78, VIT: 55, INT: 45, STR: 35, AGI: 42 }, skills: 'Đầu Bếp + Ngư Phủ + Dược Thảo; quay Holo-Stream ẩm thực kiếm Yên ¥.', xh: 'Tôi/Em/Anh · 18+ Slow-Burn', quotes: ['“Súp nóng mới ra nồi đây, ăn trước khi qua cổng Rừng Thì Thầm nhé?”'] },
    { id: 'P_MEI', g: 'player adult', src: 'ORIGINAL', age: '26t · 18+', name: 'Kuroda Mei / Vane (Mẫu 2)', guildId: 'G_GRAY', classId: 'CL_TRAP', petId: '', zoneId: 'D8', rank: 'Starter Preset', look: '164cm, áo choàng xám sờn vạt, găng da nửa ngón; Tokyo Z1.', stats: { AGI: 80, DEX: 85, VIT: 45, INT: 60, STR: 40 }, skills: 'Bậc Thầy Bẫy + Môi Giới Tin Đồn + Hải Đồ Sư; độ khó GRIT.', xh: 'Tôi–Cậu/Anh/Ngài · 18+ Switch', quotes: ['“Đặt nửa tiền cọc lên bàn trước, bản đồ lối tắt sẽ tới tay cậu đúng giờ hẹn.”'] },
    { id: 'P_AKIRA', g: 'player adult', src: 'ORIGINAL', age: '23t · 18+', name: 'Hoshino Akira / Kael (Mẫu 3)', guildId: 'G_HS', classId: 'CL_LANCER', petId: '', zoneId: 'Z1', rank: 'Starter Preset', look: '179cm, giáp nhẹ xám đen không huy hiệu; Tokyo Z2/Z3.', stats: { STR: 76, AGI: 78, VIT: 65, DEX: 82, INT: 40 }, skills: 'Thương Kỵ Tiên Phong + Thợ Rèn + Hải Đồ Sư; tranh Top 10 Event 1.', xh: 'Tôi/Anh · 18+ Slow-Burn', quotes: ['“Ba giây hồi chiêu vừa dứt. Tới lượt kiểm tra sức bền tuyến đầu rồi.”'] },
  ],
  npcs: [
    { id: 'N_ADM', cat: 'sys', src: 'CANON', name: 'Hội Đồng Admins A–E', tag: 'Tokyo Z1 · G_ADM', role: '5 Nhà phát triển (28–36t)', gate: 'Phòng Admin Marunouchi Z1 · Trực 24/7', look: '5 dev áo sơ mi nhàu, cốc cà phê xếp chồng; đại diện mascot Gấu/Thỏ/Mèo/Chim/Chó.', skills: 'Thiết kế Boss & bản vá, giữ quy tắc không khóa nick người chơi hợp lệ.', quotes: ['“Đừng nói với tôi là con bé đang ăn luôn con Boss đó nhé?!”', '“Cấm thiết kế dạ dày cho mọi con Boss mới từ hôm nay!”'] },
    { id: 'N_SEC', cat: 'sys', src: 'CANON', name: 'Thư Ký Mới', tag: 'Z1 · G5+ · 18+', role: 'Thư ký vận hành (27t)', gate: 'G5+ Phòng Admin Z1', look: '166cm, vest công sở gọn gàng, kính gọng mảnh, tóc búi thấp.', skills: 'Quản trị doanh thu, điều phối ngân sách & thưởng toàn đội.', quotes: ['“Biểu đồ nạp thẻ vừa tăng vọt nhờ cô bé đó đấy. Tôi sẽ đi xin tăng lương cho cả phòng.”'] },
    { id: 'N_DORA', cat: 'sys', src: 'CANON', name: 'MC Dorazou', tag: 'Event Broadcast', role: 'Linh vật rồng phát thanh', gate: 'Mọi Sự kiện & Bản vá NWO', look: 'Rồng xanh nhỏ có cánh phát sáng bay trên quảng trường.', skills: 'Phát thanh thể lệ sự kiện (ROAR! / -dra!).', quotes: ['“ROAR! Sự kiện mới chính thức khai mở rồi đây!”'] },
    { id: 'N_DRAGQ', cat: 't9', src: 'CANON', name: 'Nữ Hoàng Long Nhân', tag: 'Tầng 9 · 18+', role: 'Chúa tể Hỏa Quốc Hắc Ám', gate: 'G9+ Đền Dung Nham T9', look: '176cm, sừng rồng đen ánh vàng, mắt dọc rực lửa, vương phục đỏ thẫm.', skills: 'Hỏa long pháp (5+), thưởng danh tiếng Phe Hắc Ám.', quotes: ['“Ngươi đủ bản lĩnh bước qua biển dung nham mà không quỳ gối sao? Thú vị.”'] },
    { id: 'N_LIGHTK', cat: 't9', src: 'CANON', name: 'Quang Minh Vương', tag: 'Tầng 9 · 18+', role: 'Chúa tể Băng Quốc Quang Minh', gate: 'G9+ Thành Băng T9', look: '184cm, tóc trắng dài, vương miện băng tinh, áo choàng trắng bạc.', skills: 'Băng quang pháp (5+), đề cao kỷ luật tuyệt đối.', quotes: ['“Ánh sáng của vương quốc này chỉ ban cho kẻ giữ trọn kỷ luật.”'] },
    { id: 'N_KURO', cat: 'street', src: 'ORIGINAL', name: 'Kurogane', tag: 'T1–T2 & D8 · 18+', role: 'Môi giới vùng xám (27t)', gate: 'Quảng trường T1–T2 & D8 ban đêm', look: '175cm, áo choàng xám chìm lẫn đám đông, nhẫn sắt mờ xước.', skills: 'Bẫy & Môi giới Chợ Đen x2–x5.', quotes: ['“Ở dưới cống ngầm này không hỏi tên trắng hay tên đỏ, chỉ hỏi túi cậu dày bao nhiêu.”'] },
    { id: 'N_REIKA', cat: 'street', src: 'ORIGINAL', name: 'Reika ("Ưng Bạc")', tag: 'T1–T4 · 18+', role: 'Thợ săn tiền thưởng hạng A (25t)', gate: 'Tuần tra vùng biên T1–T4', look: '171cm, tóc đen lệch mái, giáp da bạc & trường thương.', skills: 'Vanguard Lancer (5), Truy vết dấu chân PKer.', quotes: ['“Tên còn trắng thì lùi sang bên. Con mồi của tôi đang trốn ngay sau hẻm đá kia.”'] },
    { id: 'N_SOUMA', cat: 'street', src: 'ORIGINAL', name: 'Souma', tag: 'T1–T8 · 18+', role: 'Hội trưởng La Bàn Vô Tận (26t)', gate: '20:00–01:30 T1–T8', look: '178cm, kính nửa viền, áo thám hiểm nhiều túi cuộn bản đồ.', skills: 'Hải Đồ Sư & Giám Định (5), thu mua bản đồ & cổ vật lạ.', quotes: ['“Bản đồ khu vực này giá năm mươi nghìn Gold. Hoặc đổi cho tôi một tọa độ mới.”'] },
    { id: 'N_HARUKA', cat: 'street', src: 'ORIGINAL', name: 'Haruka ("Bếp Lửa Đêm")', tag: 'T1–T2 · 18+', role: 'Streamer Ẩm Thực & Đầu Bếp (24t)', gate: '19:00–23:00 T1–T2', look: '161cm, tạp dề trắng dính bột & Holo-Cam bay bên vai.', skills: 'Đầu Bếp (5), Holo-Stream (4) — hay quên bật độ trễ livestream!', quotes: ['“Này cậu kia, khiên to ghê! Có nhận kèo hộ vệ nửa tiếng không, trả bằng súp buff + Gold luôn!”'] },
    { id: 'N_LYRA', cat: 'street', src: 'ORIGINAL', name: 'Lyra & Madam Vesper', tag: 'T1 & D8 · 18+', role: 'Nhạc Công / Chủ Quán Rượu Ngầm', gate: 'Lyra: T1–T2 · Vesper: D8 (20:00–05:00)', look: 'Lyra ôm đàn hạc mòn phím · Vesper mặc đầm nhung đen dưới đèn tím D8.', skills: 'Lyra dạy Nghề Nhạc Công giải Ngủ · Vesper bán đồ Chợ Đen x2–x5.', quotes: ['Lyra: “Giữ đúng nhịp dây đàn, ngay cả chiến binh ngủ sâu nhất cũng sẽ mở mắt.”'] },
  ],
  mobs: [
    { id: 'M_POISON', cat: 'unique-boss', src: 'CANON', name: 'Rồng Độc (Poison Dragon)', zoneId: 'Z1', drop: 'Bộ Unique Black Rose · Crescent Moon · Hydra · Devour', desc: 'Boss hầm ngục ẩn Tầng 1. Phun độc liên tục; cực nguy hiểm nếu thiếu kháng độc hoặc đánh không dứt điểm.' },
    { id: 'M_TREE', cat: 'field', src: 'CANON', name: 'Cây Cổ Thụ / Thần Rừng', zoneId: 'Z1', drop: 'Mở Cổng lên Tầng 2', desc: 'Boss Cổng Tầng 1 đòi hỏi phối hợp cắt hồi phục & né đòn rễ cây diện rộng.' },
    { id: 'M_SILVERW', cat: 'event-boss', src: 'CANON', name: 'Chim Băng Silverwing', zoneId: 'Z2', drop: 'Cặp trứng thú Syrup & Oboro (Event 2)', desc: 'Boss do Admin B thiết kế trên đỉnh núi tuyết Sự Kiện 2 với luồng băng áp đảo.' },
    { id: 'M_TWIN', cat: 'field', src: 'CANON', name: 'Cặp Sinh Đôi Ma (Tầng 6)', zoneId: 'Z56', drop: 'Nguyên liệu hiếm Tầng 6', desc: 'Truy đuổi không có thanh máu thông thường trong Dinh thự Mê cung; vật lý thường xuyên qua.' },
    { id: 'M_SILVERK', cat: 'event-boss', src: 'CANON', name: 'Hiệp Sĩ Bạc (Silver Knight)', zoneId: 'Z910', drop: 'Đỉnh Tháp T10 Sự Kiện 7', desc: 'Sát thương chuẩn True Damage xuyên 100％ VIT/DEF — khắc tinh trực tiếp của build Pure VIT.' },
    { id: 'M_ALPHA', cat: 'event-boss', src: 'CANON', name: 'Siêu Boss Code Alpha', zoneId: 'Z7', drop: 'Phần thưởng Liên Minh Event 8', desc: 'Quái vật khổng lồ gấp 10 lần Atrocity, gọi mưa thiên thạch buộc 3 đại bang hội hợp lực.' },
    { id: 'M_DAEMON', cat: 'event-boss', src: 'CANON', name: 'Ma Vương Tầng 10', zoneId: 'Z910', drop: 'Mở kỷ nguyên Hậu Canon', desc: 'Boss Raid 24 người gồm 3 pha: Chiến Vương → Đổi vật lý 9 tầng mỗi 60s → Lõi Hủy Diệt.' },
    { id: 'M_RARE', cat: 'field', src: 'EXPANDED', name: 'Quái Biến Dị Đêm & Alpha', zoneId: 'Z1', drop: 'Lõi Khảm & Công thức Nghề Phụ', desc: 'Xuất hiện sau 20:00 hoặc dưới Trăng Đỏ. Tỷ lệ rớt nguyên liệu bậc Hiếm cao hơn quái thường.' },
  ],
  items: [
    { id: 'IT_BR', src: 'CANON', name: 'Bộ Unique Black Rose & Replica', tier: 'Unique Series', desc: 'Tự tái tạo mạnh hơn khi vỡ (Destruction Growth), gắn sẵn Hydra, Devour & Seeping Chaos.' },
    { id: 'IT_OC', src: 'CANON', name: 'Bộ Ocean & Mirage Set', tier: 'Unique Series', desc: 'Trang bị đặc thù cho Assassin AGI (Sally): bộ Ocean lặn T2 và bộ Mirage T8 giả tên kỹ năng.' },
    { id: 'IT_UNDEAD', src: 'CANON', name: 'Bộ Undead Lord & Yêu Đao Yukari', tier: 'Unique / Cursed', desc: 'Undead Lord mở Dead or Alive; Yukari tự sửa nhưng kèm lời nguyền trừ 50％ HP hoặc thu nhỏ.' },
    { id: 'IT_CHARM', src: 'CANON', name: 'Bùa Đen / Trắng Tầng 4', tier: 'Tiêu hao T4', desc: 'Bùa Đen khóa 1 kỹ năng mục tiêu; Bùa Trắng chống phong ấn. Mua tại Tiệm Bùa Edo với giá rất cao.' },
    { id: 'IT_KEY', src: 'CANON', name: 'Chìa Khóa Trắng & Lost Legacy', tier: 'Khảo cổ / Nhiệm vụ', desc: 'Vật phẩm bí ẩn chưa hiện công dụng ngay, cần Hải Đồ Sư giám định bậc cao.' },
    { id: 'IT_VR', src: 'EXPANDED', name: 'Mũ Full-Dive Neural VR', tier: 'Đời thực ¥75k–150k', desc: 'Thiết bị kết nối 5 giác quan đặt tại phòng Tokyo Z1–Z8; hỏng hóc sẽ cắt kết nối NWO ngay lập tức.' },
  ],
  quests: [
    { src: 'CANON', title: 'Nhiệm Vụ Chuỗi: Hiệp Sĩ Nhân Từ', req: 'Cần Nhẫn Ong Chúa Rừng (T1)', reward: 'Kỹ năng Thiên Sứ Loving Sacrifice (10m)', desc: 'Giúp hai mẹ con NPC từ Tầng 1 lên vùng đất an toàn Tầng 5.' },
    { src: 'CANON', title: 'Thử Thách Nghĩa Địa Ma (Solo)', req: '1.000+ lần tử vong hoặc vượt ngục đơn', reward: 'Bộ Unique Undead Lord', desc: 'Kuromu đã mở khóa con đường sinh tồn ở ngưỡng 1 HP.' },
    { src: 'EXPANDED', title: 'Ủy Thác Hộ Tống Bếp Lửa Đêm', req: 'Bảng Ủy Thác T1 · Giờ Quái Đêm', reward: '2.500 G + Món Buff 1h', desc: 'Bảo kê Streamer Haruka ra rìa rừng săn nguyên liệu sống trong 30 phút.' },
    { src: 'ORIGINAL', title: 'Lệnh Truy Nã Vùng Biên (Bạch Ưng)', req: 'Chỉ dành cho người chơi tên Trắng', reward: '15.000 – 80.000 G', desc: 'Lần dấu vết thực địa (0 GPS) hỗ trợ Reika truy bắt các đối tượng có Sát Nghiệp Đỏ Thẫm.' },
  ],
  rankingE1: [
    ['#1', 'Payne', 'Order of the Holy Sword', 'Vô địch toàn diện'],
    ['#2', 'Dread', 'Order of the Holy Sword', 'Tốc độ áp sát đỉnh cao'],
    ['#3', 'Maple', 'Maple Tree', '0 sát thương · 2.028 mạng'],
    ['#4', 'Mii', 'Kingdom of the Flame Emperor', 'Hỏa lực AoE hủy diệt'],
    ['#5', 'Drag', 'Order of the Holy Sword', 'Sức mạnh phá trận'],
    ['#6', 'Kasumi', 'Maple Tree', 'Kiếm thuật Iaijutsu'],
    ['#7', 'Shin', 'Kingdom of the Flame Emperor', 'Phân kiếm đa hướng'],
    ['#8', 'Marx', 'Kingdom of the Flame Emperor', 'Bẫy khống chế tầm xa'],
    ['#9', 'Kuromu', 'Maple Tree', 'Khiên trụ HP bền bỉ'],
    ['#10', 'Misery', 'Kingdom of the Flame Emperor', 'Mục sư tuyến sau'],
  ],
  econRows: [
    ['Nước lon, bữa tiện lợi, vé tàu ngắn', '600 – 1.000 JPY', 'Tokyo ¥', '1x sinh hoạt cơ bản'],
    ['Set bánh Cafe / Thú bông giới hạn', '1.500 – 8.000 JPY', 'Tokyo ¥', 'Bán đầu tháng tại Shibuya'],
    ['Đĩa game NWO / Mũ Full-Dive VR', '8.800 JPY · 75k–150k JPY', 'Tokyo ¥', 'Phần cứng thiết yếu'],
    ['Lương Baito / S3 / Chuyên gia S1–S2', '1.1k–1.5k/h · 250k–1M+/tháng', 'Tokyo ¥', 'Chi trả hóa đơn nhà'],
    ['Món ăn buff, bình hồi, mồi câu', '50 – 250 G', 'NWO Gold', 'PP-BASE 1x'],
    ['Thuê trọ ngày / Sửa giáp nhẹ', '500 – 1.500 G', 'NWO Gold', 'Tăng theo hệ số tầng'],
    ['Cuộn kỹ năng, đá mài, nhạc cụ, lõi', '2.000 – 25.000 G', 'NWO Gold', 'Sàn Đấu Giá Tầng 2'],
    ['Căn hộ thuê/tháng / Đá Bảo Hộ', '50.000 – 150.000 G', 'NWO Gold', 'Có rương riêng, vườn ươm'],
    ['Đặt rèn bậc thầy (Iz) / Lập Guild T2', '500k–1M G · 5.000.000 G', 'NWO Gold', 'Chợ Đen D8 nhân giá x2–x5'],
  ],
  tips: [
    { cat: 'build', title: '1. 3 Cổng Trang Bị Unique Series', badge: 'Unique', body: 'Chỉ rơi 1 bộ toàn server nếu thắng Solo + Ngay lần đầu (0 chết/0 rút) + Người đầu tiên.' },
    { cat: 'build', title: '2. Bom Miễn Phạt -70％ Cho Thuần Sản Xuất', badge: 'Synergy', body: 'Bỏ trống Nghề Chính bị trừ 70％ sát thương vũ khí trực tiếp, nhưng bom, mìn & lựu axit được miễn 100％.' },
    { cat: 'build', title: '3. 4 Điểm Yếu Của Pure VIT', badge: 'Build', body: 'Rất sợ Ngủ (Sleep), Xuyên Giáp/True DMG, Đẩy lùi và tốc chạy chậm một nửa — hãy đi cùng Nhạc Công.' },
    { cat: 'build', title: '4. Mượn Nhẫn Thú Đồng Hành T7', badge: 'T7', body: 'Nhẫn Bridge of Bonds cho phép tháo ra đưa đồng đội mượn tạm trong trận chiến để phối hợp bất ngờ.' },
    { cat: 'survive', title: '5. Quái Đêm (20:00+) & Đêm Trăng Đỏ', badge: 'Sinh tồn', body: 'Sau 20:00 quái hung hãn hơn; Đêm Trăng Đỏ (14 ngày/lần) mở mạnh PvP.' },
    { cat: 'survive', title: '6. Giữ Tên Trắng Tránh Sát Nghiệp', badge: 'PK', body: 'Đánh người vô tội hay giết NPC trung lập đẩy màu tên sang Đỏ/Truy Nã, khóa sạch tiệm chính phái.' },
    { cat: 'survive', title: '7. Mỏi Thần Kinh Sau Nén 84:1', badge: 'Tokyo', body: '1 tuần game = 2h thực làm trượt phản xạ ngoài đời; ốm sốt thật cũng truyền vào VR.' },
    { cat: 'survive', title: '8. Chuẩn Bị Cho Tầng 6 & Tầng 8', badge: 'Vật lý', body: 'Tầng 6 cần Phép/Thánh/Bùa mới đánh trúng Ma; Tầng 8 giáp nặng bị tụt tốc x0.3 dưới nước.' },
    { cat: 'life', title: '9. Kiếm Song Tệ Song Song', badge: 'Kinh tế', body: 'Gold từ ủy thác/nấu buff/vẽ bản đồ; Yên ¥ từ bán ảnh Holo-Cam hoặc Stream (nhớ bật độ trễ!).' },
    { cat: 'life', title: '10. Tách 4 Kho Chứa An Toàn', badge: 'Kho', body: 'Túi mang người có rủi ro rơi đồ khi chết ở trạng thái Truy Nã; hãy cất nguyên liệu quý trong kho riêng.' },
    { cat: 'rp', title: '11. Tường Lửa Suy Nghĩ *...*', badge: 'Roleplay', body: 'Mọi câu trong *dấu sao* hoặc (ngoặc đơn) được niêm phong tuyệt đối, NPC không thể đọc trộm.' },
    { cat: 'rp', title: '12. Dùng 7 Lệnh + /prism Đúng Lúc', badge: 'Console', body: 'Gõ /inv, /map, /prism để nắm tình hình ở 0 Δt mà không làm trôi thời gian trong cảnh.' },
  ],
};

export const HIDDEN_SKILLS: HiddenSkillItem[] = [
  { id: 'HS1', name: '01. Kiên Thành Phòng Ngự', tag: 'Phòng Ngự', skills: 'Iron Wall · Unyielding Stance · Mirror Aegis', trigger: 'Đứng vững hứng liên hoàn đòn nặng không lùi bước.', balance: 'Tăng độ lì cho Tanker nhưng vẫn chịu điểm yếu Xuyên Giáp & Ngủ.' },
  { id: 'HS2', name: '02. Kháng Ngược Sinh Tồn', tag: 'Sinh Tồn', skills: 'Pain-to-Resolve · Adaptive Gut', trigger: 'Sinh tồn dài hơi qua độc, cháy, lạnh ở ngưỡng máu thấp.', balance: 'Khuyến khích trải nghiệm kiên trì thay vì ăn may.' },
  { id: 'HS3', name: '03. Phản Kích Cận Chiến', tag: 'Kỹ Thuật', skills: 'Perfect Parry · Blade Catch', trigger: 'Gạt đòn thủ công đúng khoảnh khắc va chạm.', balance: 'Chịu ảnh hưởng trực tiếp bởi độ mỏi thần kinh 84:1 ngoài đời.' },
  { id: 'HS4', name: '04. Hộ Vệ Tổ Đội', tag: 'Bảo Bọc', skills: 'Guardian Tether · Sanctuary Step', trigger: 'Chủ động lao ra gánh đòn chí tử thay đồng đội.', balance: 'Rút HP người đỡ nếu không tính khoảng cách.' },
  { id: 'HS5', name: '05. Ẩn Mình & Truy Sát', tag: 'Trinh Sát', skills: 'Breathless Step · Blood Scent', trigger: 'Xóa dấu chân & lần dấu vết thực địa dài hơi.', balance: 'Hợp Thợ săn Truy Nã; bị mùi/ánh sáng diện rộng khắc chế.' },
  { id: 'HS6', name: '06. Đời Sống & Khai Phá', tag: 'Nghề Phụ', skills: 'Monster Gourmet · Relic Eye · Soul Forge · Resonant Aria', trigger: 'Sáng tạo công thức ngoài sách vở trong 18 Nghề Phụ.', balance: 'Nối trực tiếp kỹ nghệ đời sống vào chiến trường.' },
];

export interface ConsoleCommandOutput {
  tag: string;
  tagTone: 'canon' | 'exp' | 'orig' | 'sfw' | 'warn' | 'red' | 'adult';
  subTag?: string;
  lines: string[];
}

export const CONSOLE_OUTPUTS: Record<string, ConsoleCommandOutput> = {
  '/inv': {
    tag: '/inv',
    tagTone: 'canon',
    subTag: 'T=0 · 0 Δt',
    lines: [
      '【 TAKAHASHI REN · Lv.04 】 · Tầng 1 Quảng Trường · 1.450 G | ¥28.400',
      '• Hai tay (2H-Lock): Trái: Thìa gỗ | Phải: Chảo gang (94％)',
      '• Nghề: Thuần Sản Xuất (-70％ cận chiến; bom miễn phạt) · Phụ: Đầu Bếp Lv.6 · Ngư Phủ Lv.3',
    ],
  },
  '/map': {
    tag: '/map',
    tagTone: 'canon',
    subTag: '17:45 · 21°C',
    lines: [
      'Quảng trường Đài Phun Nước (Safe Zone <30s) · Mùi bánh tart dâu & thép nung.',
      '• Rừng Thì Thầm (nhìn thấy từ xa, Đông, 12p) · Cafe Radish (đã ghé, 2p)',
    ],
  },
  '/dev Kuromu': {
    tag: '/dev Kuromu · CMD-FOG-GATE',
    tagTone: 'orig',
    lines: [
      '[Thiết bị] Pin 78％ · OPSEC L2 · Tin nhắn Iz: "Quặng đợt này sạch lắm, mai tối tôi rèn thử mẫu khiên mới cho anh nhé?"',
      '🔒 Ngăn sâu L2–L4: Đóng niêm phong tới khi xác minh IC.',
    ],
  },
  '/lens': {
    tag: '/lens · [U_CHƯA_BIẾT]',
    tagTone: 'exp',
    lines: [
      '• Kuromu (gần tiệm rèn): Tôi–Cậu · Tò mò thân thiện.',
      '[Hậu trường] Ở tòa Marunouchi Z1, năm cốc cà phê đá đã vơi quá nửa.',
    ],
  },
  '/spark': {
    tag: '/spark · +1 Lượt (IC)',
    tagTone: 'warn',
    lines: [
      '[Mẫu biến cố] Gió chiều thổi bung tờ ủy thác mực đỏ trên bảng cộng đồng đáp sát mũi giày: cần gấp ba bó cỏ giải độc trước giờ Quái Đêm.',
    ],
  },
  '/lulu': {
    tag: '/lulu · 7 Cổng Cứng',
    tagTone: 'sfw',
    lines: [
      '1. Vật lý ✅ | 2. Sổ tiền/Vết thương ✅ | 3. 5-Q Gate ✅ | 4. PUP-6 ✅ | 5. Nhạc tính ✅ | 6. Raw Print ✅ | 7. #106 & Pop-up ✅',
    ],
  },
  '/check': {
    tag: '/check · Tổng Kiểm Toán',
    tagTone: 'canon',
    lines: [
      'Khoang I: D001 Tầng 1 · Khoang III: 20 Core Cast + 10 NPC · Khoang V: DISCOVERED_ONLY (0％ spoil L0).',
    ],
  },
  '/prism': {
    tag: '/prism · Diễn Đàn NWO (SURGE S2)',
    tagTone: 'canon',
    lines: [
      '[#1042] Tân thủ nên cộng full VIT hay full AGI?',
      '• #CựuBinh_99: Full VIT đi chậm rì bị xuyên giáp gõ khóc đấy.',
      '• #ThợRènDạo: ↳ Sáng nay có đứa đứng im cho Thỏ Sừng húc chẳng mất giọt máu nào kìa!',
    ],
  },
  '/prism pk': {
    tag: '/prism pk · Bảng Truy Nã',
    tagTone: 'red',
    lines: [
      'Chưa có Truy Nã Đỏ Thẫm công khai tại Tầng 1. Nhiều bài khuyên tránh đi lẻ hẻm đá phía Đông sau 20:00.',
    ],
  },
  '/prism life': {
    tag: '/prism life · Nghề Phụ',
    tagTone: 'sfw',
    lines: [
      '• Bánh tart dâu Cafe Radish chấm 5 sao! · #NhạcCôngGócPhố: Tuyển tanker thử khúc đàn giải Ngủ!',
    ],
  },
  '/prism r18': {
    tag: '/prism r18 · NWO_NIGHT_BOARD (18+)',
    tagTone: 'adult',
    lines: [
      '(Chỉ tài khoản 18+ · 0％ đề cập nhân vật <18)',
      '• #CúĐêm_S3: Có ai thử tăng xúc giác VR lên 200％ ở suối nước nóng T4 chưa? Nhớ khóa kỹ quyền phòng!',
    ],
  },
};

export const BUILDER_DEFAULTS: BuilderState = {
  mode: '[1] Original Player',
  gate: 'G0-A (Day 001 sáng khai mở)',
  name: '',
  age: '',
  pronoun: '',
  look: '',
  life: '',
  main: '',
  sub: '',
  stats: '',
  pub: '',
  sec: '',
  spawn: '',
  diff: '[B] BALANCED (~65％ đau)',
  nsfw: '',
};

export const BUILDER_PRESETS: Record<'ren' | 'mei' | 'akira', BuilderState> = {
  ren: {
    mode: '[1] Original Player',
    gate: 'G0-A (Day 001 sáng khai mở)',
    name: 'Takahashi Ren / Ren',
    age: '20',
    pronoun: 'Nam · tôi/em/anh linh hoạt',
    look: '172cm, hơi gầy, ngón tay có vết xước dao bếp; tạp dề da nâu buộc túi gia vị.',
    life: 'S5/S6 (Baito Z7 Tokyo), hoạt động quanh Cafe Radish & Bãi Câu Sông Bạc.',
    main: 'Thuần Sản Xuất (-70％ cận chiến)',
    sub: 'Đầu Bếp + Ngư Phủ + Dược Thảo Sư',
    stats: 'Thiên DEX/VIT; nấu ăn thật giỏi giúp căn lửa VR tốt',
    pub: 'Tân thủ hiền lành nấu súp nóng cạnh đài phun nước T1',
    sec: 'Quay Holo-Stream ẩm thực kiếm tiền trả phòng trọ Tokyo',
    spawn: 'Quảng trường T1 chiều D001',
    diff: '[B] BALANCED (~65％ đau)',
    nsfw: '18+ Slow-Burn tự nhiên (BG, Switch)',
  },
  mei: {
    mode: '[1] Original Player',
    gate: 'G0-A (Day 001 sáng khai mở)',
    name: 'Kuroda Mei / Vane',
    age: '26',
    pronoun: 'Nữ · tôi - cậu/anh/ngài sắc gọn',
    look: '164cm, lưng thẳng cứng, buộc tóc thấp; áo choàng xám sờn vạt, găng da nửa ngón tay trái.',
    life: 'S3 (Tăng ca Z1 Marunouchi); độc hành giữa quảng trường & vùng xám D8.',
    main: 'Bậc Thầy Bẫy',
    sub: 'Môi Giới Tin Đồn + Thợ Săn-Lột Da + Hải Đồ Sư',
    stats: 'Thiên AGI/DEX, giữ VIT tránh gục 1 đòn',
    pub: 'Tay săn tin dẫn đường ít lời, hợp đồng sòng phẳng',
    sec: 'Tích Gold trả nợ y tế gia đình Tokyo; giữ đồng hồ chết kim của anh trai',
    spawn: 'Cổng gỗ Đông T1 lúc 17:45',
    diff: '[C] GRIT (~75％ đau)',
    nsfw: '18+ đúng tính cách (BG/GL, Switch nghiêng Dom)',
  },
  akira: {
    mode: '[1] Original Player',
    gate: 'G0-B (Song song Tập 1)',
    name: 'Hoshino Akira / Kael',
    age: '23',
    pronoun: 'Nam · tôi/anh lịch thiệp dứt khoát',
    look: '179cm, dáng săn gọn, cổ tay phải từng băng chấn thương cũ; giáp nhẹ xám đen.',
    life: 'S2/S4 khu Z2/Z3 Tokyo; tranh Top 10 Event 1 & thử thách Unique First-Clear.',
    main: 'Thương Kỵ Tiên Phong',
    sub: 'Thợ Rèn + Thương Nhân + Hải Đồ Sư',
    stats: 'Cân đối STR/AGI/VIT chuẩn thi đấu',
    pub: 'Tay chơi solo kỹ thuật cao đang khảo sát T1',
    sec: 'Cựu tuyển thủ giải nghệ sớm vì chấn thương cổ tay',
    spawn: 'Sát khu rèn T1 lúc 17:30 D001',
    diff: '[B] BALANCED (~65％ đau)',
    nsfw: '18+ Slow-Burn chiều sâu (Dom/Switch)',
  },
};

export const NWO_SCHEMA_BLUEPRINT = {
  NWO_DB_RELATIONAL_BLUEPRINT: {
    tables: [
      'eras (12)',
      'zones (10)',
      'gates (8)',
      'characters (23)',
      'guilds (10)',
      'npcs (10)',
      'mobs (8)',
      'pets (6)',
      'classes (19)',
      'subJobs (18)',
      'items (6)',
    ],
    foreign_keys: {
      'characters.guildId': '-> guilds.id',
      'characters.classId': '-> classes.id',
      'characters.petId': '-> pets.id',
      'characters.zoneId': '-> zones.id',
      'guilds.memberIds[]': '-> characters.id',
      'mobs.zoneId': '-> zones.id',
    },
    data_verification_labels: ['CANON', 'EXPANDED', 'ORIGINAL'],
    security_firewall: 'L0_SECRETS_EXCLUDED_FROM_PUBLIC_UI · AGE_GATE_STRICT_<18_SFW',
  },
};
