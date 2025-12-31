---
title: 'Complete Markdown Style Guide'
description: 'A comprehensive guide to basic and advanced Markdown syntax for writing content in Astro'
pubDate: 'Jun 19 2025'
heroImage: 'VRChat_2024-10-01_23-09-48.747_1920x1080.png'
---

# Complete Markdown Style Guide

This comprehensive guide covers all basic and advanced Markdown syntax that can be used when writing Markdown content in Astro. Whether you're a beginner or experienced writer, this guide will help you master Markdown formatting.

---

## Headings

Headings create document structure and hierarchy. The HTML `<h1>`—`<h6>` elements represent six levels of section headings, where `<h1>` is the highest (most important) and `<h6>` is the lowest.

### Syntax

```markdown
# H1 - Main Title
## H2 - Major Section
### H3 - Subsection
#### H4 - Minor Subsection
##### H5 - Detail Section
###### H6 - Fine Detail
```

### Best Practices
- Use only ONE `<h1>` per page (typically the page title)
- Don't skip heading levels (e.g., go from h2 to h4)
- Keep headings concise and descriptive
- Use headings to create logical document structure

### Output Examples

# H1 - Main Page Title

## H2 - Major Section Heading

### H3 - Subsection Heading

#### H4 - Minor Subsection

##### H5 - Detail Level

###### H6 - Finest Detail Level

---

## Paragraphs

Paragraphs are the basic building blocks of your content. In Markdown, paragraphs are created by one or more blank lines between blocks of text.

### Syntax

```markdown
This is the first paragraph. It can contain multiple sentences and will be rendered as a single block of text.

This is a second paragraph. The blank line above separates it from the first paragraph.
```

### Features
- Automatic text wrapping
- Multiple sentences in one paragraph
- Separated by blank lines
- Support for inline formatting

### Output Example

This is the first paragraph. It can contain multiple sentences and will be rendered as a single block of text.
This is a second paragraph. The blank line above separates it from the first paragraph.


---

## Text Formatting

### Emphasis (Italic)

Make text italic for subtle emphasis.

**Syntax:**
```markdown
*This is italic* or _This is also italic_
```

**Output:** *This is italic text*

### Strong (Bold)

Make text bold for strong emphasis.

**Syntax:**
```markdown
**This is bold** or __This is also bold__
```

**Output:** **This is bold text**

### Bold and Italic Combined

**Syntax:**
```markdown
***Bold and italic*** or ___Bold and italic___
```

**Output:** ***This is both bold and italic***

### Strikethrough

**Syntax:**
```markdown
~~This text is crossed out~~
```

**Output:** ~~This text is crossed out~~

---

## Images

Images enhance your content with visual elements. Markdown provides a simple syntax for adding images.

### Syntax

```markdown
![Alt text](./path/to/image.jpg)
![Alt text](https://example.com/image.jpg "Optional title")
```

### Components
- **Alt text**: Describes the image (required for accessibility)
- **Path**: Can be relative or absolute URL
- **Title**: Optional tooltip text (appears on hover)

### Best Practices
- Always provide descriptive alt text
- Use relative paths for local images
- Optimize images for web (compress, resize)
- Consider using WebP format for better compression
- Add title text for additional context

### Output Example

![blog placeholder](./VRChat_2025-04-17_00-50-47.657_2160x3840.jpeg)

---

## Blockquotes

Blockquotes represent content quoted from another source. They're perfect for highlighting important information, testimonials, or referenced material.

### Basic Blockquote (without attribution)

#### Syntax

```markdown
> This is a blockquote.
> It can span multiple lines.
> **Note** that you can use _Markdown syntax_ within a blockquote.
```

#### Features
- Support for multiple lines
- Can contain other Markdown formatting
- Automatic indentation and styling
- Can be nested

#### Output

> This is a blockquote demonstrating how to quote text from another source.
> **Note** that you can use *Markdown syntax* within a blockquote, including **bold**, *italic*, and even `code`.

### Blockquote with Attribution

When quoting someone specific, add attribution for proper citation.

#### Syntax

```markdown
> Don't communicate by sharing memory, share memory by communicating.<br>
> — <cite>Rob Pike[^1]</cite>
```

#### Output

> Don't communicate by sharing memory, share memory by communicating.<br>
> — <cite>Rob Pike[^1]</cite>

[^1]: The above quote is excerpted from Rob Pike's [talk](https://www.youtube.com/watch?v=PAAkCSZUG1c) during Gopherfest, November 18, 2015.

### Nested Blockquotes

#### Syntax

```markdown
> Level 1 quote
>> Level 2 nested quote
>>> Level 3 nested quote
```

---

## Links

Create hyperlinks to external websites or internal pages.

### Inline Links

**Syntax:**
```markdown
[Link text](https://example.com)
[Link with title](https://example.com "Title text")
```

### Reference Links

**Syntax:**
```markdown
[Link text][reference]

[reference]: https://example.com "Optional title"
```

### Automatic Links

**Syntax:**
```markdown
<https://example.com>
<email@example.com>
```

---

## Tables

Tables organize data in rows and columns. Markdown tables are created using pipes `|` and hyphens `-`.

### Basic Syntax

```markdown
| Column 1 | Column 2 | Column 3 |
| -------- | -------- | -------- |
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |
```

### Alignment

You can align text in columns using colons:

```markdown
| Left Aligned | Center Aligned | Right Aligned |
| :----------- | :------------: | ------------: |
| Left         |     Center     |         Right |
```

### With Formatting

```markdown
| Italics   | Bold     | Code   |
| --------- | -------- | ------ |
| _italics_ | **bold** | `code` |
```

### Output

| Italics   | Bold     | Code   | Links                       |
| --------- | -------- | ------ | --------------------------- |
| _italics_ | **bold** | `code` | [link](https://example.com) |

### Best Practices
- Keep tables simple and readable
- Align columns for better source readability
- Use tables for tabular data only
- Consider responsive design (tables can be hard on mobile)
- Don't overuse - consider lists for simple data

---

## Code Blocks

Code blocks display formatted code with syntax highlighting.

### Inline Code

Use single backticks for inline code:

**Syntax:**
```markdown
Use the `console.log()` function to debug
```

**Output:** Use the `console.log()` function to debug

### Fenced Code Blocks

Use triple backticks for multi-line code blocks:

````markdown
```language
Your code here
```
````

### With Syntax Highlighting

Specify the language after the opening backticks:

````markdown
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Example HTML5 Document</title>
  </head>
  <body>
    <p>Test</p>
  </body>
</html>
```
````

### Output

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Example HTML5 Document</title>
  </head>
  <body>
    <p>Test</p>
  </body>
</html>
```

### Supported Languages

Common language identifiers include:
- `javascript` or `js`
- `typescript` or `ts`
- `python`
- `html`
- `css`
- `markdown` or `md`
- `bash` or `shell`
- `json`
- `yaml`
- `sql`

---

## Lists

Lists organize related items in a structured format.

### Ordered Lists

Use numbers followed by periods for ordered lists.

#### Syntax

```markdown
1. First item
2. Second item
3. Third item
   1. Nested item 3.1
   2. Nested item 3.2
4. Fourth item
```

#### Output

1. First item
2. Second item
3. Third item
   1. Nested item 3.1
   2. Nested item 3.2
4. Fourth item

#### Features
- Automatic numbering
- Support for nested lists
- Numbers don't have to be sequential (Markdown will fix them)

### Unordered Lists

Use hyphens `-`, asterisks `*`, or plus signs `+` for unordered lists.

#### Syntax

```markdown
- List item
- Another item
  - Nested item
  - Another nested item
- Final item
```

#### Output

- List item
- Another item
  - Nested item
  - Another nested item
- Final item

### Mixed Nested Lists

Combine ordered and unordered lists:

#### Syntax

```markdown
- Fruit
  - Apple
  - Orange
  - Banana
- Dairy
  1. Milk
  2. Cheese
  3. Yogurt
- Vegetables
  - Carrot
  - Broccoli
```

#### Output

- Fruit
  - Apple
  - Orange
  - Banana
- Dairy
  1. Milk
  2. Cheese
  3. Yogurt
- Vegetables
  - Carrot
  - Broccoli

### Task Lists

Create interactive checkboxes:

#### Syntax

```markdown
- [x] Completed task
- [ ] Incomplete task
- [ ] Another incomplete task
```

---

## Horizontal Rules

Create visual separators using three or more hyphens, asterisks, or underscores.

### Syntax

```markdown
---
***
___
```

All three produce the same result:

---

## Special HTML Elements

Markdown supports some HTML elements for advanced formatting.

### Abbreviations

Use `<abbr>` for abbreviations with full text on hover.

#### Syntax

```markdown
<abbr title="Graphics Interchange Format">GIF</abbr> is a bitmap image format.
```

#### Output

<abbr title="Graphics Interchange Format">GIF</abbr> is a bitmap image format.

### Subscript and Superscript

#### Syntax

```markdown
H<sub>2</sub>O (water molecule)

X<sup>n</sup> + Y<sup>n</sup> = Z<sup>n</sup> (mathematical formula)
```

#### Output

H<sub>2</sub>O is the chemical formula for water.

E = mc<sup>2</sup> is Einstein's famous equation.

X<sup>n</sup> + Y<sup>n</sup> = Z<sup>n</sup>

### Keyboard Input

Use `<kbd>` for keyboard shortcuts.

#### Syntax

```markdown
Press <kbd>CTRL</kbd> + <kbd>ALT</kbd> + <kbd>Delete</kbd> to end the session.
```

#### Output

Press <kbd>CTRL</kbd> + <kbd>ALT</kbd> + <kbd>Delete</kbd> to open Task Manager.

Press <kbd>⌘</kbd> + <kbd>Space</kbd> to open Spotlight on Mac.

### Highlighted Text

Use `<mark>` to highlight important text.

#### Syntax

```markdown
Most <mark>salamanders</mark> are nocturnal, and hunt for insects, worms, and other small creatures.
```

#### Output

Most <mark>salamanders</mark> are nocturnal, and hunt for insects, worms, and other small creatures.
