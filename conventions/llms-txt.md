# File Naming Conventions
When creating a llms-txt file from another files, please follow the following naming conventions:
- Use the format `llms-[formatted origin filename].txt`, where [formatted origin filename] is the name of the file you are copying from, formatted as a string of all lowercase letters, hyphens, and spaces
  - If there are multiple origin files, use the format `llms-[formatted origin filename]-[number].txt`, where [number] is the number of the origin file in the list
- Put the llms-txt file in the same directory as the original file

# File Formatting Conventions
The llms-txt file contains the following sections as markdown, in the specific order:
### header
- An H1 with the name of the project or site. This is the only required section
- A blockquote with a short summary of the project, containing key information necessary for understanding the rest of the file
### body
- Zero or more markdown sections (e.g. paragraphs, lists, etc) of any type except headings, containing more detailed information about the project and how to interpret the provided files
- Zero or more markdown sections delimited by H2 headers. Keep the fenced code blocks.

Here is a mock example:
--- start of example ---
# Title

> Summary goes here

Details go here

## Section name

Section details go here...
```
// keep original code block
```
--- end of example ---

- List links in a "Further Reading" section when possible. Each link is a markdown list, containing a required markdown hyperlink [name](url), then optionally a : and notes about the file

