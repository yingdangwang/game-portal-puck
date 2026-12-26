import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Puck, Render, type Data, type Dictionary, type Viewports } from '@puckeditor/core'
import {
  CheckCircle2,
  Download,
  Eye,
  Maximize2,
  PencilLine,
  RotateCcw,
  Upload,
} from 'lucide-react'
import { initialData } from './config/initialData'
import {
  puckConfig,
  type PortalComponents,
  type PortalRootProps,
} from './config/puck.config'

const STORAGE_KEY = 'game-portal-puck:data:v1'

type PortalData = Data<PortalComponents, PortalRootProps>

function loadSavedData(): PortalData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialData
    const parsed = JSON.parse(raw) as Partial<PortalData>
    if (parsed && Array.isArray(parsed.content) && parsed.root) {
      return parsed as PortalData
    }
  } catch {
    // Fallback safely to default demo layout if storage is unavailable or corrupted.
  }
  return initialData
}

function persistData(data: PortalData) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Ignore storage quota errors (e.g. many large uploaded images).
  }
}

const zhDictionary: Dictionary = {
  'header-publish': '发布保存',
  'header-undo': '撤销',
  'header-redo': '重做',
  'header-toggle-leftsidebar': '切换左侧模块栏',
  'header-toggle-rightsidebar': '切换右侧属性栏',
  'header-toggle-menubar': '切换菜单栏',
  'action-selectparent': '选中父级',
  'action-drag': '拖动排序',
  'action-duplicate': '复制模块',
  'action-delete': '删除模块',
  'label-page': '页面设置',
  'label-component': '模块',
  'outline-empty': '当前页面暂无模块',
  'outline-item-collapse': '收起',
  'outline-item-expand': '展开',
  'outline-header-title': '页面大纲',
  'outline-header-collapseall': '全部收起',
  'outline-item-duplicate': '复制',
  'outline-item-delete': '删除',
  'drawer-category-collapse': '收起 {title}',
  'drawer-category-expand': '展开 {title}',
  'drawer-category-other': '其他模块',
  'canvas-noconfig': '未找到 {type} 的模块配置',
  'field-readonly': '只读',
  'field-arrayitem-summary': '条目 #{index}',
  'field-arrayitem-duplicate': '复制条目',
  'field-arrayitem-delete': '删除条目',
  'viewport-zoom-in': '放大画布',
  'viewport-zoom-out': '缩小画布',
  'viewport-zoom-auto': '{zoom}%（自适应）',
  'viewport-toggle-menu': '切换视口菜单',
  'viewport-switch': '切换到 {label} 视口',
  'viewport-switch-default': '切换视口',
  'plugin-blocks': '模块库',
  'plugin-outline': '页面大纲',
  'plugin-fields': '属性装修',
  'plugin-components': '模块库',
  'layout-maximize': '展开',
  'layout-minimize': '收起',
  'loader-loading': '加载中…',
}

const viewports: Viewports = [
  { width: 1280, height: 'auto', icon: 'Monitor', label: '桌面' },
  { width: 768, height: 'auto', icon: 'Tablet', label: '平板' },
  { width: 375, height: 'auto', icon: 'Smartphone', label: '手机' },
  { width: '100%', height: 'auto', icon: <Maximize2 size={15} />, label: '自适应' },
]

export default function App() {
  const [pageData, setPageData] = useState<PortalData>(() => loadSavedData())
  const [editorKey, setEditorKey] = useState(0)
  const [mode, setMode] = useState<'edit' | 'preview'>('edit')
  const [toast, setToast] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
    }, 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  const handleDataChange = useCallback((nextData: PortalData) => {
    setPageData(nextData)
    persistData(nextData)
  }, [])

  const handlePublish = useCallback(
    (nextData: PortalData) => {
      setPageData(nextData)
      persistData(nextData)
      showToast('已发布并保存到浏览器本地存储')
    },
    [showToast],
  )

  const handleExportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(pageData, null, 2)], {
      type: 'application/json;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'portal-layout.json'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    showToast('已导出页面布局配置 portal-layout.json')
  }, [pageData, showToast])

  const handleImportJson = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      event.target.value = ''
      if (!file) return
      const reader = new FileReader()
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result)) as Partial<PortalData>
          if (!parsed || !Array.isArray(parsed.content) || !parsed.root) {
            showToast('JSON 格式不符合 Puck 页面结构')
            return
          }
          const next = parsed as PortalData
          setPageData(next)
          persistData(next)
          setEditorKey((k) => k + 1)
          showToast('已成功导入页面布局 JSON')
        } catch {
          showToast('JSON 解析失败，请检查文件内容')
        }
      }
      reader.readAsText(file, 'utf-8')
    },
    [showToast],
  )

  const handleReset = useCallback(() => {
    setPageData(initialData)
    persistData(initialData)
    setEditorKey((k) => k + 1)
    showToast('已恢复默认游戏门户模板')
  }, [showToast])

  return (
    <div className="gp-editor-root">
      <input
        ref={fileInputRef}
        id="import-json-input"
        type="file"
        accept="application/json,.json"
        hidden
        onChange={handleImportJson}
      />

      {mode === 'preview' ? (
        <>
          <div className="gp-preview-bar">
            <div className="gp-preview-bar-left">
              <span className="gp-preview-tag">整页预览</span>
              <span>正在使用 &lt;Render&gt; 渲染已装修的最终门户效果</span>
            </div>
            <div className="gp-preview-bar-actions">
              <button
                id="btn-export-json-preview"
                type="button"
                className="gp-tool-btn"
                onClick={handleExportJson}
              >
                <Download size={14} />
                <span>导出 JSON</span>
              </button>
              <button
                id="btn-back-to-editor"
                type="button"
                className="gp-tool-btn gp-tool-btn--primary"
                onClick={() => setMode('edit')}
              >
                <PencilLine size={14} />
                <span>返回编辑器</span>
              </button>
            </div>
          </div>
          <Render config={puckConfig} data={pageData} />
        </>
      ) : (
        <Puck
          key={editorKey}
          config={puckConfig}
          data={pageData}
          dictionary={zhDictionary}
          viewports={viewports}
          headerTitle="游匣装修工坊"
          headerPath="/index"
          height="100vh"
          onChange={handleDataChange}
          onPublish={handlePublish}
          overrides={{
            headerActions: ({ children }) => (
              <div className="gp-toolbar-actions">
                <button
                  id="btn-open-preview"
                  type="button"
                  title="切换为整页纯净预览"
                  className="gp-tool-btn gp-tool-btn--accent-outline"
                  onClick={() => setMode('preview')}
                >
                  <Eye size={14} />
                  <span>整页预览</span>
                </button>
                <button
                  id="btn-export-json"
                  type="button"
                  title="导出布局 JSON"
                  className="gp-tool-btn"
                  onClick={handleExportJson}
                >
                  <Download size={14} />
                  <span>导出</span>
                </button>
                <button
                  id="btn-import-json"
                  type="button"
                  title="导入布局 JSON"
                  className="gp-tool-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} />
                  <span>导入</span>
                </button>
                <button
                  id="btn-reset-layout"
                  type="button"
                  title="恢复默认模板"
                  className="gp-tool-btn"
                  onClick={handleReset}
                >
                  <RotateCcw size={14} />
                  <span>重置</span>
                </button>
                {children}
              </div>
            ),
          }}
        />
      )}

      {toast && (
        <div className="gp-toast" role="status" aria-live="polite">
          <CheckCircle2 size={15} color="#34d399" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}
