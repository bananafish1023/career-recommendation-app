// 应用状态
const appState = {
    currentScreen: 'welcome',
    currentQuestionIndex: 0,
    answers: [],
    questions: [],
    recommendations: []
};

// DOM元素
const screens = {
    welcome: document.getElementById('welcome-screen'),
    questions: document.getElementById('questions-screen'),
    results: document.getElementById('results-screen'),
    loading: document.getElementById('loading-screen')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    submitBtn: document.getElementById('submit-btn'),
    restartBtn: document.getElementById('restart-btn'),
    shareBtn: document.getElementById('share-btn'),
    progressFill: document.getElementById('progress-fill'),
    currentQuestion: document.getElementById('current-question'),
    totalQuestions: document.getElementById('total-questions'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    recommendationsContainer: document.getElementById('recommendations-container'),
    answersSummary: document.getElementById('answers-summary')
};

// 初始化应用
async function initApp() {
    // 加载问题
    try {
        const response = await fetch('/api/questions');
        appState.questions = await response.json();
        elements.totalQuestions.textContent = appState.questions.length;
    } catch (error) {
        console.error('加载问题失败:', error);
        alert('无法加载问题，请刷新页面重试');
    }
    
    // 事件监听
    elements.startBtn.addEventListener('click', startTest);
    elements.prevBtn.addEventListener('click', prevQuestion);
    elements.nextBtn.addEventListener('click', nextQuestion);
    elements.submitBtn.addEventListener('click', submitTest);
    elements.restartBtn.addEventListener('click', restartTest);
    elements.shareBtn.addEventListener('click', shareResults);
    
    // 初始化显示欢迎页面
    showScreen('welcome');
}

// 显示指定屏幕
function showScreen(screenName) {
    // 隐藏所有屏幕
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // 显示目标屏幕
    screens[screenName].classList.add('active');
    appState.currentScreen = screenName;
    
    // 根据屏幕更新UI
    if (screenName === 'questions') {
        updateQuestionDisplay();
    } else if (screenName === 'results') {
        displayResults();
    }
}

// 开始测试
function startTest() {
    appState.currentQuestionIndex = 0;
    appState.answers = [];
    showScreen('questions');
}

// 更新问题显示
function updateQuestionDisplay() {
    const question = appState.questions[appState.currentQuestionIndex];
    
    if (!question) return;
    
    // 更新进度
    const progress = ((appState.currentQuestionIndex + 1) / appState.questions.length) * 100;
    elements.progressFill.style.width = `${progress}%`;
    elements.currentQuestion.textContent = appState.currentQuestionIndex + 1;
    
    // 更新问题文本
    elements.questionText.textContent = question.text;
    
    // 清空选项容器
    elements.optionsContainer.innerHTML = '';
    
    // 添加选项
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        if (appState.answers[appState.currentQuestionIndex] === option.value) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            <input type="radio" name="answer" id="option-${index}" value="${option.value}" 
                   ${appState.answers[appState.currentQuestionIndex] === option.value ? 'checked' : ''}>
            <label for="option-${index}">${option.text}</label>
        `;
        
        optionElement.addEventListener('click', () => selectOption(option.value));
        elements.optionsContainer.appendChild(optionElement);
    });
    
    // 更新导航按钮状态
    elements.prevBtn.style.display = appState.currentQuestionIndex === 0 ? 'none' : 'flex';
    elements.nextBtn.style.display = appState.currentQuestionIndex === appState.questions.length - 1 ? 'none' : 'flex';
    elements.submitBtn.style.display = appState.currentQuestionIndex === appState.questions.length - 1 ? 'flex' : 'none';
}

// 选择选项
function selectOption(value) {
    appState.answers[appState.currentQuestionIndex] = value;
    
    // 更新UI显示选中状态
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        const input = option.querySelector('input');
        if (input.value === value) {
            option.classList.add('selected');
            input.checked = true;
        } else {
            option.classList.remove('selected');
            input.checked = false;
        }
    });
}

// 上一题
function prevQuestion() {
    if (appState.currentQuestionIndex > 0) {
        appState.currentQuestionIndex--;
        updateQuestionDisplay();
    }
}

// 下一题
function nextQuestion() {
    if (appState.answers[appState.currentQuestionIndex] === undefined) {
        alert('请选择答案后再继续');
        return;
    }
    
    if (appState.currentQuestionIndex < appState.questions.length - 1) {
        appState.currentQuestionIndex++;
        updateQuestionDisplay();
    }
}

// 提交测试
async function submitTest() {
    // 检查是否已回答所有问题
    if (appState.answers.length !== appState.questions.length) {
        alert('请回答所有问题后再提交');
        return;
    }
    
    // 显示加载屏幕
    showScreen('loading');
    
    try {
        // 发送答案到服务器
        const response = await fetch('/api/recommend', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                answers: appState.answers
            })
        });
        
        if (!response.ok) {
            throw new Error('服务器响应错误');
        }
        
        const data = await response.json();
        appState.recommendations = data.recommendations;
        
        // 显示结果
        showScreen('results');
    } catch (error) {
        console.error('提交测试失败:', error);
        alert('无法获取推荐结果，请稍后重试');
        showScreen('questions');
    }
}

// 显示结果
function displayResults() {
    // 清空容器
    elements.recommendationsContainer.innerHTML = '';
    elements.answersSummary.innerHTML = '';
    
    // 显示推荐职业
    appState.recommendations.forEach((career, index) => {
        const careerCard = document.createElement('div');
        careerCard.className = `career-card top-${index + 1}`;
        
        careerCard.innerHTML = `
            <div class="card-header">
                <h3>${career.name}</h3>
                <div class="match-score">匹配度: ${career.matchScore}%</div>
                <div class="salary-info"><i class="fas fa-money-bill-wave"></i> ${career.salary}</div>
            </div>
            <div class="card-body">
                <p>${career.description}</p>
                
                <div class="skills-section">
                    <h4><i class="fas fa-tools"></i> 所需技能</h4>
                    <div class="skills-list">
                        ${career.skills ? career.skills.map(skill => `<span class="skill">${skill}</span>`).join('') : '暂无技能信息'}
                    </div>
                </div>
                
                <div class="card-tags">
                    <h4><i class="fas fa-tags"></i> 职业标签</h4>
                    ${career.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                
                <div class="card-details">
                    <div class="detail-item">
                        <h4><i class="fas fa-user-check"></i> 适合人群</h4>
                        <p>${career.suitability}</p>
                    </div>
                    
                    <div class="detail-item">
                        <h4><i class="fas fa-chart-line"></i> 发展前景</h4>
                        <p>${career.prospects}</p>
                    </div>
                </div>
            </div>
        `;
        
        elements.recommendationsContainer.appendChild(careerCard);
    });
    
    // 显示回答摘要
    appState.questions.forEach((question, index) => {
        const answerItem = document.createElement('div');
        answerItem.className = 'answer-item';
        
        const userAnswer = appState.answers[index];
        const answerText = question.options.find(opt => opt.value === userAnswer)?.text || '未回答';
        
        answerItem.innerHTML = `
            <div>
                <div class="answer-question">${index + 1}. ${question.text}</div>
                <div class="answer-answer">您的选择: ${answerText}</div>
            </div>
        `;
        
        elements.answersSummary.appendChild(answerItem);
    });
}

// 重新测试
function restartTest() {
    appState.currentQuestionIndex = 0;
    appState.answers = [];
    showScreen('welcome');
}

// 分享结果
function shareResults() {
    const topCareer = appState.recommendations[0];
    const shareText = `我的职业规划推荐结果：\n🥇 最匹配职业：${topCareer.name}（匹配度${topCareer.matchScore}%）\n\n查看完整推荐：${window.location.href}`;
    
    if (navigator.share) {
        navigator.share({
            title: '我的职业规划推荐',
            text: shareText,
            url: window.location.href
        });
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareText)
            .then(() => alert('结果已复制到剪贴板！'))
            .catch(err => console.error('复制失败:', err));
    } else {
        alert(shareText);
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', initApp);