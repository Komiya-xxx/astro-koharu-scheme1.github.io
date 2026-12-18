# 上传和配置首页卡片

首页有四张论文导航竖卡。图片存放在 [`public/img/research-group/home-cards/`](../public/img/research-group/home-cards/)，卡片内容维护在 [`config/home-cards.json`](../config/home-cards.json)。配置从上到下对应首页卡片从左到右、从上到下的顺序。

## 上传图片

- **GitHub 网页**。进入仓库的 `public/img/research-group/home-cards/`，选择 **Add file → Upload files**。上传后，在仓库中编辑 `config/home-cards.json`。
- **本地 Git**。将图片复制到 `scheme1/public/img/research-group/home-cards/`，编辑同一份 JSON，再一起提交。

竖卡内的图片按原比例完整显示，横图、竖图均可使用。`image` 填实际文件名，包含扩展名，大小写与上传文件一致。选图用的源报告可保存在仓库的 `public/` 目录之外。

## 填写卡片

每条记录包含短标题、图片文件名和原文链接。可用 `alt` 描述图片，用 `credit` 注明图源和许可。

```json
{
  "title": "Coronary Artery Pathology",
  "image": "coronary-artery-pathology.png",
  "alt": "Coronary artery specimens, histology and a chart of risk-factor associations",
  "credit": "He et al. (2025), Fig. 1 · CC BY 4.0",
  "href": "https://www.mdpi.com/1422-0067/26/8/3470",
  "publicationSlug": "ijms2025"
}
```

站内链接使用 `/people/` 这种以 `/` 开头的页面路径，站外链接填写完整的 `https://` 地址。设置 publicationSlug 并匹配论文记录后，点击卡片先打开详情，再用 Read paper 跳转原文。未设置或未匹配论文记录时，有效链接仍直接跳转。鼠标悬停会高亮卡片并略微放大缩略图，键盘焦点显示外框。图片字段留空或找不到对应图片时，卡片显示 `Image pending`。

需要更多卡片时，在 JSON 数组末尾追加记录即可。修改可以先在本地运行 `pnpm dev` 查看，提交到 `main` 后由现有的 GitHub Actions 发布到 Pages。
