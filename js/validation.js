/**
 * 验证功能模块 - 提供表单验证和数据检查功能
 */

window.Validation = {
    /**
     * 验证规则
     */
    rules: {
        username: {
            required: true,
            minLength: 3,
            maxLength: 64,
            pattern: /^[a-zA-Z0-9._-]+$/,
            messages: {
                required: '用户名是必填项',
                minLength: '用户名至少需要3个字符',
                maxLength: '用户名不能超过64个字符',
                pattern: '用户名只能包含字母、数字、点号、下划线和短横线'
            }
        },
        
        password: {
            required: true,
            minLength: 8,
            maxLength: 128,
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
            messages: {
                required: '密码是必填项',
                minLength: '密码至少需要8个字符',
                maxLength: '密码不能超过128个字符',
                pattern: '密码必须包含大小写字母、数字和特殊字符'
            }
        },
        
        firstName: {
            required: true,
            minLength: 1,
            maxLength: 64,
            pattern: /^[a-zA-Z\u4e00-\u9fa5\s]+$/,
            messages: {
                required: '名字是必填项',
                minLength: '名字不能为空',
                maxLength: '名字不能超过64个字符',
                pattern: '名字只能包含字母、中文和空格'
            }
        },
        
        lastName: {
            required: true,
            minLength: 1,
            maxLength: 64,
            pattern: /^[a-zA-Z\u4e00-\u9fa5\s]+$/,
            messages: {
                required: '姓氏是必填项',
                minLength: '姓氏不能为空',
                maxLength: '姓氏不能超过64个字符',
                pattern: '姓氏只能包含字母、中文和空格'
            }
        },
        
        country: {
            required: true,
            enum: ['CN', 'US', 'UK', 'CA', 'AU'],
            messages: {
                required: '请选择国家/地区',
                enum: '请选择有效的国家/地区'
            }
        },
        
        birthday: {
            required: true,
            minAge: 13,
            maxAge: 120,
            messages: {
                required: '生日是必填项',
                minAge: '年龄必须大于13岁',
                maxAge: '请输入有效的生日',
                invalid: '请输入有效的日期格式'
            }
        }
    },

    /**
     * 验证单个字段
     * @param {string} field - 字段名
     * @param {any} value - 字段值
     * @returns {Object} 验证结果 {valid: boolean, errors: string[]}
     */
    validateField(field, value) {
        const rule = this.rules[field];
        if (!rule) {
            return { valid: true, errors: [] };
        }

        const errors = [];
        
        // 检查必填项
        if (rule.required && (!value || value.toString().trim() === '')) {
            errors.push(rule.messages.required);
            return { valid: false, errors };
        }
        
        // 如果值为空且不是必填项，跳过其他验证
        if (!value || value.toString().trim() === '') {
            return { valid: true, errors: [] };
        }
        
        const strValue = value.toString().trim();
        
        // 检查最小长度
        if (rule.minLength && strValue.length < rule.minLength) {
            errors.push(rule.messages.minLength);
        }
        
        // 检查最大长度
        if (rule.maxLength && strValue.length > rule.maxLength) {
            errors.push(rule.messages.maxLength);
        }
        
        // 检查正则模式
        if (rule.pattern && !rule.pattern.test(strValue)) {
            errors.push(rule.messages.pattern);
        }
        
        // 检查枚举值
        if (rule.enum && !rule.enum.includes(value)) {
            errors.push(rule.messages.enum);
        }
        
        // 特殊验证 - 生日
        if (field === 'birthday') {
            const birthDate = new Date(value);
            const today = new Date();
            const age = Math.floor((today - birthDate) / (365.25 * 24 * 60 * 60 * 1000));
            
            if (isNaN(birthDate.getTime())) {
                errors.push(rule.messages.invalid);
            } else if (rule.minAge && age < rule.minAge) {
                errors.push(rule.messages.minAge);
            } else if (rule.maxAge && age > rule.maxAge) {
                errors.push(rule.messages.maxAge);
            }
        }
        
        return {
            valid: errors.length === 0,
            errors
        };
    },

    /**
     * 验证整个表单
     * @param {Object} data - 表单数据
     * @returns {Object} 验证结果 {valid: boolean, errors: Object}
     */
    validateForm(data) {
        const errors = {};
        let valid = true;
        
        for (const [field, value] of Object.entries(data)) {
            const result = this.validateField(field, value);
            if (!result.valid) {
                errors[field] = result.errors;
                valid = false;
            }
        }
        
        return { valid, errors };
    },

    /**
     * 密码强度检查
     * @param {string} password - 密码
     * @returns {Object} 强度信息 {score: number, level: string, feedback: string[]}
     */
    checkPasswordStrength(password) {
        if (!password) {
            return { score: 0, level: 'very-weak', feedback: ['请输入密码'] };
        }
        
        let score = 0;
        const feedback = [];
        
        // 长度检查
        if (password.length >= 8) {
            score += 25;
        } else {
            feedback.push('密码至少需要8个字符');
        }
        
        // 包含小写字母
        if (/[a-z]/.test(password)) {
            score += 25;
        } else {
            feedback.push('需要包含小写字母');
        }
        
        // 包含大写字母
        if (/[A-Z]/.test(password)) {
            score += 25;
        } else {
            feedback.push('需要包含大写字母');
        }
        
        // 包含数字
        if (/\d/.test(password)) {
            score += 15;
        } else {
            feedback.push('需要包含数字');
        }
        
        // 包含特殊字符
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
            score += 10;
        } else {
            feedback.push('建议包含特殊字符');
        }
        
        // 长度奖励
        if (password.length >= 12) score += 10;
        if (password.length >= 16) score += 10;
        
        // 多样性检查
        const uniqueChars = new Set(password).size;
        if (uniqueChars >= password.length * 0.7) {
            score += 10;
        }
        
        // 确定强度等级
        let level;
        if (score >= 90) level = 'very-strong';
        else if (score >= 75) level = 'strong';
        else if (score >= 60) level = 'medium';
        else if (score >= 40) level = 'weak';
        else level = 'very-weak';
        
        return { score: Math.min(score, 100), level, feedback };
    },

    /**
     * 用户名可用性检查
     * @param {string} username - 用户名
     * @returns {Object} 检查结果
     */
    checkUsernameAvailability(username) {
        // 检查基本格式
        const basicValidation = this.validateField('username', username);
        if (!basicValidation.valid) {
            return {
                available: false,
                reason: 'format',
                message: basicValidation.errors[0]
            };
        }
        
        // 检查常见的不可用用户名
        const reservedUsernames = [
            'admin', 'root', 'system', 'mail', 'email', 'support', 'help',
            'info', 'contact', 'service', 'noreply', 'no-reply', 'test',
            'outlook', 'microsoft', 'hotmail', 'msn', 'live', 'xbox'
        ];
        
        const lowerUsername = username.toLowerCase();
        if (reservedUsernames.includes(lowerUsername)) {
            return {
                available: false,
                reason: 'reserved',
                message: '该用户名不可用，请尝试其他用户名'
            };
        }
        
        // 检查是否包含敏感词汇
        const sensitiveWords = ['fuck', 'shit', 'damn', 'porn', 'sex', 'admin'];
        if (sensitiveWords.some(word => lowerUsername.includes(word))) {
            return {
                available: false,
                reason: 'inappropriate',
                message: '用户名包含不当内容，请选择其他用户名'
            };
        }
        
        // 检查连续字符
        if (/(.)\1{3,}/.test(username)) {
            return {
                available: false,
                reason: 'pattern',
                message: '用户名不能包含过多连续相同字符'
            };
        }
        
        return {
            available: true,
            reason: 'available',
            message: '用户名可用'
        };
    },

    /**
     * 实时验证UI更新
     * @param {HTMLElement} element - 输入元素
     * @param {Object} result - 验证结果
     */
    updateFieldUI(element, result) {
        const formGroup = element.closest('.form-group');
        if (!formGroup) return;
        
        // 移除旧的状态类
        formGroup.classList.remove('error', 'success');
        
        // 移除旧的消息
        const oldMessage = formGroup.querySelector('.error-message, .success-message');
        if (oldMessage) {
            oldMessage.remove();
        }
        
        // 添加新的状态
        if (result.valid) {
            formGroup.classList.add('success');
            if (element.value.trim()) {
                const message = document.createElement('div');
                message.className = 'success-message';
                message.innerHTML = '<i class="fas fa-check"></i> 输入有效';
                formGroup.appendChild(message);
            }
        } else {
            formGroup.classList.add('error');
            const message = document.createElement('div');
            message.className = 'error-message';
            message.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${result.errors[0]}`;
            formGroup.appendChild(message);
        }
    },

    /**
     * 初始化表单验证
     * @param {HTMLFormElement} form - 表单元素
     */
    initFormValidation(form) {
        if (!form) return;
        
        // 为每个输入字段添加实时验证
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            const fieldName = input.name;
            if (!fieldName || !this.rules[fieldName]) return;
            
            // 输入时验证（防抖）
            const debouncedValidate = Utils.debounce(() => {
                const result = this.validateField(fieldName, input.value);
                this.updateFieldUI(input, result);
            }, 300);
            
            input.addEventListener('input', debouncedValidate);
            
            // 失去焦点时验证
            input.addEventListener('blur', () => {
                const result = this.validateField(fieldName, input.value);
                this.updateFieldUI(input, result);
            });
            
            // 特殊处理密码强度显示
            if (fieldName === 'password') {
                input.addEventListener('input', Utils.debounce(() => {
                    this.showPasswordStrength(input);
                }, 200));
            }
            
            // 特殊处理用户名可用性检查
            if (fieldName === 'username') {
                input.addEventListener('input', Utils.debounce(() => {
                    this.checkAndShowUsernameAvailability(input);
                }, 500));
            }
        });
        
        // 表单提交验证
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            const result = this.validateForm(data);
            
            if (!result.valid) {
                // 显示错误信息
                for (const [field, errors] of Object.entries(result.errors)) {
                    const input = form.querySelector(`[name="${field}"]`);
                    if (input) {
                        this.updateFieldUI(input, { valid: false, errors });
                    }
                }
                
                // 滚动到第一个错误字段
                const firstErrorField = form.querySelector('.form-group.error');
                if (firstErrorField) {
                    firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                
                Utils.logger.warn('表单验证失败', result.errors);
                return false;
            }
            
            // 验证成功，触发自定义事件
            form.dispatchEvent(new CustomEvent('validSubmit', { detail: data }));
            return true;
        });
        
        Utils.logger.info('表单验证初始化完成');
    },

    /**
     * 显示密码强度
     * @param {HTMLElement} passwordInput - 密码输入框
     */
    showPasswordStrength(passwordInput) {
        const strength = this.checkPasswordStrength(passwordInput.value);
        
        // 查找或创建强度指示器
        let strengthIndicator = passwordInput.parentNode.querySelector('.password-strength');
        if (!strengthIndicator) {
            strengthIndicator = document.createElement('div');
            strengthIndicator.className = 'password-strength';
            passwordInput.parentNode.appendChild(strengthIndicator);
        }
        
        // 更新强度显示
        const strengthColors = {
            'very-weak': '#dc3545',
            'weak': '#fd7e14',
            'medium': '#ffc107',
            'strong': '#20c997',
            'very-strong': '#28a745'
        };
        
        const strengthLabels = {
            'very-weak': '极弱',
            'weak': '弱',
            'medium': '中等',
            'strong': '强',
            'very-strong': '极强'
        };
        
        strengthIndicator.innerHTML = `
            <div class="strength-bar">
                <div class="strength-fill" style="width: ${strength.score}%; background-color: ${strengthColors[strength.level]}"></div>
            </div>
            <div class="strength-info">
                <span class="strength-level" style="color: ${strengthColors[strength.level]}">${strengthLabels[strength.level]}</span>
                <span class="strength-score">${strength.score}/100</span>
            </div>
            ${strength.feedback.length > 0 ? `<div class="strength-feedback">${strength.feedback.join(', ')}</div>` : ''}
        `;
    },

    /**
     * 检查并显示用户名可用性
     * @param {HTMLElement} usernameInput - 用户名输入框
     */
    async checkAndShowUsernameAvailability(usernameInput) {
        const username = usernameInput.value.trim();
        if (!username) return;
        
        const availability = this.checkUsernameAvailability(username);
        
        // 查找或创建可用性指示器
        let availabilityIndicator = usernameInput.parentNode.querySelector('.username-availability');
        if (!availabilityIndicator) {
            availabilityIndicator = document.createElement('div');
            availabilityIndicator.className = 'username-availability';
            usernameInput.parentNode.appendChild(availabilityIndicator);
        }
        
        // 更新可用性显示
        const availabilityColors = {
            available: '#28a745',
            unavailable: '#dc3545',
            checking: '#17a2b8'
        };
        
        const icon = availability.available ? 'fa-check' : 'fa-times';
        const color = availability.available ? availabilityColors.available : availabilityColors.unavailable;
        
        availabilityIndicator.innerHTML = `
            <div class="availability-status" style="color: ${color}">
                <i class="fas ${icon}"></i> ${availability.message}
            </div>
        `;
    },

    /**
     * 清除表单验证状态
     * @param {HTMLFormElement} form - 表单元素
     */
    clearValidationStates(form) {
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.classList.remove('error', 'success');
            const messages = group.querySelectorAll('.error-message, .success-message, .password-strength, .username-availability');
            messages.forEach(message => message.remove());
        });
    },

    /**
     * 邮箱格式验证
     * @param {string} email - 邮箱地址
     * @returns {boolean} 是否有效
     */
    isValidEmail(email) {
        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return pattern.test(email);
    },

    /**
     * 手机号格式验证
     * @param {string} phone - 手机号
     * @param {string} country - 国家代码
     * @returns {boolean} 是否有效
     */
    isValidPhone(phone, country = 'CN') {
        const patterns = {
            CN: /^1[3-9]\d{9}$/,
            US: /^\d{3}-?\d{3}-?\d{4}$/,
            UK: /^(\+44|0)[1-9]\d{8,9}$/
        };
        
        const pattern = patterns[country] || patterns.CN;
        return pattern.test(phone.replace(/\s|-/g, ''));
    }
};

// 添加CSS样式到页面
const style = document.createElement('style');
style.textContent = `
.password-strength {
    margin-top: 8px;
    font-size: 12px;
}

.strength-bar {
    height: 4px;
    background-color: #e9ecef;
    border-radius: 2px;
    overflow: hidden;
    margin-bottom: 4px;
}

.strength-fill {
    height: 100%;
    transition: all 0.3s ease;
    border-radius: 2px;
}

.strength-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.strength-level {
    font-weight: 600;
}

.strength-score {
    color: #6c757d;
}

.strength-feedback {
    color: #6c757d;
    font-size: 11px;
    margin-top: 2px;
}

.username-availability {
    margin-top: 8px;
    font-size: 12px;
}

.availability-status {
    display: flex;
    align-items: center;
    gap: 4px;
    font-weight: 500;
}
`;

document.head.appendChild(style);

Utils.logger.info('验证模块已加载');

console.log('✅ Validation模块加载完成');
