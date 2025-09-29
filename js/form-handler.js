/**
 * 表单处理模块 - 处理表单交互和数据管理
 */

window.FormHandler = {
    // 表单元素引用
    form: null,
    submitButton: null,
    
    // 表单数据
    formData: {},
    
    // 是否正在提交
    isSubmitting: false,

    /**
     * 初始化表单处理器
     */
    init() {
        this.form = document.getElementById('register-form');
        this.submitButton = document.getElementById('register-btn');
        
        if (!this.form || !this.submitButton) {
            Utils.logger.error('表单元素未找到');
            return;
        }
        
        this.bindEvents();
        this.loadSavedData();
        this.initAutoSave();
        
        Utils.logger.info('表单处理器初始化完成');
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 表单提交事件
        this.form.addEventListener('validSubmit', (e) => {
            this.handleSubmit(e.detail);
        });
        
        // 输入变化事件
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateFormData();
            });
        });
        
        // 重置表单按钮
        const resetBtn = document.querySelector('.reset-form-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.resetForm();
            });
        }
        
        // 导出数据按钮
        const exportBtn = document.querySelector('.export-data-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportFormData();
            });
        }
        
        // 导入数据按钮
        const importBtn = document.querySelector('.import-data-btn');
        if (importBtn) {
            importBtn.addEventListener('click', () => {
                this.importFormData();
            });
        }
    },

    /**
     * 更新表单数据
     */
    updateFormData() {
        const formData = new FormData(this.form);
        this.formData = Object.fromEntries(formData.entries());
        
        // 保存到本地存储
        this.saveFormData();
        
        Utils.logger.debug('表单数据已更新', this.formData);
    },

    /**
     * 保存表单数据到本地存储
     */
    saveFormData() {
        try {
            // 不保存敏感信息如密码
            const dataToSave = { ...this.formData };
            delete dataToSave.password;
            
            Utils.storage.set('outlook_register_form_data', dataToSave);
        } catch (error) {
            Utils.logger.error('保存表单数据失败', error);
        }
    },

    /**
     * 从本地存储加载表单数据
     */
    loadSavedData() {
        try {
            const savedData = Utils.storage.get('outlook_register_form_data', {});
            
            for (const [key, value] of Object.entries(savedData)) {
                const input = this.form.querySelector(`[name="${key}"]`);
                if (input && value) {
                    input.value = value;
                    
                    // 触发输入事件以更新UI状态
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                }
            }
            
            this.updateFormData();
            Utils.logger.info('已加载保存的表单数据');
        } catch (error) {
            Utils.logger.error('加载表单数据失败', error);
        }
    },

    /**
     * 初始化自动保存
     */
    initAutoSave() {
        // 每30秒自动保存一次
        setInterval(() => {
            if (this.hasUnsavedChanges()) {
                this.saveFormData();
                Utils.logger.debug('自动保存表单数据');
            }
        }, 30000);
        
        // 页面卸载前保存
        window.addEventListener('beforeunload', () => {
            this.saveFormData();
        });
    },

    /**
     * 检查是否有未保存的更改
     * @returns {boolean} 是否有未保存的更改
     */
    hasUnsavedChanges() {
        const savedData = Utils.storage.get('outlook_register_form_data', {});
        const currentData = { ...this.formData };
        delete currentData.password;
        
        return JSON.stringify(savedData) !== JSON.stringify(currentData);
    },

    /**
     * 处理表单提交
     * @param {Object} data - 表单数据
     */
    async handleSubmit(data) {
        if (this.isSubmitting) {
            Utils.logger.warn('表单正在提交中，请勿重复提交');
            return;
        }
        
        this.isSubmitting = true;
        UIController.setButtonLoading(this.submitButton, true);
        
        try {
            Utils.logger.info('开始处理表单提交', data);
            
            // 显示进度区域
            UIController.showProgressSection();
            UIController.clearProgressLogs();
            
            // 创建信息生成步骤
            const steps = [
                '验证输入信息',
                '生成用户名建议',
                '创建安全密码',
                '完善个人信息',
                '配置注册策略',
                '准备自动化脚本'
            ];
            UIController.createProgressSteps(steps);
            
            // 开始信息生成流程
            const result = await OutlookRegister.generateRegistrationInfo(data);
            
            if (result.success) {
                // 注册成功
                this.handleRegisterSuccess(result);
            } else {
                // 注册失败
                this.handleRegisterFailure(result);
            }
            
        } catch (error) {
            Utils.logger.error('表单提交处理出错', error);
            this.handleRegisterFailure({ 
                success: false, 
                error: error.message || '未知错误' 
            });
        } finally {
            this.isSubmitting = false;
            UIController.setButtonLoading(this.submitButton, false);
        }
    },

    /**
     * 处理注册成功
     * @param {Object} result - 注册结果
     */
    handleRegisterSuccess(result) {
        Utils.logger.info('注册成功', result);
        
        // 显示信息生成完成通知
        UIController.showNotification(
            '🎯 信息生成完成！',
            `注册信息已生成完成！邮箱：${result.email}`,
            'success',
            8000
        );
        
        // 显示信息生成结果
        const resultMessage = `
            <div class="info-result-notice">
                <p>🎯 <strong>注册信息生成完成</strong></p>
                <p>您可以复制这些信息，然后使用生成的自动化脚本在官方网站注册。</p>
                <p>或者直接前往 <a href="https://signup.live.com/signup" target="_blank">Outlook注册页面</a> 手动填写。</p>
            </div>
            <hr>
            <div class="generated-info">
                <p><strong>邮箱用户名：</strong>${result.email}</p>
                <p><strong>登录密码：</strong>${result.password}</p>
                <p><strong>生成时间：</strong>${new Date().toLocaleString()}</p>
            </div>
        `;
            
        UIController.showResult(
            true,
            '🎯 注册信息已生成！',
            resultMessage,
            [
                {
                    text: '复制邮箱',
                    class: 'btn-primary',
                    onclick: `FormHandler.copyEmail('${result.email}')`
                },
                {
                    text: '复制密码',
                    class: 'btn-secondary',
                    onclick: `FormHandler.copyPassword('${result.password}')`
                },
                {
                    text: '生成脚本',
                    class: 'btn-info',
                    onclick: 'FormHandler.showScriptOptions()'
                },
                {
                    text: '官方注册',
                    class: 'btn-success',
                    onclick: 'window.open("https://signup.live.com/signup", "_blank")'
                }
            ]
        );
        
        // 保存到历史记录
        this.saveToHistory(result);
        
        // 更新统计数据
        this.updateStatistics('success');
        
        // 播放成功音效（如果支持）
        this.playSuccessSound();
        
        // 清除敏感数据
        this.clearSensitiveData();
    },

    /**
     * 处理注册失败
     * @param {Object} result - 注册结果
     */
    handleRegisterFailure(result) {
        Utils.logger.error('注册失败', result);
        
        // 显示失败通知
        UIController.showNotification(
            '注册失败',
            result.error || '注册过程中发生错误',
            'error',
            10000
        );
        
        // 显示失败结果
        UIController.showResult(
            false,
            '❌ 注册失败',
            `注册失败：${result.error || '未知错误'}`,
            [
                {
                    text: '重试注册',
                    class: 'btn-primary',
                    onclick: 'FormHandler.retryRegistration()'
                },
                {
                    text: '修改信息',
                    class: 'btn-secondary',
                    onclick: 'FormHandler.modifyRegistrationInfo()'
                },
                {
                    text: '查看日志',
                    class: 'btn-info',
                    onclick: 'FormHandler.showRegistrationLogs()'
                }
            ]
        );
        
        // 保存失败记录
        this.saveToHistory({
            ...result,
            email: this.formData.username + '@outlook.com',
            timestamp: Date.now(),
            success: false
        });
        
        // 更新统计数据
        this.updateStatistics('failed');
        
        // 播放失败音效（如果支持）
        this.playFailureSound();
    },

    /**
     * 复制邮箱到剪贴板
     * @param {string} email - 邮箱地址
     */
    async copyEmail(email) {
        const success = await Utils.copyToClipboard(email);
        if (success) {
            UIController.showNotification('复制成功', `邮箱地址已复制：${email}`, 'success', 3000);
        } else {
            UIController.showNotification('复制失败', '请手动复制邮箱地址', 'error', 3000);
        }
    },

    /**
     * 复制密码到剪贴板
     * @param {string} password - 密码
     */
    async copyPassword(password) {
        const success = await Utils.copyToClipboard(password);
        if (success) {
            UIController.showNotification('复制成功', '密码已复制到剪贴板', 'success', 3000);
        } else {
            UIController.showNotification('复制失败', '请手动复制密码', 'error', 3000);
        }
    },

    /**
     * 重置表单进行新注册
     */
    resetForNewRegistration() {
        // 清空表单但保留配置
        const configFields = ['country', 'useProxy', 'autoVerify', 'bypassDetection', 'strategy'];
        const savedConfig = {};
        
        configFields.forEach(field => {
            const input = this.form.querySelector(`[name="${field}"]`);
            if (input) {
                savedConfig[field] = input.type === 'checkbox' ? input.checked : input.value;
            }
        });
        
        // 重置表单
        this.resetForm();
        
        // 恢复配置
        configFields.forEach(field => {
            const input = this.form.querySelector(`[name="${field}"]`);
            if (input && savedConfig[field] !== undefined) {
                if (input.type === 'checkbox') {
                    input.checked = savedConfig[field];
                } else {
                    input.value = savedConfig[field];
                }
            }
        });
        
        // 生成新的用户名和密码建议
        const usernameInput = document.getElementById('desired-username');
        const passwordInput = document.getElementById('password');
        
        if (usernameInput) {
            const suggestions = Utils.generateSmartUsernames();
            usernameInput.value = suggestions[0];
        }
        
        if (passwordInput) {
            passwordInput.value = Utils.generateSecurePassword(12);
        }
        
        // 隐藏结果区域
        UIController.hideResult();
        UIController.hideProgressSection();
        
        // 滚动到表单顶部
        this.form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        Utils.logger.info('表单已重置，准备新注册');
    },

    /**
     * 重试注册
     */
    retryRegistration() {
        UIController.hideResult();
        
        // 重新提交表单
        if (this.form) {
            const submitEvent = new Event('submit', { bubbles: true });
            this.form.dispatchEvent(submitEvent);
        }
        
        Utils.logger.info('重试注册');
    },

    /**
     * 修改注册信息
     */
    modifyRegistrationInfo() {
        UIController.hideResult();
        UIController.hideProgressSection();
        
        // 滚动到表单
        this.form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // 聚焦到第一个输入框
        const firstInput = this.form.querySelector('input');
        if (firstInput) {
            firstInput.focus();
        }
        
        Utils.logger.info('修改注册信息');
    },

    /**
     * 显示注册日志
     */
    showRegistrationLogs() {
        const logs = Utils.logger.getLogs();
        const recentLogs = logs.slice(-50); // 最近50条日志
        
        let logContent = '<div class="log-viewer"><pre>';
        recentLogs.forEach(log => {
            const timestamp = new Date(log.timestamp).toLocaleString();
            logContent += `[${timestamp}] [${log.level}] ${log.message}\n`;
        });
        logContent += '</pre></div>';
        
        UIController.showModal(
            '注册日志',
            logContent,
            [
                {
                    text: '下载日志',
                    class: 'btn-primary',
                    onclick: () => this.downloadLogs()
                },
                {
                    text: '清空日志',
                    class: 'btn-secondary',
                    onclick: () => this.clearLogs()
                },
                {
                    text: '关闭',
                    class: 'btn-outline',
                    onclick: () => UIController.closeModal()
                }
            ]
        );
    },

    /**
     * 下载日志文件
     */
    downloadLogs() {
        const logs = Utils.logger.getLogs();
        let logContent = '';
        
        logs.forEach(log => {
            const timestamp = new Date(log.timestamp).toLocaleString();
            logContent += `[${timestamp}] [${log.level}] ${log.message}\n`;
            if (log.args && log.args.length > 0) {
                logContent += `    Args: ${log.args.join(', ')}\n`;
            }
        });
        
        const filename = `outlook-register-logs-${new Date().toISOString().split('T')[0]}.txt`;
        Utils.downloadFile(logContent, filename, 'text/plain');
        
        Utils.logger.info('日志文件已下载');
    },

    /**
     * 清空日志
     */
    clearLogs() {
        Utils.logger.clearLogs();
        UIController.closeModal();
        UIController.showNotification('日志已清空', '所有日志记录已清除', 'info', 3000);
    },

    /**
     * 保存到历史记录
     * @param {Object} result - 注册结果
     */
    saveToHistory(result) {
        try {
            const history = Utils.storage.get('outlook_register_history', []);
            
            const record = {
                id: Utils.generateUUID(),
                email: result.email,
                success: result.success,
                timestamp: result.timestamp || Date.now(),
                error: result.error,
                strategy: this.formData.strategy || 'smart'
            };
            
            history.unshift(record);
            
            // 只保留最近1000条记录
            if (history.length > 1000) {
                history.splice(1000);
            }
            
            Utils.storage.set('outlook_register_history', history);
            
            // 更新UI中的历史列表
            UIController.addHistoryItem(record);
            
            Utils.logger.info('已保存到历史记录', record);
        } catch (error) {
            Utils.logger.error('保存历史记录失败', error);
        }
    },

    /**
     * 更新统计数据
     * @param {string} result - 结果类型 ('success' | 'failed')
     */
    updateStatistics(result) {
        try {
            const stats = Utils.storage.get('outlook_register_stats', {
                success: 0,
                failed: 0,
                total: 0
            });
            
            stats[result]++;
            stats.total++;
            
            Utils.storage.set('outlook_register_stats', stats);
            
            // 更新UI中的统计显示
            UIController.updateStats(stats);
            
            Utils.logger.info('统计数据已更新', stats);
        } catch (error) {
            Utils.logger.error('更新统计数据失败', error);
        }
    },

    /**
     * 播放成功音效
     */
    playSuccessSound() {
        try {
            // 创建音频上下文
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // 创建成功音效
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (error) {
            // 音效播放失败时静默处理
        }
    },

    /**
     * 播放失败音效
     */
    playFailureSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(200, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (error) {
            // 音效播放失败时静默处理
        }
    },

    /**
     * 清除敏感数据
     */
    clearSensitiveData() {
        // 清除表单中的密码
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.value = '';
        }
        
        // 清除本地存储中的敏感信息
        const savedData = Utils.storage.get('outlook_register_form_data', {});
        delete savedData.password;
        Utils.storage.set('outlook_register_form_data', savedData);
        
        Utils.logger.info('已清除敏感数据');
    },

    /**
     * 重置表单
     */
    resetForm() {
        if (this.form) {
            this.form.reset();
            
            // 清除验证状态
            Validation.clearValidationStates(this.form);
            
            // 重置UI状态
            UIController.hideResult();
            UIController.hideProgressSection();
            
            // 清空表单数据
            this.formData = {};
            
            // 清除本地存储
            Utils.storage.remove('outlook_register_form_data');
            
            Utils.logger.info('表单已重置');
        }
    },

    /**
     * 导出表单数据
     */
    exportFormData() {
        try {
            const exportData = {
                formData: this.formData,
                history: Utils.storage.get('outlook_register_history', []),
                stats: Utils.storage.get('outlook_register_stats', {}),
                timestamp: Date.now(),
                version: '1.0.0'
            };
            
            // 移除敏感信息
            delete exportData.formData.password;
            exportData.history.forEach(record => {
                delete record.password;
            });
            
            const filename = `outlook-register-data-${new Date().toISOString().split('T')[0]}.json`;
            Utils.downloadFile(JSON.stringify(exportData, null, 2), filename, 'application/json');
            
            UIController.showNotification('导出成功', `数据已导出到文件：${filename}`, 'success', 5000);
        } catch (error) {
            UIController.showNotification('导出失败', '数据导出失败，请重试', 'error', 5000);
            Utils.logger.error('导出数据失败', error);
        }
    },

    /**
     * 导入表单数据
     */
    importFormData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importData = JSON.parse(e.target.result);
                    
                    // 验证数据格式
                    if (!importData.version || !importData.timestamp) {
                        throw new Error('无效的数据格式');
                    }
                    
                    // 导入表单数据
                    if (importData.formData) {
                        // 移除密码字段
                        delete importData.formData.password;
                        Utils.storage.set('outlook_register_form_data', importData.formData);
                        this.loadSavedData();
                    }
                    
                    // 导入历史记录
                    if (importData.history) {
                        Utils.storage.set('outlook_register_history', importData.history);
                    }
                    
                    // 导入统计数据
                    if (importData.stats) {
                        Utils.storage.set('outlook_register_stats', importData.stats);
                        UIController.updateStats(importData.stats);
                    }
                    
                    UIController.showNotification('导入成功', '数据已成功导入', 'success', 5000);
                    Utils.logger.info('数据导入成功', importData);
                    
                } catch (error) {
                    UIController.showNotification('导入失败', '数据格式错误或文件损坏', 'error', 5000);
                    Utils.logger.error('导入数据失败', error);
                }
            };
            
            reader.readAsText(file);
        };
        
        input.click();
    },

    /**
     * 获取表单数据
     * @returns {Object} 表单数据
     */
    getFormData() {
        return { ...this.formData };
    },

    /**
     * 设置表单数据
     * @param {Object} data - 表单数据
     */
    setFormData(data) {
        for (const [key, value] of Object.entries(data)) {
            const input = this.form.querySelector(`[name="${key}"]`);
            if (input) {
                if (input.type === 'checkbox') {
                    input.checked = Boolean(value);
                } else {
                    input.value = value;
                }
                
                input.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }
        
        this.updateFormData();
    },

    /**
     * 显示脚本选项
     */
    showScriptOptions() {
        UIController.closeModal(); // 关闭当前模态框
        
        setTimeout(() => {
            const content = `
                <div class="script-options">
                    <h4>🤖 选择要生成的脚本类型</h4>
                    <p>选择一种脚本类型，我们将为您生成可以直接使用的代码：</p>
                    
                    <div class="script-option-buttons">
                        <button class="script-option-btn" onclick="AutomationScripts.generateScript('console')">
                            <i class="fas fa-terminal"></i>
                            <span>浏览器控制台脚本</span>
                            <small>在注册页面按F12使用</small>
                        </button>
                        
                        <button class="script-option-btn" onclick="AutomationScripts.generateScript('userscript')">
                            <i class="fas fa-puzzle-piece"></i>
                            <span>Tampermonkey脚本</span>
                            <small>浏览器扩展自动运行</small>
                        </button>
                        
                        <button class="script-option-btn" onclick="AutomationScripts.generateScript('bookmarklet')">
                            <i class="fas fa-bookmark"></i>
                            <span>书签工具</span>
                            <small>保存为书签点击使用</small>
                        </button>
                        
                        <button class="script-option-btn" onclick="AutomationScripts.generateScript('selenium')">
                            <i class="fas fa-robot"></i>
                            <span>Python脚本</span>
                            <small>完全自动化注册</small>
                        </button>
                    </div>
                </div>
            `;

            UIController.showModal('选择脚本类型', content, [
                {
                    text: '关闭',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]);
        }, 300);
    }
};

// 在DOM加载完成后自动初始化
document.addEventListener('DOMContentLoaded', () => {
    FormHandler.init();
});

Utils.logger.info('表单处理模块已加载');

console.log('✅ FormHandler模块加载完成');
