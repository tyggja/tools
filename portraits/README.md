# portraits

Small round-crop portraits that a text game shows above a reply when a character speaks.

- `hearthbound/` holds one 256 x 256 JPEG per character, named after the character in lower case.
- A widget loads a picture by commit, so an address never changes once it is in use:
  `https://cdn.jsdelivr.net/gh/tyggja/tools@COMMIT/portraits/hearthbound/NAME.jpg`
- To add a character, add her JPEG here in a new commit and use that commit's hash in the address.
