// 中药材数据库
const herbsData = [
    {
        id: 1,
        name: '枸杞',
        pinyin: 'gǒu qǐ',
        icon: '🔴',
        color: '#FF6B6B',
        description: '明目养肝的小红果',
        effect: '枸杞可以保护眼睛，让我们的眼睛更明亮！还能让身体更健康哦～',
        funFact: '枸杞是宁夏的特产，小小的红果子营养可丰富啦！',
        animation: '👀✨',
        imageUrl: 'images/gouqi.jpg'
    },
    {
        id: 2,
        name: '菊花',
        pinyin: 'jú huā',
        icon: '🌼',
        color: '#FFD93D',
        description: '清热降火的小黄花',
        effect: '菊花茶可以帮助我们清热降火，夏天喝特别舒服！',
        funFact: '菊花不仅可以泡茶，还可以做成美丽的花茶呢！',
        animation: '🌸💧',
        imageUrl: 'images/juhua.jpg'
    },
    {
        id: 3,
        name: '金银花',
        pinyin: 'jīn yín huā',
        icon: '🌺',
        color: '#95E1D3',
        description: '清热解毒的双色花',
        effect: '金银花可以帮助我们预防感冒，是天然的保护伞！',
        funFact: '金银花刚开是白色的，后来变成金黄色，所以叫金银花！',
        animation: '🛡️🌿',
        imageUrl: 'images/jinyinhua.jpg'
    },
    {
        id: 4,
        name: '陈皮',
        pinyin: 'chén pí',
        icon: '🍊',
        color: '#FFA500',
        description: '健脾开胃的橘子皮',
        effect: '陈皮可以帮助消化，吃饭不香的时候可以用它哦！',
        funFact: '陈皮是晒干的橘子皮，放得越久越好，就像陈年老酒！',
        animation: '🍽️😋',
        imageUrl: 'images/chenpi.jpg'
    },
    {
        id: 5,
        name: '甘草',
        pinyin: 'gān cǎo',
        icon: '🌱',
        color: '#8BC34A',
        description: '调和百药的甜草根',
        effect: '甘草味道甜甜的，可以让其他中药更好喝，还能止咳！',
        funFact: '甘草被称为"中药之王"，很多中药方子里都有它！',
        animation: '👑🌿',
        imageUrl: 'images/gancao.jpg'
    },
    {
        id: 6,
        name: '红枣',
        pinyin: 'hóng zǎo',
        icon: '🫘',
        color: '#C44569',
        description: '补血养颜的红果果',
        effect: '红枣可以补充营养，让我们的脸色红润有光泽！',
        funFact: '每天吃三颗枣，一辈子不显老！红枣是天然的营养品！',
        animation: '❤️💪',
        imageUrl: 'images/hongzao.jpg'
    },
    {
        id: 7,
        name: '人参',
        pinyin: 'rén shēn',
        icon: '🌿',
        color: '#D4A574',
        description: '大补元气的百草之王',
        effect: '人参可以增强体力，让我们精神饱满，充满活力！',
        funFact: '人参生长很慢，要长很多年才能用，所以特别珍贵！',
        animation: '💪⚡',
        imageUrl: 'images/renshen.jpg'
    },
    {
        id: 8,
        name: '当归',
        pinyin: 'dāng guī',
        icon: '🌾',
        color: '#B8956A',
        description: '补血活血的女性之友',
        effect: '当归可以补血养血，让我们的血液更健康！',
        funFact: '当归的名字很有意思，意思是"应当归来"，寓意很美好！',
        animation: '💝🩸',
        imageUrl: 'images/danggui.jpg'
    },
    {
        id: 9,
        name: '黄芪',
        pinyin: 'huáng qí',
        icon: '🟡',
        color: '#E8C547',
        description: '补气固表的防护卫士',
        effect: '黄芪可以增强免疫力，帮助我们少生病！',
        funFact: '黄芪是补气的好药材，经常被用来煲汤喝！',
        animation: '🛡️💪',
        imageUrl: 'images/huangqi.jpg'
    },
    {
        id: 10,
        name: '山楂',
        pinyin: 'shān zhā',
        icon: '🔴',
        color: '#E74C3C',
        description: '消食化积的酸甜果',
        effect: '山楂可以帮助消化，吃多了不舒服时可以吃点山楂！',
        funFact: '山楂做成的冰糖葫芦又好吃又能帮助消化！',
        animation: '🍽️😊',
        imageUrl: 'images/shanzha.jpg'
    },
    {
        id: 11,
        name: '薏米',
        pinyin: 'yì mǐ',
        icon: '⚪',
        color: '#F5E6D3',
        description: '健脾祛湿的白色小粒',
        effect: '薏米可以去除身体里的湿气，让我们更轻松！',
        funFact: '薏米煮粥特别好吃，还能让皮肤变得更好！',
        animation: '💧✨',
        imageUrl: 'images/yimi.jpg'
    },
    {
        id: 12,
        name: '莲子',
        pinyin: 'lián zǐ',
        icon: '🟢',
        color: '#A8D5BA',
        description: '养心安神的莲花种子',
        effect: '莲子可以帮助我们睡得更香，让心情更平静！',
        funFact: '莲子是荷花的种子，长在美丽的莲蓬里！',
        animation: '😴💤',
        imageUrl: 'images/lianzi.jpg'
    },
    {
        id: 13,
        name: '百合',
        pinyin: 'bǎi hé',
        icon: '🤍',
        color: '#F8F4E6',
        description: '润肺止咳的白色花瓣',
        effect: '百合可以润肺止咳，嗓子不舒服时很有用！',
        funFact: '百合花很漂亮，百合的根茎也是很好的药材！',
        animation: '🫁💨',
        imageUrl: 'images/baihe.jpg'
    },
    {
        id: 14,
        name: '桂圆',
        pinyin: 'guì yuán',
        icon: '🟤',
        color: '#8B4513',
        description: '补血安神的龙眼干',
        effect: '桂圆可以补血养心，让我们睡得更好！',
        funFact: '桂圆就是龙眼晒干后的样子，甜甜的很好吃！',
        animation: '😴❤️',
        imageUrl: 'images/guiyuan.jpg'
    },
    {
        id: 15,
        name: '茯苓',
        pinyin: 'fú líng',
        icon: '⚪',
        color: '#E8DCC4',
        description: '健脾利水的松树宝贝',
        effect: '茯苓可以健脾胃，帮助身体排出多余的水分！',
        funFact: '茯苓长在松树根下，是一种很神奇的菌类！',
        animation: '🌲💧',
        imageUrl: 'images/fuling.jpg'
    },
    {
        id: 16,
        name: '山药',
        pinyin: 'shān yào',
        icon: '🟫',
        color: '#C9A88A',
        description: '补脾养胃的山中之药',
        effect: '山药可以健脾胃，帮助我们更好地吸收营养！',
        funFact: '山药既是药材也是食材，可以炒菜也可以煮粥！',
        animation: '🍽️💪',
        imageUrl: 'images/shanyao.jpg'
    },
    {
        id: 17,
        name: '薄荷',
        pinyin: 'bò he',
        icon: '🌿',
        color: '#98D8C8',
        description: '清凉解暑的绿色小叶',
        effect: '薄荷可以清热解暑，让我们感觉凉爽舒服！',
        funFact: '薄荷的味道很特别，牙膏和口香糖里常常有薄荷味！',
        animation: '❄️😌',
        imageUrl: 'images/bohe.jpg'
    },
    {
        id: 18,
        name: '玫瑰花',
        pinyin: 'méi guī huā',
        icon: '🌹',
        color: '#E91E63',
        description: '疏肝解郁的美丽花朵',
        effect: '玫瑰花可以让心情变好，还能让皮肤更漂亮！',
        funFact: '玫瑰花不仅好看，泡茶喝还有淡淡的香味！',
        animation: '😊🌸',
        imageUrl: 'images/meiguihua.jpg'
    },
    {
        id: 19,
        name: '桑葚',
        pinyin: 'sāng shèn',
        icon: '🫐',
        color: '#4A148C',
        description: '滋阴补血的紫黑果',
        effect: '桑葚可以补血养肝，让头发更乌黑！',
        funFact: '桑葚是桑树的果实，小时候很多人爬树摘桑葚吃！',
        animation: '💜💪',
        imageUrl: 'images/sangshen.jpg'
    },
    {
        id: 20,
        name: '罗汉果',
        pinyin: 'luó hàn guǒ',
        icon: '🟤',
        color: '#8D6E63',
        description: '清肺止咳的神仙果',
        effect: '罗汉果可以润肺止咳，嗓子疼的时候喝很舒服！',
        funFact: '罗汉果特别甜，但是不会让人发胖，是天然的甜味剂！',
        animation: '🫁✨',
        imageUrl: 'images/luohanguo.jpg'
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
    
    // 轮转动画参数
    let currentIndex = 0;
    let speed = 100; // 初始速度（毫秒）
    let rounds = 0; // 轮转圈数
    const maxRounds = 3; // 最多转3圈
    const totalSteps = herbsData.length * maxRounds; // 总步数
    let step = 0;
    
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
        
        // 播放轻微音效
        if (step % 3 === 0) {
            playSound('pick');
        }
        
        step++;
        currentIndex = (currentIndex + 1) % herbsData.length;
        
        // 如果完成了一圈
        if (currentIndex === 0) {
            rounds++;
        }
        
        // 逐渐减速
        if (rounds >= maxRounds - 1) {
            speed += 50; // 最后一圈明显减速
        } else if (rounds >= maxRounds - 2) {
            speed += 20; // 倒数第二圈开始减速
        }
        
        // 判断是否结束
        if (rounds >= maxRounds && currentIndex === finalIndex) {
            // 结束动画
            setTimeout(() => {
                herbCards.forEach(card => card.classList.remove('random-highlight'));
                herbCards[finalIndex].classList.add('random-highlight');
                
                // 播放成功音效
                playSound('correct');
                
                // 延迟后跳转
                setTimeout(() => {
                    herbCards[finalIndex].classList.remove('random-highlight');
                    startGame(herbsData[finalIndex]);
                    
                    // 恢复按钮
                    randomBtn.disabled = false;
                    randomBtn.style.opacity = '1';
                }, 800);
            }, 200);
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
            
            // 添加位置编号（可选，帮助小朋友）
            const numberHint = document.createElement('div');
            numberHint.style.cssText = `
                position: absolute;
                top: 5px;
                right: 5px;
                background: rgba(0, 0, 0, 0.6);
                color: white;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
            `;
            numberHint.textContent = pos + 1;
            piece.appendChild(numberHint);
            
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
    
    // 更新徽章
    const badgeText = document.querySelector('.badge-text');
    if (gameState.completedHerbs.length === 0) {
        badgeText.textContent = '小小中医药博士';
    } else if (gameState.completedHerbs.length < 5) {
        badgeText.textContent = '中医药小学徒';
    } else if (gameState.completedHerbs.length < 10) {
        badgeText.textContent = '中医药小能手';
    } else if (gameState.completedHerbs.length < 15) {
        badgeText.textContent = '中医药小专家';
    } else if (gameState.completedHerbs.length < 20) {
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
