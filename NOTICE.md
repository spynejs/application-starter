# Notice — fonts

The MIT license in [LICENSE](LICENSE) covers this project's source code. It does
**not** cover the font files in `src/static/fonts/`.

## Inter

`src/static/fonts/inter/Inter-Variable.woff2` and
`src/static/fonts/inter/Inter-Italic-Variable.woff2` are the
[Inter](https://github.com/rsms/inter) typeface, copyright 2016 The Inter
Project Authors, under the
[SIL Open Font License 1.1](https://openfontlicense.org). The license text
ships beside them as `src/static/fonts/inter/OFL.txt` and is copied into a
build with the fonts.

The two files are Inter's variable fonts (upright and italic, weights 100 to
900) converted from TrueType to WOFF2. Nothing else about them is changed.

## If you keep the fonts

Keep `OFL.txt` with them. The license lets you use, embed and redistribute the
fonts, including commercially, but not sell them on their own.

## If you replace the fonts

Put your own files in `src/static/fonts/`, name them in
`src/scss/02-variables/fonts.scss`, and remove the `inter` folder.
