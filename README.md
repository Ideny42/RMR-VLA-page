# RMR-VLA — Project Page

[![arXiv](https://img.shields.io/badge/arXiv-2611.30145-b31b1b.svg)](https://arxiv.org/abs/2611.30145)
[![Project Page](https://img.shields.io/badge/Project_Page-RMR--VLA-1d4ed8.svg)](https://ideny42.github.io/RMR-VLA-page/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

Source of the project page for:

> **RMR-VLA: Recurrent Memory Reasoning for Vision-Language-Action Models**  
> Yiheng Du<sup>1,*</sup>, Jingqi Tian<sup>2,*</sup>, Xu Jiang<sup>1,*</sup>, Jiexuan Zhang<sup>1</sup>, Shuyu Wang<sup>1</sup>, Zecheng Tang<sup>1</sup>, Jian Zhang<sup>1</sup>  
> <sup>1</sup>Peking University &nbsp;&nbsp; <sup>2</sup>Tsinghua University &nbsp;&nbsp; (<sup>*</sup>Equal contribution)  
> [arXiv:2611.30145](https://arxiv.org/abs/2611.30145)

The page is a dependency-free static site: one HTML file, one stylesheet, one script, and the rollout
assets. Its centerpiece is an interactive inspector that plays closed-loop rollouts of the released
checkpoints next to the four-field reasoning trace generated at each 16-step cycle, with a live
`<y,x>` reticle tracking the generated subgoal on the third-person camera.

Inference code and the evaluation suite live in [Ideny42/RMR-VLA](https://github.com/Ideny42/RMR-VLA); the released checkpoints are on Hugging Face ([RoboMME](https://huggingface.co/Ideny/RMR-VLA-RoboMME), [LIBERO-Mem](https://huggingface.co/Ideny/RMR-VLA-LIBERO-Mem)).

## Running locally

Any static file server works; the page fetches `cases/manifest.json` over HTTP, so opening `index.html`
directly from the filesystem will leave the inspector empty.

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Deploying

The site is served from the repository root of `Ideny42/RMR-VLA-page` via GitHub Pages
(*Deploy from a branch*, branch `main`, folder `/ (root)`), publishing at
<https://ideny42.github.io/RMR-VLA-page/>. `.nojekyll` keeps Jekyll from modifying asset directories.

## Layout

```text
.
├── index.html          # Page structure: hero, rollout inspector, method, results, quickstart, BibTeX
├── style.css           # Design tokens, layout, and component styles
├── app.js              # Inspector logic and benchmark results from arXiv:2611.30145
├── assets/
│   └── pku_logo.svg    # Peking University seal used as favicon and header mark
└── cases/
    ├── manifest.json   # Ordered list of rollout case files
    ├── *.json          # Per-case metadata and synchronized Observation | Event | Memory | Subgoal trace
    ├── *.mp4           # Closed-loop rollout (third-person and wrist cameras side by side)
    └── *_poster.jpg    # Poster frame displayed before video loads
```

## Benchmark numbers

All benchmark scores and ablation figures on the page match [arXiv:2611.30145](https://arxiv.org/abs/2611.30145) (Tables 2–6 and Fig. 3). Published baselines keep the scores of their original reports, grouped by whether they use an external reasoning model outside the VLA backbone.

## Citation

```bibtex
@article{du2026rmrvla,
  title   = {RMR-VLA: Recurrent Memory Reasoning for Vision-Language-Action Models},
  author  = {Du, Yiheng and Tian, Jingqi and Jiang, Xu and Zhang, Jiexuan and Wang, Shuyu and Tang, Zecheng and Zhang, Jian},
  journal = {arXiv preprint arXiv:2611.30145},
  year    = {2026}
}
```
