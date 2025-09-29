/**
 * 真实注册指导模块 - 提供真实Outlook注册的指导信息
 */

window.RealRegisterGuide = {
    /**
     * 显示真实注册指导
     */
    showRealRegistrationGuide() {
        const guideContent = `
            <div class="real-register-guide">
                <div class="guide-header">
                    <i class="fas fa-rocket"></i>
                    <h3>真实Outlook邮箱注册指导</h3>
                </div>
                
                <div class="guide-content">
                    <div class="guide-section">
                        <h4>📝 注册步骤</h4>
                        <ol class="guide-steps">
                            <li>访问 <a href="https://outlook.com" target="_blank" rel="noopener noreferrer">https://outlook.com</a></li>
                            <li>点击"创建免费帐户"按钮</li>
                            <li>选择获取新的电子邮件地址</li>
                            <li>填写您希望的用户名（可参考本工具生成的建议）</li>
                            <li>设置强密码（可使用本工具生成的安全密码）</li>
                            <li>填写真实的个人信息</li>
                            <li>验证您的手机号码或备用邮箱</li>
                            <li>完成人机验证</li>
                            <li>确认服务条款并创建账户</li>
                        </ol>
                    </div>
                    
                    <div class="guide-section">
                        <h4>💡 注册技巧</h4>
                        <ul class="guide-tips">
                            <li><strong>用户名选择：</strong>使用易记且专业的用户名组合</li>
                            <li><strong>密码安全：</strong>包含大小写字母、数字和特殊字符，长度至少8位</li>
                            <li><strong>个人信息：</strong>提供真实信息有助于账户安全和后续服务</li>
                            <li><strong>验证方式：</strong>建议同时绑定手机和备用邮箱</li>
                            <li><strong>网络环境：</strong>使用稳定的网络连接，避免频繁切换IP</li>
                        </ul>
                    </div>
                    
                    <div class="guide-section">
                        <h4>⚠️ 注意事项</h4>
                        <div class="guide-warnings">
                            <div class="warning-item">
                                <i class="fas fa-exclamation-triangle"></i>
                                <span>避免使用VPN或代理，可能导致账户被限制</span>
                            </div>
                            <div class="warning-item">
                                <i class="fas fa-clock"></i>
                                <span>不要在短时间内注册大量账户</span>
                            </div>
                            <div class="warning-item">
                                <i class="fas fa-shield-alt"></i>
                                <span>启用两步验证增强账户安全性</span>
                            </div>
                            <div class="warning-item">
                                <i class="fas fa-user-check"></i>
                                <span>完成账户验证确保正常使用</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🛠️ 本工具的帮助</h4>
                        <div class="tool-help">
                            <p>虽然本工具不能真实注册邮箱，但可以为您提供：</p>
                            <ul>
                                <li>✨ 智能用户名生成建议</li>
                                <li>🔐 安全密码自动生成</li>
                                <li>📝 个人信息模板参考</li>
                                <li>🎯 注册策略和技巧指导</li>
                            </ul>
                            <p class="tool-tip">建议先在此工具中生成和测试信息，然后前往官方网站进行真实注册。</p>
                        </div>
                    </div>
                    
                    <div class="guide-section">
                        <h4>🔗 相关链接</h4>
                        <div class="useful-links">
                            <a href="https://outlook.com" target="_blank" rel="noopener noreferrer" class="guide-link primary">
                                <i class="fas fa-external-link-alt"></i>
                                Outlook官方注册
                            </a>
                            <a href="https://support.microsoft.com/zh-cn/office" target="_blank" rel="noopener noreferrer" class="guide-link">
                                <i class="fas fa-question-circle"></i>
                                Microsoft帮助中心
                            </a>
                            <a href="https://account.microsoft.com/security" target="_blank" rel="noopener noreferrer" class="guide-link">
                                <i class="fas fa-shield-alt"></i>
                                账户安全设置
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;

        UIController.showModal(
            '真实Outlook邮箱注册指导',
            guideContent,
            [
                {
                    text: '前往官方注册',
                    class: 'btn-primary',
                    onclick: () => {
                        window.open('https://outlook.com', '_blank', 'noopener,noreferrer');
                        UIController.closeModal();
                    }
                },
                {
                    text: '生成注册信息',
                    class: 'btn-success',
                    onclick: () => {
                        UIController.closeModal();
                        if (window.AutoFill) {
                            AutoFill.fillAllFields();
                        }
                    }
                },
                {
                    text: '关闭',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]
        );

        Utils.logger.info('显示真实注册指导');
    },

    /**
     * 显示用户名建议指导
     */
    showUsernameGuide() {
        const usernameContent = `
            <div class="username-guide">
                <h4>📧 用户名选择指导</h4>
                
                <div class="guide-section">
                    <h5>✅ 推荐格式</h5>
                    <ul>
                        <li>姓名组合：<code>zhang.wei</code>, <code>lihua2024</code></li>
                        <li>专业风格：<code>john.smith.pro</code>, <code>business.chen</code></li>
                        <li>简洁风格：<code>alex99</code>, <code>sarah.work</code></li>
                    </ul>
                </div>
                
                <div class="guide-section">
                    <h5>❌ 避免使用</h5>
                    <ul>
                        <li>过于复杂：<code>zhang.wei.123.abc.2024</code></li>
                        <li>包含敏感词汇</li>
                        <li>纯数字组合</li>
                        <li>特殊字符过多</li>
                    </ul>
                </div>
                
                <div class="guide-section">
                    <h5>💡 实用技巧</h5>
                    <ul>
                        <li>添加年份：<code>username2024</code></li>
                        <li>使用下划线：<code>user_name</code></li>
                        <li>添加地区：<code>beijing.zhang</code></li>
                        <li>职业相关：<code>teacher.li</code></li>
                    </ul>
                </div>
            </div>
        `;

        UIController.showModal(
            '用户名选择指导',
            usernameContent,
            [
                {
                    text: '生成用户名',
                    class: 'btn-primary',
                    onclick: () => {
                        UIController.closeModal();
                        if (window.AutoFill) {
                            const userData = AutoFill.generateCompleteUserData();
                            const usernameInput = document.getElementById('desired-username');
                            if (usernameInput) {
                                AutoFill.fillFieldWithAnimation('desired-username', userData.username);
                            }
                        }
                    }
                },
                {
                    text: '关闭',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]
        );
    },

    /**
     * 显示密码安全指导
     */
    showPasswordGuide() {
        const passwordContent = `
            <div class="password-guide">
                <h4>🔐 密码安全指导</h4>
                
                <div class="guide-section">
                    <h5>✅ 安全密码标准</h5>
                    <ul>
                        <li>长度至少8位，推荐12位以上</li>
                        <li>包含大写字母 (A-Z)</li>
                        <li>包含小写字母 (a-z)</li>
                        <li>包含数字 (0-9)</li>
                        <li>包含特殊字符 (!@#$%^&*)</li>
                    </ul>
                </div>
                
                <div class="guide-section">
                    <h5>❌ 避免的密码</h5>
                    <ul>
                        <li>生日或个人信息</li>
                        <li>常见单词或短语</li>
                        <li>连续字符：123456, abcdef</li>
                        <li>重复字符：aaaaaa, 111111</li>
                        <li>键盘模式：qwerty, asdf</li>
                    </ul>
                </div>
                
                <div class="guide-section">
                    <h5>💡 密码管理建议</h5>
                    <ul>
                        <li>使用密码管理器存储</li>
                        <li>为每个账户使用不同密码</li>
                        <li>定期更换重要账户密码</li>
                        <li>启用两步验证</li>
                        <li>不要在公共场所输入密码</li>
                    </ul>
                </div>
                
                <div class="password-strength-demo">
                    <h5>🎯 密码强度示例</h5>
                    <div class="strength-examples">
                        <div class="strength-item weak">
                            <span class="password-text">password123</span>
                            <span class="strength-label">弱</span>
                        </div>
                        <div class="strength-item medium">
                            <span class="password-text">Password123!</span>
                            <span class="strength-label">中</span>
                        </div>
                        <div class="strength-item strong">
                            <span class="password-text">MyP@ssw0rd2024!</span>
                            <span class="strength-label">强</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        UIController.showModal(
            '密码安全指导',
            passwordContent,
            [
                {
                    text: '生成安全密码',
                    class: 'btn-primary',
                    onclick: () => {
                        UIController.closeModal();
                        const passwordInput = document.getElementById('password');
                        if (passwordInput && window.Utils) {
                            const securePassword = Utils.generateSecurePassword(12);
                            Utils.simulateHumanTyping(passwordInput, securePassword, 30);
                        }
                    }
                },
                {
                    text: '关闭',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]
        );
    },

    /**
     * 显示注册失败常见解决方案
     */
    showTroubleshootingGuide() {
        const troubleContent = `
            <div class="troubleshooting-guide">
                <h4>🔧 注册问题解决方案</h4>
                
                <div class="guide-section">
                    <h5>❌ 常见注册失败原因</h5>
                    <div class="problem-solutions">
                        <div class="problem-item">
                            <div class="problem-title">
                                <i class="fas fa-user-times"></i>
                                用户名已被占用
                            </div>
                            <div class="problem-solution">
                                <strong>解决方案：</strong>
                                <ul>
                                    <li>尝试添加数字或年份</li>
                                    <li>使用下划线或点号分隔</li>
                                    <li>考虑其他单词组合</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="problem-item">
                            <div class="problem-title">
                                <i class="fas fa-shield-alt"></i>
                                验证码或人机验证失败
                            </div>
                            <div class="problem-solution">
                                <strong>解决方案：</strong>
                                <ul>
                                    <li>刷新页面重新获取验证码</li>
                                    <li>检查网络连接稳定性</li>
                                    <li>尝试使用不同浏览器</li>
                                    <li>清除浏览器缓存和Cookie</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="problem-item">
                            <div class="problem-title">
                                <i class="fas fa-ban"></i>
                                IP地址被限制
                            </div>
                            <div class="problem-solution">
                                <strong>解决方案：</strong>
                                <ul>
                                    <li>等待几小时后重试</li>
                                    <li>使用不同网络环境</li>
                                    <li>避免使用VPN或代理</li>
                                    <li>联系网络服务提供商</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="problem-item">
                            <div class="problem-title">
                                <i class="fas fa-mobile-alt"></i>
                                手机验证失败
                            </div>
                            <div class="problem-solution">
                                <strong>解决方案：</strong>
                                <ul>
                                    <li>确保手机号格式正确</li>
                                    <li>检查短信是否被拦截</li>
                                    <li>尝试语音验证选项</li>
                                    <li>使用其他手机号码</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="guide-section">
                    <h5>🛠️ 通用解决步骤</h5>
                    <ol class="solution-steps">
                        <li>清除浏览器缓存和Cookie</li>
                        <li>使用无痕/隐私浏览模式</li>
                        <li>尝试不同的浏览器</li>
                        <li>检查网络连接稳定性</li>
                        <li>等待一段时间后重试</li>
                        <li>联系Microsoft客服支持</li>
                    </ol>
                </div>
            </div>
        `;

        UIController.showModal(
            '注册问题解决方案',
            troubleContent,
            [
                {
                    text: '前往官方帮助',
                    class: 'btn-primary',
                    onclick: () => {
                        window.open('https://support.microsoft.com/zh-cn/office', '_blank', 'noopener,noreferrer');
                        UIController.closeModal();
                    }
                },
                {
                    text: '关闭',
                    class: 'btn-secondary',
                    onclick: () => UIController.closeModal()
                }
            ]
        );
    },

    /**
     * 在页面中添加帮助按钮
     */
    addHelpButtons() {
        // 在表单旁边添加帮助按钮
        const formContainer = document.querySelector('.register-form-container');
        if (!formContainer) return;

        const helpButtons = document.createElement('div');
        helpButtons.className = 'help-buttons';
        helpButtons.innerHTML = `
            <h4>🆘 需要帮助？</h4>
            <div class="help-button-grid">
                <button type="button" class="help-btn" id="real-register-help">
                    <i class="fas fa-external-link-alt"></i>
                    真实注册指导
                </button>
                <button type="button" class="help-btn" id="username-help">
                    <i class="fas fa-user"></i>
                    用户名建议
                </button>
                <button type="button" class="help-btn" id="password-help">
                    <i class="fas fa-key"></i>
                    密码安全
                </button>
                <button type="button" class="help-btn" id="troubleshoot-help">
                    <i class="fas fa-tools"></i>
                    问题解决
                </button>
            </div>
        `;

        formContainer.parentNode.insertBefore(helpButtons, formContainer.nextSibling);

        // 绑定事件
        document.getElementById('real-register-help')?.addEventListener('click', () => {
            this.showRealRegistrationGuide();
        });

        document.getElementById('username-help')?.addEventListener('click', () => {
            this.showUsernameGuide();
        });

        document.getElementById('password-help')?.addEventListener('click', () => {
            this.showPasswordGuide();
        });

        document.getElementById('troubleshoot-help')?.addEventListener('click', () => {
            this.showTroubleshootingGuide();
        });
    }
};

// 为指导模块添加样式
const guideStyle = document.createElement('style');
guideStyle.textContent = `
.real-register-guide {
    max-height: 70vh;
    overflow-y: auto;
}

.guide-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-lg);
    padding-bottom: var(--spacing-sm);
    border-bottom: 2px solid var(--primary-color);
}

.guide-header i {
    font-size: var(--font-size-lg);
    color: var(--primary-color);
}

.guide-header h3 {
    margin: 0;
    color: var(--primary-color);
}

.guide-content {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-lg);
}

.guide-section {
    background-color: var(--bg-light);
    border-radius: var(--border-radius);
    padding: var(--spacing-md);
}

.guide-section h4, .guide-section h5 {
    margin: 0 0 var(--spacing-sm) 0;
    color: var(--text-primary);
}

.guide-steps, .guide-tips {
    margin: 0;
    padding-left: var(--spacing-lg);
}

.guide-steps li, .guide-tips li {
    margin-bottom: var(--spacing-xs);
    line-height: 1.5;
}

.guide-warnings {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
}

.warning-item {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-xs);
    background-color: rgba(220, 53, 69, 0.1);
    border-left: 3px solid var(--danger-color);
    border-radius: var(--border-radius-sm);
}

.warning-item i {
    color: var(--danger-color);
    font-size: var(--font-size-sm);
}

.tool-help {
    background-color: var(--bg-primary);
    border: 1px solid var(--primary-color);
    border-radius: var(--border-radius);
    padding: var(--spacing-md);
}

.tool-tip {
    font-style: italic;
    color: var(--text-secondary);
    margin-top: var(--spacing-sm);
}

.useful-links {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
}

.guide-link {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) var(--spacing-md);
    background-color: var(--bg-primary);
    color: var(--text-primary);
    text-decoration: none;
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    transition: all var(--transition-fast);
}

.guide-link:hover {
    background-color: var(--bg-light);
    border-color: var(--primary-color);
    color: var(--primary-color);
}

.guide-link.primary {
    background-color: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
}

.guide-link.primary:hover {
    background-color: var(--primary-hover);
}

.help-buttons {
    background-color: var(--bg-light);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-lg);
    margin-top: var(--spacing-xl);
    border: 1px solid var(--border-color);
}

.help-buttons h4 {
    margin: 0 0 var(--spacing-md) 0;
    text-align: center;
    color: var(--text-primary);
}

.help-button-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--spacing-sm);
}

.help-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-xs);
    padding: var(--spacing-sm) var(--spacing-md);
    background-color: var(--bg-primary);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    cursor: pointer;
    transition: all var(--transition-fast);
    font-size: var(--font-size-sm);
    text-align: center;
}

.help-btn:hover {
    background-color: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
    transform: translateY(-1px);
}

.password-strength-demo {
    background-color: var(--bg-primary);
    border-radius: var(--border-radius);
    padding: var(--spacing-md);
    margin-top: var(--spacing-md);
}

.strength-examples {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
}

.strength-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--spacing-sm);
    border-radius: var(--border-radius-sm);
    font-family: monospace;
}

.strength-item.weak {
    background-color: rgba(220, 53, 69, 0.1);
    border-left: 3px solid var(--danger-color);
}

.strength-item.medium {
    background-color: rgba(255, 193, 7, 0.1);
    border-left: 3px solid var(--warning-color);
}

.strength-item.strong {
    background-color: rgba(40, 167, 69, 0.1);
    border-left: 3px solid var(--success-color);
}

.strength-label {
    font-weight: 600;
    font-size: var(--font-size-sm);
}

.problem-solutions {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
}

.problem-item {
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    overflow: hidden;
}

.problem-title {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) var(--spacing-md);
    background-color: var(--bg-light);
    font-weight: 600;
    border-bottom: 1px solid var(--border-color);
}

.problem-title i {
    color: var(--danger-color);
}

.problem-solution {
    padding: var(--spacing-md);
}

.solution-steps {
    margin: 0;
    padding-left: var(--spacing-lg);
}

.solution-steps li {
    margin-bottom: var(--spacing-xs);
    line-height: 1.5;
}

@media (max-width: 768px) {
    .help-button-grid {
        grid-template-columns: 1fr;
    }
    
    .useful-links {
        gap: var(--spacing-xs);
    }
    
    .guide-link {
        padding: var(--spacing-xs) var(--spacing-sm);
        font-size: var(--font-size-sm);
    }
}
`;

document.head.appendChild(guideStyle);

Utils.logger.info('真实注册指导模块已加载');

console.log('✅ RealRegisterGuide模块加载完成');
