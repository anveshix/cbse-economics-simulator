# Third-party notices

The app uses the third-party code below. All of it is MIT-licensed, except the explainer pages' generator (PolyForm Noncommercial, see *Explainer pages* below). The project's own code has no licence yet (see README → *License*).

| Component | Version | Where it is | Copyright |
|---|---|---|---|
| Plotly.js | as in `js/plotly.min.js` | `js/plotly.min.js`, used by the charts | Copyright 2012-2024, Plotly, Inc. (per the file header) |
| three.js | 0.168 (`package.json`) | `js/vendor/circular-flow-3d.bundle.js` (3D circular-flow view) | © three.js authors |
| React, react-dom, react-reconciler, scheduler | 18.x (`package.json`) | `js/vendor/circular-flow-3d.bundle.js` | © Meta Platforms, Inc. and affiliates |
| @react-three/fiber (and its dependencies such as zustand) | 8.x (`package.json`) | `js/vendor/circular-flow-3d.bundle.js` | © Poimandres (pmndrs) |

**Development-only (not shipped to students, not in any served file):** `tools/oracle/` uses the Python packages [principle-viz](https://github.com/EconViz/principle-viz), [utility-viz](https://github.com/EconViz/utility-viz) and [macro-viz](https://github.com/EconViz/macro-viz) (all MIT, © EconViz) and their dependencies, pinned in `tools/oracle/requirements.txt`, to compute reference answers for the tests. Only the computed numbers (`tools/oracle/fixtures/*.json`) are committed; no EconViz code is copied into this repository.

**Explainer pages (`explainers/*.html`, opened by the ✏️ Picture story button).** These pages are drawn with the fan-made tinycharts generator, <https://github.com/tunglt1810/tinycharts>, a reconstruction of April Zhu's tinycharts (<https://april-zhu.com/tinycharts>). The generator runs only on a developer's machine (`tools/tinycharts/make.js`); each built page contains its drawing kit and page shell. It is used under the **PolyForm Noncommercial License 1.0.0**, <https://polyformproject.org/licenses/noncommercial/1.0.0>, which allows this use because EconSim Pro is free and non-commercial. If the app is ever used commercially, these pages must be removed or redrawn without the generator.

> Required Notice: Copyright 2026 TLT (https://github.com/tunglt1810)

The licence gives no rights to the tinycharts design or name, which belong to April Zhu. Each page also contains, from the generator:

| Component | Licence | Copyright |
|---|---|---|
| statechart-art (the pen, the pencil texture, the people), <https://github.com/kevintngo/statechart-art> | MIT (text below) | Copyright (c) 2026 Kevin T. Ngo |
| pele (the flow chart in the "Show the logic" panel), <https://github.com/kepano/pele> | MIT (text below) | Copyright (c) 2026 kepano |
| Young Serif font | SIL Open Font License 1.1, <https://openfontlicense.org> | Copyright 2023 The Young Serif Project Authors |
| Gaegu font | SIL Open Font License 1.1 | Copyright 2018 The Gaegu Project Authors |
| DM Sans font | SIL Open Font License 1.1 | Copyright 2014 The DM Sans Project Authors |

Every page carries the licence URL, the Required Notice and these notices in an HTML comment, and a visible credit line; `tools/test-explainers.js` checks it. See `tools/tinycharts/README.md`.

The full list of packages inside the bundle, with their licence headers, is in [`js/vendor/circular-flow-3d.bundle.js.LEGAL.txt`](js/vendor/circular-flow-3d.bundle.js.LEGAL.txt). The bundle is rebuilt from `js/circular-flow-3d.js` by `npm run vendor:3d`.

Map tiles and attribution text that the app links to belong to their providers and are not copied into this repository.

---

## Licence texts

### Plotly.js
MIT License

Copyright (c) 2016-2024 Plotly Technologies Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

### three.js

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

### React and related packages

MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### @react-three/fiber

MIT License

Copyright (c) 2019-2025 Poimandres

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### statechart-art (in `explainers/*.html`)

MIT License

Copyright (c) 2026 Kevin T. Ngo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### pele (in `explainers/*.html`)

MIT License

Copyright (c) 2026 kepano

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
