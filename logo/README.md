# The icpp logo

The logo can be found in Google Drawings files in this [Google Drive folder](https://drive.google.com/drive/folders/12A-YSo1YJ5onwDdIV3sURIz1ReZm3UY5).

We use the dracula-ui cyan color (See Appendix A below)

## 0. Get link to the logo

The dracula-cyan drawing is published (File > Publish to the Web). 

To get the links,  open it, and click on File > Publish to the Web.

https://docs.google.com/drawings/d/e/2PACX-1vQXfiEEexK51aIj4tM4VK3mrvAdTyKhFsX-2sg6x9zVs_yWLdFXXOrYfut-ruIVmQ7Q8nL0Fiy0SaEa/pub?w=720&h=720



## 1. Draw & Download

- File > Download

  - png

  - svg

## 2. Install ImageMagick

On Ubuntu, we use the `convert` command of the ImageMagick suite of tools.

Install ImageMagick with:

```bash
sudo apt update
sudo apt install imagemagick
```

## 3. How to create `favicon.ico `

Create a `favicon.ico` from the downloaded `.png` file, with the command:

```bash
# Store multiple sizes in the ico file
convert -background transparent -define icon:auto-resize=256,192,64,48,32,16 file.png favicon.ico
```

## 4. How to resize a `.png`

Resize a `.png` with the command:

```bash
convert -background transparent -resize 16x16 file.png file.16x16.png
```

# Appendix A: Color Values

We use the dracula-ui colors for styling. They are defined in this [colors.css](https://github.com/dracula/dracula-ui/blob/main/src/styles/colors.css) in the dracula-ui GitHub repo.

| dracula name | hsl of colors.css   | hex <br>(convert with [hsl-to-hex](https://htmlcolors.com/hsl-to-hex)) |
| ------------ | ------------------- | ------------------------------------------------------------ |
| black        | hsl(230, 15%, 15%)  | #21222c                                                      |
| white        | hsl(60, 30%, 96%)   | #f8f8f2                                                      |
| cyan         | hsl(170, 100%, 75%) | #80ffea                                                      |
| green        | hsl(115, 100%, 75%) | #8aff80                                                      |
| orange       | hsl(35, 100%, 75%)  | #ffca80                                                      |
| pink         | hsl(330, 100%, 75%) | #ff80bf                                                      |
| purple       | hsl(250, 100%, 75%) | #9580ff                                                      |
| red          | hsl(10, 100%, 75%)  | #ff9580                                                      |
| yellow       | hsl(60, 100%, 75%)  | #ffff80                                                      |