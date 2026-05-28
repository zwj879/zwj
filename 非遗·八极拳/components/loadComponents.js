/**
 * ============================================
 *  组件动态加载器
 *  功能：将外部HTML组件加载到页面指定位置
 *  使用：在页面中放置占位div，脚本自动替换
 * ============================================
 */

// 等待整个页面DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function () {

    // 加载导航栏：将components/nav.html的内容放入id为navbar-placeholder的元素中
    loadComponent('navbar-placeholder', '/components/nav.html');

    // 加载页脚：将components/footer.html的内容放入id为footer-placeholder的元素中
    loadComponent('footer-placeholder', '/components/footer.html');

});

/**
 * 加载指定组件到页面占位元素
 * 
 * @param {string} placeholderId - 页面中占位元素的id
 * @param {string} componentUrl  - 组件HTML文件的路径
 */
function loadComponent(placeholderId, componentUrl) {
    // 1. 获取占位元素
    const placeholder = document.getElementById(placeholderId);
    if (!placeholder) {
        console.warn(`⚠️ 占位元素 #${placeholderId} 未找到，跳过加载`);
        return;
    }

    // 2. 加载组件（添加错误处理和路径日志）
    console.log(`🔍 尝试加载组件: ${componentUrl}`);
    fetch(componentUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP 状态码: ${response.status}`);
            }
            return response.text();
        })
        .then(html => {
            placeholder.innerHTML = html;
            console.log(`✅ 组件加载成功: ${componentUrl}`);
        })
        .catch(error => {
            const errorMsg = `❌ 组件加载出错: ${error.message}`;
            console.error(errorMsg);
            // 页面显示错误提示
            placeholder.innerHTML = `
                <div class="alert alert-warning m-3 text-center">
                    组件加载失败，请检查网络连接或文件路径（错误信息：${error.message}）
                </div>
            `;
        });
}
