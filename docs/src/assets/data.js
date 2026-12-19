const docSidebar = [
  {
    title: 'Guide',
    'zh-CN': '开发指南',
    slug: 'guide',
    pages: [
      { title: 'Introduction', slug: 'introduction', 'zh-CN': '简介' },
      { title: 'Quick start', slug: 'quick-start', 'zh-CN': '快速开始' }
    ]
  },
  {
    title: 'Forms',
    slug: 'forms',
    'zh-CN': '表单',
    pages: [
      { title: 'TextInput', slug: 'text-input', 'zh-CN': '文本输入框' },
      { title: 'TextInputAuto', slug: 'text-input-auto', 'zh-CN': '自动补全输入框' },
      { title: 'Textarea', slug: 'textarea', 'zh-CN': '文本域' },
      { title: 'NumberInput', slug: 'number-input', 'zh-CN': '数字输入框' },
      { title: 'EmailInput', slug: 'email-input', 'zh-CN': '邮件输入框' },
      { title: 'PasswordInput', slug: 'password-input', 'zh-CN': '密码输入框' },
      { title: 'DateSelect', slug: 'date-select', 'zh-CN': '日期选择框' },
      { title: 'TimeSelect', slug: 'time-select', 'zh-CN': '时间选择框' },
      { title: 'ColorSelect', slug: 'color-select', 'zh-CN': '颜色选择框' },
      { title: 'Select', slug: 'select', 'zh-CN': '选择框' },
      { title: 'SelectAuto', slug: 'select-auto', 'zh-CN': '自动补全选择框' },
      { title: 'Checkbox', slug: 'checkbox', 'zh-CN': '复选框' },
      { title: 'Radio', slug: 'radio', 'zh-CN': '单选框' },
      { title: 'Range', slug: 'range', 'zh-CN': '范围滑块' },
      { title: 'Uploader', slug: 'uploader', 'zh-CN': '上传器' },
      { title: 'Layout', slug: 'layout', 'zh-CN': '布局' },
      { title: 'Validation', slug: 'validation', 'zh-CN': '校验' }
    ]
  },
  {
    title: 'Components',
    slug: 'components',
    'zh-CN': '组件',
    pages: [
      { title: 'Accordion', slug: 'accordion', 'zh-CN': '折叠面板' },
      { title: 'Alert', slug: 'alert', 'zh-CN': '警示框' },
      { title: 'AlertBox', slug: 'alert-box', 'zh-CN': '警示窗' },
      { title: 'AlertConfirm', slug: 'alert-confirm', 'zh-CN': '警示确认' },
      { title: 'AlertMessage', slug: 'alert-message', 'zh-CN': '警示消息' },
      { title: 'Backtop', slug: 'backtop', 'zh-CN': '回到顶部' },
      { title: 'Badge', slug: 'badge', 'zh-CN': '徽章' },
      { title: 'Breadcrumb', slug: 'breadcrumb', 'zh-CN': '面包屑导航' },
      { title: 'Button', slug: 'button', 'zh-CN': '按钮' },
      { title: 'ButtonGroup', slug: 'button-group', 'zh-CN': '按钮组' },
      { title: 'Card', slug: 'card', 'zh-CN': '卡片' },
      { title: 'Carousel', slug: 'carousel', 'zh-CN': '轮播图' },
      { title: 'CloseButton', slug: 'close-button', 'zh-CN': '关闭按钮' },
      { title: 'Collapse', slug: 'collapse', 'zh-CN': '折叠' },
      { title: 'Dropdown', slug: 'dropdown', 'zh-CN': '下拉菜单' },
      { title: 'Icon', slug: 'icon', 'zh-CN': '图标' },
      { title: 'ImagePreview', slug: 'image-preview', 'zh-CN': '图片预览' },
      { title: 'ListGroup', slug: 'list-group', 'zh-CN': '列表组' },
      { title: 'Loading', slug: 'loading', 'zh-CN': '加载' },
      { title: 'Modal', slug: 'modal', 'zh-CN': '模态框' },
      { title: 'Modal2', slug: 'modal2', 'zh-CN': '模态框2' },
      { title: 'Navbar', slug: 'navbar', 'zh-CN': '导航栏' },
      { title: 'Offcanvas', slug: 'offcanvas', 'zh-CN': '抽屉' },
      { title: 'Pagination', slug: 'pagination', 'zh-CN': '分页' },
      { title: 'Placeholder', slug: 'placeholder', 'zh-CN': '占位符' },
      { title: 'Popover', slug: 'popover', 'zh-CN': '弹出框' },
      { title: 'Progress', slug: 'progress', 'zh-CN': '进度条' },
      { title: 'Scrollspy', slug: 'scrollspy', 'zh-CN': '滚动监听' },
      { title: 'Spinner', slug: 'spinner', 'zh-CN': '加载动画' },
      { title: 'Table', slug: 'table', 'zh-CN': '表格' },
      { title: 'Tabs', slug: 'tabs', 'zh-CN': '标签页' },
      { title: 'Toast', slug: 'toast', 'zh-CN': '消息提示' },
      { title: 'Tooltip', slug: 'tooltip', 'zh-CN': '文字提示' },
      { title: 'Tree', slug: 'tree', 'zh-CN': '树形结构' },
      { title: 'TreeTable', slug: 'tree-table', 'zh-CN': '树形表格' }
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
