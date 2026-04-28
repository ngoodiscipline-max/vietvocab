// 越南语背单词应用 - 应用逻辑
// 基于艾宾浩斯遗忘曲线的间隔重复复习系统

// 状态管理
let state = {
  currentPage: 'learn',
  currentWord: null,
  words: [],
  learnedWords: new Map(), // Map: vi -> {date, correctCount, nextReview, zh}
  notebook: new Map(), // Map: vi -> {date, correctCount, nextReview, zh, addedDate}
  todayWords: [],
  todayCount: 0,
  lastStudyDate: null,
  dailyNewWords: 999,  // 无上限
  dailyReviewWords: 20,
  settings: {
    soundEnabled: true,
    vibrationEnabled: true
  }
};

// 初始化应用
function init() {
  try {
    loadFromStorage();
    checkDailyReset();
    bindEvents();
    initAudio();
    showPage('learn');
    updateDailyProgress();
    if (getWordsForReview().length > 0) {
      showReminder();
    }
  } catch (e) {
    console.error('Init error:', e);
    document.getElementById('vocabVi').textContent = 'Error: ' + e.message;
  }
}

// 初始化音频上下文
let audioContext = null;
function initAudio() {
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    console.log('Web Audio API not supported');
  }

  // 用户首次交互时激活音频
  document.addEventListener('click', function initOnClick() {
    if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume();
    }
  }, { once: true });
}

// 确保音频上下文可用
function ensureAudioContext() {
  if (audioContext && audioContext.state === 'suspended') {
    audioContext.resume();
  }
}

// 播放音效
function playSound(type) {
  if (!state.settings.soundEnabled || !audioContext) return;

  try {
    ensureAudioContext();

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (type === 'know') {
      // 上升音调 - 正确
      oscillator.frequency.setValueAtTime(523, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(659, audioContext.currentTime + 0.08);
      oscillator.frequency.setValueAtTime(784, audioContext.currentTime + 0.16);
      gainNode.gain.setValueAtTime(0.25, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } else if (type === 'dontKnow') {
      // 下降音调 - 错误
      oscillator.frequency.setValueAtTime(392, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(294, audioContext.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.25, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.25);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.25);
    } else if (type === 'click') {
      // 点击音
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.04);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.04);
    }
  } catch (e) {
    console.log('Audio playback error:', e);
  }
}

// 从localStorage加载数据
function loadFromStorage() {
  try {
    const saved = localStorage.getItem('vietVocabState');
    if (saved) {
      const data = JSON.parse(saved);
      // 安全地恢复 Map，处理可能损坏的数据
      if (Array.isArray(data.learnedWords)) {
        state.learnedWords = new Map(data.learnedWords.filter(
          entry => Array.isArray(entry) && entry.length === 2
        ));
      }
      if (Array.isArray(data.notebook)) {
        state.notebook = new Map(data.notebook.filter(
          entry => Array.isArray(entry) && entry.length === 2
        ));
      }
      state.todayWords = Array.isArray(data.todayWords) ? data.todayWords : [];
      state.todayCount = data.todayCount || 0;
      state.lastStudyDate = data.lastStudyDate;
      state.dailyNewWords = data.dailyNewWords || 10;
      state.dailyReviewWords = data.dailyReviewWords || 20;
      state.settings = data.settings || { soundEnabled: true, vibrationEnabled: true };
    }
  } catch (e) {
    console.warn('Failed to load from storage, starting fresh:', e);
    // 清除损坏的数据
    localStorage.removeItem('vietVocabState');
  }

  state.words = [...VIETNAMESE_VOCAB];
}

// 保存到localStorage
function saveToStorage() {
  try {
    const data = {
      learnedWords: Array.from(state.learnedWords.entries()),
      notebook: Array.from(state.notebook.entries()),
      todayWords: state.todayWords,
      todayCount: state.todayCount,
      lastStudyDate: state.lastStudyDate,
      dailyNewWords: state.dailyNewWords,
      dailyReviewWords: state.dailyReviewWords,
      settings: state.settings
    };
    localStorage.setItem('vietVocabState', JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save to storage:', e);
  }
}

// 检查是否需要每日重置
function checkDailyReset() {
  const today = new Date().toDateString();
  if (state.lastStudyDate !== today) {
    state.todayCount = 0;
    state.todayWords = [];
    state.lastStudyDate = today;
    saveToStorage();
  }
}

// 计算下次复习时间（基于艾宾浩斯遗忘曲线）
function calculateNextReview(wordData, correct) {
  const baseInterval = 1;
  let interval;

  if (correct) {
    if (!wordData.correctCount || wordData.correctCount === 0) {
      interval = 1;
    } else {
      interval = Math.min(Math.pow(2, wordData.correctCount) * baseInterval, 30);
    }
  } else {
    interval = 1;
  }

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    correctCount: correct ? (wordData.correctCount || 0) + 1 : 0,
    nextReview: nextReview.toISOString(),
    lastReview: new Date().toISOString()
  };
}

// 获取需要复习的单词
function getWordsForReview() {
  const now = new Date();
  const reviewWords = [];

  for (const [vi, data] of state.notebook.entries()) {
    const nextReview = new Date(data.nextReview);
    if (nextReview <= now) {
      reviewWords.push(vi);
    }
  }

  return reviewWords;
}

// 获取下一个要学习的单词
function getNextWord() {
  const reviewWords = getWordsForReview();
  const todayReviewCount = state.todayWords.filter(w => !w.isNew).length;

  // 复习到期单词（严格按额度）
  if (reviewWords.length > 0 && todayReviewCount < state.dailyReviewWords) {
    const vi = reviewWords[Math.floor(Math.random() * reviewWords.length)];
    return state.words.find(w => w.vi === vi);
  }

  // 学习新单词（无上限）
  const availableWords = state.words.filter(w =>
    !state.learnedWords.has(w.vi) &&
    !state.notebook.has(w.vi) &&
    !state.todayWords.some(tw => tw.vi === w.vi)
  );

  if (availableWords.length > 0) {
    const index = Math.floor(Math.random() * availableWords.length);
    return availableWords[index];
  }

  // 今日任务完成，不再返回单词
  return null;
}

// 更新每日进度显示
function updateDailyProgress() {
  const newCount = state.todayWords.filter(w => w.isNew).length;
  const reviewCount = state.todayWords.filter(w => !w.isNew).length;

  document.getElementById('newWordsProgress').textContent = newCount;
  document.getElementById('reviewProgress').textContent = `${reviewCount}/${state.dailyReviewWords}`;

  const reviewProgress = Math.min(reviewCount / state.dailyReviewWords, 1);
  document.getElementById('dailyProgressFill').style.width = (reviewProgress * 100) + '%';
}

// 显示每日复习提醒
function showReminder() {
  const dueCount = getWordsForReview().length;
  if (dueCount > 0) {
    const reminder = document.getElementById('reminder');
    if (reminder) {
      reminder.classList.remove('hidden');
      document.getElementById('reviewCount').textContent = dueCount;
    }
  }
}

// 绑定事件
function bindEvents() {
  // 导航点击
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const page = item.dataset.page;
      showPage(page);
    });
  });

  // 卡片点击翻转
  document.getElementById('vocabCard').addEventListener('click', () => {
    flipCard();
  });

  // 单词发音按钮 - 使用立即播放
  document.getElementById('soundBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    playVietnameseNow(state.currentWord?.vi);
  });

  // 例句发音按钮
  document.getElementById('exampleSoundBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    playVietnameseNow(state.currentWord?.example);
  });

  // 认识/不认识按钮
  document.getElementById('knowBtn').addEventListener('click', () => {
    if (state.settings.soundEnabled) playSound('know');
    markWord(true);
    if (navigator.vibrate && state.settings.vibrationEnabled) navigator.vibrate(30);
  });
  document.getElementById('dontKnowBtn').addEventListener('click', () => {
    if (state.settings.soundEnabled) playSound('dontKnow');
    markWord(false);
    if (navigator.vibrate && state.settings.vibrationEnabled) navigator.vibrate([50, 30, 50]);
  });

  // 下一个按钮
  document.getElementById('nextBtn').addEventListener('click', goToNextWord);

  // 开始复习按钮
  document.getElementById('startReviewBtn').addEventListener('click', startReview);

  // 生词删除按钮
  document.getElementById('notebookList').addEventListener('click', (e) => {
    if (e.target.classList.contains('word-remove')) {
      const vi = e.target.dataset.vi;
      removeFromNotebook(vi, e);
    } else if (e.target.classList.contains('word-item') || e.target.closest('.word-item')) {
      const item = e.target.closest('.word-item');
      const vi = item.querySelector('.word-remove')?.dataset?.vi;
      if (vi && !e.target.classList.contains('word-remove')) {
        showWordDetail(vi);
      }
    }
  });

  // 模态框事件
  document.getElementById('closeModalBtn').addEventListener('click', closeWordDetail);
  document.getElementById('modalSoundBtn').addEventListener('click', () => {
    playVietnameseNow(state.currentWord?.vi);
  });
  document.getElementById('modalNextFromDetail').addEventListener('click', () => {
    closeWordDetail();
    goToNextWord();
  });

  // 设置页面 - 每日目标调整
  document.querySelectorAll('.setting-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      const isPlus = btn.classList.contains('plus');

      if (target === 'dailyNewWords') {
        state.dailyNewWords = Math.max(1, Math.min(50, state.dailyNewWords + (isPlus ? 1 : -1)));
        document.getElementById('dailyNewWordsValue').textContent = state.dailyNewWords;
      } else if (target === 'dailyReviewWords') {
        state.dailyReviewWords = Math.max(1, Math.min(50, state.dailyReviewWords + (isPlus ? 5 : -5)));
        document.getElementById('dailyReviewWordsValue').textContent = state.dailyReviewWords;
      }

      saveToStorage();
      updateDailyProgress();
    });
  });

  // 音效开关
  document.getElementById('soundToggle').addEventListener('change', (e) => {
    state.settings.soundEnabled = e.target.checked;
    saveToStorage();
  });

  // 振动开关
  document.getElementById('vibrationToggle').addEventListener('change', (e) => {
    state.settings.vibrationEnabled = e.target.checked;
    saveToStorage();
  });

  // 重置进度按钮
  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('确定要重置所有学习进度吗？这将清除所有已学单词和生词本。')) {
      localStorage.removeItem('vietVocabState');
      location.reload();
    }
  });

  // 刷新应用按钮
  document.getElementById('refreshBtn').addEventListener('click', () => {
    location.reload();
  });

  // 导航栏刷新按钮
  document.getElementById('navRefreshBtn').addEventListener('click', () => {
    location.reload();
  });

  // 加载设置值
  document.getElementById('dailyNewWordsValue').textContent = '无上限';
  document.getElementById('dailyReviewWordsValue').textContent = state.dailyReviewWords;
  document.getElementById('soundToggle').checked = state.settings.soundEnabled;
  document.getElementById('vibrationToggle').checked = state.settings.vibrationEnabled;
}

// 立即播放越南语发音（无延迟）
function playVietnameseNow(text) {
  if (!text || !('speechSynthesis' in window)) return;

  try {
    // 立即取消之前的发音
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    speechSynthesis.speak(utterance);
  } catch (e) {
    console.log('Speech synthesis error:', e);
  }
}

// 显示页面
function showPage(page) {
  state.currentPage = page;

  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });

  document.querySelectorAll('.page').forEach(p => {
    p.classList.toggle('active', p.id === page + 'Page');
  });

  if (page === 'learn') {
    updateLearnPage();
    updateDailyProgress();
  } else if (page === 'notebook') {
    updateNotebookPage();
  } else if (page === 'stats') {
    updateStatsPage();
  } else if (page === 'settings') {
    updateSettingsPage();
  }
}

// 更新学习页面
function updateLearnPage() {
  document.getElementById('vocabCard').classList.remove('flipped');

  // 重置例句中文（初始不显示）
  const exampleZh = document.getElementById('exampleZh');
  exampleZh.style.opacity = '0.5';
  exampleZh.textContent = '点击认识/不认识后显示释义';

  const word = getNextWord();

  if (word) {
    state.currentWord = word;

    document.getElementById('vocabVi').textContent = word.vi;

    // 更新词源显示
    updateEtymologyDisplay(word);

    document.getElementById('vocabZh').textContent = word.zh;

    const exampleArea = document.getElementById('exampleArea');
    if (word.example) {
      exampleArea.classList.remove('hidden');
      // 将例句中的每个单词设置为可点击
      const exampleVi = document.getElementById('exampleVi');
      const words = word.example.split(/\s+/);
      exampleVi.innerHTML = words.map(w => `<span class="clickable-word" data-word="${w}">${w}</span>`).join(' ');
      // 绑定点击事件
      exampleVi.querySelectorAll('.clickable-word').forEach(span => {
        span.addEventListener('click', (e) => {
          e.stopPropagation();
          const wordText = span.dataset.word.toLowerCase();
          const targetWord = state.words.find(w => w.vi === wordText);
          if (targetWord) {
            state.currentWord = targetWord;
            showWordDetail(targetWord.vi);
          } else {
            lookupOnlineWord(wordText);
          }
        });
      });
    } else {
      exampleArea.classList.add('hidden');
    }

    document.getElementById('soundBtn').style.display = 'flex';

    // 预加载语音（延迟一下避免与翻页动画冲突）
    setTimeout(() => {
      if (state.currentWord?.vi === word.vi) {
        playVietnameseNow(word.vi);
      }
    }, 100);
  } else {
    showCompletion();
  }
}

// 更新词源显示
function updateEtymologyDisplay(word) {
  const originTag = document.getElementById('originTag');
  const chineseChar = document.getElementById('chineseChar');
  const etymologyArea = document.getElementById('etymologyArea');
  const etymologyText = document.getElementById('etymologyText');

  if (word.originLabel) {
    originTag.textContent = word.originLabel;
    originTag.className = 'origin-tag';

    if (word.origin === '汉越词') {
      originTag.classList.add('han');
    } else if (word.origin === '固有词') {
      originTag.classList.add('native');
    } else if (word.origin === '外来词') {
      originTag.classList.add('foreign');
    }

    if (word.chinese) {
      chineseChar.textContent = word.chinese;
      chineseChar.style.display = 'inline-block';
    } else {
      chineseChar.style.display = 'none';
    }

    if (word.originDetail) {
      etymologyArea.classList.remove('hidden');
      etymologyText.textContent = word.originDetail;
    } else {
      etymologyArea.classList.add('hidden');
    }
  } else {
    originTag.textContent = word.origin || '';
    originTag.className = 'origin-tag';
    chineseChar.style.display = 'none';
    etymologyArea.classList.add('hidden');
  }
}

// 翻转卡片
function flipCard() {
  const card = document.getElementById('vocabCard');
  card.classList.toggle('flipped');
}

// 标记单词
function markWord(know) {
  if (!state.currentWord) return;

  const vi = state.currentWord.vi;
  const isNew = !state.learnedWords.has(vi) && !state.notebook.has(vi);

  // 记录今日学习
  state.todayWords.push({
    vi,
    zh: state.currentWord.zh,
    known: know,
    isNew: isNew,
    time: new Date().toISOString()
  });

  if (know) {
    state.notebook.delete(vi);
    const existingData = state.learnedWords.get(vi) || {};
    const newData = calculateNextReview(existingData, true);
    state.learnedWords.set(vi, {
      ...existingData,
      ...newData,
      zh: state.currentWord.zh,
      learnedDate: existingData.learnedDate || new Date().toISOString()
    });
    state.todayCount++;
  } else {
    const existingData = state.notebook.get(vi) || {};
    const newData = calculateNextReview(existingData, false);
    state.notebook.set(vi, {
      ...existingData,
      ...newData,
      zh: state.currentWord.zh,
      addedDate: existingData.addedDate || new Date().toISOString()
    });
  }

  saveToStorage();

  // 显示反馈动画
  showFeedback(know);

  // 延迟后显示例句中文和下一个按钮
  setTimeout(() => {
    document.getElementById('exampleZh').style.opacity = '1';
    document.getElementById('exampleZh').textContent = state.currentWord.exampleZh || '';

    // 隐藏操作按钮，显示下一个按钮
    document.getElementById('actionButtons').classList.add('hidden');
    document.getElementById('nextBtn').classList.remove('hidden');
  }, 100);
}

// 跳转到下一个单词
function goToNextWord() {
  // 隐藏下一个按钮，显示操作按钮
  document.getElementById('nextBtn').classList.add('hidden');
  document.getElementById('actionButtons').classList.remove('hidden');

  // 重置卡片和例句状态
  document.getElementById('vocabCard').classList.remove('flipped');
  const exampleZh = document.getElementById('exampleZh');
  exampleZh.style.opacity = '0.5';
  exampleZh.textContent = '点击认识/不认识后显示释义';

  // 获取并显示下一个单词
  updateLearnPage();
  updateDailyProgress();
}

// 显示反馈动画
function showFeedback(know) {
  const overlay = document.getElementById('feedbackOverlay');
  overlay.classList.remove('hidden', 'know', 'dont-know');
  overlay.classList.add(know ? 'know' : 'dont-know');

  const icon = document.createElement('div');
  icon.className = 'feedback-icon';
  icon.textContent = know ? '✓' : '✕';

  overlay.innerHTML = '';
  overlay.appendChild(icon);

  setTimeout(() => {
    overlay.classList.add('hidden');
    overlay.innerHTML = '';
  }, 450);
}

// 开始复习生词
function startReview() {
  document.getElementById('reminder').classList.add('hidden');
  document.getElementById('vocabCard').classList.remove('flipped');
  updateLearnPage();
}

// 从生词本移除
function removeFromNotebook(vi, e) {
  if (e) e.stopPropagation();
  state.notebook.delete(vi);

  const word = state.words.find(w => w.vi === vi);
  if (word) {
    state.learnedWords.set(vi, {
      zh: word.zh,
      learnedDate: new Date().toISOString(),
      correctCount: 0,
      nextReview: new Date().toISOString()
    });
  }

  saveToStorage();
  updateNotebookPage();
}

// 显示单词详情
function showWordDetail(vi) {
  const word = state.words.find(w => w.vi === vi);
  if (!word) {
    lookupOnlineWord(vi);
    return;
  }

  // 填充模态框内容
  document.getElementById('modalOriginTag').textContent = word.originLabel || (word.origin === '汉越词' ? '📖 汉越词' : '🌿 固有词');
  document.getElementById('modalOriginTag').className = 'origin-tag ' + (word.origin === '汉越词' ? 'han' : word.origin === '外来词' ? 'foreign' : 'native');

  if (word.chinese) {
    document.getElementById('modalChineseChar').textContent = word.chinese;
    document.getElementById('modalChineseChar').style.display = 'inline-block';
  } else {
    document.getElementById('modalChineseChar').style.display = 'none';
  }

  if (word.originDetail) {
    document.getElementById('modalEtymology').textContent = word.originDetail;
    document.getElementById('modalEtymology').style.display = 'block';
  } else {
    document.getElementById('modalEtymology').style.display = 'none';
  }

  document.getElementById('modalVi').textContent = word.vi;
  document.getElementById('modalZh').textContent = word.zh;

  if (word.example && word.exampleZh) {
    document.getElementById('modalExample').innerHTML = `
      <p class="modal-example-vi">${word.example}</p>
      <p class="modal-example-zh">${word.exampleZh}</p>
    `;
    document.getElementById('modalExample').style.display = 'block';
  } else {
    document.getElementById('modalExample').style.display = 'none';
  }

  // 显示模态框
  document.getElementById('wordDetailModal').classList.remove('hidden');

  // 保存当前查看的单词
  state.currentWord = word;
}

// 在线查询单词
function lookupOnlineWord(wordText) {
  // 显示加载状态
  document.getElementById('modalOriginTag').textContent = '🔍 正在查询...';
  document.getElementById('modalOriginTag').className = 'origin-tag';
  document.getElementById('modalChineseChar').style.display = 'none';
  document.getElementById('modalEtymology').style.display = 'none';
  document.getElementById('modalVi').textContent = wordText;
  document.getElementById('modalZh').textContent = '加载中...';
  document.getElementById('modalExample').style.display = 'none';
  document.getElementById('wordDetailModal').classList.remove('hidden');

  // 使用 Google Translate API 查询
  const encodedWord = encodeURIComponent(wordText);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=zh&dt=t&q=${encodedWord}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const translation = data[0]?.[0]?.[0] || '未找到释义';
      document.getElementById('modalZh').textContent = translation;
      document.getElementById('modalOriginTag').textContent = '☁️ 在线查询';
      document.getElementById('modalEtymology').textContent = '来源：Google 翻译';
      document.getElementById('modalEtymology').style.display = 'block';
    })
    .catch(error => {
      console.error('Lookup failed:', error);
      document.getElementById('modalZh').textContent = '查询失败';
      document.getElementById('modalOriginTag').textContent = '❌ 查询失败';
      document.getElementById('modalEtymology').textContent = '请检查网络连接，或访问 Google 翻译: https://translate.google.com/?sl=vi&tl=zh&text=' + encodedWord;
      document.getElementById('modalEtymology').style.display = 'block';
    });
}

// 关闭模态框
function closeWordDetail() {
  document.getElementById('wordDetailModal').classList.add('hidden');
}

// 更新生词本页面
function updateNotebookPage() {
  const list = document.getElementById('notebookList');
  const totalEl = document.getElementById('notebookTotal');

  totalEl.textContent = state.notebook.size;

  if (state.notebook.size === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="icon">📚</div>
        <p style="font-size: 18px; margin-bottom: 8px;">生词本为空</p>
        <p style="font-size: 14px;">继续学习新单词吧！</p>
      </div>
    `;
    return;
  }

  // 按下次复习时间排序
  const notebookArray = Array.from(state.notebook.entries())
    .sort((a, b) => new Date(a[1].nextReview) - new Date(b[1].nextReview));

  list.innerHTML = notebookArray.map(([vi, data]) => {
    const word = state.words.find(w => w.vi === vi);
    if (!word) return '';

    const originClass = word.origin === '汉越词' ? 'han' : 'native';
    const originText = word.origin === '汉越词' ? '汉越词' : word.origin === '外来词' ? '外来词' : '固有词';

    const nextReview = new Date(data.nextReview);
    const now = new Date();
    const daysUntil = Math.ceil((nextReview - now) / (1000 * 60 * 60 * 24));
    const reviewText = daysUntil <= 0 ? '🔴 立即复习' : `📅 ${daysUntil}天后复习`;

    return `
    <div class="word-item">
      <div class="word-info">
        <div class="word-vi">
          ${word.vi}
          <span class="word-origin ${originClass}">${originText}</span>
        </div>
        <div class="word-zh">${word.zh}</div>
        ${reviewText}
      </div>
      <button class="word-remove" data-vi="${vi}">&times;</button>
    </div>
  `}).join('');
}

// 更新统计页面
function updateStatsPage() {
  const todayNew = state.todayWords.filter(w => w.isNew).length;
  const todayReview = state.todayWords.filter(w => !w.isNew).length;

  document.getElementById('todayCount').textContent = todayNew + todayReview;
  document.getElementById('totalLearned').textContent = state.learnedWords.size;
  document.getElementById('notebookCount').textContent = state.notebook.size;
  document.getElementById('totalWords').textContent = state.words.length;
  document.getElementById('learnedRatio').textContent = state.learnedWords.size;

  const progress = (state.learnedWords.size / state.words.length) * 100;
  document.getElementById('progressFill').style.width = progress + '%';

  updateTodayWordsList();
}

// 更新今日学习详情列表
function updateTodayWordsList() {
  const container = document.getElementById('todayWordsList');

  if (state.todayWords.length === 0) {
    container.innerHTML = '<p style="color: var(--text-secondary); font-size: 14px; text-align: center;">今日还没有学习记录</p>';
    return;
  }

  const uniqueWords = [];
  const seen = new Set();
  for (const word of state.todayWords.reverse()) {
    if (!seen.has(word.vi)) {
      seen.add(word.vi);
      uniqueWords.push(word);
    }
  }

  container.innerHTML = uniqueWords.map(word => {
    const statusClass = word.known ? 'known' : 'unknown';
    const statusText = word.known ? '✓ 认识' : '✕ 不认识';
    const tagText = word.isNew ? '新词' : '复习';
    const tagBg = word.isNew ? '#E3F2FD' : '#F3E5F5';
    const tagColor = word.isNew ? '#1976D2' : '#7B1FA2';

    return `
    <div class="today-word-item" data-vi="${word.vi}">
      <div>
        <span class="today-word-vi">${word.vi}</span>
        <span class="word-tag" style="font-size: 10px; margin-left: 4px; padding: 2px 6px; background: ${tagBg}; color: ${tagColor}; border-radius: 8px;">${tagText}</span>
        <span class="today-word-zh" style="margin-left: 8px;">${word.zh}</span>
      </div>
      <span class="today-word-status ${statusClass}">${statusText}</span>
    </div>
  `}).join('');

  // 添加点击事件
  container.querySelectorAll('.today-word-item').forEach(item => {
    item.addEventListener('click', () => {
      const vi = item.dataset.vi;
      showWordDetail(vi);
    });
  });
}

// 更新设置页面
function updateSettingsPage() {
  // 设置页面数据已通过HTML加载
}

// 显示学习完成
function showCompletion() {
  document.getElementById('vocabVi').textContent = '🎉';
  document.getElementById('vocabZh').textContent = '';
  document.getElementById('originTag').textContent = '';
  document.getElementById('chineseChar').textContent = '';
  document.getElementById('etymologyArea').classList.add('hidden');
  document.getElementById('soundBtn').style.display = 'none';
  document.getElementById('exampleArea').classList.add('hidden');
}

// 启动应用
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOMContentLoaded fired');
  try {
    init();
  } catch (e) {
    console.error('Fatal error:', e);
    document.getElementById('vocabVi').textContent = 'Error: ' + e.message;
  }
});