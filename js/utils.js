/**
 * 工具函数模块 - 提供通用的辅助功能
 */

// 全局工具对象
window.Utils = {
    /**
     * 生成随机字符串
     * @param {number} length - 长度
     * @param {string} chars - 可选字符集
     * @returns {string} 随机字符串
     */
    generateRandomString(length = 8, chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    },

    /**
     * 生成安全密码
     * @param {number} length - 密码长度
     * @returns {string} 安全密码
     */
    generateSecurePassword(length = 12) {
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*';
        
        let password = '';
        password += this.getRandomChar(lowercase);
        password += this.getRandomChar(uppercase);
        password += this.getRandomChar(numbers);
        password += this.getRandomChar(symbols);
        
        const allChars = lowercase + uppercase + numbers + symbols;
        for (let i = 4; i < length; i++) {
            password += this.getRandomChar(allChars);
        }
        
        return this.shuffleString(password);
    },

    /**
     * 获取随机字符
     * @param {string} str - 字符串
     * @returns {string} 随机字符
     */
    getRandomChar(str) {
        return str.charAt(Math.floor(Math.random() * str.length));
    },

    /**
     * 打乱字符串
     * @param {string} str - 要打乱的字符串
     * @returns {string} 打乱后的字符串
     */
    shuffleString(str) {
        const arr = str.split('');
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join('');
    },

    /**
     * 生成智能用户名
     * @param {string} baseName - 基础名称
     * @returns {string[]} 用户名建议列表
     */
    generateSmartUsernames(baseName = '') {
        const suggestions = [];
        const currentYear = new Date().getFullYear();
        
        if (!baseName) {
            const commonNames = ['alex', 'mike', 'john', 'sarah', 'emma', 'david', 'lisa', 'mark'];
            baseName = commonNames[Math.floor(Math.random() * commonNames.length)];
        }
        
        // 基础建议
        suggestions.push(baseName);
        suggestions.push(baseName + this.generateRandomString(3, '0123456789'));
        suggestions.push(baseName + currentYear);
        suggestions.push(baseName + '_' + this.generateRandomString(4, 'abcdefghijklmnopqrstuvwxyz'));
        
        // 创意组合
        const prefixes = ['smart', 'cool', 'super', 'pro', 'top'];
        const suffixes = ['user', 'mail', 'acc', 'box', '2024'];
        
        suggestions.push(prefixes[Math.floor(Math.random() * prefixes.length)] + baseName);
        suggestions.push(baseName + suffixes[Math.floor(Math.random() * suffixes.length)]);
        
        return [...new Set(suggestions)]; // 去重
    },

    /**
     * 延时函数
     * @param {number} ms - 毫秒数
     * @returns {Promise} 延时Promise
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * 随机延时
     * @param {number} min - 最小毫秒数
     * @param {number} max - 最大毫秒数
     * @returns {Promise} 延时Promise
     */
    randomDelay(min = 1000, max = 3000) {
        const delay = Math.random() * (max - min) + min;
        return this.delay(delay);
    },

    /**
     * 格式化时间戳
     * @param {Date|number} date - 时间
     * @returns {string} 格式化的时间字符串
     */
    formatTimestamp(date = new Date()) {
        if (typeof date === 'number') {
            date = new Date(date);
        }
        
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },

    /**
     * 获取相对时间
     * @param {Date|number} date - 时间
     * @returns {string} 相对时间字符串
     */
    getRelativeTime(date) {
        const now = new Date();
        const diff = now - new Date(date);
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        if (minutes < 1) return '刚刚';
        if (minutes < 60) return `${minutes}分钟前`;
        if (hours < 24) return `${hours}小时前`;
        if (days < 30) return `${days}天前`;
        
        return this.formatTimestamp(date).split(' ')[0];
    },

    /**
     * 本地存储操作
     */
    storage: {
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.error('Storage set error:', error);
                return false;
            }
        },

        get(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (error) {
                console.error('Storage get error:', error);
                return defaultValue;
            }
        },

        remove(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (error) {
                console.error('Storage remove error:', error);
                return false;
            }
        },

        clear() {
            try {
                localStorage.clear();
                return true;
            } catch (error) {
                console.error('Storage clear error:', error);
                return false;
            }
        }
    },

    /**
     * 复制到剪贴板
     * @param {string} text - 要复制的文本
     * @returns {Promise<boolean>} 复制是否成功
     */
    async copyToClipboard(text) {
        try {
            if (navigator.clipboard) {
                await navigator.clipboard.writeText(text);
                return true;
            } else {
                // 兼容旧版浏览器
                const textArea = document.createElement('textarea');
                textArea.value = text;
                textArea.style.position = 'fixed';
                textArea.style.opacity = '0';
                document.body.appendChild(textArea);
                textArea.select();
                const success = document.execCommand('copy');
                document.body.removeChild(textArea);
                return success;
            }
        } catch (error) {
            console.error('Copy to clipboard error:', error);
            return false;
        }
    },

    /**
     * 下载文件
     * @param {string} content - 文件内容
     * @param {string} filename - 文件名
     * @param {string} mimeType - MIME类型
     */
    downloadFile(content, filename, mimeType = 'text/plain') {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    },

    /**
     * 防抖函数
     * @param {Function} func - 要防抖的函数
     * @param {number} wait - 等待时间
     * @returns {Function} 防抖后的函数
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * 节流函数
     * @param {Function} func - 要节流的函数
     * @param {number} limit - 限制间隔
     * @returns {Function} 节流后的函数
     */
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * 检测浏览器信息
     * @returns {Object} 浏览器信息
     */
    getBrowserInfo() {
        const userAgent = navigator.userAgent;
        const browsers = {
            chrome: /chrome/i.test(userAgent),
            firefox: /firefox/i.test(userAgent),
            safari: /safari/i.test(userAgent) && !/chrome/i.test(userAgent),
            edge: /edge/i.test(userAgent),
            ie: /msie|trident/i.test(userAgent)
        };
        
        const os = {
            windows: /windows/i.test(userAgent),
            mac: /macintosh/i.test(userAgent),
            linux: /linux/i.test(userAgent),
            android: /android/i.test(userAgent),
            ios: /iphone|ipad|ipod/i.test(userAgent)
        };
        
        return {
            browsers,
            os,
            mobile: /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent),
            userAgent
        };
    },

    /**
     * 生成UUID
     * @returns {string} UUID
     */
    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    },

    /**
     * 获取随机User-Agent
     * @returns {string} User-Agent字符串
     */
    getRandomUserAgent() {
        const userAgents = [
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0',
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
            'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        ];
        
        return userAgents[Math.floor(Math.random() * userAgents.length)];
    },

    /**
     * 模拟人类输入
     * @param {HTMLElement} element - 输入元素
     * @param {string} text - 要输入的文本
     * @param {number} speed - 输入速度(ms/字符)
     */
    async simulateHumanTyping(element, text, speed = 100) {
        element.focus();
        element.value = '';
        
        for (let i = 0; i < text.length; i++) {
            element.value += text[i];
            element.dispatchEvent(new Event('input', { bubbles: true }));
            await this.delay(Math.random() * speed + speed/2);
        }
        
        element.dispatchEvent(new Event('change', { bubbles: true }));
    },

    /**
     * 获取随机IP地址
     * @returns {string} 随机IP地址
     */
    getRandomIP() {
        return Array.from({length: 4}, () => Math.floor(Math.random() * 256)).join('.');
    },

    /**
     * 生成假的设备指纹
     * @returns {Object} 设备指纹信息
     */
    generateDeviceFingerprint() {
        const screens = [
            { width: 1920, height: 1080 },
            { width: 1366, height: 768 },
            { width: 1440, height: 900 },
            { width: 1280, height: 1024 },
            { width: 1600, height: 900 }
        ];
        
        const screen = screens[Math.floor(Math.random() * screens.length)];
        const timezones = [-8, -7, -6, -5, -4, 0, 1, 8, 9];
        
        return {
            screen: screen,
            timezone: timezones[Math.floor(Math.random() * timezones.length)],
            language: ['en-US', 'zh-CN', 'ja-JP', 'ko-KR'][Math.floor(Math.random() * 4)],
            platform: ['Win32', 'MacIntel', 'Linux x86_64'][Math.floor(Math.random() * 3)],
            cookieEnabled: true,
            doNotTrack: Math.random() > 0.5,
            plugins: Math.floor(Math.random() * 20) + 5
        };
    },

    /**
     * 错误处理和日志记录
     */
    logger: {
        levels: {
            DEBUG: 0,
            INFO: 1,
            WARN: 2,
            ERROR: 3
        },
        
        currentLevel: 1, // INFO
        
        log(level, message, ...args) {
            if (this.levels[level] >= this.currentLevel) {
                const timestamp = new Date().toISOString();
                const logMessage = `[${timestamp}] [${level}] ${message}`;
                
                switch (level) {
                    case 'DEBUG':
                    case 'INFO':
                        console.log(logMessage, ...args);
                        break;
                    case 'WARN':
                        console.warn(logMessage, ...args);
                        break;
                    case 'ERROR':
                        console.error(logMessage, ...args);
                        break;
                }
                
                // 保存到本地存储
                this.saveToStorage(level, message, args);
            }
        },
        
        debug(message, ...args) {
            this.log('DEBUG', message, ...args);
        },
        
        info(message, ...args) {
            this.log('INFO', message, ...args);
        },
        
        warn(message, ...args) {
            this.log('WARN', message, ...args);
        },
        
        error(message, ...args) {
            this.log('ERROR', message, ...args);
        },
        
        saveToStorage(level, message, args) {
            try {
                const logs = JSON.parse(localStorage.getItem('outlook_register_logs') || '[]');
                logs.push({
                    timestamp: Date.now(),
                    level,
                    message,
                    args: args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg))
                });
                
                // 只保留最近1000条日志
                if (logs.length > 1000) {
                    logs.splice(0, logs.length - 1000);
                }
                
                localStorage.setItem('outlook_register_logs', JSON.stringify(logs));
            } catch (error) {
                console.error('Failed to save log to storage:', error);
            }
        },
        
        getLogs() {
            try {
                return JSON.parse(localStorage.getItem('outlook_register_logs') || '[]');
            } catch (error) {
                console.error('Failed to get logs from storage:', error);
                return [];
            }
        },
        
        clearLogs() {
            localStorage.removeItem('outlook_register_logs');
        }
    }
};

// 初始化日志系统
Utils.logger.info('工具模块已加载');

console.log('✅ Utils模块加载完成');
