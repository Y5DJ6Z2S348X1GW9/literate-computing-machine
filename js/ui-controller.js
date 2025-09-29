/**
 * UI控制器模块 - 管理用户界面交互和状态
 */

window.UIController = {
    // 当前活动的标签
    currentTab: 'register',
    
    // 模态框状态
    modalOpen: false,
    
    // 通知队列
    notifications: [],
    
    /**
     * 初始化UI控制器
     */
    init() {
        this.initNavigation();
        this.initModal();
        this.initAdvancedOptions();
        this.initPasswordToggle();
        this.initGenerateButtons();
        this.initProgressSection();
        this.initNotifications();
        this.initLoadingScreen();
        
        Utils.logger.info('UI控制器初始化完成');
    },

    /**
     * 初始化导航功能
     */
    initNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        
        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                this.switchTab(targetTab);
            });
        });
        
        // 初始化第一个标签
        this.switchTab('register');
    },

    /**
     * 切换标签页
     * @param {string} tabName - 标签名称
     */
    switchTab(tabName) {
        // 更新导航按钮状态
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
        });
        
        // 更新标签内容显示
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => {
            const isActive = content.id === `${tabName}-tab`;
            content.classList.toggle('active', isActive);
            
            if (isActive) {
                content.style.display = 'block';
                content.classList.add('animate-fadeIn');
            } else {
                content.style.display = 'none';
                content.classList.remove('animate-fadeIn');
            }
        });
        
        this.currentTab = tabName;
        
        // 触发标签切换事件
        document.dispatchEvent(new CustomEvent('tabSwitch', { 
            detail: { tab: tabName } 
        }));
        
        Utils.logger.info(`切换到标签页: ${tabName}`);
    },

    /**
     * 初始化模态框
     */
    initModal() {
        const modalOverlay = document.getElementById('modal-overlay');
        const modalClose = document.getElementById('modal-close');
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) {
                    this.closeModal();
                }
            });
        }
        
        if (modalClose) {
            modalClose.addEventListener('click', () => {
                this.closeModal();
            });
        }
        
        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modalOpen) {
                this.closeModal();
            }
        });
    },

    /**
     * 显示模态框
     * @param {string} title - 标题
     * @param {string} content - 内容
     * @param {Array} buttons - 按钮配置
     */
    showModal(title, content, buttons = []) {
        const modalOverlay = document.getElementById('modal-overlay');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        const modalFooter = document.getElementById('modal-footer');
        
        if (!modalOverlay) return;
        
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        
        // 清空并添加按钮
        modalFooter.innerHTML = '';
        buttons.forEach(button => {
            const btn = document.createElement('button');
            btn.className = `btn ${button.class || 'btn-primary'}`;
            btn.textContent = button.text;
            btn.onclick = button.onclick;
            modalFooter.appendChild(btn);
        });
        
        // 如果没有自定义按钮，添加默认关闭按钮
        if (buttons.length === 0) {
            const closeBtn = document.createElement('button');
            closeBtn.className = 'btn btn-secondary';
            closeBtn.textContent = '关闭';
            closeBtn.onclick = () => this.closeModal();
            modalFooter.appendChild(closeBtn);
        }
        
        modalOverlay.classList.add('show');
        this.modalOpen = true;
        
        // 焦点管理
        setTimeout(() => {
            const firstButton = modalFooter.querySelector('button');
            if (firstButton) firstButton.focus();
        }, 300);
        
        Utils.logger.info('显示模态框:', title);
    },

    /**
     * 关闭模态框
     */
    closeModal() {
        const modalOverlay = document.getElementById('modal-overlay');
        if (modalOverlay) {
            modalOverlay.classList.remove('show');
            this.modalOpen = false;
            
            Utils.logger.info('关闭模态框');
        }
    },

    /**
     * 初始化高级选项折叠
     */
    initAdvancedOptions() {
        const toggleButton = document.getElementById('toggle-advanced');
        const advancedContent = document.getElementById('advanced-content');
        
        if (toggleButton && advancedContent) {
            toggleButton.addEventListener('click', () => {
                const isExpanded = advancedContent.classList.contains('show');
                
                if (isExpanded) {
                    advancedContent.classList.remove('show');
                    toggleButton.classList.remove('active');
                } else {
                    advancedContent.classList.add('show');
                    toggleButton.classList.add('active');
                }
                
                Utils.logger.debug('高级选项切换:', !isExpanded);
            });
        }
    },

    /**
     * 初始化密码显示切换
     */
    initPasswordToggle() {
        const toggleButton = document.getElementById('toggle-password');
        const passwordInput = document.getElementById('password');
        
        if (toggleButton && passwordInput) {
            toggleButton.addEventListener('click', () => {
                const isPassword = passwordInput.type === 'password';
                
                passwordInput.type = isPassword ? 'text' : 'password';
                
                const icon = toggleButton.querySelector('i');
                if (icon) {
                    icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
                }
                
                Utils.logger.debug('密码显示切换:', isPassword ? '显示' : '隐藏');
            });
        }
    },

    /**
     * 初始化生成按钮
     */
    initGenerateButtons() {
        // 用户名生成
        const generateUsername = document.getElementById('generate-username');
        const usernameInput = document.getElementById('desired-username');
        
        if (generateUsername && usernameInput) {
            generateUsername.addEventListener('click', () => {
                const suggestions = Utils.generateSmartUsernames();
                const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
                Utils.simulateHumanTyping(usernameInput, randomSuggestion, 50);
                
                Utils.logger.info('生成用户名建议:', randomSuggestion);
            });
        }
        
        // 密码生成
        const generatePassword = document.getElementById('generate-password');
        const passwordInput = document.getElementById('password');
        
        if (generatePassword && passwordInput) {
            generatePassword.addEventListener('click', () => {
                const securePassword = Utils.generateSecurePassword(12);
                Utils.simulateHumanTyping(passwordInput, securePassword, 30);
                
                Utils.logger.info('生成安全密码');
            });
        }
    },

    /**
     * 初始化进度区域
     */
    initProgressSection() {
        const minimizeButton = document.getElementById('minimize-progress');
        const progressContent = document.getElementById('progress-content');
        
        if (minimizeButton && progressContent) {
            minimizeButton.addEventListener('click', () => {
                const isMinimized = progressContent.classList.contains('minimized');
                
                if (isMinimized) {
                    progressContent.classList.remove('minimized');
                    minimizeButton.innerHTML = '<i class="fas fa-minus"></i>';
                } else {
                    progressContent.classList.add('minimized');
                    minimizeButton.innerHTML = '<i class="fas fa-plus"></i>';
                }
                
                Utils.logger.debug('进度区域折叠切换:', !isMinimized);
            });
        }
    },

    /**
     * 显示进度区域
     */
    showProgressSection() {
        const progressSection = document.getElementById('progress-section');
        if (progressSection) {
            progressSection.classList.add('show');
        }
    },

    /**
     * 隐藏进度区域
     */
    hideProgressSection() {
        const progressSection = document.getElementById('progress-section');
        if (progressSection) {
            progressSection.classList.remove('show');
        }
    },

    /**
     * 更新进度条
     * @param {number} percentage - 进度百分比 (0-100)
     */
    updateProgressBar(percentage) {
        const progressFill = document.getElementById('progress-fill');
        if (progressFill) {
            progressFill.style.width = `${Math.min(Math.max(percentage, 0), 100)}%`;
        }
    },

    /**
     * 创建进度步骤
     * @param {Array} steps - 步骤数组
     */
    createProgressSteps(steps) {
        const stepsContainer = document.getElementById('progress-steps');
        if (!stepsContainer) return;
        
        stepsContainer.innerHTML = '';
        
        steps.forEach((step, index) => {
            const stepElement = document.createElement('div');
            stepElement.className = 'progress-step';
            stepElement.innerHTML = `
                <div class="step-icon">${index + 1}</div>
                <div class="step-label">${step}</div>
            `;
            stepsContainer.appendChild(stepElement);
        });
    },

    /**
     * 更新进度步骤状态
     * @param {number} currentStep - 当前步骤索引
     * @param {string} status - 状态 ('active', 'completed')
     */
    updateProgressStep(currentStep, status = 'active') {
        const steps = document.querySelectorAll('.progress-step');
        
        steps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            
            if (index < currentStep) {
                step.classList.add('completed');
            } else if (index === currentStep) {
                step.classList.add(status);
            }
        });
    },

    /**
     * 添加进度日志
     * @param {string} message - 日志消息
     * @param {string} level - 日志级别 ('info', 'success', 'error', 'warning')
     */
    addProgressLog(message, level = 'info') {
        const logsContainer = document.getElementById('progress-logs');
        if (!logsContainer) return;
        
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${level}`;
        
        const timestamp = new Date().toLocaleTimeString();
        logEntry.innerHTML = `
            <span class="log-time">${timestamp}</span>
            <span class="log-message">${message}</span>
        `;
        
        logsContainer.appendChild(logEntry);
        logsContainer.scrollTop = logsContainer.scrollHeight;
        
        // 保持最多100条日志
        while (logsContainer.children.length > 100) {
            logsContainer.removeChild(logsContainer.firstChild);
        }
    },

    /**
     * 清空进度日志
     */
    clearProgressLogs() {
        const logsContainer = document.getElementById('progress-logs');
        if (logsContainer) {
            logsContainer.innerHTML = '';
        }
    },

    /**
     * 初始化通知系统
     */
    initNotifications() {
        // 创建通知容器
        if (!document.getElementById('notification-container')) {
            const container = document.createElement('div');
            container.id = 'notification-container';
            container.className = 'notification-container';
            document.body.appendChild(container);
        }
        
        // 定时清理过期通知
        setInterval(() => {
            this.cleanupNotifications();
        }, 1000);
    },

    /**
     * 显示通知
     * @param {string} title - 标题
     * @param {string} message - 消息
     * @param {string} type - 类型 ('success', 'error', 'warning', 'info')
     * @param {number} duration - 持续时间 (毫秒，0为不自动关闭)
     */
    showNotification(title, message = '', type = 'info', duration = 5000) {
        const container = document.getElementById('notification-container');
        if (!container) return;
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas ${icons[type]}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${title}</div>
                ${message ? `<div class="notification-message">${message}</div>` : ''}
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // 添加关闭事件
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            this.removeNotification(notification);
        });
        
        // 添加到容器
        container.appendChild(notification);
        
        // 显示动画
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // 记录到通知队列
        const notificationData = {
            element: notification,
            timestamp: Date.now(),
            duration: duration
        };
        this.notifications.push(notificationData);
        
        // 自动关闭
        if (duration > 0) {
            setTimeout(() => {
                this.removeNotification(notification);
            }, duration);
        }
        
        Utils.logger.info(`显示通知: [${type}] ${title} - ${message}`);
    },

    /**
     * 移除通知
     * @param {HTMLElement} notification - 通知元素
     */
    removeNotification(notification) {
        if (!notification || !notification.parentNode) return;
        
        notification.classList.remove('show');
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
        
        // 从队列中移除
        this.notifications = this.notifications.filter(n => n.element !== notification);
    },

    /**
     * 清理过期通知
     */
    cleanupNotifications() {
        const now = Date.now();
        this.notifications.forEach(notification => {
            if (notification.duration > 0 && now - notification.timestamp > notification.duration) {
                this.removeNotification(notification.element);
            }
        });
    },

    /**
     * 显示结果区域
     * @param {boolean} success - 是否成功
     * @param {string} title - 标题
     * @param {string} message - 消息
     * @param {Array} actions - 操作按钮
     */
    showResult(success, title, message, actions = []) {
        const resultSection = document.getElementById('result-section');
        if (!resultSection) return;
        
        const resultClass = success ? 'result-success' : 'result-error';
        const iconClass = success ? 'fas fa-check-circle' : 'fas fa-times-circle';
        
        let actionsHTML = '';
        if (actions.length > 0) {
            actionsHTML = '<div class="result-actions">';
            actions.forEach(action => {
                actionsHTML += `<button class="btn ${action.class || 'btn-primary'}" onclick="${action.onclick}">${action.text}</button>`;
            });
            actionsHTML += '</div>';
        }
        
        resultSection.className = `result-section ${resultClass}`;
        resultSection.innerHTML = `
            <div class="result-icon">
                <i class="${iconClass}"></i>
            </div>
            <div class="result-title">${title}</div>
            <div class="result-message">${message}</div>
            ${actionsHTML}
        `;
        
        resultSection.classList.add('show');
        
        // 滚动到结果区域
        setTimeout(() => {
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
    },

    /**
     * 隐藏结果区域
     */
    hideResult() {
        const resultSection = document.getElementById('result-section');
        if (resultSection) {
            resultSection.classList.remove('show');
        }
    },

    /**
     * 初始化加载屏幕
     */
    initLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            // 模拟初始化过程
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 1500);
        }
    },

    /**
     * 设置按钮加载状态
     * @param {HTMLElement} button - 按钮元素
     * @param {boolean} loading - 是否加载中
     */
    setButtonLoading(button, loading) {
        if (!button) return;
        
        if (loading) {
            button.classList.add('loading');
            button.disabled = true;
        } else {
            button.classList.remove('loading');
            button.disabled = false;
        }
    },

    /**
     * 更新统计数据
     * @param {Object} stats - 统计数据
     */
    updateStats(stats) {
        const successCount = document.getElementById('success-count');
        const failedCount = document.getElementById('failed-count');
        const successRate = document.getElementById('success-rate');
        
        if (successCount) successCount.textContent = stats.success || 0;
        if (failedCount) failedCount.textContent = stats.failed || 0;
        if (successRate) {
            const total = (stats.success || 0) + (stats.failed || 0);
            const rate = total > 0 ? Math.round((stats.success || 0) / total * 100) : 0;
            successRate.textContent = `${rate}%`;
        }
    },

    /**
     * 添加历史记录项
     * @param {Object} record - 记录数据
     */
    addHistoryItem(record) {
        const historyList = document.getElementById('history-list');
        if (!historyList) return;
        
        const item = document.createElement('div');
        item.className = 'history-item';
        
        const statusIcon = record.success ? 'fa-check-circle' : 'fa-times-circle';
        const statusClass = record.success ? 'success' : 'failed';
        const statusText = record.success ? '注册成功' : '注册失败';
        
        item.innerHTML = `
            <div class="history-info">
                <div class="history-email">${record.email}</div>
                <div class="history-time">${Utils.getRelativeTime(record.timestamp)}</div>
            </div>
            <div class="history-status ${statusClass}">
                <i class="fas ${statusIcon}"></i>
                ${statusText}
            </div>
        `;
        
        historyList.insertBefore(item, historyList.firstChild);
        
        // 限制显示数量
        while (historyList.children.length > 50) {
            historyList.removeChild(historyList.lastChild);
        }
    },

    /**
     * 创建批量注册项
     * @param {Object} item - 注册项数据
     * @returns {HTMLElement} 批量注册项元素
     */
    createBatchItem(item) {
        const element = document.createElement('div');
        element.className = `batch-item ${item.status}`;
        element.id = `batch-item-${item.id}`;
        
        const statusIcons = {
            processing: 'fa-spinner fa-spin',
            success: 'fa-check-circle',
            failed: 'fa-times-circle'
        };
        
        const statusTexts = {
            processing: '注册中...',
            success: '注册成功',
            failed: '注册失败'
        };
        
        element.innerHTML = `
            <div class="batch-info">
                <div class="batch-email">${item.email}</div>
                ${item.error ? `<div class="batch-error">${item.error}</div>` : ''}
            </div>
            <div class="batch-status">
                <i class="fas ${statusIcons[item.status]}"></i>
                ${statusTexts[item.status]}
            </div>
        `;
        
        return element;
    },

    /**
     * 更新批量注册项
     * @param {string} itemId - 项目ID
     * @param {Object} data - 更新数据
     */
    updateBatchItem(itemId, data) {
        const element = document.getElementById(`batch-item-${itemId}`);
        if (!element) return;
        
        element.className = `batch-item ${data.status}`;
        
        const statusIcons = {
            processing: 'fa-spinner fa-spin',
            success: 'fa-check-circle',
            failed: 'fa-times-circle'
        };
        
        const statusTexts = {
            processing: '注册中...',
            success: '注册成功',
            failed: '注册失败'
        };
        
        const statusElement = element.querySelector('.batch-status');
        if (statusElement) {
            statusElement.innerHTML = `
                <i class="fas ${statusIcons[data.status]}"></i>
                ${statusTexts[data.status]}
            `;
        }
        
        if (data.error) {
            let errorElement = element.querySelector('.batch-error');
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'batch-error';
                element.querySelector('.batch-info').appendChild(errorElement);
            }
            errorElement.textContent = data.error;
        }
    }
};

// 在DOM加载完成后自动初始化
document.addEventListener('DOMContentLoaded', () => {
    UIController.init();
});

Utils.logger.info('UI控制器模块已加载');

console.log('✅ UIController模块加载完成');
