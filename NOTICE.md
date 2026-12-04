# Notice — fonts and the robot image

The MIT license in [LICENSE](LICENSE) covers this project's source code. It does
**not** cover the font files in `src/static/fonts/`, nor the robot image in
`src/static/imgs/`.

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

## The robot image

`src/static/imgs/noun-robot.png` is
[Robot](https://thenounproject.com/icon/robot-4390002/) by Kalinin Ilya from
[Noun Project](https://thenounproject.com), used under the
[Creative Commons Attribution 3.0 license](https://creativecommons.org/licenses/by/3.0/)
(CC BY 3.0). It is the icon as published, saved as a 100-pixel PNG. It is
included as a **placeholder** so the template renders with an image.

If you keep it, keep this credit, and credit it wherever your own project
lists its sources: "Robot by Kalinin Ilya from Noun Project (CC BY 3.0)". If
you replace it, put your own image in `src/static/imgs/`, name it in
`src/static/data/hello-world.json`, and remove this section.

## If you keep the fonts

Keep `OFL.txt` with them. The license lets you use, embed and redistribute the
fonts, including commercially, but not sell them on their own.

## If you replace the fonts

Put your own files in `src/static/fonts/`, name them in
`src/scss/02-variables/fonts.scss`, and remove the `inter` folder.
