var templates = [
  {
    id: 1,
    name: '默认模板',
    category: '极简',
    preview: '# 标题\n正文内容',
    config: {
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
    }
  },
  {
    id: 2,
    name: '商务蓝',
    category: '商务',
    preview: '# 商务报告\n专业文档',
    config: {
      colors: {
        title: '#1e3a5f',
        text: '#2c3e50',
        link: '#2980b9',
        codeBg: '#ecf0f1',
        quoteColor: '#7f8c8d',
        quoteBorder: '#3498db'
      },
      fonts: {
        title: "'Microsoft YaHei', sans-serif",
        text: "'Microsoft YaHei', sans-serif",
        code: "'Consolas', 'Monaco', monospace"
      },
      sizes: {
        h1: 22,
        h2: 15,
        h3: 14,
        text: 12
      },
      spacing: {
        lineHeight: 1.7,
        paragraphMargin: 14
      }
    }
  },
  {
    id: 3,
    name: '学术风格',
    category: '学术',
    preview: '# 学术论文\n严谨规范',
    config: {
      colors: {
        title: '#000000',
        text: '#1a1a1a',
        link: '#0055aa',
        codeBg: '#f8f8f8',
        quoteColor: '#555555',
        quoteBorder: '#aaaaaa'
      },
      fonts: {
        title: "'SimSun', serif",
        text: "'SimSun', serif",
        code: "'Courier New', monospace"
      },
      sizes: {
        h1: 22,
        h2: 16,
        h3: 14,
        text: 12
      },
      spacing: {
        lineHeight: 1.6,
        paragraphMargin: 12
      }
    }
  },
  {
    id: 4,
    name: '清新绿',
    category: '极简',
    preview: '# 自然清新\n简洁优雅',
    config: {
      colors: {
        title: '#2d5a27',
        text: '#3d3d3d',
        link: '#27ae60',
        codeBg: '#e8f5e9',
        quoteColor: '#5d8a57',
        quoteBorder: '#4caf50'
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
    }
  },
  {
    id: 5,
    name: '科技灰',
    category: '商务',
    preview: '# 技术文档\n现代科技',
    config: {
      colors: {
        title: '#212121',
        text: '#424242',
        link: '#2196f3',
        codeBg: '#263238',
        quoteColor: '#757575',
        quoteBorder: '#607d8b'
      },
      fonts: {
        title: "'Microsoft YaHei', sans-serif",
        text: "'Microsoft YaHei', sans-serif",
        code: "'Consolas', 'Monaco', monospace"
      },
      sizes: {
        h1: 24,
        h2: 18,
        h3: 15,
        text: 12
      },
      spacing: {
        lineHeight: 1.7,
        paragraphMargin: 14
      }
    }
  },
  {
    id: 6,
    name: '温暖橙',
    category: '商务',
    preview: '# 温暖活力\n积极向上',
    config: {
      colors: {
        title: '#e65100',
        text: '#424242',
        link: '#ff5722',
        codeBg: '#fff3e0',
        quoteColor: '#795548',
        quoteBorder: '#ff9800'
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
    }
  },
  {
    id: 7,
    name: '优雅紫',
    category: '学术',
    preview: '# 优雅高贵\n精致细腻',
    config: {
      colors: {
        title: '#4a148c',
        text: '#333333',
        link: '#7b1fa2',
        codeBg: '#f3e5f5',
        quoteColor: '#616161',
        quoteBorder: '#9c27b0'
      },
      fonts: {
        title: "'SimSun', serif",
        text: "'SimSun', serif",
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
    }
  },
  {
    id: 8,
    name: '简约黑白',
    category: '极简',
    preview: '# 极简主义\n黑白分明',
    config: {
      colors: {
        title: '#000000',
        text: '#1a1a1a',
        link: '#000000',
        codeBg: '#f0f0f0',
        quoteColor: '#666666',
        quoteBorder: '#cccccc'
      },
      fonts: {
        title: "'Microsoft YaHei', sans-serif",
        text: "'Microsoft YaHei', sans-serif",
        code: "'Consolas', 'Monaco', monospace"
      },
      sizes: {
        h1: 26,
        h2: 18,
        h3: 15,
        text: 12
      },
      spacing: {
        lineHeight: 1.6,
        paragraphMargin: 12
      }
    }
  }
];

var templateCategories = ['全部', '商务', '极简', '学术'];

var exampleMarkdown = `# Markdown 转换器使用指南

## 功能介绍

这是一个功能强大的 **Markdown 转换器**，支持实时预览和多格式导出。

### 主要功能

1. **实时预览** - 左侧输入，右侧即时显示渲染效果
2. **模板切换** - 多种精美模板一键切换
3. **自定义样式** - 颜色、字体、字号、间距自由配置
4. **多格式导出** - 支持 HTML、PDF、Word 格式

### 代码示例

\`\`\`javascript
function hello() {
  console.log('Hello, Markdown!');
}
\`\`\`

### 引用块

> 这是一段引用文字，可以用来强调重要内容或引用他人观点。

### 链接与列表

- [Vue.js 官方文档](https://vuejs.org/)
- [Element Plus 组件库](https://element-plus.org/)
- [Marked.js 解析库](https://marked.js.org/)

---

感谢使用本工具！`;
