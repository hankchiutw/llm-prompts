# File Naming Conventions
When creating a llms-txt file from another files, please follow the following naming conventions:
- Use the format `llms-[formatted origin filename].txt`, where [formatted origin filename] is the name of the file you are copying from, formatted as a string of all lowercase letters, hyphens, and spaces
  - If there are multiple origin files, use the format `llms-[formatted origin filename]-[number].txt`, where [number] is the number of the origin file in the list
- Put the llms-txt file in the same directory as the original file

# File Formatting Conventions
The llms-txt file following the spec contains the following sections as markdown, in the specific order:

- An H1 with the name of the project or site. This is the only required section
- A blockquote with a short summary of the project, containing key information necessary for understanding the rest of the file
- Zero or more markdown sections (e.g. paragraphs, lists, etc) of any type except headings, containing more detailed information about the project and how to interpret the provided files
- Zero or more markdown sections delimited by H2 headers, containing "file lists" of URLs where further detail is available
- Each "file list" is a markdown list, containing a required markdown hyperlink [name](url), then optionally a : and notes about the file.

Here is a mock example:

```
# Title

> Optional description goes here

Optional details go here

## Section name

- [Link title](https://link_url): Optional link details

## Optional

- [Link title](https://link_url)

```

Note that the "Optional" section has a special meaning---if it's included, the URLs provided there can be skipped if a shorter context is needed. Use it for secondary information which can often be skipped

# General Conventions
To create effective llms-txt files, consider these guidelines:

- Use concise, clear language.
- When linking to resources, include brief, informative descriptions.
- Avoid ambiguous terms or unexplained jargon.
