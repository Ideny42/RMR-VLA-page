# RMR-VLA — Project Page

[![arXiv](https://img.shields.io/badge/arXiv-2611.30145-b31b1b.svg)](https://arxiv.org/abs/2611.30145)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

Source of the project page for:

> **RMR-VLA: Recurrent Memory Reasoning for Vision-Language-Action Models**
> Yiheng Du\*, Jingqi Tian\*, Xu Jiang, Jiexuan Zhang, Shuyu Wang, Zecheng Tang, Jian Zhang
> [arXiv:2611.30145](https://arxiv.org/abs/2611.30145)

The page is a dependency-free static site: one HTML file, one stylesheet, one script, and the rollout
assets. Its centrepiece is an interactive inspector that plays real closed-loop rollouts of the released
checkpoints next to the four-field reasoning trace the model generated at each 16-step cycle, with a live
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

The site is served from the repository root of `Ideny42/RMR-VLA-page`, so GitHub Pages works with
*Deploy from a branch* and the `/ (root)` folder, publishing at https://ideny42.github.io/RMR-VLA-page/ `.nojekyll` keeps Jekyll from touching the asset directories.

## Layout

```text
.
├── index.html          # Page structure: hero, rollout inspector, method, results, quickstart, BibTeX
├── style.css           # Design tokens, layout, and component styles
├── app.js              # Inspector logic and the benchmark figures from arXiv:2611.30145
└── cases/
    ├── manifest.json   # Ordered list of the rollout case files
    ├── *.json          # Per-case metadata and the synchronized Observation|Event|Memory|Subgoal trace
    ├── *.mp4           # Closed-loop rollout, third-person and wrist cameras side by side
    └── *_poster.jpg    # First-frame poster used before a video loads
```

## Benchmark numbers

Every success rate on the page is the value reported in [arXiv:2611.30145](https://arxiv.org/abs/2611.30145).
The figures are defined at the top of `app.js`; published baselines keep the overall average of their
original report, and methods are grouped by whether they use a reasoning model outside the VLA backbone, as
in the paper. A single evaluation run of a released checkpoint will differ slightly from the paper's
multi-run averages.

## Citation

```bibtex
@article{du2026rmrvla,
  title   = {RMR-VLA: Recurrent Memory Reasoning for Vision-Language-Action Models},
  author  = {Du, Yiheng and Tian, Jingqi and Jiang, Xu and Zhang, Jiexuan and Wang, Shuyu and Tang, Zecheng and Zhang, Jian},
  journal = {arXiv preprint arXiv:2611.30145},
  year    = {2026}
}
```
