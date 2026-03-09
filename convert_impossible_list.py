import re

with open("src/pages/impossible-list.mdx", "r") as f:
    lines = f.readlines()

new_lines = []
in_accordion = False
first_heading = True

for i, line in enumerate(lines):
    if line.startswith("## "):
        title = line.strip().replace("## ", "")
        if first_heading:
            new_lines.append("\nimport { Accordion, AccordionItem } from 'accessible-astro-components'\n\n")
            new_lines.append("<Accordion>\n")
            first_heading = False
        else:
            new_lines.append("\n  </AccordionItem>\n")
            
        new_lines.append(f'  <AccordionItem name="impossible" title="{title}">\n\n')
        in_accordion = True
    else:
        new_lines.append(line)

if in_accordion:
    new_lines.append("\n  </AccordionItem>\n</Accordion>\n")

with open("src/pages/impossible-list.mdx", "w") as f:
    f.writelines(new_lines)

