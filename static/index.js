let dynamicStyleEl = null;

function updateDynamicStyle(css) {
  if (!dynamicStyleEl) {
    dynamicStyleEl = document.createElement('style');
    dynamicStyleEl.id = 'dynamic-template-style';
    document.head.appendChild(dynamicStyleEl);
  }
  dynamicStyleEl.textContent = css;
}

const app = Vue.createApp({
  data() {
    return {
      markdownText: '',
      renderedHTML: '',
      currentTemplate: null,
      templateCSS: '',
      selectDialogVisible: false,
      editDialogVisible: false,
      currentCategory: '全部',
      activeCollapse: ['colors', 'fonts', 'sizes', 'spacing'],
      editConfig: {
        colors: {
          title: '#1a1a1a',
          text: '#333333',
          link: '#0066cc',
          codeBg: '#f5f5f5',
          quoteColor: '#666666',
          quoteBorder: '#dddddd'
        },
        fonts: {
          title: "'Microsoft YaHei', sans-serif",
          text: "'Microsoft YaHei', sans-serif",
          code: "'Consolas', 'Monaco', monospace"
        },
        sizes: {
          h1: 22,
          h2: 16,
          h3: 14,
          text: 12
        },
        spacing: {
          lineHeight: 1.8,
          paragraphMargin: 16
        }
      },
      fontOptions: [
        { value: "'Microsoft YaHei', sans-serif", label: '微软雅黑' },
        { value: "'SimSun', serif", label: '宋体' },
        { value: "'SimHei', sans-serif", label: '黑体' },
        { value: "'KaiTi', serif", label: '楷体' },
        { value: "'Times New Roman', serif", label: 'Times New Roman' },
        { value: "'Georgia', serif", label: 'Georgia' },
        { value: "'Helvetica Neue', sans-serif", label: 'Helvetica' },
        { value: "'Arial', sans-serif", label: 'Arial' }
      ],
      codeFontOptions: [
        { value: "'Consolas', 'Monaco', monospace", label: 'Consolas' },
        { value: "'Courier New', monospace", label: 'Courier New' },
        { value: "'Fira Code', 'Consolas', monospace", label: 'Fira Code' },
        { value: "'Monaco', monospace", label: 'Monaco' },
        { value: "'Menlo', 'Consolas', monospace", label: 'Menlo' }
      ]
    };
  },
  computed: {
    filteredTemplates() {
      if (this.currentCategory === '全部') {
        return templates;
      }
      return templates.filter(t => t.category === this.currentCategory);
    },
    currentConfig() {
      if (this.currentTemplate) {
        return this.currentTemplate.config;
      }
      return this.editConfig;
    }
  },
  watch: {
    markdownText: {
      handler() {
        this.renderMarkdown();
      },
      immediate: true
    },
    templateCSS: {
      handler(css) {
        updateDynamicStyle(css);
      },
      immediate: true
    }
  },
  methods: {
    renderMarkdown() {
      if (typeof marked !== 'undefined') {
        this.renderedHTML = marked.parse(this.markdownText);
      } else {
        this.renderedHTML = this.markdownText;
      }
    },
    clearContent() {
      this.markdownText = '';
    },
    fillExample() {
      this.markdownText = exampleMarkdown;
    },
    openSelectDialog() {
      this.selectDialogVisible = true;
    },
    openEditDialog() {
      if (this.currentTemplate) {
        this.editConfig = deepClone(this.currentTemplate.config);
      } else {
        this.editConfig = deepClone(templates[0].config);
      }
      this.editDialogVisible = true;
    },
    selectTemplate(template) {
      this.currentTemplate = template;
      this.editConfig = deepClone(template.config);
      this.templateCSS = generateTemplateCSS(template.config);
      this.selectDialogVisible = false;
      ElementPlus.ElMessage.success(`已应用模板：${template.name}`);
    },
    applyEditConfig() {
      this.templateCSS = generateTemplateCSS(this.editConfig);
      if (this.currentTemplate) {
        this.currentTemplate.config = deepClone(this.editConfig);
      }
      this.editDialogVisible = false;
      ElementPlus.ElMessage.success('样式已应用');
    },
    async handleCopyRichText() {
      const previewEl = document.querySelector('.preview-content');
      if (previewEl) {
        const success = await copyRichText(previewEl);
        if (success) {
          ElementPlus.ElMessage.success('富文本已复制到剪贴板');
        } else {
          ElementPlus.ElMessage.error('复制失败，请手动选择复制');
        }
      }
    },
    handleExportHTML() {
      const previewEl = document.querySelector('.preview-content');
      if (previewEl) {
        exportAsHTML(this.renderedHTML, this.templateCSS);
        ElementPlus.ElMessage.success('HTML 文件已下载');
      }
    },
    async handleExportPDF() {
      const previewEl = document.querySelector('.preview-content');
      if (previewEl) {
        ElementPlus.ElMessage.info('正在生成 PDF...');
        await exportAsPDF(previewEl, 'markdown-document.pdf');
        ElementPlus.ElMessage.success('PDF 文件已下载');
      }
    },
    async handleExportWord() {
      ElementPlus.ElMessage.info('正在生成 Word 文档...');
      try {
        const config = this.currentTemplate ? this.currentTemplate.config : this.editConfig;
        exportAsDocx(this.renderedHTML, config);
        ElementPlus.ElMessage.success('Word 文件已下载');
      } catch (e) {
        console.error(e);
        ElementPlus.ElMessage.error('导出失败，请重试');
      }
    }
  },
  mounted() {
    if (templates && templates.length > 0) {
      this.currentTemplate = templates[0];
      this.editConfig = deepClone(templates[0].config);
      this.templateCSS = generateTemplateCSS(templates[0].config);
    }
  }
});

app.use(ElementPlus);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
var vueApp = app.mount('#app');
