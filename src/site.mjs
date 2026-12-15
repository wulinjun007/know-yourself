/* 站点配置：品牌信息与上线前必须补齐的合规信息。
   标注“待填写”的字段在补齐之前，页面会显示醒目的提示，不会伪造署名。 */
export const site = {
  brandZh: '知己',
  brandEn: 'KNOW YOURSELF',

  /* 正式域名（含协议，结尾不加斜杠）。用于生成 canonical、hreflang 与 sitemap.xml。 */
  origin: 'https://wulinjun007.github.io/know-yourself',

  /* 内容最近核对日期（YYYY-MM-DD）。改版式、改代码不算核对；只有重新对着出处读过内容才改它 */
  updated: '2026-12-14',

  /* 页面最近修改日期（YYYY-MM-DD）。用于站点地图和结构化数据里的“最后修改” */
  modified: '2026-12-16',

  /* 编写者署名。name 为空时页面显示“待署名”。
     示例：{ name: '张三', title: '健康科普编辑' } */
  author: { name: '', title: '' },

  /* 审核专家：应为本专题相应领域、具有执业资质的医务人员或研究人员。
     name 为空时，每个专题页都会显示“待专家审核”的提示。
     示例：{ name: '李四', title: '妇产科主治医师' } */
  reviewer: { name: '', title: '' },

  /* 公开的联系邮箱，用于纠错与隐私请求。为空时“关于”页改用下方的仓库 Issue 链接 */
  contact: '',

  /* 公开的纠错入口（GitHub 仓库的 Issue 列表） */
  feedbackUrl: 'https://github.com/wulinjun007/know-yourself/issues',

  /* 主办单位全称（境内备案要求在页脚展示） */
  org: '',

  /* ICP 备案号，例如：京ICP备2026000000号-1 */
  icp: '',

  /* 公安备案号及省份简称，例如：京公网安备 11010502000000号 */
  police: '',
};
