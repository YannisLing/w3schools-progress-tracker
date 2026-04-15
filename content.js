// W3Schools Progress Tracker - content.js

// 页面加载完成后执行
window.addEventListener('load', function() {
  // 等待页面完全加载
  setTimeout(function() {
    initProgressTracker();
  }, 1000);
});

// 初始化进度追踪器
function initProgressTracker() {
  // 找到左侧目录栏
  const sidebar = document.querySelector('.w3-sidebar, #leftmenuinnerinner, .leftmenu');
  
  if (!sidebar) {
    console.log('W3Schools Progress Tracker: Sidebar not found');
    return;
  }
  
  // 找到所有目录链接
  const links = sidebar.querySelectorAll('a');
  
  if (links.length === 0) {
    console.log('W3Schools Progress Tracker: No links found in sidebar');
    return;
  }
  
  // 为每个链接添加标记框
  links.forEach(function(link) {
    // 跳过标题和非教程链接
    if (link.classList.contains('w3-bar-item') || link.href.includes('w3schools.com')) {
      addCheckbox(link);
    }
  });
  
  console.log('W3Schools Progress Tracker: Initialized successfully');
}

// 为链接添加复选框
function addCheckbox(link) {
  // 创建复选框容器
  const checkboxContainer = document.createElement('div');
  checkboxContainer.className = 'progress-checkbox-container';
  
  // 创建复选框
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'progress-checkbox';
  
  // 生成唯一标识符
  const uniqueId = generateUniqueId(link.href);
  checkbox.id = `progress-checkbox-${uniqueId}`;
  
  // 加载存储的状态
  loadCheckboxState(checkbox, uniqueId);
  
  // 添加点击事件监听器
  checkbox.addEventListener('click', function(e) {
    // 阻止事件冒泡，防止触发目录展开/折叠
    e.stopPropagation();
  });
  
  // 添加状态改变事件监听器
  checkbox.addEventListener('change', function() {
    saveCheckboxState(uniqueId, checkbox.checked);
  });
  

  
  // 构建DOM结构
  checkboxContainer.appendChild(checkbox);
  
  // 在链接内部末尾插入复选框
  link.appendChild(checkboxContainer);
}

// 生成唯一标识符
function generateUniqueId(url) {
  // 提取教程路径作为唯一标识
  const path = new URL(url).pathname;
  return btoa(path).replace(/[^a-zA-Z0-9]/g, '');
}

// 加载复选框状态
function loadCheckboxState(checkbox, uniqueId) {
  const key = `w3schools_progress_${uniqueId}`;
  const storedData = localStorage.getItem(key);
  
  if (storedData) {
    const data = JSON.parse(storedData);
    checkbox.checked = data.completed || false;
  }
}

// 保存复选框状态
function saveCheckboxState(uniqueId, completed) {
  const key = `w3schools_progress_${uniqueId}`;
  const storedData = localStorage.getItem(key);
  
  let data = { completed: false };
  if (storedData) {
    data = JSON.parse(storedData);
  }
  
  data.completed = completed;
  localStorage.setItem(key, JSON.stringify(data));
}
