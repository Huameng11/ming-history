/* 大明史卷 · 数据层
   内容以《明史》《明实录》及通行历史叙述为基础整理，年代采用通行说法。 */
(function () {
  'use strict';

  const DATA = {
    meta: {
      title: '大明史卷',
      years: '1368—1644',
      span: 276,
      emperorCount: 16,
      eraCount: 17,
      note: '明朝（1368年1月23日—1644年4月25日），共历十六帝、十七个年号。本页年代为通行说法，部分事件年份取年号纪年对应公历。'
    },

    acts: [
      {
        id: 'act-1',
        no: '01',
        name: '洪武开国',
        years: '1368—1398',
        start: 1368,
        end: 1398,
        glyph: '立',
        accent: '#b84030',
        tagline: '布衣天子，重铸一统',
        summary: '元末群雄逐鹿，朱元璋由淮右布衣起兵，十余年间削平群雄、北伐中原。1368年称帝建国，随后废丞相、设卫所、编黄册，为大明搭起制度骨架。',
        question: '一个出身底层的开国者，如何设计一套“万世不易”的秩序？',
        insight: '明初的集权与制度化，既带来秩序与恢复，也为后世内阁与宦官的政治博弈留下空间。',
        emperors: ['zhu-yuanzhang'],
        events: ['hongwu-found', 'abolish-chancellor', 'lanyu-case']
      },
      {
        id: 'act-2',
        no: '02',
        name: '靖难与永宣',
        years: '1399—1435',
        start: 1399,
        end: 1435,
        glyph: '盛',
        accent: '#c7a05a',
        tagline: '从藩王夺位到万国来朝',
        summary: '燕王朱棣以“靖难”为名夺位，随后迁都北京、派遣郑和远航、编修《永乐大典》。仁宗、宣宗继之，休养生息，形成“仁宣之治”。',
        question: '靠武力上位的皇帝，如何证明自己的正统？',
        insight: '永乐以“事功”塑造合法性：迁都、远航、修典、亲征蒙古；仁宣则转向内敛，奠定此后两百年的文官政治。',
        emperors: ['zhu-yunwen', 'zhu-di', 'zhu-gaochi', 'zhu-zhanji'],
        events: ['jingnan', 'zhenghe', 'yongle-dadian', 'move-capital', 'renxuan']
      },
      {
        id: 'act-3',
        no: '03',
        name: '中期的拐点',
        years: '1436—1521',
        start: 1436,
        end: 1521,
        glyph: '折',
        accent: '#5a8a80',
        tagline: '土木惊变，夺门之后',
        summary: '土木堡之变让皇帝成为俘虏，北京保卫战另立新君；夺门之变又把旧君送回龙椅。此后西厂、弘治中兴与宁王之乱交替上演。',
        question: '当皇位可以被“夺”回来，权威还靠什么维持？',
        insight: '土木堡之后，文武失衡、宦官干政与内阁扩张同时加速；弘治中兴只是短暂回调，制度性矛盾并未解决。',
        emperors: ['zhu-qizhen', 'zhu-qiyu', 'zhu-jianshen', 'zhu-youtang', 'zhu-houzhao'],
        events: ['tumu', 'beijing-defense', 'duomen', 'xichang', 'hongzhi', 'ningwang']
      },
      {
        id: 'act-4',
        no: '04',
        name: '嘉万风云',
        years: '1522—1620',
        start: 1522,
        end: 1620,
        glyph: '变',
        accent: '#7884a8',
        tagline: '南倭北虏，改革与党争',
        summary: '嘉靖朝大礼议重塑皇权，庚戌之变与倭患暴露边防与海防危机；隆庆开关、俺答封贡带来转机，张居正改革推向高峰，万历后期却陷入国本之争与辽东惨败。',
        question: '一个帝国能否靠“中兴”续命，而不触碰根本制度？',
        insight: '隆庆—万历初年的改革依赖张居正个人权威；人亡政息之后，财政、党争与辽东战事一起把帝国推向深渊。',
        emperors: ['zhu-houcong', 'zhu-zaiji', 'zhu-yijun'],
        events: ['daliyi', 'gengxu', 'wokou', 'longqing-open', 'antai', 'zhang-juzheng', 'guoben', 'korea', 'sarhu']
      },
      {
        id: 'act-5',
        no: '05',
        name: '晚明余晖',
        years: '1620—1644',
        start: 1620,
        end: 1644,
        glyph: '烬',
        accent: '#a25d46',
        tagline: '三案、阉祸与甲申',
        summary: '泰昌一月而崩，红丸、移宫两案引爆党争；魏忠贤专权，辽东战事吃紧。陕西农民起义蔓延，李自成攻入北京，崇祯帝自缢煤山，明朝灭亡。',
        question: '为什么一个仍有庞大军队的王朝，会在一夜之间崩塌？',
        insight: '晚明不是单点崩溃，而是财政、军事、党争与天灾层层叠加；甲申之变只是总清算的时刻。',
        emperors: ['zhu-changluo', 'zhu-youxiao', 'zhu-youjian'],
        events: ['red-pill', 'wei-zhongxian', 'ningyuan', 'peasant-revolt', 'jiashen']
      }
    ],

    emperors: [
      {
        id: 'zhu-yuanzhang',
        no: '01',
        temple: '太祖',
        name: '朱元璋',
        era: '洪武',
        eraYears: '1368—1398',
        reignYears: '1368—1398 在位',
        life: '1328—1398',
        seal: '洪武',
        act: 'act-1',
        mausoleum: '明孝陵（南京）',
        epithet: '布衣天子 · 制度奠基',
        summary: '濠州钟离人，出身贫苦，曾为僧、乞食。元末投红巾军，先后击败陈友谅、张士诚，1368年称帝，国号大明，定都应天。在位期间废丞相、设锦衣卫、编黄册与鱼鳞图册，重典治吏，也屡兴大狱，开国功臣多遭清洗。',
        traits: ['布衣出身', '集权', '重典治吏', '勤政'],
        timeline: [
          { year: '1328', text: '生于濠州钟离（今安徽凤阳）。' },
          { year: '1352', text: '投奔郭子兴红巾军，开始军旅生涯。' },
          { year: '1368', text: '于应天称帝，国号大明，年号洪武；明军攻入大都，元朝统治结束。', eventId: 'hongwu-found' },
          { year: '1380', text: '以胡惟庸案罢中书省、废丞相，六部直隶皇帝。', eventId: 'abolish-chancellor' },
          { year: '1382', text: '设锦衣卫，掌侍卫、缉捕、刑狱。', eventId: 'abolish-chancellor' },
          { year: '1393', text: '蓝玉案起，开国功臣集团再遭重创。', eventId: 'lanyu-case' },
          { year: '1398', text: '崩于南京，葬明孝陵。' }
        ],
        events: ['hongwu-found', 'abolish-chancellor', 'lanyu-case'],
        concepts: ['weisuo', 'huangce', 'changwei', 'neige']
      },
      {
        id: 'zhu-yunwen',
        no: '02',
        temple: '惠帝',
        name: '朱允炆',
        era: '建文',
        eraYears: '1399—1402',
        reignYears: '1398—1402 在位',
        life: '1377—下落不明',
        seal: '建文',
        act: 'act-2',
        mausoleum: '下落不明，无陵',
        epithet: '建文新政 · 削藩困局',
        summary: '太祖之孙，懿文太子朱标次子。1398年即位，次年改元建文。他倚重齐泰、黄子澄、方孝孺等，推行宽政与削藩，触怒燕王朱棣。靖难之役爆发后，燕军攻入南京，建文帝下落不明，成为明史一大悬案。',
        traits: ['仁柔', '崇文', '削藩', '下落成谜'],
        timeline: [
          { year: '1377', text: '生于应天。' },
          { year: '1392', text: '父朱标去世，被立为皇太孙。' },
          { year: '1398', text: '即位，次年改元建文。' },
          { year: '1399', text: '削藩激化矛盾，燕王朱棣以“清君侧”起兵，靖难之役爆发。', eventId: 'jingnan' },
          { year: '1402', text: '燕军攻入南京，宫中起火，建文帝下落不明。', eventId: 'jingnan' }
        ],
        events: ['jingnan'],
        concepts: ['neige']
      },
      {
        id: 'zhu-di',
        no: '03',
        temple: '成祖',
        name: '朱棣',
        era: '永乐',
        eraYears: '1403—1424',
        reignYears: '1402—1424 在位',
        life: '1360—1424',
        seal: '永乐',
        act: 'act-2',
        mausoleum: '长陵（北京明十三陵）',
        epithet: '马上天子 · 永乐盛世',
        summary: '太祖第四子，初封燕王，镇守北平。1399年以“清君侧”为名起兵靖难，1402年夺位，1403年改元永乐。在位期间迁都北京、遣郑和下西洋、编《永乐大典》、五征漠北、设奴儿干都司，国力强盛，但夺位合法性阴影与严酷清洗始终相随。',
        traits: ['雄才大略', '马上天子', '好大喜功', '集权'],
        timeline: [
          { year: '1360', text: '生于应天。' },
          { year: '1380', text: '就藩北平，镇守北方重镇。' },
          { year: '1399', text: '以“清君侧”为名起兵，靖难之役爆发。', eventId: 'jingnan' },
          { year: '1402', text: '燕军攻入南京，即皇帝位。', eventId: 'jingnan' },
          { year: '1405', text: '遣郑和率船队首下西洋。', eventId: 'zhenghe' },
          { year: '1408', text: '《永乐大典》成书。', eventId: 'yongle-dadian' },
          { year: '1421', text: '正式迁都北京，南京改为留都。', eventId: 'move-capital' },
          { year: '1424', text: '第五次北征回师途中崩于榆木川。' }
        ],
        events: ['jingnan', 'zhenghe', 'yongle-dadian', 'move-capital'],
        concepts: ['neige', 'chaogong', 'haijin', 'liangjing', 'weisuo']
      },
      {
        id: 'zhu-gaochi',
        no: '04',
        temple: '仁宗',
        name: '朱高炽',
        era: '洪熙',
        eraYears: '1425',
        reignYears: '1424—1425 在位',
        life: '1378—1425',
        seal: '洪熙',
        act: 'act-2',
        mausoleum: '献陵（北京明十三陵）',
        epithet: '守成之君 · 仁宣之治',
        summary: '成祖长子，性宽厚，靖难期间留守北平。1424年即位，次年改元洪熙，在位仅约十个月。他释放在靖难中被株连的旧臣、停止下西洋采办、减轻赋役，任用“三杨”等文臣，为“仁宣之治”揭开序幕；1425年病逝。',
        traits: ['宽厚', '守成', '重文臣', '休养生息'],
        timeline: [
          { year: '1378', text: '生于北平燕王府。' },
          { year: '1404', text: '被立为皇太子，多次监国。' },
          { year: '1424', text: '成祖崩，即皇帝位。', eventId: 'renxuan' },
          { year: '1425', text: '改元洪熙，同年病逝。', eventId: 'renxuan' }
        ],
        events: ['renxuan'],
        concepts: ['neige', 'eunuch', 'piaoni']
      },
      {
        id: 'zhu-zhanji',
        no: '05',
        temple: '宣宗',
        name: '朱瞻基',
        era: '宣德',
        eraYears: '1426—1435',
        reignYears: '1425—1435 在位',
        life: '1399—1435',
        seal: '宣德',
        act: 'act-2',
        mausoleum: '景陵（北京明十三陵）',
        epithet: '书画天子 · 仁宣之治',
        summary: '仁宗长子，1425年即位，次年改元宣德。平定汉王朱高煦叛乱，重用“三杨”、蹇义、夏原吉等，完善内阁票拟与司礼监批红制度；派郑和第七次下西洋，并放弃交趾。在位十年，政治清明，与仁宗并称“仁宣之治”。亦工书画，尤擅花鸟草虫。',
        traits: ['勤政', '精于书画', '平叛', '守成'],
        timeline: [
          { year: '1399', text: '生于北平。' },
          { year: '1425', text: '仁宗崩，即皇帝位。' },
          { year: '1426', text: '平定汉王朱高煦之乱，改元宣德。', eventId: 'renxuan' },
          { year: '1430', text: '遣郑和第七次下西洋。', eventId: 'zhenghe' },
          { year: '1433', text: '郑和船队返回，远航时代渐近尾声。', eventId: 'zhenghe' },
          { year: '1435', text: '崩于北京，太子朱祁镇即位。' }
        ],
        events: ['renxuan', 'zhenghe'],
        concepts: ['neige', 'eunuch', 'piaoni', 'liangjing', 'haijin']
      },
      {
        id: 'zhu-qizhen',
        no: '06',
        temple: '英宗',
        name: '朱祁镇',
        era: '正统 · 天顺',
        eraYears: '1436—1449 / 1457—1464',
        reignYears: '1435—1449、1457—1464 在位',
        life: '1427—1464',
        seal: '正统',
        act: 'act-3',
        mausoleum: '裕陵（北京明十三陵）',
        epithet: '两度登基 · 土木惊变',
        summary: '宣宗长子，九岁即位，初由张太后与“三杨”辅政。亲政后宠信宦官王振，1449年仓促亲征瓦剌，兵败土木堡被俘。其弟朱祁钰即位后组织北京保卫战，英宗被尊为太上皇。1457年“夺门之变”后复位，改元天顺，杀于谦等，宠信石亨、曹吉祥，朝政再陷动荡。',
        traits: ['两度在位', '宠信宦官', '经历传奇', '晚年宽仁'],
        timeline: [
          { year: '1427', text: '生于北京。' },
          { year: '1435', text: '宣宗崩，九岁即位，年号正统。' },
          { year: '1449', text: '亲征瓦剌，兵败土木堡被俘。', eventId: 'tumu' },
          { year: '1450', text: '被尊为太上皇，还京后居南宫。', eventId: 'beijing-defense' },
          { year: '1457', text: '夺门之变后复位，改元天顺。', eventId: 'duomen' },
          { year: '1464', text: '崩，遗诏罢宫妃殉葬。' }
        ],
        events: ['tumu', 'duomen'],
        concepts: ['eunuch', 'weisuo', 'liangjing']
      },
      {
        id: 'zhu-qiyu',
        no: '07',
        temple: '代宗',
        name: '朱祁钰',
        era: '景泰',
        eraYears: '1450—1457',
        reignYears: '1449—1457 在位',
        life: '1428—1457',
        seal: '景泰',
        act: 'act-3',
        mausoleum: '景泰陵（北京）',
        epithet: '受命危局 · 景泰中兴',
        summary: '宣宗次子，初封郕王。土木堡之变后，在于谦等拥戴下即位，年号景泰，领导北京保卫战，击退瓦剌；在位期间整顿军事、发展漕运、任用贤能，史称“景泰中兴”。1457年病重时发生夺门之变，英宗复位，他被废为郕王，不久去世。',
        traits: ['临危受命', '任用贤能', '重边防', '结局凄凉'],
        timeline: [
          { year: '1428', text: '生于北京。' },
          { year: '1449', text: '土木堡之变后即皇帝位，遥尊英宗为太上皇。', eventId: 'beijing-defense' },
          { year: '1450', text: '改元景泰，北京保卫战击退瓦剌。', eventId: 'beijing-defense' },
          { year: '1457', text: '夺门之变，英宗复位，被废为郕王，不久去世。', eventId: 'duomen' }
        ],
        events: ['beijing-defense', 'duomen'],
        concepts: ['weisuo', 'liangjing', 'neige']
      },
      {
        id: 'zhu-jianshen',
        no: '08',
        temple: '宪宗',
        name: '朱见深',
        era: '成化',
        eraYears: '1465—1487',
        reignYears: '1464—1487 在位',
        life: '1447—1487',
        seal: '成化',
        act: 'act-3',
        mausoleum: '茂陵（北京明十三陵）',
        epithet: '宽仁与弊政并存',
        summary: '英宗长子，幼年经历夺门之变与太子废立，1464年即位，次年改元成化。即位初为于谦平反，恢复景泰帝号，缓和朝局；后期宠信万贵妃与宦官汪直，设西厂，朝政渐趋败坏。成化朝也是明代宫廷文化与瓷器工艺的繁盛期。',
        traits: ['宽仁', '优柔', '宠信内廷', '艺术趣味'],
        timeline: [
          { year: '1447', text: '生于北京。' },
          { year: '1452', text: '被景泰帝废为沂王。' },
          { year: '1457', text: '英宗复位，重立为皇太子。' },
          { year: '1464', text: '英宗崩，即皇帝位。' },
          { year: '1466', text: '为于谦平反，恢复景泰帝号。' },
          { year: '1477', text: '设西厂，由太监汪直提督。', eventId: 'xichang' },
          { year: '1487', text: '崩，太子朱祐樘即位。' }
        ],
        events: ['xichang'],
        concepts: ['changwei', 'eunuch']
      },
      {
        id: 'zhu-youtang',
        no: '09',
        temple: '孝宗',
        name: '朱祐樘',
        era: '弘治',
        eraYears: '1488—1505',
        reignYears: '1487—1505 在位',
        life: '1470—1505',
        seal: '弘治',
        act: 'act-3',
        mausoleum: '泰陵（北京明十三陵）',
        epithet: '弘治中兴 · 一代贤君',
        summary: '宪宗第三子，1487年即位，次年改元弘治。在位期间斥逐方士与成化朝佞幸，任用刘健、谢迁、李东阳、王恕、马文升等，广开言路、整顿吏治、减免赋役、兴修水利，政治相对清明，史称“弘治中兴”。但他未能根除厂卫与财政积弊，晚年亦有宠信宦官李广之事。',
        traits: ['勤政', '宽仁', '纳谏', '节俭'],
        timeline: [
          { year: '1470', text: '生于北京。' },
          { year: '1487', text: '宪宗崩，即皇帝位。' },
          { year: '1488', text: '改元弘治，斥逐成化朝佞幸。', eventId: 'hongzhi' },
          { year: '1505', text: '崩，太子朱厚照即位。' }
        ],
        events: ['hongzhi'],
        concepts: ['neige', 'huangce', 'changwei']
      },
      {
        id: 'zhu-houzhao',
        no: '10',
        temple: '武宗',
        name: '朱厚照',
        era: '正德',
        eraYears: '1506—1521',
        reignYears: '1505—1521 在位',
        life: '1491—1521',
        seal: '正德',
        act: 'act-3',
        mausoleum: '康陵（北京明十三陵）',
        epithet: '豹房天子 · 荒嬉与叛逆',
        summary: '孝宗长子，1505年即位，次年改元正德。他好骑射、喜游幸，建“豹房”居之，宠信刘瑾等宦官，朝政一度为“八虎”把持；刘瑾倒台后又宠信江彬等。1519年宁王朱宸濠叛乱，王守仁迅速平定，武宗仍以南巡“亲征”为名游乐江南。1521年崩于豹房，无子，引发继统危机。',
        traits: ['尚武', '贪玩', '叛逆', '无子'],
        timeline: [
          { year: '1491', text: '生于北京。' },
          { year: '1505', text: '孝宗崩，即皇帝位。' },
          { year: '1506', text: '改元正德，刘瑾等“八虎”专权。' },
          { year: '1510', text: '刘瑾倒台，朝政未归正轨。' },
          { year: '1519', text: '宁王朱宸濠叛乱，王守仁平定。', eventId: 'ningwang' },
          { year: '1521', text: '崩于豹房，无子，堂弟朱厚熜入继大统。' }
        ],
        events: ['ningwang'],
        concepts: ['eunuch', 'yangming', 'changwei']
      },
      {
        id: 'zhu-houcong',
        no: '11',
        temple: '世宗',
        name: '朱厚熜',
        era: '嘉靖',
        eraYears: '1522—1566',
        reignYears: '1521—1567 在位',
        life: '1507—1567',
        seal: '嘉靖',
        act: 'act-4',
        mausoleum: '永陵（北京明十三陵）',
        epithet: '议礼天子 · 嘉靖新政',
        summary: '兴献王朱祐杬之子，武宗无子，以藩王身份入继大统，1521年即位，次年改元嘉靖。即位初通过“大礼议”强化皇权，推行革新；中后期崇信道教、长期不朝，严嵩专权，北有庚戌之变，南有倭患，财政与边防压力加剧。',
        traits: ['刚愎', '崇道', '权术', '多疑'],
        timeline: [
          { year: '1507', text: '生于湖广安陆兴王府。' },
          { year: '1521', text: '武宗崩，以藩王身份入继大统。' },
          { year: '1524', text: '左顺门事件，大礼议以皇权胜利告终。', eventId: 'daliyi' },
          { year: '1550', text: '庚戌之变，俺答汗兵临北京。', eventId: 'gengxu' },
          { year: '1553', text: '东南倭患大炽。', eventId: 'wokou' },
          { year: '1567', text: '崩于乾清宫，太子朱载坖即位。' }
        ],
        events: ['daliyi', 'gengxu', 'wokou'],
        concepts: ['neige', 'chaogong', 'haijin', 'weisuo', 'eunuch']
      },
      {
        id: 'zhu-zaiji',
        no: '12',
        temple: '穆宗',
        name: '朱载坖',
        era: '隆庆',
        eraYears: '1567—1572',
        reignYears: '1567—1572 在位',
        life: '1537—1572',
        seal: '隆庆',
        act: 'act-4',
        mausoleum: '昭陵（北京明十三陵）',
        epithet: '隆庆新政 · 开关封贡',
        summary: '世宗第三子，1567年即位，改元隆庆。在位仅六年，倚重高拱、张居正、陈以勤等，纠正嘉靖朝弊政：开放月港海禁（隆庆开关）、册封俺答汗并开互市（俺答封贡），北边与东南同时缓和，为万历初年的改革铺路。史籍亦作朱载垕。',
        traits: ['宽仁', '用人不疑', '务实', '短祚'],
        timeline: [
          { year: '1537', text: '生于北京。' },
          { year: '1567', text: '世宗崩，即皇帝位，改元隆庆；开放月港海禁。', eventId: 'longqing-open' },
          { year: '1571', text: '册封俺答汗为顺义王，开放互市。', eventId: 'antai' },
          { year: '1572', text: '崩，太子朱翊钧即位。' }
        ],
        events: ['longqing-open', 'antai'],
        concepts: ['haijin', 'chaogong', 'neige']
      },
      {
        id: 'zhu-yijun',
        no: '13',
        temple: '神宗',
        name: '朱翊钧',
        era: '万历',
        eraYears: '1573—1620',
        reignYears: '1572—1620 在位',
        life: '1563—1620',
        seal: '万历',
        act: 'act-4',
        mausoleum: '定陵（北京明十三陵）',
        epithet: '万历中兴 · 怠政与崩解',
        summary: '穆宗第三子，十岁即位，初由张居正主持改革，考成法、清丈田亩、一条鞭法相继推行，史称“万历中兴”。1582年张居正死后亲政，后期长期不朝，围绕立储的“国本之争”持续十余年，东林党争兴起；万历三大征耗费巨大，1619年萨尔浒之战惨败，辽东局势逆转。',
        traits: ['早慧', '精明', '怠政', '贪财'],
        timeline: [
          { year: '1563', text: '生于裕王府。' },
          { year: '1572', text: '穆宗崩，十岁即位。' },
          { year: '1573', text: '张居正主持改革，推行考成法。', eventId: 'zhang-juzheng' },
          { year: '1581', text: '一条鞭法推行全国。', eventId: 'zhang-juzheng' },
          { year: '1582', text: '张居正病逝，不久遭清算。', eventId: 'zhang-juzheng' },
          { year: '1586', text: '国本之争爆发。', eventId: 'guoben' },
          { year: '1592', text: '日本出兵朝鲜，明廷应援，万历朝鲜之役爆发。', eventId: 'korea' },
          { year: '1601', text: '立朱常洛为皇太子，国本之争暂告平息。', eventId: 'guoben' },
          { year: '1619', text: '萨尔浒之战惨败。', eventId: 'sarhu' },
          { year: '1620', text: '崩，太子朱常洛即位。' }
        ],
        events: ['zhang-juzheng', 'guoben', 'korea', 'sarhu'],
        concepts: ['neige', 'yitiaobian', 'piaoni', 'donglin', 'houjin', 'sanxiang', 'eunuch']
      },
      {
        id: 'zhu-changluo',
        no: '14',
        temple: '光宗',
        name: '朱常洛',
        era: '泰昌',
        eraYears: '1620',
        reignYears: '1620 在位',
        life: '1582—1620',
        seal: '泰昌',
        act: 'act-5',
        mausoleum: '庆陵（北京明十三陵）',
        epithet: '一月天子 · 红丸疑案',
        summary: '神宗长子，因国本之争迟至1601年才被立为太子。1620年即位，年号泰昌，在位仅二十九天。他罢矿税、发内帑、补缺官，颇有新政气象；然而沉湎女色、身体虚弱，服用鸿胪寺丞李可灼所进“红丸”后暴崩，引发红丸案与移宫案，成为晚明党争的导火索。',
        traits: ['隐忍', '短祚', '新政气象', '疑案中心'],
        timeline: [
          { year: '1582', text: '生于北京。' },
          { year: '1601', text: '在国本之争中被立为皇太子。', eventId: 'guoben' },
          { year: '1620', text: '神宗崩，即皇帝位，改元泰昌。' },
          { year: '1620', text: '服用红丸后暴崩，在位仅二十九天。', eventId: 'red-pill' }
        ],
        events: ['red-pill'],
        concepts: ['donglin', 'neige']
      },
      {
        id: 'zhu-youxiao',
        no: '15',
        temple: '熹宗',
        name: '朱由校',
        era: '天启',
        eraYears: '1621—1627',
        reignYears: '1620—1627 在位',
        life: '1605—1627',
        seal: '天启',
        act: 'act-5',
        mausoleum: '德陵（北京明十三陵）',
        epithet: '木匠皇帝 · 阉党时代',
        summary: '光宗长子，1620年即位，次年改元天启。他酷爱木工，疏于朝政，宠信乳母客氏与宦官魏忠贤，魏忠贤提督东厂、网罗阉党，残酷迫害东林党人。辽东方面，袁崇焕在宁远击退努尔哈赤，但整体局势仍在恶化。1627年崩，无子，传位其弟朱由检。',
        traits: ['木工巧手', '疏于朝政', '宠信阉党', '无子'],
        timeline: [
          { year: '1605', text: '生于北京。' },
          { year: '1620', text: '光宗崩，即皇帝位，次年改元天启。' },
          { year: '1624', text: '魏忠贤专权加剧，东林党人遭迫害。', eventId: 'wei-zhongxian' },
          { year: '1626', text: '宁远之战，袁崇焕击退努尔哈赤。', eventId: 'ningyuan' },
          { year: '1627', text: '崩，无子，弟朱由检即位。' }
        ],
        events: ['red-pill', 'wei-zhongxian', 'ningyuan'],
        concepts: ['eunuch', 'changwei', 'donglin', 'houjin', 'piaoni']
      },
      {
        id: 'zhu-youjian',
        no: '16',
        temple: '思宗',
        name: '朱由检',
        era: '崇祯',
        eraYears: '1628—1644',
        reignYears: '1627—1644 在位',
        life: '1611—1644',
        seal: '崇祯',
        act: 'act-5',
        mausoleum: '思陵（北京明十三陵）',
        epithet: '末代君主 · 煤山孤影',
        summary: '光宗第五子，熹宗之弟，1627年即位，次年改元崇祯。他铲除魏忠贤集团，勤于政务、生活节俭，但刚愎多疑、用人屡失，朝臣党争不息。其在位期间，陕西大旱与农民起义蔓延，后金（清）不断入塞，财政崩溃。1644年李自成攻入北京，崇祯自缢于煤山，明朝灭亡。',
        traits: ['勤政', '节俭', '多疑', '刚愎'],
        timeline: [
          { year: '1611', text: '生于北京。' },
          { year: '1627', text: '熹宗崩，即皇帝位。' },
          { year: '1628', text: '改元崇祯，铲除魏忠贤集团。' },
          { year: '1630', text: '冤杀袁崇焕，辽东局势更加被动。' },
          { year: '1644', text: '李自成攻入北京，自缢于煤山，明朝灭亡。', eventId: 'jiashen' }
        ],
        events: ['peasant-revolt', 'jiashen'],
        concepts: ['donglin', 'houjin', 'sanxiang', 'changwei', 'eunuch']
      }
    ],

    events: [
      {
        id: 'hongwu-found',
        title: '洪武开国',
        years: '1368',
        start: 1368,
        end: 1368,
        cat: '政治',
        act: 'act-1',
        featured: true,
        emperors: ['zhu-yuanzhang'],
        oneLine: '朱元璋在应天称帝，同年明军攻入大都，元朝在全国的统治宣告结束。',
        sections: [
          { title: '背景', body: '元末政治腐败、黄河泛滥，红巾军起义席卷中原。朱元璋自1352年投军，先后吞并陈友谅、张士诚等势力，占据长江中下游，具备了建国称帝的实力。' },
          { title: '经过', body: '1368年1月23日（至正二十八年正月初四），朱元璋在应天府（今南京）称帝，国号大明，年号洪武。同年，徐达、常遇春率军北伐，八月攻入大都（今北京），元顺帝北走，退居漠北的政权史称“北元”。' },
          { title: '影响', body: '明朝建立后，逐步平定四川、云南、辽东等地，重建大一统。定都应天、重建礼制与赋役体系，开启“洪武之治”，也为此后的集权改革奠定基础。' }
        ],
        figures: [
          { name: '朱元璋', role: '明太祖' },
          { name: '徐达', role: '北伐主帅' },
          { name: '常遇春', role: '明初名将' },
          { name: '元顺帝', role: '元朝末代皇帝' }
        ],
        concepts: ['weisuo', 'huangce', 'chaogong'],
        related: ['abolish-chancellor', 'lanyu-case', 'jingnan']
      },
      {
        id: 'abolish-chancellor',
        title: '废丞相与设锦衣卫',
        years: '1380—1382',
        start: 1380,
        end: 1382,
        cat: '制度',
        act: 'act-1',
        featured: false,
        emperors: ['zhu-yuanzhang'],
        oneLine: '胡惟庸案后，朱元璋废中书省与丞相，皇权空前集中；锦衣卫的设立又开启了厂卫政治。',
        sections: [
          { title: '背景', body: '明初沿元制设中书省，丞相总揽行政，权力很大。朱元璋认为相权威胁皇权，借胡惟庸案彻底解决这一制度隐患。' },
          { title: '经过', body: '洪武十三年（1380），朱元璋以谋反罪杀丞相胡惟庸，罢中书省，废丞相，提升六部，使其直接对皇帝负责。洪武十五年（1382）设锦衣卫，掌侍卫、缉捕、刑狱，皇帝借此绕开正常司法程序控制臣民。后又设殿阁大学士备顾问，成为永乐时内阁的雏形。' },
          { title: '影响', body: '丞相制度终结，君主专制显著强化；但皇帝独理庶务，负担空前，后世不得不依赖内阁与司礼监协助，反而催生新的权力结构。' }
        ],
        figures: [
          { name: '朱元璋', role: '明太祖' },
          { name: '胡惟庸', role: '中书省丞相' }
        ],
        concepts: ['neige', 'changwei'],
        related: ['lanyu-case', 'jingnan', 'xichang']
      },
      {
        id: 'lanyu-case',
        title: '蓝玉案',
        years: '1393',
        start: 1393,
        end: 1393,
        cat: '政治',
        act: 'act-1',
        featured: false,
        emperors: ['zhu-yuanzhang'],
        oneLine: '洪武二十六年，凉国公蓝玉以谋反罪被杀，牵连约一万五千人，开国功臣集团再遭重创。',
        sections: [
          { title: '背景', body: '太子朱标于1392年病逝，皇太孙朱允炆年幼，朱元璋对功臣宿将更加猜忌，决心为继任者扫清障碍。' },
          { title: '经过', body: '洪武二十六年（1393），锦衣卫指挥蒋瓛告发蓝玉谋反，蓝玉被诛，株连列侯、功臣及部属约一万五千人，与胡惟庸案并称“胡蓝之狱”。' },
          { title: '影响', body: '明初开国武力集团几乎被清洗殆尽，皇权空前巩固；但建文帝即位后缺乏可倚重的宿将，间接削弱了朝廷应对靖难之役的能力。' }
        ],
        figures: [
          { name: '蓝玉', role: '凉国公' },
          { name: '朱元璋', role: '明太祖' },
          { name: '朱允炆', role: '皇太孙' }
        ],
        concepts: ['changwei'],
        related: ['abolish-chancellor', 'jingnan']
      },
      {
        id: 'jingnan',
        title: '靖难之役',
        years: '1399—1402',
        start: 1399,
        end: 1402,
        cat: '军事',
        act: 'act-2',
        featured: true,
        emperors: ['zhu-yunwen', 'zhu-di'],
        oneLine: '燕王朱棣以“清君侧”为名起兵，四年后攻入南京，从侄子建文帝手中夺取皇位。',
        sections: [
          { title: '背景', body: '建文帝即位后，倚重齐泰、黄子澄等推行削藩，周、湘、代、齐、岷等王先后被废或受制，燕王朱棣感受到直接威胁。' },
          { title: '经过', body: '建文元年（1399），朱棣在北平起兵，自称“靖难”。战争初期双方互有胜负，1402年燕军绕过坚城，直取南京；李景隆与谷王朱橞开金川门迎降，宫中起火，建文帝下落不明。朱棣即位，是为明成祖。' },
          { title: '影响', body: '朱棣以藩王夺位，皇位合法性成为其长期焦虑；他迁都北京、五次北征、派郑和下西洋、修《永乐大典》，以事功塑造“永乐盛世”，同时严酷清洗建文旧臣。' }
        ],
        figures: [
          { name: '朱棣', role: '燕王 / 明成祖' },
          { name: '朱允炆', role: '建文帝' },
          { name: '方孝孺', role: '建文朝重臣' },
          { name: '李景隆', role: '南军主帅' },
          { name: '姚广孝', role: '朱棣谋臣' }
        ],
        concepts: ['neige', 'liangjing'],
        related: ['move-capital', 'zhenghe', 'yongle-dadian']
      },
      {
        id: 'zhenghe',
        title: '郑和下西洋',
        years: '1405—1433',
        start: 1405,
        end: 1433,
        cat: '对外',
        act: 'act-2',
        featured: true,
        emperors: ['zhu-di', 'zhu-zhanji'],
        oneLine: '郑和率庞大船队七下西洋，远抵东南亚、印度洋、波斯湾与东非沿岸，是明代规模最大的官方远航。',
        sections: [
          { title: '背景', body: '永乐初年，明朝国力强盛、造船与航海技术成熟。成祖希望通过朝贡外交宣扬国威、巩固合法性，并发展官方贸易。' },
          { title: '经过', body: '1405年，宦官郑和率船队自太仓刘家港启航，前后七次远航，历时二十八年，先后到达东南亚、印度、阿拉伯半岛、波斯湾和东非沿岸。船队规模庞大，最多时有船只二百余艘、人员两万余人。宣德八年（1433）第七次航行返回，郑和一般被认为卒于此次航行途中。' },
          { title: '影响', body: '远航促进了中国与亚非各国的交流，留下《郑和航海图》等珍贵记录；但官方主导、厚往薄来的朝贡贸易耗费巨大，未转化为持续的海上扩张，明廷随后回归海禁。' }
        ],
        figures: [
          { name: '郑和', role: '正使太监' },
          { name: '朱棣', role: '明成祖' },
          { name: '朱瞻基', role: '明宣宗' },
          { name: '王景弘', role: '副使' }
        ],
        concepts: ['haijin', 'chaogong'],
        related: ['jingnan', 'longqing-open']
      },
      {
        id: 'yongle-dadian',
        title: '《永乐大典》成书',
        years: '1403—1408',
        start: 1403,
        end: 1408,
        cat: '文化',
        act: 'act-2',
        featured: false,
        emperors: ['zhu-di'],
        oneLine: '永乐六年成书，正文22877卷、约3.7亿字，是中国古代规模最大的类书之一。',
        sections: [
          { title: '背景', body: '成祖即位后标榜文治，欲汇集天下典籍，编一部前无古人的大书，以消弭靖难后士人的疑虑。' },
          { title: '经过', body: '永乐元年（1403）命解缙等主持编纂，初名《文献大成》；后因内容未备，命姚广孝等重修，参与者三千余人，永乐六年（1408）成书，赐名《永乐大典》。全书按《洪武正韵》韵目编排，正文22877卷，目录60卷，装成11095册，约3.7亿字，收入图书七八千种。' },
          { title: '影响', body: '《永乐大典》保存了大量宋元以前的佚文秘籍，是中国古代文献的宝库。正本下落不明，副本历经火灾、战乱与劫掠，现存仅约四百余册，分散于世界各地。' }
        ],
        figures: [
          { name: '解缙', role: '总裁' },
          { name: '姚广孝', role: '监修' },
          { name: '朱棣', role: '明成祖' }
        ],
        concepts: [],
        related: ['jingnan', 'move-capital']
      },
      {
        id: 'move-capital',
        title: '迁都北京',
        years: '1421',
        start: 1421,
        end: 1421,
        cat: '制度',
        act: 'act-2',
        featured: false,
        emperors: ['zhu-di'],
        oneLine: '永乐十九年，明朝正式以北京为京师，南京为留都，形成两京制。',
        sections: [
          { title: '背景', body: '北平是朱棣的龙兴之地，他即位后于1403年升北平为北京，称“行在”。北京地处华北平原北端，靠近蒙古，便于控制北方边防；但远离江南财赋重地，漕运成为迁都后必须解决的问题。' },
          { title: '经过', body: '永乐四年（1406）起营建北京宫殿，征调大量工匠与民夫；永乐十八年（1420）紫禁城等工程基本落成，次年（1421）正式宣布以北京为京师，南京改为留都。' },
          { title: '影响', body: '北京成为明朝政治与军事中心，形成“两京制”；政治中心北移加强了对北方边疆的控制，但也带来漕运压力与“天子守国门”的战略风险，1449年土木堡之变即暴露其脆弱性。' }
        ],
        figures: [
          { name: '朱棣', role: '明成祖' },
          { name: '蒯祥', role: '营建北京宫殿的工匠' }
        ],
        concepts: ['liangjing'],
        related: ['jingnan', 'renxuan', 'tumu']
      },
      {
        id: 'renxuan',
        title: '仁宣之治',
        years: '1424—1435',
        start: 1424,
        end: 1435,
        cat: '政治',
        act: 'act-2',
        featured: false,
        emperors: ['zhu-gaochi', 'zhu-zhanji'],
        oneLine: '仁宗、宣宗在位十一年间，休养生息、任用贤臣，政治相对清明，史称“仁宣之治”。',
        sections: [
          { title: '背景', body: '永乐后期国力消耗巨大，迁都、北征、下西洋使民力疲敝。仁宗即位后转向守成，社会需要休养生息。' },
          { title: '经过', body: '仁宗释放靖难中被株连的旧臣，停罢下西洋与部分采办，减免赋税，任用杨士奇、杨荣、杨溥等。宣宗即位后平定汉王朱高煦之乱，继续重用“三杨”、蹇义、夏原吉，完善内阁票拟与司礼监批红制度；仁宗时一度罢停下西洋，宣宗又派郑和第七次远航。' },
          { title: '影响', body: '社会矛盾缓和、经济恢复，被后世视为明朝政治的黄金时代。但“仁宣之治”依赖君主勤政与贤臣辅佐，制度上的宦官干政与财政隐忧并未根除。' }
        ],
        figures: [
          { name: '朱高炽', role: '明仁宗' },
          { name: '朱瞻基', role: '明宣宗' },
          { name: '杨士奇 / 杨荣 / 杨溥', role: '“三杨”' },
          { name: '蹇义', role: '吏部尚书' },
          { name: '夏原吉', role: '户部尚书' },
          { name: '朱高煦', role: '汉王' }
        ],
        concepts: ['neige', 'eunuch', 'piaoni'],
        related: ['zhenghe', 'hongzhi', 'tumu']
      },
      {
        id: 'tumu',
        title: '土木堡之变',
        years: '1449',
        start: 1449,
        end: 1449,
        cat: '军事',
        act: 'act-3',
        featured: true,
        emperors: ['zhu-qizhen'],
        oneLine: '正统十四年，英宗在宦官王振怂恿下仓促亲征瓦剌，兵败土木堡被俘，明朝由盛转衰。',
        sections: [
          { title: '背景', body: '正统年间，瓦剌部在也先领导下统一蒙古诸部，势力强盛；明朝则因王振专权、边备松弛。也先以朝贡贸易纠纷为借口南下。' },
          { title: '经过', body: '正统十四年（1449）七月，英宗在宦官王振怂恿下率军亲征。明军仓促集结、指挥混乱，八月在土木堡（今河北怀来东南）被瓦剌军包围，水源断绝，军心崩溃，英宗被俘，王振死于乱军，随行重臣死伤甚众。' },
          { title: '影响', body: '皇帝被俘、精锐尽失，明朝陷入开国以来最大危机。于谦等拥立朱祁钰，组织北京保卫战，才稳住局势；但土木之变也成为明朝由前期向中期转折的标志，文武失衡与宦官干政进一步加剧。' }
        ],
        figures: [
          { name: '朱祁镇', role: '明英宗' },
          { name: '王振', role: '司礼监太监' },
          { name: '也先', role: '瓦剌首领' },
          { name: '于谦', role: '兵部侍郎' }
        ],
        concepts: ['eunuch', 'weisuo', 'liangjing'],
        related: ['beijing-defense', 'duomen']
      },
      {
        id: 'beijing-defense',
        title: '北京保卫战',
        years: '1449—1450',
        start: 1449,
        end: 1450,
        cat: '军事',
        act: 'act-3',
        featured: false,
        emperors: ['zhu-qiyu'],
        oneLine: '于谦拥立景泰帝，整军固守北京，击退瓦剌也先，避免明朝重演南渡。',
        sections: [
          { title: '背景', body: '土木堡惨败后，京师精锐尽失，朝臣多主张南迁。兵部侍郎于谦力主守城，并与群臣拥立郕王朱祁钰为帝，遥尊英宗为太上皇，以绝也先以皇帝要挟之念。' },
          { title: '经过', body: '于谦调集援军、整饬九门防务，亲自督战。也先挟英宗攻至北京城下，明军在德胜门、西直门、彰义门等处击退瓦剌军；各地援军渐集，也先被迫撤围北归。次年，英宗被送回北京，安置于南宫。' },
          { title: '影响', body: '北京保卫战稳定了明朝政局，于谦威望大增，景泰朝得以推行整顿。但英宗归来后皇位归属未定，为1457年夺门之变埋下伏笔；“南迁”之争也折射出明朝政治中心北移后的战略困境。' }
        ],
        figures: [
          { name: '于谦', role: '兵部侍郎、保卫战指挥者' },
          { name: '朱祁钰', role: '景泰帝' },
          { name: '也先', role: '瓦剌首领' },
          { name: '朱祁镇', role: '太上皇' }
        ],
        concepts: ['weisuo', 'liangjing'],
        related: ['tumu', 'duomen']
      },
      {
        id: 'duomen',
        title: '夺门之变',
        years: '1457',
        start: 1457,
        end: 1457,
        cat: '政治',
        act: 'act-3',
        featured: false,
        emperors: ['zhu-qizhen', 'zhu-qiyu'],
        oneLine: '景泰帝病重，石亨、徐有贞等迎英宗复位，改元天顺，于谦被杀。',
        sections: [
          { title: '背景', body: '景泰帝在位后期病重，其子朱见济早夭，储位空悬。英宗虽为太上皇，仍被软禁南宫，旧臣与宦官势力蠢蠢欲动。' },
          { title: '经过', body: '景泰八年（1457）正月，武清侯石亨、副都御史徐有贞、宦官曹吉祥等密谋，趁景泰帝病重，撞开南宫宫门，迎英宗朱祁镇入宫复位。英宗复辟后改元天顺，以“谋逆”罪杀于谦等景泰旧臣，景泰帝被废为郕王，不久去世。' },
          { title: '影响', body: '皇位在兄弟之间两度易手，朝臣被迫站队，政局震荡。英宗复位后宠信石亨、曹吉祥，后来又有“曹石之变”；于谦之死成为明代最大的政治冤案之一。英宗临终遗诏罢宫妃殉葬，是其晚年少见的宽仁之举。' }
        ],
        figures: [
          { name: '朱祁镇', role: '明英宗' },
          { name: '朱祁钰', role: '景泰帝' },
          { name: '石亨', role: '武清侯' },
          { name: '徐有贞', role: '副都御史' },
          { name: '曹吉祥', role: '宦官' },
          { name: '于谦', role: '兵部尚书' }
        ],
        concepts: ['eunuch'],
        related: ['tumu', 'beijing-defense']
      },
      {
        id: 'xichang',
        title: '西厂设立',
        years: '1477',
        start: 1477,
        end: 1477,
        cat: '制度',
        act: 'act-3',
        featured: false,
        emperors: ['zhu-jianshen'],
        oneLine: '成化十三年，宪宗设西厂，由宦官汪直提督，厂卫势力再度膨胀。',
        sections: [
          { title: '背景', body: '成化初年，宪宗为于谦平反、恢复景泰帝号，政局一度缓和；但他对内臣的依赖日深，在锦衣卫与东厂之外，需要更直接的控制工具。' },
          { title: '经过', body: '成化十三年（1477），宪宗设西厂，由太监汪直提督，权势与规模超过东厂，侦缉范围遍及京师与地方，屡兴大狱。阁臣商辂等力谏，西厂一度罢撤，但不久复设；成化十八年（1482）汪直失宠后，西厂再罢。' },
          { title: '影响', body: '西厂的兴废完全取决于皇帝与宦官的个人关系，说明厂卫政治已成为明代皇权运作的一部分。它加剧朝臣与宦官的对立，也为正德刘瑾、天启魏忠贤的专权提供了先例。' }
        ],
        figures: [
          { name: '朱见深', role: '明宪宗' },
          { name: '汪直', role: '西厂提督太监' },
          { name: '商辂', role: '内阁大学士' }
        ],
        concepts: ['changwei', 'eunuch'],
        related: ['abolish-chancellor', 'wei-zhongxian']
      },
      {
        id: 'hongzhi',
        title: '弘治中兴',
        years: '1487—1505',
        start: 1487,
        end: 1505,
        cat: '政治',
        act: 'act-3',
        featured: true,
        emperors: ['zhu-youtang'],
        oneLine: '孝宗即位后励精图治，任用刘健、谢迁、李东阳等贤臣，明朝出现短暂的中兴局面。',
        sections: [
          { title: '背景', body: '成化后期，万贵妃、汪直等弄权，朝政败坏，国库空虚。孝宗以皇子身份即位，亟需收拾人心。' },
          { title: '经过', body: '孝宗斥逐成化朝佞幸与方士，罢西厂，广开言路，任用刘健、谢迁、李东阳入阁，王恕、马文升等主持部务；减免赋役、整顿吏治、兴修水利，并命刘大夏等治理黄河。君臣之间相对信任，政治较为清明。' },
          { title: '影响', body: '弘治年间社会经济恢复，史称“弘治中兴”。但孝宗未能触动厂卫、藩府与财政制度等深层问题，晚年亦宠信宦官李广；他去世后，武宗即位，局面迅速逆转。' }
        ],
        figures: [
          { name: '朱祐樘', role: '明孝宗' },
          { name: '刘健 / 谢迁 / 李东阳', role: '内阁大学士' },
          { name: '王恕', role: '吏部尚书' },
          { name: '马文升', role: '兵部尚书' }
        ],
        concepts: ['neige', 'huangce'],
        related: ['xichang', 'ningwang']
      },
      {
        id: 'ningwang',
        title: '宁王之乱',
        years: '1519',
        start: 1519,
        end: 1519,
        cat: '军事',
        act: 'act-3',
        featured: false,
        emperors: ['zhu-houzhao'],
        oneLine: '宁王朱宸濠在南昌起兵，王守仁用兵四十三日平定，武宗却借“亲征”南下游乐。',
        sections: [
          { title: '背景', body: '宁王朱宸濠是明太祖之子宁王朱权的后裔，封国南昌。他交结权贵、蓄养死士，觊觎皇位；武宗无子、朝政混乱，给他以可乘之机。' },
          { title: '经过', body: '正德十四年（1519）六月，朱宸濠以“奉太后密旨”为名起兵，攻占九江、南康，围攻安庆。南赣巡抚王守仁（王阳明）闻变后返吉安，调集兵马，用计直捣南昌，迫使朱宸濠回援，双方在鄱阳湖决战，朱宸濠被俘，叛乱前后仅四十三天。武宗仍御驾亲征，南下途中得知叛乱已平，仍继续南巡游乐。' },
          { title: '影响', body: '叛乱迅速平定，显示明军仍有战斗力，也暴露宗藩制度的隐患；王守仁在平叛中展现军事才能，其“心学”在晚明思想界影响深远。武宗荒嬉与南巡则消耗了朝廷威信。' }
        ],
        figures: [
          { name: '朱宸濠', role: '宁王' },
          { name: '王守仁', role: '南赣巡抚' },
          { name: '朱厚照', role: '明武宗' }
        ],
        concepts: ['yangming'],
        related: ['hongzhi', 'daliyi']
      },
      {
        id: 'daliyi',
        title: '大礼议',
        years: '1521—1524',
        start: 1521,
        end: 1524,
        cat: '政治',
        act: 'act-4',
        featured: true,
        emperors: ['zhu-houcong'],
        oneLine: '世宗以藩王入继大统，围绕生父尊号与旧阁臣激烈冲突，最终以皇权胜利告终。',
        sections: [
          { title: '背景', body: '正德十六年（1521）武宗崩，无子。内阁首辅杨廷和援引“兄终弟及”，迎兴献王之子朱厚熜入继大统，是为世宗。按杨廷和等人的方案，世宗应改称孝宗为皇考，生父兴献王为皇叔父。' },
          { title: '经过', body: '世宗坚持尊生父为皇考，与杨廷和等“继嗣派”冲突。张璁、桂萼等为世宗提供礼制依据。嘉靖三年（1524），二百余名官员跪伏左顺门力谏，世宗下令廷杖，十七人死于杖下。最终世宗获胜，兴献王被追尊为“睿宗献皇帝”。' },
          { title: '影响', body: '大礼议强化了世宗权威，旧阁臣势力受挫；但它以礼制之争撕裂士大夫群体，开了晚明党争的先河。世宗随后推行嘉靖新政，整顿吏治、清理庄田。' }
        ],
        figures: [
          { name: '朱厚熜', role: '明世宗' },
          { name: '杨廷和', role: '内阁首辅' },
          { name: '张璁', role: '议礼派官员' },
          { name: '杨慎', role: '杨廷和之子' }
        ],
        concepts: ['neige'],
        related: ['gengxu', 'wokou']
      },
      {
        id: 'gengxu',
        title: '庚戌之变',
        years: '1550',
        start: 1550,
        end: 1550,
        cat: '军事',
        act: 'act-4',
        featured: false,
        emperors: ['zhu-houcong'],
        oneLine: '嘉靖二十九年，蒙古俺答汗兵临北京城下，明廷震恐，暴露北边防务的空虚。',
        sections: [
          { title: '背景', body: '嘉靖年间，蒙古土默特部首领俺答汗势力强盛，多次请求通贡互市遭拒，遂不断南下抢掠。明朝北边军饷不足、将领腐败，严嵩当国，边防废弛。' },
          { title: '经过', body: '嘉靖二十九年（1550，庚戌年），俺答汗率军攻入长城，直逼北京，在京郊大掠而去。明廷急调各地援军，但将领畏战观望，严嵩示意勿战。俺答汗随后北撤。' },
          { title: '影响', body: '庚戌之变让明朝颜面尽失，暴露了“南倭北虏”的双线危机。世宗此后更加猜忌，严嵩权势更固；直到隆庆年间俺答封贡，明蒙关系才出现转机。' }
        ],
        figures: [
          { name: '俺答汗', role: '蒙古土默特部首领' },
          { name: '朱厚熜', role: '明世宗' },
          { name: '严嵩', role: '内阁首辅' }
        ],
        concepts: ['chaogong', 'weisuo'],
        related: ['antai', 'wokou', 'tumu']
      },
      {
        id: 'wokou',
        title: '嘉靖倭患与戚继光抗倭',
        years: '1553—1566',
        start: 1553,
        end: 1566,
        cat: '军事',
        act: 'act-4',
        featured: false,
        emperors: ['zhu-houcong'],
        oneLine: '嘉靖中叶东南倭患大炽，戚继光、俞大猷等率军抗倭，至嘉靖末基本平定。',
        sections: [
          { title: '背景', body: '明初实行海禁，民间海外贸易受阻。嘉靖年间海禁趋严，走私贸易与武装冲突交织；所谓“倭寇”成分复杂，既有日本浪人，也有中国海商、沿海民众与豪强。' },
          { title: '经过', body: '嘉靖三十二年（1553）起，倭寇在江浙沿海大举劫掠。明廷以胡宗宪总督浙直军务，戚继光在义乌募兵，组建纪律严明的“戚家军”，创鸳鸯阵；嘉靖四十年（1561）台州九战九捷，随后入闽，与俞大猷等连破倭寇。至嘉靖末，东南倭患基本平息。' },
          { title: '影响', body: '抗倭胜利稳定了东南社会，戚继光成为民族英雄；但海禁未解，走私与冲突的根源仍在。隆庆元年（1567）月港开禁，才转向有限度的合法贸易。' }
        ],
        figures: [
          { name: '戚继光', role: '抗倭名将' },
          { name: '俞大猷', role: '抗倭名将' },
          { name: '胡宗宪', role: '浙直总督' }
        ],
        concepts: ['haijin', 'weisuo', 'chaogong'],
        related: ['longqing-open', 'gengxu']
      },
      {
        id: 'longqing-open',
        title: '隆庆开关',
        years: '1567',
        start: 1567,
        end: 1567,
        cat: '对外',
        act: 'act-4',
        featured: false,
        emperors: ['zhu-zaiji'],
        oneLine: '隆庆元年，明廷在福建月港开放海禁，允许商民出海贸易，史称“隆庆开关”。',
        sections: [
          { title: '背景', body: '嘉靖倭患与海禁的恶性循环，使明廷意识到单纯禁止无法消除走私。福建沿海商品经济与海外贸易需求旺盛，开禁呼声渐高。' },
          { title: '经过', body: '隆庆元年（1567），穆宗采纳福建巡抚涂泽民等人的建议，在漳州月港开放海禁，允许商民领票出海贩贸，设督饷馆征收饷银。开放范围有限，主要限于月港，对日贸易仍在禁止之列。' },
          { title: '影响', body: '月港迅速繁荣，大量白银流入中国，促进东南商品经济与赋役白银化，也为张居正推行一条鞭法提供了条件。但开放仅限一地，明朝并未转向全面的海洋政策。' }
        ],
        figures: [
          { name: '朱载坖', role: '明穆宗' },
          { name: '涂泽民', role: '福建巡抚' },
          { name: '高拱', role: '内阁首辅' }
        ],
        concepts: ['haijin', 'chaogong', 'yitiaobian'],
        related: ['wokou', 'zhang-juzheng', 'antai']
      },
      {
        id: 'antai',
        title: '俺答封贡',
        years: '1571',
        start: 1571,
        end: 1571,
        cat: '对外',
        act: 'act-4',
        featured: false,
        emperors: ['zhu-zaiji'],
        oneLine: '隆庆五年，明朝册封俺答汗为顺义王，开放互市，明蒙边境迎来数十年相对和平。',
        sections: [
          { title: '背景', body: '庚戌之变后，明蒙战争持续二十余年。俺答汗多次求贡互市，明朝内部对“战”与“和”争论不休；高拱、张居正等主张以封贡换和平。' },
          { title: '经过', body: '隆庆五年（1571），明朝封蒙古土默特部首领俺答汗为顺义王，开放宣府、大同、山西等地互市，史称“俺答封贡”或“隆庆和议”。此前，俺答汗之孙把汉那吉降明，成为双方谈判的契机。' },
          { title: '影响', body: '明蒙之间大规模战争基本停止，边境贸易繁荣，长城沿线经济恢复，明朝得以集中精力处理内部改革与东南事务。这是明代民族关系与边疆治理的成功案例。' }
        ],
        figures: [
          { name: '俺答汗', role: '蒙古土默特部首领' },
          { name: '朱载坖', role: '明穆宗' },
          { name: '高拱', role: '内阁首辅' },
          { name: '张居正', role: '内阁大学士' },
          { name: '王崇古', role: '宣大总督' }
        ],
        concepts: ['chaogong'],
        related: ['gengxu', 'longqing-open', 'zhang-juzheng']
      },
      {
        id: 'zhang-juzheng',
        title: '张居正改革',
        years: '1573—1582',
        start: 1573,
        end: 1582,
        cat: '制度',
        act: 'act-4',
        featured: true,
        emperors: ['zhu-yijun'],
        oneLine: '万历初年，首辅张居正推行考成法、清丈田亩、一条鞭法，明朝财政与行政效率明显改善。',
        sections: [
          { title: '背景', body: '隆庆末年，明朝财政困窘、吏治疲沓、边防吃紧。神宗年幼，李太后与宦官冯保支持张居正出任内阁首辅，使其得以总揽朝政。' },
          { title: '经过', body: '万历元年（1573）推行考成法，以事责人、定期考核，督促官员完成政务；随后清丈全国田亩，追缴欠税；万历九年（1581）将一条鞭法推广全国，把赋役合并折银征收。军事上任用戚继光、李成梁等，整顿蓟辽边防；任用潘季驯治理黄河。' },
          { title: '影响', body: '改革使太仓积粟增加、财政好转，行政效率提高，史称“万历中兴”。但改革依赖张居正个人权威与太后、宦官支持，触动豪强利益；1582年张居正病逝后遭清算，改革多数被废，明朝失去一次结构性调整的机会。' }
        ],
        figures: [
          { name: '张居正', role: '内阁首辅' },
          { name: '朱翊钧', role: '明神宗' },
          { name: '李太后', role: '神宗生母' },
          { name: '冯保', role: '司礼监太监' },
          { name: '戚继光', role: '蓟州总兵' },
          { name: '潘季驯', role: '治河名臣' }
        ],
        concepts: ['neige', 'yitiaobian', 'piaoni', 'eunuch'],
        related: ['longqing-open', 'korea', 'sarhu']
      },
      {
        id: 'guoben',
        title: '国本之争',
        years: '1586—1601',
        start: 1586,
        end: 1601,
        cat: '政治',
        act: 'act-4',
        featured: false,
        emperors: ['zhu-yijun'],
        oneLine: '神宗宠爱郑贵妃，欲立其子朱常洵为太子，与坚持“立嫡立长”的朝臣对峙十余年。',
        sections: [
          { title: '背景', body: '神宗长子朱常洛为宫女所生，不得宠爱；郑贵妃生子朱常洵，神宗有意立其为太子。按宗法“有嫡立嫡、无嫡立长”，朝臣坚持应立朱常洛。' },
          { title: '经过', body: '万历十四年（1586）郑贵妃进封皇贵妃，朝臣疑神宗将废长立幼，申时行等请立朱常洛为太子，神宗以“元子幼弱”推诿。此后围绕立储、册封与就藩，君臣反复争执，多名官员被贬、罢职。万历二十九年（1601），神宗终于立朱常洛为皇太子，封朱常洵为福王。' },
          { title: '影响', body: '国本之争加剧了皇帝与文官集团的对立，神宗后期消极怠政；东林党等清议势力在争论中崛起，党争与宫廷疑案（梃击、红丸、移宫）接连出现，为晚明政治埋下隐患。' }
        ],
        figures: [
          { name: '朱翊钧', role: '明神宗' },
          { name: '朱常洛', role: '皇长子' },
          { name: '朱常洵', role: '福王' },
          { name: '郑贵妃', role: '神宗宠妃' },
          { name: '申时行', role: '内阁首辅' }
        ],
        concepts: ['donglin', 'neige'],
        related: ['red-pill', 'wei-zhongxian']
      },
      {
        id: 'korea',
        title: '万历朝鲜之役',
        years: '1592—1598',
        start: 1592,
        end: 1598,
        cat: '军事',
        act: 'act-4',
        featured: true,
        emperors: ['zhu-yijun'],
        oneLine: '日本丰臣秀吉出兵朝鲜，明朝应朝鲜求援出兵，中朝联军历时七年击退日军。',
        sections: [
          { title: '背景', body: '万历二十年（1592），日本关白丰臣秀吉统一日本后出兵朝鲜，朝鲜军队节节败退，国王李昖逃至义州，向明朝求援。朝鲜是明朝最重要的藩属国之一，唇亡齿寒。' },
          { title: '经过', body: '明朝先后派李如松、宋应昌等率军入朝，1593年平壤大捷，收复平壤；后因碧蹄馆受挫转入相持并议和。1597年日军再侵，明廷以邢玠、麻贵等率军再援，与朝鲜水师李舜臣配合。1598年丰臣秀吉病逝，日军撤退；中朝联军在露梁海战重创日军，明将邓子龙、朝鲜名将李舜臣战死。' },
          { title: '影响', body: '中朝联军最终获胜，维护了朝鲜半岛的独立与明朝的宗藩体系；但战争耗费巨大，明朝辽东兵力与财政被严重消耗，为女真（后金）崛起提供了空间。此役与宁夏之役、播州之役合称“万历三大征”。' }
        ],
        figures: [
          { name: '李如松', role: '明军主帅' },
          { name: '宋应昌', role: '经略' },
          { name: '邢玠', role: '总督' },
          { name: '邓子龙', role: '明将' },
          { name: '李舜臣', role: '朝鲜水师将领' },
          { name: '丰臣秀吉', role: '日本关白' },
          { name: '李昖', role: '朝鲜国王' }
        ],
        concepts: ['chaogong', 'weisuo'],
        related: ['zhang-juzheng', 'sarhu']
      },
      {
        id: 'sarhu',
        title: '萨尔浒之战',
        years: '1619',
        start: 1619,
        end: 1619,
        cat: '军事',
        act: 'act-4',
        featured: true,
        emperors: ['zhu-yijun'],
        oneLine: '万历四十七年，明军四路合击后金，被努尔哈赤集中兵力各个击破，辽东攻守易势。',
        sections: [
          { title: '背景', body: '万历四十四年（1616），努尔哈赤在赫图阿拉称汗，国号大金，史称后金。万历四十六年（1618），他以“七大恨”告天，起兵反明，攻陷抚顺。明朝决定大举征剿。' },
          { title: '经过', body: '万历四十七年（1619），明廷以杨镐为辽东经略，调集各路兵马，分四路合击赫图阿拉。努尔哈赤集中八旗主力，在萨尔浒（今辽宁抚顺东）等地先后击败明军各路，杜松、刘綎等将领战死，明军损失惨重。' },
          { title: '影响', body: '萨尔浒之战是明清兴亡的关键转折，后金由防御转入进攻，辽东明军陷入被动。明朝为筹措军费加征辽饷，财政与社会矛盾进一步激化。' }
        ],
        figures: [
          { name: '杨镐', role: '辽东经略' },
          { name: '杜松', role: '山海关总兵' },
          { name: '刘綎', role: '明将' },
          { name: '努尔哈赤', role: '后金大汗' }
        ],
        concepts: ['houjin', 'weisuo', 'sanxiang'],
        related: ['korea', 'ningyuan', 'peasant-revolt']
      },
      {
        id: 'red-pill',
        title: '红丸案与移宫案',
        years: '1620',
        start: 1620,
        end: 1620,
        cat: '政治',
        act: 'act-5',
        featured: false,
        emperors: ['zhu-changluo', 'zhu-youxiao'],
        oneLine: '光宗即位一月而崩，红丸案与移宫案接连爆发，与梃击案合称“晚明三大案”。',
        sections: [
          { title: '背景', body: '万历四十八年（1620），神宗崩，太子朱常洛即位，是为光宗，年号泰昌。光宗长期受压抑，即位后纵欲且身体虚弱；东林党人与其他派系的斗争日趋激烈。' },
          { title: '经过', body: '光宗患病，鸿胪寺丞李可灼进献“红丸”，光宗服后于次日暴亡，在位仅二十九天，史称“红丸案”。其子朱由校即位，是为熹宗。李选侍占据乾清宫，东林党人杨涟、左光斗等联合部分官员，迫使李选侍移宫，史称“移宫案”。' },
          { title: '影响', body: '两案与万历年间的“梃击案”合称“晚明三大案”，成为党争的焦点。东林党人因拥立熹宗、迫使李选侍移宫而声势大盛，也招致阉党与齐楚浙党的忌恨，为魏忠贤专权后的报复埋下伏笔。' }
        ],
        figures: [
          { name: '朱常洛', role: '明光宗' },
          { name: '李可灼', role: '鸿胪寺丞' },
          { name: '朱由校', role: '明熹宗' },
          { name: '李选侍', role: '光宗宠妃' },
          { name: '杨涟', role: '东林党人' },
          { name: '左光斗', role: '东林党人' }
        ],
        concepts: ['donglin', 'neige'],
        related: ['guoben', 'wei-zhongxian']
      },
      {
        id: 'wei-zhongxian',
        title: '魏忠贤专权',
        years: '1624—1627',
        start: 1624,
        end: 1627,
        cat: '政治',
        act: 'act-5',
        featured: false,
        emperors: ['zhu-youxiao'],
        oneLine: '天启年间，宦官魏忠贤提督东厂、网罗阉党，残酷迫害东林党人，权势达到顶峰。',
        sections: [
          { title: '背景', body: '熹宗即位后沉迷木工，宠信乳母客氏与宦官魏忠贤。魏忠贤掌司礼监秉笔太监兼提督东厂，逐渐控制内廷；朝臣中一些失意者投附，形成“阉党”。' },
          { title: '经过', body: '天启四年（1624），东林党人杨涟上疏弹劾魏忠贤“二十四大罪”，反遭斥责。随后魏忠贤借“梃击”“红丸”“移宫”三案翻案，打击东林党；天启五年至六年（1625—1626），杨涟、左光斗、魏大中、周顺昌等相继被迫害致死。各地官员为魏忠贤修建生祠，称“九千岁”。' },
          { title: '影响', body: '阉党专权使朝政极度腐败，东林党人几遭灭顶之灾，辽东战事也受到影响。天启七年（1627）熹宗崩，崇祯帝即位，魏忠贤被贬，畏罪自缢，阉党随后被清算，但党争的裂痕并未弥合。' }
        ],
        figures: [
          { name: '魏忠贤', role: '司礼监秉笔太监、提督东厂' },
          { name: '客氏', role: '熹宗乳母' },
          { name: '朱由校', role: '明熹宗' },
          { name: '杨涟', role: '东林党人' },
          { name: '左光斗', role: '东林党人' },
          { name: '朱由检', role: '崇祯帝' }
        ],
        concepts: ['eunuch', 'changwei', 'donglin', 'piaoni'],
        related: ['red-pill', 'ningyuan']
      },
      {
        id: 'ningyuan',
        title: '宁远之战',
        years: '1626',
        start: 1626,
        end: 1626,
        cat: '军事',
        act: 'act-5',
        featured: false,
        emperors: ['zhu-youxiao'],
        oneLine: '袁崇焕坚守宁远，以红夷大炮击退努尔哈赤，取得明末辽东少有的胜仗。',
        sections: [
          { title: '背景', body: '萨尔浒之战后，后金连陷沈阳、辽阳，明朝在辽东节节败退。蓟辽督师孙承宗支持袁崇焕构筑关宁锦防线，但孙承宗遭阉党排挤去职，高第接任后主张放弃关外，袁崇焕拒绝撤退，坚守宁远。' },
          { title: '经过', body: '天启六年（1626）正月，努尔哈赤率后金军进攻宁远（今辽宁兴城）。袁崇焕与总兵满桂等凭坚城、用红夷大炮，多次击退后金军进攻，后金军伤亡较大，被迫撤围。努尔哈赤同年八月去世。' },
          { title: '影响', body: '宁远之战挫败了后金连续进攻的势头，暂时稳住了关宁防线，袁崇焕声名大振。但明朝党争牵制、财政困窘，难以扩大战果；袁崇焕后来在崇祯年间被冤杀，辽东局势终难挽回。' }
        ],
        figures: [
          { name: '袁崇焕', role: '宁前道' },
          { name: '努尔哈赤', role: '后金大汗' },
          { name: '孙承宗', role: '蓟辽督师' },
          { name: '满桂', role: '总兵' }
        ],
        concepts: ['houjin'],
        related: ['sarhu', 'wei-zhongxian']
      },
      {
        id: 'peasant-revolt',
        title: '明末农民起义',
        years: '1627—1644',
        start: 1627,
        end: 1644,
        cat: '社会',
        act: 'act-5',
        featured: true,
        emperors: ['zhu-youjian'],
        oneLine: '天灾、加派与腐败交织，陕西农民起义蔓延全国，李自成、张献忠成为推翻明朝的主力。',
        sections: [
          { title: '背景', body: '明末正值小冰期，陕西等地连年大旱，蝗灾、瘟疫不断；朝廷为应对辽东战事加征辽饷、剿饷、练饷，农民负担空前沉重，吏治腐败又使赈灾失效。' },
          { title: '经过', body: '天启七年（1627），陕西等地爆发农民起义，很快蔓延。崇祯年间，高迎祥、张献忠、李自成等部转战中原、湖广、四川。高迎祥死后，李自成继称“闯王”，提出“均田免赋”口号，深得民心。1644年正月，李自成在西安建立大顺政权；张献忠在成都建立大西政权。' },
          { title: '影响', body: '农民起义军牵制并消耗了明朝大量兵力与财力，使明朝无法全力应对辽东后金。1644年李自成攻入北京，明朝灭亡；但起义军随后在山海关败于清军，历史走向再次转折。' }
        ],
        figures: [
          { name: '李自成', role: '闯王、大顺皇帝' },
          { name: '张献忠', role: '大西皇帝' },
          { name: '高迎祥', role: '明末起义领袖' },
          { name: '朱由检', role: '崇祯帝' }
        ],
        concepts: ['sanxiang', 'houjin'],
        related: ['sarhu', 'jiashen']
      },
      {
        id: 'jiashen',
        title: '甲申之变',
        years: '1644',
        start: 1644,
        end: 1644,
        cat: '政治',
        act: 'act-5',
        featured: true,
        emperors: ['zhu-youjian'],
        oneLine: '崇祯十七年，李自成攻入北京，崇祯帝自缢煤山，明朝灭亡。',
        sections: [
          { title: '背景', body: '1644年初，李自成在西安称帝，国号大顺，随后东渡黄河，经山西直逼北京。明朝辽东精锐被牵制在关外，北京防御空虚，财政崩溃，人心离散。' },
          { title: '经过', body: '崇祯十七年三月十九日（1644年4月25日），李自成军攻入北京。崇祯帝朱由检在煤山（今北京景山）自缢，明朝灭亡。山海关总兵吴三桂降清，引清军入关；李自成在山海关之战中败退，清军进入北京。' },
          { title: '影响', body: '明朝作为全国性政权覆亡。随后明宗室在南方建立弘光、隆武、永历等政权，史称“南明”，延续至1662年；郑成功收复台湾（1662）后，明郑政权至1683年降清。清朝逐步统一全国，中国历史进入新的王朝周期。' }
        ],
        figures: [
          { name: '朱由检', role: '明思宗' },
          { name: '李自成', role: '大顺皇帝' },
          { name: '吴三桂', role: '山海关总兵' },
          { name: '多尔衮', role: '清摄政王' }
        ],
        concepts: ['houjin', 'sanxiang'],
        related: ['peasant-revolt', 'ningyuan']
      }
    ],

    concepts: [
      {
        id: 'weisuo',
        term: '卫所制',
        category: '军事制度',
        summary: '明代以军户世袭为基础的军事制度，卫、所分驻全国要地，明中叶后逐渐瓦解。',
        body: '洪武初年，明朝在各地设置卫、所，军户世袭为兵，平时屯田训练，战时由都督府调兵、兵部掌军政。卫所军是明初国家的主要武装力量。中叶以后，军户逃亡、屯田被侵占，卫所制衰落，募兵逐渐成为主力，戚家军、关宁军等皆属募兵性质。',
        points: ['军户世袭，兵农合一', '洪武时设，永乐后渐成体系', '明中叶后募兵兴起并逐步取代'],
        related: ['hongwu-found', 'tumu', 'beijing-defense', 'korea', 'sarhu']
      },
      {
        id: 'neige',
        term: '内阁',
        category: '中枢制度',
        summary: '永乐初年形成、仁宣以后制度化的皇帝辅政机构，大学士以“票拟”参与决策，但始终不是法定宰相。',
        body: '建文四年（1402）成祖命解缙等入文渊阁参预机务，内阁雏形出现。仁宗、宣宗以后，大学士掌“票拟”，六部政务多经内阁，首辅权势渐重，张居正即以内阁首辅身份总揽朝政。但内阁始终是皇帝秘书与辅政机构，非法定宰相，其权力依皇帝信任而消长。',
        points: ['永乐初年入文渊阁参预机务', '仁宣以后形成票拟制度', '首辅权势大，但仍受皇权与宦官制约'],
        related: ['abolish-chancellor', 'jingnan', 'renxuan', 'hongzhi', 'daliyi', 'zhang-juzheng', 'guoben']
      },
      {
        id: 'eunuch',
        term: '宦官与司礼监',
        category: '宫廷政治',
        summary: '明初禁止宦官干政，成祖以后宦官渐被重用，司礼监掌印、秉笔太监可代皇帝“批红”，成为内廷权力的核心。',
        body: '朱元璋曾铸“内臣不得干预政事”铁碑，但成祖以后宦官在出使、监军、镇守、厂卫等方面日益活跃。司礼监掌印太监掌内外章奏，秉笔太监可代皇帝批红，与内阁票拟相对，形成“内廷—外朝”相互制约又相互勾结的格局。王振、汪直、刘瑾、魏忠贤是宦官干政的几个高峰。',
        points: ['司礼监与内阁对掌票拟、批红', '东厂、西厂等由宦官提督', '宦官干政是明代政治的结构性风险'],
        related: ['renxuan', 'tumu', 'duomen', 'xichang', 'zhang-juzheng', 'wei-zhongxian']
      },
      {
        id: 'changwei',
        term: '厂卫',
        category: '监察与特权',
        summary: '锦衣卫与东厂、西厂等特务缉捕机构的合称，由皇帝直接控制，常由宦官提督。',
        body: '锦衣卫设于洪武十五年（1382），掌侍卫、缉捕、刑狱，可不经正常司法程序侦缉审讯。东厂设于永乐十八年（1420），由宦官提督；西厂设于成化十三年（1477），权势一度超过东厂。厂卫是皇权直接控制臣民的工具，既强化了皇权，也造成恐怖政治与司法破坏。',
        points: ['锦衣卫（1382）与东厂（1420）并称', '西厂（1477）兴废与汪直得宠相关', '超越正常司法，强化皇权也激化矛盾'],
        related: ['abolish-chancellor', 'lanyu-case', 'xichang', 'wei-zhongxian']
      },
      {
        id: 'huangce',
        term: '黄册与鱼鳞图册',
        category: '赋役制度',
        summary: '明初登记人口与土地的两套册籍，互为表里，是赋役征收的基础。',
        body: '洪武十四年（1381）命全国编造赋役黄册，以户为单位登记丁口、田产与赋役；洪武二十年（1387）又编造鱼鳞图册，登记土地的形状、四至、业主与面积，因图状如鱼鳞而得名。黄册与鱼鳞图册互为表里，构成明初赋役征收的基础。中叶以后册籍失实、土地隐匿，赋役不均，成为一条鞭法改革的背景。',
        points: ['黄册（1381）以户为单位', '鱼鳞图册（1387）以土地为单位', '册籍失实催生赋役改革'],
        related: ['hongwu-found', 'hongzhi', 'zhang-juzheng']
      },
      {
        id: 'yitiaobian',
        term: '一条鞭法',
        category: '赋役制度',
        summary: '把田赋、徭役与杂税合并、按田亩折银征收的赋役改革，万历九年（1581）推向全国。',
        body: '一条鞭法在嘉靖年间已于南方部分地区试行，万历九年（1581）由张居正推向全国。其核心是将原本分别征收的田赋、徭役与杂税合并，按田亩折算银两征收，部分力役改由官府雇募。它简化了税制、推动了白银货币化，但各地执行并不一致，也为明末加派留下空间。',
        points: ['赋役合并、按亩折银', '万历九年全国推行', '依赖白银流通与清丈田亩'],
        related: ['longqing-open', 'zhang-juzheng']
      },
      {
        id: 'donglin',
        term: '东林党',
        category: '政治派系',
        summary: '万历中期顾宪成、高攀龙等在无锡东林书院讲学议政形成的清议集团，被政敌称为“东林党”。',
        body: '万历三十二年（1604），顾宪成等修复无锡东林书院，定期讲学，评论朝政，形成一股清议势力。东林党人主张澄清吏治、反对矿税与宦官干政，在国本之争、红丸案、移宫案中多有发声。天启年间遭魏忠贤阉党残酷镇压，崇祯初部分平反，但党争延续至明末。',
        points: ['东林书院讲学与清议', '反对矿税、宦官干政', '天启年间遭阉党镇压'],
        related: ['guoben', 'red-pill', 'wei-zhongxian', 'jiashen']
      },
      {
        id: 'houjin',
        term: '后金',
        category: '边疆政权',
        summary: '万历四十四年（1616）努尔哈赤建立的女真政权，1636年皇太极改国号为大清。',
        body: '万历四十四年（1616），努尔哈赤在赫图阿拉称汗，国号大金，史称后金，年号天命。1618年以“七大恨”起兵反明，1619年萨尔浒之战大胜，随后攻占沈阳、辽阳，1625年迁都沈阳。1636年，皇太极改国号为清、改族名为满洲。后金（清）的崛起是明朝灭亡的重要外部因素。',
        points: ['1616年努尔哈赤建立', '1619年萨尔浒之战击败明军', '1636年皇太极改国号大清'],
        related: ['sarhu', 'ningyuan', 'peasant-revolt', 'jiashen']
      },
      {
        id: 'haijin',
        term: '海禁',
        category: '对外政策',
        summary: '明初为防倭寇与敌对势力而禁止民间私自出海贸易的政策，嘉靖以后时紧时松，隆庆年间局部开禁。',
        body: '明初实行“海禁”，禁止民间私自出海贸易，官方贸易主要纳入朝贡体系。嘉靖年间海禁趋严，走私贸易与倭患交织；隆庆元年（1567）在福建月港部分开禁，允许商民出海贩贸，但范围有限。海禁政策深刻影响了明代海洋经济与东南沿海社会。',
        points: ['明初确立，防倭与控海并重', '嘉靖严海禁与倭患相互激化', '1567年月港局部开禁'],
        related: ['zhenghe', 'wokou', 'longqing-open']
      },
      {
        id: 'chaogong',
        term: '朝贡体系',
        category: '对外关系',
        summary: '以明朝为中心、周边政权定期遣使朝贡并接受册封的对外关系体系，郑和下西洋、万历朝鲜之役皆在其中。',
        body: '朝贡体系以明朝为“天朝上国”，周边政权定期遣使朝贡，明朝给予册封与回赐，并在礼仪上确认君臣名分。郑和下西洋、俺答封贡、万历朝鲜之役都与之相关。朝贡贸易重政治礼仪，经济上常“厚往薄来”，既是外交秩序，也是财政负担。',
        points: ['册封与朝贡构成宗藩秩序', '厚往薄来，政治意义大于经济收益', '与海禁、互市政策相互交织'],
        related: ['zhenghe', 'gengxu', 'wokou', 'longqing-open', 'antai', 'korea']
      },
      {
        id: 'liangjing',
        term: '两京制',
        category: '都城制度',
        summary: '永乐十九年（1421）正式以北京为京师、南京为留都，形成南北两京并存的制度。',
        body: '永乐十八年（1420）北京宫殿落成，次年明朝正式宣布以北京为京师，南京改为留都。南京保留六部、都察院等中央机构，但权力有限；北京成为政治与军事中心。两京制既保留了江南财赋与行政的依托，也带来漕运压力与“天子守国门”的战略风险。',
        points: ['1421年正式迁都', '南京保留一套中央机构', '北京靠近边关，战略风险与边防收益并存'],
        related: ['jingnan', 'move-capital', 'beijing-defense', 'tumu']
      },
      {
        id: 'yangming',
        term: '阳明心学',
        category: '思想文化',
        summary: '王守仁在程朱理学之外发展出的心学体系，主张“心即理”“知行合一”“致良知”。',
        body: '王守仁（1472—1529），号阳明，正德十四年（1519）平定宁王之乱，晚年讲学不辍。他在程朱理学之外发展心学，主张“心即理”“知行合一”“致良知”，强调主体自觉与道德实践。阳明心学在晚明士人中影响深远，也推动了思想界的多元化。',
        points: ['心即理、知行合一、致良知', '平定宁王之乱展现事功', '晚明思想解放的重要资源'],
        related: ['ningwang']
      },
      {
        id: 'sanxiang',
        term: '三饷加派',
        category: '财政危机',
        summary: '明末为应对辽东战事与农民起义加征的辽饷、剿饷、练饷，合称“三饷”。',
        body: '万历四十六年（1618）起，明朝为应对辽东战事加征辽饷；崇祯十年（1637）加征剿饷，崇祯十二年（1639）又加征练饷。三饷叠加，农民负担空前沉重，与灾荒、吏治腐败共同激化社会矛盾，成为明末农民起义的重要背景。',
        points: ['辽饷（1618）应对辽东', '剿饷（1637）、练饷（1639）应对内乱', '加派与灾荒叠加，激化民变'],
        related: ['sarhu', 'peasant-revolt', 'jiashen']
      },
      {
        id: 'piaoni',
        term: '票拟与批红',
        category: '中枢制度',
        summary: '内阁大学士对奏章提出处理意见为“票拟”，皇帝用红笔批示为“批红”，中叶后批红常由司礼监太监代行。',
        body: '仁宣以后，内阁大学士先对内外奏章提出处理意见，附于票签之上，称“票拟”；皇帝用红笔作出最终裁决，称“批红”。中叶以后，皇帝常命司礼监秉笔太监代行批红，于是内阁与司礼监围绕票拟、批红形成相互制约又相互勾结的关系，构成明代中后期中枢运作的基本格局。',
        points: ['内阁票拟，皇帝批红', '司礼监可代批红，宦官由此干政', '张居正改革依赖票拟与批红的配合'],
        related: ['renxuan', 'zhang-juzheng', 'wei-zhongxian']
      }
    ]
  };

  window.MING_DATA = DATA;
})();
