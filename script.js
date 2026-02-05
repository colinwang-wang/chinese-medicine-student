// 中药材数据库（根据images文件夹中的21张图片生成）
const herbsData = [
    {
        id: 1,
        name: '白芷',
        pinyin: 'bái zhǐ',
        icon: '🌿',
        color: '#E8F5E9',
        description: '祛风解表的白色根茎',
        effect: '白芷可以缓解头痛，还能美白肌肤哦！',
        funFact: '白芷是很多美容方子里的重要成分，古代美女都用它！',
        animation: '💆‍♀️✨',
        imageUrl: 'images/白芷.jpg'
    },
    {
        id: 2,
        name: '百合',
        pinyin: 'bǎi hé',
        icon: '🤍',
        color: '#F8F4E6',
        description: '润肺止咳的白色花瓣',
        effect: '百合可以润肺止咳，嗓子不舒服时很有用！',
        funFact: '百合花很漂亮，百合的根茎也是很好的药材！',
        animation: '🫁💨',
        imageUrl: 'images/百合.jpg'
    },
    {
        id: 3,
        name: '陈皮',
        pinyin: 'chén pí',
        icon: '🍊',
        color: '#FFA500',
        description: '健脾开胃的橘子皮',
        effect: '陈皮可以帮助消化，吃饭不香的时候可以用它哦！',
        funFact: '陈皮是晒干的橘子皮，放得越久越好，就像陈年老酒！',
        animation: '🍽️😋',
        imageUrl: 'images/陈皮.jpg'
    },
    {
        id: 4,
        name: '大枣',
        pinyin: 'dà zǎo',
        icon: '🫘',
        color: '#C44569',
        description: '补血养颜的红果果',
        effect: '大枣可以补充营养，让我们的脸色红润有光泽！',
        funFact: '每天吃三颗枣，一辈子不显老！大枣是天然的营养品！',
        animation: '❤️💪',
        imageUrl: 'images/大枣.jpg'
    },
    {
        id: 5,
        name: '淡竹叶',
        pinyin: 'dàn zhú yè',
        icon: '🎋',
        color: '#81C784',
        description: '清热除烦的竹叶',
        effect: '淡竹叶可以清心火，让我们心情平静！',
        funFact: '淡竹叶是竹子的叶子，清香怡人，夏天喝特别舒服！',
        animation: '🧘‍♀️💚',
        imageUrl: 'images/淡竹叶.jpg'
    },
    {
        id: 6,
        name: '佛手',
        pinyin: 'fó shǒu',
        icon: '🙏',
        color: '#FFD54F',
        description: '理气化痰的佛手柑',
        effect: '佛手可以疏肝理气，让我们心情舒畅！',
        funFact: '佛手的形状像佛祖的手，所以叫佛手，香气特别好闻！',
        animation: '😌🌸',
        imageUrl: 'images/佛手.jpg'
    },
    {
        id: 7,
        name: '茯苓',
        pinyin: 'fú líng',
        icon: '⚪',
        color: '#E8DCC4',
        description: '健脾利水的松树宝贝',
        effect: '茯苓可以健脾胃，帮助身体排出多余的水分！',
        funFact: '茯苓长在松树根下，是一种很神奇的菌类！',
        animation: '🌲💧',
        imageUrl: 'images/茯苓.jpg'
    },
    {
        id: 8,
        name: '鸡内金',
        pinyin: 'jī nèi jīn',
        icon: '🐔',
        color: '#FFA726',
        description: '消食化积的鸡胃内膜',
        effect: '鸡内金可以帮助消化，特别适合吃多了的时候！',
        funFact: '鸡内金是鸡胃里的一层膜，虽然小小的，但消食能力很强！',
        animation: '🍽️💪',
        imageUrl: 'images/鸡内金.jpg'
    },
    {
        id: 9,
        name: '金银花',
        pinyin: 'jīn yín huā',
        icon: '🌺',
        color: '#95E1D3',
        description: '清热解毒的双色花',
        effect: '金银花可以帮助我们预防感冒，是天然的保护伞！',
        funFact: '金银花刚开是白色的，后来变成金黄色，所以叫金银花！',
        animation: '🛡️🌿',
        imageUrl: 'images/金银花.jpg'
    },
    {
        id: 10,
        name: '莱菔子',
        pinyin: 'lái fú zǐ',
        icon: '🌱',
        color: '#8D6E63',
        description: '消食除胀的萝卜籽',
        effect: '莱菔子可以帮助消化，肚子胀的时候很有用！',
        funFact: '莱菔子就是萝卜的种子，小小的种子有大大的能量！',
        animation: '🫄✨',
        imageUrl: 'images/莱菔子.jpg'
    },
    {
        id: 11,
        name: '麦芽',
        pinyin: 'mài yá',
        icon: '🌾',
        color: '#D4A574',
        description: '消食健胃的发芽麦子',
        effect: '麦芽可以帮助消化，还能增进食欲！',
        funFact: '麦芽是大麦发芽后晒干的，香香的很好闻！',
        animation: '🍞😋',
        imageUrl: 'images/麦芽.jpg'
    },
    {
        id: 12,
        name: '南杏仁',
        pinyin: 'nán xìng rén',
        icon: '🥜',
        color: '#BCAAA4',
        description: '润肺止咳的杏仁',
        effect: '南杏仁可以润肺，咳嗽的时候喝杏仁茶很舒服！',
        funFact: '南杏仁味道甜甜的，可以做成好吃的杏仁露！',
        animation: '🫁💨',
        imageUrl: 'images/南杏仁.jpg'
    },
    {
        id: 13,
        name: '胖大海',
        pinyin: 'pàng dà hǎi',
        icon: '🌊',
        color: '#4FC3F7',
        description: '清咽利喉的神奇种子',
        effect: '胖大海可以保护嗓子，老师和歌手都喜欢用它！',
        funFact: '胖大海泡水后会变得很大很大，像海绵一样神奇！',
        animation: '🎤✨',
        imageUrl: 'images/胖大海.jpg'
    },
    {
        id: 14,
        name: '蒲公英',
        pinyin: 'pú gōng yīng',
        icon: '🌼',
        color: '#FFF59D',
        description: '清热解毒的小黄花',
        effect: '蒲公英可以清热解毒，还能保护肝脏！',
        funFact: '蒲公英的种子会随风飘散，像小降落伞一样！',
        animation: '🪂💛',
        imageUrl: 'images/蒲公英.jpg'
    },
    {
        id: 15,
        name: '芡实',
        pinyin: 'qiàn shí',
        icon: '⚪',
        color: '#E0E0E0',
        description: '健脾止泻的水中珍珠',
        effect: '芡实可以健脾胃，让我们的身体更强壮！',
        funFact: '芡实长在水里，圆圆的像珍珠，营养很丰富！',
        animation: '💎💪',
        imageUrl: 'images/芡实.jpg'
    },
    {
        id: 16,
        name: '肉桂',
        pinyin: 'ròu guì',
        icon: '🌳',
        color: '#8D6E63',
        description: '温阳散寒的桂树皮',
        effect: '肉桂可以温暖身体，冬天喝肉桂茶特别舒服！',
        funFact: '肉桂就是桂树的树皮，香香的，做菜也常用到！',
        animation: '🔥☕',
        imageUrl: 'images/肉桂.jpg'
    },
    {
        id: 17,
        name: '桑叶',
        pinyin: 'sāng yè',
        icon: '🍃',
        color: '#66BB6A',
        description: '清肝明目的桑树叶',
        effect: '桑叶可以保护眼睛，还能降血糖！',
        funFact: '桑叶是蚕宝宝最爱吃的食物，对人也很有好处！',
        animation: '👀🐛',
        imageUrl: 'images/桑叶.jpg'
    },
    {
        id: 18,
        name: '山药',
        pinyin: 'shān yào',
        icon: '🟫',
        color: '#C9A88A',
        description: '补脾养胃的山中之药',
        effect: '山药可以健脾胃，帮助我们更好地吸收营养！',
        funFact: '山药既是药材也是食材，可以炒菜也可以煮粥！',
        animation: '🍽️💪',
        imageUrl: 'images/山药.jpg'
    },
    {
        id: 19,
        name: '山楂',
        pinyin: 'shān zhā',
        icon: '🔴',
        color: '#E74C3C',
        description: '消食化积的酸甜果',
        effect: '山楂可以帮助消化，吃多了不舒服时可以吃点山楂！',
        funFact: '山楂做成的冰糖葫芦又好吃又能帮助消化！',
        animation: '🍽️😊',
        imageUrl: 'images/山楂.jpg'
    },
    {
        id: 20,
        name: '薏苡仁',
        pinyin: 'yì yǐ rén',
        icon: '⚪',
        color: '#F5E6D3',
        description: '健脾祛湿的白色小粒',
        effect: '薏苡仁可以去除身体里的湿气，让我们更轻松！',
        funFact: '薏苡仁煮粥特别好吃，还能让皮肤变得更好！',
        animation: '💧✨',
        imageUrl: 'images/薏苡仁.jpg'
    },
    {
        id: 21,
        name: '玉竹',
        pinyin: 'yù zhú',
        icon: '🎋',
        color: '#C5E1A5',
        description: '养阴润燥的竹根',
        effect: '玉竹可以滋润身体，让皮肤水润有光泽！',
        funFact: '玉竹的根茎像竹子一样有节，所以叫玉竹！',
        animation: '💧✨',
        imageUrl: 'images/玉竹.jpg'
    }
];

// 游戏状态
let gameState = {
    currentHerb: null,
    currentDifficulty: 'easy', // easy, medium, hard
    completedHerbs: JSON.parse(localStorage.getItem('completedHerbs')) || [],
    startTime: null,
    timerInterval: null,
    draggedPiece: null
};

// 难度配置
const difficultyConfig = {
    easy: {
        name: '简单',
        grid: 4,  // 2x2
        rows: 2,
        cols: 2,
        pieceWidth: 140,
        pieceHeight: 140,
        containerWidth: 300,
        containerHeight: 300
    },
    medium: {
        name: '中等',
        grid: 6,  // 2x3
        rows: 3,
        cols: 2,
        pieceWidth: 140,
        pieceHeight: 140,
        containerWidth: 300,
        containerHeight: 450
    },
    hard: {
        name: '困难',
        grid: 9,  // 3x3
        rows: 3,
        cols: 3,
        pieceWidth: 120,
        pieceHeight: 120,
        containerWidth: 400,
        containerHeight: 400
    }
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initHerbGrid();
    updateProgress();
});

// 初始化中药材网格
function initHerbGrid() {
    const herbGrid = document.getElementById('herbGrid');
    herbGrid.innerHTML = '';
    
    herbsData.forEach(herb => {
        const card = document.createElement('div');
        card.className = 'herb-card';
        if (gameState.completedHerbs.includes(herb.id)) {
            card.classList.add('completed');
        }
        
        card.innerHTML = `
            <div class="herb-icon">${herb.icon}</div>
            <h3>${herb.name}</h3>
            <p class="pinyin">${herb.pinyin}</p>
            <p>${herb.description}</p>
        `;
        
        card.onclick = () => startGame(herb);
        herbGrid.appendChild(card);
    });
}

// 开始游戏 - 显示难度选择
function startGame(herb) {
    gameState.currentHerb = herb;
    document.getElementById('mainMenu').classList.add('hidden');
    document.getElementById('difficultyContent').classList.remove('hidden');
    
    // 显示当前选择的中药材
    document.getElementById('difficultyHerbIcon').textContent = herb.icon;
    document.getElementById('difficultyHerbName').textContent = herb.name;
    
    playSound('start');
}

// 随机选择中药材
function randomSelectHerb() {
    // 禁用按钮，防止重复点击
    const randomBtn = document.querySelector('.random-btn');
    randomBtn.disabled = true;
    randomBtn.style.opacity = '0.6';
    
    // 获取所有中药材卡片
    const herbCards = document.querySelectorAll('.herb-card');
    
    // 播放音效
    playSound('pick');
    
    // 轮转动画参数 - 优化为0.5秒完成
    let currentIndex = 0;
    let speed = 25; // 初始速度（毫秒）- 非常快
    let step = 0;
    const totalSteps = 10; // 只闪10次
    
    // 最终选择的索引
    const finalIndex = Math.floor(Math.random() * herbsData.length);
    
    // 轮转函数
    function highlightNext() {
        // 移除上一个高亮
        herbCards.forEach(card => card.classList.remove('random-highlight'));
        
        // 添加当前高亮
        if (herbCards[currentIndex]) {
            herbCards[currentIndex].classList.add('random-highlight');
            herbCards[currentIndex].scrollIntoView({ 
                behavior: 'smooth', 
                block: 'nearest' 
            });
        }
        
        step++;
        currentIndex = (currentIndex + 1) % herbsData.length;
        
        // 判断是否结束
        if (step >= totalSteps) {
            // 结束动画，直接显示最终结果
            setTimeout(() => {
                herbCards.forEach(card => card.classList.remove('random-highlight'));
                herbCards[finalIndex].classList.add('random-highlight');
                herbCards[finalIndex].scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
                
                // 播放成功音效
                playSound('correct');
                
                // 延迟后跳转（缩短到0.3秒）
                setTimeout(() => {
                    herbCards[finalIndex].classList.remove('random-highlight');
                    startGame(herbsData[finalIndex]);
                    
                    // 恢复按钮
                    randomBtn.disabled = false;
                    randomBtn.style.opacity = '1';
                }, 300);
            }, 50);
        } else {
            // 继续轮转
            setTimeout(highlightNext, speed);
        }
    }
    
    // 开始轮转
    highlightNext();
}

// 从难度选择返回主菜单
function backToMenuFromDifficulty() {
    document.getElementById('difficultyContent').classList.add('hidden');
    document.getElementById('mainMenu').classList.remove('hidden');
}

// 开始游戏（选择难度后）
function startGameWithDifficulty(difficulty) {
    gameState.currentDifficulty = difficulty;
    const config = difficultyConfig[difficulty];
    
    document.getElementById('difficultyContent').classList.add('hidden');
    document.getElementById('gameContent').classList.remove('hidden');
    document.getElementById('currentHerbName').textContent = gameState.currentHerb.name;
    
    // 显示难度
    const difficultyDisplay = document.querySelector('.difficulty-value');
    difficultyDisplay.textContent = config.name;
    
    initPuzzle(gameState.currentHerb, difficulty);
    startTimer();
    playSound('start');
}

// 初始化拼图
function initPuzzle(herb, difficulty) {
    const config = difficultyConfig[difficulty];
    const puzzleContainer = document.getElementById('puzzleContainer');
    const piecesContainer = document.getElementById('piecesContainer');
    
    puzzleContainer.innerHTML = '';
    piecesContainer.innerHTML = '';
    
    // 设置拼图容器的网格类名
    puzzleContainer.className = 'puzzle-container';
    puzzleContainer.classList.add(`grid-${config.grid}`);
    
    // 显示加载提示
    piecesContainer.innerHTML = '<div style="width: 100%; text-align: center; padding: 40px; color: #666;">正在加载拼图...</div>';
    
    // 创建完整图片（异步）
    Promise.resolve(createHerbImage(herb)).then(fullImage => {
        piecesContainer.innerHTML = '';
        
        // 创建拼图槽位
        for (let i = 0; i < config.grid; i++) {
            const slot = document.createElement('div');
            slot.className = 'puzzle-slot';
            slot.dataset.position = i;
            
            // 桌面端拖拽事件
            slot.addEventListener('dragover', handleDragOver);
            slot.addEventListener('drop', handleDrop);
            
            // 移动端触摸事件
            slot.addEventListener('touchend', handleTouchDrop);
            
            puzzleContainer.appendChild(slot);
        }
        
        // 创建拼图碎片（打乱顺序）
        const positions = Array.from({length: config.grid}, (_, i) => i);
        shuffleArray(positions);
        
        positions.forEach((pos, index) => {
            const piece = document.createElement('div');
            piece.className = 'puzzle-piece';
            piece.draggable = true;
            piece.dataset.position = pos;
            
            // 计算这块拼图在原图中的位置
            const row = Math.floor(pos / config.cols);
            const col = pos % config.cols;
            
            // 创建这块拼图的图片
            const pieceCanvas = document.createElement('canvas');
            pieceCanvas.width = config.pieceWidth;
            pieceCanvas.height = config.pieceHeight;
            const ctx = pieceCanvas.getContext('2d');
            
            // 从完整图片中裁剪对应部分
            const sourceWidth = 360 / config.cols;
            const sourceHeight = 360 / config.rows;
            
            ctx.drawImage(
                fullImage,
                col * sourceWidth, row * sourceHeight, sourceWidth, sourceHeight,
                0, 0, config.pieceWidth, config.pieceHeight
            );
            
            // 添加边框效果
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.lineWidth = 2;
            ctx.strokeRect(1, 1, config.pieceWidth - 2, config.pieceHeight - 2);
            
            piece.style.backgroundImage = `url(${pieceCanvas.toDataURL()})`;
            piece.style.backgroundSize = 'cover';
            piece.style.width = config.pieceWidth + 'px';
            piece.style.height = config.pieceHeight + 'px';
            
            // 桌面端拖拽事件
            piece.addEventListener('dragstart', handleDragStart);
            piece.addEventListener('dragend', handleDragEnd);
            
            // 移动端触摸事件
            piece.addEventListener('touchstart', handleTouchStart);
            piece.addEventListener('touchmove', handleTouchMove);
            piece.addEventListener('touchend', handleTouchEnd);
            
            piecesContainer.appendChild(piece);
        });
    });
}

// 创建中药材图片
function createHerbImage(herb) {
    // 如果有真实图片URL，直接加载真实图片
    if (herb.imageUrl) {
        return new Promise((resolve) => {
            const img = new Image();
            // 本地文件不需要 crossOrigin
            // img.crossOrigin = 'anonymous';
            
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = 360;
                canvas.height = 360;
                const ctx = canvas.getContext('2d');
                
                // 绘制图片，填充整个画布
                ctx.drawImage(img, 0, 0, 360, 360);
                
                // 添加半透明遮罩层，让图片更柔和
                ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
                ctx.fillRect(0, 0, 360, 360);
                
                // 添加边框
                ctx.strokeStyle = herb.color;
                ctx.lineWidth = 8;
                ctx.strokeRect(4, 4, 352, 352);
                
                // 在底部添加中药材名称标签
                ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
                ctx.fillRect(0, 300, 360, 60);
                
                ctx.font = 'bold 36px Microsoft YaHei';
                ctx.fillStyle = 'white';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(herb.name, 180, 330);
                
                // 添加小图标
                ctx.font = '40px Arial';
                ctx.fillText(herb.icon, 60, 330);
                ctx.fillText(herb.icon, 300, 330);
                
                resolve(canvas);
            };
            
            img.onerror = (e) => {
                // 如果图片加载失败，使用备用方案
                console.error(`图片加载失败: ${herb.imageUrl}`, e);
                const canvas = document.createElement('canvas');
                canvas.width = 360;
                canvas.height = 360;
                const ctx = canvas.getContext('2d');
                resolve(createFallbackImage(herb, ctx, canvas));
            };
            
            img.src = herb.imageUrl;
        });
    } else {
        // 使用备用方案
        const canvas = document.createElement('canvas');
        canvas.width = 360;
        canvas.height = 360;
        const ctx = canvas.getContext('2d');
        return Promise.resolve(createFallbackImage(herb, ctx, canvas));
    }
}

// 创建备用图片（当真实图片加载失败时）
function createFallbackImage(herb, ctx, canvas) {
    // 绘制渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 360, 360);
    gradient.addColorStop(0, herb.color);
    gradient.addColorStop(1, adjustColor(herb.color, -30));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 360, 360);
    
    // 添加纹理效果
    for (let i = 0; i < 50; i++) {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.1})`;
        ctx.beginPath();
        ctx.arc(
            Math.random() * 360,
            Math.random() * 360,
            Math.random() * 20 + 5,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
    
    // 绘制大图标在中心
    ctx.font = 'bold 180px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillText(herb.icon, 180, 180);
    
    // 在四个角落添加小图标
    ctx.font = 'bold 60px Arial';
    ctx.shadowBlur = 5;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText(herb.icon, 60, 60);
    ctx.fillText(herb.icon, 300, 60);
    ctx.fillText(herb.icon, 60, 300);
    ctx.fillText(herb.icon, 300, 300);
    
    // 添加中药材名称
    ctx.font = 'bold 40px Microsoft YaHei';
    ctx.shadowBlur = 8;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillText(herb.name, 180, 280);
    
    // 添加装饰圆圈
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(180, 180, 150, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.arc(180, 180, 120, 0, Math.PI * 2);
    ctx.stroke();
    
    return canvas;
}

// 拖拽处理
function handleDragStart(e) {
    gameState.draggedPiece = e.target;
    e.target.style.opacity = '0.5';
    playSound('pick');
}

function handleDragEnd(e) {
    e.target.style.opacity = '1';
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    
    const slot = e.currentTarget;
    const piece = gameState.draggedPiece;
    
    if (!slot.classList.contains('filled') && piece) {
        const slotPosition = parseInt(slot.dataset.position);
        const piecePosition = parseInt(piece.dataset.position);
        
        if (slotPosition === piecePosition) {
            // 正确位置
            slot.appendChild(piece);
            slot.classList.add('filled');
            piece.draggable = false;
            piece.style.cursor = 'default';
            piece.style.width = '100%';
            piece.style.height = '100%';
            piece.style.margin = '0';
            playSound('correct');
            
            // 检查是否完成
            checkCompletion();
        } else {
            // 错误位置
            playSound('wrong');
            shakeElement(slot);
        }
    }
}

// 触摸事件处理（iPad/移动端）
let touchState = {
    piece: null,
    clone: null,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0
};

function handleTouchStart(e) {
    e.preventDefault();
    const piece = e.currentTarget;
    
    // 如果已经放置，不允许再移动
    if (piece.parentElement.classList.contains('puzzle-slot')) {
        return;
    }
    
    touchState.piece = piece;
    
    // 创建拖拽的克隆元素
    const clone = piece.cloneNode(true);
    clone.style.position = 'fixed';
    clone.style.zIndex = '10000';
    clone.style.pointerEvents = 'none';
    clone.style.opacity = '0.8';
    clone.style.width = piece.offsetWidth + 'px';
    clone.style.height = piece.offsetHeight + 'px';
    
    const touch = e.touches[0];
    const rect = piece.getBoundingClientRect();
    
    touchState.offsetX = touch.clientX - rect.left;
    touchState.offsetY = touch.clientY - rect.top;
    
    clone.style.left = (touch.clientX - touchState.offsetX) + 'px';
    clone.style.top = (touch.clientY - touchState.offsetY) + 'px';
    
    document.body.appendChild(clone);
    touchState.clone = clone;
    
    // 原始元素变透明
    piece.style.opacity = '0.3';
    
    playSound('pick');
}

function handleTouchMove(e) {
    e.preventDefault();
    
    if (!touchState.clone) return;
    
    const touch = e.touches[0];
    touchState.clone.style.left = (touch.clientX - touchState.offsetX) + 'px';
    touchState.clone.style.top = (touch.clientY - touchState.offsetY) + 'px';
}

function handleTouchEnd(e) {
    e.preventDefault();
    
    if (!touchState.piece || !touchState.clone) return;
    
    const touch = e.changedTouches[0];
    const dropTarget = document.elementFromPoint(touch.clientX, touch.clientY);
    
    // 查找最近的 puzzle-slot
    let slot = dropTarget;
    while (slot && !slot.classList.contains('puzzle-slot')) {
        slot = slot.parentElement;
    }
    
    if (slot && !slot.classList.contains('filled')) {
        const slotPosition = parseInt(slot.dataset.position);
        const piecePosition = parseInt(touchState.piece.dataset.position);
        
        if (slotPosition === piecePosition) {
            // 正确位置
            slot.appendChild(touchState.piece);
            slot.classList.add('filled');
            touchState.piece.draggable = false;
            touchState.piece.style.cursor = 'default';
            touchState.piece.style.width = '100%';
            touchState.piece.style.height = '100%';
            touchState.piece.style.margin = '0';
            touchState.piece.style.opacity = '1';
            playSound('correct');
            
            // 检查是否完成
            checkCompletion();
        } else {
            // 错误位置
            touchState.piece.style.opacity = '1';
            playSound('wrong');
            if (slot) shakeElement(slot);
        }
    } else {
        // 没有放到槽位上，恢复原状
        touchState.piece.style.opacity = '1';
    }
    
    // 清理克隆元素
    if (touchState.clone && touchState.clone.parentElement) {
        touchState.clone.parentElement.removeChild(touchState.clone);
    }
    
    // 重置状态
    touchState = {
        piece: null,
        clone: null,
        startX: 0,
        startY: 0,
        offsetX: 0,
        offsetY: 0
    };
}

function handleTouchDrop(e) {
    // 这个函数用于槽位的touchend事件
    // 实际的放置逻辑在 handleTouchEnd 中处理
}

// 检查完成
function checkCompletion() {
    const slots = document.querySelectorAll('.puzzle-slot');
    const filledSlots = document.querySelectorAll('.puzzle-slot.filled');
    
    if (filledSlots.length === slots.length) {
        stopTimer();
        setTimeout(() => {
            showSuccessModal();
        }, 500);
    }
}

// 显示成功弹窗
function showSuccessModal() {
    const herb = gameState.currentHerb;
    
    // 添加到已完成列表
    if (!gameState.completedHerbs.includes(herb.id)) {
        gameState.completedHerbs.push(herb.id);
        localStorage.setItem('completedHerbs', JSON.stringify(gameState.completedHerbs));
    }
    
    const herbInfo = document.getElementById('herbInfo');
    herbInfo.innerHTML = `
        <h3>${herb.icon} ${herb.name}</h3>
        <p class="pinyin">${herb.pinyin}</p>
        <p><strong>功效：</strong>${herb.effect}</p>
        <p><strong>小知识：</strong>${herb.funFact}</p>
    `;
    
    const animationContainer = document.getElementById('animationContainer');
    animationContainer.textContent = herb.animation;
    
    document.getElementById('successModal').classList.remove('hidden');
    playSound('success');
    updateProgress();
}

// 关闭成功弹窗
function closeSuccessModal() {
    document.getElementById('successModal').classList.add('hidden');
    backToMenu();
}

// 显示提示
function showHint() {
    const herb = gameState.currentHerb;
    const hintImage = document.getElementById('hintImage');
    
    // 使用创建的完整图片作为提示
    Promise.resolve(createHerbImage(herb)).then(fullImage => {
        hintImage.src = fullImage.toDataURL();
        document.getElementById('hintModal').classList.remove('hidden');
        playSound('hint');
    });
}

// 关闭提示
function closeHint() {
    document.getElementById('hintModal').classList.add('hidden');
}

// 显示知识库
function showKnowledge() {
    document.getElementById('mainMenu').classList.add('hidden');
    document.getElementById('knowledgeContent').classList.remove('hidden');
    
    const knowledgeGrid = document.getElementById('knowledgeGrid');
    knowledgeGrid.innerHTML = '';
    
    herbsData.forEach(herb => {
        const card = document.createElement('div');
        card.className = 'knowledge-card';
        
        const isCompleted = gameState.completedHerbs.includes(herb.id);
        if (!isCompleted) {
            card.classList.add('locked');
        }
        
        card.innerHTML = `
            <div class="knowledge-card-header">
                <div class="knowledge-card-icon">${herb.icon}</div>
                <div class="knowledge-card-title">
                    <h3>${herb.name}</h3>
                    <p class="pinyin">${herb.pinyin}</p>
                </div>
            </div>
            <div class="knowledge-card-content">
                ${isCompleted ? `
                    <p><strong>功效：</strong>${herb.effect}</p>
                    <p><strong>小知识：</strong>${herb.funFact}</p>
                ` : `
                    <p>🔒 完成拼图后解锁</p>
                `}
            </div>
        `;
        
        knowledgeGrid.appendChild(card);
    });
}

// 返回主菜单
function backToMenu() {
    document.getElementById('gameContent').classList.add('hidden');
    document.getElementById('knowledgeContent').classList.add('hidden');
    document.getElementById('difficultyContent').classList.add('hidden');
    document.getElementById('mainMenu').classList.remove('hidden');
    
    stopTimer();
    initHerbGrid();
}

// 计时器
function startTimer() {
    gameState.startTime = Date.now();
    gameState.timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
    const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const seconds = (elapsed % 60).toString().padStart(2, '0');
    document.getElementById('timer').textContent = `${minutes}:${seconds}`;
}

function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

// 更新进度
function updateProgress() {
    document.getElementById('completedCount').textContent = gameState.completedHerbs.length;
    
    // 更新徽章（21种中药材）
    const badgeText = document.querySelector('.badge-text');
    if (gameState.completedHerbs.length === 0) {
        badgeText.textContent = '小小中医药博士';
    } else if (gameState.completedHerbs.length < 5) {
        badgeText.textContent = '中医药小学徒';
    } else if (gameState.completedHerbs.length < 10) {
        badgeText.textContent = '中医药小能手';
    } else if (gameState.completedHerbs.length < 15) {
        badgeText.textContent = '中医药小专家';
    } else if (gameState.completedHerbs.length < 21) {
        badgeText.textContent = '中医药大师';
    } else {
        badgeText.textContent = '中医药小博士 ⭐⭐⭐';
    }
}

// 工具函数
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function adjustColor(color, amount) {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function shakeElement(element) {
    element.style.animation = 'none';
    setTimeout(() => {
        element.style.animation = 'shake 0.5s';
    }, 10);
}

// 音效（使用Web Audio API模拟）
function playSound(type) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
        case 'start':
            oscillator.frequency.value = 523.25; // C5
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
            break;
        case 'correct':
            oscillator.frequency.value = 659.25; // E5
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
            break;
        case 'wrong':
            oscillator.frequency.value = 220; // A3
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
            break;
        case 'success':
            // 播放一段旋律
            const notes = [523.25, 587.33, 659.25, 783.99];
            notes.forEach((freq, i) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.3, audioContext.currentTime + i * 0.15);
                gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.15 + 0.3);
                osc.start(audioContext.currentTime + i * 0.15);
                osc.stop(audioContext.currentTime + i * 0.15 + 0.3);
            });
            break;
        case 'pick':
            oscillator.frequency.value = 440; // A4
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
        case 'hint':
            oscillator.frequency.value = 392; // G4
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.4);
            break;
    }
}

// 添加shake动画
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
