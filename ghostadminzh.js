// ==UserScript==
// @name         Ghost Admin 简易中文化
// @version      0.1
// @description  将 Ghost 后台界面常用英文替换成中文
// @match        *://*/ghost/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const dict = {
        //Ghost侧边
        "Analytics":"分析",
        "Network":"网络",
        "View site":"查看网站",
        "Posts":"帖子",
        "Drafts":"草稿",
        "Scheduled":"已安排",
        "Published":"已发布",
        "Pages":"页面",
        "Tags":"标签",
        "Members":"成员",
        //弹出的个人资料部分
        "What’s new?":"有什么新内容?",
        "Your profile":"个人配置文件",
        "Help center":"帮助中心",
        "Resources & guides":"资源与指南",
        "Sign out":"登出",
        //常规设置
        "General settings":"常规设置",
        //标题与描述
        "Title & description":"标题与描述",
        "The details used to identify your publication around the web":"用于在互联网上识别你的站点信息",
        "Site title":"设置标题",
        "Site description":"设置描述",
        //设置时区
        "Site timezone":"设置时区",
        "Timezone":"时区",
        "Set the time and date of your publication, used for all published posts":"设置发布用的时区,这将应用所有已发布的文章",
        //网站语言设置
        "Publication Language":"设置语言/区域",
        "Publication language":"语言/区域",
        "Set the language/locale which is used on your site":"设置你的站点使用的语言/区域设置",
        //身份
        "Staff":"身份",
        "Invite people":"邀请其他人",
        //元数据
        "Meta data":"元数据",
        "Extra content for search engines and social accounts":"搜索引擎与社交帐户的额外内容",
    };

    function translateText(node) {
        const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) {
            const text = textNode.nodeValue.trim();
            if (dict[text]) {
                textNode.nodeValue = dict[text];
            }
        }
    }

    function translateAll() {
        translateText(document.body);
    }

    // 初始加载
    translateAll();
    // 定期检查（因为 Ghost Admin 是 SPA）
    const observer = new MutationObserver(translateAll);
    observer.observe(document.body, { childList: true, subtree: true });
})();
