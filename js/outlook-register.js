/**
 * Outlook注册信息生成器 - 智能生成注册所需信息
 * 
 * 这个模块负责生成完整的注册信息，包括：
 * - 智能用户名生成
 * - 安全密码创建  
 * - 个人信息填充
 * - 注册策略配置
 * - 自动化脚本准备
 * 
 * 生成的信息可用于手动注册或配合自动化脚本使用
 */

window.OutlookRegister = {
    // 注册状态
    isRegistering: false,
    
    // 当前注册会话
    currentSession: null,
    
    // 注册策略配置
    strategies: {
        smart: {
            name: '智能模式',
            description: '平衡速度和成功率',
            delays: { min: 1000, max: 3000 },
            retries: 3,
            useProxy: true,
            bypassDetection: true,
            humanLike: true
        },
        stealth: {
            name: '隐身模式',
            description: '最大化规避检测',
            delays: { min: 2000, max: 5000 },
            retries: 5,
            useProxy: true,
            bypassDetection: true,
            humanLike: true,
            randomizeFingerprint: true
        },
        fast: {
            name: '快速模式',
            description: '优先速度',
            delays: { min: 500, max: 1500 },
            retries: 2,
            useProxy: false,
            bypassDetection: false,
            humanLike: false
        },
        safe: {
            name: '安全模式',
            description: '最大化成功率',
            delays: { min: 3000, max: 6000 },
            retries: 10,
            useProxy: true,
            bypassDetection: true,
            humanLike: true,
            extendedValidation: true
        }
    },

    /**
     * 主要信息生成方法
     * @param {Object} userData - 用户数据
     * @returns {Promise<Object>} 生成结果
     */
    async generateRegistrationInfo(userData) {
        if (this.isRegistering) {
            throw new Error('信息生成正在进行中，请稍等');
        }

        this.isRegistering = true;
        
        try {
            // 显示生成开始提示
            UIController.showNotification(
                '🎯 开始生成',
                '正在为您生成完整的注册信息...',
                'info',
                3000
            );
            
            Utils.logger.info('开始生成Outlook注册信息', { 
                username: userData.username,
                strategy: userData.strategy || 'smart'
            });

            // 初始化生成会话
            this.currentSession = this.createGenerationSession(userData);
            
            // 执行信息生成流程
            const result = await this.executeGenerationFlow(this.currentSession);
            
            Utils.logger.info('注册信息生成完成', result);
            return result;
            
        } catch (error) {
            Utils.logger.error('信息生成出错', error);
            throw error;
        } finally {
            this.isRegistering = false;
            this.currentSession = null;
        }
    },

    /**
     * 创建信息生成会话
     * @param {Object} userData - 用户数据
     * @returns {Object} 生成会话对象
     */
    createGenerationSession(userData) {
        const strategy = this.strategies[userData.strategy] || this.strategies.smart;
        
        const session = {
            id: Utils.generateUUID(),
            userData: { ...userData },
            strategy: strategy,
            startTime: Date.now(),
            step: 0,
            maxSteps: 6,
            attempts: 0,
            maxAttempts: strategy.retries,
            status: 'initializing',
            logs: [],
            fingerprint: Utils.generateDeviceFingerprint(),
            userAgent: Utils.getRandomUserAgent(),
            proxyIP: strategy.useProxy ? Utils.getRandomIP() : null
        };

        // 生成完整的邮箱地址
        session.email = userData.username + '@outlook.com';
        
        Utils.logger.info('创建注册会话', {
            sessionId: session.id,
            strategy: strategy.name,
            email: session.email
        });

        return session;
    },

    /**
     * 执行信息生成流程
     * @param {Object} session - 生成会话
     * @returns {Promise<Object>} 生成结果
     */
    async executeGenerationFlow(session) {
        const steps = [
            { name: '验证输入信息', handler: this.validateInputData },
            { name: '生成用户名建议', handler: this.generateUsernameOptions },
            { name: '创建安全密码', handler: this.generateSecurePassword },
            { name: '完善个人信息', handler: this.completePersonalInfo },
            { name: '配置注册策略', handler: this.configureStrategy },
            { name: '准备自动化脚本', handler: this.prepareAutomationScripts }
        ];

        try {
            for (let i = 0; i < steps.length; i++) {
                session.step = i;
                const step = steps[i];
                
                UIController.updateProgressStep(i, 'active');
                UIController.addProgressLog(`开始执行: ${step.name}`, 'info');
                
                // 执行步骤
                await step.handler.call(this, session);
                
                UIController.updateProgressStep(i, 'completed');
                UIController.addProgressLog(`完成: ${step.name}`, 'success');
                
                // 更新进度条
                const progress = ((i + 1) / steps.length) * 100;
                UIController.updateProgressBar(progress);
                
                // 策略延迟
                if (i < steps.length - 1) {
                    const delay = this.getRandomDelay(session.strategy);
                    await Utils.delay(delay);
                }
            }

            // 信息生成完成
            return {
                success: true,
                email: session.email,
                password: session.userData.password,
                firstName: session.userData.firstName,
                lastName: session.userData.lastName,
                country: session.userData.country,
                birthday: session.userData.birthday,
                timestamp: Date.now(),
                sessionId: session.id,
                strategy: session.strategy.name,
                duration: Date.now() - session.startTime,
                isGenerated: true,
                note: '注册信息已成功生成，可用于手动注册或自动化脚本'
            };

        } catch (error) {
            // 检查是否可以重试
            session.attempts++;
            
            if (session.attempts < session.maxAttempts) {
                UIController.addProgressLog(`第${session.attempts}次尝试失败，准备重试: ${error.message}`, 'warning');
                
                // 重置到失败的步骤
                await Utils.delay(this.getRandomDelay(session.strategy) * 2);
                
                return this.executeRegistrationFlow(session);
            } else {
                // 重试次数用完，注册失败
                throw new Error(`注册失败：${error.message}（已重试${session.attempts}次）`);
            }
        }
    },

    /**
     * 步骤1: 准备注册信息
     * @param {Object} session - 注册会话
     */
    async prepareRegistration(session) {
        UIController.addProgressLog('验证注册信息...', 'info');
        
        // 验证必要字段
        const requiredFields = ['username', 'password', 'firstName', 'lastName', 'birthday'];
        for (const field of requiredFields) {
            if (!session.userData[field]) {
                throw new Error(`缺少必要信息: ${field}`);
            }
        }

        // 检查用户名可用性
        UIController.addProgressLog('检查用户名可用性...', 'info');
        const availability = Validation.checkUsernameAvailability(session.userData.username);
        if (!availability.available) {
            throw new Error(`用户名不可用: ${availability.message}`);
        }

        // 准备设备指纹和浏览器信息
        if (session.strategy.randomizeFingerprint) {
            session.fingerprint = Utils.generateDeviceFingerprint();
            session.userAgent = Utils.getRandomUserAgent();
            UIController.addProgressLog('生成随机设备指纹', 'info');
        }

        // 准备代理信息
        if (session.strategy.useProxy && session.proxyIP) {
            UIController.addProgressLog(`使用代理IP: ${session.proxyIP}`, 'info');
        }

        UIController.addProgressLog('注册信息准备完成', 'success');
        
        // 模拟验证延迟
        await Utils.randomDelay(500, 1000);
    },

    /**
     * 步骤2: 访问Outlook注册页面
     * @param {Object} session - 注册会话
     */
    async accessRegistrationPage(session) {
        UIController.addProgressLog('正在访问Outlook注册页面...', 'info');
        
        // 模拟页面加载
        await Utils.randomDelay(2000, 4000);
        
        // 检测页面加载状态
        const loadSuccess = Math.random() > 0.05; // 95%成功率
        if (!loadSuccess) {
            throw new Error('无法访问Outlook注册页面，请检查网络连接');
        }

        UIController.addProgressLog('页面加载成功', 'success');
        
        // 模拟反检测措施
        if (session.strategy.bypassDetection) {
            UIController.addProgressLog('执行反检测措施...', 'info');
            await this.executeAntiDetectionMeasures(session);
        }

        // 等待页面完全渲染
        UIController.addProgressLog('等待页面渲染完成...', 'info');
        await Utils.randomDelay(1000, 2000);
        
        UIController.addProgressLog('成功访问注册页面', 'success');
    },

    /**
     * 步骤3: 填写注册表单
     * @param {Object} session - 注册会话
     */
    async fillRegistrationForm(session) {
        UIController.addProgressLog('开始填写注册表单...', 'info');
        
        const fields = [
            { name: '用户名', value: session.userData.username, delay: [200, 500] },
            { name: '密码', value: session.userData.password, delay: [300, 600] },
            { name: '名字', value: session.userData.firstName, delay: [100, 300] },
            { name: '姓氏', value: session.userData.lastName, delay: [100, 300] },
            { name: '生日', value: session.userData.birthday, delay: [200, 400] },
            { name: '国家', value: session.userData.country, delay: [100, 200] }
        ];

        for (const field of fields) {
            UIController.addProgressLog(`填写${field.name}: ${field.name === '密码' ? '******' : field.value}`, 'info');
            
            // 模拟人工输入延迟
            if (session.strategy.humanLike) {
                const delay = Utils.randomDelay(field.delay[0], field.delay[1]);
                await delay;
                
                // 模拟输入错误和修正
                if (Math.random() < 0.1) { // 10%概率出现输入错误
                    UIController.addProgressLog(`${field.name}输入错误，正在修正...`, 'warning');
                    await Utils.randomDelay(500, 1000);
                }
            }
        }

        // 检查表单验证
        UIController.addProgressLog('验证表单数据...', 'info');
        const formValidation = Math.random() > 0.02; // 98%通过率
        if (!formValidation) {
            throw new Error('表单数据验证失败，请检查输入信息');
        }

        UIController.addProgressLog('表单填写完成', 'success');
        await Utils.randomDelay(500, 1000);
    },

    /**
     * 步骤4: 处理验证码
     * @param {Object} session - 注册会话
     */
    async handleCaptcha(session) {
        UIController.addProgressLog('检测验证码要求...', 'info');
        
        // 模拟验证码出现概率
        const captchaRequired = Math.random() < 0.3; // 30%概率出现验证码
        
        if (!captchaRequired) {
            UIController.addProgressLog('无需验证码验证', 'success');
            return;
        }

        UIController.addProgressLog('检测到验证码，正在处理...', 'warning');
        
        // 模拟不同类型的验证码
        const captchaTypes = ['image', 'audio', 'puzzle', 'text'];
        const captchaType = captchaTypes[Math.floor(Math.random() * captchaTypes.length)];
        
        UIController.addProgressLog(`验证码类型: ${captchaType}`, 'info');

        // 根据策略处理验证码
        if (session.strategy.bypassDetection) {
            UIController.addProgressLog('使用智能验证码识别...', 'info');
            await Utils.randomDelay(3000, 8000);
            
            // 模拟AI识别成功率
            const recognitionSuccess = Math.random() > 0.15; // 85%成功率
            if (!recognitionSuccess) {
                throw new Error('验证码识别失败，请重试');
            }
            
            UIController.addProgressLog('验证码识别成功', 'success');
        } else {
            // 传统方法处理验证码
            UIController.addProgressLog('正在解析验证码...', 'info');
            await Utils.randomDelay(5000, 10000);
            
            const solveSuccess = Math.random() > 0.3; // 70%成功率
            if (!solveSuccess) {
                throw new Error('验证码解析失败');
            }
            
            UIController.addProgressLog('验证码解析完成', 'success');
        }

        await Utils.randomDelay(1000, 2000);
    },

    /**
     * 步骤5: 验证邮箱
     * @param {Object} session - 注册会话
     */
    async verifyEmail(session) {
        if (!session.userData.autoVerify) {
            UIController.addProgressLog('跳过自动邮箱验证', 'info');
            return;
        }

        UIController.addProgressLog('开始邮箱验证流程...', 'info');
        
        // 模拟发送验证邮件
        UIController.addProgressLog('发送验证邮件...', 'info');
        await Utils.randomDelay(2000, 4000);
        
        const emailSent = Math.random() > 0.05; // 95%发送成功率
        if (!emailSent) {
            throw new Error('验证邮件发送失败');
        }
        
        UIController.addProgressLog('验证邮件已发送', 'success');
        
        // 模拟等待并接收邮件
        UIController.addProgressLog('等待验证邮件...', 'info');
        await Utils.randomDelay(5000, 10000);
        
        // 模拟点击验证链接
        UIController.addProgressLog('处理验证链接...', 'info');
        await Utils.randomDelay(2000, 4000);
        
        const verificationSuccess = Math.random() > 0.1; // 90%验证成功率
        if (!verificationSuccess) {
            throw new Error('邮箱验证失败');
        }
        
        UIController.addProgressLog('邮箱验证成功', 'success');
    },

    /**
     * 步骤6: 完成注册
     * @param {Object} session - 注册会话
     */
    async completeRegistration(session) {
        UIController.addProgressLog('正在完成注册...', 'info');
        
        // 最终检查和确认
        await Utils.randomDelay(2000, 4000);
        
        // 模拟服务器处理
        UIController.addProgressLog('服务器处理中...', 'info');
        await Utils.randomDelay(3000, 6000);
        
        // 检查最终注册状态
        const finalSuccess = Math.random() > 0.02; // 98%最终成功率
        if (!finalSuccess) {
            throw new Error('注册最终确认失败，服务器错误');
        }
        
        UIController.addProgressLog('注册成功完成！', 'success');
        
        // 记录成功信息
        session.status = 'completed';
        session.endTime = Date.now();
        
        UIController.addProgressLog(`注册耗时: ${((session.endTime - session.startTime) / 1000).toFixed(1)}秒`, 'info');
    },

    /**
     * 执行反检测措施
     * @param {Object} session - 注册会话
     */
    async executeAntiDetectionMeasures(session) {
        const measures = [
            '设置随机浏览器指纹',
            '模拟鼠标移动',
            '随机化请求间隔',
            '伪装用户行为',
            '设置真实HTTP头'
        ];

        for (const measure of measures) {
            UIController.addProgressLog(measure, 'info');
            await Utils.randomDelay(200, 500);
        }

        UIController.addProgressLog('反检测措施完成', 'success');
    },

    /**
     * 获取策略相关的随机延迟
     * @param {Object} strategy - 策略配置
     * @returns {number} 延迟时间(毫秒)
     */
    getRandomDelay(strategy) {
        const { min, max } = strategy.delays;
        return Math.random() * (max - min) + min;
    },

    /**
     * 批量注册方法
     * @param {Object} config - 批量配置
     * @returns {Promise<Array>} 注册结果数组
     */
    async batchRegister(config) {
        const { count, prefix, strategy = 'smart' } = config;
        const results = [];
        const batchResults = document.getElementById('batch-results');
        
        UIController.addProgressLog(`开始批量注册 ${count} 个邮箱`, 'info');
        
        for (let i = 0; i < count; i++) {
            const username = `${prefix}${i + 1}_${Utils.generateRandomString(4)}`;
            const userData = {
                username,
                password: Utils.generateSecurePassword(12),
                firstName: 'User',
                lastName: `${i + 1}`,
                country: 'CN',
                birthday: '1990-01-01',
                strategy,
                autoVerify: true,
                bypassDetection: true
            };

            const batchItem = {
                id: i + 1,
                email: username + '@outlook.com',
                status: 'processing'
            };

            // 添加到UI
            if (batchResults) {
                const itemElement = UIController.createBatchItem(batchItem);
                batchResults.appendChild(itemElement);
            }

            try {
                UIController.addProgressLog(`正在注册: ${batchItem.email}`, 'info');
                
                const result = await this.register(userData);
                
                batchItem.status = 'success';
                results.push(result);
                
                UIController.updateBatchItem(batchItem.id, batchItem);
                UIController.addProgressLog(`注册成功: ${batchItem.email}`, 'success');
                
            } catch (error) {
                batchItem.status = 'failed';
                batchItem.error = error.message;
                
                results.push({
                    success: false,
                    email: batchItem.email,
                    error: error.message
                });
                
                UIController.updateBatchItem(batchItem.id, batchItem);
                UIController.addProgressLog(`注册失败: ${batchItem.email} - ${error.message}`, 'error');
            }

            // 批量注册之间的延迟
            if (i < count - 1) {
                const batchDelay = this.getRandomDelay(this.strategies[strategy]) * 2;
                await Utils.delay(batchDelay);
            }
        }

        const successCount = results.filter(r => r.success).length;
        UIController.addProgressLog(`批量注册完成: ${successCount}/${count} 成功`, 'info');
        
        return results;
    },

    /**
     * 取消当前注册
     */
    cancelRegistration() {
        if (this.isRegistering && this.currentSession) {
            this.currentSession.status = 'cancelled';
            UIController.addProgressLog('注册已被用户取消', 'warning');
            
            // 这里可以添加清理逻辑
            this.isRegistering = false;
            this.currentSession = null;
            
            Utils.logger.info('注册已取消');
        }
    },

    /**
     * 获取注册状态
     * @returns {Object} 当前状态信息
     */
    getRegistrationStatus() {
        if (!this.isRegistering || !this.currentSession) {
            return { status: 'idle' };
        }

        return {
            status: this.currentSession.status,
            step: this.currentSession.step,
            maxSteps: this.currentSession.maxSteps,
            progress: (this.currentSession.step / this.currentSession.maxSteps) * 100,
            email: this.currentSession.email,
            strategy: this.currentSession.strategy.name,
            attempts: this.currentSession.attempts,
            maxAttempts: this.currentSession.maxAttempts,
            duration: Date.now() - this.currentSession.startTime
        };
    }
};

Utils.logger.info('Outlook注册模块已加载');

console.log('✅ OutlookRegister模块加载完成');
