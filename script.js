// Logo荧光效果增强（首页存在时才绑定）
const logo = document.querySelector('.main-logo');
if (logo) {
    // 鼠标悬停时增强荧光效果
    logo.addEventListener('mouseenter', () => {
        logo.style.transition = 'all 0.4s ease';
    });
    // 鼠标离开时恢复原始效果
    logo.addEventListener('mouseleave', () => {
        logo.style.transition = 'all 0.4s ease';
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 添加一些随机性到科技感元素
    addRandomTechElements();
    
    // 初始化GIF
    initGif();
    
    // 初始化邮箱表单
    initEmailForm();
    
    // 在联系页给出可见提示，确认脚本已加载
    try {
        if (document.body && document.body.classList && document.body.classList.contains('contact-page')) {
            setTimeout(() => {
                alert('邮件表单功能已加载，可以尝试发送测试邮件');
            }, 200);
        }
    } catch (_) {}
});

// GIF初始化
function initGif() {
    const gifVideo = document.querySelector('.gif-video');
    if (gifVideo) {
        // 确保GIF正常显示（不改变原有动画行为，不绑定任何事件）
        gifVideo.style.background = 'transparent';
    }
}

// 邮箱表单处理
function initEmailForm() {
    const emailForm = document.getElementById('emailForm');
    if (emailForm) {
        emailForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // 验证表单
            if (!name || !email || !message) {
                alert('请填写所有必填字段！');
                return;
            }
            
            // 基础日志与SDK可用性检查
            console.log('[Email] submit start', { name, email, messageLength: message.length });
            if (typeof window.emailjs === 'undefined') {
                alert('邮件发送组件未加载，请稍后刷新页面重试。');
                return;
            }
            
            // 显示发送中状态
            const submitBtn = emailForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '发送中...';
            submitBtn.disabled = true;
            
            // 使用EmailJS发送邮件
            try {
                sendEmailWithEmailJS(name, email, message, emailForm, submitBtn, originalText);
            } catch (err) {
                console.error('[Email] 调用发送方法异常:', err);
                alert('发送初始化失败，请稍后再试。');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
}

// 使用EmailJS发送邮件（网易邮箱专用配置）
function sendEmailWithEmailJS(name, email, message, emailForm, submitBtn, originalText) {
    // 初始化EmailJS（仅一次）
    try {
        if (!window.__emailjs_inited__) {
            emailjs.init("oNbjfWvYkyALvg9aC");
            window.__emailjs_inited__ = true;
        }
    } catch (e) {
        console.error('[Email] 初始化失败:', e);
        alert('邮件组件初始化失败，请刷新页面后重试。');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    // 邮件模板参数（网易邮箱专用）
    const templateParams = {
        to_email: 'w18303569199@163.com',
        from_name: name,
        from_email: email,
        reply_to: email,
        cc: email,
        message: message,
        subject: `来自 ${name} 的留言（访客邮箱：${email}）`,
        send_date: new Date().toLocaleString('zh-CN')
    };
    
    // 发送邮件（使用网易邮箱服务）
    emailjs.send('service_o36d4b5', 'template_6csntol', templateParams)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            // 清空表单
            emailForm.reset();
            
            // 恢复按钮状态
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // 显示成功消息
            alert('邮件发送成功！我会尽快回复您。');
            
        }, function(error) {
            console.error('FAILED...', error);
            
            // 恢复按钮状态
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // 显示错误消息
            const msg = (error && (error.text || error.message)) ? (error.text || error.message) : '未知错误';
            alert('邮件发送失败，请稍后重试或通过其他方式联系我。\n\n错误信息: ' + msg);
        });
}

// 添加随机科技感元素
function addRandomTechElements() {
    const techContainer = document.querySelector('.tech-elements');
    
    // 随机添加一些额外的线条
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const randomLine = document.createElement('div');
            randomLine.className = 'flowing-line';
            randomLine.style.top = Math.random() * 80 + 10 + '%';
            randomLine.style.left = Math.random() * 100 + '%';
            randomLine.style.width = Math.random() * 100 + 100 + 'px';
            randomLine.style.animationDelay = Math.random() * 5 + 's';
            techContainer.appendChild(randomLine);
            
            // 动画结束后移除
            setTimeout(() => {
                if (randomLine.parentNode) {
                    randomLine.parentNode.removeChild(randomLine);
                }
            }, 8000);
        }, i * 2000);
    }
}

// 响应式处理
window.addEventListener('resize', () => {
    // 重新计算科技感元素位置
    adjustTechElements();
});

function adjustTechElements() {
    const lines = document.querySelectorAll('.flowing-line, .static-line');
    lines.forEach(line => {
        // 根据屏幕尺寸调整位置
        if (window.innerWidth < 768) {
            line.style.display = 'none';
        } else {
            line.style.display = 'block';
        }
    });
}
