/**
 * 自动化脚本生成器 - 生成真正可用的自动化脚本
 * 
 * 这个模块生成各种类型的自动化脚本，用户可以复制使用：
 * - 浏览器控制台脚本
 * - 用户脚本 (Tampermonkey/Greasemonkey)
 * - 书签工具 (Bookmarklet)
 * - Selenium 自动化脚本
 */

window.AutomationScripts = {
    /**
     * 初始化自动化脚本生成器
     */
    init() {
        this.addScriptGeneratorSection();
        this.bindEvents();
        Utils.logger.info('自动化脚本生成器初始化完成');
    },

    /**
     * 添加脚本生成器区域到页面
     */
    addScriptGeneratorSection() {
        const registerSection = document.querySelector('.register-section');
        if (!registerSection) return;

        const scriptSection = document.createElement('div');
        scriptSection.className = 'script-generator-section';
        scriptSection.innerHTML = `
            <div class="section-header">
                <h2>🤖 自动化脚本生成器</h2>
                <p>生成真正可用的自动化脚本，帮助您在Outlook官方网站上快速注册</p>
            </div>

            <div class="script-types">
                <div class="script-type-card" data-type="console">
                    <div class="script-icon">
                        <i class="fas fa-terminal"></i>
                    </div>
                    <h3>浏览器控制台脚本</h3>
                    <p>在outlook.com页面按F12，粘贴到控制台运行</p>
                    <button class="generate-script-btn" data-script="console">
                        <i class="fas fa-code"></i> 生成控制台脚本
                    </button>
                </div>

                <div class="script-type-card" data-type="userscript">
                    <div class="script-icon">
                        <i class="fas fa-user-cog"></i>
                    </div>
                    <h3>用户脚本</h3>
                    <p>适用于Tampermonkey/Greasemonkey浏览器扩展</p>
                    <button class="generate-script-btn" data-script="userscript">
                        <i class="fas fa-puzzle-piece"></i> 生成用户脚本
                    </button>
                </div>

                <div class="script-type-card" data-type="bookmarklet">
                    <div class="script-icon">
                        <i class="fas fa-bookmark"></i>
                    </div>
                    <h3>书签工具</h3>
                    <p>保存为书签，在任何页面点击即可使用</p>
                    <button class="generate-script-btn" data-script="bookmarklet">
                        <i class="fas fa-star"></i> 生成书签工具
                    </button>
                </div>

                <div class="script-type-card" data-type="selenium">
                    <div class="script-icon">
                        <i class="fas fa-robot"></i>
                    </div>
                    <h3>Selenium脚本</h3>
                    <p>Python Selenium自动化测试脚本</p>
                    <button class="generate-script-btn" data-script="selenium">
                        <i class="fas fa-python"></i> 生成Selenium脚本
                    </button>
                </div>
            </div>

            <div class="script-actions">
                <button class="open-outlook-btn" id="open-outlook">
                    <i class="fas fa-external-link-alt"></i>
                    打开Outlook注册页面
                </button>
                <button class="copy-data-btn" id="copy-form-data">
                    <i class="fas fa-copy"></i>
                    复制当前表单数据
                </button>
            </div>
        `;

        registerSection.appendChild(scriptSection);
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 生成脚本按钮事件
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('generate-script-btn')) {
                const scriptType = e.target.getAttribute('data-script');
                this.generateScript(scriptType);
            }
        });

        // 打开Outlook按钮
        document.getElementById('open-outlook')?.addEventListener('click', () => {
            this.openOutlookRegistration();
        });

        // 复制表单数据按钮
        document.getElementById('copy-form-data')?.addEventListener('click', () => {
            this.copyCurrentFormData();
        });
    },

    /**
     * 生成指定类型的脚本
     * @param {string} type - 脚本类型
     */
    generateScript(type) {
        const formData = this.getCurrentFormData();
        let script = '';
        let title = '';
        let language = 'javascript';

        switch (type) {
            case 'console':
                script = this.generateConsoleScript(formData);
                title = '浏览器控制台脚本';
                break;
            case 'userscript':
                script = this.generateUserScript(formData);
                title = '用户脚本 (Tampermonkey)';
                break;
            case 'bookmarklet':
                script = this.generateBookmarklet(formData);
                title = '书签工具代码';
                break;
            case 'selenium':
                script = this.generateSeleniumScript(formData);
                title = 'Selenium Python脚本';
                language = 'python';
                break;
            default:
                return;
        }

        this.showScriptModal(title, script, language, type);
    },

    /**
     * 获取当前表单数据
     * @returns {Object} 表单数据
     */
    getCurrentFormData() {
        const form = document.getElementById('register-form');
        if (!form) return {};

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // 如果表单为空，生成示例数据
        if (!data.username) {
            if (window.AutoFill) {
                return AutoFill.generateCompleteUserData();
            } else {
                return {
                    username: 'example_user_' + Math.floor(Math.random() * 1000),
                    password: 'SecurePass123!',
                    firstName: 'Zhang',
                    lastName: 'Wei',
                    country: 'CN',
                    birthday: '1990-01-01'
                };
            }
        }

        return data;
    },

    /**
     * 生成浏览器控制台脚本
     * @param {Object} data - 表单数据
     * @returns {string} 脚本代码
     */
    generateConsoleScript(data) {
        return `// Outlook注册自动填充脚本
// 使用方法：在outlook.com注册页面按F12打开控制台，粘贴此代码并回车

(function() {
    'use strict';
    
    console.log('🤖 Outlook注册自动填充脚本已启动');
    
    // 注册数据
    const registrationData = {
        username: '${data.username || ''}',
        password: '${data.password || ''}',
        firstName: '${data.firstName || ''}',
        lastName: '${data.lastName || ''}',
        country: '${data.country || 'CN'}',
        birthday: '${data.birthday || ''}'
    };
    
    // 等待页面加载
    function waitForElement(selector, timeout = 10000) {
        return new Promise((resolve, reject) => {
            const startTime = Date.now();
            
            function check() {
                const element = document.querySelector(selector);
                if (element) {
                    resolve(element);
                } else if (Date.now() - startTime > timeout) {
                    reject(new Error(\`Element \${selector} not found within \${timeout}ms\`));
                } else {
                    setTimeout(check, 100);
                }
            }
            
            check();
        });
    }
    
    // 模拟人工输入
    function humanType(element, text, delay = 100) {
        return new Promise((resolve) => {
            element.focus();
            element.value = '';
            
            let index = 0;
            function typeNext() {
                if (index < text.length) {
                    element.value += text[index];
                    element.dispatchEvent(new Event('input', { bubbles: true }));
                    index++;
                    setTimeout(typeNext, delay + Math.random() * 50);
                } else {
                    element.dispatchEvent(new Event('change', { bubbles: true }));
                    resolve();
                }
            }
            
            setTimeout(typeNext, 200);
        });
    }
    
    // 自动填充函数
    async function autoFill() {
        try {
            console.log('⏳ 开始自动填充...');
            
            // 常见的Outlook注册页面选择器
            const selectors = {
                username: [
                    'input[name="MemberName"]',
                    'input[type="email"]',
                    'input[placeholder*="email"]',
                    'input[id*="username"]',
                    'input[id*="email"]'
                ],
                password: [
                    'input[name="Password"]',
                    'input[type="password"]',
                    'input[id*="password"]'
                ],
                firstName: [
                    'input[name="FirstName"]',
                    'input[id*="firstname"]',
                    'input[id*="first"]'
                ],
                lastName: [
                    'input[name="LastName"]',
                    'input[id*="lastname"]',
                    'input[id*="last"]'
                ],
                country: [
                    'select[name="Country"]',
                    'select[id*="country"]'
                ]
            };
            
            // 填充用户名
            for (const selector of selectors.username) {
                try {
                    const element = await waitForElement(selector, 2000);
                    if (element && registrationData.username) {
                        await humanType(element, registrationData.username);
                        console.log('✅ 用户名已填充');
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            // 填充密码
            for (const selector of selectors.password) {
                try {
                    const element = await waitForElement(selector, 2000);
                    if (element && registrationData.password) {
                        await humanType(element, registrationData.password);
                        console.log('✅ 密码已填充');
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            // 填充名字
            for (const selector of selectors.firstName) {
                try {
                    const element = await waitForElement(selector, 2000);
                    if (element && registrationData.firstName) {
                        await humanType(element, registrationData.firstName);
                        console.log('✅ 名字已填充');
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            // 填充姓氏
            for (const selector of selectors.lastName) {
                try {
                    const element = await waitForElement(selector, 2000);
                    if (element && registrationData.lastName) {
                        await humanType(element, registrationData.lastName);
                        console.log('✅ 姓氏已填充');
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            // 填充国家
            for (const selector of selectors.country) {
                try {
                    const element = await waitForElement(selector, 2000);
                    if (element && registrationData.country) {
                        element.value = registrationData.country;
                        element.dispatchEvent(new Event('change', { bubbles: true }));
                        console.log('✅ 国家已填充');
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            console.log('🎉 自动填充完成！');
            console.log('💡 提示：如果某些字段未填充，可能是页面结构已更新，请手动填写。');
            
        } catch (error) {
            console.error('❌ 自动填充出错:', error);
        }
    }
    
    // 开始执行
    autoFill();
    
})();`;
    },

    /**
     * 生成用户脚本
     * @param {Object} data - 表单数据  
     * @returns {string} 脚本代码
     */
    generateUserScript(data) {
        return `// ==UserScript==
// @name         Outlook注册自动填充助手
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  自动填充Outlook注册表单
// @author       You
// @match        https://outlook.com/*
// @match        https://signup.live.com/*
// @match        https://account.microsoft.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';
    
    // 注册数据
    const registrationData = {
        username: '${data.username || ''}',
        password: '${data.password || ''}',
        firstName: '${data.firstName || ''}',
        lastName: '${data.lastName || ''}',
        country: '${data.country || 'CN'}',
        birthday: '${data.birthday || ''}'
    };
    
    // 添加控制面板
    function addControlPanel() {
        const panel = document.createElement('div');
        panel.id = 'outlook-helper-panel';
        panel.style.cssText = \`
            position: fixed;
            top: 20px;
            right: 20px;
            background: #fff;
            border: 2px solid #0078d4;
            border-radius: 8px;
            padding: 15px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            font-family: Arial, sans-serif;
            font-size: 14px;
            width: 250px;
        \`;
        
        panel.innerHTML = \`
            <div style="font-weight: bold; color: #0078d4; margin-bottom: 10px;">
                🤖 Outlook注册助手
            </div>
            <button id="auto-fill-btn" style="
                width: 100%; 
                padding: 8px; 
                background: #0078d4; 
                color: white; 
                border: none; 
                border-radius: 4px; 
                cursor: pointer;
                margin-bottom: 5px;
            ">
                自动填充表单
            </button>
            <button id="close-panel-btn" style="
                width: 100%; 
                padding: 8px; 
                background: #ccc; 
                color: black; 
                border: none; 
                border-radius: 4px; 
                cursor: pointer;
            ">
                关闭面板
            </button>
        \`;
        
        document.body.appendChild(panel);
        
        // 绑定事件
        document.getElementById('auto-fill-btn').onclick = autoFillForm;
        document.getElementById('close-panel-btn').onclick = () => panel.remove();
    }
    
    // 自动填充表单
    function autoFillForm() {
        console.log('开始自动填充...');
        
        // 填充逻辑（与控制台脚本相同）
        const fields = [
            { selectors: ['input[name="MemberName"]', 'input[type="email"]'], value: registrationData.username },
            { selectors: ['input[name="Password"]', 'input[type="password"]'], value: registrationData.password },
            { selectors: ['input[name="FirstName"]'], value: registrationData.firstName },
            { selectors: ['input[name="LastName"]'], value: registrationData.lastName }
        ];
        
        fields.forEach(field => {
            for (const selector of field.selectors) {
                const element = document.querySelector(selector);
                if (element && field.value) {
                    element.value = field.value;
                    element.dispatchEvent(new Event('input', { bubbles: true }));
                    element.dispatchEvent(new Event('change', { bubbles: true }));
                    console.log(\`已填充: \${selector}\`);
                    break;
                }
            }
        });
        
        alert('自动填充完成！请检查并提交表单。');
    }
    
    // 页面加载完成后添加控制面板
    setTimeout(addControlPanel, 2000);
    
})();`;
    },

    /**
     * 生成书签工具
     * @param {Object} data - 表单数据
     * @returns {string} 书签代码
     */
    generateBookmarklet(data) {
        const script = `
javascript:(function(){
    const data = {
        username: '${data.username || ''}',
        password: '${data.password || ''}',
        firstName: '${data.firstName || ''}',
        lastName: '${data.lastName || ''}'
    };
    
    function fillForm() {
        const fields = [
            {sel: 'input[name="MemberName"], input[type="email"]', val: data.username},
            {sel: 'input[name="Password"], input[type="password"]', val: data.password},
            {sel: 'input[name="FirstName"]', val: data.firstName},
            {sel: 'input[name="LastName"]', val: data.lastName}
        ];
        
        let filled = 0;
        fields.forEach(f => {
            const el = document.querySelector(f.sel);
            if (el && f.val) {
                el.value = f.val;
                el.dispatchEvent(new Event('input', {bubbles: true}));
                filled++;
            }
        });
        
        alert('已填充 ' + filled + ' 个字段！');
    }
    
    fillForm();
})();
        `.trim().replace(/\s+/g, ' ');

        return script;
    },

    /**
     * 生成Selenium脚本
     * @param {Object} data - 表单数据
     * @returns {string} Python代码
     */
    generateSeleniumScript(data) {
        return `#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Outlook邮箱注册自动化脚本
使用Selenium WebDriver自动化浏览器操作

安装依赖：
pip install selenium webdriver-manager

使用方法：
python outlook_register.py
"""

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.service import Service
import time
import random

class OutlookRegister:
    def __init__(self):
        # 配置Chrome选项
        options = webdriver.ChromeOptions()
        options.add_argument('--no-sandbox')
        options.add_argument('--disable-dev-shm-usage')
        options.add_argument('--disable-blink-features=AutomationControlled')
        options.add_experimental_option("excludeSwitches", ["enable-automation"])
        options.add_experimental_option('useAutomationExtension', False)
        
        # 初始化WebDriver
        service = Service(ChromeDriverManager().install())
        self.driver = webdriver.Chrome(service=service, options=options)
        self.driver.execute_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
        
        self.wait = WebDriverWait(self.driver, 20)
        
        # 注册数据
        self.registration_data = {
            'username': '${data.username || 'example_user'}',
            'password': '${data.password || 'SecurePass123!'}',
            'first_name': '${data.firstName || 'Zhang'}',
            'last_name': '${data.lastName || 'Wei'}',
            'country': '${data.country || 'CN'}',
            'birth_year': '${data.birthday ? data.birthday.split('-')[0] : '1990'}',
            'birth_month': '${data.birthday ? data.birthday.split('-')[1] : '01'}',
            'birth_day': '${data.birthday ? data.birthday.split('-')[2] : '01'}'
        }
    
    def human_delay(self, min_delay=1, max_delay=3):
        """模拟人类操作延迟"""
        time.sleep(random.uniform(min_delay, max_delay))
    
    def human_type(self, element, text, delay_range=(0.05, 0.2)):
        """模拟人类打字"""
        element.clear()
        for char in text:
            element.send_keys(char)
            time.sleep(random.uniform(*delay_range))
    
    def register(self):
        """执行注册流程"""
        try:
            print("🚀 开始Outlook邮箱注册...")
            
            # 访问注册页面
            print("📱 正在访问注册页面...")
            self.driver.get("https://signup.live.com/signup")
            self.human_delay()
            
            # 填写用户名
            print("👤 正在填写用户名...")
            username_field = self.wait.until(
                EC.presence_of_element_located((By.NAME, "MemberName"))
            )
            self.human_type(username_field, self.registration_data['username'])
            self.human_delay()
            
            # 填写密码
            print("🔐 正在填写密码...")
            password_field = self.driver.find_element(By.NAME, "Password")
            self.human_type(password_field, self.registration_data['password'])
            self.human_delay()
            
            # 填写名字
            print("📝 正在填写个人信息...")
            first_name_field = self.driver.find_element(By.NAME, "FirstName")
            self.human_type(first_name_field, self.registration_data['first_name'])
            self.human_delay()
            
            # 填写姓氏
            last_name_field = self.driver.find_element(By.NAME, "LastName")
            self.human_type(last_name_field, self.registration_data['last_name'])
            self.human_delay()
            
            # 选择国家
            print("🌍 正在选择国家...")
            country_select = Select(self.driver.find_element(By.NAME, "Country"))
            country_select.select_by_value(self.registration_data['country'])
            self.human_delay()
            
            # 填写生日
            print("📅 正在填写生日...")
            birth_month = Select(self.driver.find_element(By.NAME, "BirthMonth"))
            birth_month.select_by_value(self.registration_data['birth_month'])
            
            birth_day = Select(self.driver.find_element(By.NAME, "BirthDay"))
            birth_day.select_by_value(self.registration_data['birth_day'])
            
            birth_year_field = self.driver.find_element(By.NAME, "BirthYear")
            self.human_type(birth_year_field, self.registration_data['birth_year'])
            self.human_delay()
            
            print("✅ 表单填写完成！")
            print("⚠️  请手动完成验证码和其他验证步骤")
            print("🔍 脚本将保持浏览器打开状态，您可以手动继续...")
            
            # 可选择是否自动提交（建议手动确认）
            # submit_btn = self.driver.find_element(By.ID, "iSignupAction")
            # submit_btn.click()
            
            # 保持浏览器打开
            input("按回车键关闭浏览器...")
            
        except Exception as e:
            print(f"❌ 注册过程中出现错误: {e}")
        finally:
            self.driver.quit()

if __name__ == "__main__":
    register_bot = OutlookRegister()
    register_bot.register()`;
    },

    /**
     * 显示脚本模态框
     * @param {string} title - 标题
     * @param {string} script - 脚本内容
     * @param {string} language - 代码语言
     * @param {string} type - 脚本类型
     */
    showScriptModal(title, script, language, type) {
        const instructions = this.getScriptInstructions(type);
        
        const content = `
            <div class="script-modal-content">
                <div class="script-instructions">
                    <h4>📋 使用说明</h4>
                    <div class="instructions-text">${instructions}</div>
                </div>
                
                <div class="script-code-section">
                    <div class="code-header">
                        <h4>📜 生成的脚本代码</h4>
                        <button class="copy-code-btn" id="copy-script-code">
                            <i class="fas fa-copy"></i> 复制代码
                        </button>
                    </div>
                    <pre class="script-code" id="script-code-content"><code class="language-${language}">${this.escapeHtml(script)}</code></pre>
                </div>
                
                ${type === 'bookmarklet' ? `
                    <div class="bookmarklet-section">
                        <h4>🔖 创建书签</h4>
                        <p>1. 复制上面的代码</p>
                        <p>2. 在浏览器中创建新书签</p>
                        <p>3. 将代码粘贴为书签地址</p>
                        <p>4. 在outlook.com页面点击书签即可使用</p>
                    </div>
                ` : ''}
            </div>
        `;

        UIController.showModal(title, content, [
            {
                text: '复制代码',
                class: 'btn-primary',
                onclick: () => {
                    Utils.copyToClipboard(script);
                    UIController.showNotification('代码已复制', '脚本代码已复制到剪贴板', 'success', 3000);
                }
            },
            {
                text: '打开Outlook',
                class: 'btn-success',
                onclick: () => {
                    window.open('https://signup.live.com/signup', '_blank');
                }
            },
            {
                text: '关闭',
                class: 'btn-secondary',
                onclick: () => UIController.closeModal()
            }
        ]);

        // 绑定复制按钮事件
        setTimeout(() => {
            const copyBtn = document.getElementById('copy-script-code');
            if (copyBtn) {
                copyBtn.onclick = () => {
                    Utils.copyToClipboard(script);
                    UIController.showNotification('代码已复制', '脚本代码已复制到剪贴板', 'success', 3000);
                };
            }
        }, 500);
    },

    /**
     * 获取脚本使用说明
     * @param {string} type - 脚本类型
     * @returns {string} 说明文本
     */
    getScriptInstructions(type) {
        const instructions = {
            console: `
                <ol>
                    <li>打开 <a href="https://signup.live.com/signup" target="_blank">Outlook注册页面</a></li>
                    <li>按 <kbd>F12</kbd> 打开开发者工具</li>
                    <li>切换到 <strong>Console</strong> 标签页</li>
                    <li>复制下方脚本代码并粘贴到控制台</li>
                    <li>按 <kbd>Enter</kbd> 执行脚本</li>
                    <li>脚本将自动填充表单字段</li>
                </ol>
            `,
            userscript: `
                <ol>
                    <li>安装 <a href="https://tampermonkey.net/" target="_blank">Tampermonkey</a> 浏览器扩展</li>
                    <li>点击 Tampermonkey 图标 → 创建新脚本</li>
                    <li>删除默认代码，粘贴下方生成的脚本</li>
                    <li>按 <kbd>Ctrl+S</kbd> 保存脚本</li>
                    <li>访问 Outlook 注册页面，脚本将自动运行</li>
                    <li>点击页面右上角的控制面板使用功能</li>
                </ol>
            `,
            bookmarklet: `
                <ol>
                    <li>复制下方的完整书签代码</li>
                    <li>在浏览器中按 <kbd>Ctrl+Shift+O</kbd> 打开书签管理</li>
                    <li>创建新书签，名称设为"Outlook填充工具"</li>
                    <li>将复制的代码粘贴为书签的URL地址</li>
                    <li>在 Outlook 注册页面点击此书签即可自动填充</li>
                </ol>
            `,
            selenium: `
                <ol>
                    <li>确保已安装 Python 3.6+</li>
                    <li>安装依赖：<code>pip install selenium webdriver-manager</code></li>
                    <li>将下方代码保存为 <code>outlook_register.py</code></li>
                    <li>在命令行运行：<code>python outlook_register.py</code></li>
                    <li>脚本将自动打开浏览器并填充表单</li>
                    <li>手动完成验证码等步骤</li>
                </ol>
            `
        };

        return instructions[type] || '';
    },

    /**
     * 转义HTML特殊字符
     * @param {string} text - 原始文本
     * @returns {string} 转义后的文本
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * 打开Outlook注册页面
     */
    openOutlookRegistration() {
        const url = 'https://signup.live.com/signup';
        const newWindow = window.open(url, '_blank', 'width=1200,height=800');
        
        if (newWindow) {
            UIController.showNotification(
                'Outlook页面已打开', 
                '请在新窗口中使用生成的脚本', 
                'success', 
                5000
            );
        } else {
            UIController.showNotification(
                '无法打开窗口', 
                '请手动访问: ' + url, 
                'warning', 
                8000
            );
        }
    },

    /**
     * 复制当前表单数据
     */
    copyCurrentFormData() {
        const data = this.getCurrentFormData();
        const dataText = `
Outlook注册信息：
用户名: ${data.username || '(未填写)'}
密码: ${data.password || '(未填写)'}
名字: ${data.firstName || '(未填写)'}
姓氏: ${data.lastName || '(未填写)'}
国家: ${data.country || '(未填写)'}
生日: ${data.birthday || '(未填写)'}
        `.trim();

        Utils.copyToClipboard(dataText).then(success => {
            if (success) {
                UIController.showNotification('数据已复制', '表单数据已复制到剪贴板', 'success', 3000);
            } else {
                UIController.showNotification('复制失败', '请手动复制数据', 'error', 3000);
            }
        });
    }
};

// 添加脚本生成器样式
const scriptGeneratorStyle = document.createElement('style');
scriptGeneratorStyle.textContent = `
.script-generator-section {
    background: linear-gradient(135deg, #e3f2fd 0%, #f0f8ff 100%);
    border: 2px solid #2196f3;
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-xxl);
    margin: var(--spacing-xxl) 0;
}

.script-generator-section .section-header {
    text-align: center;
    margin-bottom: var(--spacing-xl);
}

.script-generator-section .section-header h2 {
    color: #1976d2;
    margin-bottom: var(--spacing-sm);
}

.script-types {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--spacing-lg);
    margin-bottom: var(--spacing-xl);
}

.script-type-card {
    background: white;
    border: 1px solid #e0e0e0;
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-lg);
    text-align: center;
    box-shadow: var(--shadow-sm);
    transition: all var(--transition-fast);
}

.script-type-card:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
    border-color: #2196f3;
}

.script-icon {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #2196f3, #1976d2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: var(--font-size-xl);
    margin: 0 auto var(--spacing-md);
}

.script-type-card h3 {
    margin: 0 0 var(--spacing-sm) 0;
    color: var(--text-primary);
    font-size: var(--font-size-md);
}

.script-type-card p {
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
    margin-bottom: var(--spacing-md);
    line-height: 1.5;
}

.generate-script-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-xs);
    width: 100%;
    padding: var(--spacing-sm) var(--spacing-md);
    background: linear-gradient(135deg, #2196f3, #1976d2);
    color: white;
    border: none;
    border-radius: var(--border-radius);
    font-size: var(--font-size-sm);
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
}

.generate-script-btn:hover {
    background: linear-gradient(135deg, #1976d2, #1565c0);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
}

.script-actions {
    display: flex;
    justify-content: center;
    gap: var(--spacing-md);
    flex-wrap: wrap;
}

.open-outlook-btn,
.copy-data-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-md) var(--spacing-lg);
    border: none;
    border-radius: var(--border-radius);
    font-size: var(--font-size-md);
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
}

.open-outlook-btn {
    background: linear-gradient(135deg, #4caf50, #388e3c);
    color: white;
}

.open-outlook-btn:hover {
    background: linear-gradient(135deg, #388e3c, #2e7d32);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.copy-data-btn {
    background: linear-gradient(135deg, #ff9800, #f57c00);
    color: white;
}

.copy-data-btn:hover {
    background: linear-gradient(135deg, #f57c00, #ef6c00);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.script-modal-content {
    max-height: 70vh;
    overflow-y: auto;
}

.script-instructions {
    background: #f5f5f5;
    border-radius: var(--border-radius);
    padding: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
}

.script-instructions h4 {
    margin: 0 0 var(--spacing-sm) 0;
    color: var(--text-primary);
}

.instructions-text ol {
    margin: 0;
    padding-left: var(--spacing-lg);
}

.instructions-text li {
    margin-bottom: var(--spacing-xs);
    line-height: 1.5;
}

.instructions-text kbd {
    background: #e0e0e0;
    padding: 2px 6px;
    border-radius: 3px;
    font-family: monospace;
    font-size: var(--font-size-xs);
}

.instructions-text code {
    background: #f5f5f5;
    padding: 2px 6px;
    border-radius: 3px;
    font-family: monospace;
    font-size: var(--font-size-xs);
}

.code-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-sm);
}

.code-header h4 {
    margin: 0;
    color: var(--text-primary);
}

.copy-code-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
    padding: var(--spacing-xs) var(--spacing-sm);
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--border-radius-sm);
    font-size: var(--font-size-xs);
    cursor: pointer;
    transition: all var(--transition-fast);
}

.copy-code-btn:hover {
    background: var(--primary-hover);
}

.script-code {
    background: #f8f8f8;
    border: 1px solid #e0e0e0;
    border-radius: var(--border-radius);
    padding: var(--spacing-md);
    overflow-x: auto;
    max-height: 400px;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
    font-size: var(--font-size-xs);
    line-height: 1.4;
    white-space: pre-wrap;
}

.bookmarklet-section {
    background: #fff3e0;
    border: 1px solid #ffb74d;
    border-radius: var(--border-radius);
    padding: var(--spacing-md);
    margin-top: var(--spacing-lg);
}

.bookmarklet-section h4 {
    margin: 0 0 var(--spacing-sm) 0;
    color: #e65100;
}

.bookmarklet-section p {
    margin: var(--spacing-xs) 0;
    font-size: var(--font-size-sm);
    line-height: 1.5;
}

@media (max-width: 768px) {
    .script-types {
        grid-template-columns: 1fr;
    }
    
    .script-actions {
        flex-direction: column;
        align-items: stretch;
    }
    
    .open-outlook-btn,
    .copy-data-btn {
        justify-content: center;
    }
}
`;

document.head.appendChild(scriptGeneratorStyle);

Utils.logger.info('自动化脚本生成器已加载');

console.log('✅ AutomationScripts模块加载完成');
