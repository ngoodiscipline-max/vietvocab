// 越南语词汇库 - 精简版（约50个核心词汇）
const VIETNAMESE_VOCAB = [
  {
    vi: "người",
    zh: "人",
    origin: "汉越词",
    chinese: "人",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「人/nhân」。越南语"người"源自汉语"人"的古音，与粤语相似。相关：nhân loại(人类)。',
    example: "Người Việt Nam rất thân thiện.",
    exampleZh: "越南人很友好。"
  },
  {
    vi: "nước",
    zh: "水",
    origin: "汉越词",
    chinese: "水",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「水/thủy」。"nước"在复合词中形式为"thủy"，如thủy tinh(水晶)。',
    example: "Tôi muốn uống nước.",
    exampleZh: "我想喝水。"
  },
  {
    vi: "cơm",
    zh: "米饭",
    origin: "汉越词",
    chinese: "饭",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「饭/phạn」。来自古汉语"饭"的音变。',
    example: "Tôi ăn cơm mỗi ngày.",
    exampleZh: "我每天吃米饭。"
  },
  {
    vi: "nhà",
    zh: "房子",
    origin: "汉越词",
    chinese: "家",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「家/gia」。复合词中写作"gia"：gia đình(家庭)。',
    example: "Nhà của tôi ở đây.",
    exampleZh: "我的房子在这里。"
  },
  {
    vi: "bàn",
    zh: "桌子",
    origin: "汉越词",
    chinese: "案",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「案/án」。来自古汉语"案"。',
    example: "Quyển sách nằm trên bàn.",
    exampleZh: "书在桌子上。"
  },
  {
    vi: "sách",
    zh: "书",
    origin: "汉越词",
    chinese: "册",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「册/sách」。直接来自古汉语"册"。',
    example: "Tôi đọc sách mỗi ngày.",
    exampleZh: "我每天读书。"
  },
  {
    vi: "học",
    zh: "学习",
    origin: "汉越词",
    chinese: "学",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「学/học」。反映儒家文化圈对教育的重视。',
    example: "Tôi học tiếng Việt.",
    exampleZh: "我学越南语。"
  },
  {
    vi: "nói",
    zh: "说",
    origin: "汉越词",
    chinese: "说",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「说/thuyết」。在口语中广泛使用。',
    example: "Tôi nói tiếng Việt.",
    exampleZh: "我说越南语。"
  },
  {
    vi: "làm",
    zh: "做/工作",
    origin: "汉越词",
    chinese: "任",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「任/nhiệm」。本义是担任，引申为"做"和"工作"。',
    example: "Tôi làm việc ở công ty.",
    exampleZh: "我在公司工作。"
  },
  {
    vi: "đọc",
    zh: "读",
    origin: "汉越词",
    chinese: "读",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「读/độc」。保留古汉语浊音声母。',
    example: "Tôi đọc sách mỗi tối.",
    exampleZh: "我每天晚上读书。"
  },
  {
    vi: "viết",
    zh: "写",
    origin: "汉越词",
    chinese: "写",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「写/tả」。本义是抄写、临摹。',
    example: "Tôi viết thư cho bạn.",
    exampleZh: "我给你写信。"
  },
  {
    vi: "nghe",
    zh: "听",
    origin: "汉越词",
    chinese: "听",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「听/thính」。保留古音。',
    example: "Tôi nghe nhạc.",
    exampleZh: "我听音乐。"
  },
  {
    vi: "nhìn",
    zh: "看",
    origin: "汉越词",
    chinese: "见",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「见/kiến」。本义是看见。',
    example: "Tôi nhìn thấy cô ấy.",
    exampleZh: "我看见她了。"
  },
  {
    vi: "tốt",
    zh: "好",
    origin: "汉越词",
    chinese: "好",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「好/hảo」。与粤语相近。',
    example: "Bạn là người tốt.",
    exampleZh: "你是好人。"
  },
  {
    vi: "đẹp",
    zh: "漂亮",
    origin: "汉越词",
    chinese: "美",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「美/mỹ」。来自古汉语"美"。',
    example: "Cô ấy rất đẹp.",
    exampleZh: "她很漂亮。"
  },
  {
    vi: "lớn",
    zh: "大",
    origin: "汉越词",
    chinese: "大",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「大/đại」。保留古汉语浊音。',
    example: "Thành phố rất lớn.",
    exampleZh: "城市很大。"
  },
  {
    vi: "nhỏ",
    zh: "小",
    origin: "汉越词",
    chinese: "小",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「小/tiểu」。在口语中广泛使用。',
    example: "Con mèo nhỏ.",
    exampleZh: "小猫。"
  },
  {
    vi: "nóng",
    zh: "热",
    origin: "汉越词",
    chinese: "热",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「热/nhiệt」。保留古音。',
    example: "Hôm nay trời nóng.",
    exampleZh: "今天天气热。"
  },
  {
    vi: "lạnh",
    zh: "冷",
    origin: "汉越词",
    chinese: "冷",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「冷/lãnh」。保留古音。',
    example: "Trời lạnh lắm.",
    exampleZh: "天气很冷。"
  },
  {
    vi: "ngon",
    zh: "好吃",
    origin: "汉越词",
    chinese: "甘",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「甘/cam」。本义是甜，引申为美味。',
    example: "Bánh này rất ngon.",
    exampleZh: "这个蛋糕很好吃。"
  },
  // 复合词
  {
    vi: "cửa hàng",
    zh: "商店",
    origin: "汉越词",
    chinese: "店舖",
    originLabel: "📖 复合汉越词",
    originDetail: '复合词：cửa(门/môn) + hàng(舖/pù)。cửa源自古汉语"门"；hàng源自古汉语"舖"。合起来表示商店。',
    example: "Cửa hàng này bán rau.",
    exampleZh: "这家店卖蔬菜。"
  },
  {
    vi: "gia đình",
    zh: "家庭",
    origin: "汉越词",
    chinese: "家庭",
    originLabel: "📖 复合汉越词",
    originDetail: '复合词：gia(家/gia) + đình(庭/đình)。合起来表示有血缘关系的生活群体。',
    example: "Gia đình tôi có 4 người.",
    exampleZh: "我家有4口人。"
  },
  {
    vi: "bạn bè",
    zh: "朋友",
    origin: "汉越词",
    chinese: "朋",
    originLabel: "📖 复合汉越词",
    originDetail: '复合词：bạn(朋/bằng) + bè(辈/bối)。合起来表示相互帮助的同辈人。',
    example: "Tôi có nhiều bạn bè.",
    exampleZh: "我有很多朋友。"
  },
  {
    vi: "học sinh",
    zh: "学生",
    origin: "汉越词",
    chinese: "学生",
    originLabel: "📖 复合汉越词",
    originDetail: '复合词：học(学/học) + sinh(生/sinh)。合起来表示学习的人。',
    example: "Tôi là học sinh.",
    exampleZh: "我是学生。"
  },
  {
    vi: "thời gian",
    zh: "时间",
    origin: "汉越词",
    chinese: "时间",
    originLabel: "📖 复合汉越词",
    originDetail: '复合词：thời(时/thời) + gian(间/gian)。合起来表示时间的流逝。',
    example: "Thời gian trôi nhanh.",
    exampleZh: "时间飞逝。"
  },
  {
    vi: "sinh viên",
    zh: "大学生",
    origin: "汉越词",
    chinese: "生員",
    originLabel: "📖 复合汉越词",
    originDetail: '复合词：sinh(生/sinh) + viên(員/viên)。合起来表示学习成员，即大学生。',
    example: "Tôi là sinh viên năm 3.",
    exampleZh: "我是大三学生。"
  },
  // 固有词
  {
    vi: "ăn",
    zh: "吃",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，源自原始马来-玻利尼西亚语。与东南亚语言有关联。',
    example: "Tôi ăn cơm.",
    exampleZh: "我吃饭。"
  },
  {
    vi: "uống",
    zh: "喝",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，与东南亚语言有关。',
    example: "Uống nước đi.",
    exampleZh: "喝水吧。"
  },
  {
    vi: "ngủ",
    zh: "睡觉",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，词源可追溯至原始马来-玻利尼西亚语。',
    example: "Tôi đi ngủ đây.",
    exampleZh: "我去睡觉了。"
  },
  {
    vi: "đi",
    zh: "走/去",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，越南语最基本动词之一。与泰语、老挝语有关联。',
    example: "Tôi đi ra phố.",
    exampleZh: "我上街去。"
  },
  {
    vi: "chạy",
    zh: "跑",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，描述快速移动的动作。',
    example: "Chạy nhanh lên!",
    exampleZh: "快跑！"
  },
  {
    vi: "yêu",
    zh: "爱",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，表达爱意。',
    example: "Tôi yêu bạn.",
    exampleZh: "我爱你。"
  },
  {
    vi: "không",
    zh: "不/没有",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，越南语最重要的否定词。',
    example: "Không có gì.",
    exampleZh: "没什么。"
  },
  {
    vi: "chào",
    zh: "你好/再见",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，问候语。',
    example: "Chào buổi sáng!",
    exampleZh: "早上好！"
  },
  {
    vi: "hôm nay",
    zh: "今天",
    origin: "固有词",
    originLabel: "🌿 固有词组",
    originDetail: '固有词组：hôm(天) + nay(这)。反映越南语的时间表达方式。',
    example: "Hôm nay trời đẹp.",
    exampleZh: "今天天气好。"
  },
  {
    vi: "hôm qua",
    zh: "昨天",
    origin: "固有词",
    originLabel: "🌿 固有词组",
    originDetail: '固有词组：hôm(天) + qua(过)。',
    example: "Hôm qua tôi đi học.",
    exampleZh: "昨天我去上学了。"
  },
  {
    vi: "ngày mai",
    zh: "明天",
    origin: "固有词",
    originLabel: "🌿 固有词组",
    originDetail: '固有词组：ngày(天) + mai(明)。',
    example: "Ngày mai gặp nhé.",
    exampleZh: "明天见。"
  },
  {
    vi: "tôi",
    zh: "我",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，第一人称代词。',
    example: "Tôi là sinh viên.",
    exampleZh: "我是大学生。"
  },
  {
    vi: "bạn",
    zh: "你/朋友",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，多功能代词：可指"你"也可指"朋友"。',
    example: "Bạn khỏe không?",
    exampleZh: "你好吗？"
  },
  // 数词
  {
    vi: "một",
    zh: "一",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，越南语基数词。',
    example: "Một người.",
    exampleZh: "一个人。"
  },
  {
    vi: "hai",
    zh: "二",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词。',
    example: "Hai cái bánh.",
    exampleZh: "两个蛋糕。"
  },
  {
    vi: "ba",
    zh: "三",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词。',
    example: "Ba quả táo.",
    exampleZh: "三个苹果。"
  },
  {
    vi: "bốn",
    zh: "四",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词。',
    example: "Bốn người bạn.",
    exampleZh: "四个朋友。"
  },
  {
    vi: "năm",
    zh: "五",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词。',
    example: "Năm ngày.",
    exampleZh: "五天。"
  },
  {
    vi: "mười",
    zh: "十",
    origin: "固有词",
    originLabel: "🌿 固有词",
    originDetail: '固有词，基础数词。',
    example: "Mười cái.",
    exampleZh: "十个。"
  },
  // 颜色
  {
    vi: "đỏ",
    zh: "红",
    origin: "汉越词",
    chinese: "红",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「红/hồng」。',
    example: "Hoa đỏ.",
    exampleZh: "红花。"
  },
  {
    vi: "xanh",
    zh: "蓝/绿",
    origin: "汉越词",
    chinese: "青",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「青/thanh」。既指蓝色也指绿色。',
    example: "Bầu trời xanh.",
    exampleZh: "蓝天。"
  },
  {
    vi: "vàng",
    zh: "黄",
    origin: "汉越词",
    chinese: "黄",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「黄/hoàng」。',
    example: "Quả cam màu vàng.",
    exampleZh: "橙子黄色的。"
  },
  {
    vi: "trắng",
    zh: "白",
    origin: "汉越词",
    chinese: "白",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「白/bạch」。',
    example: "Giấy trắng.",
    exampleZh: "白纸。"
  },
  {
    vi: "đen",
    zh: "黑",
    origin: "汉越词",
    chinese: "黑",
    originLabel: "📖 汉越词",
    originDetail: '汉越词「黑/hắc」。',
    example: "Mèo đen.",
    exampleZh: "黑猫。"
  },
  // 食物
  {
    vi: "phở",
    zh: "越南粉",
    origin: "固有词",
    originLabel: "🌿 越南特有词",
    originDetail: '越南特有食物名称，起源于河内，是越南最著名的国民美食。',
    example: "Phở Hà Nội nổi tiếng.",
    exampleZh: "河内粉很出名。"
  },
  {
    vi: "cà phê",
    zh: "咖啡",
    origin: "外来词",
    chinese: "",
    originLabel: "☕ 外来词(法语)",
    originDetail: '通过法语进入越南语，在法国殖民时期(1887-1954)进入。越南是全球第二大咖啡出口国。',
    example: "Tôi uống cà phê mỗi sáng.",
    exampleZh: "我每天早上喝咖啡。"
  }
];