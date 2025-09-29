/**
 * 主应用模块 - 应用程序入口和全局控制
 */

window.OutlookRegisterApp = {
    // 应用版本
    version: '1.0.0',
    
    // 应用状态
    initialized: false,
    
    // 全局配置
    config: {
        debug: false,
        autoSave: true,
        theme: 'light',
        language: 'zh-CN'
    },

    /**
     * 应用初始化
     */
    async init() {
        if (this.initialized) return;
        
        try {
            Utils.logger.info('开始初始化Outlook注册助手应用');
            
            // 显示启动画面
            this.showSplashScreen();
            
            // 加载配置
            await this.loadConfiguration();
            
            // 检查浏览器兼容性
            this.checkBrowserCompatibility();
            
            // 初始化各个模块
            await this.initializeModules();
            
            // 绑定全局事件
            this.bindGlobalEvents();
            
            // 加载历史数据和统计
            this.loadHistoryAndStats();
            
            // 初始化完成
            this.initialized = true;
            
            // 隐藏启动画面
            this.hideSplashScreen();
            
            Utils.logger.info('应用初始化完成');
            
            // 显示欢迎信息
            this.showWelcomeMessage();
            
        } catch (error) {
            Utils.logger.error('应用初始化失败', error);
            this.handleInitializationError(error);
        }
    },

    /**
     * 显示启动画面
     */
    showSplashScreen() {
        const splashScreen = document.getElementById('loading-screen');
        if (splashScreen) {
            splashScreen.style.display = 'flex';
        }
    },

    /**
     * 隐藏启动画面
     */
    hideSplashScreen() {
        const splashScreen = document.getElementById('loading-screen');
        if (splashScreen) {
            setTimeout(() => {
                splashScreen.classList.add('fade-out');
                setTimeout(() => {
                    splashScreen.style.display = 'none';
                }, 500);
            }, 1000);
        }
    },

    /**
     * 加载配置
     */
    async loadConfiguration() {
        const savedConfig = Utils.storage.get('outlook_register_config', {});
        this.config = { ...this.config, ...savedConfig };
        
        // 设置调试模式
        if (this.config.debug) {
            Utils.logger.currentLevel = 0; // DEBUG
            console.log('🐛 调试模式已启用');
        }
        
        Utils.logger.info('配置加载完成', this.config);
    },

    /**
     * 检查浏览器兼容性
     */
    checkBrowserCompatibility() {
        const browserInfo = Utils.getBrowserInfo();
        const requiredFeatures = [
            'localStorage',
            'Promise',
            'fetch',
            'FileReader',
            'Blob'
        ];
        
        const missingFeatures = [];
        
        requiredFeatures.forEach(feature => {
            if (!window[feature]) {
                missingFeatures.push(feature);
            }
        });
        
        if (missingFeatures.length > 0) {
            const message = `您的浏览器不支持以下功能: ${missingFeatures.join(', ')}。请使用现代浏览器访问此应用。`;
            
            UIController.showNotification(
                '浏览器兼容性警告',
                message,
                'warning',
                10000
            );
            
            Utils.logger.warn('浏览器兼容性检查失败', { 
                missingFeatures, 
                browserInfo 
            });
        } else {
            Utils.logger.info('浏览器兼容性检查通过', browserInfo);
        }
    },

    /**
     * 初始化各个模块
     */
    async initializeModules() {
        // 验证模块
        Validation.initFormValidation(document.getElementById('register-form'));
        
        // 初始化自动填充模块
        if (window.AutoFill) {
            AutoFill.init();
        }
        
        // 初始化自动化脚本生成器
        if (window.AutomationScripts) {
            AutomationScripts.init();
        }
        
        // 初始化真实注册指导模块
        if (window.RealRegisterGuide) {
            RealRegisterGuide.addHelpButtons();
        }
        
        // UI控制器已在其自身模块中初始化
        
        // 表单处理器已在其自身模块中初始化
        
        // 初始化工具横幅
        this.initToolBanner();
        
        Utils.logger.info('所有模块初始化完成');
    },

    /**
     * 绑定全局事件
     */
    bindGlobalEvents() {
        // 全局键盘快捷键
        document.addEventListener('keydown', (e) => {
            this.handleGlobalKeydown(e);
        });
        
        // 页面可见性变化
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
        
        // 页面卸载前处理
        window.addEventListener('beforeunload', (e) => {
            this.handleBeforeUnload(e);
        });
        
        // 在线状态监听
        window.addEventListener('online', () => {
            UIController.showNotification('网络连接', '网络连接已恢复', 'success', 3000);
        });
        
        window.addEventListener('offline', () => {
            UIController.showNotification('网络连接', '网络连接已断开', 'error', 5000);
        });
        
        // 自定义事件监听
        document.addEventListener('tabSwitch', (e) => {
            this.handleTabSwitch(e.detail.tab);
        });
        
        // 批量注册事件
        const batchStartBtn = document.getElementById('batch-start-btn');
        if (batchStartBtn) {
            batchStartBtn.addEventListener('click', () => {
                this.handleBatchRegistration();
            });
        }
        
        // 设置相关事件
        this.bindSettingsEvents();
        
        Utils.logger.info('全局事件绑定完成');
    },

    /**
     * 处理全局键盘快捷键
     * @param {KeyboardEvent} e - 键盘事件
     */
    handleGlobalKeydown(e) {
        // Ctrl+Enter 快速提交表单
        if (e.ctrlKey && e.key === 'Enter') {
            const activeTab = UIController.currentTab;
            if (activeTab === 'register') {
                const form = document.getElementById('register-form');
                if (form) {
                    form.dispatchEvent(new Event('submit'));
                }
            }
        }
        
        // F5 刷新页面但保留数据
        if (e.key === 'F5') {
            e.preventDefault();
            this.refreshApplication();
        }
        
        // Esc 取消当前操作
        if (e.key === 'Escape') {
            if (OutlookRegister.isRegistering) {
                OutlookRegister.cancelRegistration();
            }
        }
        
        // Ctrl+Shift+D 切换调试模式
        if (e.ctrlKey && e.shiftKey && e.key === 'D') {
            this.toggleDebugMode();
        }
    },

    /**
     * 处理页面可见性变化
     */
    handleVisibilityChange() {
        if (document.hidden) {
            Utils.logger.debug('页面变为不可见');
        } else {
            Utils.logger.debug('页面变为可见');
            // 检查是否有未完成的操作
            this.checkPendingOperations();
        }
    },

    /**
     * 处理页面卸载前事件
     * @param {BeforeUnloadEvent} e - 卸载事件
     */
    handleBeforeUnload(e) {
        // 如果正在注册，提示用户
        if (OutlookRegister.isRegistering) {
            e.preventDefault();
            e.returnValue = '注册正在进行中，确定要离开页面吗？';
            return e.returnValue;
        }
        
        // 保存当前状态
        this.saveApplicationState();
    },

    /**
     * 处理标签切换
     * @param {string} tabName - 标签名称
     */
    handleTabSwitch(tabName) {
        Utils.logger.debug('切换到标签页:', tabName);
        
        // 根据标签页执行相应的初始化
        switch (tabName) {
            case 'history':
                this.loadHistoryList();
                break;
            case 'settings':
                this.loadSettings();
                break;
            case 'batch':
                this.initBatchRegistration();
                break;
        }
    },

    /**
     * 处理批量注册
     */
    async handleBatchRegistration() {
        const countInput = document.getElementById('batch-count');
        const prefixInput = document.getElementById('batch-prefix');
        
        if (!countInput || !prefixInput) {
            Utils.logger.error('批量注册元素未找到');
            return;
        }
        
        const count = parseInt(countInput.value);
        const prefix = prefixInput.value.trim();
        
        // 验证输入
        if (!count || count < 1 || count > 20) {
            UIController.showNotification('输入错误', '请输入1-20之间的注册数量', 'error', 5000);
            return;
        }
        
        if (!prefix) {
            UIController.showNotification('输入错误', '请输入用户名前缀', 'error', 5000);
            return;
        }
        
        // 确认对话框
        UIController.showModal(
            '确认批量注册',
            `确定要批量注册 ${count} 个邮箱吗？<br>用户名前缀: ${prefix}<br><br>这可能需要较长时间，请耐心等待。`,
            [
                {
                    text: '确认注册',
                    class: 'btn-primary',
                    onclick: () => {
                        UIController.closeModal();
                        this.executeBatchRegistration(count, prefix);
                    }
                },
                {
                    text: '取消',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]
        );
    },

    /**
     * 执行批量注册
     * @param {number} count - 注册数量
     * @param {string} prefix - 用户名前缀
     */
    async executeBatchRegistration(count, prefix) {
        try {
            UIController.showProgressSection();
            UIController.clearProgressLogs();
            
            const batchResults = document.getElementById('batch-results');
            if (batchResults) {
                batchResults.innerHTML = '';
            }
            
            const results = await OutlookRegister.batchRegister({
                count,
                prefix,
                strategy: 'smart'
            });
            
            const successCount = results.filter(r => r.success).length;
            
            UIController.showNotification(
                '批量注册完成',
                `成功注册 ${successCount}/${count} 个邮箱`,
                successCount === count ? 'success' : 'warning',
                10000
            );
            
            // 导出结果
            this.exportBatchResults(results);
            
        } catch (error) {
            Utils.logger.error('批量注册失败', error);
            UIController.showNotification('批量注册失败', error.message, 'error', 10000);
        }
    },

    /**
     * 导出批量注册结果
     * @param {Array} results - 注册结果
     */
    exportBatchResults(results) {
        const successfulRegistrations = results.filter(r => r.success);
        
        if (successfulRegistrations.length === 0) {
            return;
        }
        
        let csvContent = 'Email,Password,Status,Timestamp\n';
        
        successfulRegistrations.forEach(result => {
            csvContent += `${result.email},${result.password},Success,${new Date(result.timestamp).toLocaleString()}\n`;
        });
        
        const filename = `outlook-batch-results-${new Date().toISOString().split('T')[0]}.csv`;
        Utils.downloadFile(csvContent, filename, 'text/csv');
        
        UIController.showNotification(
            '结果已导出',
            `成功注册的邮箱信息已导出到文件：${filename}`,
            'info',
            8000
        );
    },

    /**
     * 绑定设置相关事件
     */
    bindSettingsEvents() {
        const saveSettingsBtn = document.getElementById('save-settings');
        const resetSettingsBtn = document.getElementById('reset-settings');
        
        if (saveSettingsBtn) {
            saveSettingsBtn.addEventListener('click', () => {
                this.saveSettings();
            });
        }
        
        if (resetSettingsBtn) {
            resetSettingsBtn.addEventListener('click', () => {
                this.resetSettings();
            });
        }
    },

    /**
     * 加载历史数据和统计
     */
    loadHistoryAndStats() {
        // 加载统计数据
        const stats = Utils.storage.get('outlook_register_stats', {
            success: 0,
            failed: 0,
            total: 0
        });
        
        UIController.updateStats(stats);
        
        // 加载历史记录
        this.loadHistoryList();
        
        Utils.logger.info('历史数据和统计已加载', stats);
    },

    /**
     * 加载历史记录列表
     */
    loadHistoryList() {
        const historyList = document.getElementById('history-list');
        if (!historyList) return;
        
        const history = Utils.storage.get('outlook_register_history', []);
        
        historyList.innerHTML = '';
        
        if (history.length === 0) {
            historyList.innerHTML = '<div class="no-history">暂无注册记录</div>';
            return;
        }
        
        history.slice(0, 50).forEach(record => {
            UIController.addHistoryItem(record);
        });
        
        Utils.logger.debug(`加载了 ${Math.min(history.length, 50)} 条历史记录`);
    },

    /**
     * 初始化批量注册
     */
    initBatchRegistration() {
        const batchResults = document.getElementById('batch-results');
        if (batchResults) {
            batchResults.innerHTML = '';
        }
    },

    /**
     * 加载设置
     */
    loadSettings() {
        const settings = {
            enableProxy: document.getElementById('enable-proxy'),
            proxyUrl: document.getElementById('proxy-url'),
            defaultStrategy: document.getElementById('default-strategy')
        };
        
        const savedSettings = Utils.storage.get('outlook_register_settings', {});
        
        for (const [key, element] of Object.entries(settings)) {
            if (element && savedSettings[key] !== undefined) {
                if (element.type === 'checkbox') {
                    element.checked = savedSettings[key];
                } else {
                    element.value = savedSettings[key];
                }
            }
        }
    },

    /**
     * 保存设置
     */
    saveSettings() {
        const settings = {
            enableProxy: document.getElementById('enable-proxy')?.checked || false,
            proxyUrl: document.getElementById('proxy-url')?.value || '',
            defaultStrategy: document.getElementById('default-strategy')?.value || 'smart'
        };
        
        Utils.storage.set('outlook_register_settings', settings);
        
        UIController.showNotification('设置已保存', '应用设置已成功保存', 'success', 3000);
        
        Utils.logger.info('设置已保存', settings);
    },

    /**
     * 重置设置
     */
    resetSettings() {
        UIController.showModal(
            '确认重置设置',
            '确定要重置所有设置到默认值吗？',
            [
                {
                    text: '确认重置',
                    class: 'btn-danger',
                    onclick: () => {
                        Utils.storage.remove('outlook_register_settings');
                        this.loadSettings();
                        UIController.closeModal();
                        UIController.showNotification('设置已重置', '所有设置已重置为默认值', 'info', 3000);
                    }
                },
                {
                    text: '取消',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]
        );
    },

    /**
     * 显示欢迎信息
     */
    showWelcomeMessage() {
        const isFirstTime = !Utils.storage.get('outlook_register_welcomed', false);
        
        if (isFirstTime) {
            setTimeout(() => {
                UIController.showModal(
                    '🎉 欢迎使用Outlook注册助手',
                    `
                    <div class="welcome-content">
                        <p>感谢您使用Outlook邮箱注册助手！</p>
                        <h4>主要功能：</h4>
                        <ul>
                            <li>✨ 智能注册算法，提高成功率</li>
                            <li>🛡️ 多重反检测机制</li>
                            <li>🚀 批量注册支持</li>
                            <li>📊 详细的统计和历史记录</li>
                            <li>⚙️ 灵活的配置选项</li>
                        </ul>
                        <p class="welcome-tip">💡 提示：您可以在高级选项中调整注册策略以获得更好的效果。</p>
                    </div>
                    `,
                    [
                        {
                            text: '开始使用',
                            class: 'btn-primary',
                            onclick: () => {
                                UIController.closeModal();
                                Utils.storage.set('outlook_register_welcomed', true);
                            }
                        }
                    ]
                );
            }, 1500);
        }
    },

    /**
     * 刷新应用程序
     */
    refreshApplication() {
        Utils.logger.info('刷新应用程序');
        
        // 保存当前状态
        this.saveApplicationState();
        
        // 重新加载数据
        this.loadHistoryAndStats();
        
        // 重新初始化UI
        UIController.hideResult();
        UIController.hideProgressSection();
        
        UIController.showNotification('应用已刷新', '数据已重新加载', 'info', 3000);
    },

    /**
     * 切换调试模式
     */
    toggleDebugMode() {
        this.config.debug = !this.config.debug;
        
        Utils.logger.currentLevel = this.config.debug ? 0 : 1;
        
        this.saveConfiguration();
        
        UIController.showNotification(
            '调试模式',
            `调试模式已${this.config.debug ? '启用' : '禁用'}`,
            'info',
            3000
        );
        
        Utils.logger.info(`调试模式已${this.config.debug ? '启用' : '禁用'}`);
    },

    /**
     * 检查待处理的操作
     */
    checkPendingOperations() {
        if (OutlookRegister.isRegistering) {
            const status = OutlookRegister.getRegistrationStatus();
            Utils.logger.info('检测到正在进行的注册操作', status);
        }
    },

    /**
     * 保存应用程序状态
     */
    saveApplicationState() {
        const state = {
            currentTab: UIController.currentTab,
            config: this.config,
            timestamp: Date.now()
        };
        
        Utils.storage.set('outlook_register_app_state', state);
    },

    /**
     * 加载应用程序状态
     */
    loadApplicationState() {
        const state = Utils.storage.get('outlook_register_app_state', {});
        
        if (state.currentTab) {
            UIController.switchTab(state.currentTab);
        }
        
        if (state.config) {
            this.config = { ...this.config, ...state.config };
        }
    },

    /**
     * 保存配置
     */
    saveConfiguration() {
        Utils.storage.set('outlook_register_config', this.config);
    },

    /**
     * 初始化工具横幅
     */
    initToolBanner() {
        const toolBanner = document.querySelector('.tool-banner');
        const closeButton = document.getElementById('tool-banner-close');
        
        if (toolBanner && closeButton) {
            closeButton.addEventListener('click', () => {
                toolBanner.classList.add('hidden');
                
                // 保存用户关闭状态
                Utils.storage.set('tool_banner_closed', true);
                
                Utils.logger.info('工具横幅已关闭');
            });
            
            // 检查用户是否之前关闭过横幅
            const wasClosed = Utils.storage.get('tool_banner_closed', false);
            if (wasClosed) {
                toolBanner.classList.add('hidden');
            } else {
                // 添加脉冲动画吸引注意
                setTimeout(() => {
                    toolBanner.classList.add('pulse');
                }, 3000);
                
                // 15秒后移除脉冲动画
                setTimeout(() => {
                    toolBanner.classList.remove('pulse');
                }, 18000);
            }
        }
        
        Utils.logger.info('工具横幅初始化完成');
    },

    /**
     * 处理初始化错误
     * @param {Error} error - 错误对象
     */
    handleInitializationError(error) {
        console.error('应用初始化失败:', error);
        
        // 显示错误信息
        const errorMessage = `
            <div class="error-content">
                <h4>应用初始化失败</h4>
                <p>错误信息: ${error.message}</p>
                <p>请刷新页面重试，如果问题持续存在，请检查浏览器兼容性。</p>
            </div>
        `;
        
        document.body.innerHTML = `
            <div class="error-screen">
                <div class="error-container">
                    ${errorMessage}
                    <button onclick="location.reload()" class="btn btn-primary">刷新页面</button>
                </div>
            </div>
        `;
    },

    /**
     * 获取应用信息
     * @returns {Object} 应用信息
     */
    getAppInfo() {
        return {
            name: 'Outlook注册助手',
            version: this.version,
            initialized: this.initialized,
            config: this.config,
            uptime: this.initialized ? Date.now() - this.startTime : 0
        };
    },

    /**
     * 清理应用数据
     */
    clearAppData() {
        UIController.showModal(
            '⚠️ 清理应用数据',
            `
            <div class="warning-content">
                <p>此操作将清除以下数据：</p>
                <ul>
                    <li>所有注册历史记录</li>
                    <li>统计信息</li>
                    <li>保存的表单数据</li>
                    <li>应用设置</li>
                    <li>日志文件</li>
                </ul>
                <p><strong>此操作不可逆，请谨慎操作！</strong></p>
            </div>
            `,
            [
                {
                    text: '确认清理',
                    class: 'btn-danger',
                    onclick: () => {
                        this.executeDataClear();
                        UIController.closeModal();
                    }
                },
                {
                    text: '取消',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]
        );
    },

    /**
     * 执行数据清理
     */
    executeDataClear() {
        const keysToRemove = [
            'outlook_register_history',
            'outlook_register_stats',
            'outlook_register_form_data',
            'outlook_register_settings',
            'outlook_register_config',
            'outlook_register_app_state',
            'outlook_register_logs',
            'outlook_register_welcomed'
        ];
        
        keysToRemove.forEach(key => {
            Utils.storage.remove(key);
        });
        
        UIController.showNotification('数据已清理', '所有应用数据已清除，页面将刷新', 'success', 3000);
        
        setTimeout(() => {
            location.reload();
        }, 3000);
    }
};

// 应用启动
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 启动Outlook注册助手应用');
    
    OutlookRegisterApp.startTime = Date.now();
    
    try {
        await OutlookRegisterApp.init();
        console.log('✅ 应用启动成功');
    } catch (error) {
        console.error('❌ 应用启动失败:', error);
    }
});

// 全局错误处理
window.addEventListener('error', (event) => {
    Utils.logger.error('全局错误', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        error: event.error
    });
});

window.addEventListener('unhandledrejection', (event) => {
    Utils.logger.error('未处理的Promise拒绝', event.reason);
    event.preventDefault();
});

// 暴露应用到全局作用域以便调试
if (typeof window !== 'undefined') {
    window.App = OutlookRegisterApp;
}

console.log('✅ Main模块加载完成');

// 开发者彩蛋
console.log(`
%c
 ██████╗ ██╗   ██╗████████╗██╗      ██████╗  ██████╗ ██╗  ██╗
██╔═══██╗██║   ██║╚══██╔══╝██║     ██╔═══██╗██╔═══██╗██║ ██╔╝
██║   ██║██║   ██║   ██║   ██║     ██║   ██║██║   ██║█████╔╝ 
██║   ██║██║   ██║   ██║   ██║     ██║   ██║██║   ██║██╔═██╗ 
╚██████╔╝╚██████╔╝   ██║   ███████╗╚██████╔╝╚██████╔╝██║  ██╗
 ╚═════╝  ╚═════╝    ╚═╝   ╚══════╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═╝

注册助手 v${OutlookRegisterApp.version}
智能注册，成功率更高！

%c💡 开发者提示: 您可以通过 App 变量访问应用实例
%c🐛 调试模式: 按 Ctrl+Shift+D 切换
%c⚡ 快捷键: Ctrl+Enter 快速提交表单
`,
'color: #0078d4; font-weight: bold;',
'color: #28a745;',
'color: #ffc107;',
'color: #17a2b8;'
);
