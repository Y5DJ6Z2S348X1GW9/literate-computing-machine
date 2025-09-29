/**
 * 智能自动填充模块 - 提供一键填充所有表单信息
 */

window.AutoFill = {
    // 预设的随机数据模板
    templates: {
        // 中文名字数据库
        chineseNames: {
            surnames: ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗'],
            givenNames: ['明', '华', '强', '军', '伟', '敏', '静', '丽', '娟', '霞', '峰', '磊', '洋', '勇', '艳', '秀', '英', '杰', '涛', '鹏', '佳', '欣', '宇', '晨', '雨', '雪', '月', '阳', '春', '雯']
        },
        
        // 英文名字数据库
        englishNames: {
            firstNames: ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Christopher', 'Karen', 'Charles', 'Nancy', 'Daniel', 'Lisa', 'Matthew', 'Betty', 'Anthony', 'Helen', 'Mark', 'Sandra', 'Donald', 'Donna', 'Steven', 'Carol', 'Paul', 'Ruth', 'Andrew', 'Sharon', 'Joshua', 'Michelle', 'Kenneth', 'Laura', 'Kevin', 'Sarah', 'Brian', 'Kimberly', 'George', 'Deborah', 'Edward', 'Dorothy', 'Ronald', 'Lisa', 'Timothy', 'Nancy', 'Jason', 'Karen'],
            lastNames: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts']
        },
        
        // 用户名前缀模板
        usernamePrefixes: [
            'smart', 'cool', 'super', 'pro', 'top', 'best', 'new', 'my', 'user', 'email',
            'tech', 'digital', 'modern', 'fresh', 'quick', 'easy', 'simple', 'pure', 
            'bright', 'fast', 'secure', 'private', 'personal', 'main', 'primary'
        ],
        
        // 用户名后缀模板
        usernameSuffixes: [
            'mail', 'user', 'account', 'box', 'address', '2024', '2025', 'pro', 'plus',
            'secure', 'private', 'personal', 'main', 'primary', 'official', 'real'
        ],
        
        // 生日年份范围
        birthYearRange: {
            min: 1980,
            max: 2005
        }
    },

    /**
     * 初始化自动填充功能
     */
    init() {
        this.addAutoFillButtons();
        this.bindEvents();
        Utils.logger.info('自动填充模块初始化完成');
    },

    /**
     * 添加自动填充按钮到表单
     */
    addAutoFillButtons() {
        // 在表单顶部添加一键填充按钮
        const form = document.getElementById('register-form');
        if (!form) return;

        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'autofill-controls';
        buttonContainer.innerHTML = `
            <div class="autofill-header">
                <h3>🎯 一键智能填充</h3>
                <p>快速生成完整的注册信息，节省您的时间</p>
            </div>
            <div class="autofill-buttons">
                <button type="button" class="autofill-btn primary" id="autofill-all" title="填充所有信息">
                    <i class="fas fa-magic"></i> 一键填充所有
                </button>
                <button type="button" class="autofill-btn secondary" id="autofill-basic" title="只填充基本信息">
                    <i class="fas fa-user"></i> 填充基本信息
                </button>
                <button type="button" class="autofill-btn tertiary" id="autofill-advanced" title="填充高级选项">
                    <i class="fas fa-cogs"></i> 填充高级选项
                </button>
                <button type="button" class="autofill-btn quaternary" id="autofill-random" title="完全随机填充">
                    <i class="fas fa-dice"></i> 随机填充
                </button>
            </div>
            <div class="autofill-presets">
                <label>快速模板：</label>
                <select id="autofill-preset" class="preset-select">
                    <option value="">选择模板...</option>
                    <option value="chinese-student">中国学生</option>
                    <option value="chinese-professional">中国职场人士</option>
                    <option value="english-casual">英文休闲用户</option>
                    <option value="english-business">英文商务用户</option>
                    <option value="random-mix">随机混合</option>
                </select>
                <button type="button" class="apply-preset-btn" id="apply-preset">
                    <i class="fas fa-check"></i> 应用模板
                </button>
            </div>
        `;

        // 插入到表单开头
        form.insertBefore(buttonContainer, form.firstChild);
    },

    /**
     * 绑定事件
     */
    bindEvents() {
        // 一键填充所有
        document.getElementById('autofill-all')?.addEventListener('click', () => {
            this.fillAllFields();
        });

        // 填充基本信息
        document.getElementById('autofill-basic')?.addEventListener('click', () => {
            this.fillBasicFields();
        });

        // 填充高级选项
        document.getElementById('autofill-advanced')?.addEventListener('click', () => {
            this.fillAdvancedFields();
        });

        // 随机填充
        document.getElementById('autofill-random')?.addEventListener('click', () => {
            this.fillRandomFields();
        });

        // 应用模板
        document.getElementById('apply-preset')?.addEventListener('click', () => {
            this.applyPreset();
        });
    },

    /**
     * 一键填充所有字段
     */
    async fillAllFields() {
        Utils.logger.info('开始一键填充所有字段');
        
        try {
            // 显示填充进度
            UIController.showNotification('开始填充', '正在智能生成所有信息...', 'info', 2000);
            
            // 生成基础信息
            const userData = this.generateCompleteUserData();
            
            // 逐个填充字段，模拟真实输入
            await this.fillFieldWithAnimation('desired-username', userData.username);
            await Utils.delay(300);
            
            await this.fillFieldWithAnimation('password', userData.password);
            await Utils.delay(300);
            
            await this.fillFieldWithAnimation('first-name', userData.firstName);
            await Utils.delay(200);
            
            await this.fillFieldWithAnimation('last-name', userData.lastName);
            await Utils.delay(200);
            
            // 设置选择框
            this.setSelectValue('country', userData.country);
            await Utils.delay(200);
            
            this.setInputValue('birthday', userData.birthday);
            await Utils.delay(300);
            
            // 填充高级选项
            this.setCheckboxValue('use-proxy', userData.useProxy);
            this.setCheckboxValue('auto-verify', userData.autoVerify);
            this.setCheckboxValue('bypass-detection', userData.bypassDetection);
            this.setSelectValue('register-strategy', userData.strategy);
            
            // 显示高级选项
            const advancedButton = document.getElementById('toggle-advanced');
            if (advancedButton && !advancedButton.classList.contains('active')) {
                advancedButton.click();
            }
            
            UIController.showNotification('填充完成', '所有信息已智能填充完成！', 'success', 3000);
            Utils.logger.info('一键填充完成', userData);
            
        } catch (error) {
            Utils.logger.error('一键填充失败', error);
            UIController.showNotification('填充失败', '填充过程中出现错误', 'error', 3000);
        }
    },

    /**
     * 填充基本字段
     */
    async fillBasicFields() {
        const userData = this.generateBasicUserData();
        
        await this.fillFieldWithAnimation('desired-username', userData.username);
        await Utils.delay(200);
        await this.fillFieldWithAnimation('first-name', userData.firstName);
        await Utils.delay(200);
        await this.fillFieldWithAnimation('last-name', userData.lastName);
        await Utils.delay(200);
        this.setSelectValue('country', userData.country);
        this.setInputValue('birthday', userData.birthday);
        
        UIController.showNotification('基本信息填充完成', '用户名、姓名、国家和生日已填充', 'success', 3000);
    },

    /**
     * 填充高级字段
     */
    fillAdvancedFields() {
        const advancedData = this.generateAdvancedData();
        
        // 显示高级选项
        const advancedButton = document.getElementById('toggle-advanced');
        if (advancedButton && !advancedButton.classList.contains('active')) {
            advancedButton.click();
        }
        
        setTimeout(() => {
            this.setCheckboxValue('use-proxy', advancedData.useProxy);
            this.setCheckboxValue('auto-verify', advancedData.autoVerify);
            this.setCheckboxValue('bypass-detection', advancedData.bypassDetection);
            this.setSelectValue('register-strategy', advancedData.strategy);
            
            UIController.showNotification('高级选项填充完成', '代理、验证和策略选项已配置', 'success', 3000);
        }, 500);
    },

    /**
     * 随机填充所有字段
     */
    async fillRandomFields() {
        const randomData = this.generateRandomUserData();
        
        // 随机填充顺序
        const fields = [
            ['desired-username', randomData.username],
            ['password', randomData.password],
            ['first-name', randomData.firstName],
            ['last-name', randomData.lastName]
        ];
        
        // 打乱顺序
        for (let i = fields.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [fields[i], fields[j]] = [fields[j], fields[i]];
        }
        
        for (const [fieldId, value] of fields) {
            await this.fillFieldWithAnimation(fieldId, value);
            await Utils.delay(Math.random() * 500 + 200);
        }
        
        this.setSelectValue('country', randomData.country);
        this.setInputValue('birthday', randomData.birthday);
        
        UIController.showNotification('随机填充完成', '已使用随机顺序填充信息', 'success', 3000);
    },

    /**
     * 应用预设模板
     */
    async applyPreset() {
        const preset = document.getElementById('autofill-preset')?.value;
        if (!preset) {
            UIController.showNotification('请选择模板', '请先选择一个预设模板', 'warning', 3000);
            return;
        }

        let userData;
        
        switch (preset) {
            case 'chinese-student':
                userData = this.generateChineseStudentData();
                break;
            case 'chinese-professional':
                userData = this.generateChineseProfessionalData();
                break;
            case 'english-casual':
                userData = this.generateEnglishCasualData();
                break;
            case 'english-business':
                userData = this.generateEnglishBusinessData();
                break;
            case 'random-mix':
                userData = this.generateMixedData();
                break;
            default:
                userData = this.generateCompleteUserData();
        }

        // 填充数据
        await this.fillFormWithData(userData);
        
        UIController.showNotification('模板应用完成', `${this.getPresetName(preset)}模板已应用`, 'success', 3000);
    },

    /**
     * 带动画效果的字段填充
     * @param {string} fieldId - 字段ID
     * @param {string} value - 值
     */
    async fillFieldWithAnimation(fieldId, value) {
        const field = document.getElementById(fieldId);
        if (!field) return;

        // 清空字段
        field.value = '';
        field.focus();
        
        // 模拟打字效果
        for (let i = 0; i < value.length; i++) {
            field.value += value[i];
            field.dispatchEvent(new Event('input', { bubbles: true }));
            await Utils.delay(50 + Math.random() * 100); // 随机打字速度
        }
        
        field.dispatchEvent(new Event('change', { bubbles: true }));
        field.blur();
    },

    /**
     * 使用数据填充整个表单
     * @param {Object} userData - 用户数据
     */
    async fillFormWithData(userData) {
        const fields = [
            { id: 'desired-username', value: userData.username, animated: true },
            { id: 'password', value: userData.password, animated: true },
            { id: 'first-name', value: userData.firstName, animated: true },
            { id: 'last-name', value: userData.lastName, animated: true },
            { id: 'country', value: userData.country, animated: false },
            { id: 'birthday', value: userData.birthday, animated: false }
        ];

        for (const field of fields) {
            if (field.animated) {
                await this.fillFieldWithAnimation(field.id, field.value);
                await Utils.delay(200);
            } else {
                this.setSelectValue(field.id, field.value) || this.setInputValue(field.id, field.value);
            }
        }

        // 填充高级选项
        if (userData.useProxy !== undefined) {
            this.setCheckboxValue('use-proxy', userData.useProxy);
            this.setCheckboxValue('auto-verify', userData.autoVerify);
            this.setCheckboxValue('bypass-detection', userData.bypassDetection);
            this.setSelectValue('register-strategy', userData.strategy);
        }
    },

    /**
     * 生成完整的用户数据
     * @returns {Object} 用户数据
     */
    generateCompleteUserData() {
        const isChineseName = Math.random() > 0.5;
        let firstName, lastName;
        
        if (isChineseName) {
            const { surnames, givenNames } = this.templates.chineseNames;
            lastName = surnames[Math.floor(Math.random() * surnames.length)];
            firstName = givenNames[Math.floor(Math.random() * givenNames.length)];
        } else {
            const { firstNames, lastNames } = this.templates.englishNames;
            firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
            lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        }

        const username = this.generateSmartUsername(firstName, lastName);
        const password = Utils.generateSecurePassword(12);
        const birthday = this.generateRandomBirthday();
        
        return {
            username,
            password,
            firstName,
            lastName,
            country: Math.random() > 0.7 ? 'US' : 'CN',
            birthday,
            useProxy: Math.random() > 0.5,
            autoVerify: true,
            bypassDetection: true,
            strategy: ['smart', 'stealth', 'safe'][Math.floor(Math.random() * 3)]
        };
    },

    /**
     * 生成基本用户数据
     * @returns {Object} 基本数据
     */
    generateBasicUserData() {
        const data = this.generateCompleteUserData();
        return {
            username: data.username,
            firstName: data.firstName,
            lastName: data.lastName,
            country: data.country,
            birthday: data.birthday
        };
    },

    /**
     * 生成高级配置数据
     * @returns {Object} 高级数据
     */
    generateAdvancedData() {
        return {
            useProxy: Math.random() > 0.6,
            autoVerify: true,
            bypassDetection: Math.random() > 0.3,
            strategy: ['smart', 'stealth', 'safe', 'fast'][Math.floor(Math.random() * 4)]
        };
    },

    /**
     * 生成随机用户数据
     * @returns {Object} 随机数据
     */
    generateRandomUserData() {
        return {
            ...this.generateCompleteUserData(),
            // 更随机的配置
            country: ['CN', 'US', 'UK', 'CA', 'AU'][Math.floor(Math.random() * 5)],
            useProxy: Math.random() > 0.5,
            strategy: ['smart', 'stealth', 'safe', 'fast'][Math.floor(Math.random() * 4)]
        };
    },

    /**
     * 生成中国学生数据
     * @returns {Object} 学生数据
     */
    generateChineseStudentData() {
        const { surnames, givenNames } = this.templates.chineseNames;
        const lastName = surnames[Math.floor(Math.random() * surnames.length)];
        const firstName = givenNames[Math.floor(Math.random() * givenNames.length)];
        const username = this.generateStudentUsername(firstName, lastName);
        
        return {
            username,
            password: Utils.generateSecurePassword(10),
            firstName,
            lastName,
            country: 'CN',
            birthday: this.generateStudentBirthday(),
            useProxy: false,
            autoVerify: true,
            bypassDetection: true,
            strategy: 'safe'
        };
    },

    /**
     * 生成中国职场人士数据
     * @returns {Object} 职场数据
     */
    generateChineseProfessionalData() {
        const { surnames, givenNames } = this.templates.chineseNames;
        const lastName = surnames[Math.floor(Math.random() * surnames.length)];
        const firstName = givenNames[Math.floor(Math.random() * givenNames.length)];
        const username = this.generateProfessionalUsername(firstName, lastName);
        
        return {
            username,
            password: Utils.generateSecurePassword(14),
            firstName,
            lastName,
            country: 'CN',
            birthday: this.generateAdultBirthday(),
            useProxy: true,
            autoVerify: true,
            bypassDetection: true,
            strategy: 'stealth'
        };
    },

    /**
     * 生成英文休闲用户数据
     * @returns {Object} 休闲用户数据
     */
    generateEnglishCasualData() {
        const { firstNames, lastNames } = this.templates.englishNames;
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const username = this.generateCasualUsername(firstName, lastName);
        
        return {
            username,
            password: Utils.generateSecurePassword(10),
            firstName,
            lastName,
            country: 'US',
            birthday: this.generateRandomBirthday(),
            useProxy: false,
            autoVerify: true,
            bypassDetection: false,
            strategy: 'fast'
        };
    },

    /**
     * 生成英文商务用户数据
     * @returns {Object} 商务用户数据
     */
    generateEnglishBusinessData() {
        const { firstNames, lastNames } = this.templates.englishNames;
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const username = this.generateBusinessUsername(firstName, lastName);
        
        return {
            username,
            password: Utils.generateSecurePassword(16),
            firstName,
            lastName,
            country: 'US',
            birthday: this.generateAdultBirthday(),
            useProxy: true,
            autoVerify: true,
            bypassDetection: true,
            strategy: 'smart'
        };
    },

    /**
     * 生成混合数据
     * @returns {Object} 混合数据
     */
    generateMixedData() {
        const useChineseName = Math.random() > 0.5;
        const useForeignCountry = Math.random() > 0.3;
        
        let firstName, lastName;
        if (useChineseName) {
            const { surnames, givenNames } = this.templates.chineseNames;
            lastName = surnames[Math.floor(Math.random() * surnames.length)];
            firstName = givenNames[Math.floor(Math.random() * givenNames.length)];
        } else {
            const { firstNames, lastNames } = this.templates.englishNames;
            firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
            lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        }

        return {
            username: this.generateMixedUsername(firstName, lastName),
            password: Utils.generateSecurePassword(12),
            firstName,
            lastName,
            country: useForeignCountry ? ['US', 'UK', 'CA', 'AU'][Math.floor(Math.random() * 4)] : 'CN',
            birthday: this.generateRandomBirthday(),
            useProxy: Math.random() > 0.4,
            autoVerify: true,
            bypassDetection: Math.random() > 0.2,
            strategy: ['smart', 'stealth'][Math.floor(Math.random() * 2)]
        };
    },

    /**
     * 生成智能用户名
     * @param {string} firstName - 名字
     * @param {string} lastName - 姓氏
     * @returns {string} 用户名
     */
    generateSmartUsername(firstName, lastName) {
        const strategies = [
            // 名字+姓氏组合
            () => `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
            () => `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
            () => `${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
            
            // 添加数字
            () => `${firstName.toLowerCase()}${lastName.toLowerCase()}${Math.floor(Math.random() * 100)}`,
            () => `${firstName.toLowerCase()}${Math.floor(Math.random() * 1000)}`,
            
            // 添加前后缀
            () => `${this.getRandomPrefix()}${firstName.toLowerCase()}`,
            () => `${firstName.toLowerCase()}${this.getRandomSuffix()}`,
            
            // 创意组合
            () => `${firstName.toLowerCase()}${new Date().getFullYear()}`,
            () => `${lastName.toLowerCase()}${firstName.charAt(0).toLowerCase()}${Math.floor(Math.random() * 100)}`
        ];
        
        const strategy = strategies[Math.floor(Math.random() * strategies.length)];
        return strategy();
    },

    /**
     * 生成学生用户名
     */
    generateStudentUsername(firstName, lastName) {
        const studentPrefixes = ['student', 'study', 'learn', 'school'];
        const prefix = studentPrefixes[Math.floor(Math.random() * studentPrefixes.length)];
        const year = Math.floor(Math.random() * 4) + 2020; // 2020-2023
        
        return `${prefix}${firstName.toLowerCase()}${year}`;
    },

    /**
     * 生成职场用户名
     */
    generateProfessionalUsername(firstName, lastName) {
        const proPrefixes = ['pro', 'work', 'business', 'office'];
        const prefix = proPrefixes[Math.floor(Math.random() * proPrefixes.length)];
        
        return `${prefix}_${firstName.toLowerCase()}${lastName.toLowerCase()}`;
    },

    /**
     * 生成休闲用户名
     */
    generateCasualUsername(firstName, lastName) {
        const casualWords = ['fun', 'cool', 'happy', 'smile', 'sunny', 'easy'];
        const word = casualWords[Math.floor(Math.random() * casualWords.length)];
        
        return `${firstName.toLowerCase()}${word}${Math.floor(Math.random() * 100)}`;
    },

    /**
     * 生成商务用户名
     */
    generateBusinessUsername(firstName, lastName) {
        return `${firstName.toLowerCase()}.${lastName.toLowerCase()}.biz`;
    },

    /**
     * 生成混合用户名
     */
    generateMixedUsername(firstName, lastName) {
        const patterns = [
            `${firstName.toLowerCase()}${Utils.generateRandomString(3, '0123456789')}`,
            `${lastName.toLowerCase()}_${firstName.charAt(0).toLowerCase()}${new Date().getFullYear()}`,
            `${this.getRandomPrefix()}${firstName.toLowerCase()}${lastName.charAt(0).toLowerCase()}`
        ];
        
        return patterns[Math.floor(Math.random() * patterns.length)];
    },

    /**
     * 获取随机前缀
     */
    getRandomPrefix() {
        return this.templates.usernamePrefixes[Math.floor(Math.random() * this.templates.usernamePrefixes.length)];
    },

    /**
     * 获取随机后缀
     */
    getRandomSuffix() {
        return this.templates.usernameSuffixes[Math.floor(Math.random() * this.templates.usernameSuffixes.length)];
    },

    /**
     * 生成随机生日
     * @returns {string} 生日日期
     */
    generateRandomBirthday() {
        const { min, max } = this.templates.birthYearRange;
        const year = Math.floor(Math.random() * (max - min + 1)) + min;
        const month = Math.floor(Math.random() * 12) + 1;
        const day = Math.floor(Math.random() * 28) + 1; // 简化，使用1-28避免月份天数问题
        
        return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    },

    /**
     * 生成学生生日（18-25岁）
     */
    generateStudentBirthday() {
        const currentYear = new Date().getFullYear();
        const year = currentYear - Math.floor(Math.random() * 8 + 18); // 18-25岁
        const month = Math.floor(Math.random() * 12) + 1;
        const day = Math.floor(Math.random() * 28) + 1;
        
        return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    },

    /**
     * 生成成人生日（25-45岁）
     */
    generateAdultBirthday() {
        const currentYear = new Date().getFullYear();
        const year = currentYear - Math.floor(Math.random() * 21 + 25); // 25-45岁
        const month = Math.floor(Math.random() * 12) + 1;
        const day = Math.floor(Math.random() * 28) + 1;
        
        return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    },

    /**
     * 设置选择框的值
     * @param {string} fieldId - 字段ID
     * @param {string} value - 值
     */
    setSelectValue(fieldId, value) {
        const field = document.getElementById(fieldId);
        if (field && field.tagName === 'SELECT') {
            field.value = value;
            field.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
        }
        return false;
    },

    /**
     * 设置输入框的值
     * @param {string} fieldId - 字段ID
     * @param {string} value - 值
     */
    setInputValue(fieldId, value) {
        const field = document.getElementById(fieldId);
        if (field) {
            field.value = value;
            field.dispatchEvent(new Event('input', { bubbles: true }));
            field.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
        }
        return false;
    },

    /**
     * 设置复选框的值
     * @param {string} fieldId - 字段ID
     * @param {boolean} checked - 是否选中
     */
    setCheckboxValue(fieldId, checked) {
        const field = document.getElementById(fieldId);
        if (field && field.type === 'checkbox') {
            field.checked = checked;
            field.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
        }
        return false;
    },

    /**
     * 获取预设名称
     * @param {string} preset - 预设值
     * @returns {string} 预设名称
     */
    getPresetName(preset) {
        const names = {
            'chinese-student': '中国学生',
            'chinese-professional': '中国职场人士',
            'english-casual': '英文休闲用户',
            'english-business': '英文商务用户',
            'random-mix': '随机混合'
        };
        return names[preset] || '默认';
    },

    /**
     * 清空所有字段
     */
    clearAllFields() {
        const form = document.getElementById('register-form');
        if (!form) return;

        const inputs = form.querySelectorAll('input[type="text"], input[type="password"], input[type="date"], select');
        inputs.forEach(input => {
            if (input.type === 'checkbox') {
                input.checked = false;
            } else {
                input.value = '';
            }
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });

        // 清除验证状态
        Validation.clearValidationStates(form);
        
        UIController.showNotification('表单已清空', '所有字段已清除', 'info', 2000);
    }
};

// 为自动填充功能添加样式
const autoFillStyle = document.createElement('style');
autoFillStyle.textContent = `
.autofill-controls {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-lg);
    padding: var(--spacing-lg);
    margin-bottom: var(--spacing-xl);
    box-shadow: var(--shadow-md);
}

.autofill-header {
    text-align: center;
    margin-bottom: var(--spacing-md);
}

.autofill-header h3 {
    margin: 0 0 var(--spacing-sm) 0;
    color: var(--primary-color);
    font-size: var(--font-size-lg);
}

.autofill-header p {
    margin: 0;
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
}

.autofill-buttons {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-md);
}

.autofill-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-sm);
    padding: var(--spacing-sm) var(--spacing-md);
    border: none;
    border-radius: var(--border-radius);
    font-size: var(--font-size-sm);
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
    min-height: 40px;
}

.autofill-btn:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.autofill-btn.primary {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-hover));
    color: white;
}

.autofill-btn.secondary {
    background: linear-gradient(135deg, var(--success-color), #218838);
    color: white;
}

.autofill-btn.tertiary {
    background: linear-gradient(135deg, var(--info-color), #138496);
    color: white;
}

.autofill-btn.quaternary {
    background: linear-gradient(135deg, var(--warning-color), #e0a800);
    color: var(--text-primary);
}

.autofill-presets {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    flex-wrap: wrap;
    padding-top: var(--spacing-sm);
    border-top: 1px solid var(--border-color);
}

.autofill-presets label {
    font-size: var(--font-size-sm);
    font-weight: 500;
    color: var(--text-secondary);
    white-space: nowrap;
}

.preset-select {
    padding: var(--spacing-xs) var(--spacing-sm);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius-sm);
    font-size: var(--font-size-sm);
    background-color: white;
    min-width: 150px;
}

.apply-preset-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
    padding: var(--spacing-xs) var(--spacing-sm);
    background-color: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--border-radius-sm);
    font-size: var(--font-size-sm);
    cursor: pointer;
    transition: all var(--transition-fast);
}

.apply-preset-btn:hover {
    background-color: var(--primary-hover);
}

@media (max-width: 768px) {
    .autofill-buttons {
        grid-template-columns: 1fr;
    }
    
    .autofill-presets {
        flex-direction: column;
        align-items: stretch;
        gap: var(--spacing-sm);
    }
    
    .preset-select {
        min-width: 100%;
    }
}
`;

document.head.appendChild(autoFillStyle);

Utils.logger.info('智能自动填充模块已加载');

console.log('✅ AutoFill模块加载完成');
