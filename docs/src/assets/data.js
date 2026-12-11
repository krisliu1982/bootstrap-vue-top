const docSidebar = [
  {
    title: 'Guide',
    'zh-CN': '开发指南',
    slug: 'guide',
    pages: [
      { title: 'Introduction', slug: 'introduction', 'zh-CN': '简介', vue: false },
      { title: 'Quick start', slug: 'quick-start', 'zh-CN': '快速开始', vue: false }
    ]
  },
  {
    title: 'Forms',
    slug: 'forms',
    'zh-CN': '表单',
    pages: [
      { title: 'Input', slug: 'input', 'zh-CN': '输入框', vue: false },
      { title: 'InputGroup', slug: 'input-group', 'zh-CN': '输入框组', vue: false },
      { title: 'FloatingLabel', slug: 'floating-label', 'zh-CN': '浮动标签', vue: false },
      { title: 'Select', slug: 'select', 'zh-CN': '选择框', vue: false },
      { title: 'Checkbox', slug: 'checkbox', 'zh-CN': '复选框', vue: false },
      { title: 'Radio', slug: 'radio', 'zh-CN': '单选框', vue: false },
      { title: 'Range', slug: 'range', 'zh-CN': '范围滑块', vue: false },
      { title: 'Uploader', slug: 'uploader', 'zh-CN': '上传器', vue: true },
      { title: 'Layout', slug: 'layout', 'zh-CN': '布局', vue: false },
      { title: 'Validation', slug: 'validation', 'zh-CN': '校验', vue: false }
    ]
  },
  {
    title: 'Components',
    slug: 'components',
    'zh-CN': '组件',
    pages: [
      { title: 'Accordion', slug: 'accordion', 'zh-CN': '折叠面板', vue: true },
      { title: 'Alert', slug: 'alert', 'zh-CN': '警示框', vue: false },
      { title: 'AlertBox', slug: 'alert-box', 'zh-CN': '警示窗', vue: true },
      { title: 'AlertConfirm', slug: 'alert-confirm', 'zh-CN': '警示确认', vue: true },
      { title: 'AlertMessage', slug: 'alert-message', 'zh-CN': '警示消息', vue: true },
      { title: 'Backtop', slug: 'backtop', 'zh-CN': '回到顶部', vue: true },
      { title: 'Badge', slug: 'badge', 'zh-CN': '徽章', vue: false },
      { title: 'Breadcrumb', slug: 'breadcrumb', 'zh-CN': '面包屑导航', vue: false },
      { title: 'Button', slug: 'button', 'zh-CN': '按钮', vue: false },
      { title: 'ButtonGroup', slug: 'button-group', 'zh-CN': '按钮组', vue: false },
      { title: 'Card', slug: 'card', 'zh-CN': '卡片', vue: false },
      { title: 'Carousel', slug: 'carousel', 'zh-CN': '轮播图', vue: true },
      { title: 'CloseButton', slug: 'close-button', 'zh-CN': '关闭按钮', vue: false },
      { title: 'Collapse', slug: 'collapse', 'zh-CN': '折叠', vue: false },
      { title: 'Dropdown', slug: 'dropdown', 'zh-CN': '下拉菜单', vue: false },
      { title: 'Icon', slug: 'icon', 'zh-CN': '图标', vue: true },
      { title: 'ImagePreview', slug: 'image-preview', 'zh-CN': '图片预览', vue: true },
      { title: 'ListGroup', slug: 'list-group', 'zh-CN': '列表组', vue: false },
      { title: 'Loading', slug: 'loading', 'zh-CN': '加载', vue: true },
      { title: 'Modal', slug: 'modal', 'zh-CN': '模态框', vue: true },
      { title: 'Modal2', slug: 'modal2', 'zh-CN': '模态框2', vue: true },
      { title: 'Navbar', slug: 'navbar', 'zh-CN': '导航栏', vue: false },
      { title: 'Offcanvas', slug: 'offcanvas', 'zh-CN': '抽屉', vue: true },
      { title: 'Pagination', slug: 'pagination', 'zh-CN': '分页', vue: true },
      { title: 'Placeholder', slug: 'placeholder', 'zh-CN': '占位符', vue: false },
      { title: 'Popover', slug: 'popover', 'zh-CN': '弹出框', vue: true },
      { title: 'Progress', slug: 'progress', 'zh-CN': '进度条', vue: false },
      { title: 'Scrollspy', slug: 'scrollspy', 'zh-CN': '滚动监听', vue: true },
      { title: 'Spinner', slug: 'spinner', 'zh-CN': '加载动画', vue: false },
      { title: 'Table', slug: 'table', 'zh-CN': '表格', vue: true },
      { title: 'Tabs', slug: 'tabs', 'zh-CN': '标签页', vue: true },
      { title: 'Toast', slug: 'toast', 'zh-CN': '消息提示', vue: true },
      { title: 'Tooltip', slug: 'tooltip', 'zh-CN': '文字提示', vue: true },
      { title: 'Tree', slug: 'tree', 'zh-CN': '树形结构', vue: true },
      { title: 'TreeTable', slug: 'tree-table', 'zh-CN': '树形表格', vue: true }
    ]
  }
];

// 按侧边栏顺序展开所有文档页，供路由与上下页导航共用
const flatDocPages = docSidebar.flatMap((group) => {
  const groupTitle = group['zh-CN'] || group.title;
  if (!group.pages)
    return [
      {
        groupSlug: group.slug,
        groupTitle,
        pageSlug: null,
        title: groupTitle,
        path: `/docs/${group.slug}`
      }
    ];
  return group.pages.map((item) => ({
    groupSlug: group.slug,
    groupTitle,
    pageSlug: item.slug,
    title: item['zh-CN'] || item.title,
    path: `/docs/${group.slug}/${item.slug}`
  }));
});

export { flatDocPages };

export default {
  version: '1.2.9',
  docVersion: '1.2',
  bsVersion: '5.3.9',
  docSidebar
};
