// 每件单品可配置名称、系列、展示说明与视图。图片文件位于 assets/。
const brand = { name: "UMEPLAY", logo: "assets/wordmark.jpg" };
const catalog = [
 ["VHS / RUN","录像带印花 T 恤","REVIVER","黑色","磁带影像与红色手写字叠印在胸前。","run"],
 ["SS RANK","半拉链立领上衣","SS RANK","黑色","立领、插肩袖与胸前双标，背后饰有橙白字样。","rank,rankback,front,back,duo"],
 ["ENOLA","插肩印花卫衣","REVIVER","炭灰","胸前交叠字印与双袖橙色符号相呼应。","enola-orange"],
 ["S3 DENIM","多袋牛仔夹克","SS RANK","水洗黑","翻领与方形贴袋构成正面轮廓，胸袋上方配有横向拉链。","denim,denimlook"],
 ["REVIVER","重影字标 T 恤","REVIVER","石墨灰","三行橙色字标以不同笔触重复排列。","reviver-orange"],
 ["HOOKED","人像印花 T 恤","REVIVER","黑色","碎片化人像与手写字组合成纵向胸前印花。","hooked"],
 ["T0-001","连帽套头卫衣","SS RANK","黑色","连帽廓形搭配袋鼠口袋，胸前横排品牌字标。","hoodie,hoodieback"],
 ["GARDEN","花园手写字 T 恤","GARDEN","白色","粉色手写字落在白色衣身中央，后领下方可见双字标。","garden,gardenback"],
 ["SILVER LOGO","银色字标 T 恤","CORE","深灰","银色品牌字标横贯胸前。","silver,silverback"],
 ["INSANE","叠字印花 T 恤","REVIVER","炭灰","小幅胸标与背后大面积渐变叠字形成呼应。","insane-orange"],
 ["SS NAVY","深蓝立领上衣","SS RANK","深蓝","简洁正面搭配背部红白图案和下摆标识。","navy,navyback"],
 ["SS RANK / B","背标半拉链上衣","SS RANK","黑色","素面前身，品牌图形集中在后背与下摆。","rank2,rank2back"],
 ["ORBIT 001","环形字标 T 恤","SS RANK","黑色","正面数字字标与背部环形排字构成一组图案。","loop,loopback"],
 ["QUEST ART","拼色中筒袜","CORE","红 / 白","红白色块沿袜口、脚跟与脚尖展开。","socks"],
 ["TAPE 03","字标中筒袜","REVIVER","黑 / 白","脚背上的品牌字标与袜口录像带主题文字相呼应。","tapesocks-orange"],
 ["GRAPHIC SUITCASE","涂鸦字标行李箱","周边产品","黑色","白色笔刷字沿黑色箱面的纵向棱纹层叠排布，右下角点缀橙色 UMEPLAY 字标。","graphic-suitcase"]
].map(([title,name,series,color,description,views])=>({title,name,series,color,description,images:views.split(",").map(key=>"assets/"+key+".jpg")}));
const covers = [{image:"assets/duo.jpg",name:"SS RANK · 双人造型"},{image:"assets/front.jpg",name:"SS RANK · 正面细节"},{image:"assets/denimlook.jpg",name:"S3 DENIM · 丹宁造型"}];
