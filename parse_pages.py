import os
import re
from html.parser import HTMLParser

class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text_parts = []
        self.current_tag = None
        self.ignore_tags = {'script', 'style', 'head', 'title', 'meta', 'link', 'nav', 'footer'}
        self.tag_stack = []

    def handle_starttag(self, tag, attrs):
        self.tag_stack.append(tag)
        self.current_tag = tag
        attrs_dict = dict(attrs)
        
        # Format links nicely in text
        if tag == 'a' and 'href' in attrs_dict:
            self.text_parts.append(f' [Link: ')
            
        # Differentiate headings and list items
        if tag in ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']:
            self.text_parts.append(f'\n\n{"#" * int(tag[1])} ')
        elif tag == 'p':
            self.text_parts.append('\n\n')
        elif tag == 'li':
            self.text_parts.append('\n- ')
        elif tag == 'br':
            self.text_parts.append('\n')

    def handle_endtag(self, tag):
        if self.tag_stack:
            self.tag_stack.pop()
        self.current_tag = self.tag_stack[-1] if self.tag_stack else None
        
        if tag == 'a':
            self.text_parts.append('] ')

    def handle_data(self, data):
        # Check if we should ignore this tag
        if any(ignored in self.tag_stack for ignored in self.ignore_tags):
            return
        
        text = data.strip()
        if text:
            # Clean up extra spacing
            text = re.sub(r'\s+', ' ', text)
            
            # If inside a link, close it with the text
            if self.current_tag == 'a':
                self.text_parts.append(f'{text}')
            else:
                self.text_parts.append(text + ' ')

def get_page_title(html_content):
    title_match = re.search(r'<title>(.*?)</title>', html_content, re.I)
    if title_match:
        return title_match.group(1).strip()
    return 'Untitled'

def parse_html_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    title = get_page_title(content)
    
    # We want to extract the main content container. 
    # Squarespace main content is usually inside id="page" or role="main" or class="sqs-layout" or <main>
    # If not found, fall back to body
    main_content = content
    main_match = re.search(r'<main[^>]*>(.*?)</main>', content, re.DOTALL | re.I)
    if main_match:
        main_content = main_match.group(1)
    else:
        body_match = re.search(r'<body[^>]*>(.*?)</body>', content, re.DOTALL | re.I)
        if body_match:
            main_content = body_match.group(1)
            
    parser = TextExtractor()
    parser.feed(main_content)
    
    parsed_text = ''.join(parser.text_parts)
    # Clean up multiple newlines
    parsed_text = re.sub(r'\n{3,}', '\n\n', parsed_text)
    
    return title, parsed_text

def main():
    scraped_dir = 'scraped_pages'
    files = sorted(os.listdir(scraped_dir))
    
    output_lines = [
        '# Nature for Health (N4H) Scraped Website Content\n',
        'This file contains the parsed text content and structures from the pages of https://nature4health.org.\n',
        '---\n'
    ]
    
    for filename in files:
        if not filename.endswith('.html'):
            continue
        page_name = filename[:-5]
        file_path = os.path.join(scraped_dir, filename)
        
        print(f'Parsing {filename}...')
        title, text = parse_html_file(file_path)
        
        output_lines.append(f'## Page: {page_name.upper()} (Title: {title})')
        output_lines.append(f'Source file: `scraped_pages/{filename}`\n')
        output_lines.append(text)
        output_lines.append('\n---\n')
        
    with open('scraped_site_summary.md', 'w', encoding='utf-8') as f:
        f.write('\n'.join(output_lines))
        
    print('Summary written to scraped_site_summary.md')

if __name__ == '__main__':
    main()
